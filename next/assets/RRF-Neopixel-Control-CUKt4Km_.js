var e=`<h1>RRF Neopixel Control</h1>
<p>A DuetWebControl (DWC) plugin for controlling Neopixel (WS2812) and DotStar LED strips on RepRapFirmware 3.x machines.</p>
<p><img src="https://raw.githubusercontent.com/jaysuk/RRF-Neopixel-Control/main/screenshot.png" alt="Neopixel Control plugin screenshot" /></p>
<h2>Features</h2>
<ul>
<li>Auto-detects all LED strips configured in firmware from the object model</li>
<li>Supports RGB and RGBW strips</li>
<li>Set all LEDs to a single colour with a master brightness control</li>
<li>Individual LED control with per-LED colour (RGBW) and per-LED brightness</li>
<li>Visual pip display — click any LED to select and edit it</li>
<li>Colour picker swatch for quick RGB selection</li>
<li>"Fill all from above" copies the Set All colour to every individual LED slot</li>
<li>Persistent LED count stored in browser localStorage (keyed per strip pin)</li>
<li>Stop-movement warning shown when <code>stopMovement</code> is set on a strip</li>
<li>Handles multiple strips independently, each with their own settings</li>
</ul>
<h2>Requirements</h2>
<ul>
<li>RepRapFirmware 3.4 or later</li>
<li>DuetWebControl 3.6</li>
</ul>
<h2>Firmware configuration</h2>
<p>Define your LED strips in <code>config.g</code> using <code>M950</code>:</p>
<pre><code>M950 E0 C"&lt;pin&gt;" T1   ; NeoPixel RGB on strip 0
M950 E1 C"&lt;pin&gt;" T2   ; NeoPixel RGBW on strip 1
</code></pre>
<p>Type values: <code>1</code> = NeoPixel RGB, <code>2</code> = NeoPixel RGBW, <code>3</code> = DotStar.</p>
<h2>Installation</h2>
<ol>
<li>Download <code>NeopixelControl-1.0.0.zip</code> from the <a href="https://github.com/jaysuk/RRF-Neopixel-Control/releases" target="_blank" rel="noopener noreferrer nofollow ugc">Releases</a> page</li>
<li>In DWC, go to <strong>Settings → Plugins</strong></li>
<li>Click <strong>Install Plugin</strong> and select the ZIP file</li>
<li>The plugin appears under <strong>Plugins → Neopixel Control</strong> in the navigation menu</li>
</ol>
<h2>Usage</h2>
<h3>Set All LEDs</h3>
<p>Use the colour swatch (click to open a colour picker) and the R/G/B (and W for RGBW strips) sliders to choose a colour. The <strong>Brightness</strong> slider scales all channels proportionally before sending — 255 is full brightness, 0 is off.</p>
<p>Click <strong>Apply to All LEDs</strong> to send the colour to every LED on the strip at once.</p>
<h3>Individual LED Control</h3>
<p>The pip strip shows one coloured square per LED. Click any pip to select that LED and open the editor panel below. The editor shows:</p>
<ul>
<li><strong>R / G / B</strong> sliders (and <strong>W</strong> for RGBW strips) — set the target colour for this LED</li>
<li><strong>Brightness</strong> slider — independent dimmer for this LED only</li>
</ul>
<p>The pip colour updates live as you adjust the sliders, showing what the LED will look like at its set brightness.</p>
<p>Use <strong>Fill all from above</strong> to copy the current "Set All" colour into every LED slot (keeping individual brightness values). Use <strong>Clear all</strong> to set all LEDs to off.</p>
<p>Click <strong>Apply Individual</strong> to send all per-LED values to the strip in one sequence.</p>
<h3>Off button</h3>
<p>The <strong>Off</strong> button in the strip header immediately sends all-zero values to every LED on that strip.</p>
<h3>Number of LEDs</h3>
<p>The LED count is not available in the RRF object model, so it is entered manually and saved in browser localStorage. The default is 30 on first load.</p>
<h2>GCode reference</h2>
<p>The plugin uses standard RRF 3.x <code>M150</code> syntax:</p>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>E</code></td>
<td>Strip number (matches <code>M950 E&lt;n&gt;</code>)</td>
</tr>
<tr>
<td><code>R</code></td>
<td>Red (0–255)</td>
</tr>
<tr>
<td><code>U</code></td>
<td>Green (0–255, note: <code>G</code> is reserved for mesh bed levelling)</td>
</tr>
<tr>
<td><code>B</code></td>
<td>Blue (0–255)</td>
</tr>
<tr>
<td><code>W</code></td>
<td>White (0–255, RGBW strips only)</td>
</tr>
<tr>
<td><code>S</code></td>
<td>Number of LEDs to set</td>
</tr>
<tr>
<td><code>F0</code></td>
<td>Apply immediately</td>
</tr>
<tr>
<td><code>F1</code></td>
<td>Buffer (used for individual LED sequences, final LED uses F0)</td>
</tr>
</tbody>
</table>
<p>Example — set 3 RGBW LEDs to full white:</p>
<pre><code>M150 E0 R0 U0 B0 W255 S3 F0
</code></pre>
<h2>Building from source</h2>
<p>The plugin is built against the DuetWebControl 3.6 source.</p>
<ol>
<li>Clone <a href="https://github.com/Duet3D/DuetWebControl" target="_blank" rel="noopener noreferrer nofollow ugc">DuetWebControl</a> and check out the <code>3.6-dev</code> branch</li>
<li>Clone this repo into a separate directory</li>
<li>From the DWC source directory, run:</li>
</ol>
<pre><code>node scripts/build-plugin.js "&lt;path to this repo&gt;"
</code></pre>
<p>The output ZIP is written to <code>dist/NeopixelControl-1.0.0.zip</code>.</p>
`;export{e as default};