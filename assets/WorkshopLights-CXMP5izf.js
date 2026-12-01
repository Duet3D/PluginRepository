var e=`<h1>WorkshopLights (Lights and states)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopLights/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Lights</code> ("Lights and status"). It controls the LED strip (NeoPixel WS2812 / SK6812) and the status light: what the machine is doing shown as colors and effects on three outputs (the LED strip, the on-screen indicator and the board LEDs), the work light with scenes, colors per mode and per state, start-up animations, and the strip layout (zones, counts, pin).</p>
<p>Version documented: 2.13.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running (it paints the status zone: <code>status_light.py</code>; it publishes what it paints so the pages mirror it).</li>
<li>A LED strip on the Duet (<code>M950 E0 C"led" T2 U37</code> in config.g) or on a free SPI pin of the Pi. This machine: 37 LEDs, 20 for status then 17 for lighting (status first, on purpose).</li>
<li>SPI pins and <code>dtoverlay=spi1-1cs</code> in <code>/boot/firmware/config.txt</code> only if you use a strip on the Pi (a change you make yourself; the page never does it).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService.</li>
<li>DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopLights-&lt;ver&gt;.zip</code>; Start if needed. Reload DWC.</li>
<li>Open <em>Plugins &gt; Lights and status</em>. Without a strip, switch it off in <em>Outputs</em> ("This machine has an LED strip"), and the light controls are hidden.</li>
<li>Verify: the page header shows "All fine" and the chip "Outputs: 2 of 3" (how many of the three outputs are on).</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Lights and status" (side menu: Plugins &gt; Lights). Its side bar has seven entries: Summary, Outputs, Lighting, States, Modes and colors, Animations and effects, Advanced (icons only when collapsed with the double arrow). Red rectangles mark the control described.</p>
<h3>Page header (always visible)</h3>
<h4>Header strip: state and output chips</h4>
<ul>
<li>What: the overall state ("All fine"), the version of the plugin, the current top state with its color dot (here "Lighting - automatic status off") and one chip, "Outputs: 2 of 3", that counts how many of the three outputs (LED strip, on-screen indicator, board LEDs) are on.</li>
<li>Where: right side of the page header (red rectangle, picture 1).</li>
<li>How: read only. The dot is the same indicator shown in the Control bar.</li>
</ul>
<h3>Summary</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/01-summary-live-outputs.png" alt="Summary" /></p>
<p>Picture 1: the Summary entry (red rectangle on the menu): "What the machine is doing" and "The three outputs, live". Below them the same entry shows "Active states", the "Work light" switch with the scene buttons, "Strip consumption" and "Last state changes".</p>
<h4>What the machine is doing</h4>
<ul>
<li>What: the most important state right now with its color and effect (what the on-screen indicator shows), the mode (Laser) and the machine state (At rest). The help for the whole entry is the "What it is and how to use it" link at the bottom.</li>
<li>Where: first block of Summary (picture 1).</li>
<li>How: read it; press the link at the bottom of the entry to unfold the explanation.</li>
</ul>
<h4>The three outputs, live</h4>
<ul>
<li>What: a live copy of each output: the LED strip (copy of the strip connected to the board), the on-screen indicator (also at the top of this page and in the side bar of the workshop), and the board LEDs (STATUS, VIN, 12 V, 5 V, 3.3 V; off until you enable them in Outputs).</li>
<li>Where: second block of Summary (picture 1).</li>
<li>How: read only; hover the board LEDs to see each one.</li>
</ul>
<h3>Outputs</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/02-outputs-led-strip.png" alt="Outputs" /></p>
<p>Picture 2: "LED strip": the switch, the three number fields and the live strip view (red rectangles).</p>
<h4>This machine has an LED strip</h4>
<ul>
<li>What: tells the service whether a strip exists. Off: no light command is sent to the board and the lighting controls are hidden; the state is still shown on the screens.</li>
<li>Where: Outputs &gt; card "LED strip", first switch (red rectangle, picture 2).</li>
<li>How: press the switch.</li>
<li>Watch out: turning it off hides the Lighting entry.</li>
</ul>
<h4>Lighting LEDs, Status LEDs and Board output (E)</h4>
<ul>
<li>What: how many LEDs give work light (counted from LED 0 of the lighting zone; 0 = no light on the strip), how many show the mode and what the machine does (here 20), and the board output number (here 0). The line <code>M950 E0 C"led" T2 U37</code> shows what the board configuration must contain.</li>
<li>Where: three fields under the switch (red rectangle, picture 2).</li>
<li>How: 1. Type the numbers that match your <code>config.g</code>. 2. They save with the page.</li>
<li>Watch out: a wrong number paints the wrong LEDs. Technician role.</li>
</ul>
<h4>Output of this strip</h4>
<ul>
<li>What: shows where the strip is connected: the Duet board (M950) or a pin of the Pi; the link "Change in Advanced" goes to Advanced.</li>
<li>Where: under the fields (red rectangle, picture 2).</li>
<li>How: press the link to open Advanced.</li>
</ul>
<h4>Strip view and tests</h4>
<ul>
<li>What: a live copy of the strip with its two zones (Status: LEDs 0-19 and Lighting: LEDs 20-36), the total and whether it is "same as config.g"; below it, under "Check on the strip", two tests ("How many LEDs does it have?" with "Light up", and "Which zone is which?" with "Identify zones") that light the strip to check it; and, further down, the switch "Show the board LEDs".</li>
<li>Where: lower part of Outputs (picture 2 shows the strip view; scroll the page for the tests).</li>
<li>How: 1. Scroll down. 2. Press a test and look at the strip.</li>
<li>Watch out: the tests change the real lights.</li>
</ul>
<h3>Lighting</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/03-work-light-and-scenes.png" alt="Lighting" /></p>
<p>Picture 3: "Work light" and "Scenes" (red rectangles). This entry exists only if the machine has an LED strip.</p>
<h4>Work light switch</h4>
<ul>
<li>What: turns the work light of the strip on or off now.</li>
<li>Where: Lighting &gt; "Work light" (red rectangle, picture 3).</li>
<li>How: press the switch.</li>
<li>Watch out: it changes the real light for everyone. Operator role.</li>
</ul>
<h4>Work light color and brightness</h4>
<ul>
<li>What: the color and brightness of the work light (here R0 V0 A255 B255, 100 %). The strip has a separate white LED, which gives a cleaner white than mixing red, green and blue.</li>
<li>Where: card under the switch (picture 3).</li>
<li>How: press the color card and choose the color and the brightness.</li>
</ul>
<h4>Scenes</h4>
<ul>
<li>What: a scene is a named color and brightness (Work, Photo, Inspection, Dim...). The "Use" button applies it and the light stays like that, on. Up to 8 scenes; "+ Scene" adds one, the cross deletes one, each has a name field and a color card.</li>
<li>Where: block "Scenes" under the work light (red rectangle, picture 3).</li>
<li>How: 1. Press "+ Scene" to add one and type a name. 2. Choose its color and brightness in its color card. 3. Press "Use" to apply it.</li>
<li>Watch out: deleting a scene is immediate; applying one changes the real light.</li>
</ul>
<h3>States</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/04-states-layout-and-effects.png" alt="States" /></p>
<p>Picture 4: States, top part: the switch, the three layouts, the demo button and the effects menu (red rectangles).</p>
<h4>Automatic status lights</h4>
<ul>
<li>What: when on, the strip shows the state of the machine in its status zone. When off, the lighting also uses the status LEDs (as in the picture).</li>
<li>Where: States &gt; top switch "Automatic status lights" (red rectangle, picture 4).</li>
<li>How: press the switch.</li>
<li>Watch out: the Control bar button "Status ON / OFF" does the same.</li>
</ul>
<h4>When several states are active at once</h4>
<ul>
<li>What: three layouts: "The most important" (the whole zone shows only the highest-priority state), "Taking turns" (the active states take turns) and "Split the zone" (the zone is shared; the most important states get more LEDs). Each option shows the real state as it would look. Emergency stop, crash, risk and jog without limits always take the whole zone.</li>
<li>Where: card "When several are active at once" (red rectangle, picture 4).</li>
<li>How: tap an option; it is applied and saved.</li>
</ul>
<h4>See the example on the strip</h4>
<ul>
<li>What: a 6 s demo with two enabled states and what you have on screen; it is not saved.</li>
<li>Where: button "See the example on the strip (6 s)" under the layouts (red rectangle, picture 4).</li>
<li>How: press it and look at the strip.</li>
</ul>
<h4>Light effects during a job</h4>
<ul>
<li>What: the menu chooses whether blink or pulse effects run during a job. The default "No effects during a job (recommended)" keeps the strip in fixed colors and repaints at most twice a second, because every blink is a command to the Duet. Emergency stop, crash, risk, jog without limits, cancelling and paused keep their effect.</li>
<li>Where: menu "Light effects during a job" (red rectangle, picture 4, bottom).</li>
<li>How: open the menu and choose.</li>
<li>Watch out: effects during a job add commands to the Duet.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/05-machine-states-table.png" alt="Machine states" /></p>
<p>Picture 5: "Machine states": one card per state with Test, a switch, color, effect and outputs.</p>
<h4>Machine states table</h4>
<ul>
<li>What: one card per state (Emergency stop, Crash or axis beyond its limits, Jog without limits, Active risk and more below). Each has a switch to show it, "Test", a color, an effect (Steady, Slow blink, Medium blink, Double flash, pulse...) and the outputs where it shows (Strip, Screen, Board). The arrows change the priority; the fixed ones (pin icon) do not move.</li>
<li>Where: States, scroll down to "Machine states" (red rectangles on Test and the switch, picture 5).</li>
<li>How: 1. Turn a state on or off with its switch. 2. Choose color, effect and outputs. 3. Press "Test" to see it for about 6 s on the ticked outputs.</li>
<li>Watch out: "Test" lights the real strip for a few seconds. The emergency stop is always shown and always wins.</li>
</ul>
<h3>Modes and colors</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/06-modes-and-colors.png" alt="Modes and colors" /></p>
<p>Picture 6: ready-made styles, color of each mode and idle brightness (red rectangles).</p>
<h4>Ready-made styles</h4>
<ul>
<li>What: Classic, Soft, High contrast, Night, Warm, Neon and Color-blind safe change the colors of the modes and of the main states and the idle brightness; "Factory colors" restores the originals; "A different pattern per state" hands out different effects (slow blink, double flash, pulse...) among the active states to tell them apart without color. The color of each single state is chosen on its card in States.</li>
<li>Where: block "Ready-made styles" (red rectangle, picture 6).</li>
<li>How: 1. Press a style. 2. Adjust colors one by one if you want.</li>
<li>Watch out: it changes the colors saved for every mode and state.</li>
</ul>
<h4>Color of each mode</h4>
<ul>
<li>What: the color of Laser, CNC and 3D printing, seen when idle and as a progress bar during a job.</li>
<li>Where: block "Color of each mode" (red rectangle, picture 6).</li>
<li>How: press a mode card and pick the color.</li>
</ul>
<h4>Idle brightness</h4>
<ul>
<li>What: how strong the mode color looks when there is no job (strip only).</li>
<li>Where: slider under the mode cards (red rectangle, picture 6).</li>
<li>How: drag the slider.</li>
</ul>
<h3>Animations and effects</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/07-animations-and-effects.png" alt="Animations" /></p>
<p>Picture 7: "Animation at power-on" and "When a job ends" (red rectangles).</p>
<h4>Animation at power-on</h4>
<ul>
<li>What: when the board starts, an animation fills the strip once and then each zone takes its color. Choose the type ("Bar that fills the strip"), the color and the speed (Smooth to Fast).</li>
<li>Where: first block (picture 7); the switch "Show animation" and the button "Show now".</li>
<li>How: 1. Turn "Show animation" on or off. 2. Pick type, color and speed. 3. Press "Show now" to play it without saving.</li>
</ul>
<h4>Blink when a job finishes</h4>
<ul>
<li>What: the status zone blinks for a few seconds when a file job or a live job ends, so you notice even if you are not looking at the screen. Choose the warning color and how many times (here 3).</li>
<li>Where: block "When a job ends" (picture 7); button "Test the warning on the strip".</li>
<li>How: 1. Turn "Blink when a job finishes" on. 2. Choose color and times. 3. Press the test button if you want to see it.</li>
<li>Watch out: a live job is detected when it is closed. The tests light the real strip.</li>
</ul>
<h4>While in use</h4>
<ul>
<li>What: blink while paused; the other effects are set per state in the States entry.</li>
<li>Where: block "While in use", under "When a job ends" (scroll down).</li>
</ul>
<h3>Advanced</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/08-advanced-zones-and-status-zone.png" alt="Advanced" /></p>
<p>Picture 8: "Zone order and additional strips" (red rectangles: "Status zone" menu, the two zones, "+ Zone").</p>
<h4>Status zone selector</h4>
<ul>
<li>What: chooses on which zone of which strip the state is painted (here "Main strip (E0): Status zone").</li>
<li>Where: top of "Zone order and additional strips" (picture 8).</li>
<li>How: open the menu and choose.</li>
</ul>
<h4>Zone order, number of LEDs and extra strips</h4>
<ul>
<li>What: the zones in the order of the strip from the Duet connector (Status: 20 LEDs 0-19, Lighting: 17 LEDs 20-36); arrows move a zone; each zone has its number of LEDs; "+ Zone" adds a zone and the "+" tab next to "Main - E0" adds another strip. Every extra zone has its own color and switch.</li>
<li>Where: block "Zone order and additional strips" (picture 8).</li>
<li>How: 1. Move each zone with the arrows until it matches how your strip is connected. 2. Set the number of LEDs. 3. Press "+ Zone" if you need another.</li>
<li>Watch out: if you do not want work light on the strip set 0 lighting LEDs in Outputs. A wrong order paints the wrong LEDs.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/09-advanced-strip-on-the-pi.png" alt="Strip on the Pi" /></p>
<p>Picture 9: "Strip on the Pi": why the Pi cannot drive a strip yet, how to enable it and the list of pins.</p>
<h4>Strip on the Pi</h4>
<ul>
<li>What: says whether the Pi can drive a strip: it needs the data pin (MOSI) of an SPI bus that is on and free. Here it cannot ("The Pi can drive a strip: not right now"), and under "How to enable it" the page gives three steps: open a terminal on the Pi, paste the command that adds a line such as <code>dtoverlay=spi1-1cs</code> to <code>/boot/firmware/config.txt</code> (it backs the file up first and restarts the Pi; "Copy command" copies it), and press "Check again" when the Pi has started. "See the pins" lists every GPIO pin in groups ("Free, but no SPI" and "Used by the system"), and the switch "Use a pin of the Pi (instead of the Duet board)" stays off until a valid pin exists.</li>
<li>Where: Advanced, below the zones (picture 9).</li>
<li>How: read it. The page does not change the system: that is a change you make, and it restarts the Pi, so do not do it with a job running.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopLights/main/img/10-advanced-board-signals-panel.png" alt="Board signals" /></p>
<p>Picture 10: "Board signals panel (screens only)" (red rectangles: the switch and the type ticks).</p>
<h4>Board signals panel</h4>
<ul>
<li>What: a live panel for the screens (not for the strip) with the board LEDs, end stops, probes and BLTouch, fans, heaters, laser and spindle and M42 outputs. "Show the signals panel" turns it on; the ticks choose what it shows; the "Live" chip counts the active signals ("7 of 16 active"); "Only what is active" filters; two buttons switch list and grid view. Each signal says Active or Inactive in words, not only by color.</li>
<li>Where: Advanced &gt; block "Board signals panel (screens only)" (picture 10).</li>
<li>How: turn the switch on and tick the groups you want.</li>
<li>Watch out: it only reads.</li>
</ul>
<h4>If something fails</h4>
<ul>
<li>What: the service tells the board every 2 s that it is painting; after 10 s of silence the board takes back the status LEDs with the mode colors saved here.</li>
<li>Where: note in Advanced (scroll down).</li>
<li>How: read only.</li>
</ul>
<h4>Light profile: Export and Import</h4>
<ul>
<li>What: exports the light settings to a file; importing loads a file into the page WITHOUT saving (tick to include the strip counts).</li>
<li>Where: bottom of Advanced (scroll down); not in the pictures.</li>
<li>How: 1. Press Export to save a file. 2. Press Import and choose a file. 3. Review the page, then save.</li>
<li>Watch out: Export downloads a file.</li>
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
<td>Has LED strip</td>
<td>Strip present</td>
<td>on</td>
<td>On without strip: useless commands; off with strip: no light control</td>
</tr>
<tr>
<td>Lighting LEDs / Status LEDs</td>
<td>How many LEDs per zone</td>
<td>17 / 20</td>
<td>Not equal to config.g: wrong zones painted</td>
</tr>
<tr>
<td>Board output (E)</td>
<td><code>M950 E&lt;n&gt;</code> strip number</td>
<td>0</td>
<td>Wrong: nothing lights</td>
</tr>
<tr>
<td>Automatic status lights</td>
<td>Status painted by the Pi</td>
<td>on</td>
<td>Off: strip does not follow the state</td>
</tr>
<tr>
<td>Layout when several states</td>
<td>Priority / turns / split</td>
<td>split</td>
<td>Many states do not fit</td>
</tr>
<tr>
<td>Effects during a job</td>
<td>Blink and pulse while working</td>
<td>none</td>
<td>Effects make many commands to the Duet</td>
</tr>
<tr>
<td>Mode colors, brightness at rest</td>
<td>Colors per mode</td>
<td>Laser purple, CNC blue, 3D green</td>
<td>Cosmetic</td>
</tr>
<tr>
<td>Start-up animation / job-end blink</td>
<td>Cosmetic effects</td>
<td>on</td>
<td>Cosmetic</td>
</tr>
</tbody>
</table>
<p>Stored in the service settings (<code>0:/sys/workshop/config</code>). Status strip painting uses <code>M150</code>: the last call of any sequence must go without <code>F</code> (done by the plugin).</p>
<h2>5. Roles</h2>
<p>Looking: any role. Switching light, scenes, saving colors and effects: operator or technician depending on the operation (<code>light.set</code>, <code>statuslight.set</code>, <code>lights.scene</code> are classified in <code>OP_ROLES</code>). Strip layout, import and M950 apply: technician or admin. Without users everybody is admin.</p>
<h2>6. API operations used</h2>
<p><code>light.set</code>, <code>statuslight.set</code>, <code>lights.scene</code>, <code>lights.apply_m950</code>, <code>lights.get/save</code>, <code>view.heartbeat</code>, <code>settings.get/set</code>.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>The strip shows frozen colors: the service stopped. The board retakes the status LEDs after 10 s without notice; restart WorkshopService.</li>
<li>Nothing lights: check <code>M950 E0</code> in config.g and "Board output (E)".</li>
<li>Wrong zone order: move the zones with the arrows in Advanced (status first, then lighting is this machine's real layout).</li>
<li>A strip on the Pi does not work: needs a free SPI bus (<code>dtoverlay=spi1-1cs</code>); the page only tells you.</li>
<li>LEDs paint oddly after a hand <code>M150</code>: the service caches the last painted key (<code>statusLedKey</code>); changing it by hand needs invalidation (it is done by the plugin's own actions).</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Low-medium (it can edit the LED count in <code>config.g</code>)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>scenes and colors in <code>0:/sys/workshop/config/</code></li>
<li>the LED count line <code>M950 ... U&lt;n&gt;</code> of <code>config.g</code>, only after a preview, a <code>.bak</code> copy and a second tap</li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li>a strip driven by the Pi needs an SPI bus: you add the line <code>dtoverlay=spi1-1cs</code> to <code>/boot/firmware/config.txt</code> yourself; the plugin never edits that file</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Strips of NeoPixel type only; strip on the Pi needs a free SPI MOSI pin; effects during a job are limited to avoid flooding the Duet with commands; the page cannot change <code>/boot/firmware/config.txt</code>.</p>
`;export{e as default};