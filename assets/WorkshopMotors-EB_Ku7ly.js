var e=`<h1>WorkshopMotors (Motors)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopMotors/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Motors</code>. Shows how the motors are doing (state, current, speed, pulses, RPM, driver status), draws live charts, lets you release or enable motors, and has start-up tools: advisor (speed and acceleration limits per mode), axis test, measure the pulse ceiling of your board and StallGuard crash detection for the free (no-limits) jog.</p>
<p>Version documented: 2.10.x on DWC 3.6, machine at rest (motors holding, nothing moving), so all values are at rest.</p>
<p>SAFETY NOTE of the plugin: it never writes driver registers (<code>M569.2</code> with a value can damage a TMC chip). The only <code>M569.2</code> is a read of the raw status register. Everything else comes from the object model and <code>M122</code>.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running. 2. Duet 3 board (6HC uses TMC2160A drivers). M122 and the raw register only reach local drivers (CAN address 0); expansion board drivers show "unsupported".</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService.</li>
<li>DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopMotors-&lt;ver&gt;.zip</code>; Start if needed.</li>
<li>Reload DWC. Open <em>Plugins &gt; Motors</em>.</li>
<li>Verify: the header shows "All fine" (or a warning) and the section title shows "Live"; the axis rows appear.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Motors" (side menu: Plugins &gt; Motors). Its side bar has two groups: "Health" (State, Details, Charts, Release / enable) and "Commissioning" (Advisor, Test, Measure, Crash). Names show when the bar is open, icons only when collapsed with the double arrow (the pin keeps it open). Red rectangles mark the control described.</p>
<h3>Page header</h3>
<h4>State chips</h4>
<ul>
<li>What: "All fine" (or a warning) and "Motors without faults" in the page header, next to the plugin version; "Live" at the right of the section title (the data is being read now).</li>
<li>Where: top right of the page header and of each section (any picture).</li>
<li>How: read only.</li>
</ul>
<h3>Health</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/01-state-axis-cards.png" alt="State" /></p>
<p>Picture 1: one row per axis and extruder.</p>
<h4>State of each axis</h4>
<ul>
<li>What: one row per axis and extruder (here X, Y, Z and E0): the chips "Holding" (or "No power" when the motor supply is off, "Not energized" for a motor that is off), "Homed" and "No faults", the speed against its maximum, the current in mA (here 1856 mA, 69 % of M906) and its percentage at rest (71 %), the drivers (Z has 0.3, 0.4 and the CAN driver 40.0) and the board.</li>
<li>Where: State (picture 1).</li>
<li>How: read only.</li>
</ul>
<h4>Link "Release or enable"</h4>
<ul>
<li>What: "Go to Release / enable" jumps to that entry.</li>
<li>Where: under the rows (red rectangle, picture 1).</li>
<li>How: press it.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/02-details-pulses.png" alt="Details" /></p>
<p>Picture 2: "Board and pulse generation" and the first axis.</p>
<h4>Board and pulse generation</h4>
<ul>
<li>What: "Late step pulses (M122 hiccups)" (0 means the board generates every step on time), the steps per second the board generates now (kHz) against the reference for one motor of the board, the requested / cruise speed and the kinematics (Cartesian: each motor is independent).</li>
<li>Where: Details, top row of tiles (red rectangle, picture 2).</li>
<li>How: read only.</li>
</ul>
<h4>Per axis: speed, pulses, RPM, current and driver</h4>
<ul>
<li>What: for each axis: the speed against its maximum, pulses per motor against the board ceiling (here 12 kHz), motor RPM (calculated with the full steps per turn of each motor: 200 unless you say otherwise, see "Steps per revolution" below), configured current (100 % when moving, 71 % at rest) and a table of the drivers of the axis with their state, current and alerts. RRF does not publish the instantaneous speed per axis: the plugin uses the top speed of the current move (exact for single-axis moves, conservative for diagonals).</li>
<li>Where: Details, one block per axis (picture 2).</li>
<li>How: read only.</li>
</ul>
<h4>See in Charts</h4>
<ul>
<li>What: opens the chart of that axis.</li>
<li>Where: link at the right of each axis title (red rectangle, picture 2).</li>
<li>How: press it.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/03-charts.png" alt="Charts" /></p>
<p>Picture 3: "Charts": period and layout, chooser and quick buttons (red rectangles).</p>
<h4>Charts to show</h4>
<ul>
<li>What: a dropdown to pick the charts (here Speed of X, Y and Z); each chart shows max / min / avg and a "Scale: linear" chip; the cross closes one.</li>
<li>Where: under the period row (red rectangle, picture 3).</li>
<li>How: open the dropdown and tick the charts; press the cross to remove one.</li>
</ul>
<h4>Quick buttons</h4>
<ul>
<li>What: "Speed of all", "Current of all", "StallGuard of all", "Pulses of all", "Board (pulses, voltage, temperature)", "All" and "Remove all".</li>
<li>Where: row under the dropdown (red rectangle, picture 3).</li>
<li>How: press one.</li>
</ul>
<h4>Period and layout</h4>
<ul>
<li>What: the period of the charts (1 min, 5 min, 15 min, 30 min, 1 h) and one or two columns.</li>
<li>Where: row at the top of Charts (red rectangle, picture 3).</li>
<li>How: press a period or a layout icon.</li>
<li>Watch out: pinch gestures are captured by the chart (the page does not zoom while touching it).</li>
</ul>
<h4>Advanced report of all motors</h4>
<ul>
<li>What: reads the configuration of every motor from the board (<code>M350</code>, <code>M92</code>, <code>M906</code>, <code>M203</code>, <code>M201</code>, <code>M566</code> and, per driver, <code>M569</code> and <code>M915</code>: all read only) and joins it with the history and the alerts of the chosen period. A table shows one row per driver. Three downloads: <strong>Text</strong> (to read, in the language of the page), <strong>Spreadsheet (CSV)</strong> and <strong>JSON</strong> (see "Files this page downloads").</li>
<li>Where: Charts, below the charts.</li>
<li>How: press "Generate report", then the download you want.</li>
<li>Watch out: it asks the board a few dozen read-only commands; on a slow board the page says so while it waits.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/04-release-enable.png" alt="Release" /></p>
<p>Picture 4: "Release / enable": the warning, the tick "Understood", the buttons per axis and the buttons for the selection (red rectangles: not pressed).</p>
<h4>Release or enable one axis</h4>
<ul>
<li>What: "Release" cuts the current of that motor (no force, it can be moved by hand); "Enable" turns it on again. Each axis has a checkbox and its own two buttons.</li>
<li>Where: Release / enable, one row per axis (picture 4).</li>
<li>How: 1. Tick "Understood: I will release the motors carefully". 2. Press "Release" or "Enable" on the axis.</li>
<li>Watch out: released motors have NO force: the head or gantry move by hand and the position (homing) is lost; a vertical axis (Z) can fall under its own weight, hold or support it first; while released do not use the jog: any movement enables them again by itself. To stop it press Enable and home. In case of danger use the Emergency Stop.</li>
</ul>
<h4>Release or enable selected / all</h4>
<ul>
<li>What: tick several axes and press "Release selected" or "Enable selected"; "Select all" and "None" change the selection; "Release all" and "Enable all" act on every axis.</li>
<li>Where: bottom of Release / enable (red rectangle on the selection buttons, picture 4).</li>
<li>How: 1. Tick the "Understood" box. 2. Choose the axes. 3. Press the button.</li>
<li>Watch out: same risks as above; not pressed.</li>
</ul>
<h4>Idle current note</h4>
<ul>
<li>What: motors at rest for more than 30 s drop to 30 % of their current (M906 I); they stay enabled and keep their position.</li>
<li>Where: line under the warning (picture 4).</li>
</ul>
<h4>Steps per revolution of each motor</h4>
<ul>
<li>What: the RPM shown is the pulses per second divided by (full steps per turn x microsteps). RepRapFirmware does not know the motor, so the number must come from you: 200 for a 1.8 degree motor (the usual), 400 for a 0.9 degree one. With the wrong number the RPM comes out half or double. It does not change any move, current or limit: it only changes the RPM text.</li>
<li>Where: Motors &gt; Advisor &gt; "Your motors data", column "Steps per revolution" (one row for the general data, one per axis and one per driver; an empty box uses the general row, and an empty general row uses 200).</li>
<li>How: type 400 in the row of the axis that has a 0.9 degree motor and press the button that saves the motor data of that table; the RPM tile of that axis in Details says "with motors of 400 steps per revolution".</li>
<li>Watch out: whole-machine default for a service without this page: <code>motor_status.full_steps_per_rev</code> in the service <code>config.json</code>.</li>
</ul>
<h3>Commissioning</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/05-advisor-messages.png" alt="Advisor" /></p>
<p>Picture 5: "Advisor": one message per axis and the first rows of the limits table.</p>
<h4>Advisor: current and pulse margin</h4>
<ul>
<li>What: compares the nominal current with what the motor is set to (recommended 50-85 % of the rated current) - it asks for the rated current when there is no motor data -, tells if the board has margin in pulses (here 14 % of the reference for X and Y) and says "no tests in this mode" for axes with no test.</li>
<li>Where: Advisor, top (picture 5).</li>
<li>How: read it; follow the hints ("Run a ladder in the Test section").</li>
</ul>
<h4>Speed and acceleration limits per mode</h4>
<ul>
<li>What: a table with speed, acceleration, jerk, time to reach speed and pulses at maximum speed per mode (Now = what the machine uses, Laser, CNC, 3D printing).</li>
<li>Where: Advisor, "Speed and acceleration limits" (below the messages, bottom of picture 5).</li>
<li>How: read only.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/06-axis-test-form.png" alt="Test" /></p>
<p>Picture 6: "Test": the condition chips, the axis and test type buttons, the fields and "Start test" (red rectangles).</p>
<h4>Axis test (speed ladder, acceleration ladder, one test)</h4>
<ul>
<li>What: the machine gently touches the endstop of the axis and notes where it thinks it is (without homing again); then goes back and forth at the test speed and acceleration and touches the endstop again. If the second measurement differs by more than 0.1 mm the motor lost steps. The test limits are removed at the end. Choose the axis (X, Y, Z), the type (Speed ladder, Acceleration ladder, One test) and the fields From / To / Step (mm/min), Acceleration, Travel and Back-and-forth moves. The page says how many tests and how long ("7 test(s), ~6 min. Stops by itself at the first one that loses steps").</li>
<li>Where: Test (picture 6).</li>
<li>How: 1. Check the chips are green (Power supply on, Home X, No job running, Measurable axis). 2. Clear the work area and keep a hand near the emergency stop. 3. Choose axis, type and values. 4. Press "Start test".</li>
<li>Watch out: it MOVES the machine at speed. To stop NOW use the Emergency Stop at the top.</li>
</ul>
<h4>Saved results</h4>
<ul>
<li>What: the results of the tests, stored in <code>sys/workshop/data/axis-test.csv</code>; the "Refresh" link reads them again.</li>
<li>Where: bottom of Test (picture 6).</li>
<li>How: press "Refresh".</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/07-pulse-ceiling-measure.png" alt="Measure" /></p>
<p>Picture 7: "YOUR board's pulse ceiling" (red rectangles on the axis buttons and "Measure the ceiling").</p>
<h4>Measure the pulse ceiling</h4>
<ul>
<li>What: finds the highest step rate your board really sustains: it raises the rate from "From (kHz)" to "To (kHz)" in "Step (kHz)" over a "Travel (mm)" and counts M122 hiccups (here 50 to 300 kHz in steps of 25 over 300 mm; the steps above 200 kHz are not tested because the axis would have to go faster than its maximum speed). The result is the highest loop frequency observed, not a datasheet number.</li>
<li>Where: Measure (picture 7).</li>
<li>How: 1. Check the chips (Power supply on, Home X, No job running, The service counts hiccups). 2. Choose the axis. 3. Press "Measure the ceiling".</li>
<li>Watch out: it moves the axis.</li>
</ul>
<h4>References to compare</h4>
<ul>
<li>What: a table of values from other boards (board, firmware, timing, case, kHz per motor, source); a copy is included in the plugin.</li>
<li>Where: Measure, below the button (picture 7, bottom).</li>
<li>How: read only; "Download CSV" and "Download JSON" save the table as it is shown (see "Files this page downloads").</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/08-crash-detection-top.png" alt="Crash" /></p>
<p>Picture 8: "Crash": tabs "Jog without limits" and "Sensorless endstop" (red rectangle) and the current values.</p>
<h4>Crash detection of the jog without limits</h4>
<ul>
<li>What: in that mode the driver (StallGuard) stops the jog if a motor jams against something hard (a stop, the end of the frame). It does NOT protect people and does not work to stop it by hand: that is what STOP and the Emergency Stop are for. The panel shows the maximum speed of the free jog (25 mm/s), "detects from" per axis (20 mm/s), the sensitivity (8) and the current in this mode (50 %).</li>
<li>Where: Crash &gt; tab "Jog without limits" (picture 8).</li>
<li>How: read it.</li>
</ul>
<h4>Detect from (mm/s)</h4>
<ul>
<li>What: the speed from which the detection works; lower also detects when moving slowly but gives more false stops.</li>
<li>Where: field under the values (picture 8).</li>
<li>How: type the value, then calibrate again: the previous sensitivity is not valid for a new speed.</li>
<li>Watch out: a change needs a new calibration.</li>
</ul>
<h4>Sensorless endstop tab</h4>
<ul>
<li>What: the same kind of setting for the sensorless endstop.</li>
<li>Where: second tab of Crash (red rectangle, picture 8).</li>
<li>How: press the tab.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMotors/main/img/09-crash-calibration-checklist.png" alt="Calibrate" /></p>
<p>Picture 9: the checklist before calibrating and the "Calibrate" button.</p>
<h4>Calibrate the sensitivity</h4>
<ul>
<li>What: tunes the detection against hard stops. The page lists what happens: the machine moves by itself back and forth about 12 cm in X; Z does not move; a real crash does NOT stop the machine during the calibration (the detection only counts the warnings: the test looks for FALSE warnings with nothing in the way); the motors run with the reduced current of the free-jog mode (50 %); keep a hand near the Emergency Stop.</li>
<li>Where: Crash, below the values (picture 9).</li>
<li>How: 1. Clear the path and raise the tool away from the material. 2. Tick "Understood: I cleared the path and my hand is near the emergency stop". 3. Check the chips (Home X, Machine free, Without-limits mode off, Speed high enough to measure). 4. Choose X, Y or X and Y. 5. Press "Calibrate".</li>
<li>Watch out: it moves the machine by itself.</li>
</ul>
<h2>4. Settings</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Meaning</th>
<th>Default</th>
<th>If wrong</th>
</tr>
</thead>
<tbody>
<tr>
<td>Free jog max speed</td>
<td>Speed of the no-limits mode</td>
<td>25 mm/s</td>
<td>Too high: harder crashes</td>
</tr>
<tr>
<td>Detect from (X, Y)</td>
<td>Speed above which StallGuard is read</td>
<td>20 mm/s</td>
<td>Too low: false stops</td>
</tr>
<tr>
<td>Sensitivity</td>
<td>StallGuard threshold</td>
<td>8 (calibrated)</td>
<td>Too high: no detection; too low: false stops</td>
</tr>
<tr>
<td>Motor current in free mode</td>
<td>Current used while jogging free</td>
<td>50 %</td>
<td>Higher: more force on a crash</td>
</tr>
<tr>
<td>Test ranges (from, to, step, accel, travel, round trips)</td>
<td>Axis test</td>
<td>4500-18000 step 2250 mm/min, 300 mm/s2, 300 mm, 5</td>
<td>Too aggressive loses steps</td>
</tr>
<tr>
<td>Pulse ceiling (kHz range)</td>
<td>Measure range</td>
<td>50-300 step 25</td>
<td>Over 200 kHz is not tested</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>Read: any role. Tests, calibration and release/enable: operator or higher (they move or release the machine); advisor settings that write limits: technician. Without users everybody is admin.</p>
<h2>6. API operations used</h2>
<p><code>view.heartbeat</code>, <code>activity.log</code> (records tests), <code>motors.*</code> (the Jog plugin uses <code>motors.disable</code>); reads come from the shared object model published by the service.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>"Power supply off": turn the motor power on from the Control bar before tests.</li>
<li>"Not homed": home X first (the tests need it).</li>
<li>Drivers of an expansion board show "unsupported": expected.</li>
<li>"SG min" can be a number or "n/a": both are valid.</li>
<li>False stops in the free jog: re-calibrate sensitivity or raise "detects from".</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Medium (its Test tab moves an axis; the stall detection changes the current of a driver)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>its results in <code>0:/sys/workshop/</code> (<code>axis-test.csv</code>, step ceiling)</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>It never writes driver registers (<code>M569.2</code> with a value is not in the code). It makes no request to the internet: the pulse reference table travels inside the plugin (<code>references.json</code>) and grows with each version. The only external address is the link behind <strong>Share my measurement</strong>, which opens a GitHub issue page in a new tab when you press it.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Local drivers only; RPM uses the steps per revolution you set for each motor (200 when you set none: RRF does not know the motor); pulse capacity is observed, not a datasheet number; StallGuard does not protect people.</p>
<h2>Pulse ceiling reference table</h2>
<p>The "References to compare" table of the Measure tab compares the pulse ceiling you measured with other boards. It comes from a file that travels inside the plugin (<code>references.json</code>): the page never downloads it, so it works with no internet and the plugin makes no outbound request. A new version of the plugin brings the new rows. <strong>Download CSV</strong> and <strong>Download JSON</strong> save the table as it is shown (CSV for a spreadsheet, JSON in the same format as the repository file).</p>
<p>To add your measurement: press <strong>Share my measurement</strong> (it opens an issue already filled with your board, firmware, timing, axis and ceiling in kHz). Nothing is sent until you submit the issue on GitHub. The owner adds the row to the table and everybody gets it with the next version of the plugin.</p>
<h2>Files this page downloads</h2>
<p>Every file is named <code>&lt;name&gt;-&lt;YYYYMMDD-HHMMSS&gt;.&lt;extension&gt;</code> (local time of the browser).</p>
<p><strong>Report, spreadsheet (<code>workshop-motors-report-...csv</code>).</strong> UTF-8 with a byte order mark, comma separated, lines end with CRLF. The first row holds the column keys, always in English. One row per driver; a number carries no unit; <code>true</code> / <code>false</code> for yes / no; an empty cell means no value. A spreadsheet whose list separator is <code>;</code> opens it in one column: use its text import (Data, From text/CSV).</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>motor</code></td>
<td>Axis letter or extruder (<code>X</code>, <code>E0</code>)</td>
</tr>
<tr>
<td><code>board</code>, <code>driver</code></td>
<td>The driver as RRF names it (<code>40.1</code> is board 40, driver 1); apart so a spreadsheet does not read it as a number</td>
</tr>
<tr>
<td><code>microsteps</code>, <code>interpolated</code></td>
<td>M350: microstepping and whether it is interpolated</td>
</tr>
<tr>
<td><code>steps_mm</code></td>
<td>M92: steps per mm</td>
</tr>
<tr>
<td><code>current_ma</code></td>
<td>M906: motor current in mA</td>
</tr>
<tr>
<td><code>max_speed_mm_min</code>, <code>accel_mm_s2</code>, <code>jerk_mm_min</code></td>
<td>M203, M201, M566</td>
</tr>
<tr>
<td><code>direction</code></td>
<td><code>forward</code> or <code>backward</code> (M569)</td>
</tr>
<tr>
<td><code>mode</code>, <code>timing</code></td>
<td>M569: driver mode and step pulse timing, as the firmware answers</td>
</tr>
<tr>
<td><code>m915_s</code>, <code>m915_f</code>, <code>m915_h</code></td>
<td>M915: stall threshold, filter (0 / 1), full steps per second</td>
</tr>
<tr>
<td><code>measured_max_speed_mm_min</code>, <code>max_pulses_hz</code></td>
<td>The highest speed seen in the period and the pulse rate it needs</td>
</tr>
<tr>
<td><code>max_current</code>, <code>stallguard_min</code></td>
<td>The highest current and the lowest StallGuard value read in the period (the current is in mA on boards that report mA, on the 0-31 scale of the driver otherwise)</td>
</tr>
<tr>
<td><code>alerts_now</code>, <code>alerts_period</code></td>
<td>Driver faults now and in the period, as keys separated by spaces (<code>otpw</code>, <code>ot</code>, <code>s2ga</code>...)</td>
</tr>
</tbody>
</table>
<p><strong>Report, JSON (<code>workshop-motors-report-...json</code>).</strong> An envelope: <code>format</code> <code>workshop-motors-report</code>, <code>version</code> 1, <code>plugin</code>, <code>createdAt</code> (ISO 8601, UTC), <code>machine</code> (<code>name</code>, <code>board</code>, <code>firmware</code>) and <code>data</code>. <code>data</code> holds <code>period</code> (<code>since</code>, <code>until</code>), <code>machine</code>, <code>motors</code> (configuration, drivers, measurements and alerts of each), <code>alerts</code> and <code>rrf</code> (the raw answers of the board). Times are ISO 8601, faults are keys and nothing depends on the language of the page.</p>
<p><strong>Report, text (<code>workshop-motors-report-...txt</code>).</strong> The report to read, in the language of the page. It is not meant to be read by a program.</p>
<p><strong>References, spreadsheet (<code>workshop-ceiling-pulses-...csv</code>).</strong> The same layout, one row per row of the table: <code>board</code>, <code>firmware</code>, <code>timing</code>, <code>motors</code>, <code>moves</code> (<code>long</code> or <code>short</code>; empty for a row written by hand), <code>axis</code>, <code>micro</code>, <code>khz</code> (ceiling per motor), <code>source</code>, <code>date</code>, <code>test_case</code> (the case of a row written by hand).</p>
<p><strong>References, JSON (<code>workshop-ceiling-pulses-...json</code>).</strong> The layout of the bundled file <code>references.json</code>: <code>{ "format": "workshop-ceiling-pulses", "version": 2, "rows": [...] }</code>, with no envelope. It is a table shared by many machines that the owner edits by hand and ships with each version, so it keeps its own versioned layout; the download is a file you can compare with the repository one.</p>
`;export{e as default};