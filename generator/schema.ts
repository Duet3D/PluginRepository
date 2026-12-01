// Breaking changes to the catalog format bump this, additions do not
export const SCHEMA_VERSION = 1;

export type Platform = "dwc" | "dsf" | "rrf";

/** Registry entry in plugins/<id>.json, written when a plugin is listed */
export interface RegistryEntry {
	id: string;
	author: string;
	repo: string;
	branch: string;
	abstract: string;
	forumThread: string | null;
	submittedBy: string;
	submittedOn: string;
	updatedOn: string;
}

export interface CatalogAsset {
	/** GitHub asset ID, a re-uploaded file gets a new one */
	id: number;
	name: string;
	url: string;
	size: number;
	sha256: string;
	updatedAt: string;
	downloads: number;
	/** Platform versions declared in the zip's plugin.json */
	platforms: Partial<Record<Platform, string>>;
	/** Firmware line (major.minor) all declared platforms agree on, null if they don't */
	line: string | null;
	/** False for plugins whose SBC component is optional, so they also work on standalone boards */
	sbcRequired: boolean;
	sbcPermissions: string[];
}

export interface CatalogRelease {
	tag: string;
	name: string;
	publishedAt: string;
	prerelease: boolean;
	assets: CatalogAsset[];
}

export interface CatalogManifest {
	name: string;
	license: string | null;
	homepage: string | null;
	tags: string[];
}

export interface CatalogPlugin extends RegistryEntry {
	official: boolean;
	reported: boolean;
	manifest: CatalogManifest | null;
	totalDownloads: number;
	weekStart: string;
	downloadsAtWeekStart: number;
	/** Newest first */
	releases: CatalogRelease[];
}

export interface Catalog {
	schemaVersion: number;
	generatedAt: string;
	/** All firmware lines with at least one asset, newest first */
	lines: string[];
	plugins: CatalogPlugin[];
}

/** Reduce a version string such as "3.5.0-rc.4" to its firmware line "3.5" */
export function parseLine(version: string | undefined | null): string | null {
	const match = /^v?(\d+)\.(\d+)(?:[.\-+].*)?$/.exec((version ?? "").trim());
	return match ? `${parseInt(match[1])}.${parseInt(match[2])}` : null;
}

/** Firmware line of an asset, or null if its platforms disagree or declare none */
export function assetLine(platforms: Partial<Record<Platform, string>>): string | null {
	const versions = Object.values(platforms);
	if (versions.length === 0) {
		return null;
	}

	const lines = versions.map(parseLine);
	return lines.every(line => line !== null && line === lines[0]) ? lines[0] : null;
}

/** Sort firmware lines newest first */
export function compareLines(a: string, b: string): number {
	const [aMajor, aMinor] = a.split(".").map(Number), [bMajor, bMinor] = b.split(".").map(Number);
	return (bMajor - aMajor) || (bMinor - aMinor);
}
