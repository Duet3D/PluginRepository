<template>
	<v-alert type="warning" variant="tonal" density="compact" class="mb-4">
		<template v-if="single">
			This plugin is made and maintained by a third party. It got an automated check for malicious code and spam when it was submitted, later releases are not checked. Duet3D does not test, endorse or support it. Install it at your own risk.
		</template>
		<template v-else>
			Plugins are made and maintained by third parties. New submissions get an automated check for malicious code and spam, later releases are not checked. Duet3D does not test, endorse or support listed plugins. Install them at your own risk.
		</template>
	</v-alert>
</template>

<script setup lang="ts">
defineProps<{ single?: boolean }>();
</script>
