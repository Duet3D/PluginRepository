<template>
	<span>
		<v-chip v-if="hasPlatform('dwc')" size="x-small" class="mr-1" label>DWC</v-chip>
		<v-chip v-if="hasPlatform('dsf')" size="x-small" class="mr-1" label :title="sbcRequired ? 'Needs an SBC' : 'SBC component is optional'">
			{{ sbcRequired ? "SBC" : "SBC optional" }}
		</v-chip>
		<v-chip v-if="hasPlatform('rrf')" size="x-small" class="mr-1" label>RRF</v-chip>
	</span>
</template>

<script setup lang="ts">
import { computed } from "vue";

import type { CatalogAsset, Platform } from "../../generator/schema.ts";

const props = defineProps<{ assets: CatalogAsset[] }>();

const sbcRequired = computed(() => props.assets.some(asset => asset.sbcRequired));

function hasPlatform(platform: Platform): boolean {
	return props.assets.some(asset => asset.platforms[platform] !== undefined);
}
</script>
