<style scoped>
.title-link {
	color: inherit;
	text-decoration: none;
}

.line-select {
	max-width: 160px;
}
</style>

<template>
	<v-app>
		<v-app-bar color="primary" density="comfortable">
			<v-app-bar-title>
				<router-link to="/" class="title-link">Duet3D Plugin Repository</router-link>
			</v-app-bar-title>

			<v-select v-model="selectedLine" :items="lineItems" label="Firmware" density="compact" variant="solo-filled" hide-details flat class="line-select mr-2" />

			<v-menu>
				<template #activator="{ props }">
					<v-btn v-bind="props" variant="text">Guides</v-btn>
				</template>
				<v-list density="compact">
					<v-list-item to="/guide/submit" title="Submit a plugin" />
					<v-list-item to="/guide/update" title="Update a listing" />
					<v-list-item to="/guide/remove" title="Remove a plugin" />
					<v-divider />
					<v-list-item href="https://docs.duet3d.com/User_manual/Reference/Duet_Web_Control_Manual" target="_blank" title="Developing DWC plugins" />
					<v-list-item href="https://github.com/Duet3D/DuetSoftwareFramework/wiki/Third-Party-Plugins" target="_blank" title="Developing DSF plugins" />
				</v-list>
			</v-menu>
			<v-btn href="https://forum.duet3d.com" target="_blank" variant="text" class="d-none d-sm-flex">Forum</v-btn>
		</v-app-bar>

		<v-main>
			<router-view v-slot="{ Component }">
				<suspense>
					<component :is="Component" :key="$route.path" />
				</suspense>
			</router-view>
		</v-main>

		<v-footer class="justify-center text-caption text-medium-emphasis">
			Listed plugins are made and maintained by third parties.
			<a href="https://github.com/Duet3D/PluginRepository" target="_blank" class="ml-1">Duet3D Plugin Repository</a>
			<span class="ml-1">{{ catalogSummary }}</span>
		</v-footer>
	</v-app>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import { catalog, defaultLine, formatDate, isKnownLine, selectedLine } from "./catalog.ts";

const route = useRoute(), router = useRouter();

const lineItems = computed(() => catalog.lines.map(line => ({ title: `v${line}`, value: line })));
const catalogSummary = computed(() => `(${catalog.plugins.length} plugins, updated ${formatDate(catalog.generatedAt)})`);

const storageKey = "pluginRepository.line";

// The prerendered HTML always uses the default line, so stored choices apply after hydration
onMounted(() => {
	const stored = localStorage.getItem(storageKey);
	if (isKnownLine(route.query.v)) {
		selectedLine.value = route.query.v;
	} else if (isKnownLine(stored)) {
		selectedLine.value = stored;
	}

	watch(() => route.query.v, value => {
		if (isKnownLine(value)) {
			selectedLine.value = value;
		}
	});

	watch(selectedLine, line => {
		localStorage.setItem(storageKey, line);
		const queryLine = (line === defaultLine) ? undefined : line;
		if (route.query.v !== queryLine) {
			router.replace({ query: { ...route.query, v: queryLine } });
		}
	}, { immediate: true });
});
</script>
