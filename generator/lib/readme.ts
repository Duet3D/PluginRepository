import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";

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

/** Render a plugin README to sanitised HTML, resolving relative links against its repository */
export function renderReadme(source: string, owner: string, repo: string, branch: string): string {
	const blobBase = `https://github.com/${owner}/${repo}/blob/${branch}/`;
	const rawBase = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`;

	return sanitizeHtml(markdown.render(source), {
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
