import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { downloadAsset, fetchRepoFile, listReleases } from "./lib/github.ts";
import { readManifestFromZip, toCatalogManifest } from "./lib/manifest.ts";
import { renderReadme } from "./lib/readme.ts";
import { pluginAssets } from "./lib/release.ts";
import { assetLine, compareLines, isMinorLine, SCHEMA_VERSION } from "./schema.ts";
import type { Catalog, CatalogAsset, CatalogManifest, CatalogPlugin, CatalogRelease, RegistryEntry } from "./schema.ts";
import type { GitHubAsset } from "./lib/github.ts";

const repoRoot = path.resolve(import.meta.dirname, "..");
const outDir = path.resolve(repoRoot, process.env.OUT_DIR ?? "generated");
const previousCatalogUrl = process.env.PREVIOUS_CATALOG_URL ?? "https://plugins.duet3d.com/next/catalog.json";
const fullRebuild = process.env.FULL_REBUILD === "true";

interface ReportedPlugin {
	plugin_id: string;
	author: string;
}

function warn(pluginId: string, message: string): void {
	console.warn(`::warning title=${pluginId}::${message}`);
}

async function loadRegistry(): Promise<RegistryEntry[]> {
	const dir = path.join(repoRoot, "plugins");
	const files = (await readdir(dir)).filter(file => file.endsWith(".json")).sort();
	return await Promise.all(files.map(async file => JSON.parse(await readFile(path.join(dir, file), "utf8")) as RegistryEntry));
}

async function loadPreviousCatalog(): Promise<Catalog | null> {
	if (fullRebuild) {
		return null;
	}
	try {
		const response = await fetch(previousCatalogUrl);
		if (response.ok) {
			const catalog = await response.json() as Catalog;
			if (catalog.schemaVersion === SCHEMA_VERSION) {
				return catalog;
			}
		}
		console.log(`No usable previous catalog at ${previousCatalogUrl} (${response.status}), rebuilding from scratch`);
	} catch (e) {
		console.log(`Fetching the previous catalog failed, rebuilding from scratch: ${e}`);
	}
	return null;
}

async function buildAsset(plugin: RegistryEntry, asset: GitHubAsset, cached: CatalogAsset | undefined): Promise<{ asset: CatalogAsset, manifest: CatalogManifest | null }> {
	if (cached && cached.updatedAt === asset.updated_at && cached.size === asset.size) {
		return { asset: { ...cached, url: asset.browser_download_url, downloads: asset.download_count, line: assetLine(cached.platforms) }, manifest: null };
	}

	const zip = await downloadAsset(asset.browser_download_url);
	const manifest = readManifestFromZip(zip);
	if (manifest === null) {
		warn(plugin.id, `${asset.name} has no plugin.json`);
	}

	const platforms = manifest?.platforms ?? {};
	const line = assetLine(platforms);
	if (line === null && Object.keys(platforms).length > 0) {
		warn(plugin.id, `${asset.name} declares platform versions that are not in line: ${JSON.stringify(platforms)}`);
	}

	return {
		asset: {
			id: asset.id,
			name: asset.name,
			url: asset.browser_download_url,
			size: asset.size,
			sha256: createHash("sha256").update(zip).digest("hex"),
			updatedAt: asset.updated_at,
			downloads: asset.download_count,
			platforms,
			line,
			sbcRequired: manifest?.sbcRequired ?? false,
			sbcPermissions: manifest?.sbcPermissions ?? []
		},
		manifest: manifest ? toCatalogManifest(manifest, plugin.id) : null
	};
}

