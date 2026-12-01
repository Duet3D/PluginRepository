var e=`<h1>RRF Alternative Object Model Browser</h1>
<p>A DuetWebControl (DWC) plugin that provides a richer Object Model browser than the one built into DWC.</p>
<p><img src="https://raw.githubusercontent.com/jaysuk/RRF-Alternative-Object-Model-Browser/main/Screenshot.png" alt="Object Model Browser screenshot" /></p>
<h2>Features</h2>
<ul>
<li><strong>Split-pane layout</strong> — navigable tree on the left, property detail table on the right</li>
<li><strong>Live mode</strong> — when a printer is connected, shows real-time values from the live object model with their types</li>
<li><strong>Reference mode</strong> — when offline, shows the full typed object model schema with descriptions sourced from the DSF C# XML docs (147+ types)</li>
<li><strong>Inline drill-down</strong> — expand objects and arrays inline in the detail panel without leaving the current view</li>
<li><strong>Property search</strong> — search across all class names, property names, types, and descriptions</li>
<li><strong>Path copying</strong> — click the copy icon on any row to copy its full object model path to the clipboard (e.g. <code>boards[0].firmwareVersion</code>)</li>
<li><strong>SBC property tags</strong> — properties flagged as SBC-only or SBC-capable are labelled in the detail panel</li>
<li><strong>Resizable tree panel</strong> — drag the divider to adjust the split</li>
</ul>
<h2>Requirements</h2>
<ul>
<li>DuetWebControl 3.6 or later</li>
<li>Node.js (to run the prebuild script)</li>
</ul>
<h2>Building the plugin</h2>
<h3>1. Regenerate model data (when updating to a new firmware version)</h3>
<pre><code class="language-bat">node prebuild.js
</code></pre>
<p>This reads the TypeScript ObjectModel sources from <code>om-src/</code>, fetches the DSF C# XML documentation from GitHub, and writes <code>src/model-data.js</code>. Commit the updated <code>om-src/</code> sources alongside any schema changes.</p>
<h3>2. Build the plugin ZIP</h3>
<pre><code class="language-bat">build.bat
</code></pre>
<p>This requires DuetWebControl to be checked out locally. Edit the <code>DWC_DIR</code> variable at the top of <code>build.bat</code> to point to your local DWC source folder. The script will build the plugin and copy the resulting ZIP to this folder.</p>
<p>The ZIP file is excluded from version control — attach it to a GitHub Release for distribution.</p>
<h2>Installation</h2>
<ol>
<li>Download the latest <code>OmBrowser-x.x.x.zip</code> from the <a href="https://github.com/jaysuk/RRF-Alternative-Object-Model-Browser/releases" target="_blank" rel="noopener noreferrer nofollow ugc">Releases</a> page</li>
<li>In DWC, go to <strong>Settings → Plugins → External plugins</strong></li>
<li>Click <strong>Install plugin</strong> and upload the ZIP</li>
</ol>
<h2>Standalone viewer</h2>
<p>A standalone HTML viewer (<code>viewer/index.html</code>) is also included. Open it directly in a browser — no build step or server needed. It parses the same TypeScript sources and DSF docs client-side and provides a read-only reference browser without requiring a printer connection.</p>
<h2>Development</h2>
<p>The plugin source lives in <code>src/</code>:</p>
<table>
<thead>
<tr>
<th>File</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>src/OmBrowser.vue</code></td>
<td>Main Vue component — tree, detail panel, search, resize</td>
</tr>
<tr>
<td><code>src/index.js</code></td>
<td>DWC plugin entry point</td>
</tr>
<tr>
<td><code>src/model-data.js</code></td>
<td>Auto-generated model + descriptions bundle (gitignored)</td>
</tr>
</tbody>
</table>
<p><code>prebuild.js</code> generates <code>model-data.js</code> by:</p>
<ol>
<li>Parsing all <code>.ts</code> files under <code>om-src/</code> to extract class and enum definitions</li>
<li>Fetching C# XML doc comments from the <a href="https://github.com/Duet3D/DuetSoftwareFramework" target="_blank" rel="noopener noreferrer nofollow ugc">DuetSoftwareFramework</a> repo on GitHub</li>
<li>Writing the merged output as a single ES module</li>
</ol>
<h2>License</h2>
<p>LGPL-2.1</p>
`;export{e as default};