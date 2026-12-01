var e=`<h1>Closed Loop Tuning Plugin</h1>
<p><em>Visualise the performance of your <a href="https://docs.duet3d.com/Duet3D_hardware/Duet_3_family/Duet_3_Expansion_1HCL" target="_blank" rel="noopener noreferrer nofollow ugc">1HCL closed loop controller board</a> or <a href="https://docs.duet3d.com/en/Duet3D_hardware/Duet_3_family/Duet_3_Motor_23CL" target="_blank" rel="noopener noreferrer nofollow ugc">Motor23CL closed loop motor</a>.</em></p>
<p><img src="https://repository-images.githubusercontent.com/392753893/06488b0a-3573-45ae-a2c7-0017f91d7f48" alt="Image of the plugin UI" /></p>
<h2>Getting Started</h2>
<p>To install the plugin into Duet Web Control (DWC):</p>
<ol>
<li>Navigate to the <a href="https://github.com/Duet3D/ClosedLoopTuningPlugin/releases" target="_blank" rel="noopener noreferrer nofollow ugc">latest release</a> and download the <code>closed-loop-plugin.zip</code> asset</li>
<li>Upload the zip folder to DWC by using the 'upload system files' button in the 'system' area</li>
<li>Follow the on-screen instructions for installing the plugin</li>
<li>Navigate to Setting &gt; Machine Specific &gt; Machine Specific Plugins and click the 'Start' button</li>
<li>A 'closed loop' option should appear in the left sidebar - you're ready to start tuning!</li>
</ol>
<p><em>Please note that DWC 3.3.0 is the minimum supported version of DWC. If you have difficulty following the above instructions, or if the plugin does not work as expected, please ensure you have <a href="https://docs.duet3d.com/User_manual/RepRapFirmware/Updating_firmware" target="_blank" rel="noopener noreferrer nofollow ugc">updated to the latest version of DWC</a>.</em></p>
<h2>Contributing and Compiling from source</h2>
<p>If you don't fancy using the latest release, or you wish to contribute changes, you can compile this plugin yourself from source. To do this, you first need to clone the Duet Web Control (DWC) repo from <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">https://github.com/Duet3D/DuetWebControl</a>.</p>
<p>Once you have DWC cloned, copy the <code>/src</code> folder from this repository into the <code>/src/plugins</code> folder in DWC. Then, rename the newly copied <code>/src/plugins/src</code> folder to <code>/src/plugins/ClosedLoopTuning</code>.</p>
<p>Copy the following object into the <code>export default</code> array in DWC's <code>/src/plugins/index.js</code></p>
<pre><code class="language-js">new DwcPlugin({
  id: 'ClosedLoopTuning',
  name: 'Closed Loop Tuning',
  author: 'Louis Irwin, Juan Rosario',
  version,
  loadDwcResources: () =&gt; import(
    /* webpackChunkName: "ClosedLoopTuning" */
    './ClosedLoopTuning/index.js'
  )
})
</code></pre>
<p>If you wish to develop on the plugin, run <code>npm run serve</code> in the DWC directory and open the resulting build in your browser. You can then navigate to Settings &gt; General &gt; Built-in Plugins and click 'start' to run the plugin. Any changes made in <code>/src/plugins/ClosedLoopTuning</code> will then be hot-reloaded and reflected live in the browser.</p>
<h2>Building as an external plugin</h2>
<p>Once you have finished developing, or if you just wish to compile from source, run <code>npm run build-plugin ../ClosedLoopTuningPlugin</code> in the DWC directory where <code>../ClosedLoopTuningPlugin</code> points to this directory.
This will generate a ZIP file in the <code>dist</code> directory within DWC that can be uploaded as a plugin.</p>
`;export{e as default};