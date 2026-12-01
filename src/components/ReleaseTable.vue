<style scoped>
.sha {
	font-family: monospace;
}
</style>

<template>
	<v-table density="compact">
		<thead>
			<tr>
				<th>Version</th>
				<th>File</th>
				<th>Platforms</th>
				<th>Size</th>
				<th>Published</th>
				<th>SHA-256</th>
			</tr>
		</thead>
		<tbody>
			<template v-for="release in releases" :key="release.tag">
				<tr v-for="asset in release.assets" :key="asset.id">
					<td>
						{{ release.tag }}
						<v-chip v-if="release.prerelease" size="x-small" color="orange" label class="ml-1">pre-release</v-chip>
					</td>
					<td><a :href="asset.url" rel="nofollow">{{ asset.name }}</a></td>
					<td>
						<span v-for="(version, platform) in asset.platforms" :key="platform" class="mr-2">{{ platformNames[platform] }} {{ version }}</span>
						<span v-if="asset.platforms.dsf && !asset.sbcRequired" class="text-medium-emphasis">(SBC optional)</span>
					</td>
					<td>{{ formatSize(asset.size) }}</td>
					<td>{{ formatDate(release.publishedAt) }}</td>
					<td class="sha" :title="asset.sha256">{{ asset.sha256.substring(0, 12) }}</td>
				</tr>
			</template>
		</tbody>
	</v-table>
</template>

<script setup lang="ts">
import { formatDate, formatSize } from "../catalog.ts";
import type { LineRelease } from "../catalog.ts";
import type { Platform } from "../../generator/schema.ts";

defineProps<{ releases: LineRelease[] }>();

const platformNames: Record<Platform, string> = { dwc: "DWC", dsf: "DSF", rrf: "RRF" };
</script>
