<template>
	<v-table density="compact">
		<thead>
			<tr>
				<th>Version</th>
				<th>File</th>
				<th>Platforms</th>
				<th>Size</th>
				<th>Published</th>
			</tr>
		</thead>
		<tbody>
			<template v-for="release in releases" :key="release.tag">
				<tr v-for="asset in release.assets" :key="asset.id">
					<td>
						<a :href="`https://github.com/${repository}/releases/tag/${encodeURIComponent(release.tag)}`" target="_blank" title="Release notes">{{ release.tag }}</a>
						<v-chip v-if="release.prerelease" size="x-small" color="orange" label class="ml-1">pre-release</v-chip>
					</td>
					<td><a :href="asset.url" rel="nofollow">{{ asset.name }}</a></td>
					<td>
						<span v-for="(version, platform) in asset.platforms" :key="platform" class="mr-2 text-no-wrap">
							{{ platformNames[platform] }} {{ version }}
							<v-icon v-if="isExactVersion(version)" :icon="mdiAlertCircleOutline" color="warning" size="small" :title="`Installs only on ${platformNames[platform]} ${version} exactly`" />
						</span>
						<span v-if="asset.platforms.dsf && !asset.sbcRequired" class="text-medium-emphasis">(SBC optional)</span>
					</td>
					<td>{{ formatSize(asset.size) }}</td>
					<td>{{ formatDate(release.publishedAt) }}</td>
				</tr>
			</template>
		</tbody>
	</v-table>
</template>

<script setup lang="ts">
import { mdiAlertCircleOutline } from "@mdi/js";

import { formatDate, formatSize } from "../catalog.ts";
import type { LineRelease } from "../catalog.ts";
import { isExactVersion } from "../../generator/schema.ts";
import type { Platform } from "../../generator/schema.ts";

defineProps<{
	releases: LineRelease[];
	/** owner/repo on GitHub */
	repository: string;
}>();

const platformNames: Record<Platform, string> = { dwc: "DWC", dsf: "DSF", rrf: "RRF" };
</script>
