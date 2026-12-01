<template>
	<v-container>
		<disclaimer-alert />

		<v-row dense align="center" class="mb-2">
			<v-col cols="12" md="6">
				<v-text-field v-model="search" :prepend-inner-icon="mdiMagnify" label="Search plugins" density="compact" variant="outlined" hide-details clearable />
			</v-col>
			<v-col cols="7" md="4">
				<v-chip-group v-model="platforms" multiple>
					<v-chip v-for="filter in platformFilters" :key="filter.value" :value="filter.value" :color="filter.color" :prepend-icon="filter.icon" :title="filter.description" :variant="platforms.includes(filter.value) ? 'flat' : 'outlined'">
						{{ filter.title }}
					</v-chip>
				</v-chip-group>
			</v-col>
			<v-col cols="5" md="2">
				<v-select v-model="sortBy" :items="sortItems" :prepend-inner-icon="mdiSort" density="compact" variant="outlined" hide-details aria-label="Sort by" />
			</v-col>
		</v-row>

		<v-row v-if="filteredPlugins.length > 0">
			<v-col v-for="entry in filteredPlugins" :key="entry.plugin.id" cols="12" sm="6" lg="4">
				<plugin-card :plugin="entry.plugin" :line="selectedLine" />
			</v-col>
		</v-row>
		<v-alert v-else type="info" variant="tonal" class="mt-4">
			No plugins match these filters for firmware v{{ selectedLine }}{{ standaloneOnly ? " in standalone mode" : "" }}.
		</v-alert>
	</v-container>
</template>

<script setup lang="ts">
import { mdiChip, mdiMagnify, mdiServer, mdiSort, mdiWeb } from "@mdi/js";
import { computed, ref } from "vue";

import DisclaimerAlert from "../components/DisclaimerAlert.vue";
import PluginCard from "../components/PluginCard.vue";
import { catalog, newestRelease, pluginTitle, selectedLine, standaloneOnly } from "../catalog.ts";
import type { LineRelease } from "../catalog.ts";
import type { CatalogPlugin, Platform } from "../../generator/schema.ts";

interface PluginEntry {
	plugin: CatalogPlugin;
	release: LineRelease;
}

const search = ref<string | null>(""), platforms = ref<Platform[]>([]), sortBy = ref("updated");

const platformFilters: { value: Platform, title: string, description: string, color: string, icon: string }[] = [
	{ value: "dwc", title: "DWC", description: "DuetWebControl", color: "blue", icon: mdiWeb },
	{ value: "dsf", title: "SBC", description: "Single-Board Computer (DSF)", color: "deep-purple", icon: mdiServer },
	{ value: "rrf", title: "RRF", description: "RepRapFirmware", color: "green", icon: mdiChip }
];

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
		.filter(({ release }) => platforms.value.length === 0 || release.assets.some(asset => platforms.value.some(platform => asset.platforms[platform] !== undefined)));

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
