import { api } from "./github.ts";

export interface Issue {
	number: number;
	title: string;
	body: string | null;
	state: string;
	user: { login: string };
	labels: { name: string }[];
}

const repository = (): string => process.env.GITHUB_REPOSITORY ?? "Duet3D/PluginRepository";

// LISTING_DRY_RUN=true logs every write to GitHub instead of sending it, for local tests against real issues
async function write<T>(method: string, path: string, body?: unknown): Promise<T | null> {
	if (process.env.LISTING_DRY_RUN === "true") {
		console.error(`[dry run] ${method} ${path} ${(body === undefined) ? "" : JSON.stringify(body)}`);
		return {} as T;
	}
	return await api<T>(method, path, body);
}

/**
 * Parse the body of an issue form into its fields, keyed by the field label.
 * GitHub renders each field as "### Label" followed by the value, and "_No response_" for empty optional fields.
 * HTML comments are dropped and a repeated label throws, so an edited body cannot hide a second value for a field.
 */
export function parseIssueForm(body: string): Record<string, string> {
	const fields: Record<string, string> = {};
	// Repeated until nothing changes, a single pass would turn "<!<!-- x -->--" into a new comment opener
	let text = body, previous;
	do {
		previous = text;
		text = text.replace(/<!--[\s\S]*?(-->|$)/g, "");
	} while (text !== previous);
	for (const section of text.split(/^### /m).slice(1)) {
		const newline = section.indexOf("\n");
		const label = ((newline < 0) ? section : section.substring(0, newline)).trim();
		const value = (newline < 0) ? "" : section.substring(newline + 1).trim();
		if (Object.hasOwn(fields, label)) {
			throw new Error(`The field "${label}" appears more than once`);
		}
		fields[label] = (value === "_No response_") ? "" : value;
	}
	return fields;
}

export interface IssueComment {
	body: string;
	user: { login: string, type: string };
}

export async function listComments(number: number): Promise<IssueComment[]> {
	const comments: IssueComment[] = [];
	for (let page = 1; ; page++) {
		const batch = await api<IssueComment[]>("GET", `/repos/${repository()}/issues/${number}/comments?per_page=100&page=${page}`) ?? [];
		comments.push(...batch);
		if (batch.length < 100) {
			return comments;
		}
	}
}

export async function getIssue(number: number): Promise<Issue> {
	const issue = await api<Issue>("GET", `/repos/${repository()}/issues/${number}`);
	if (issue === null) {
		throw new Error(`Issue #${number} not found`);
	}
	return issue;
}

export async function comment(number: number, text: string): Promise<void> {
	await write("POST", `/repos/${repository()}/issues/${number}/comments`, { body: text });
}

export async function addLabels(number: number, labels: string[]): Promise<void> {
	await write("POST", `/repos/${repository()}/issues/${number}/labels`, { labels });
}

export async function removeLabel(number: number, label: string): Promise<void> {
	await write("DELETE", `/repos/${repository()}/issues/${number}/labels/${encodeURIComponent(label)}`);
}

export async function closeIssue(number: number, reason: "completed" | "not_planned"): Promise<void> {
	await write("PATCH", `/repos/${repository()}/issues/${number}`, { state: "closed", state_reason: reason });
}

/** Whether a user has write access to this repository, i.e. is a maintainer */
export async function isMaintainer(login: string): Promise<boolean> {
	const result = await api<{ permission: string }>("GET", `/repos/${repository()}/collaborators/${encodeURIComponent(login)}/permission`);
	return result !== null && ["admin", "maintain", "write"].includes(result.permission);
}

export async function dispatchWorkflow(file: string, ref: string): Promise<void> {
	await write("POST", `/repos/${repository()}/actions/workflows/${file}/dispatches`, { ref });
}
