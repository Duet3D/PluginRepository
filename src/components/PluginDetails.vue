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
		<div class="d-flex align-center flex-wrap ga-2 mb-1">
			<v-btn :icon="mdiArrowLeft" variant="text" density="comfortable" aria-label="Back" title="Back" @click="goBack" />
			<v-avatar :image="`https://github.com/${plugin.author}.png?size=80`" size="40" />
			<h1 class="text-h4">{{ pluginTitle(plugin) }}</h1>
			<v-chip v-if="plugin.official" color="primary" variant="flat" size="small" label>Duet3D</v-chip>
			<v-chip v-else variant="tonal" size="small" label>Third-party</v-chip>
			<v-spacer />
			<v-btn v-if="latestAsset" :href="latestAsset.url" :prepend-icon="mdiDownload" color="primary" rel="nofollow">
				Download {{ latestRelease?.tag }}
			</v-btn>
		</div>
		<p class="text-medium-emphasis mb-4">
			{{ plugin.abstract }} &middot; by <router-link :to="`/authors/${plugin.author}`">{{ plugin.author }}</router-link>
		</p>

		<disclaimer-alert single />

		<v-row>
			<v-col cols="12" lg="8" order="2" order-lg="1">
				<v-btn-toggle v-model="view" mandatory color="primary" variant="outlined" divided density="comfortable" class="mb-4">
					<v-btn value="overview" :prepend-icon="mdiTextBoxOutline">Overview</v-btn>
					<v-btn value="downloads" :prepend-icon="mdiDownload">Downloads ({{ downloadCount }})</v-btn>
				</v-btn-toggle>

				<v-card v-if="view === 'overview'" rounded="lg">
					<v-card-text class="readme pa-6" v-html="readme" />
				</v-card>

				<template v-else>
					<v-card rounded="lg" class="mb-4">
						<v-card-title class="text-subtitle-1">Firmware v{{ selectedLine }}{{ standaloneOnly ? ", standalone mode" : "" }}</v-card-title>
						<release-table v-if="lineReleases.length > 0" :releases="lineReleases" :repository="`${plugin.author}/${plugin.repo}`" />
						<v-card-text v-else>
							This plugin has no release for firmware v{{ selectedLine }}{{ standaloneOnly ? " in standalone mode" : "" }}.
							<template v-if="otherLines.length > 0">Releases exist for v{{ otherLines.join(", v") }}, choose another firmware version at the top.</template>
						</v-card-text>
					</v-card>

					<v-expansion-panels v-if="unknownReleases.length > 0">
						<v-expansion-panel title="Releases without a consistent firmware version">
							<v-expansion-panel-text>
								<release-table :releases="unknownReleases" :repository="`${plugin.author}/${plugin.repo}`" />
							</v-expansion-panel-text>
						</v-expansion-panel>
					</v-expansion-panels>
				</template>
			</v-col>

			<v-col cols="12" lg="4" order="1" order-lg="2">
				<v-card rounded="lg">
					<v-card-title class="text-subtitle-1 font-weight-bold pt-4 px-4">Details</v-card-title>
					<v-list density="compact" bg-color="transparent" class="px-1">
						<v-list-item :prepend-icon="mdiDownload" :title="`${plugin.totalDownloads} downloads`" :subtitle="`${weeklyDownloads(plugin)} this week`" />
						<v-list-item v-if="manifest.license" :prepend-icon="mdiScaleBalance" :title="manifest.license" subtitle="Licence" />
						<v-list-item :prepend-icon="mdiCalendar" :title="formatDate(plugin.submittedOn)" subtitle="Listed since" />
					</v-list>
					<v-card-text v-if="manifest.tags.length > 0" class="pt-2">
						<v-chip v-for="tag in manifest.tags" :key="tag" size="small" class="mr-1 mb-1">{{ tag }}</v-chip>
					</v-card-text>

					<v-divider />
					<v-card-text class="d-flex flex-column ga-2">
						<v-btn :href="`https://github.com/${plugin.author}/${plugin.repo}`" target="_blank" :prepend-icon="mdiGithub" variant="tonal" block>Source code</v-btn>
						<v-btn v-if="manifest.homepage" :href="manifest.homepage" target="_blank" rel="nofollow" :prepend-icon="mdiHome" variant="tonal" block>Homepage</v-btn>
						<v-btn v-if="plugin.forumThread" :href="plugin.forumThread" target="_blank" :prepend-icon="mdiForum" variant="tonal" block>Forum thread</v-btn>
						<v-btn :href="reportUrl(plugin)" target="_blank" :prepend-icon="mdiAlertOctagon" color="error" variant="outlined" block>Report this plugin</v-btn>
					</v-card-text>
				</v-card>
			</v-col>
		</v-row>
	</v-container>
</template>

<script setup lang="ts">
import { mdiAlertOctagon, mdiArrowLeft, mdiCalendar, mdiDownload, mdiForum, mdiGithub, mdiHome, mdiScaleBalance, mdiTextBoxOutline } from "@mdi/js";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

import DisclaimerAlert from "./DisclaimerAlert.vue";
import ReleaseTable from "./ReleaseTable.vue";
import { formatDate, newestRelease, pluginTitle, releasesForLine, reportUrl, selectedLine, standaloneOnly, weeklyDownloads } from "../catalog.ts";
import { isMinorLine } from "../../generator/schema.ts";
import type { CatalogManifest, CatalogPlugin } from "../../generator/schema.ts";

const props = defineProps<{
	plugin: CatalogPlugin;
	/** Sanitised by the generator, see generator/lib/readme.ts */
	readme: string;
}>();

const router = useRouter();

const view = ref("overview");

const manifest = computed<CatalogManifest>(() => props.plugin.manifest ?? { name: props.plugin.id, license: null, homepage: null, tags: [] });
const lineReleases = computed(() => releasesForLine(props.plugin, selectedLine.value));
const unknownReleases = computed(() => releasesForLine(props.plugin, null));
const downloadCount = computed(() => [...lineReleases.value, ...unknownReleases.value].reduce((sum, release) => sum + release.assets.length, 0));
const otherLines = computed(() => [...new Set(props.plugin.releases.flatMap(release => release.assets.map(asset => asset.line)).filter(isMinorLine).filter(line => line !== selectedLine.value))]);

const latestRelease = computed(() => newestRelease(props.plugin, selectedLine.value));
// A release with several zips for the same line has no single obvious download
const latestAsset = computed(() => (latestRelease.value?.assets.length === 1) ? latestRelease.value.assets[0] : undefined);

function goBack(): void {
	if (window.history.state?.back) {
		router.back();
	} else {
		router.push("/");
	}
}
</script>
