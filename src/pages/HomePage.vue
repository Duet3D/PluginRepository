<template>
	<v-container>
		<disclaimer-alert />

		<v-row dense align="center" class="mb-2">
			<v-col cols="12" md="5">
				<v-text-field v-model="search" :prepend-inner-icon="mdiMagnify" label="Search plugins" density="compact" hide-details clearable />
			</v-col>
			<v-col cols="12" md="4">
				<v-chip-group v-model="platforms" multiple column filter>
					<v-chip value="dwc">DWC</v-chip>
					<v-chip value="dsf">SBC</v-chip>
					<v-chip value="rrf">RRF</v-chip>
				</v-chip-group>
			</v-col>
			<v-col cols="6" md="1">
				<v-switch v-model="standaloneOnly" label="Standalone" density="compact" color="primary" hide-details title="Hide plugins that need an SBC" />
			</v-col>
			<v-col cols="6" md="2">
				<v-select v-model="sortBy" :items="sortItems" label="Sort by" density="compact" hide-details />
			</v-col>
		</v-row>

		<v-row v-if="filteredPlugins.length > 0">
			<v-col v-for="entry in filteredPlugins" :key="entry.plugin.id" cols="12" sm="6" lg="4">
				<plugin-card :plugin="entry.plugin" :line="selectedLine" />
			</v-col>
		</v-row>
		<v-alert v-else type="info" variant="tonal" class="mt-4">
			No plugins match these filters for firmware v{{ selectedLine }}.
		</v-alert>
	</v-container>
</template>

<script setup lang="ts">
import { mdiMagnify } from "@mdi/js";
import { computed, ref } from "vue";

import DisclaimerAlert from "../components/DisclaimerAlert.vue";
import PluginCard from "../components/PluginCard.vue";
import { catalog, newestRelease, pluginTitle, selectedLine } from "../catalog.ts";
import type { LineRelease } from "../catalog.ts";
import type { CatalogPlugin, Platform } from "../../generator/schema.ts";

interface PluginEntry {
	plugin: CatalogPlugin;
	release: LineRelease;
}

const search = ref<string | null>(""), platforms = ref<Platform[]>([]), standaloneOnly = ref(false), sortBy = ref("updated");

const sortItems = [
	{ title: "Last release", value: "updated" },
	{ title: "Downloads", value: "downloads" },
	{ title: "Name", value: "name" }
];

const filteredPlugins = computed(() => {
	const query = (search.value ?? "").trim().toLowerCase();
	const entries = catalog.plugins
		.map(plugin => ({ plugin, release: newestRelease(plugin, selectedLine.value) }))
		.filter((entry): entry is PluginEntry => entry.release !== undefined)
		.filter(({ plugin }) => query === "" || [pluginTitle(plugin), plugin.id, plugin.abstract, plugin.author, ...(plugin.manifest?.tags ?? [])].some(text => text.toLowerCase().includes(query)))
		.filter(({ release }) => platforms.value.length === 0 || release.assets.some(asset => platforms.value.some(platform => asset.platforms[platform] !== undefined)))
		.filter(({ release }) => !standaloneOnly.value || release.assets.some(asset => !asset.sbcRequired));

	switch (sortBy.value) {
		case "downloads":
			return entries.sort((a, b) => b.plugin.totalDownloads - a.plugin.totalDownloads);
		case "name":
			return entries.sort((a, b) => pluginTitle(a.plugin).localeCompare(pluginTitle(b.plugin)));
		default:
			return entries.sort((a, b) => b.release.publishedAt.localeCompare(a.release.publishedAt));
	}
});
</script>
