import { test } from "node:test";
import assert from "node:assert/strict";
import { strToU8, zipSync } from "fflate";

import { parseManifest, readManifestFromZip } from "../lib/manifest.ts";
import { pluginAssets } from "../lib/release.ts";
import type { GitHubAsset, GitHubRelease } from "../lib/github.ts";

test("parseManifest matches keys case-insensitively and skips non-numeric versions", () => {
	const manifest = parseManifest(JSON.stringify({ ID: "Foo", Name: "Foo Plugin", dwcVersion: "3.6", SbcDsfVersion: "3.6.0", rrfVersion: "auto", tags: ["a", 1] }));
	assert.equal(manifest.id, "Foo");
	assert.equal(manifest.name, "Foo Plugin");
	assert.deepEqual(manifest.platforms, { dwc: "3.6", dsf: "3.6.0" });
	assert.deepEqual(manifest.tags, ["a"]);
	assert.equal(manifest.sbcRequired, false);
});

test("parseManifest keeps optional SBC components apart from required ones", () => {
	const optional = parseManifest(JSON.stringify({ dwcVersion: "3.6", sbcDsfVersion: "3.6", sbcPermissions: ["networkAccess"] }));
	assert.equal(optional.sbcRequired, false);
	assert.deepEqual(optional.sbcPermissions, ["networkAccess"]);
	assert.equal(parseManifest(JSON.stringify({ sbcDsfVersion: "3.6", sbcRequired: true })).sbcRequired, true);
});

test("readManifestFromZip reads plugin.json from the zip root only", () => {
	assert.equal(readManifestFromZip(zipSync({ "plugin.json": strToU8(JSON.stringify({ id: "Foo" })) }))?.id, "Foo");
	assert.equal(readManifestFromZip(zipSync({ "sub/plugin.json": strToU8("{}") })), null);
});

function asset(name: string): GitHubAsset {
	return { id: name.length, name, size: 1, updated_at: "", download_count: 0, browser_download_url: name };
}

test("pluginAssets keeps every plugin zip and drops sourcemaps", () => {
	const release: GitHubRelease = {
		tag_name: "1.0", name: null, draft: false, prerelease: false, published_at: null, created_at: "",
		assets: [asset("Foo-1.0.zip"), asset("Foo-1.0-dwc36.zip"), asset("Foo-1.0-srcmap.zip"), asset("notes.txt")]
	};
	assert.deepEqual(pluginAssets(release).map(item => item.name), ["Foo-1.0.zip", "Foo-1.0-dwc36.zip"]);
});
