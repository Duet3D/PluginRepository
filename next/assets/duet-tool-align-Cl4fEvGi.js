var e=`<h1>Duet Tool Align</h1>
<p>A <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">DuetWebControl</a> (DWC) plugin that performs <strong>automated,
camera-based XY tool-offset alignment</strong> for RepRapFirmware toolchangers — a fully in-browser take on
<a href="https://github.com/HaythamB/TAMV" target="_blank" rel="noopener noreferrer nofollow ugc">TAMV</a> / <a href="https://github.com/TypQxQ/kTAMV" target="_blank" rel="noopener noreferrer nofollow ugc">kTAMV</a>.</p>
<p>A camera points up at the nozzle; the plugin uses computer vision (OpenCV.js, WASM) to find the
nozzle tip, jogs each tool over the lens, and computes the per-tool <code>G10 X/Y</code> offsets automatically.</p>
<blockquote>
<p><strong>Compatibility:</strong> requires the <strong>Vue 3 / Vuetify 4 DWC</strong> (3.7-alpha or later). It will <strong>not</strong>
load on the older Vue 2 DWC (3.5 / 3.6).</p>
</blockquote>
<h2>How it works</h2>
<ul>
<li>
<p><strong>Frames</strong> come from an upward-facing camera server on your network — pick whichever suits your
build:</p>
<ul>
<li><strong>USB webcam or USB microscope</strong>, via <a href="https://github.com/jaysuk/duet-webcam-bridge" target="_blank" rel="noopener noreferrer nofollow ugc">duet-webcam-bridge</a>
(v0.5+, adds the CORS headers the browser needs to read camera pixels). Runs on a PC/Raspberry Pi
plugged into the camera.</li>
<li><strong>A dedicated ESP32-S3 camera board with an OV3660 sensor</strong>, running the author's own firmware:
<a href="https://github.com/jaysuk/M5Stack-Unit-CamS3-5MP" target="_blank" rel="noopener noreferrer nofollow ugc">M5Stack-Unit-CamS3-5MP</a> (OV3660/generic
ESP32-S3-CAM board profile). No PC required — point the plugin straight at the board's IP.</li>
</ul>
<p>Either way, all the plugin needs from it is a CORS-enabled <code>/snapshot</code> and <code>/stream</code> on the same
origin/port. Point the plugin at that base URL in its settings.</p>
</li>
<li>
<p><strong>Detection</strong> runs OpenCV.js entirely in the browser (bundled with the plugin) — no second service
to install, and the camera source doesn't need to host it.</p>
</li>
<li>
<p><strong>Calibration</strong> jogs a small star of known moves and solves a pixel→mm transform.</p>
</li>
<li>
<p><strong>Alignment</strong> iteratively centres each nozzle on the crosshair, records the machine XY, and derives
per-tool offsets from the chosen origin.</p>
</li>
</ul>
<p>Scope is <strong>XY only</strong> (matching TAMV's core); Z offsets stay with your existing method.</p>
<p><strong>📖 Full instructions: <a href="https://github.com/jaysuk/duet-tool-align/blob/main/docs/usage.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md</a></strong> — setup, both offset workflows, detection
tuning, the settings reference, and troubleshooting.</p>
<h2>Two offset workflows</h2>
<p>Set the origin in <strong>Settings → Reference</strong>:</p>
<ul>
<li><strong>Reference tool</strong> (e.g. T0) — that tool is the origin; other tools are measured relative to it.
The common RRF-toolchanger convention.</li>
<li><strong>Carriage datum</strong> (e.g. the E3D toolchanger switch) — a fixed carriage point is the origin; capture
it once and <strong>every</strong> tool (T0 included) is offset from it.</li>
</ul>
<p>See <a href="https://github.com/jaysuk/duet-tool-align/blob/main/docs/usage.md#4-choosing-the-reference-origin" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md §4–5</a> for step-by-step.</p>
<h2>Install</h2>
<ol>
<li>Download <code>DuetToolAlign-&lt;version&gt;.zip</code> from <a href="https://github.com/jaysuk/duet-tool-align/releases" target="_blank" rel="noopener noreferrer nofollow ugc">Releases</a> (or build it — see below).</li>
<li>In DWC: <strong>Settings → General → Plugins → Install Plugin</strong>, pick the ZIP, accept the prompt, <strong>Start</strong>.</li>
<li><strong>Reload DWC</strong>, open <strong>Plugins → Tool Align</strong>, and work through the 5-step guided flow: set the
<strong>camera bridge URL</strong>, choose your <strong>Reference</strong>, <strong>Calibrate</strong> (with Detect/Auto-tune to get a
clean lock first), <strong>Align</strong> each tool, then <strong>Review &amp; save</strong>.</li>
</ol>
<p>Requires a camera source reachable from the browser — <strong><a href="https://github.com/jaysuk/duet-webcam-bridge" target="_blank" rel="noopener noreferrer nofollow ugc">duet-webcam-bridge</a> ≥ 0.5.1</strong>
for a USB webcam/microscope, or an <strong><a href="https://github.com/jaysuk/M5Stack-Unit-CamS3-5MP" target="_blank" rel="noopener noreferrer nofollow ugc">ESP32-S3 + OV3660 board running the author's firmware</a></strong>
for a standalone camera with no PC needed — see <a href="https://github.com/jaysuk/duet-tool-align/blob/main/docs/usage.md#1-requirements" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md §1</a>. It's
also exposed as an <strong>embeddable component</strong>, so if <a href="https://github.com/jaysuk/Flexible-Layouts" target="_blank" rel="noopener noreferrer nofollow ugc">Flexible Layouts</a>
is installed you can drop the <em>Auto Tool Align</em> panel straight into a grid.</p>
<h2>Releasing</h2>
<p><code>npm run release -- &lt;version&gt; --push</code> bumps <code>plugin.json</code>+<code>package.json</code>, commits, tags <code>vX.Y.Z</code>, and
pushes; the <a href="https://github.com/jaysuk/duet-tool-align/blob/main/.github/workflows/release.yml" target="_blank" rel="noopener noreferrer nofollow ugc">release workflow</a> then builds the ZIP against DWC and
publishes a GitHub Release with generated notes. Updates are surfaced in-app (and in Flexible Layouts'
unified update popup via the shared <code>dwc-plugin-runtime</code> hub).</p>
<h2>Status</h2>
<p><strong>v1.0.0</strong> — the pure CV/calibration/control maths and the motion/G-code orchestration are unit-tested
(<code>npm test</code>), and the full guided flow (detect, calibrate, both reference workflows, multi-tool
alignment, review/apply/save) has been exercised end-to-end on real toolchanger hardware. This started
as a standalone plugin and is intended to fold into Flexible Layouts once proven — the offset maths
(<code>src/util/toolAlign.ts</code>) is copied verbatim from FL to keep that merge trivial.</p>
<h2>Building</h2>
<p>The plugin is built against a local checkout of the Vue 3 DWC source (like Flexible Layouts).</p>
<pre><code class="language-bash">npm install                                          # once, in this repo
npm run build-plugin-pkg -- /path/to/duet-tool-align   # from your DWC checkout
</code></pre>
<p>On Windows, edit <code>DWC_DIR</code> at the top of <code>build.bat</code> and run it — the installable ZIP lands in this
folder.</p>
<ul>
<li><code>npm test</code> — vitest unit tests (geometry, calibration, alignment loop, detection helpers,
orchestration G-code contract, widget mount).</li>
<li><code>DWC_DIR=… npm run typecheck</code> — type-check against the DWC checkout.</li>
<li><code>DWC_DIR=… npm run verify-build</code> — confirm it bundles into an installable ZIP.</li>
</ul>
<p>CI (<code>.github/workflows/ci.yml</code>) runs the unit tests plus a build + type-check against DWC on every
push, via the shared <a href="https://github.com/jaysuk/dwc-plugin-test-kit" target="_blank" rel="noopener noreferrer nofollow ugc">dwc-plugin-test-kit</a> reusable
workflow.</p>
<h2>License</h2>
<p>GPL-3.0-or-later</p>
`;export{e as default};