var e=`<h1>Flexible Layouts</h1>
<p>A <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">DuetWebControl</a> (DWC) plugin that gives you complete,
drag-and-drop control over the interface: rearrange panels on a page, build your own pages, add
buttons / live read-outs / charts, recolour everything, make widgets react to the machine, keep
multiple switchable interfaces, and share it all as a file.</p>
<blockquote>
<p><strong>Compatibility:</strong> requires the <strong>Vue 3 / Vuetify 4 DWC</strong> (3.7-alpha or later). It will <strong>not</strong>
load on the older Vue 2 DWC (3.5 / 3.6) bundled with current RepRapFirmware.</p>
</blockquote>
<h2>Install</h2>
<ol>
<li>Download the latest <code>FlexibleLayouts-*.zip</code> from the <a href="https://github.com/jaysuk/Flexible-Layouts/releases" target="_blank" rel="noopener noreferrer nofollow ugc">Releases</a> page (or build it
yourself — see <a href="#building" target="_blank" rel="noopener noreferrer nofollow ugc">Building</a>).</li>
<li>In DWC: <strong>Settings → Plugins → Install plugin</strong>, pick the ZIP, then click the plugin row to
<strong>Start</strong> it.</li>
<li>Activate the custom shell: <strong>Settings → Flexible Layouts → Switch to Flexible Layouts</strong> (or
<strong>Settings → Display</strong>). The top bar gains an <strong>Edit</strong> button. <em>(On first install you'll also get a
one-time notification pointing you here.)</em></li>
<li>Escape hatch at any time: visit <strong><code>/BuiltInLayout</code></strong> to return to stock DWC.</li>
</ol>
<h2>What you can do</h2>
<ul>
<li><strong>Editable pages</strong> — the Dashboard and any pages you create are drag-and-drop grids. Built-in DWC
pages (Settings, the Jobs browser) are intentionally left as-is; the Job status/webcam pages are editable, with the G-code preview available as a panel.</li>
<li><strong>Page management</strong> — create / rename / hide / reorder / delete pages, set per-page grid size and
background, and show a page only when an object-model condition is true.</li>
<li><strong>Widgets</strong> — built-in DWC panels, pages/tabs from other plugins, custom-panel groups, command
buttons (G-code / macros / HTTP / open-URL) <strong>in many shapes (circle, hexagon, star, wedge,
chevron…) that can overlap and nestle</strong>, a Pronterface-style <strong>jog</strong> control <strong>and a CNC 'octopus'
jog</strong> (8-way with diagonals), a <strong>NeoPixel/LED-strip</strong> controller, a <strong><code>global.*</code> variables editor</strong>, input fields, <strong>sliders</strong>,
<strong>toggles/switches</strong> and <strong>+/- steppers</strong> (all command-driven, optionally OM-bound), live value
read-outs, live charts (with CSV download), <strong>progress bars</strong>, <strong>status indicators</strong>, <strong>alert
banners</strong>, <strong>webcam/snapshot</strong>, <strong>macro grids</strong>, a <strong>mini console</strong>, <strong>heater tiles</strong>, a
<strong>clock/timer</strong>, <strong>value tables</strong>, text / images, and web embeds.</li>
<li><strong>Smart behaviour</strong> — per-widget object-model <strong>conditions</strong> (recolour / hide / disable), <strong>value
formatting</strong> (units, on/off, value→text maps), <strong>colours</strong>, <strong>font size &amp; family</strong>, and
<strong>scale-to-fit</strong>.</li>
<li><strong>CNC &amp; machine tools</strong> — bed mesh (view/edit/re-probe a heightmap), bed tramming, a <strong>WCS table</strong>
(edit all six work offsets at once), a built-in <strong>XYZ corner probe</strong> with no macros to write, raw
<strong>probe routines</strong> (tool-length, XY skew, bore/boss centring, edge-finding), a <strong>surfacing wizard</strong>,
camera-based <strong>tool alignment</strong>, <strong>preflight checks</strong> (bounds/homing/tool sanity on a G-code file
before you run it), a live <strong>toolpath viewer</strong>, <strong>machine health</strong> + <strong>maintenance tracking</strong>
(usage hours, tool changes, job counts), and <strong>firmware update</strong> browsing across mixed board rigs.
See <a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/widgets.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/widgets.md</a> for the full list.</li>
<li><strong>Shapes &amp; nestling</strong> — give command buttons non-rectangular shapes that react only within the
shape, drop them into a <strong>free-mode group</strong> (drag / resize / rotate / overlap with z-order), and use
<strong>Arrange…</strong> to lay them out in a ring or hex grid. Ready-made <strong>presets</strong> (e.g. a Hex Pad) get you
started.</li>
<li><strong>Responsive</strong> — a separate layout per screen size (desktop / tablet / phone), a status-bar toggle
and print-progress ring on phones, and an optional DWC-style tile home screen (with the stock slide
transition and page badges).</li>
<li><strong>G-code editor &amp; Explorer</strong> — an opt-in CodeMirror G-code editor (G-code and 12864 menu files) and a
full-page Explorer replacement you can switch on and off without a reload (on DWC builds that allow it),
with an emulated <strong>12864 display</strong> beside menu files that follows your unsaved edits and can show a sample
<code>M291</code> message box. Pages can be set to <strong>Full
page</strong>. See <a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/usage.md#explorer--g-code-editor" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md</a>.</li>
<li><strong>Editing aids</strong> — undo/redo (Ctrl+Z / Ctrl+Y), duplicate, lock, and an object-model <strong>path
picker</strong> so you never have to type paths.</li>
<li><strong>Layout profiles</strong> — several complete interfaces (e.g. FFF / CNC) you switch between from the top
bar.</li>
<li><strong>Backup &amp; share</strong> — export the whole layout (<code>.dwclayout.json</code>), a single page (<code>.dwcpage.json</code>)
or a single panel (<code>.dwcpanel.json</code>); imports warn about any plugins you're missing (and if the layout
was made with a newer Flexible Layouts than you have installed).</li>
<li><strong>Header</strong> — pin mini widgets into the top bar and restyle it (colour / title / logo).</li>
<li><strong>Optional password lock</strong> — a soft kiosk lock that gates editing and the escape-to-built-in
switch behind a password (see <a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/usage.md#password-lock" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md</a> for its limits).</li>
<li><strong>Config backup &amp; restore</strong> — back up the whole machine (<code>sys</code>/<code>macros</code>/<code>filaments</code>, object model,
M122 diagnostics) to your PC, GitHub, Google Drive or the Duet backup service, with optional
redaction of WiFi/passwords and cross-machine restore. See
<a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/config-backup.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/config-backup.md</a>.</li>
<li><strong>TLS / HTTPS setup</strong> — a step-by-step helper for RepRapFirmware 3.7's TLS support (serving DWC/FTP/
Telnet encrypted from the printer itself): checks your board/firmware can do it, walks you through
generating a certificate, uploads it, enables TLS, and patches <code>config.g</code> so it survives a reboot.
See <a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/tls-setup.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/tls-setup.md</a>.</li>
<li><strong>Cut from drawing</strong> — turn an SVG/DXF outline into a G-code profile cut: load a file, pick which
paths to cut and which side of the line, set depth/passes/tabs, preview the toolpath, then run it or
download the file. See <a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/vector-import.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/vector-import.md</a>.</li>
</ul>
<p>See <strong><a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/usage.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md</a></strong> for a full tour and <strong><a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/widgets.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/widgets.md</a></strong> for
the widget reference.</p>
<h2>Data &amp; persistence</h2>
<p>Everything is stored per-profile under DWC's settings (<code>plugins.flexibleLayouts</code>). By default DWC
saves settings <strong>on the board</strong> (<code>0:/sys/dwc-settings.json</code>), so a layout follows the <strong>machine</strong>: it
loads the same from any PC, and survives the board's IP/hostname changing. The exception is DWC's
<strong>Settings → General → "Store settings in this browser"</strong> (<code>settingsStorageLocal</code>): with that on, the
layout lives only in that browser's <code>localStorage</code>, keyed by origin — it won't appear on another PC,
and an IP/hostname change orphans it. Leave it off for portability. Large layouts increase settings
size; keep images as URLs rather than data URIs.</p>
<h2>Building</h2>
<p>The plugin is built against a local checkout of the Vue 3 DWC source.</p>
<pre><code class="language-bash"># one-time, in this repo (pulls in grid-layout-plus, which is bundled into the plugin)
npm install

# build the installable ZIP — run from your DWC checkout
npm run build-plugin-pkg -- /path/to/Flexible-Layouts
</code></pre>
<p>On Windows, edit <code>DWC_DIR</code> at the top of <strong><code>build.bat</code></strong> to point at your DWC checkout and run it —
it builds and drops <code>FlexibleLayouts-&lt;version&gt;.zip</code> in this folder. The ZIP is gitignored; attach it
to a GitHub Release for distribution.</p>
<p>Run the unit tests with <code>npm test</code>.</p>
<p>More detail — architecture, the externalised-import model, and the gotchas of building an external
DWC plugin — is in <strong><a href="https://github.com/jaysuk/Flexible-Layouts/blob/main/docs/development.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/development.md</a></strong>.</p>
<h2>License</h2>
<p>GPL-3.0-or-later</p>
`;export{e as default};