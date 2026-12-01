import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";

import { stripHtmlComments } from "./text.ts";

// Raw HTML in third-party READMEs is never passed through, it is shown as text
const markdown = new MarkdownIt({ html: false, linkify: true });

function resolveUrl(url: string, base: string): string {
	if (url.startsWith("#")) {
		return url;
	}
	try {
		return new URL(url, base).href;
	} catch {
		return "";
	}
}

/**
 * Drop HTML comments outside fenced and indented code, as GitHub does when it renders a README.
 * With raw HTML disabled, markdown-it would otherwise show them as text
 */
function stripComments(source: string): string {
	const lines = source.split("\n");
	const inCode = new Array<boolean>(lines.length).fill(false);
	for (const token of markdown.parse(source, {})) {
		if ((token.type === "fence" || token.type === "code_block") && token.map) {
			inCode.fill(true, token.map[0], token.map[1]);
		}
	}

	const result: string[] = [];
	for (let start = 0; start < lines.length;) {
		let end = start;
		while (end < lines.length && inCode[end] === inCode[start]) {
			end++;
		}
		const block = lines.slice(start, end).join("\n");
		result.push(inCode[start] ? block : stripHtmlComments(block, true));
		start = end;
	}
	return result.join("\n");
}

/** Render a plugin README to sanitised HTML, resolving relative links against its repository */
export function renderReadme(source: string, owner: string, repo: string, branch: string): string {
	const blobBase = `https://github.com/${owner}/${repo}/blob/${branch}/`;
	const rawBase = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`;

	// markdown-it treats a lone CR as a line break too, the code ranges must count lines the same way
	return sanitizeHtml(markdown.render(stripComments(source.replace(/\r\n?/g, "\n"))), {
		allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2", "del"]),
		allowedAttributes: {
			a: ["href", "title", "target", "rel"],
			img: ["src", "alt", "title", "width", "height"],
			code: ["class"],
			th: ["style"],
			td: ["style"]
		},
		allowedStyles: {
			th: { "text-align": [/^(left|right|center)$/] },
			td: { "text-align": [/^(left|right|center)$/] }
		},
		allowedSchemes: ["http", "https", "mailto"],
		allowedSchemesByTag: { img: ["https"] },
		transformTags: {
			a: (tagName, attribs) => ({
				tagName,
				attribs: { ...attribs, href: resolveUrl(attribs.href ?? "", blobBase), target: "_blank", rel: "noopener noreferrer nofollow ugc" }
			}),
			img: (tagName, attribs) => ({
				tagName,
				attribs: { ...attribs, src: resolveUrl(attribs.src ?? "", rawBase) }
			})
		}
	});
}
