/**
 * Remove HTML comments, repeatedly, because a single pass would turn "<!<!-- x -->--" into a new comment opener.
 * By default an unterminated comment runs to the end, as in HTML. With terminatedOnly, only closed comments that
 * do not start right after a backtick are removed, so text that merely mentions "<!--" in a code span survives
 */
export function stripHtmlComments(text: string, terminatedOnly = false): string {
	const pattern = terminatedOnly ? /(?<!`)<!--[\s\S]*?-->/g : /<!--[\s\S]*?(-->|$)/g;
	let previous;
	do {
		previous = text;
		text = text.replace(pattern, "");
	} while (text !== previous);
	return text;
}
