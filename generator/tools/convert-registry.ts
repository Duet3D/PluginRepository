// Converts the front matter of the VuePress plugin pages (src/plugins/*.md) into registry entries
// Usage: node generator/tools/convert-registry.ts <dir with plugin .md files>

import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

import type { RegistryEntry } from "../schema.ts";

function frontMatter(markdown: string): Record<string, string> {
	const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(markdown)?.[1] ?? "";
	const fields: Record<string, string> = {};
	for (const line of block.split(/\r?\n/)) {
		const match = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
		if (match) {
			fields[match[1]] = match[2].trim();
		}
	}
	return fields;
}

const sourceDir = process.argv[2];
if (!sourceDir) {
	throw new Error("Usage: node generator/tools/convert-registry.ts <dir with plugin .md files>");
}

const targetDir = path.resolve(import.meta.dirname, "../../plugins");
await mkdir(targetDir, { recursive: true });

for (const file of (await readdir(sourceDir)).filter(file => file.endsWith(".md")).sort()) {
	const fields = frontMatter(await readFile(path.join(sourceDir, file), "utf8"));
	const entry: RegistryEntry = {
		id: fields.repo,
		author: fields.author,
		repo: fields.repo,
		branch: fields.branch,
		abstract: fields.abstract,
		forumThread: null,
		submittedBy: fields.plugin_submitted_by,
		submittedOn: fields.plugin_submitted_on,
		updatedOn: fields.plugin_updated_on ?? fields.plugin_submitted_on
	};
	if (Object.values(entry).some(value => value === undefined || value === "")) {
		throw new Error(`${file} lacks registry fields: ${JSON.stringify(entry)}`);
	}
	await writeFile(path.join(targetDir, `${entry.id}.json`), `${JSON.stringify(entry, null, "\t")}\n`);
	console.log(`${file} -> plugins/${entry.id}.json`);
}
