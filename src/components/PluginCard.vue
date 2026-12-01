<style scoped>
.abstract {
	display: -webkit-box;
	-webkit-line-clamp: 3;
	line-clamp: 3;
	-webkit-box-orient: vertical;
	overflow: hidden;
	min-height: 4.5em;
}
</style>

<template>
	<v-card :to="`/plugins/${plugin.id}`" hover rounded="lg" class="h-100 d-flex flex-column">
		<v-card-item>
			<template #prepend>
				<v-avatar :image="`https://github.com/${plugin.author}.png?size=80`" size="40" />
			</template>
			<v-card-title class="text-subtitle-1 font-weight-bold">{{ pluginTitle(plugin) }}</v-card-title>
			<v-card-subtitle>{{ plugin.author }}</v-card-subtitle>
			<template #append>
				<v-chip v-if="plugin.official" color="primary" variant="flat" size="x-small" label>Duet3D</v-chip>
				<v-chip v-else variant="tonal" size="x-small" label>Third-party</v-chip>
			</template>
		</v-card-item>

		<v-card-text class="flex-grow-1 pt-1">
			<p class="abstract text-body-2 mb-3">{{ plugin.abstract }}</p>
			<platform-chips v-if="release" :assets="release.assets" />
		</v-card-text>

		<v-divider />
		<div v-if="release" class="d-flex align-center text-caption text-medium-emphasis px-4 py-2">
			<v-icon :icon="mdiTagOutline" size="small" class="mr-1" />{{ release.tag }}
			<v-chip v-if="release.prerelease" color="orange" size="x-small" label class="ml-1">pre-release</v-chip>
			<v-icon :icon="mdiCalendar" size="small" class="ml-3 mr-1" />{{ formatDate(release.publishedAt) }}
			<v-spacer />
			<v-icon :icon="mdiDownload" size="small" class="mr-1" />{{ plugin.totalDownloads }}
		</div>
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
