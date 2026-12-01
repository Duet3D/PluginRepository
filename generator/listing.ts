// Issue-driven listing: node generator/listing.ts <command> <issue number> [change file]
// check validates a new or reopened issue and comments the result. prepare validates again and stores the change,
// write applies a stored change to the working tree and prints the commit message, finish reports it on the issue
// and starts a site build, fail reports an internal error that no other step has explained on the issue.
// Environment: APPROVER is the login that added the list label, COMMITTED whether the commit step changed master.
// Marker files in RUNNER_TEMP record that the issue was already told about a failure and that the change landed.

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { appendFile, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { api, downloadAsset, fetchRepoFile, listReleases } from "./lib/github.ts";
import { addLabels, closeIssue, comment, dispatchWorkflow, getIssue, isMaintainer, listComments, parseIssueForm, removeLabel } from "./lib/issue.ts";
import type { Issue } from "./lib/issue.ts";
import { readManifestFromZip } from "./lib/manifest.ts";
import type { PluginManifest } from "./lib/manifest.ts";
import { pluginAssets } from "./lib/release.ts";
import { assetLine } from "./schema.ts";
import type { RegistryEntry } from "./schema.ts";

const repoRoot = path.resolve(import.meta.dirname, "..");
const siteUrl = "https://plugins.duet3d.com";
const checkMarker = "listing-check";
const botLogin = "github-actions[bot]";
const reportedMarker = process.env.RUNNER_TEMP ? path.join(process.env.RUNNER_TEMP, "listing-reported") : null;
const appliedMarker = process.env.RUNNER_TEMP ? path.join(process.env.RUNNER_TEMP, "listing-applied") : null;

type Kind = "submission" | "update" | "removal" | "report";

const kindLabels: Record<string, Kind> = {
	"plugin-submission": "submission",
	"plugin-update": "update",
	"plugin-removal": "removal",
	"abuse-report": "report"
};

/** Raised for problems the requester or a maintainer can fix, reported on the issue instead of failing silently */
class ListingError extends Error {}

/** Raised when the list label came from someone without write access; the submission itself stays ready */
class ApprovalError extends ListingError {}

function issueKind(issue: Issue): Kind | null {
	const kinds = [...new Set(issue.labels.map(label => kindLabels[label.name]).filter(kind => kind !== undefined))];
	return (kinds.length === 1) ? kinds[0] : null;
}

function formFields(issue: Issue): Record<string, string> {
	try {
		return parseIssueForm(issue.body ?? "");
	} catch (e) {
		throw new ListingError(`The issue form could not be read: ${sanitize((e as Error).message, 200)}.`);
	}
}

/** Text from the issue or a plugin zip, made safe to show in a bot comment: no mentions, code span breaks, HTML comments or line breaks of any kind */
function sanitize(text: string, maxLength = 100): string {
	return text.replace(/[`@<>\r\n\p{Zl}\p{Zp}]/gu, "").substring(0, maxLength);
}

function quote(text: string): string {
	return `\`${sanitize(text)}\``;
}

// These values end up in file names, URLs and commit messages
function isValidName(name: string | undefined, allowSlash = false): name is string {
	const pattern = allowSlash ? /^[A-Za-z0-9._\/-]+$/ : /^[A-Za-z0-9._-]+$/;
	return typeof name === "string" && name.length <= 100 && pattern.test(name) && !name.split("/").some(part => part === "" || part === "." || part === "..");
}

function sameLogin(a: string, b: string): boolean {
	return a.toLowerCase() === b.toLowerCase();
}

function isSameListing(entry: RegistryEntry, author: string, repo: string, submittedBy: string): boolean {
	return sameLogin(entry.author, author) && entry.repo.toLowerCase() === repo.toLowerCase() && sameLogin(entry.submittedBy, submittedBy);
}

function singleLine(value: string | undefined, maxLength: number): string {
	return (value ?? "").replace(/\s+/g, " ").trim().substring(0, maxLength);
}

function bodyHash(issue: Issue): string {
	return createHash("sha256").update((issue.body ?? "").replace(/\r\n/g, "\n")).digest("hex").substring(0, 16);
}

// #region Registry

interface FoundEntry {
	file: string;
	entry: RegistryEntry;
}

/** Find a registry entry by ID, ignoring case: IDs are repository names, which GitHub treats case-insensitively */
async function findEntry(id: string): Promise<FoundEntry | null> {
	const dir = path.join(repoRoot, "plugins");
	const name = (await readdir(dir)).find(file => file.toLowerCase() === `${id.toLowerCase()}.json`);
	return name ? { file: path.join(dir, name), entry: JSON.parse(await readFile(path.join(dir, name), "utf8")) as RegistryEntry } : null;
}

async function writeEntry(file: string, entry: RegistryEntry): Promise<void> {
	await writeFile(file, `${JSON.stringify(entry, null, "\t")}\n`);
}

// #endregion

// #region Submission

interface Submission {
	entry: RegistryEntry;
	/** owner/repo@branch as resolved by GitHub, what the check comment and the approval refer to */
	target: string;
	checks: string[];
	warnings: string[];
}

function readManifest(zip: Uint8Array, assetName: string): PluginManifest | null {
	try {
		return readManifestFromZip(zip);
	} catch (e) {
		throw new ListingError(`${quote(assetName)} is not a valid plugin zip or its \`plugin.json\` cannot be read: ${sanitize(singleLine((e as Error).message, 200), 200)}`);
	}
}

/**
 * Run the submission checks. With relisting allowed, an existing entry for the same repository that came from the
 * same submitter passes too, so approving an issue again after a failure past the commit does no harm
 */
async function checkSubmission(issue: Issue, allowRelisting = false): Promise<Submission> {
	const fields = formFields(issue);
	const url = /^https:\/\/(?:www\.)?github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?\/?$/.exec(fields["GitHub URL"] ?? "");
	const branch = fields["GitHub branch name"] ?? "";
	if (!url || !isValidName(url[1]) || !isValidName(url[2])) {
		throw new ListingError("The GitHub URL must have the form `https://github.com/<owner>/<repository>`.");
	}
	if (!isValidName(branch, true)) {
		throw new ListingError("The branch name is missing or contains invalid characters.");
	}

	// GitHub's own spelling, so case variants and renamed repositories resolve to one ID
	const repository = await api<{ name: string, owner: { login: string }, private: boolean }>("GET", `/repos/${url[1]}/${url[2]}`);
	if (repository === null || repository.private) {
		throw new ListingError(`The repository ${quote(`${url[1]}/${url[2]}`)} does not exist or is not public.`);
	}
	const author = repository.owner.login, repo = repository.name;
	if (!isValidName(author) || !isValidName(repo)) {
		throw new ListingError("The repository name contains characters that cannot be used as a plugin ID.");
	}
	const existing = await findEntry(repo);
	if (existing && !(allowRelisting && isSameListing(existing.entry, author, repo, issue.user.login))) {
		throw new ListingError(`A plugin with the ID ${quote(existing.entry.id)} is already listed. The repository name is the plugin ID, so it must be unique.`);
	}
	if (await api("GET", `/repos/${author}/${repo}/branches/${encodeURIComponent(branch)}`) === null) {
		throw new ListingError(`The branch ${quote(branch)} does not exist in ${quote(`${author}/${repo}`)}.`);
	}

	const checks: string[] = [`Repository ${quote(`${author}/${repo}`)}, branch ${quote(branch)}`], warnings: string[] = [];
	if (await fetchRepoFile(author, repo, branch, "PLUGIN.md") !== null) {
		checks.push("`PLUGIN.md` is used as the plugin page");
	} else if (await fetchRepoFile(author, repo, branch, "README.md") !== null) {
		checks.push("`README.md` is used as the plugin page");
	} else {
		throw new ListingError(`Neither \`PLUGIN.md\` nor \`README.md\` exists on branch ${quote(branch)}.`);
	}

	const release = (await listReleases(author, repo)).find(candidate => pluginAssets(candidate).length > 0);
	if (!release) {
		throw new ListingError("No release has a plugin `.zip` attached.");
	}
	for (const asset of pluginAssets(release)) {
		const manifest = readManifest(await downloadAsset(asset.browser_download_url), asset.name);
		if (manifest === null) {
			throw new ListingError(`${quote(asset.name)} in release ${quote(release.tag_name)} has no \`plugin.json\` at its root.`);
		}
		if (manifest.id === null || manifest.name === null || manifest.author === null) {
			throw new ListingError(`\`plugin.json\` in ${quote(asset.name)} lacks \`id\`, \`name\` or \`author\`.`);
		}
		const line = assetLine(manifest.platforms);
		if (line === null) {
			warnings.push(`${quote(asset.name)} declares no consistent firmware version, so it is only offered under "unknown version".`);
		}
		checks.push(`${quote(asset.name)} from release ${quote(release.tag_name)}: plugin ${quote(manifest.id)}, firmware ${(line === null) ? "unknown" : `v${line}`}`);
	}

	const abstract = singleLine(fields["Summary"], 300);
	if (abstract === "") {
		throw new ListingError("The summary is empty.");
	}
	const forumLink = singleLine(fields["Duet3D Forum Link"], 300);
	const now = new Date().toISOString();
	return {
		entry: {
			id: repo,
			author,
			repo,
			branch,
			abstract,
			forumThread: /^https:\/\/forum\.duet3d\.com\/[^\s"<>]*$/.test(forumLink) ? forumLink : null,
			submittedBy: issue.user.login,
			submittedOn: now,
			updatedOn: now
		},
		target: `${author}/${repo}@${branch}`,
		checks,
		warnings
	};
}

/** The approval must refer to exactly what the last check comment showed, so an edited issue cannot slip another repository in */
async function verifyCheckedState(issue: Issue, target: string): Promise<void> {
	// Only a whole line of a passed-check comment counts, and quoted text can contain neither "<" nor a line break
	const marker = (await listComments(issue.number))
		.filter(entry => entry.user.login === botLogin && entry.body.startsWith("All checks passed for "))
		.map(entry => new RegExp(`^<!-- ${checkMarker} (\\S+) ([0-9a-f]{16}) -->$`, "m").exec(entry.body))
		.filter(match => match !== null)
		.at(-1);
	if (!marker || marker[1] !== target || marker[2] !== bodyHash(issue)) {
		throw new ListingError("The issue changed since the checks last passed, or they never passed. Close and reopen it to run them again, then add the `list` label again.");
	}
}

// #endregion

// #region Update, removal and report

async function requestedEntry(issue: Issue): Promise<FoundEntry> {
	const id = (formFields(issue)["Plugin ID"] ?? "").trim();
	const found = isValidName(id) ? await findEntry(id) : null;
	if (found === null) {
		throw new ListingError(`No plugin with the ID ${quote(id)} is listed. The plugin ID is the name of its GitHub repository.`);
	}
	return found;
}

async function checkRequester(issue: Issue, entry: RegistryEntry): Promise<void> {
	const login = issue.user.login;
	if (!sameLogin(login, entry.submittedBy) && !sameLogin(login, entry.author) && !await isMaintainer(login)) {
		throw new ListingError(`Only the author of ${quote(entry.id)} (${quote(entry.author)}) or the account that submitted it (${quote(entry.submittedBy)}) can request this.`);
	}
}

interface Report {
	plugin_id: string;
	author: string;
	plugin_submitted_on: string;
	description: string;
	steps_reproduce: string;
	additional_description: string;
	timestamp: string;
	issue?: number;
}

// #endregion

// #region Changes

/** A registry change, computed once and then written onto whatever master currently is */
interface Change {
	kind: Kind;
	id: string;
	message: string;
	/** Nothing to do, e.g. a second approval run after the first one closed the issue */
	skip?: boolean;
	entry?: RegistryEntry;
	target?: string;
	author?: string;
	abstract?: string;
	report?: Report;
}

/** Validate an issue against the current registry and compute its change; this is the slow part with network access */
async function prepare(issue: Issue): Promise<Change> {
	switch (issueKind(issue)) {
		case "submission": {
			if (issue.state !== "open" || issue.labels.some(label => label.name === "merged")) {
				return { kind: "submission", id: "", message: "", skip: true };
			}
			const approver = process.env.APPROVER ?? "";
			if (approver === "" || !await isMaintainer(approver)) {
				throw new ApprovalError(`Only maintainers with write access can list plugins, the \`list\` label was added by ${quote(approver)}.`);
			}
			const { entry, target } = await checkSubmission(issue, true);
			await verifyCheckedState(issue, target);
			return { kind: "submission", id: entry.id, entry, target, message: `Listed ${entry.id} (#${issue.number})` };
		}
		case "update": {
			const { entry } = await requestedEntry(issue);
			await checkRequester(issue, entry);
			const abstract = singleLine(formFields(issue)["Summary"], 300);
			if (abstract === "") {
				throw new ListingError("The summary is empty.");
			}
			return { kind: "update", id: entry.id, author: entry.author, abstract, message: `Updated ${entry.id} (#${issue.number})` };
		}
		case "removal": {
			const { entry } = await requestedEntry(issue);
			await checkRequester(issue, entry);
			return { kind: "removal", id: entry.id, author: entry.author, message: `Removed ${entry.id} (#${issue.number})` };
		}
		case "report": {
			const { entry } = await requestedEntry(issue);
			const fields = formFields(issue);
			const report: Report = {
				plugin_id: entry.id,
				author: entry.author,
				plugin_submitted_on: entry.submittedOn,
				description: singleLine(fields["Reason"], 1000),
				steps_reproduce: singleLine(fields["Steps to reproduce"], 1000),
				additional_description: singleLine(fields["Additional Information like specific release/version"], 1000),
				timestamp: new Date().toISOString(),
				issue: issue.number
			};
			return { kind: "report", id: entry.id, report, message: `Recorded a report for ${entry.id} (#${issue.number})` };
		}
		default:
			throw new ListingError("This issue carries no single plugin request label, so there is nothing to do.");
	}
}

/**
 * Apply a prepared change to the working tree. It runs again on every push attempt after a reset to the newest master,
 * so it depends only on the files and is idempotent: a change that is already on master leaves the tree untouched
 */
async function write(change: Change): Promise<void> {
	if (change.skip) {
		return;
	}
	const found = await findEntry(change.id);
	switch (change.kind) {
		case "submission": {
			const entry = change.entry!;
			if (found) {
				if (!isSameListing(found.entry, entry.author, entry.repo, entry.submittedBy)) {
					throw new ListingError(`A plugin with the ID ${quote(change.id)} was listed in the meantime.`);
				}
				return;
			}
			await writeEntry(path.join(repoRoot, "plugins", `${entry.id}.json`), entry);
			return;
		}
		case "update":
			if (!found || !sameLogin(found.entry.author, change.author!)) {
				throw new ListingError(`${quote(change.id)} was removed or replaced in the meantime.`);
			}
			if (found.entry.abstract !== change.abstract) {
				await writeEntry(found.file, { ...found.entry, abstract: change.abstract!, updatedOn: new Date().toISOString() });
			}
			return;
		case "removal":
			if (found && sameLogin(found.entry.author, change.author!)) {
				await rm(found.file);
			}
			return;
		case "report": {
			const file = path.join(repoRoot, "plugin_reported.json");
			const reports = JSON.parse(await readFile(file, "utf8")) as Report[];
			if (!reports.some(report => report.issue === change.report!.issue)) {
				reports.push(change.report!);
				await writeFile(file, `${JSON.stringify(reports, null, 4)}\n`);
			}
			return;
		}
	}
}

// #endregion

// #region Issue feedback

// Labels are removed without looking at an earlier snapshot, a parallel run may have added them since; a missing label is no error
async function setStatus(issue: Issue, status: "ready-to-list" | "not-listed"): Promise<void> {
	await addLabels(issue.number, [status]);
	await removeLabel(issue.number, (status === "ready-to-list") ? "not-listed" : "ready-to-list");
}

async function dropApproval(issue: Issue): Promise<void> {
	if (process.env.APPROVER) {
		await removeLabel(issue.number, "list");
	}
}

async function check(issue: Issue): Promise<boolean> {
	switch (issueKind(issue)) {
		case "submission": {
			const { entry, target, checks, warnings } = await checkSubmission(issue);
			// A maintainer may have listed and closed it while the checks ran
			const current = await getIssue(issue.number);
			if (current.state !== "open" || current.labels.some(label => label.name === "merged")) {
				return false;
			}
			await comment(issue.number, [
				`All checks passed for ${quote(entry.id)}:`,
				...checks.map(text => `- ${text}`),
				...warnings.map(text => `- Warning: ${text}`),
				"",
				"A Duet3D team member will list the plugin.",
				`<!-- ${checkMarker} ${target} ${bodyHash(issue)} -->`
			].join("\n"));
			await setStatus(current, "ready-to-list");
			return false;
		}
		case "update":
		case "removal": {
			await checkRequester(issue, (await requestedEntry(issue)).entry);
			return true;
		}
		case "report":
			await requestedEntry(issue);
			return true;
		default:
			return false;
	}
}

async function finish(issue: Issue, change: Change): Promise<void> {
	const committed = process.env.COMMITTED === "true";
	if (change.skip || (change.kind === "report" && !committed)) {
		return;
	}
	// The registry change is on master already, so the build comes first and the issue housekeeping after it.
	// Also without a commit of this run: an earlier attempt may have landed without dispatching
	await dispatchWorkflow("build_site.yml", "master");
	switch (change.kind) {
		case "submission":
			await comment(issue.number, `Listed ${quote(`${change.entry!.author}/${change.entry!.repo}`)}, branch ${quote(change.entry!.branch)}, as ${quote(change.id)}. The plugin appears at ${siteUrl}/plugins/${change.id} after the site build, usually within ten minutes.`);
			await removeLabel(issue.number, "ready-to-list");
			await removeLabel(issue.number, "not-listed");
			break;
		case "update":
			await comment(issue.number, `Updated. The change appears at ${siteUrl}/plugins/${change.id} after the site build.`);
			break;
		case "removal":
			await comment(issue.number, "Removed. The plugin disappears from the site with the next build. Installations that already exist are not affected.");
			break;
		case "report":
			await comment(issue.number, "Thank you, the report has been recorded and will be looked at.");
			return;
	}
	await addLabels(issue.number, ["merged"]);
	await closeIssue(issue.number, "completed");
}

// #endregion

async function main(): Promise<void> {
	const [command, number, changeFile] = process.argv.slice(2);
	const issue = await getIssue(parseInt(number));
	try {
		switch (command) {
			case "check": {
				const applyNow = await check(issue);
				if (process.env.GITHUB_OUTPUT) {
					await appendFile(process.env.GITHUB_OUTPUT, `apply=${applyNow}\n`);
				}
				break;
			}
			case "prepare":
				await writeFile(changeFile, JSON.stringify(await prepare(issue)));
				break;
			case "write": {
				const change = JSON.parse(await readFile(changeFile, "utf8")) as Change;
				await write(change);
				process.stdout.write(change.message);
				break;
			}
			case "finish":
				await finish(issue, JSON.parse(await readFile(changeFile, "utf8")) as Change);
				break;
			case "fail": {
				const run = `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`;
				if (appliedMarker !== null && existsSync(appliedMarker)) {
					await comment(issue.number, `The change is on master, but updating this issue failed. A maintainer will look into it, see ${run}.`);
				} else if (reportedMarker === null || !existsSync(reportedMarker)) {
					await comment(issue.number, `The listing workflow failed with an internal error and nothing was changed. A maintainer will look into it, see ${run}.`);
				}
				await dropApproval(issue);
				break;
			}
			default:
				throw new Error(`Unknown command ${command}`);
		}
	} catch (e) {
		if (!(e instanceof ListingError)) {
			throw e;
		}
		if (e instanceof ApprovalError) {
			await comment(issue.number, e.message);
		} else {
			const retry = process.env.APPROVER ? "Once that is fixed, a maintainer can add the `list` label again." : "Fix this and close and reopen the issue to run the checks again.";
			await comment(issue.number, `${e.message}\n\n${retry}`);
			if (issueKind(issue) === "submission") {
				await setStatus(issue, "not-listed");
			}
		}
		await dropApproval(issue);
		if (reportedMarker !== null) {
			await writeFile(reportedMarker, "");
		}
		process.exitCode = 1;
	}
}

await main();
