<style scoped>
.readme :deep(img) {
	max-width: 100%;
}

.readme :deep(pre) {
	overflow-x: auto;
	padding: 8px;
	background: rgba(128, 128, 128, 0.1);
}

.readme :deep(table) {
	border-collapse: collapse;
}

.readme :deep(th),
.readme :deep(td) {
	border: 1px solid rgba(128, 128, 128, 0.4);
	padding: 4px 8px;
}
</style>

<template>
	<v-container>
		<div class="d-flex align-center flex-wrap mb-1">
			<h1 class="text-h4 mr-3">{{ pluginTitle(plugin) }}</h1>
			<v-chip v-if="plugin.official" color="primary" size="small" label>Duet3D</v-chip>
			<v-chip v-else size="small" label>Third-party</v-chip>
		</div>
		<p class="text-medium-emphasis mb-4">
			{{ plugin.abstract }} &middot; by <router-link :to="`/authors/${plugin.author}`">{{ plugin.author }}</router-link>
		</p>

		<disclaimer-alert single />

		<v-row>
			<v-col cols="12" lg="8" order="2" order-lg="1">
				<v-card variant="outlined" class="mb-4">
					<v-card-title>Downloads for firmware v{{ selectedLine }}</v-card-title>
					<release-table v-if="lineReleases.length > 0" :releases="lineReleases" />
					<v-card-text v-else>
						This plugin has no release for firmware v{{ selectedLine }}.
						<template v-if="otherLines.length > 0">Releases exist for v{{ otherLines.join(", v") }}, choose another firmware line at the top.</template>
					</v-card-text>
				</v-card>

				<v-expansion-panels v-if="unknownReleases.length > 0" class="mb-4">
					<v-expansion-panel title="Releases without a consistent firmware version">
						<v-expansion-panel-text>
							<release-table :releases="unknownReleases" />
						</v-expansion-panel-text>
					</v-expansion-panel>
				</v-expansion-panels>

				<v-card variant="outlined">
					<v-card-text class="readme" v-html="readme" />
				</v-card>
			</v-col>

			<v-col cols="12" lg="4" order="1" order-lg="2">
				<v-card variant="outlined">
					<v-list density="compact">
						<v-list-item :prepend-icon="mdiDownload" :title="`${plugin.totalDownloads} downloads`" :subtitle="`${weeklyDownloads(plugin)} this week`" />
						<v-list-item v-if="manifest.license" :prepend-icon="mdiScaleBalance" :title="manifest.license" subtitle="Licence" />
						<v-list-item :prepend-icon="mdiGithub" :href="`https://github.com/${plugin.author}/${plugin.repo}`" target="_blank" title="Source code" />
						<v-list-item v-if="manifest.homepage" :prepend-icon="mdiHome" :href="manifest.homepage" target="_blank" rel="nofollow" title="Homepage" />
						<v-list-item v-if="plugin.forumThread" :prepend-icon="mdiForum" :href="plugin.forumThread" target="_blank" title="Forum thread" />
						<v-list-item :prepend-icon="mdiCalendar" :title="formatDate(plugin.submittedOn)" subtitle="Listed since" />
						<v-list-item :prepend-icon="mdiAlertOctagon" :href="reportUrl(plugin)" target="_blank" title="Report this plugin" base-color="error" />
					</v-list>
					<v-card-text v-if="manifest.tags.length > 0">
						<v-chip v-for="tag in manifest.tags" :key="tag" size="small" class="mr-1 mb-1">{{ tag }}</v-chip>
					</v-card-text>
				</v-card>
			</v-col>
		</v-row>
	</v-container>
</template>

<script setup lang="ts">
import { mdiAlertOctagon, mdiCalendar, mdiDownload, mdiForum, mdiGithub, mdiHome, mdiScaleBalance } from "@mdi/js";
import { computed } from "vue";

import DisclaimerAlert from "./DisclaimerAlert.vue";
import ReleaseTable from "./ReleaseTable.vue";
import { formatDate, pluginTitle, releasesForLine, reportUrl, selectedLine, weeklyDownloads } from "../catalog.ts";
import type { CatalogManifest, CatalogPlugin } from "../../generator/schema.ts";

const props = defineProps<{
	plugin: CatalogPlugin;
	/** Sanitised by the generator, see generator/lib/readme.ts */
	readme: string;
}>();

const manifest = computed<CatalogManifest>(() => props.plugin.manifest ?? { name: props.plugin.id, license: null, homepage: null, tags: [] });
const lineReleases = computed(() => releasesForLine(props.plugin, selectedLine.value));
const unknownReleases = computed(() => releasesForLine(props.plugin, null));
const otherLines = computed(() => [...new Set(props.plugin.releases.flatMap(release => release.assets.map(asset => asset.line)).filter(line => line !== null && line !== selectedLine.value))]);
</script>
