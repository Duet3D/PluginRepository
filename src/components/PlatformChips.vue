<template>
	<div class="d-flex flex-wrap ga-1">
		<v-chip v-if="hasPlatform('dwc')" :prepend-icon="mdiWeb" color="blue" variant="tonal" size="x-small" label title="DuetWebControl">DWC</v-chip>
		<v-chip v-if="hasPlatform('dsf')" :prepend-icon="mdiServer" :color="sbcRequired ? 'deep-purple' : 'teal'" variant="tonal" size="x-small" label :title="sbcRequired ? 'Single-Board Computer (DSF) required' : 'Single-Board Computer (DSF) component is optional'">
			{{ sbcRequired ? "SBC" : "SBC optional" }}
		</v-chip>
		<v-chip v-if="hasPlatform('rrf')" :prepend-icon="mdiChip" color="green" variant="tonal" size="x-small" label title="RepRapFirmware">RRF</v-chip>
	</div>
</template>

<script setup lang="ts">
import { mdiChip, mdiServer, mdiWeb } from "@mdi/js";
import { computed } from "vue";

import type { CatalogAsset, Platform } from "../../generator/schema.ts";

const props = defineProps<{ assets: CatalogAsset[] }>();

const sbcRequired = computed(() => props.assets.some(asset => asset.sbcRequired));

function hasPlatform(platform: Platform): boolean {
	return props.assets.some(asset => asset.platforms[platform] !== undefined);
}
</script>
