var e=`<h1>WorkshopWorkbench (Work table)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopWorkbench/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Workbench</code> ("Workbench"). Place the job on the bed, set origin and height, follow the cut on a live map and prepare, design and run work: work zones (G54...), materials, cut area, a cut editor with layers, CNC toolpaths with passes by depth, cutting a large design in parts, simulation, the running job and interrupted jobs that can be resumed step by step.</p>
<p>Version documented: 2.26.x on DWC 3.6.3 (hand-written JS plugin in <code>src/</code>).</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running (API, zones, live job state). 2. Machine modes defined (Laser and CNC are served here; FFF has its own page, Printing; the modes follow the Machine plugin). 3. Optional: Camera and Vision for the camera layer and "find center".</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopWorkbench-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. Open <em>Plugins &gt; Workbench</em> (also reachable from the side bar). 4. Verify: the bed map draws the cut area (dashed red rectangle), the status bar shows mode, zone (G55 here) and head position.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Workbench" (side menu: Plugins &gt; Workbench). It has a top status bar, a left side bar of tools in two groups ("Work zone": Prepare, Zones, Materials, Work area, Find centre; "Design and cut": Cut editor, CNC toolpaths (CNC mode only), Cut in parts, Simulate job, Job in progress, Interrupted), the bed map in the centre with its toolbar, and at the right the "Inspector" of the chosen tool with a folded "How to use" help. The side bar shows names, or icons only when collapsed with the double arrow. Red rectangles mark the control described.</p>
<h3>Top status bar</h3>
<h4>Mode, state, zone, head position and lock</h4>
<ul>
<li>What: the current mode chip (Laser), the machine state ("Free"), the active zone, the head position X Y Z and, when it applies, a lock chip ("Locked: machine off") that disables the tools that move the machine.</li>
<li>Where: right side of the page header (picture 2, top).</li>
<li>How: read only.</li>
</ul>
<h4>Pause, Resume and Cancel of the job</h4>
<ul>
<li>What: buttons next to the state while a file job runs. Printing: Pause. Paused: Resume and Cancel (double tap: the first tap asks, the second cancels). While it is pausing or resuming, and for a live job (a program through the bridge, which has its controls in the Jog bar), no button is offered.</li>
<li>Where: right side of the page header, next to the machine state.</li>
<li>How: to cancel a job that is printing, pause it first and then cancel it. RRF refuses to cancel a job that is printing, so Cancel is never offered before the pause (the Job control card of 3D Printing follows the same rule).</li>
</ul>
<h4>Commands button</h4>
<ul>
<li>What: a button labelled "Commands" in the header.</li>
<li>Where: top right of the page header (red rectangle, picture 2).</li>
<li>How: press it to open the commands of the page.</li>
<li>Watch out: ; its content is not described here.</li>
</ul>
<h3>Bed map</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/01-bed-map-and-toolbar.png" alt="Bed map" /></p>
<p>Picture 1: the bed map with the Interrupted inspector (right) and the toolbar under the map (red rectangle on the toolbar).</p>
<h4>Bed map and cutting area</h4>
<ul>
<li>What: the bed with its limits (here X -12..620, Y 0..523) and the dashed red "Area Laser (active)" with its corner coordinates. It shows the chosen zone, its Z point (magenta diamond "Measure focus"), the head and the job or design being prepared. A mini-map sits in a corner.</li>
<li>Where: centre of the page (picture 1).</li>
<li>How: drag to move the view, use the wheel or the zoom buttons to zoom.</li>
</ul>
<h4>Map toolbar</h4>
<ul>
<li>What: under the map: eye (show or hide layers), pin (points), ruler (measure), magnet (snap), camera, move, fullscreen of the map; zoom - and +, image; layers, settings and page fullscreen at the right. The footer shows the laser position and the zoom ("Laser X25.46 Y321.33 | Zoom x1").</li>
<li>Where: bar under the map (red rectangle, picture 1).</li>
<li>How: press a button to turn that tool on or off; hover it for its name.</li>
<li>Watch out: the camera and move tools can send the machine somewhere; they ask before moving.</li>
</ul>
<h4>Clamps (screws, stops)</h4>
<ul>
<li>What: markers for the things that must not be touched: a clamp, a screw or a stop on the bed. Each one is a red rectangle on the map. With clamps on, the page warns when a work zone, the Cut editor design or a running job passes over one, and when the Z point would measure a clamp instead of the material. Clamps are off by default (they hide nothing and warn about nothing until you turn them on).</li>
<li>Where: map toolbar &gt; Layers &gt; "Clamps (CNC)" &gt; "Use clamps: NO / YES". Once on, the layer "Clamps" gets its own eye button. They are stored per machine in <code>0:/sys/workshop/config/clamps.json</code>.</li>
<li>How: 1) Layers &gt; "Use clamps: YES". 2) Tap a point on the map and choose "Mark clamp here": a red 30 x 20 mm rectangle appears centred there. 3) Tap the rectangle to set its name, position, size and height (how far it stands above the material), or to delete it. 4) A path that goes over a clamp turns it brighter red and the job list shows "Shape(s) go over a clamp".</li>
<li>Watch out: turning "Use clamps" on draws nothing by itself: the screen shows "No clamps marked yet" until you mark one. Turning it off hides them and silences every warning but does not delete them. The CNC toolpaths always check every clamp of <code>clamps.json</code>, on or off (a cutter hits a clamp the map hides); with no clamps marked they say the clamps were not checked.</li>
</ul>
<h3>Work zone</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/02-prepare-steps.png" alt="Prepare" /></p>
<p>Picture 2: "Prepare a job": the six step chips (red rectangle).</p>
<h4>Prepare a job (six steps)</h4>
<ul>
<li>What: follows the steps in order, each one marks itself done: 1 Machine ready (all axes homed and the machine free, with what is missing and a "Home" button), 2 Zone, 3 Material, 4 Measure and focus (with the probe, or with a sheet of paper when the machine has none), 5 Check with the pointer, 6 Ready to cut. The steps that move the machine ask for a second tap. The map shows the chosen zone, its Z point and the head.</li>
<li>Where: Prepare (picture 2).</li>
<li>How: 1. Do step 1 first. 2. Continue down the list. 3. Press the button of each step.</li>
<li>Watch out: "Home", "Measure" and "Check with the pointer" MOVE the machine.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/03-zones-active-zone.png" alt="Zones" /></p>
<p>Picture 3: Zones: tabs "Active zone", "All zones", "Positions" and the menu "Change to..." (red rectangles).</p>
<h4>Active zone and Change to...</h4>
<ul>
<li>What: shows the active zone (the zone name is blurred), its origin and homing state, and the menu "Change to..." to pick another zone. Zones are files <code>p&lt;N&gt;.g</code> in <code>sys/workshop/zones</code>.</li>
<li>Where: Zones &gt; "Active zone" (picture 3).</li>
<li>How: open "Change to..." and choose the zone.</li>
<li>Watch out: changing the zone changes the origin of the next job.</li>
</ul>
<h4>Height and focus</h4>
<ul>
<li>What: the material of the zone and the focus height (mm above the surface); for a laser the probe the machine declares measures the surface of the material at the Z point and the laser ends up at the focus height above it (a machine without a probe uses a sheet of paper, see "Probe, Z zero and the focus geometry"). A zone without a zone file needs one created with Edit / New zone to pick its measuring point. The thickness rule compares the material thickness with what the probe measures.</li>
<li>Where: card "Height and focus" under the zone (picture 3).</li>
<li>How: choose the material and type the focus height.</li>
<li>Watch out: wrong focus height spoils the cut. Technician role.</li>
</ul>
<h4>Origin and zero</h4>
<ul>
<li>What: X0 Y0 is where the pointer falls; the button "Go to X0 Y0 (pointer)" moves the machine there.</li>
<li>Where: card "Origin and zero" (scroll the inspector down).</li>
<li>How: press the button.</li>
<li>Watch out: it moves the machine; not pressed.</li>
</ul>
<h4>All zones and Positions</h4>
<ul>
<li>What: the list of all zones (to choose, edit or create) and the saved positions.</li>
<li>Where: tabs "All zones" and "Positions" (red rectangle, picture 3).</li>
<li>How: press a tab.</li>
</ul>
<h4>Probe, Z zero and the focus geometry</h4>
<ul>
<li>
<p>What: the Workbench does not assume a BLTouch. The machine declares its probe (<code>M558 P</code> in <code>config.g</code>, read from the object model as <code>sensors.probes[0].type</code>) and every step of the page and every macro asks that:</p>
<table>
<thead>
<tr>
<th>Probe (type)</th>
<th>Servo pin</th>
<th>How the surface is measured</th>
</tr>
</thead>
<tbody>
<tr>
<td>BLTouch (9)</td>
<td>yes: before moving, the alarm is cleared and the pin is stowed</td>
<td><code>G30</code></td>
</tr>
<tr>
<td>switch (5), piezo or unfiltered switch (8), analog (1, 2, 3), Z motor stall (10), scanning probe (11)</td>
<td>no: it gets no <code>M280</code>, <code>M401</code> or <code>M402</code></td>
<td><code>G30</code></td>
</tr>
<tr>
<td>none, or manual (0)</td>
<td>no</td>
<td>the paper</td>
</tr>
</tbody>
</table>
<p>The probe is named in the texts (for example "the probe (switch)"); the pin badge and the "Stow pin" button only appear with a BLTouch. Without a probe that can touch the surface, "Measure and focus", "Focus here" and "Probe Z here" give way to the paper: "Go to the Z point" takes the tool there, you lower it with the Jog until it just drags a sheet of paper, and "Z0 with paper" (double tap) makes that surface Z0 and rises to the focus height. "Focus here (paper)" does the same where the head is.</p>
</li>
<li>
<p>Where: the cards "Height and focus", "Advanced" and step 4 of Prepare. In the macros: <code>zmeasure.g</code> measures the surface under the probe by its type and is what <code>laserfocus.g</code>, <code>focushere.g</code> and <code>zprobepoint.g</code> call instead of a bare <code>G30</code>; with no probe it stops before touching anything. The macros that move the servo (<code>laserfocus.g</code>, <code>focushere.g</code>, <code>zprobepoint.g</code>, <code>zcal-goto.g</code>, <code>zcal-probe.g</code>, <code>zcal-szp.g</code>, <code>focusref.g</code>, <code>zmeasure.g</code>) send the servo commands only when the probe is type 9.</p>
</li>
<li>
<p>How: nothing to set; plug in the probe and declare it with <code>M558</code>. The Z calibration profile is <code>0:/sys/workshop/config/zcal.json</code> (written by Machine &gt; Height, read here, one entry per mode): <code>{"version": 1, "paper": 0.1, "modes": {"Laser": {"general": {"method": "bltouch", "setting": 0}, "k0": {"p": 500, "x": 0, "y": 0, "z": 2.467, "date": "2026-10-22"}}}}</code>. <code>paper</code> is the thickness of the sheet in mm; <code>method</code> is how the height is measured ("bltouch" means the probe the machine declares, whatever its type; "paper"; "szp" for the scanning probe of a printer); <code>k0</code> holds the offsets of the probe (<code>x</code>, <code>y</code>) and its trigger height (<code>z</code>, the <code>G31</code> of the mode); <code>setting</code> is the fine adjustment in mm. The focus geometry is <code>0:/sys/workshop/config/focus.json</code> (<code>geometry.focusBelowBoxEdge</code> and <code>geometry.boxEdgeAboveReference</code>, in mm, measured with <code>focusref.g</code>) and its twin <code>0:/sys/workshop/config/focus.g</code> with the same two numbers, which is what <code>focusrule.g</code> loads (RRF cannot read JSON). Both files come from the examples of the plugin (copied once, never over an existing file). The service keeps <code>focus.g</code> equal to the settings store <code>focus</code> (<code>focus.json</code>): it rewrites it whenever the store is saved through the API and creates it at start when it is missing, but never replaces a <code>focus.g</code> that exists behind your back; if you edit one file by hand, keep them equal, the card warns when they differ or <code>focus.g</code> is missing. The focus height of a macro (<code>laserfocus.g</code>, <code>focusrule.g</code>, <code>focushere.g</code>) must be between 0.3 and 60 mm: outside it the macro stops with a message before anything moves.</p>
</li>
<li>
<p>Watch out: the numbers of the examples are those of the reference laser (tab 8.0, edge 0.533); another laser needs its own. Not available yet: the touch plate method (<code>G38.2</code> against a conductive plate on the material) is not shipped, because a wrong plate thickness or a plate that does not conduct drives the tool into the material and it has no safe stop without a machine to test it on. Without a probe the material macros that call <code>laserfocus.g</code> stop at the measuring line: set Z0 with the paper in Prepare first.</p>
</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/04-materials.png" alt="Materials" /></p>
<p>Picture 4: Materials: "New (Laser)", "New (CNC)" and "Import from the macros" (red rectangles).</p>
<h4>Materials table</h4>
<ul>
<li>What: the material list: material, mode, thickness, focus (inside / safe height; for example MDF 3 mm: at the surface H 7.5; MDF 6 mm: 2.5 mm inside) and the cut and engrave powers, with the zones that use it and an "Edit" button per row. Each zone can have its material; the thickness is compared with what the probe measures and the machine asks before going on if they differ. The powers can be used in the layers of the Cut editor. Focus rule used: H = tab - edge - lever(thickness), where tab and edge are the geometry of the laser in <code>focus.json</code> (8.0 and 0.533 on the reference laser).</li>
<li>Where: Materials (picture 4).</li>
<li>How: press "Edit" on a row.</li>
</ul>
<h4>New material and Import from the macros</h4>
<ul>
<li>What: "New (Laser)" and "New (CNC)" create a material for that mode; "Import from the macros" reads the materials from the existing macros.</li>
<li>Where: top of Materials (red rectangles, picture 4).</li>
<li>How: 1. Press the button. 2. Fill the fields. 3. Save, or cancel.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/05-work-area.png" alt="Work area" /></p>
<p>Picture 5: "Cutting area" per mode.</p>
<h4>Cutting area per mode</h4>
<ul>
<li>What: the part of the bed you can work on in each mode (bed coordinates where the pointer lands), used by the zones (validation), Frame, the mesh and the zone warnings. Laser: active, 590 x 510 mm, X 20..610 Y 0..510. CNC: not measured.</li>
<li>Where: Work area (picture 5).</li>
<li>How: read it. The area is measured and changed in the Machine plugin; this page only shows it.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/06-find-centre.png" alt="Find centre" /></p>
<p>Picture 6: Find centre: the three measurement types (red rectangle).</p>
<h4>Find centre (hole, rectangle, two points)</h4>
<ul>
<li>What: measures an existing hole or part to know its centre and size, so you can go there or centre a cut on it. Choose "Hole or round part" (centre and diameter, 3 points), "Rectangular part" (centre, size and rotation) or "Between two points". The camera or the pointer find the points.</li>
<li>Where: Find centre (picture 6).</li>
<li>How: 1. Choose the type. 2. Follow the numbered points on the map.</li>
<li>Watch out: it needs the camera or the pointer and may move the head.</li>
</ul>
<h3>Design and cut</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/07-laser-editor.png" alt="Cut editor" /></p>
<p>Picture 7: the Cut editor: tool palette on the map (red rectangle), "Show cut order" and "+ Layer".</p>
<h4>Drawing tools</h4>
<ul>
<li>What: draw or import a design: select, line, polyline, rectangle, node edit and import file; Undo, Redo and Paste buttons; the list "Drawing" with the number of shapes and the SELECTION buttons "Multiple" and "All".</li>
<li>Where: the palette at the left of the map and the card "Cut editor" in the inspector (picture 7).</li>
<li>How: 1. Choose a tool. 2. Draw on the map. 3. Use Undo / Redo.</li>
<li>Watch out: the origin cannot be saved outside the cut area. The picture shows a sample drawing (a circle and a square).</li>
</ul>
<h4>Layers and cut order</h4>
<ul>
<li>What: "Layers" are cut from top to bottom; each has colour, power %, speed (mm/min) and passes; "+ Layer" adds one; "Show cut order" draws the order on the map. New shapes go to the active layer (blue border).</li>
<li>Where: card "Layers" (red rectangles, picture 7).</li>
<li>How: press "+ Layer", set power, speed and passes; press "Show cut order" to check.</li>
</ul>
<h4>Cut the design</h4>
<ul>
<li>What: below the layers, the buttons to send the design to the machine.</li>
<li>Where: bottom of the inspector (scroll down; not in the picture).</li>
<li>How: 1. Finish the Prepare steps. 2. Review the layers. 3. Press the cut button and confirm.</li>
<li>Watch out: starting a cut FIRES THE LASER and moves the machine: Wear the protective glasses and keep the lid closed.</li>
</ul>
<h4>Laser cut guard: cutguard.g</h4>
<ul>
<li>What: every file the page generates for a laser cut (the Cut editor, and the marks and the parts of Cut in parts) starts with <code>M98 P"0:/sys/workshop/macros/guard/cutguard.g" S&lt;power&gt;</code>: if the machine is not in Laser mode (the selected mode or the firmware mode set by M452), X or Y is not homed or the power is outside 1 to 100 %, the macro aborts and the whole job is cancelled before the laser turns on. The guard also asks WHO started the job: the file can be launched from DWC (Files, Jobs, <code>M32</code> by hand) without the checks the CUT button makes (zone, material, focus, work area, clamps, the laser safety list), so right before it sends the file the page arms ONE launch with <code>jobarm.g</code> (kind <code>Laser</code>, a permission valid for 30 s) and <code>cutguard.g</code> asks for it first and uses it up.</li>
<li>Where: CUT of the Cut editor and the steps of Cut in parts; <code>sys/workshop/macros/guard/cutguard.g</code> and <code>jobarm.g</code> on the machine (installed with the plugin).</li>
<li>How: tick the safety list and press CUT as always; there is nothing else to do. If the job cancels itself at once, read the message of the macro (it names what is not right) and fix it.</li>
<li>Watch out: launching the file from anywhere else (DWC Files or Jobs, "Start this job" of Simulate job, <code>M32</code> by hand, a second start of the same file) cancels the job at its first line, before the laser, and DWC shows the error "Cut: this file was not started from the Workbench page. Press CUT in Workbench &gt; Simple cuts (it checks the zone, the focus, the area and the safety list). The laser was not turned on." (in Spanish when DWC is in Spanish); if more than 30 s pass between CUT and the job beginning, the error is "Cut: the CUT of the Workbench page expired (30 s) before the file began. Press CUT again." In both cases press CUT again on the card. If the card says "The start could not be armed", <code>jobarm.g</code> is missing on the machine: reinstall the Workbench plugin so it is in <code>0:/sys/workshop/macros/</code>. The permission stops a launch by mistake; it is not a lock against someone who runs <code>jobarm.g</code> by hand. A file that the page did not make (LightBurn, CAM) carries no guard and starts from DWC as always.</li>
</ul>
<h4>CNC toolpaths (CNC mode)</h4>
<ul>
<li>What: draws simple shapes (line, rectangle, circle, pocket) and writes a G-code file that cuts them in passes by depth. The tool is offered only in CNC mode and needs the technician role. All values are in mm; Z0 is the top of the material and X Y are bed coordinates. The card has: Design (name, new, save, delete; the designs are kept in <code>0:/sys/workshop/data/cnc-designs.json</code>, the one being edited also as a draft in the browser), Tool and material (material, cutter diameter, feed, plunge, spindle rpm, step down, safe Z, approach Z, stepover, file units, direction, "Spindle by hand"; what you type in the tool fields wins over the CNC material), Shapes (add one, "Place on the map", its depth and where the cutter goes: on the line, inside or outside), "Preview by depth" (level by level on the map, with the number of passes, mm of cutting and an estimated time) and File.</li>
<li>Where: Design and cut &gt; CNC toolpaths (side bar, CNC mode only).</li>
<li>How: 1. Choose the material and fill the cutter diameter. 2. Add the shapes and place them on the map. 3. Fix every red line the card shows. 4. Press "Create file": it writes <code>0:/gcodes/cnc-&lt;design&gt;.gcode</code> and moves nothing. 5. Tick the CNC safety list and press "Start" (two taps).</li>
<li>What it checks before it lets you create the file: every depth is above 0, within the material and within the Z travel; the step down, feed, safe Z, cutter diameter and spindle speed are set; the cutter fits inside every shape and stays inside the work area; the cutter does not pass over a clamp of <code>clamps.json</code> and the safe Z clears its height; at the current Z0 the depth and the safe Z fit in the Z travel. Warnings (they do not block): a step down over twice the cutter diameter, a cut that goes through the material, no work area measured, no clamps in <code>clamps.json</code>.</li>
<li>Watch out: "Start" stays grey, with the reason written under it, until the machine is free and in CNC mode, the card has no errors, the file is made from the current design (any change makes it stale), the Z zero of the active work system is set on the material (still 0 means not set) and the CNC safety list is ticked. Starting the file moves the machine and, unless "Spindle by hand" is on, turns the spindle on.</li>
</ul>
<h4>CNC safety list and cncguard.g</h4>
<ul>
<li>What: before a CNC file starts, the card asks for its own list and records who confirmed it in Activity (a <code>safety_check</code> event with the zone and the points). The five points: the spindle turns free and the tool is tight; the workpiece is held (clamps or screws); the extraction or the ventilation is on; nobody is inside the work area; the Z zero is set on the material. The extraction point is dropped when the machine profile declares an extraction interlock (the interlock watches it). The ticks hold 5 minutes and are dropped when the CNC toolpaths tool is closed, another person signs in, the role or the mode changes, or the page is left. Every generated file also starts with <code>M98 P"0:/sys/workshop/macros/guard/cncguard.g" D&lt;depth&gt; H&lt;safe Z&gt;</code>: if the machine is not in CNC mode (the selected mode or the firmware mode set by M453), X, Y or Z is not homed, the Z0 of the active work system is 0, the depth does not fit below that Z0 or the safe Z does not fit above it in the Z travel, the macro aborts and the whole job is cancelled before the spindle starts. The guard also asks WHO started the job: the file sits in <code>0:/gcodes/</code>, where DWC (Files, Jobs) could launch it without the work area, clamps, out-of-date file and safety list checks that "Start" makes, so right before it sends the file "Start" arms ONE launch with <code>jobarm.g</code> (kind <code>CNC</code>, a permission valid for 30 s) and <code>cncguard.g</code> asks for it first and uses it up.</li>
<li>Where: card File of CNC toolpaths (the list and "Start"); <code>sys/workshop/macros/guard/cncguard.g</code> and <code>jobarm.g</code> on the machine (installed with the plugin).</li>
<li>How: 1. Tick the points of the list. 2. Press "Start" twice. 3. If the job cancels itself at once, read the message of the macro (it names what is not right) and fix it.</li>
<li>Watch out: a ticked list is about the machine as it is now; if you change something, tick again. The macro is the last guard, not a replacement for looking at the machine. What you see when the guard stops a job: launching the file from anywhere else (DWC Files or Jobs, "Send" of Simulate job, <code>M32</code> by hand, a second start of the same file) cancels the job at its first line, before the spindle, and DWC shows the error "CNC: this file was not started from the Workbench page. Press Start in Workbench &gt; CNC toolpaths (it checks the area, the clamps and the safety list). The spindle was not started." (in Spanish when DWC is in Spanish); if more than 30 s pass between "Start" and the job beginning, the error is "CNC: the Start of the Workbench page expired (30 s) before the file began. Press Start again." In both cases press "Start" again on the card (and "Create file" first if the design changed). If the card says "The start could not be armed", <code>jobarm.g</code> is missing on the machine: reinstall the Workbench plugin so it is in <code>0:/sys/workshop/macros/</code>. The permission stops a launch by mistake; it is not a lock against someone who runs <code>jobarm.g</code> by hand.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/08-cut-in-parts.png" alt="Cut in parts" /></p>
<p>Picture 8: the cut-in-parts assistant (red rectangle on "Start over").</p>
<h4>Cut in parts</h4>
<ul>
<li>What: an assistant for a design bigger than the work area. Between parts you move the piece by hand; the laser marks 3 small crosses and then the camera (or the pointer) finds them to continue exactly where it stopped. Step 1 chooses the G-code (file, size, cut length, maximum power; it says if it fits whole), step 2 places the piece (part 1) by marking 2 points. You do not have to add anything to your design.</li>
<li>Where: Cut in parts (picture 8).</li>
<li>How: 1. Pick a file in the list and press "Read", or keep the file. 2. Place the piece and mark the 2 points. 3. Follow each part; "Start over" resets the assistant.</li>
<li>Watch out: the marks and the cut fire the laser and move the machine; not run.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/09-simulate-job.png" alt="Simulate job" /></p>
<p>Picture 9: Simulate job: "Pick a job file...", "View on the map", "Refresh list", "Clean the table" (red rectangles).</p>
<h4>Simulate job</h4>
<ul>
<li>What: pick a G-code file of the job list to see it on the map and decide what to do with it. Nothing is run: the file is only read.</li>
<li>Where: Simulate job (picture 9).</li>
<li>How: 1. Open "Pick a job file...". 2. Press "View on the map". 3. Use "Refresh list" to read the list again and "Clean the table" to remove the drawing.</li>
<li>Watch out: the view moves nothing; other buttons that appear after it (Frame) move the head. "Start this job" (Send this job) starts the file as a normal job: it asks the safety list of the mode of the file (the same boxes as before a cut, recorded in Activity) and stays grey, with the reason written next to it, while the machine is not in that mode (a CNC file in Laser mode would fire the laser at its spindle codes) or the list is not ticked. A file the Workbench made itself (Simple cuts, Cut in parts, CNC toolpaths) only starts from its own button: sent from here it is cancelled at its first line by <code>cutguard.g</code> / <code>cncguard.g</code>.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/10-job-in-progress-checklist.png" alt="Job in progress" /></p>
<p>Picture 10: "Ready to cut": the safety list (red rectangle on the confirmation boxes).</p>
<h4>Job in progress and the safety list</h4>
<ul>
<li>What: the state of the cut: "Ready to cut" with the checks (homing OK, mode Laser, active zone, material, focus applied, work area and correction known, design without errors, material framed with the pointer) and the four confirmations to tick before cutting (protective glasses on, lid closed, extraction on, nobody inside the work area), then "Open the job to cut". While a job runs it follows the cut on the map (live) with pause and stop.</li>
<li>Where: Job in progress (picture 10).</li>
<li>How: 1. Check all lines are OK. 2. Tick the four boxes. 3. Press "Open the job to cut".</li>
<li>Watch out: it starts a cut: not done. The red chip "The safety list is missing" says what is not confirmed. The ticks hold 5 minutes and are dropped when another person signs in, the role or the mode of the machine changes, the page is left or the CNC toolpaths tool is closed; then they are asked again.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopWorkbench/main/img/11-interrupted-jobs.png" alt="Interrupted jobs" /></p>
<p>Picture 11: "Interrupted jobs" with Resume, Hide path, Start again and Discard (red rectangle).</p>
<h4>Interrupted jobs: Resume, Hide path, Start again, Discard</h4>
<ul>
<li>What: a live job stopped safely stays here with the point where it stopped (line, position, mm cut). "Resume" continues it step by step, verified; "Hide path" hides its path on the map; "Take off the table" hides the job from the map and keeps it listed; "Start again" restarts it; "Discard" forgets it. When it cannot be resumed (for example the board restarted after the stop and the origins were lost) the card says why and "Resume" is grey.</li>
<li>Where: Interrupted (picture 11); a number badge on the side bar icon counts the interrupted jobs.</li>
<li>How: 1. Read the reason. 2. Press "Resume" if it is enabled, or "Start again" or "Discard".</li>
<li>Watch out: "Resume" and "Start again" move the machine and fire the laser; "Discard" deletes the saved point.</li>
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
<td>Active zone (G54..)</td>
<td>Work coordinate system</td>
<td>G54</td>
<td>Cutting in another zone offsets the job</td>
</tr>
<tr>
<td>Cut area per mode</td>
<td>Where the tool can work</td>
<td>measured</td>
<td>Too big: the head can leave the bed</td>
</tr>
<tr>
<td>Material (thickness, focus, powers)</td>
<td>Per zone</td>
<td>per material</td>
<td>Wrong focus: bad cut</td>
</tr>
<tr>
<td>Layers (power, speed, passes)</td>
<td>Per layer in the editor</td>
<td>100 % / 110 mm/min / 1</td>
<td>Too much power burns</td>
</tr>
<tr>
<td>Snap, layers visible, zoom</td>
<td>View only</td>
<td>on</td>
<td>none</td>
</tr>
</tbody>
</table>
<p>Files: <code>sys/workshop/zones/p&lt;N&gt;.g</code>, <code>cutarea.g</code>, <code>sys/workshop/gcodes</code>; for the CNC toolpaths <code>sys/workshop/data/cnc-designs.json</code>, <code>sys/workshop/macros/guard/cncguard.g</code> and the files <code>0:/gcodes/cnc-&lt;design&gt;.gcode</code>; read: <code>sys/workshop/config/zcal.json</code>, <code>focus.json</code>, <code>focus.g</code>.</p>
<h2>5. Roles</h2>
<p>Viewer: look only. Operator: move, run jobs in the allowed modes (default laser only). Technician: change zones, materials, area; draw CNC toolpaths and create their files. Admin: all. Interrupted-job resume needs operator. Without users: admin.</p>
<h2>6. API operations used</h2>
<p><code>workstate.*</code>, <code>workarea.*</code>, zones and material operations via <code>settings.*</code>, <code>jobs.*</code> (live job and resume), <code>vision.*</code> for "find center", <code>motion.ask</code> for risky moves. The camera layer reads the <code>vision</code> settings through <code>settings.*</code> (the camera is an id of the list of cameras kept by the service; its video is the relay's stream of that camera) and saves there only where the camera is mounted. See the API section of the service page.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>"Locked: machine off": turn the motor power on (Control bar).</li>
<li>"homing missing X Y Z": press "Home" (it moves the machine) or use the Jog.</li>
<li>A zone has no file: create it in Zones (Edit / New).</li>
<li>Origin refused: it is outside the cut area; measure the area in Machine first.</li>
<li>CNC "Start" is grey: the line under it says why (machine busy or not in CNC mode, an error in the card, the file out of date, Z zero not set, safety list missing).</li>
<li>A CNC job cancels itself right after it starts: <code>cncguard.g</code> aborted it; its message says what is wrong (mode, homing, Z zero, depth or safe Z outside the Z travel).</li>
<li>A CNC file you started from DWC (Files, Jobs) is cancelled with "CNC: this file was not started from the Workbench page": start it with "Start" in Workbench &gt; CNC toolpaths.</li>
<li>"The start could not be armed" in CNC toolpaths or when cutting: <code>jobarm.g</code> is not in <code>0:/sys/workshop/macros/</code>; reinstall the Workbench plugin.</li>
<li>A cut you started from DWC (Files, Jobs) is cancelled with "Cut: this file was not started from the Workbench page": start it with CUT in Workbench &gt; Simple cuts (or in the steps of Cut in parts).</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Medium-high (moves the machine and runs laser and CNC jobs)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>work zones <code>0:/sys/workshop/zones/p&lt;N&gt;.g</code>, <code>cutarea.g</code></li>
<li>materials, designs and positions under <code>0:/sys/workshop/</code></li>
<li>helper jobs in <code>0:/sys/workshop/gcodes/</code></li>
<li>CNC designs <code>0:/sys/workshop/data/cnc-designs.json</code> and the files made by the CNC toolpaths in <code>0:/gcodes/</code> (they are only written; starting one asks the CNC safety list)</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>Laser jobs ask for confirmation, check the active zone and the cut area, and every <code>G1</code> it generates carries <code>S0</code> unless it must fire the laser.</li>
<li>CNC files start with <code>sys/workshop/macros/guard/cncguard.g</code>, which cancels the job unless the machine is in CNC mode, homed and with the Z zero set and the depth and safe Z fit in the Z travel; the page also asks the CNC safety list before Start.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Laser editing is 2D shapes with layers; the CNC toolpaths are lines, rectangles, circles and pockets with passes by depth; cutting by parts needs the camera or the pointer; nothing here replaces the physical emergency stop.</p>
`;export{e as default};