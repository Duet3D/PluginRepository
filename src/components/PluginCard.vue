<style scoped>
.abstract {
	min-height: 3em;
}
</style>

<template>
	<v-card :to="`/plugins/${plugin.id}`" variant="outlined" class="h-100 d-flex flex-column">
		<v-card-title class="d-flex align-center">
			<span class="text-truncate">{{ pluginTitle(plugin) }}</span>
			<v-spacer />
			<v-chip v-if="plugin.official" color="primary" size="x-small" label>Duet3D</v-chip>
			<v-chip v-else size="x-small" label>Third-party</v-chip>
		</v-card-title>
		<v-card-subtitle>by {{ plugin.author }}</v-card-subtitle>
		<v-card-text class="flex-grow-1">
			<p class="abstract mb-2">{{ plugin.abstract }}</p>
			<platform-chips v-if="release" :assets="release.assets" />
		</v-card-text>
		<v-card-actions class="text-caption text-medium-emphasis px-4">
			<template v-if="release">
				<v-icon :icon="mdiTagOutline" size="small" class="mr-1" />{{ release.tag }}
				<v-icon :icon="mdiCalendar" size="small" class="ml-3 mr-1" />{{ formatDate(release.publishedAt) }}
			</template>
			<v-spacer />
			<v-icon :icon="mdiDownload" size="small" class="mr-1" />{{ plugin.totalDownloads }}
		</v-card-actions>
	</v-card>
</template>

<script setup lang="ts">
import { mdiCalendar, mdiDownload, mdiTagOutline } from "@mdi/js";
import { computed } from "vue";

import PlatformChips from "./PlatformChips.vue";
import { formatDate, newestRelease, pluginTitle } from "../catalog.ts";
import type { CatalogPlugin } from "../../generator/schema.ts";

const props = defineProps<{ plugin: CatalogPlugin, line: string }>();

const release = computed(() => newestRelease(props.plugin, props.line));
</script>
