<style scoped>
.title-link {
	color: inherit;
	text-decoration: none;
}

.line-select {
	flex: 0 0 130px;
}

.standalone-switch {
	flex: 0 0 auto;
}
</style>

<template>
	<v-app>
		<v-app-bar color="primary" density="comfortable">
			<template #prepend>
				<v-icon :icon="mdiPuzzle" class="ml-2" />
			</template>
			<v-app-bar-title>
				<router-link to="/" class="title-link">
					<span class="d-none d-md-inline">Duet3D Plugin Repository</span>
					<span class="d-md-none">Plugins</span>
				</router-link>
			</v-app-bar-title>

			<v-select v-model="selectedLine" :items="lineItems" :prepend-inner-icon="mdiChip" density="compact" variant="solo-filled" hide-details flat class="line-select mr-3" aria-label="Firmware version" />
			<v-switch v-model="standaloneOnly" :true-icon="mdiCheck" density="compact" color="white" hide-details inset class="standalone-switch mr-2" title="Hide plugins that need an SBC">
				<template #label>
					<span class="d-none d-sm-inline">Standalone mode only</span>
					<span class="d-sm-none">Standalone</span>
				</template>
			</v-switch>

			<v-menu location="bottom end">
				<template #activator="{ props }">
					<v-btn v-bind="props" :prepend-icon="mdiBookOpenVariant" variant="text" aria-label="Guides">
						<span class="d-none d-md-inline">Guides</span>
					</v-btn>
				</template>
				<v-list density="compact">
					<v-list-item to="/guide/submission" :prepend-icon="mdiPlusBox" title="Submit a plugin" />
					<v-list-item to="/guide/update" :prepend-icon="mdiPencil" title="Update a listing" />
					<v-list-item to="/guide/removal" :prepend-icon="mdiDelete" title="Remove a plugin" />
					<v-divider />
					<v-list-item href="https://github.com/Duet3D/DuetWebControl/wiki/Third-Party-Plugins" target="_blank" :prepend-icon="mdiOpenInNew" title="Developing DWC plugins" />
					<v-list-item href="https://github.com/Duet3D/DuetSoftwareFramework/wiki/Third-Party-Plugins" target="_blank" :prepend-icon="mdiOpenInNew" title="Developing DSF plugins" />
				</v-list>
			</v-menu>
			<v-btn href="https://forum.duet3d.com" target="_blank" :icon="mdiForum" aria-label="Forum" title="Forum" class="d-none d-sm-flex" />
			<v-btn href="https://github.com/Duet3D/PluginRepository" target="_blank" :icon="mdiGithub" aria-label="GitHub" title="GitHub" class="d-none d-sm-flex" />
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
import { mdiBookOpenVariant, mdiCheck, mdiChip, mdiDelete, mdiForum, mdiGithub, mdiOpenInNew, mdiPencil, mdiPlusBox, mdiPuzzle } from "@mdi/js";
import { computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import { version } from "../package.json";
import { catalog, defaultLine, disclaimerDismissed, formatDate, isKnownLine, selectedLine, standaloneOnly } from "./catalog.ts";

const route = useRoute(), router = useRouter();

const lineItems = computed(() => catalog.lines.map(line => ({ title: `v${line}`, value: line })));
const catalogSummary = computed(() => `(${catalog.plugins.length} plugins, updated ${formatDate(catalog.generatedAt)}, site v${version}, ${__BUILD_COMMIT__})`);

const lineKey = "pluginRepository.line", standaloneKey = "pluginRepository.standalone", disclaimerKey = "pluginRepository.disclaimerDismissed";

// The prerendered HTML always uses the defaults, so stored choices apply after hydration
onMounted(() => {
	const stored = localStorage.getItem(lineKey);
	if (isKnownLine(route.query.v)) {
		selectedLine.value = route.query.v;
	} else if (isKnownLine(stored)) {
		selectedLine.value = stored;
	}
	standaloneOnly.value = localStorage.getItem(standaloneKey) === "true";
	disclaimerDismissed.value = localStorage.getItem(disclaimerKey) === "true";

	watch(() => route.query.v, value => {
		if (isKnownLine(value)) {
			selectedLine.value = value;
		}
	});

	watch(selectedLine, line => {
		localStorage.setItem(lineKey, line);
		const queryLine = (line === defaultLine) ? undefined : line;
		if (route.query.v !== queryLine) {
			router.replace({ query: { ...route.query, v: queryLine } });
		}
	}, { immediate: true });

	watch(standaloneOnly, value => localStorage.setItem(standaloneKey, String(value)));
	watch(disclaimerDismissed, value => localStorage.setItem(disclaimerKey, String(value)));
});
</script>
