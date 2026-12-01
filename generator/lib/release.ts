import type { GitHubAsset, GitHubRelease } from "./github.ts";

/** Plugin zips of a release; sourcemaps ship as separate <id>-<version>-srcmap.zip bundles */
export function pluginAssets(release: GitHubRelease): GitHubAsset[] {
	return release.assets.filter(asset => /\.zip$/i.test(asset.name) && !/-srcmap\.zip$/i.test(asset.name));
}
