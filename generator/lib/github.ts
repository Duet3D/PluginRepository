export interface GitHubAsset {
	id: number;
	name: string;
	size: number;
	updated_at: string;
	download_count: number;
	browser_download_url: string;
}

export interface GitHubRelease {
	tag_name: string;
	name: string | null;
	draft: boolean;
	prerelease: boolean;
	published_at: string | null;
	created_at: string;
	assets: GitHubAsset[];
}

function headers(): Record<string, string> {
	const result: Record<string, string> = {
		"Accept": "application/vnd.github+json",
		"User-Agent": "Duet3D-PluginRepository"
	};
	if (process.env.GITHUB_TOKEN) {
		result["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
	}
	return result;
}

/** fetch with retries on network errors and 5xx responses, which GitHub returns now and then */
async function fetchWithRetry(url: string, init?: RequestInit): Promise<Response> {
	for (let attempt = 1; ; attempt++) {
		try {
			const response = await fetch(url, init);
			if (response.status < 500 || attempt === 3) {
				return response;
			}
		} catch (e) {
			if (attempt === 3) {
				throw e;
			}
		}
		await new Promise(resolve => setTimeout(resolve, attempt * 2000));
	}
}

async function request(url: string): Promise<Response> {
	const response = await fetchWithRetry(url, { headers: headers() });
	if (!response.ok) {
		throw new Error(`GET ${url} failed: ${response.status} ${response.statusText}`);
	}
	return response;
}

/** All published releases of a repository, newest first */
export async function listReleases(owner: string, repo: string): Promise<GitHubRelease[]> {
	const releases: GitHubRelease[] = [];
	for (let page = 1; ; page++) {
		const batch = await (await request(`https://api.github.com/repos/${owner}/${repo}/releases?per_page=100&page=${page}`)).json() as GitHubRelease[];
		releases.push(...batch.filter(release => !release.draft));
		if (batch.length < 100) {
			return releases;
		}
	}
}

export async function downloadAsset(url: string): Promise<Uint8Array> {
	return new Uint8Array(await (await request(url)).arrayBuffer());
}

/** Raw file from a repository branch, null if it does not exist */
export async function fetchRepoFile(owner: string, repo: string, branch: string, path: string): Promise<string | null> {
	const response = await fetchWithRetry(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`);
	if (response.status === 404) {
		return null;
	}
	if (!response.ok) {
		throw new Error(`Fetching ${path} from ${owner}/${repo}@${branch} failed: ${response.status}`);
	}
	return await response.text();
}
