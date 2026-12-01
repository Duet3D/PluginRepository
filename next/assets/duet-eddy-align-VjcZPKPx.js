var e=`<h1>Duet Eddy Align</h1>
<p>Automated tool-offset alignment for RepRapFirmware toolchangers, using the fixed-mount <strong>Scanning Z
Probe</strong> (an inductive eddy-current coil) instead of a camera — a DWC 3.7 plugin.</p>
<p>Sibling project to <a href="https://github.com/jaysuk/duet-tool-align" target="_blank" rel="noopener noreferrer nofollow ugc">duet-tool-align</a> (the camera/OpenCV
equivalent): same goal, different sensor. A nozzle swept across the coil produces a localized
resonant-frequency response; fitting that response's sub-sample peak per tool gives the relative
<code>ΔX, ΔY</code> offsets for <code>G10</code>.</p>
<h2>Status</h2>
<p><strong>v0.12.0 — ready to test on hardware</strong>, with two fit strategies, repeatability checking, and
goal-seeking scan refinement built in from a review of Klipper/Kalico prior art (see
<a href="https://github.com/jaysuk/duet-eddy-align/blob/main/docs/open-questions.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/open-questions.md</a>'s Prior art section). The signal-processing core
(<code>src/model/eddyScan/</code>) and <code>src/model/orchestrator.ts</code>'s cross-scan sequencing are complete and unit
tested, <code>makeProbeReader()</code> is verified directly against RepRapFirmware source, and
<code>src/widgets/EddyAlignWidget.vue</code> gives a working control panel:</p>
<ul>
<li><strong>Setup tab</strong>, grouped into <em>Probe position</em> / <em>Motion</em> / <em>Scan window</em> / <em>Fit</em> / <em>Refinement</em> /
<em>Advanced</em> — a live, polling raw-probe-reading display (the fastest way to confirm the sensor +
<code>M409</code> query work on your hardware before trusting anything automated), manual X/Y/Z jog, saved
probe position (set from current machine position, or jog back to it), all the scan/motion settings
(probe <code>K</code> index, feeds, settle time, scan window, safe-Z travel — a clearance <em>floor</em>, only ever
raising Z, never lowering it), a choice of sub-sample fit (<code>gaussianLog</code> or <code>weightedQuadratic</code>), an
opt-in bidirectional (forward + reverse, averaged) sweep mode, and opt-in <strong>goal-seeking refinement</strong>:
after the first cross scan, move to the fitted centre and re-scan with a narrower window (halfWidth
and step shrunk together, preserving sample count), repeating until the centre stops moving or a pass
cap is hit — the answer to "can a second, narrower scan pin down the exact peak" (<code>runRefinedScan</code>,
<code>src/model/scanWorkflow.ts</code>).</li>
<li><strong>Scan &amp; Offsets tab</strong> — a <strong>Stop</strong> button that aborts a running scan/scan-all/repeatability check
between steps; a <strong>Prepare tool</strong> strip to load a tool, jog Z while watching the live reading, and
set (or clear) that tool's own scan height (<code>cfg.toolScanZ</code>), independent of the global default,
with a readout of which one will actually be used; a current-tool indicator that also highlights the
loaded tool's row; per-tool or scan-all, an on-demand repeatability check per tool (mean ± sample
stddev over N runs), a results table (captured position, confidence — <code>quality.ts</code>'s
<code>fitConfidence</code>, blending R² with an SNR estimate from the raw sweep so a technically-smooth fit to
a weak signal reads lower than R² alone would suggest, not raw R² by itself — computed <code>G10</code>, and a
<strong>Variation</strong> column showing how much Apply would actually change each tool's offset — new G10 minus
current G10, per axis), per-row and clear-all capture clearing, and Apply/Save with the same
show-the-exact-command confirm dialog <code>duet-tool-align</code> uses. <code>computeToolOffset</code>/<code>formatG10</code>
(<code>src/util/toolAlign.ts</code>) are ported verbatim from there, same sign convention. Two reference modes,
matching two real E3D Tool Changer setups: <strong>"tool"</strong> mode measures every tool against a chosen
reference tool (e.g. T0); <strong>"point"</strong> mode measures every tool against a fixed carriage datum
instead — captured as a raw position snapshot (jog the bare carriage to trigger a fixed reference
like a homing switch that never touches a tool, then Capture) and <strong>persisted</strong> across sessions
(with its capture date shown, and a Clear action), since a rigidly bed-mounted coil and a
carriage-fixed switch make that position stable long-term. In "tool" mode, <strong>the reference tool
still gets scanned like any other tool</strong> (own row, own Scan button) — by default
(<code>zeroReferenceOffset: true</code>) its own fresh capture becomes the new zero baseline rather than
inheriting whatever G10 it already had, so a from-scratch calibration never silently trusts an
unverified offset. Turn that off to keep the reference tool's existing G10 instead, matching
duet-tool-align's original convention.</li>
</ul>
<p><strong>Whether the raw reading rises or falls with lateral nozzle proximity is unverified on real
hardware</strong> — <code>quality.ts</code>'s <code>detectPeakType()</code> detects it per scan rather than assuming, and a
detected valley auto-switches the fit to <code>weightedQuadratic</code> (which handles one natively, unlike
<code>gaussianLogFit</code>) and always reports the switch in the results table, never silently. Same status for
the raw reading's DC magnitude — <code>baseline.ts</code>'s <code>estimateDcBaseline()</code> handles it either way. Both
get answered by Jay's first real scan; see <a href="https://github.com/jaysuk/duet-eddy-align/blob/main/docs/open-questions.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/open-questions.md</a>.</p>
<p>Not built yet / still open: background-<em>shape</em> correction isn't wired into the scan workflow
(deferred until a real sweep's background shape is characterised — the 30mm metal-proximity warning
in <a href="https://github.com/jaysuk/duet-eddy-align/blob/main/docs/open-questions.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/open-questions.md</a> says it'll matter), and the expected scan
<code>σ</code>/window size are defaults, not calibrated. No self-update or embeddable-widget wiring yet either.</p>
<h2>Math</h2>
<table>
<thead>
<tr>
<th>Module</th>
<th>Covers</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>linalg.ts</code></td>
<td>Gauss-Jordan solve + closed-form 3x3 inverse — the only linear algebra dependency anywhere in this plugin</td>
</tr>
<tr>
<td><code>smoothing.ts</code></td>
<td>Median despiking, Gaussian smoothing, Savitzky-Golay (coefficients derived, not hardcoded)</td>
</tr>
<tr>
<td><code>baseline.ts</code></td>
<td>Asymmetric IRLS polynomial baseline, difference-of-Gaussians high-pass, DC-offset estimate</td>
</tr>
<tr>
<td><code>peak1d.ts</code></td>
<td>3-point parabolic, least-squares parabolic (+ standard error via the delta method), Gaussian log-fit, Gaussian-weighted quadratic fit (DC- and valley-tolerant), a dispatcher that auto-switches between the two, optional Gauss-Newton refinement, thresholded centroid</td>
</tr>
<tr>
<td><code>peak2d.ts</code></td>
<td>2D paraboloid and axis-aligned 2D Gaussian fits for a raster scan</td>
</tr>
<tr>
<td><code>quality.ts</code></td>
<td>Robust noise estimate, peak/valley polarity detection, incomplete-sweep detection, combined confidence score</td>
</tr>
<tr>
<td><code>repeatability.ts</code></td>
<td>Runs a scan N times and reports mean ± sample stddev per axis</td>
</tr>
</tbody>
</table>
<p>Every function above is pure (no Vue/DOM/DWC dependency) and covered by <code>src/__tests__/*.test.ts</code>
against synthetic, closed-form-known signals — no mocking needed.</p>
<h2>Setup</h2>
<p>Scaffolded per <a href="https://github.com/jaysuk/dwc-plugin-template" target="_blank" rel="noopener noreferrer nofollow ugc">dwc-plugin-template</a>'s conventions —
same <code>plugin.json</code>/<code>package.json</code>/CI shape as the other plugins in this family
(<code>dwc-plugin-runtime</code>, <code>dwc-plugin-test-kit</code>, tests via <code>dwc-plugin-test-kit/vitest</code>).</p>
<pre><code class="language-bash">npm install
npm test                                   # pure-logic + component tests, no DWC checkout needed
DWC_DIR=/path/to/DuetWebControl npm run typecheck
DWC_DIR=/path/to/DuetWebControl npm run verify-build
</code></pre>
<h2>Releasing</h2>
<p>Automated end-to-end, adapted from duet-tool-align's release pipeline:</p>
<pre><code class="language-bash">npm run release -- 0.16.0 --push   # bumps plugin.json + package.json, commits, tags, pushes
</code></pre>
<p>The pushed tag triggers <code>.github/workflows/release.yml</code>, which builds the ZIP against DWC and
publishes a GitHub Release with the ZIP attached, a generated title (a pun from
<code>scripts/release-titles.txt</code>), and release notes (the version's <code>CHANGELOG.md</code> section, drafted for you by
<code>npm run release</code>, with the Conventional-Commit list collapsed under it) plus an install-instructions footer.
The workflow is the shared one in <a href="https://github.com/jaysuk/dwc-plugin-workflows" target="_blank" rel="noopener noreferrer nofollow ugc">jaysuk/dwc-plugin-workflows</a>;
its footer also carries the machine-readable marker <code>src/model/updateCheck.ts</code>'s in-app update checker reads.</p>
<h2>License</h2>
<p>GPL-3.0-or-later</p>
`;export{e as default};