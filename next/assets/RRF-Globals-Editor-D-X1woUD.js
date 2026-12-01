var e=`<h1>RRF Globals Editor</h1>
<p>A <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">DuetWebControl</a> plugin for RepRapFirmware that lets you view, edit, and create <code>global.*</code> variables directly from the web interface.</p>
<p><img src="https://raw.githubusercontent.com/jaysuk/RRF-Globals-Editor/main/screenshot.png" alt="Globals Editor screenshot" /></p>
<h2>Features</h2>
<ul>
<li><strong>Live list</strong> — all <code>global.*</code> variables are listed automatically and kept up to date as the object model polls</li>
<li><strong>Type-aware editing</strong> — booleans use a true/false dropdown; all other scalar types use a text field</li>
<li><strong>Array support</strong> — arrays show an inline preview and can be expanded to edit individual elements, including nested sub-arrays</li>
<li><strong>Create new variables</strong> — choose a name, type, and value; the plugin sends the correct <code>global</code> G-code command</li>
<li><strong>Search/filter</strong> — filter the variable list by name as you type</li>
</ul>
<h2>Requirements</h2>
<ul>
<li>DuetWebControl 3.6 or later</li>
<li>RepRapFirmware 3.4 or later (global variables support)</li>
</ul>
<h2>Installation</h2>
<ol>
<li>Download <code>GlobalsManager-1.0.0.zip</code> from the <a href="https://github.com/jaysuk/RRF-Globals-Editor/releases" target="_blank" rel="noopener noreferrer nofollow ugc">Releases</a> page (or directly from this repo)</li>
<li>In DuetWebControl, go to <strong>Settings → General → Plugin Management</strong></li>
<li>Click <strong>Upload Plugin</strong> and select the ZIP file</li>
<li>Enable the plugin and reload DWC when prompted</li>
</ol>
<p>The plugin appears under <strong>Plugins → Globals Editor</strong> in the main navigation.</p>
<h2>Usage</h2>
<h3>Viewing variables</h3>
<p>All current <code>global.*</code> variables are listed in the table with their name, type, and current value. The count chip in the top-right shows how many variables are loaded.</p>
<p>Use the <strong>Search variables</strong> box to filter the list by name.</p>
<h3>Editing a value</h3>
<ul>
<li><strong>Boolean</strong> — select <code>true</code> or <code>false</code> from the dropdown, then click <strong>Set</strong></li>
<li><strong>Number / String</strong> — type the new value in the text field, then click <strong>Set</strong></li>
<li>The <strong>Set</strong> button is only enabled when the value differs from the loaded value, so you can see at a glance which fields have pending changes</li>
</ul>
<h3>Editing array elements</h3>
<p>Click the chevron button next to any array variable to expand it. Each element can be edited individually. For nested sub-arrays, enter the value in <code>{1, 2, 3}</code> brace notation.</p>
<h3>Creating a variable</h3>
<p>Use the <strong>Create New Variable</strong> card at the bottom of the page:</p>
<ol>
<li>Enter a variable name (letters, digits, underscores; must start with a letter or underscore)</li>
<li>Choose the type: Number, Boolean, String, or Array</li>
<li>Enter the initial value
<ul>
<li>Arrays can be entered as comma-separated values: <code>1, 2, 3</code> or <code>{1, 2, 3}</code></li>
<li>Strings do not need surrounding quotes — the plugin adds them automatically</li>
</ul>
</li>
<li>Click <strong>Create</strong></li>
</ol>
<p>The plugin sends a <code>global &lt;name&gt; = &lt;value&gt;</code> command to the firmware. The variable will appear in the list on the next object model update.</p>
<h2>Building from source</h2>
<p>This plugin is built against <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">DuetWebControl 3.6</a>. To rebuild:</p>
<ol>
<li>Clone DuetWebControl 3.6 and install its dependencies</li>
<li>Copy <code>plugin.json</code>, <code>index.js</code>, and <code>GlobalsManager.vue</code> into <code>src/plugins/GlobalsManager/</code> inside the DWC repo</li>
<li>Register the plugin in <code>src/plugins/imports.ts</code></li>
<li>Run <code>npm run build-plugin-pkg GlobalsManager</code> from the DWC root</li>
</ol>
<h2>License</h2>
<p>MIT</p>
`;export{e as default};