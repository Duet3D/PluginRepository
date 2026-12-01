import { unzipSync, strFromU8 } from "fflate";
import type { CatalogManifest, Platform } from "../schema.ts";

export interface PluginManifest {
	id: string | null;
	name: string | null;
	author: string | null;
	license: string | null;
	homepage: string | null;
	tags: string[];
	platforms: Partial<Record<Platform, string>>;
	sbcRequired: boolean;
	sbcPermissions: string[];
}

function stringArray(value: unknown): string[] {
	return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

const platformKeys: Record<Platform, string> = {
	dwc: "dwcversion",
	dsf: "sbcdsfversion",
	rrf: "rrfversion"
};

function stringOrNull(value: unknown): string | null {
	return (typeof value === "string" && value.trim() !== "") ? value.trim() : null;
}

/** Parse plugin.json, matching keys case-insensitively like DSF does */
export function parseManifest(json: string): PluginManifest {
	const raw = JSON.parse(json) as Record<string, unknown>;
	const fields: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(raw)) {
		fields[key.toLowerCase()] = value;
	}

	const platforms: Partial<Record<Platform, string>> = {};
	for (const [platform, key] of Object.entries(platformKeys) as [Platform, string][]) {
		const version = stringOrNull(fields[key]);
		if (version !== null && /^\d/.test(version)) {
			platforms[platform] = version;
		}
	}

	return {
		id: stringOrNull(fields["id"]),
		name: stringOrNull(fields["name"]),
		author: stringOrNull(fields["author"]),
		license: stringOrNull(fields["license"]),
		homepage: stringOrNull(fields["homepage"]),
		tags: stringArray(fields["tags"]),
		platforms,
		sbcRequired: fields["sbcrequired"] === true,
		sbcPermissions: stringArray(fields["sbcpermissions"])
	};
}

/** Read plugin.json from the root of a plugin zip, null if there is none */
export function readManifestFromZip(zip: Uint8Array): PluginManifest | null {
	const files = unzipSync(zip, { filter: file => file.name === "plugin.json" });
	return files["plugin.json"] ? parseManifest(strFromU8(files["plugin.json"])) : null;
}

export function toCatalogManifest(manifest: PluginManifest, fallbackName: string): CatalogManifest {
	return {
		name: manifest.name ?? fallbackName,
		license: manifest.license,
		homepage: manifest.homepage,
		tags: manifest.tags
	};
}
