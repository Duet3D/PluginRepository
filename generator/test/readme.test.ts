import { test } from "node:test";
import assert from "node:assert/strict";

import { renderReadme } from "../lib/readme.ts";

const render = (source: string): string => renderReadme(source, "owner", "repo", "main");

test("raw HTML and scripts stay inert", () => {
	const html = render("<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>\n\n<div onclick=\"x()\">hi</div>");
	assert.doesNotMatch(html, /<(script|img|div)\b/i);
	assert.doesNotMatch(html, /<[^>]*\son\w+=/i);
	assert.match(html, /&lt;script&gt;/);
});

test("HTML comments are dropped outside code, as on GitHub", () => {
	const html = render("<!-- notice:start -->\n# Title\n\ntext <!-- inline --> more\n<!-- notice:end -->\n\n```\n<!-- kept in code -->\n```");
	assert.doesNotMatch(html, /notice:|inline/);
	assert.match(html, /<h1>Title<\/h1>/);
	assert.match(html, /&lt;!-- kept in code --&gt;/);
});

test("a comment marker inside inline code or left open keeps the rest of the README", () => {
	const html = render("Use `<!--` to open a comment.\n\nSecond paragraph.\n\n## Heading\n\nmore");
	assert.match(html, /Second paragraph/);
	assert.match(html, /<h2>Heading<\/h2>/);
	assert.match(render("text\n<!-- never closed\n\nstill here"), /still here/);
});

test("lone CR line endings keep comments in code blocks", () => {
	assert.match(render("```\r<!-- kept -->\r```\r<!-- gone -->\rafter"), /&lt;!-- kept --&gt;/);
});

test("Vue interpolation is passed through as plain text", () => {
	assert.match(render("{{ constructor.constructor('alert(1)')() }}"), /\{\{ constructor/);
});

test("dangerous link schemes are dropped", () => {
	const html = render("[a](javascript:alert(1)) [b](data:text/html,x) ![c](http://insecure.example/x.png)");
	assert.doesNotMatch(html, /(href|src)="(javascript|data|http):/i);
});

test("relative links resolve against the repository", () => {
	const html = render("[docs](docs/usage.md) ![shot](img/a.png) [top](#install)");
	assert.match(html, /href="https:\/\/github\.com\/owner\/repo\/blob\/main\/docs\/usage\.md"/);
	assert.match(html, /src="https:\/\/raw\.githubusercontent\.com\/owner\/repo\/main\/img\/a\.png"/);
	assert.match(html, /href="#install"/);
});

test("external links open in a new tab without referrer", () => {
	assert.match(render("<https://example.com>"), /target="_blank" rel="noopener noreferrer nofollow ugc"/);
});
