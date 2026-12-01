import { ref } from "vue";

import catalogJson from "../generated/catalog.json";
import { lineMatches } from "../generator/schema.ts";
import type { Catalog, CatalogAsset, CatalogPlugin, CatalogRelease } from "../generator/schema.ts";

export const catalog = catalogJson as Catalog;

export interface LineRelease extends CatalogRelease {
	/** Only the assets for the selected line and standalone mode */
	assets: CatalogAsset[];
}

/** Newest firmware line that has at least one stable release */
export const defaultLine = catalog.lines.find(line => catalog.plugins.some(plugin => plugin.releases.some(release => !release.prerelease && release.assets.some(asset => lineMatches(asset.line, line))))) ?? catalog.lines[0] ?? "";

/** Selected firmware line, shared by all pages */
export const selectedLine = ref(defaultLine);

/** Hide plugin zips that need an SBC, shared by all pages */
export const standaloneOnly = ref(false);

export const disclaimerDismissed = ref(false);

export function isKnownLine(line: unknown): line is string {
	return typeof line === "string" && catalog.lines.includes(line);
}

export function findPlugin(id: string): CatalogPlugin | undefined {
	return catalog.plugins.find(plugin => plugin.id === id);
}

export function releasesForLine(plugin: CatalogPlugin, line: string | null): LineRelease[] {
	return plugin.releases
		.map(release => ({ ...release, assets: release.assets.filter(asset => ((line === null) ? asset.line === null : lineMatches(asset.line, line)) && !(standaloneOnly.value && asset.sbcRequired)) }))
		.filter(release => release.assets.length > 0);
}

/** Newest stable release for a line, or the newest prerelease if there is no stable one */
export function newestRelease(plugin: CatalogPlugin, line: string): LineRelease | undefined {
	const releases = releasesForLine(plugin, line);
	return releases.find(release => !release.prerelease) ?? releases[0];
}

export function pluginTitle(plugin: CatalogPlugin): string {
	return plugin.manifest?.name ?? plugin.id;
}

export function weeklyDownloads(plugin: CatalogPlugin): number {
	return plugin.totalDownloads - plugin.downloadsAtWeekStart;
}

export function formatSize(bytes: number): string {
	return (bytes < 1024 * 1024) ? `${(bytes / 1024).toFixed(1)} KiB` : `${(bytes / 1024 / 1024).toFixed(1)} MiB`;
}

export function formatDate(iso: string): string {
	return iso.substring(0, 10);
}

export function reportUrl(plugin: CatalogPlugin): string {
	const query = new URLSearchParams({ assignees: "chrishamm", labels: "abuse-report", template: "PluginReport.yml", title: `[PluginReport]: ${plugin.id}`, PluginID: plugin.id });
	return `https://github.com/Duet3D/PluginRepository/issues/new?${query}`;
}
