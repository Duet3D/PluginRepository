<template>
	<plugin-details v-if="plugin" :plugin="plugin" :readme="readme" />
	<not-found-page v-else />
</template>

<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { computed } from "vue";

import PluginDetails from "../components/PluginDetails.vue";
import NotFoundPage from "./NotFoundPage.vue";
import { findPlugin, pluginTitle } from "../catalog.ts";

const props = defineProps<{ id: string }>();

const plugin = computed(() => findPlugin(props.id));

const readmes = import.meta.glob<string>("../../generated/readme/*.html", { query: "?raw", import: "default" });
const readme = await readmes[`../../generated/readme/${props.id}.html`]?.() ?? "";

useHead(() => plugin.value ? { title: `${pluginTitle(plugin.value)} - Duet3D Plugin Repository`, meta: [{ name: "description", content: plugin.value.abstract }] } : { title: "Not found - Duet3D Plugin Repository" });
</script>
