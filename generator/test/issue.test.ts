import { test } from "node:test";
import assert from "node:assert/strict";

import { parseIssueForm } from "../lib/issue.ts";

test("parseIssueForm reads fields by their label", () => {
	const body = "### Summary\n\nA plugin\n\n### GitHub URL\n\nhttps://github.com/owner/repo\n\n### Duet3D Forum Link\n\n_No response_\n\n### Terms and Conditions\n\n- [x] I confirm";
	assert.deepEqual(parseIssueForm(body), {
		"Summary": "A plugin",
		"GitHub URL": "https://github.com/owner/repo",
		"Duet3D Forum Link": "",
		"Terms and Conditions": "- [x] I confirm"
	});
});

test("parseIssueForm ignores fields hidden in HTML comments and rejects repeated fields", () => {
	assert.deepEqual(parseIssueForm("### GitHub URL\n\nhttps://github.com/good/repo\n\n<!--\n### GitHub URL\nhttps://github.com/evil/repo\n-->"), { "GitHub URL": "https://github.com/good/repo" });
	assert.throws(() => parseIssueForm("### GitHub URL\n\na\n\n### GitHub URL\n\nb"), /more than once/);
	assert.deepEqual(parseIssueForm("### A\n\n1\n<!<!-- z -->-- hidden\n### A\n\n2 -->"), { "A": "1" });
});

test("parseIssueForm keeps multi-line values and ignores text before the first field", () => {
	assert.deepEqual(parseIssueForm("intro\n### Reason\n\nline 1\nline 2\n"), { "Reason": "line 1\nline 2" });
	assert.deepEqual(parseIssueForm(""), {});
});
