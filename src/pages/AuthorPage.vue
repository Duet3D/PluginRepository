<template>
	<v-container>
		<h1 class="text-h4 mb-1">{{ author }}</h1>
		<p class="mb-4"><a :href="`https://github.com/${author}`" target="_blank">GitHub profile</a></p>

		<v-row>
			<v-col v-for="plugin in plugins" :key="plugin.id" cols="12" sm="6" lg="4">
				<plugin-card :plugin="plugin" :line="selectedLine" />
			</v-col>
		</v-row>
		<v-alert v-if="plugins.length === 0" type="info" variant="tonal">No listed plugins by {{ author }}.</v-alert>
	</v-container>
</template>

<script setup lang="ts">
import { computed } from "vue";

import PluginCard from "../components/PluginCard.vue";
import { catalog, selectedLine } from "../catalog.ts";

const props = defineProps<{ author: string }>();

const plugins = computed(() => catalog.plugins.filter(plugin => plugin.author === props.author));
</script>
