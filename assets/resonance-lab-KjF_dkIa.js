var e=`<h1>Resonance Lab</h1>
<p>Input shaping &amp; resonance analysis plugin for <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">DuetWebControl</a>
(RepRapFirmware): <strong>measure → analyse → recommend → verify</strong>, computed entirely in the browser.</p>
<p>Grab the latest release from the <a href="https://github.com/jaysuk/resonance-lab/releases" target="_blank" rel="noopener noreferrer nofollow ugc">Releases page</a> —
download the ZIP and install it via <strong>Settings → General → Plugins → Install Plugin</strong> in DuetWebControl.</p>
<h2>What it does</h2>
<ul>
<li><strong>Measure</strong> — run controlled excitation moves and capture accelerometer samples (<code>M955</code>/<code>M956</code>)
per axis / belt, optionally at a specific Z height. On RepRapFirmware <strong>3.7.0-rc.2+</strong> every
configured accelerometer is listed (up to 10, one per board — including the SPI-connected ones on
STM32 toolboards) and measured by its own slot, with nothing to reconfigure between tools on a
tool-changer. On <strong>3.7.0-rc.1</strong> the plugin instead reactivates the right accelerometer before every
single measurement automatically (that release supports only one active accelerometer
machine-wide; <strong>3.7.0-rc.1+1</strong> raised it to 10 at once).</li>
<li><strong>Check the recording</strong> — a dead or clipped channel, gravity far from 1 g, or a sensor shifting on
its mount is reported beside the result instead of being analysed in silence.</li>
<li><strong>Test positions and accelerometers</strong> — sweep from several points and fit the worst case, and give
each axis its own accelerometer (toolhead for X, bed for Y) with one shaper fitted to both.</li>
<li><strong>Keep and compare</strong> — save named results (they survive a reload), overlay any two, re-fit with a
damping ratio of your own without moving anything, and export a result as a picture.</li>
<li><strong>Analyse</strong> — compute power spectral density, find resonance peaks, compare belts (matched peaks,
their gaps, and the ranges where one belt is stronger), profile vibration against speed (at speed
only, each CoreXY motor separately, with good speed ranges), flag anomalies,
and measure motor quality (vibration at multiples of a motor's own full-step frequency, isolating
the motor and driver from the machine's structural response).</li>
<li><strong>Recommend</strong> — suggest the input-shaper type and frequency (<code>M593</code>) that removes the most
residual vibration, weighing every measured axis at once when more than one was swept; on
RepRapFirmware <strong>3.7.0-rc.1+</strong>, also search for and apply a motor's own current-waveform
correction (<code>M970.3</code>/<code>M569.2</code>) to reduce detent-torque and coil-imbalance vibration at the source —
on phase-stepping and closed-loop drivers alike, including CAN toolboards such as the 1HCL, M23CL
and INDX. Phase-stepping drivers can tune any of harmonics 1, 2, 3, 4, 6 and 8 (up to four at once,
with a survey (five captures, ranking orders by how repeatable they are) that skips the quiet and the scattering ones and a final check that they didn't disturb each other).</li>
<li><strong>Verify</strong> — re-measure with the shaper applied and confirm the ringing is gone before saving.</li>
</ul>
<p>Generated test G-code is uploaded to its own folder (<code>0:/sys/resonanceLab</code> by default, configurable
in Settings) rather than bare <code>0:/sys</code> — captured measurement data itself always lands in
<code>0:/sys/accelerometer</code>, which is fixed by the firmware and can't be relocated.</p>
<p>This is a wholly new Vue 3 implementation — not a port of the stock Input Shaping plugin.</p>
<h2>Integration</h2>
<ul>
<li>Full page under the <strong>Plugins</strong> menu.</li>
<li>The summary panel is published via <code>registerEmbeddableComponent</code> (DWC 3.7.0-alpha.7+), so it can
be dropped straight into a <a href="https://github.com/jaysuk/Flexible-Layouts" target="_blank" rel="noopener noreferrer nofollow ugc">Flexible Layouts</a> grid
from <strong>Add widget → Plugins</strong>.</li>
<li>Built with <a href="https://github.com/jaysuk/dwc-plugin-runtime" target="_blank" rel="noopener noreferrer nofollow ugc">dwc-plugin-runtime</a> (diagnostics,
self-update) and tested with <a href="https://github.com/jaysuk/dwc-plugin-test-kit" target="_blank" rel="noopener noreferrer nofollow ugc">dwc-plugin-test-kit</a>.</li>
</ul>
<h2>Requirements</h2>
<ul>
<li>DuetWebControl <strong>3.7.x</strong> (built against <code>v3.7-dev</code>, <code>dwcVersion: auto-major</code>), or <strong>3.6</strong> using the
separate <code>-dwc36.zip</code> from each release (same analysis; the Flexible Layouts summary panel is 3.7-only).</li>
<li>An accelerometer configured with <code>M955</code> for measurements. On RepRapFirmware 3.7.0-rc.2+ it is found in
<code>sensors.accelerometers[]</code>; a toolboard whose accelerometer is on SPI (the third-party RP2040/RP2350
boards such as the SHT36 and SB2040) needs both pins — <code>M955 P&lt;n&gt; C"&lt;addr&gt;.spi.cs.acc+int.acc"</code> —
and the page shows that line when it finds such a board with nothing configured.</li>
</ul>
<h2>Development</h2>
<pre><code class="language-sh">npm install
npm test                 # kit-based mount tests (no DWC checkout needed)

# Building / type-checking needs a DuetWebControl checkout:
DWC_DIR=/path/to/DuetWebControl npm run typecheck
DWC_DIR=/path/to/DuetWebControl npm run verify-build   # produces ResonanceLab-&lt;version&gt;.zip
</code></pre>
<p>The DWC checkout must be on <code>v3.7-dev</code> with this plugin's dependencies installed in it (see <code>CLAUDE.md</code>).
<code>build36.bat</code> builds the DWC 3.6 package against a separate 3.6 checkout (<code>DWC36_DIR</code> at its top).</p>
<p>On Windows, <code>build.bat</code> wraps the same checkout-relative build (edit <code>DWC_DIR</code>/<code>PLUGIN_ID</code> at the
top if your checkout lives elsewhere) and drops the ZIP in the repo root, ready to install via
<strong>Settings → General → Plugins → Install plugin</strong>.</p>
<p>Commits follow <a href="https://www.conventionalcommits.org/" target="_blank" rel="noopener noreferrer nofollow ugc">Conventional Commits</a> — the release changelog
is generated from them.</p>
<h2>Releasing</h2>
<p>Releases are deliberate, not automatic on push: bump <code>plugin.json</code> + <code>package.json</code>, commit, then</p>
<pre><code class="language-sh">git tag v&lt;version&gt; &amp;&amp; git push origin v&lt;version&gt;
</code></pre>
<p>CI builds the ZIP against DWC, generates the changelog, and publishes the GitHub Release with the
machine-readable <code>dwc-plugin-update</code> metadata the in-plugin update checker uses.</p>
<h2>License</h2>
<p>GPL-3.0-or-later.</p>
`;export{e as default};