async function buildPlugin(entry: RegistryEntry, previous: CatalogPlugin | undefined, reported: ReportedPlugin[], today: string): Promise<CatalogPlugin> {
	const cachedAssets = new Map((previous?.releases ?? []).flatMap(release => release.assets).map(asset => [asset.id, asset]));
	let manifest: CatalogManifest | null = null;

	const releases: CatalogRelease[] = [];
	for (const release of await listReleases(entry.author, entry.repo)) {
		const assets: CatalogAsset[] = [];
		for (const githubAsset of pluginAssets(release)) {
			const result = await buildAsset(entry, githubAsset, cachedAssets.get(githubAsset.id));
			assets.push(result.asset);
			if (releases.length === 0) {
				manifest ??= result.manifest;
			}
		}
		if (assets.length > 0) {
			releases.push({
				tag: release.tag_name,
				name: release.name || release.tag_name,
				publishedAt: release.published_at ?? release.created_at,
				prerelease: release.prerelease,
				assets
			});
		}
	}

	if (releases.length === 0) {
		warn(entry.id, "no release with a plugin zip");
	}

	// Cached assets yield no manifest
	manifest ??= previous?.manifest ?? null;

	const totalDownloads = releases.reduce((sum, release) => sum + release.assets.reduce((assetSum, asset) => assetSum + asset.downloads, 0), 0);
	const sameWeek = previous !== undefined && (Date.parse(today) - Date.parse(previous.weekStart)) < 7 * 24 * 60 * 60 * 1000;

	return {
		...entry,
		official: entry.author === "Duet3D",
		reported: reported.some(report => report.plugin_id === entry.id && report.author === entry.author),
		manifest,
		totalDownloads,
		weekStart: sameWeek ? previous.weekStart : today,
		downloadsAtWeekStart: sameWeek ? previous.downloadsAtWeekStart : totalDownloads,
		releases
	};
}

async function writeReadme(entry: RegistryEntry): Promise<void> {
	let html = "";
	try {
		const source = await fetchRepoFile(entry.author, entry.repo, entry.branch, "PLUGIN.md") ?? await fetchRepoFile(entry.author, entry.repo, entry.branch, "README.md");
		if (source === null) {
			warn(entry.id, "neither PLUGIN.md nor README.md found");
		} else {
			html = renderReadme(source, entry.author, entry.repo, entry.branch);
		}
	} catch (e) {
		warn(entry.id, `README could not be fetched: ${e}`);
	}
	await writeFile(path.join(outDir, "readme", `${entry.id}.html`), html);
}

async function main(): Promise<void> {
	const registry = await loadRegistry();
	const previous = await loadPreviousCatalog();
	const reported = JSON.parse(await readFile(path.join(repoRoot, "plugin_reported.json"), "utf8")) as ReportedPlugin[];
	const today = new Date().toISOString().substring(0, 10);

	await mkdir(path.join(outDir, "readme"), { recursive: true });

	const plugins: CatalogPlugin[] = [];
	for (const entry of registry) {
		console.log(`${entry.author}/${entry.repo}`);
		const previousPlugin = previous?.plugins.find(plugin => plugin.id === entry.id && plugin.author === entry.author);
		try {
			plugins.push(await buildPlugin(entry, previousPlugin, reported, today));
		} catch (e) {
			// A broken or rate-limited repository must not drop the plugin from the catalog
			if (previousPlugin) {
				warn(entry.id, `keeping the previous entry, building it failed: ${e}`);
				plugins.push({ ...previousPlugin, ...entry });
			} else {
				warn(entry.id, `skipped, building it failed: ${e}`);
				continue;
			}
		}
		await writeReadme(entry);
	}

	const lines = [...new Set(plugins.flatMap(plugin => plugin.releases.flatMap(release => release.assets.map(asset => asset.line))).filter(isMinorLine))].sort(compareLines);
	const catalog: Catalog = { schemaVersion: SCHEMA_VERSION, generatedAt: new Date().toISOString(), lines, plugins };
	await writeFile(path.join(outDir, "catalog.json"), JSON.stringify(catalog));
	console.log(`Wrote ${plugins.length} plugins, lines ${lines.join(", ")}`);
}

await main();
