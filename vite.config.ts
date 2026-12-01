import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

import Vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import Vuetify from "vite-plugin-vuetify";

import type { Catalog } from "./generator/schema.ts";

// Registry commits do not bump the version, so the commit identifies a build exactly
function buildCommit(): string {
	try {
		return process.env.GITHUB_SHA?.substring(0, 7) || execSync("git rev-parse --short=7 HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
	} catch {
		return "dev";
	}
}

export default defineConfig({
	base: process.env.SITE_BASE ?? "/",
	define: {
		__BUILD_COMMIT__: JSON.stringify(buildCommit())
	},
	plugins: [
		Vue(),
		Vuetify({ autoImport: true })
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url))
		}
	},
	ssr: {
		noExternal: ["vuetify"]
	},
	ssgOptions: {
		// GitHub Pages serves foo.html for /foo too, so flat files keep the old VuePress .html URLs working
		dirStyle: "flat",
		formatting: "none",
		includedRoutes(paths: string[]): string[] {
			const catalog = JSON.parse(readFileSync(new URL("./generated/catalog.json", import.meta.url), "utf8")) as Catalog;
			const authors = [...new Set(catalog.plugins.map(plugin => plugin.author))];
			// GitHub Pages answers every unknown path with the root 404.html
			return paths.filter(path => !path.includes(":"))
				.concat(["/404"])
				.concat(catalog.plugins.map(plugin => `/plugins/${plugin.id}`))
				.concat(authors.map(author => `/authors/${author}`));
		}
	}
});
