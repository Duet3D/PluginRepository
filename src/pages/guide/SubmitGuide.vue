<template>
	<v-container>
		<h1 class="text-h4 mb-4">Submit a plugin</h1>
		<v-alert type="info" variant="tonal" class="mb-4">
			Plugins are made and maintained by third parties. New submissions get an automated check for malicious code and spam, later releases are not checked. Duet3D does not test, endorse or support listed plugins. You remain responsible for your plugin and every release of it.
		</v-alert>

		<h2 class="text-h6 mb-2">Requirements</h2>
		<ul class="mb-4 ml-6">
			<li>The plugin lives in a public GitHub repository. The repository name identifies the listing and must not be listed yet. The <code>id</code> in <code>plugin.json</code> follows the rules of the plugin documentation and may differ from it.</li>
			<li>The repository has a <code>PLUGIN.md</code> or <code>README.md</code> on the given branch. <code>PLUGIN.md</code> is preferred as the plugin page. Raw HTML in it is shown as text, and relative links and images point to the repository.</li>
			<li>Every GitHub release attaches the plugin as a <code>.zip</code> with <code>plugin.json</code> at its root, see the <a href="https://github.com/Duet3D/DuetSoftwareFramework/wiki/Third-Party-Plugins" target="_blank">plugin documentation</a>. Sourcemap bundles named <code>*-srcmap.zip</code> are ignored.</li>
			<li>Every component declares its version in <code>plugin.json</code>: <code>dwcVersion</code>, <code>sbcDsfVersion</code> and <code>rrfVersion</code>, preferably as <code>major.minor</code> such as <code>3.6</code>. The declared versions must not contradict each other, and the zip is listed under that firmware line. A bare major such as <code>3</code> is listed under every 3.x line, which the plugin documentation discourages. Builds for another line go into separate zips, either in the same release or in their own.</li>
			<li>A plugin with an optional SBC component declares <code>sbcDsfVersion</code> and sets <code>sbcRequired</code> to <code>false</code>, so it is also offered in standalone mode.</li>
		</ul>

		<h2 class="text-h6 mb-2">Submitting</h2>
		<p class="mb-2">
			Open a <a href="https://github.com/Duet3D/PluginRepository/issues/new?template=PluginSubmission.yml" target="_blank">Plugin Submission</a> issue.
			Automated checks, including one for malicious code and spam, run on it and report their result in the issue. A Duet3D team member then adds the plugin to the listing.
		</p>
		<p>New releases of a listed plugin appear automatically within a day, no further issue is needed.</p>
	</v-container>
</template>
