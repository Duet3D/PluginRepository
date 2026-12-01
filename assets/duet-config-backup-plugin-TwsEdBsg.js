var e=`<h1>Duet Config Backup</h1>
<p>Whole-machine configuration backup &amp; restore for DuetWebControl 3.7, as a standalone plugin — the
same feature that ships inside <a href="https://github.com/jaysuk/Flexible-Layouts" target="_blank" rel="noopener noreferrer nofollow ugc">Flexible Layouts</a>, for
anyone who wants it without the rest of that plugin.</p>
<p>See <a href="https://github.com/jaysuk/duet-config-backup-plugin/blob/main/docs.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs.md</a> for the full feature reference (what's backed up, redaction rules, restore
modes, destinations, credential storage).</p>
<h2>Install</h2>
<p>Settings → General → Plugins → Install plugin, then find it under <strong>Plugins → Duet Config Backup</strong>
(<code>/Plugins/DuetConfigBackup</code>).</p>
<h2>Building the plugin ZIP yourself</h2>
<p>If you're not installing a pre-built release, DWC's own <code>build-plugin</code> script needs this repo's
dependencies installed FIRST - it does not install them for you:</p>
<pre><code class="language-bash">git clone https://github.com/jaysuk/duet-config-backup-plugin.git
cd duet-config-backup-plugin
npm install                                       # pulls dwc-config-backup-core, dwc-plugin-runtime, jszip

cd /path/to/DuetWebControl                        # a DWC 3.7 checkout
npm run build-plugin -- /path/to/duet-config-backup-plugin
</code></pre>
<p>Skipping <code>npm install</code> fails with <code>globals option: The function returned undefined, but expected string</code> - the build script can't find the unresolved imports, since they were never installed.</p>
<p>Both <a href="https://www.npmjs.com/package/dwc-config-backup-core" target="_blank" rel="noopener noreferrer nofollow ugc"><code>dwc-config-backup-core</code></a> and
<a href="https://www.npmjs.com/package/dwc-plugin-runtime" target="_blank" rel="noopener noreferrer nofollow ugc"><code>dwc-plugin-runtime</code></a> are published on npmjs.org,
so <code>npm install</code> needs no git access - a plain registry install, same as any other dependency.</p>
<h2>Relationship to Flexible Layouts</h2>
<p>This plugin and Flexible Layouts' own backup feature share one implementation —
<a href="https://github.com/jaysuk/dwc-config-backup-core" target="_blank" rel="noopener noreferrer nofollow ugc"><code>dwc-config-backup-core</code></a> — so a backup made by
one restores cleanly on the other, and on the DWC 3.6 build of this same plugin. Only the DWC-facing
plumbing (machine I/O binding, route registration, i18n) is duplicated per host.</p>
<p>Two things worth knowing if you run this alongside Flexible Layouts on the same printer:</p>
<ul>
<li><strong>Saved destination credentials are NOT shared</strong> — each uses its own <code>localStorage</code> namespace, so
installing both doesn't mean re-typing a GitHub token twice by accident, or auto-sharing it if you
wouldn't want to. Move credentials between them deliberately via the SD-card sync or the
export/import file, both under the Configuration tab's "Credential storage &amp; encryption" section.</li>
<li><strong>The SD-card credential sync file IS shared</strong> (<code>0:/sys/flexible-layouts.credentials.json</code>) — it's
the same encrypted-bundle format regardless of which host wrote it, by design, so either host can
load what the other saved there.</li>
</ul>
<h2>Development</h2>
<pre><code class="language-bash">npm install
npm test                                          # vitest — no DWC checkout needed
DWC_DIR=/path/to/DuetWebControl npm run typecheck
DWC_DIR=/path/to/DuetWebControl npm run verify-build
</code></pre>
<p>Business logic (archive format, redaction, restore planning, destination adapters) lives in
<code>dwc-config-backup-core</code>, not here — see that repo to change any of it. This repo is the DWC-facing
shell: 12 Vue components (copied from Flexible Layouts' <code>src/configBackup/</code>, then adjusted for a
standalone i18n namespace and <code>PLUGIN_MANIFEST_ID</code>), plus the three small pieces of host wiring the
core package can't provide itself (<code>src/model/machineIO.ts</code>, <code>src/model/autoBackupNudges.ts</code>,
<code>src/model/constants.ts</code>).</p>
<h2>License</h2>
<p>GPL-3.0-or-later, inherited from Flexible Layouts, which this plugin's UI was extracted from.</p>
`;export{e as default};