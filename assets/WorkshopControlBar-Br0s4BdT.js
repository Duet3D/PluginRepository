var e=`<h1>WorkshopControlBar (Control bar)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopControlBar/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>A side bar ("Controls") available on every DWC page: machine state with the status light, live-job stop, which floating panels are open on THIS screen (Camera, Jog), your own macro and G-code buttons grouped by function (lighting, laser, machine mode, power supply and restart, CNC zero, power usage), a global switch (phone notices) and "Shut down now" (safe shutdown of everything). It also schedules the power off at the end of a job.</p>
<p>Version documented: 2.11.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running. 2. For "Shut down now" and the end-of-job power off: a shutdown method in the machine profile (<code>meter</code> Tuya or <code>relay</code> on a Duet output, or software) and the sudoers rule <code>dsf ALL=(ALL) NOPASSWD: /usr/sbin/poweroff, /usr/sbin/shutdown, /usr/sbin/reboot</code> in <code>/etc/sudoers.d/dsf-power</code>. 3. For the power supply buttons: macros in <code>macros/psu</code>; lights: <code>macros/light</code>; air: <code>macros/laser</code> (the start-up card tells which exist).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopControlBar-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. The bar appears at the right edge (panel "Controls"; a rail of icons or an arrow when hidden). 4. Verify: it shows the machine state line and "This screen" buttons; the start-up strip ("N left to set up for the bar", with its "Set up" button) lists which macros are missing.</li>
</ol>
<h2>3. Functions</h2>
<p>The bar is on every DWC page, at the right edge.</p>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/01-bar-in-page.png" alt="Bar open in a DWC page" /></p>
<p>Picture 1: the bar open at the right of a DWC page ("Controls"), scrolled to its bottom: "Edit buttons", the start-up strip, the version line, the group "Global · affects everyone" (Alerts, Shutdown) and the red "Shut down now" button.</p>
<h3>Status and header</h3>
<h4>Status header (state and status light)</h4>
<ul>
<li>What: shows the machine state in words (for example "Lighting - automatic status off", then "Busy") and a colored dot that mirrors the status light. Use it to see what the machine is doing from any page.</li>
<li>Where: top of the bar, under the "Controls" title (picture 2).</li>
<li>How: nothing to press; it updates by itself.</li>
<li>Watch out: it only reads. When the bar is collapsed to the arrow, the arrow takes the state color.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/10-bar-state-open-panel.png" alt="State in the open bar" /></p>
<p>Picture 10: the open bar (red rectangle): the colored dot, the name of the state ("Power supply off (no power in the motors)"), then the live job strip and the machine state line ("Available"). The dot blinks or pulses like the status light.</p>
<h4>State on the arrow and on the rail</h4>
<ul>
<li>What: when the bar is closed the state does not disappear: the arrow takes the colors of the status light as stripes, and the rail shows a round indicator (a pie with the same colors) above its icons.</li>
<li>Where: the arrow tab at the right edge of the page (picture 11, red rectangle) and the round indicator at the top of the rail (picture 12, small red rectangle).</li>
<li>How: read it; press the arrow or the indicator to open the bar. In the gear options, "State (color and effect) on the arrow" switches it on or off.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/11-bar-arrow-shows-the-state.png" alt="State on the arrow" /></p>
<p>Picture 11: the bar closed as an arrow: the stripes are the colors of the status light (here amber, blue and green).</p>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/12-bar-icon-rail-closed.png" alt="Icon rail" /></p>
<p>Picture 12: the bar closed as an icon rail (large red rectangle): the arrow to open it, the round state indicator (small rectangle), the live job stop, the screen buttons (camera, jog) under LOCAL and the global ones (groups, power, timer, alerts) under GLOBAL (the camera relay icon joins them when its card is switched on). The page makes room for it.</p>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/02-bar-status-and-panels.png" alt="Bar top" /></p>
<p>Picture 2: top of the bar: title row with "&gt;" and the gear; state line; live job strip with "Stop"; machine state ("Available"); "This screen" with Camera and Jog; "My buttons" chips.</p>
<h4>Collapse and open the bar</h4>
<ul>
<li>What: hides the bar so the page uses the full width, and shows it again.</li>
<li>Where: "&gt;" button at the top left of the bar (picture 2). When collapsed, a small arrow tab at the right edge of the page (picture 9, middle right).</li>
<li>How: 1. Press "&gt;" to collapse. 2. Press the arrow tab to open it again.</li>
<li>Watch out: it is a preference of this screen only. The style when collapsed (arrow, picture 11, or icon rail, picture 12) is chosen in the gear options.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/09-bar-collapsed-arrow.png" alt="Collapsed bar" /></p>
<p>Picture 9: the bar collapsed to the arrow tab at the right edge (middle right).</p>
<h4>Live job: Stop safely</h4>
<ul>
<li>What: stops a live job (a program that sends lines to the machine through the bridge): no more lines get in and what the machine already accepted finishes moving. On a laser the laser goes off and the position is saved to resume later. It is NOT the emergency stop.</li>
<li>Where: orange strip under the header, labelled "Live job", with the "Stop" button (picture 2). With no live job it says "No live job" and the button is disabled.</li>
<li>How: 1. Check the strip says a live job is running. 2. Press "Stop". 3. Read the confirmation text and confirm. 4. Wait for "Job stopped safely: no more lines get in.".</li>
<li>Watch out: it acts on a running job. Operator role. To remove the strip, use the gear option "Safe stop of the live job on the bar".</li>
</ul>
<h3>Panels of this screen</h3>
<h4>Open or close the Camera panel</h4>
<ul>
<li>What: opens or closes the floating camera viewer of WorkshopCamera on THIS screen only. It does not stop any process nor affect other users.</li>
<li>Where: group "This screen", button "Camera" with its state "Open" / "Closed" (picture 2).</li>
<li>How: 1. Press "Camera" to open the viewer. 2. Press it again to close it.</li>
<li>Watch out: needs WorkshopCamera installed; the group says "No panels installed." otherwise. The bar only opens and closes the viewer: to start or stop the camera relay (the process that serves the video) use the Cameras tab of the page of WorkshopCamera, or turn on the optional relay card of the bar (gear &gt; the switch of that card, off by default).</li>
</ul>
<h4>Open or close the Jog panel</h4>
<ul>
<li>What: opens or closes the floating Jog panel of WorkshopJog on this screen only.</li>
<li>Where: group "This screen", button "Jog" (picture 2).</li>
<li>How: same as the camera button.</li>
<li>Watch out: opening the panel moves nothing; moving is done inside the Jog panel.</li>
</ul>
<h4>How you see that a panel is open</h4>
<ul>
<li>What: a panel that is open on this screen shows at first sight in the three places where the bar lists it. Its tile (the switch of the compact view) is filled with the accent blue, says "Open" with a small dot that pulses softly, and shows the action "Close" at its right. Its icon in the closed rail is filled blue with a white-blue ring and the same pulsing dot in the corner. Its card in the arrange list is filled blue, its status line says "Open on this screen" with the dot, and its button says "Close &lt;panel&gt;". A closed panel keeps the quiet gray look and says "Closed". A panel that is still closing (it stops what it is doing first) keeps the open look with its own words.</li>
<li>Where: group "This screen" (tile and card) and "LOCAL" in the closed rail (icon).</li>
<li>How: nothing to press; it follows the panel. It works for any panel a plugin registers in the shared registry, including panels of plugins added later: the bar names none.</li>
<li>Watch out: it does not depend on colour alone: the words ("Open", "Close"), the dot, the ring and the pressed state that screen readers announce change too. With the system setting "reduce motion" the dot stays on and does not pulse. Touch targets are 44 px tall.</li>
</ul>
<h3>My buttons (macros and G-code)</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/03-bar-button-groups.png" alt="Button groups" /></p>
<p>Picture 3: button groups: Laser, CNC zero, Machine mode (and, below, Power supply and restart). A green dot and "ACTIVE" mark the current state; the buttons that cannot be used now (CNC zero outside CNC mode) are grey with a dashed border and the reason.</p>
<h4>Group filter chips and fold a group</h4>
<ul>
<li>What: chips filter the list ("All" or one group); tapping a group title folds it.</li>
<li>Where: below "My buttons", row of chips (picture 2); the group titles carry a small arrow at the right (picture 3).</li>
<li>How: 1. Tap a chip to show only that group. 2. Tap a group title to fold or open it.</li>
<li>Watch out: stored for this screen only. The line "Current mode: Laser" tells which machine mode the buttons are judged against.</li>
</ul>
<h4>Work light and status LEDs</h4>
<ul>
<li>What: "Light ON" / "Light OFF" switch the work light (LEDs 0-19); "Status ON" / "Status OFF" switch the status LEDs (LEDs 20-36, normally automatic from the mode and the machine state).</li>
<li>Where: first group, "Lighting" (the group name can be changed) (picture 2, bottom).</li>
<li>How: 1. Press the button. 2. Wait for the dot and "ACTIVE" to move to it.</li>
<li>Watch out: it changes the real lights for everyone. A button with no answer in 15 s says "no response in 15 s. It may have run anyway: check the button state before repeating it.". Operator role.</li>
</ul>
<h4>Laser air assist</h4>
<ul>
<li>What: "Air ON" / "Air OFF" run the air assist macros (pump or valve).</li>
<li>Where: group "Laser" (picture 3, top).</li>
<li>How: press Air ON or Air OFF.</li>
<li>Watch out: Laser mode only (grey with a dashed border otherwise, the reason is shown on the button). Needs the macros of <code>macros/laser</code>.</li>
</ul>
<h4>Machine mode switch</h4>
<ul>
<li>What: switches the machine between 3D printing (FFF mode), Laser mode and CNC mode (speeds, limits, probe, PWM). The current mode is disabled.</li>
<li>Where: group "Machine mode" (picture 3, bottom).</li>
<li>How: 1. Press the mode you want. 2. Confirm (double tap, "Confirm?"). 3. Wait for "ACTIVE" to move.</li>
<li>Watch out: technician role. Not available while a job is running.</li>
</ul>
<h4>Power supply and Restart everything</h4>
<ul>
<li>What: "PSU Start" / "PSU Stop" switch the motor power supply from the Duet; "Restart everything" resets the Duet (M999) and reboots the system in software without cutting power.</li>
<li>Where: group "Power supply and restart" (below "Machine mode"; "Restart everything" at the end of the group).</li>
<li>How: 1. Press the button. 2. Confirm. 3. After "Restart everything" wait 1-2 minutes for the screen to come back.</li>
<li>Watch out: Technician role for the supply; administrator for "Restart everything" (<code>power.full_reset</code>).</li>
</ul>
<h4>CNC zero and Power usage groups</h4>
<ul>
<li>What: "Capture Zero" saves the current position as a fixed reference and "Set Zero" uses it as the work zero (CNC mode only). The Power usage group reads the energy meter and offers the report buttons (Report, Monthly report, Yearly report).</li>
<li>Where: groups "CNC zero" (picture 3, middle) and "Power usage" in "My buttons"; they appear only when the group exists. In picture 3 the machine is in Laser mode, so the CNC zero buttons are grey.</li>
<li>How: press the button; the reports open the Power page.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/04-bar-global-and-shutdown.png" alt="Bottom of the bar" /></p>
<p>Picture 4: bottom of the bar: the "Edit buttons" button, the start-up strip, the version line, the group "Global · affects everyone" (Alerts, Shutdown) and the red "Shut down now" button.</p>
<h4>Edit buttons (add, edit, delete, reorder)</h4>
<ul>
<li>What: edit mode to change the groups and buttons of "MY BUTTONS". A button is a macro or G-code lines.</li>
<li>Where: "Edit buttons" button below the groups (picture 4, top). In edit mode each group shows grip dots to drag (picture 8 shows the same grip dots in arrange mode).</li>
<li>How: 1. Press "Edit buttons". 2. Drag by the grip dots to reorder, also between groups. 3. In a group press "+ Button" to add, press a button to edit it; delete needs a double tap. 4. Press Done.</li>
<li>Watch out: It saves to the system and applies to all screens. Technician role.</li>
</ul>
<h4>New group</h4>
<ul>
<li>What: creates a group of buttons with a title, an icon and a description shown under the buttons.</li>
<li>Where: in edit mode, "New group".</li>
<li>How: 1. Edit buttons &gt; New group. 2. Fill Title (required: "Title is missing" otherwise), Icon (Light, Air, Crosshair / zero, Gear, Plug, Chart, Star, Grid, Power, Clock) and Description. 3. Save or Cancel.</li>
<li>Watch out: "Delete the group WITH its buttons (double tap)" removes every button of the group.</li>
</ul>
<h4>New button and modes where it is active</h4>
<ul>
<li>What: a button runs a macro of the <code>macros/</code> folder or one or more G-code lines.</li>
<li>Where: "+ Button" inside a group, in edit mode.</li>
<li>How: 1. Write the button text. 2. Choose "Run a macro" (pick from the list) or "Send G-code". 3. Choose a color. 4. Tick the modes where the button is enabled (at least one; outside them it is disabled). 5. Optional: "Shows as ON (ACTIVE) when" an object model path equals a value (for example <code>state.atxPower</code>), "Ask for confirmation (double tap)", "Can be used while a job is running". 6. Save.</li>
<li>Watch out: a button runs the macro exactly as written. Buttons that cannot be used now are grey with a dashed border and the reason below.</li>
</ul>
<h3>Global (affects everyone)</h3>
<h4>Phone alerts mute</h4>
<ul>
<li>What: card "Alerts" shows whether phone notifications are Enabled, Muted until a time, or disabled; opening it offers "Mute 1 h" / "Unmute now".</li>
<li>Where: card "Alerts" (picture 4).</li>
<li>How: 1. Open the card. 2. Press "Mute 1 h" or "Unmute now".</li>
<li>Watch out: mute is for ALL who receive; events keep being logged in Activity; it turns on again by itself after 1 hour. The destination is set on the Activity page.</li>
</ul>
<h4>Shut down when done and timer</h4>
<ul>
<li>What: card "Shutdown" schedules the power off for when the current job ends (or the next one that starts and ends), or after a timer of 1 to 720 minutes.</li>
<li>Where: card "Shutdown", state "Nothing scheduled" (picture 4).</li>
<li>How: 1. Open the card. 2. Choose "Arm shutdown when done", or enter the minutes and press "Schedule". 3. To cancel press "Cancel shutdown when done" or "Cancel scheduled shutdown".</li>
<li>Watch out: It works with no screen open, warns 1 minute before and never cuts a running job. The method ("How it powers off": Meter, Relay, PS_ON or only the system) is set in the same card. Administrator role. If you leave it armed, the machine powers off.</li>
</ul>
<h4>Shut down now</h4>
<ul>
<li>What: shuts the system down and cuts the power of everything (GLOBAL).</li>
<li>Where: red button at the bottom of the bar, always visible (pictures 1 and 4).</li>
<li>How: 1. Press "Shut down now". 2. The button asks for a second press within a few seconds ("Tap again to shut everything down in ..."). 3. Confirm only if you mean it.</li>
<li>Watch out: NOT pressed. Administrator role (<code>power.off</code>). It runs sync, cuts the meter and then shutdown. It cannot be turned on again remotely.</li>
</ul>
<h3>Gear options (configure the bar)</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/05-gear-visible-sections.png" alt="Gear: sections" /></p>
<p>Picture 5: gear open: "Configure the bar (this screen only)", the "Start-up" button and the list of sections to show (This screen, Buttons and each group, Global · machine).</p>
<h4>What shows and the start-up card</h4>
<ul>
<li>What: tick or untick each section (This screen, Buttons and each group, Global · machine with Phone notifications, Shutdown) to show it in the bar and the rail on this screen. "Start-up" opens the card that lists which macro files the buttons need (light, air, power supply).</li>
<li>Where: gear at the top right of the bar &gt; top of the options (picture 5).</li>
<li>How: 1. Press the gear. 2. Untick what you do not use. 3. Press "Close" at the bottom.</li>
<li>Watch out: hidden buttons are not deleted. Per screen.</li>
</ul>
<h4>Optional cards that other plugins offer</h4>
<ul>
<li>What: a plugin can offer the bar an extra card for what it owns. The first one is the camera relay (state, Stop relay, Start relay), offered by WorkshopCamera. These cards are in the GLOBAL group and every one is a switch in the gear list; they are <strong>off</strong> until you turn them on. A plugin that is stopped or not installed leaves no card, and the card only appears for the roles that may use it (the relay: technician).</li>
<li>Where: gear &gt; the list of sections, under GLOBAL (the switch carries the name of the card). When on, the card is in GLOBAL, its icon in the rail and, in the home view, a tile in the Global block.</li>
<li>How: 1. Press the gear. 2. Tick the card. 3. Close the gear. 4. Untick it to hide it again; "Show all" returns every card to its starting state.</li>
<li>Watch out: per screen. The bar only reads the state of the card while the card is on screen (bar open and card on).</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/06-gear-closed-style-and-options.png" alt="Gear: options" /></p>
<p>Picture 6: gear options: "When closed" (Icon rail / Arrow only), "Automatic collapse", "Make room for the bar" and "Safe stop of the live job on the bar".</p>
<h4>Style when closed (Icon rail or Arrow only)</h4>
<ul>
<li>What: "Icon rail" leaves a narrow strip of icons (picture 12); "Arrow only" hides the bar and leaves a small arrow on the edge (picture 11).</li>
<li>Where: gear &gt; "Options" &gt; "When closed" (picture 6, top).</li>
<li>How: choose one of the two buttons.</li>
<li>Watch out: either way it opens with a tap, floating over the page. The rail needs to make room (next function): with "Make room for the bar" off, the rail becomes the arrow.</li>
</ul>
<h4>Automatic collapse (close on mouse out)</h4>
<ul>
<li>What: when on, the bar closes by itself when the mouse leaves it or you tap outside it.</li>
<li>Where: gear &gt; Options &gt; "Automatic collapse" (picture 6).</li>
<li>How: tick or untick.</li>
</ul>
<h4>Make room for the bar</h4>
<ul>
<li>What: on, the DWC page narrows so the bar does not cover content (on a very narrow screen the bar floats). Off, the bar floats over the page and, closed, it becomes the arrow.</li>
<li>Where: gear &gt; Options &gt; "Make room for the bar" (picture 6).</li>
<li>How: tick or untick.</li>
<li>Compare: on (picture 10): the cards of the page narrow and nothing is under the bar. Off (picture 13): the bar covers what is under it, like the "Speed Factor" card.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/13-bar-floating-over-the-page.png" alt="Bar floating over the page" /></p>
<p>Picture 13: "Make room for the bar" off: the open bar (red rectangle) floats over the page and covers part of it.</p>
<h4>Status lights, arrow state, compact and collapsible cards</h4>
<ul>
<li>What: "Status lights at the top of the bar" (the header status), "State (color and effect) on the arrow", "Safe stop of the live job on the bar", "Compact: no explanation texts", "Collapsible cards (tap the title)".</li>
<li>Where: gear &gt; Options (pictures 6 and 7).</li>
<li>How: tick or untick each; it applies at once on this screen.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/07-gear-custom-sections-and-arrange.png" alt="Gear: custom sections" /></p>
<p>Picture 7: bottom of the gear options: "Compact", "Collapsible cards", custom sections, "Arrange cards", "Show all" and "Close".</p>
<h4>Custom sections, Arrange cards and Show all</h4>
<ul>
<li>What: "+ Section" creates an empty named section to fill with cards or button groups; "Arrange cards" lets you drag sections and cards; "Show all" shows again everything hidden.</li>
<li>Where: bottom of the gear options (picture 7).</li>
<li>How: 1. Type a section name and press "+ Section". 2. Press "Arrange cards", drag by the grip dots and press "Done" (picture 8).</li>
<li>Watch out: layout only, per screen.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopControlBar/main/img/08-arrange-cards-mode.png" alt="Arrange mode" /></p>
<p>Picture 8: arrange mode: grip dots at the left of each group title, each group with its description, and the "Done" button next to the gear (top right).</p>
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
<td>Visible sections / order</td>
<td>What the bar shows on this screen</td>
<td>all</td>
<td>Hidden buttons are not lost</td>
</tr>
<tr>
<td>Closes by itself</td>
<td>Bar hides on mouse out</td>
<td>per screen</td>
<td>n/a</td>
</tr>
<tr>
<td>Page pushes</td>
<td>DWC content narrows</td>
<td>on</td>
<td>Bar covers content if off</td>
</tr>
<tr>
<td>Rail or Arrow</td>
<td>Collapsed style</td>
<td>Rail</td>
<td>n/a</td>
</tr>
<tr>
<td>Button groups</td>
<td>Macros / G-code per mode</td>
<td>factory groups</td>
<td>A button runs the macro as written</td>
</tr>
<tr>
<td>Power off after job method</td>
<td>Meter / Relay / timer</td>
<td>profile</td>
<td>Wrong method: nothing happens</td>
</tr>
</tbody>
</table>
<p>Button groups and global options are saved in the system and apply to all screens; layout options are per screen.</p>
<h2>5. Roles</h2>
<p>Looking: any role. Buttons act with the role of the macro/operation: lights and mute: operator; machine mode and power supply: technician; "Shut down now", "Restart everything" and power off scheduling: administrator (<code>power.off</code>, <code>power.full_reset</code>, <code>power.after_job</code>, <code>power.timer</code>). Without users: admin, so anyone with DWC access can press "Shut down now".</p>
<h2>6. API operations used</h2>
<p><code>power.off</code>, <code>power.full_reset</code>, <code>power.after_job</code>, <code>power.method</code>, <code>power.timer</code>, <code>power.timer_cancel</code>, <code>light.set</code>, <code>lights.save</code>, <code>notifications.get</code>, <code>notifications.mute</code>, plus macro / G-code execution through the allowed channel.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>Lighting buttons missing: the macro file <code>macros/light/...</code> has no active line; edit it or tap "Do not use" in the start-up card.</li>
<li>"Shut down now" does nothing: missing sudoers rule or Tuya key rotated; see Power and the service notes.</li>
<li>"Restart everything" and the screen does not return: wait 1-2 minutes; the kiosk reloads by itself.</li>
<li>Button said "no response in 15 s": check its state before pressing again.</li>
<li>After a click in this panel a stray press once powered the machine off: always keep the panel closed or locked when you are not using it.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Medium (buttons that shut the machine down or run your macros)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>its buttons and groups in <code>0:/sys/workshop/config/</code></li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li>the shutdown and restart buttons need the optional sudo rule of the service (<code>/etc/sudoers.d/dsf-power</code>)</li>
</ul>
<p><strong>How to: the shutdown / restart rule</strong></p>
<p>"Shut down now", "Shut down when done" and the full restart run <code>sudo -n shutdown</code> / <code>sudo -n reboot</code> as the <code>dsf</code> user, so they need the sudoers rule. Create it, check it and undo it as described in the section "How to: the shutdown / restart rule (sudoers)" of WorkshopService: <code>sudo visudo -f /etc/sudoers.d/dsf-power</code>, line <code>dsf ALL=(root) NOPASSWD: /usr/sbin/shutdown, /usr/sbin/reboot</code>, check with <code>sudo visudo -c</code>, undo with <code>sudo rm /etc/sudoers.d/dsf-power</code>. Without it the buttons log an error and the system keeps running.</p>
<p><strong>Safety notes:</strong></p>
<ul>
<li>"Shut down now" cuts the power of EVERYTHING through the Tuya breaker if you configured one; it asks for confirmation.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Power off through meter needs the Tuya meter reachable; "Restart everything" does not cut power; the shutdown is final: the Tuya meter cannot turn the machine on again remotely.</p>
`;export{e as default};