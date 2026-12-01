var e=`<h1>Duet TMC Tuner — DuetWebControl plugin</h1>
<p>Computes quiet <strong>stealthChop</strong> and <strong>Spreadcycle</strong> chopper and PWM register values for TMC stepper drivers from a motor's
electrical specs, and writes them to the driver using standard RepRapFirmware codes: <code>M569 C</code> for the
chopper bits, <code>M915</code> for CoolStep/StallGuard and <code>M569.2</code> register writes for the rest.</p>
<p>Pick a motor (from a built-in database of 200+ motors, or enter the specs by hand), confirm the
driver, supply voltage and clock, and the plugin derives <strong>CHOPCONF</strong> (TOFF / TBL / HSTRT / HEND) and
<strong>PWMCONF</strong> (PWM_OFS / PWM_GRAD / pwm_freq + autoscale/autograd) using the Trinamic datasheet
initial-value equations. It then:</p>
<ul>
<li>shows the computed register words <strong>and their decoded fields</strong> (nothing is applied blind),</li>
<li><strong>reads the live registers</strong> off the board first, so a write only changes the tuned fields and your
microstep-resolution / current / interpolation bits are preserved (read-modify-write),</li>
<li><strong>Apply now</strong> sends the writes for an instant tuning session (stopping and reporting RRF's error if
a command is rejected), and</li>
<li><strong>Copy for config.g</strong> gives you a ready block to paste <em>after</em> your driver setup so it persists.</li>
</ul>
<p>A Duet Web Control <strong>3.7</strong> plugin (Vue 3 / Vuetify 4).</p>
<h2>Requirements &amp; scope</h2>
<ul>
<li>
<p>A <strong>Duet 3</strong> board. Supported driver families: <strong>TMC2208 / 2209 / 2225 / 2226</strong>, <strong>TMC2160 / 5160</strong>
and <strong>TMC2240</strong>. <code>M569.2</code> register access works on Duet 3 main, expansion and tool boards (RRF
3.3/3.4+). Boards with external drivers (6XD/1XD) and Duet 2 (TMC2660) are not tuneable this way.</p>
</li>
<li>
<p><strong>Drivers are auto-detected from the object model</strong> across the mainboard, expansion boards and
toolboards (incl. CAN addresses). The board name only seeds a default chip guess; on third-party
STM32-port boards use <strong>Detect chip</strong>, which reads the driver's IOIN VERSION over <code>M569.2</code> to
identify it exactly. Run current is read from the assigned axis/extruder. Override anything by hand.</p>
</li>
<li>
<p><strong>Tuning modes</strong> add the stealthChop↔spreadCycle velocity thresholds (TPWMTHRS, plus THIGH on the
SPI parts): <em>Chopper &amp; PWM only</em> (default, no thresholds), <em>Silent</em>, <em>Performance</em>, <em>Auto</em> and
<em>Auto-switch</em>. These need <code>M569 ... D3</code> (stealthChop) enabled to take effect.</p>
</li>
<li>
<p><strong>CoolStep &amp; StallGuard</strong> (opt-in, advanced): sets TCOOLTHRS (<code>M915 H</code>), the COOLCONF CoolStep
fields (<code>M915 T</code>) and the StallGuard threshold (<code>M915 S</code>, which RRF maps to SGTHRS on 2209/2226 and
SGT in COOLCONF on 5160/2240); not available on plain 2208/2225. Going through <code>M915</code> keeps RRF's
own stall settings (SGT/filter, stall speed) consistent instead of overwriting them. These change dynamic current and sensorless-homing sensitivity — off by default, and the
StallGuard threshold normally needs per-machine tuning.</p>
</li>
<li>
<p>A motor datasheet (or a database match) for resistance, inductance, holding torque, rated current
and steps/rev. The built-in database is kept in sync with the upstream community motor list by a
scheduled workflow (<code>update-motors</code>) that opens a PR when new motors appear.</p>
</li>
<li>
<p><strong>Custom motors</strong> can be entered in datasheet units (inductance mH/µH/H, torque N·cm/kgf·cm/N·m,
current A/mA) with the <strong>rated current set as RMS or peak</strong> to match the datasheet — the maths uses
RMS internally and scales a peak rating by 1/√2 (LDO datasheets quote RMS). They can be <strong>saved onto
the printer</strong> (<code>0:/sys/duet-tmc-tuner.json</code>), so they survive plugin updates and DWC settings resets,
and <strong>edited or deleted</strong> later. The plugin also <strong>remembers the motor + chip per driver</strong> in the
same file, and you can copy a saved motor as a database entry to contribute upstream.</p>
</li>
<li>
<p><strong>Hysteresis basis</strong>: defaults to the Klipper/community RMS method; an optional <strong>Trinamic-exact
(peak current + CS)</strong> mode matches Trinamic's calculation spreadsheets.</p>
</li>
<li>
<p>Picking a driver (while connected) <strong>auto-detects the chip and reads the live registers</strong>, and
<strong>Apply now stays disabled until the registers have been read</strong>, so writes are always read-modify-write.</p>
</li>
<li>
<p><strong>CHOPCONF goes through <code>M569 P&lt;d&gt; C&lt;n&gt;</code></strong>, for both <strong>Apply now</strong> and <strong>Copy for config.g</strong>: RRF keeps
that value and re-applies it if it reprograms the driver (e.g. after <code>M350</code>/<code>M569 D</code>). <code>C</code> carries
only the bits RRF lets you set — TOFF/HSTRT/HEND/TBL, plus FD3/DISFDCC/TPFD on TMC2160/5160/2240 — and
the <strong>Advanced (chopper)</strong> panel exposes TPFD, FD3 and DISFDCC (blank / <em>Keep current</em> keeps RRF's
value). The read-back takes those bits from the <code>ccr</code> that <code>M569 P&lt;d&gt;</code> reports. TOFF/TBL are checked
the way RRF checks them (TOFF 1–15, TOFF 1 needs TBL ≥ 2) so RRF never rejects the <code>M569 C</code>.</p>
</li>
<li>
<p>PWMCONF is write-only on TMC2160/5160, so there the bits the tuner doesn't compute (freewheel,
PWM_REG, PWM_LIM) come from RRF's start-up value rather than a read-back.</p>
</li>
<li>
<p><strong>Requires RepRapFirmware 3.7.0-rc.2 or later</strong> (<code>M569 C</code> on CAN expansion boards and the extra bits).</p>
</li>
</ul>
<blockquote>
<p>⚠️ Direct register writes are powerful. Always review the decoded values, test at low speed, and keep
a copy of your working config. RRF programs these registers itself from <code>M569</code>/<code>M906</code>/microstepping,
so the config.g block must go <strong>after</strong> that setup.</p>
</blockquote>
<h2>Develop</h2>
<p>Uses <a href="https://github.com/jaysuk/dwc-plugin-test-kit" target="_blank" rel="noopener noreferrer nofollow ugc"><code>dwc-plugin-test-kit</code></a> (typecheck/tests/CI) and
<a href="https://github.com/jaysuk/dwc-plugin-runtime" target="_blank" rel="noopener noreferrer nofollow ugc"><code>dwc-plugin-runtime</code></a> (self-update + diagnostics).</p>
<pre><code class="language-bash">npm install
npm test
DWC_DIR=/path/to/DuetWebControl npm run typecheck
DWC_DIR=/path/to/DuetWebControl npm run verify-build
</code></pre>
<p>The autotune maths is unit-tested against a known-good reference output. Releases: <code>npm run release -- &lt;version&gt; --push</code>.</p>
<h2>License</h2>
<p>GPL-3.0-or-later.</p>
`;export{e as default};