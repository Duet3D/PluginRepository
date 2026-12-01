var e=`<h1>WorkshopJog (Jog panel)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopJog/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>A floating panel on every DWC page to move the machine by hand: a free-direction knob, a Z slider, step buttons, go-to-zero, home, Z here, STOP and E-STOP, an advanced tab (macro buttons, extra axes, console, current), the "move without limits" mode and a settings sheet. It is not a page: you open it from the Control bar (button "Jog" under "THIS SCREEN"). The motion goes through the System service (<code>dsf/jog_move.py</code>, own DSF connection), not through DWC.</p>
<p>Version documented: 3.30.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running; the Duet must be in SBC mode (the panel says so otherwise: "No connection with the System service (the Duet must be in SBC mode)."). 2. Homed axes for limited movement (or the "no limits" mode). 3. Motor power on. 4. Jog is blocked while a JOB runs (file or live job through the bridge); it works when the machine is idle or busy (homing alternates).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopJog-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. Install WorkshopControlBar to get the button that opens it (or it appears as a floating window by itself). 4. Verify: the Jog window opens with the state line ("Locked: machine off" when off; empty when ready).</li>
</ol>
<h2>3. Functions</h2>
<p>The Jog is a floating panel that is available on every DWC page. It is opened with the button "Jog" of the group "THIS SCREEN" in the Control bar and closed with the "-" button of its title bar. It moves the real machine: keep your hand near the STOP. The panel is narrow and tall (about 232 x 900 px); the pictures show it whole. Red rectangles mark the control described.</p>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopJog/main/img/01-jog-panel-step-tab.png" alt="Jog panel" /></p>
<p>Picture 1: the whole panel with the "Step" tab: title buttons, position, mode, knob, speed, tabs, axis chips, step buttons, home row and the two stop buttons (red rectangles).</p>
<h3>Panel and title bar</h3>
<h4>Open, close and move the panel</h4>
<ul>
<li>What: shows the Jog over any page; it can be dragged by the title bar.</li>
<li>Where: opened by the "Jog" button of the Control bar; "-" at the top right of the panel closes it (picture 1, title bar).</li>
<li>How: 1. Open the Control bar. 2. Press "Jog". 3. Press "-" to close it.</li>
<li>Watch out: it only affects this screen.</li>
</ul>
<h4>Resize the panel</h4>
<ul>
<li>What: the panel changes size by dragging the handle in its bottom right corner (a small triangle under the STOP / E-STOP row, never over them). The width sets how big everything is drawn (the knob, the sliders and the buttons keep their proportions, from 0.8 to 1.8 times); the height sets how much is seen before the body scrolls inside.</li>
<li>Where: bottom right corner of the panel. The gear has no size or zoom setting: the handle is the only way.</li>
<li>How: drag the corner; the size is remembered on this screen. Two quick taps on the corner give the original size back (as wide as drawn, as tall as its content).</li>
<li>Watch out: it never gets bigger than the window (on a phone a size saved on a wide screen is fitted, and comes back when the window is wide again) and it never grows under the Emergency stop button of DWC. Full screen (phones) has no handle.</li>
</ul>
<h4>State line</h4>
<ul>
<li>What: the line under the title: "Ready - 3030 mm/min" when you can move, or an orange line with the reason when the jog is blocked: machine off, a job running, a service lock, no sign-in or a view-only role (for example "Locked: Machine off", "Blocked: live job running").</li>
<li>Where: just under the title bar (picture 1).</li>
<li>How: read it before touching anything.</li>
</ul>
<h4>Lock icon</h4>
<ul>
<li>What: shows the role / sign-in state of this screen.</li>
<li>Where: first icon of the title bar (picture 1).</li>
<li>How: read only.</li>
</ul>
<h4>Help mode ("?")</h4>
<ul>
<li>What: turns on short explanations under each group of buttons.</li>
<li>Where: second icon of the title bar (picture 1).</li>
<li>How: press it to turn it on, press again to turn it off.</li>
</ul>
<h4>Settings (gear)</h4>
<ul>
<li>What: opens the sheet "Jog settings" (see below).</li>
<li>Where: fourth icon of the title bar (picture 1).</li>
<li>How: press it; "Cancel" closes the sheet without saving.</li>
</ul>
<h3>Position</h3>
<h4>Zone / Machine position</h4>
<ul>
<li>What: the toggle chooses which coordinates the readouts show: Zone (work coordinates of the active zone, for example G55) or Machine (machine coordinates).</li>
<li>Where: row "Position" (picture 1).</li>
<li>How: press Zone or Machine.</li>
</ul>
<h4>X, Y, Z readouts and Go to X0 / Y0 / Z0</h4>
<ul>
<li>What: the three readouts with a button under each: "Go to X0", "Go to Y0", "Go to Z0" move that axis to the zero of the active zone. Moving to zero raises Z first (X and Y) and asks for confirmation; "Go to Z0" lowers slowly to the zone Z0 (contact) and asks for confirmation in a dialog.</li>
<li>Where: under "Position" (red rectangle, picture 1).</li>
<li>How: 1. Check the path is free. 2. Press the button. 3. Confirm the dialog.</li>
<li>Watch out: it MOVES the machine.</li>
</ul>
<h4>Limits and speed readouts</h4>
<ul>
<li>What: the limits of the axes (here X 0..300, Y 0..300, Z 0..300), the speed reached / requested in mm/s and the maximum of the axes (X100 Y100 Z100 mm/min).</li>
<li>Where: under the Go to buttons (picture 1).</li>
<li>How: read only.</li>
</ul>
<h3>Moving</h3>
<h4>Mode: Free or Straight</h4>
<ul>
<li>What: "Free" lets the knob go in any direction; "Straight" moves one axis at a time (X and Y as separate sliders) so only one axis moves.</li>
<li>Where: two buttons above the knob (red rectangle, picture 1).</li>
<li>How: press one of them.</li>
</ul>
<h4>Knob (X / Y direction)</h4>
<ul>
<li>What: drag the knob in the direction you want; the speed grows with the distance from the centre. A hold sends short segments (every 60 ms); the machine cannot cancel a move it already accepted, so stopping only stops sending new moves.</li>
<li>Where: round control (red rectangle, picture 1).</li>
<li>How: 1. Put your hand near the STOP. 2. Drag the knob a little. 3. Release to stop.</li>
<li>Watch out: it MOVES the machine. Operator role.</li>
</ul>
<h4>Z slider</h4>
<ul>
<li>What: the vertical slider at the right of the knob moves Z up (Z+) or down (Z-).</li>
<li>Where: next to the knob (red rectangle, picture 1).</li>
<li>How: drag it up or down and release.</li>
<li>Watch out: it moves the tool towards or away from the material.</li>
</ul>
<h4>Speed slider</h4>
<ul>
<li>What: sets the speed from MIN to MAX for the knob.</li>
<li>Where: slider under the knob (red rectangle, picture 1).</li>
<li>How: drag it.</li>
</ul>
<h4>Step tab: axis chips, step slider and "-" / "+"</h4>
<ul>
<li>What: the chips X, Y, Z choose the axis; the step buttons choose the distance (here 1 mm); the buttons "-" and "+" below them move: a tap is one step, a hold is continuous until you release.</li>
<li>Where: tab "Step" and the chips under it (red rectangles, picture 1; the step buttons and "-" / "+" are below the axis chips).</li>
<li>How: 1. Choose the axis. 2. Choose the step. 3. Tap "+" or "-".</li>
<li>Watch out: it moves the machine. With the keyboard option on, the arrows (X/Y) and PgUp / PgDn (Z) do the same (it turns off when you close the jog or leave the window).</li>
</ul>
<h4>Home row: Home, X, Y, Z and Z here</h4>
<ul>
<li>What: "Home" homes all axes; "X", "Y", "Z" home one axis; "Z here" homes Z at the X and Y where the head is (G30): it lowers Z with the probe until it touches and sets the Z height there, without moving X or Y; it needs X and Y homed and asks for a double tap.</li>
<li>Where: row above STOP (red rectangle, picture 1).</li>
<li>How: press the button (double tap for Z here) and stay next to the machine.</li>
<li>Watch out: Home and Z here MOVE the machine.</li>
</ul>
<h4>STOP and E-STOP</h4>
<ul>
<li>What: STOP (orange) stops sending moves and halts the active motion; E-STOP (red) is the emergency stop of the machine (M112). STOP is always available, even with a view-only role.</li>
<li>Where: two buttons at the bottom of the panel (red rectangle, picture 1).</li>
<li>How: press STOP to halt; press E-STOP in case of danger.</li>
<li>Watch out: After E-STOP the board must be restarted.</li>
</ul>
<h3>Advanced tab</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopJog/main/img/02-jog-panel-advanced-tab.png" alt="Advanced tab" /></p>
<p>Picture 2: the tab "Advanced" (here with the sections Console, Full log, Control per axis and per mode, and Jog log).</p>
<h4>Advanced sections</h4>
<ul>
<li>What: sections that can be shown, hidden and reordered (gear &gt; Sections): macro buttons, extra axes (an axis added in <code>config.g</code> with <code>M584 U..., A...</code> shows up here and in Step with tap / hold +/-), tool change (RRF runs its tfree / tpre / tpost macros), a console (arrows up / down = history; several orders separated by <code>;</code> run one by one and stop if one fails; <code>M112</code> and <code>M999</code> are refused: use the jog E-STOP) and motor release.</li>
<li>Where: tab "Advanced" (red rectangle, picture 2).</li>
<li>How: press the tab; choose the sections in the gear.</li>
<li>Watch out: the console and the macro buttons run real G-code.</li>
</ul>
<h4>Move without limits (free mode)</h4>
<ul>
<li>What: moves the axes without homing and outside the limits. DANGER: without homing the position is unknown; the M208 limits and the homing requirement are OFF while it is active. It lowers the motor current (default 50 %), caps the speed (25 mm/s), requires a minimum speed to detect crashes (below it StallGuard does not detect), accepts only moves from the jog, the console and the DWC motion panel (a job or another macro is rejected), shuts itself off after a time without movement, and in Laser mode adds <code>S0</code> to every move so the laser does not fire. With homed axes it never passes the limits plus a margin. It needs a backup on the board (<code>daemon.g</code>); without it the limits do not come back by themselves if the service falls. The crash sensitivity is set in Motors &gt; Crash.</li>
<li>Where: option of the Advanced tab / settings; a warning dialog appears when you turn it on.</li>
<li>How: read the warning, keep your hand on the Emergency Stop, then confirm.</li>
</ul>
<h3>Jog settings (gear)</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopJog/main/img/03-settings-what-is-shown.png" alt="What is shown" /></p>
<p>Picture 3: the sheet "Jog settings": design (Option 1 / 2 / 3) and the controls to move (red rectangles).</p>
<h4>First: start-up card</h4>
<ul>
<li>What: a card "First: Start-up" that tells what the Jog still needs on your machine (orange, with the button "Open the start-up"); when everything is ready it turns green ("Everything is ready") with the button "Review the start-up". Come back if you change something on the machine.</li>
<li>Where: top of the sheet (picture 3).</li>
<li>How: press "Open the start-up" (or "Review the start-up").</li>
</ul>
<h4>Design: Option 1, 2 or 3</h4>
<ul>
<li>What: Option 1 is the knob with the tabs Step / Advanced; Option 2 (task based) shows a large position, arrows (tap = one step, hold = smooth continuous), "Go to" with numbers and the stop at the bottom; the knob and everything of option 1 stay in "More". Option 3 is the pendant design. Each option keeps its own settings.</li>
<li>Where: row "Design" (red rectangle, picture 3).</li>
<li>How: press an option, then "Save" (or "Cancel").</li>
</ul>
<h4>What is shown</h4>
<ul>
<li>What: controls to move X / Y (Knob, X and Y sliders, Arrows, Keyboard) and Z (Slider, Z+ / Z- buttons); "Show the position above the controls" (large numbers in the work area or the machine, go to zero for each axis, limits and speed reached); the tabs Step and Advanced; extra axes of the Step tab; sections of the Advanced tab.</li>
<li>Where: tab "What is shown" (picture 3).</li>
<li>How: choose the options and press "Save".</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopJog/main/img/04-settings-speed.png" alt="Speed" /></p>
<p>Picture 4: the tab "Speed".</p>
<h4>Speed settings</h4>
<ul>
<li>What: Maximum X/Y speed (here 6000 mm/min; it never exceeds the axis maximum of the board, M203), Z relative to X/Y (35 %), Knob curve (1.6: higher means finer control near the centre) and Dead zone (12 %: how far the knob must move before it starts); and "On opening (this screen)": remember the last speed or start at a fixed percentage. These apply to the MACHINE (all screens): they are stored in <code>sys/workshop/config/jog.json</code> and the backend picks them up in about 2 s.</li>
<li>Where: tab "Speed" (red rectangles, picture 4).</li>
<li>How: move the sliders and press "Save".</li>
<li>Watch out: a high maximum speed makes the knob move fast.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopJog/main/img/05-settings-steps.png" alt="Steps" /></p>
<p>Picture 5: the tab "Steps".</p>
<h4>Steps (distances of the Step tab)</h4>
<ul>
<li>What: the list of distances in mm separated by commas (up to 12; here 0.01 to 100) and "Step chosen on opening".</li>
<li>Where: tab "Steps" (red rectangles, picture 5).</li>
<li>How: type the list, choose the opening step and press "Save".</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopJog/main/img/06-settings-macro-buttons.png" alt="Macro buttons" /></p>
<p>Picture 6: the tab "Macro buttons".</p>
<h4>Macro buttons</h4>
<ul>
<li>What: makes the buttons of the Jog: pick a button that already exists in the Control bar, a macro of the machine (macros folder) or type G-code; optional state (lights while an object model value matches, for example <code>global.luz</code> = true or <code>state.machineMode</code> = Laser). They are saved on the machine, so every screen and phone shows the same. The arrows order them and "Delete" (double tap) removes one.</li>
<li>Where: tab "Macro buttons" with "+ New button" (red rectangle, picture 6).</li>
<li>How: 1. Press "+ New button". 2. Choose the source and the label. 3. Press "Save".</li>
<li>Watch out: a button runs the macro or G-code as written.</li>
</ul>
<h4>Appearance, Restore this design, Cancel and Save</h4>
<ul>
<li>What: the tab "Appearance" holds the look of the panel; "Restore this design" returns the factory values of the chosen design; "Save" stores (on the machine, for every screen, unless the setting says "only on this screen"); "Cancel" closes without saving.</li>
<li>Where: tab row and buttons at the bottom of the sheet (picture 3).</li>
<li>How: press the button.</li>
<li>Watch out: "Restore this design" overwrites your settings of that design.</li>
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
<td>Step distance</td>
<td>One tap</td>
<td>1 mm</td>
<td>Large steps near a stop can crash</td>
</tr>
<tr>
<td>Speed slider</td>
<td>Continuous speed</td>
<td>mid</td>
<td>Too high near limits</td>
</tr>
<tr>
<td>Free mode current</td>
<td>Motor current in free mode</td>
<td>50 %</td>
<td>More = more force in a crash</td>
</tr>
<tr>
<td>Free mode max speed</td>
<td>Cap</td>
<td>25 mm/s</td>
<td>Higher = harder crashes</td>
</tr>
<tr>
<td>Free mode idle off</td>
<td>Auto shut off</td>
<td>time-based</td>
<td>Long = risk</td>
</tr>
<tr>
<td>Macro buttons</td>
<td>Your own buttons</td>
<td>none</td>
<td>A macro that moves is run as is</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>View-only roles (viewer) see "View only: your role does not move the machine here. STOP is always available." Operator and above can move. Without users everybody is admin; with users, sign in (PIN) first: "You are not signed in. Sign in with your name and PIN to move the machine."</p>
<h2>6. API operations used</h2>
<p><code>jog.xy</code>, <code>jog.z</code>, <code>jog.axis</code>, <code>jog.free</code>, <code>jog.stop_axis</code>, <code>jog.stop_xy</code>, <code>jog.stop_z</code>, <code>motors.disable</code>, plus the object model published by the service. The jog backend has a single owner of motion (<code>motion_owner.py</code>); jog is blocked while a live job is active.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>"It does not move: X Y not homed. Home it, or turn on Move without limits.": press Home, or use the free mode if you know what you do.</li>
<li>"Bloqueado: ...": machine off, a job or live job running, or a lock of the service; the reason is in the state line.</li>
<li>"the Duet is not in SBC mode (the jog needs the system)": the jog needs the service.</li>
<li>The service is stopped: start WorkshopService in Settings &gt; Plugins.</li>
<li>After homing the arrows seem to jitter: segments shorter than 60 ms; keep default step settings.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Medium-high (moves the machine)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>its settings and saved positions in <code>0:/sys/workshop/</code></li>
<li>the macros it installs into <code>0:/sys/workshop/macros/</code> (for example <code>workzeroaxis.g</code>, <code>jogFreeSet.g</code>)</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>Moving is checked by the service (one owner of the motion, homing, limits); STOP and the emergency stop always work.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Duet 3 + Pi only; no motion during jobs; RRF cannot cancel a move it already accepted; the free mode never replaces a person watching the machine.</p>
`;export{e as default};