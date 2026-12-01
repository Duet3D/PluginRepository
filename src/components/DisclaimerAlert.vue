<template>
	<v-alert type="warning" variant="tonal" density="compact" class="mb-4">
		<template v-if="single">
			This plugin is made and maintained by a third party. Duet3D lists it but does not review, test, endorse or support it. Install it at your own risk.
		</template>
		<template v-else>
			Plugins are made and maintained by third parties. Duet3D lists them but does not review, test, endorse or support them. Install them at your own risk.
		</template>
	</v-alert>
</template>

<script setup lang="ts">
defineProps<{ single?: boolean }>();
</script>
