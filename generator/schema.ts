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
	/**
	 * Firmware line all declared platforms agree on, null if they don't. Either major.minor ("3.6"),
	 * or a bare major ("3") for a zip that declares itself compatible with every 3.x, see lineMatches
	 */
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
	/** All major.minor firmware lines with at least one asset, newest first */
	lines: string[];
	plugins: CatalogPlugin[];
}

/** Reduce a version string such as "3.5.0-rc.4" to its firmware line "3.5", or a bare major "3" to "3" */
export function parseLine(version: string | undefined | null): string | null {
	const match = /^v?(\d+)(?:\.(\d+))?(?:[.\-+].*)?$/.exec((version ?? "").trim());
	if (!match) {
		return null;
	}
	return (match[2] === undefined) ? `${parseInt(match[1])}` : `${parseInt(match[1])}.${parseInt(match[2])}`;
}

/**
 * Whether an asset line is compatible with a selected major.minor line. DSF and DWC compare plugin versions
 * as prefixes, so a zip declaring "3" installs on every 3.x
 */
export function lineMatches(line: string | null, selected: string): boolean {
	return line !== null && (line === selected || selected.startsWith(`${line}.`));
}

/** Firmware line of an asset: its most specific declared version, null if the others are not prefixes of it or none is declared */
export function assetLine(platforms: Partial<Record<Platform, string>>): string | null {
	const lines = Object.values(platforms).map(parseLine);
	if (lines.length === 0 || lines.some(line => line === null)) {
		return null;
	}

	const mostSpecific = (lines as string[]).reduce((a, b) => (b.split(".").length > a.split(".").length) ? b : a);
	return lines.every(line => lineMatches(line, mostSpecific)) ? mostSpecific : null;
}

/** Whether a declared version is more specific than major.minor, so DSF and DWC only accept that exact version such as "3.6.0" or "3.5.0-rc.4" */
export function isExactVersion(version: string | undefined): boolean {
	return /^v?\d+\.\d+[.\-+]/.test((version ?? "").trim());
}

export function isMinorLine(line: string | null): line is string {
	return line !== null && line.includes(".");
}

/** Sort firmware lines newest first */
export function compareLines(a: string, b: string): number {
	const [aMajor, aMinor] = a.split(".").map(Number), [bMajor, bMinor] = b.split(".").map(Number);
	return (bMajor - aMajor) || (bMinor - aMinor);
}
