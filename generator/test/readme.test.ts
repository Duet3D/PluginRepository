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
