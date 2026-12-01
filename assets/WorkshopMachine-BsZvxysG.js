var e=`<h1>WorkshopMachine (Machine: check, calibrate and maintain)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopMachine/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Machine</code> ("Machine"). It checks, calibrates and looks after the machine: probe, levelling, mesh, offsets, height, limits, work area, calibration wizards, motion tuning, input shaping, safety diagnostic, maintenance counters, machine modes, history with restore and printable reports. Every change to the configuration goes through a plan with preview and a backup (nothing is written to a driver directly).</p>
<p>Version documented: 1.20.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService installed and running (dependency).</li>
<li>Duet 3 + Pi (SBC). Kinematics with straight axes are supported: Cartesian, CoreXY and its variants (CoreXYU, CoreXYUV, CoreXZ). Delta, SCARA, polar and the like are shown as "not supported": there the motors are not the axes and the movements of the tests would be wrong. Note for CoreXY: <code>M92</code> is stored per motor, so the steps-per-mm proposal of one axis moves both motors; check X and Y together.</li>
<li>For the camera verification: Vision (the measure operation is not available yet).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService first (see its README).</li>
<li>DWC &gt; Settings &gt; Plugins &gt; Install: choose <code>WorkshopMachine-&lt;ver&gt;.zip</code> for your DWC line. Press Start if it does not start.</li>
<li>Reload DWC. A new item "Machine" appears under <em>Plugins</em> in the left menu.</li>
<li>Open it: the Summary shows "All fine" (or what is pending). The start-up card is reported in the service page.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Machine" (side menu: Plugins &gt; Machine). Its side bar has sixteen entries: Overview, Probe, Levelling, Mesh, Offsets, Height, Limits, Work area, Calibration, Motion, Input shaping, Safety check, Maintenance, Machine modes, History, Report. The bar shows names, or icons only when collapsed with the double arrow; press a name or an icon. Red rectangles mark the control described.</p>
<h3>Page header</h3>
<h4>State chip and Refresh</h4>
<ul>
<li>What: "All fine" (or a warning), the version of the plugin and a refresh icon that reads the machine state again.</li>
<li>Where: top right of the page header (picture 1).</li>
<li>How: press the icon to refresh.</li>
</ul>
<h3>Overview</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/01-overview-calibrations-and-state.png" alt="Overview" /></p>
<p>Picture 1: "Calibrations" chips and "State of the machine" chips; the red rectangle marks the refresh icon.</p>
<h4>Calibrations (how old each result is)</h4>
<ul>
<li>What: one chip per calibration (Probe repeatability, Bed levelling (G32), Height map, Safety check) and one for Maintenance: "Never measured" or "Up to date" (with the date). A result is considered old after 30 days.</li>
<li>Where: card "Calibrations" (picture 1).</li>
<li>How: read it; use the matching entry of the side bar to repeat one.</li>
</ul>
<h4>State of the machine</h4>
<ul>
<li>What: chips for Axes homed, Probe present, mesh active (a warning when none), Kinematics supported, with the kinematics (cartesian, 2 Z motors).</li>
<li>Where: card under "Calibrations" (picture 1).</li>
<li>How: read only.</li>
</ul>
<h3>Probe</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/02-probe-repeatability-map.png" alt="Probe" /></p>
<p>Picture 2: the probe page: a bed map with the probe offset from the nozzle and the reach rectangle.</p>
<h4>Probe repeatability: bed map</h4>
<ul>
<li>What: the page touches the same point several times and measures how much the height varies; a good probe repeats within hundredths of a millimetre. The map shows the head position and the probe reach (dashed rectangle), with the probe offset from the nozzle (here X 57.26, Y 41.21 mm).</li>
<li>Where: Probe, top (picture 2).</li>
<li>How: read it before starting.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/03-probe-checklist-and-start.png" alt="Probe checklist" /></p>
<p>Picture 3: the fields "Probe (index)" and "Touches", the checks and the checklist, and the Start button (red rectangles).</p>
<h4>Probe index and touches</h4>
<ul>
<li>What: which probe to use (default 0) and how many touches (default 10).</li>
<li>Where: two fields under the map (picture 3, top).</li>
<li>How: type the numbers.</li>
</ul>
<h4>Safety checklist and Start</h4>
<ul>
<li>What: the page checks by itself that the axes are homed and that the probe is ready and at rest ("Checked by itself"; if one fails, Start says it cannot start). Then three boxes you must tick before the Start button works: free space under the head and above the bed, nothing on the bed that the probe could hit, the emergency stop is within reach. Then "Start" runs the test and the Result shows the spread.</li>
<li>Where: picture 3, checks, checklist and "Start" (grey until all is ticked).</li>
<li>How: 1. Home the axes first. 2. Tick the three boxes. 3. Press "Start" and stay next to the machine.</li>
<li>Watch out: the test MOVES the machine and touches the bed.</li>
</ul>
<h3>Levelling</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/04-levelling-points.png" alt="Levelling" /></p>
<p>Picture 4: "Bed levelling" with the detected mode, the point tools and the bed map.</p>
<h4>Levelling points: Undo, Redo, Suggested points</h4>
<ul>
<li>What: measures the bed with the probe and, with several Z motors and M671, corrects it in passes until it is within tolerance. You choose the points: "Undo", "Redo", "Suggested points" and "Add a point by its position"; drag a point to move it inside the probe reach and tap it for its detail.</li>
<li>Where: Levelling, toolbar above the map (red rectangle, picture 4).</li>
<li>How: 1. Check the detected mode ("Z leadscrews with M671"). 2. Adjust the points. 3. Tick the same checklist as the probe and start the levelling.</li>
<li>Watch out: the run moves axes and the Z motors; not started.</li>
</ul>
<h4>Point sets</h4>
<ul>
<li>What: named sets of points (for example the corners) kept on this machine and shared with Mesh.</li>
<li>Where: right of the map, "Point sets" (red rectangle, picture 4).</li>
<li>How: type a name and save the points; load a set later.</li>
</ul>
<h3>Mesh</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/05-mesh-plan.png" alt="Mesh" /></p>
<p>Picture 5: "Height map": Plan and Result tabs, Size and Region buttons, the area fields and "Open in the DWC Height Map (3D)" (red rectangles).</p>
<h4>Plan and Result views</h4>
<ul>
<li>What: PLAN shows the points the next run will measure and lets you change them; RESULT shows the heights the last run measured (empty until a mesh runs or you pick one from the library). A blue notice explains this once ("Got it").</li>
<li>Where: two big buttons at the top of Mesh (red rectangle, picture 5).</li>
<li>How: press Plan or Result.</li>
</ul>
<h4>Size, Region and Area</h4>
<ul>
<li>What: "Smaller" / "Bigger" change the grid density; the region buttons choose "Whole reachable bed" or "Centre" (the middle half of it); the fields X min, X max, Y min, Y max (mm) set the area by hand.</li>
<li>Where: rows under the notice (red rectangle, picture 5).</li>
<li>How: press a button or type the area.</li>
</ul>
<h4>Region or Points mode</h4>
<ul>
<li>What: "Region": drag the rectangle or its handles and the run measures a regular grid inside it. "Points": tap the bed to add individual points.</li>
<li>Where: buttons under the area fields (picture 5).</li>
<li>How: press one and edit the bed map below.</li>
</ul>
<h4>Open in the DWC Height Map (3D)</h4>
<ul>
<li>What: opens the standard DWC "Height Map" page to see the mesh in 3D.</li>
<li>Where: top right of Mesh (red rectangle, picture 5).</li>
<li>How: press it.</li>
</ul>
<h4>Run the mesh, tolerance and taper</h4>
<ul>
<li>What: lower on the page: "Point detail", the tolerance (cells off the average get a dashed border), the taper height (0 = same compensation at every height), the safety checklist and the run button; the result is saved and applied as compensation; the library lists saved meshes.</li>
<li>Where: scroll down in Mesh (not in the pictures).</li>
<li>How: 1. Choose plan and area. 2. Tick the checklist. 3. Start the run.</li>
<li>Watch out: the run moves the machine and probes; not started.</li>
</ul>
<h3>Offsets and Height</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/06-offsets-work-systems.png" alt="Offsets" /></p>
<p>Picture 6: "Tool and work offsets": Tools and "Work systems" G54 to G59.3.</p>
<h4>Tool offsets</h4>
<ul>
<li>What: the offset of each tool. Here "The board reports no tools". Tools are saved one at a time: each row has its own button, which writes the change to the configuration with a preview and a backup.</li>
<li>Where: card "Tools" (picture 6).</li>
<li>How: 1. Type the offsets of one tool. 2. Press "Review changes" and read the preview. 3. Apply.</li>
</ul>
<h4>Work coordinate systems G54 to G59.3 (read only)</h4>
<ul>
<li>What: the X, Y and Z offset of each work system (G55 is "in use"), for reading only. Each system is a work zone of the Workbench (<code>sys/workshop/zones/p1.g</code> to <code>p9.g</code>; they hold the point of the pointer and no number of the laser-pointer correction, which is one value of the machine, the one measured below): Machine writes no work offset.</li>
<li>Where: card "Work systems" (picture 6).</li>
<li>How: read the values. To create, move or delete a system press "Edit in the Workbench": it opens the Workbench on Zones.</li>
<li>Watch out: a wrong work offset shifts every job.</li>
</ul>
<h4>Snapshots and comparison</h4>
<ul>
<li>What: "Take a snapshot now" stores the tool and work offsets as they are; two snapshots are compared value by value. Snapshots are for comparing: they are never restored.</li>
<li>Where: lower in Offsets (not in the picture).</li>
<li>How: 1. Press "Take a snapshot now". 2. Choose Snapshot A and Snapshot B to see what differs.</li>
</ul>
<h4>Pointer alignment helper</h4>
<ul>
<li>What: aligns the laser pointer with the laser. "Capture and save" stores ONE correction for the whole machine (the Jog, the Workbench and the board all read it) and the work zones take it at once; while a job is running they take it at the next laser job instead, and the screen says so.</li>
<li>Where: lower in Offsets (not in the picture).</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/07-height-calibration.png" alt="Height" /></p>
<p>Picture 7: "Tool height": the notice with "Apply on mode changes", the mode tabs, the height method and the fine adjustment (red rectangles).</p>
<h4>Apply on mode changes</h4>
<ul>
<li>What: the orange notice says the mode files Laser, CNC and FFF do not load the calibration when the mode changes yet; the button "Apply on mode changes" makes them load it.</li>
<li>Where: top of Height (red rectangle, picture 7).</li>
<li>How: press it once.</li>
<li>Watch out: it edits the mode files.</li>
</ul>
<h4>Height per mode and how it is measured</h4>
<ul>
<li>What: tabs Laser / CNC / FFF choose the mode; "How it is measured" chooses BLTouch or Paper (by hand); the trigger height (here 2.467 mm) is one per mode; "Calibrate the BLTouch..." opens its guide.</li>
<li>Where: picture 7, below the notice.</li>
<li>How: choose the mode and the method.</li>
</ul>
<h4>General fine adjustment</h4>
<ul>
<li>What: a value in mm (buttons -0.05 and +0.05, then "Save"): positive means the tool ends up further from the surface; it applies to every zone of the mode. Lower on the page: the paper thickness (default 0.1) for the paper method.</li>
<li>Where: picture 7, row "General fine adjustment".</li>
<li>How: 1. Use -0.05 / +0.05 or type the value. 2. Press "Save".</li>
<li>Watch out: it changes where the tool stops over the surface (laser focus or tool height):</li>
</ul>
<h3>Limits</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/08-axis-limits.png" alt="Limits" /></p>
<p>Picture 8: "Axis limits" (M208) and "Endstop verification" (red rectangles).</p>
<h4>Software limits (M208)</h4>
<ul>
<li>What: minimum, maximum, travel and "Homed" per axis; "Review the change" prepares a preview of the new limits.</li>
<li>Where: Limits, table (red rectangle, picture 8).</li>
<li>How: 1. Type the new minimum or maximum. 2. Press "Review the change". 3. Read the preview and confirm.</li>
<li>Watch out: only an administrator changes them; wrong limits can crash the machine.</li>
</ul>
<h4>Endstop verification</h4>
<ul>
<li>What: homes the axes (it moves them) and checks that each endstop was free before and the axis ended where expected, with the same checklist as the probe.</li>
<li>Where: lower part of Limits (picture 8, bottom).</li>
<li>How: 1. Tick the checklist. 2. Start the verification and stay next to the machine.</li>
<li>Watch out: it moves the machine; not started.</li>
</ul>
<h3>Work area</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/09-work-area.png" alt="Work area" /></p>
<p>Picture 9: "Work area" with the mode tabs, the area fields and "Save the area" (red rectangles).</p>
<h4>Work area per mode</h4>
<ul>
<li>What: the part of the bed where the tool or pointer can work in each mode (Workbench draws it; the cut editor will not save an origin outside it). Tabs Laser / CNC / FFF; X and Y minimum and maximum; the size is shown (590 x 510 mm).</li>
<li>Where: card "Area of Laser" (picture 9).</li>
<li>How: 1. Choose the mode. 2. Type the limits. 3. Press "Save the area" (or "Undo changes").</li>
<li>Watch out: "Remove the area" deletes it.</li>
</ul>
<h4>Measure the corners and frame</h4>
<ul>
<li>What: two opposite corners measured by hand ("Release X and Y", move the pointer, measure against the end stops) or taken with the jog (take the tool to the corner and press "Tool is at corner 1" or "Tool is at corner 2"; nothing moves), and a "frame" that traces the outline with the laser off.</li>
<li>Where: card "Measure the corners" under the area (scroll down).</li>
<li>How: follow "What it is and how to use it" at the bottom of the page; the frame moves the machine.</li>
<li>Watch out: "frame" moves the head; not run.</li>
</ul>
<h3>Calibration</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/10-calibration-assistants.png" alt="Calibration" /></p>
<p>Picture 10: the assistants Steps per mm, Squareness and Backlash (red rectangle) and the test move with its "Copy" button.</p>
<h4>Steps per mm</h4>
<ul>
<li>What: command a move of a known length, measure what the axis really travelled and the new value comes from the formula; the current value is shown (X: 80 steps/mm). The page shows the test G-code (<code>G91</code>, <code>G1 X100 F600 S0</code>, <code>G90</code>) with a "Copy" button, so you can run it yourself with the axis free, and a "Send the move" button that sends it for you (it asks you to confirm first; the machine must be idle and the axis homed).</li>
<li>Where: Calibration &gt; "Steps per mm" (picture 10).</li>
<li>How: 1. Choose the axis and the commanded length. 2. Copy the test move and run it yourself, or press "Send the move". 3. Type the measured length. 4. Press "Review the change" (the M92 line is written in the configuration with a backup).</li>
<li>Watch out: type every value as a number above zero.</li>
</ul>
<h4>Squareness and Backlash</h4>
<ul>
<li>What: assistants for squareness (M556) and backlash with the same flow: the result is sent as a plan that you review before applying.</li>
<li>Where: tabs "Squareness" and "Backlash" (red rectangle, picture 10).</li>
<li>How: press the tab and follow the steps.</li>
</ul>
<h3>Motion</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/11-motion-parameters.png" alt="Motion" /></p>
<p>Picture 11: "Motion parameters" as the board reports them.</p>
<h4>Motion parameters table</h4>
<ul>
<li>What: per axis: driver, current (M906), current % (M913), standstill % (M917), microstepping, speed (M203), acceleration (M201), jerk (M566), printing jerk (M205) and driver mode (M569); the idle current line.</li>
<li>Where: Motion, top (picture 11).</li>
<li>How: read only.</li>
</ul>
<h4>Open Motors</h4>
<ul>
<li>What: a button that opens the Motors page when a driver complains or a motor loses steps.</li>
<li>Where: under the table (red rectangle, picture 11).</li>
<li>How: press it.</li>
</ul>
<h4>Change a parameter</h4>
<ul>
<li>What: one parameter at a time: the plan is prepared, the change in the file is reviewed and only then applied. Nothing is written to the driver directly.</li>
<li>Where: card "Change a parameter" under the table (scroll down).</li>
<li>How: 1. Choose the parameter and the axis. 2. Type the value. 3. Review the plan. 4. Apply.</li>
<li>Also from the 3D printing page: the screw motor card of Pellet setup has a "Change in Machine" button for the acceleration, the jerk and the top speed; it opens this card on that parameter.</li>
<li>Watch out: administrator only; wrong values can stall or overheat the motors. The extruder is the row <code>E</code>: the first extruder only.</li>
</ul>
<h3>Input shaping</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/12-input-shaping.png" alt="Input shaping" /></p>
<p>Picture 12: "Input shaping" (M593).</p>
<h4>Current state and Change input shaping</h4>
<ul>
<li>What: shows the current shaper (type none, 40 Hz, damping 0.05); the fields Type, Frequency and Damping prepare a new M593 line. The minimum acceleration is shown, not edited.</li>
<li>Where: Input shaping, cards "Current state" and "Change input shaping" (picture 12).</li>
<li>How: 1. Choose the type, frequency and damping. 2. Press "Review the change" (the M593 line is written in the configuration with a backup).</li>
</ul>
<h4>Try now</h4>
<ul>
<li>What: applies the value only for a while without saving it; if you do not press "Keep" the service puts the previous value back by itself.</li>
<li>Where: card "Try now" (picture 12, bottom).</li>
<li>How: press Try, test, then press Keep or let it revert.</li>
<li>Watch out: it changes motion for a while.</li>
</ul>
<h4>Accelerometer data and ringing test</h4>
<ul>
<li>What: collection of accelerometer data and a ringing test G-code that you copy and run yourself.</li>
<li>Where: lower in Input shaping (scroll down).</li>
</ul>
<h3>Safety check</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/13-safety-check.png" alt="Safety check" /></p>
<p>Picture 13: "Safety check" with "Run machine check" (red rectangle).</p>
<h4>Run machine check</h4>
<ul>
<li>What: checks the machine in one go and says what to fix. It only reads: it moves no axis and anything that needs motion is done in its own module.</li>
<li>Where: Safety check (red rectangle, picture 13).</li>
<li>How: press "Run machine check" and read the list.</li>
<li>Watch out: it records an entry in the history.</li>
</ul>
<h3>Maintenance</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/14-maintenance-counters-and-plan.png" alt="Maintenance" /></p>
<p>Picture 14: counters and the maintenance plan.</p>
<h4>Counters</h4>
<ul>
<li>What: power-on hours, moving hours and estimated distance in metres for the whole machine and per axis, counted by the service (not by the board) since the install date; a cross-check with the last job (estimated / planned path).</li>
<li>Where: card "Counters" (picture 14).</li>
<li>How: read it; "What it is and how to use it", at the bottom of the page, explains it.</li>
</ul>
<h4>Maintenance plan, Done and Edit plan</h4>
<ul>
<li>What: the list of what to service and when: state, item, interval, since last time and last done (for example lubricate the Z lead screws every 100 h powered). "Done" marks an item done; "Edit plan" edits the list.</li>
<li>Where: card "Maintenance plan" (red rectangle on "Edit plan", picture 14).</li>
<li>How: 1. Press "Done" on an item when you did it. 2. Press "Edit plan" to add, change or remove items.</li>
<li>Watch out: "Done" resets the counter of the item.</li>
</ul>
<h3>Machine modes</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/15-machine-modes.png" alt="Machine modes" /></p>
<p>Picture 15: the three mode switches (red rectangles).</p>
<h4>The machine uses this mode (3D printing, Laser, CNC)</h4>
<ul>
<li>What: choose which kinds of work the machine does. Only the modes you switch on get steps, macros and settings in the plugins; each card shows "On and ready" when its files exist. Switching a mode off never deletes its files. Stored in the machine profile, shared by every plugin and screen.</li>
<li>Where: Machine modes, three cards with the switch "The machine uses this mode" (picture 15).</li>
<li>How: press the switch of a mode.</li>
<li>Watch out: it changes what every plugin shows.</li>
</ul>
<h3>History</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/16-calibration-history.png" alt="History" /></p>
<p>Picture 16: "Calibration history" with the filters, the table and "Compare the two ticked" (red rectangles).</p>
<h4>Filter the history</h4>
<ul>
<li>What: Kind, State, Person and a date range ("No time limit" until you pick one), then "Filter".</li>
<li>Where: top of History (red rectangle, picture 16).</li>
</ul>
<h4>Records, Open and Compare</h4>
<ul>
<li>What: every calibration is recorded with who and when; "Open" shows a record; tick two records of the same kind and press "Compare the two ticked" to compare them; restoring earlier values only prepares a plan that you review before applying. A snapshot of the offsets is not restored (a record that cannot be restored says why): the work systems are edited in the Workbench.</li>
<li>Where: table and bottom button (red rectangles, picture 16).</li>
<li>How: 1. Tick two records. 2. Press "Compare the two ticked".</li>
</ul>
<h3>Report</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopMachine/main/img/17-printable-report.png" alt="Report" /></p>
<p>Picture 17: "Printable report".</p>
<h4>Build and print the report</h4>
<ul>
<li>What: one page per calibration or the full machine status report with a signature line. Choose "Full machine status" or "One calibration", press "Build the report", then "Print / save as PDF" and use the browser.</li>
<li>Where: Report (red rectangles, picture 17).</li>
<li>How: 1. Choose the type. 2. Press "Build the report". 3. Press "Print / save as PDF".</li>
<li>Watch out: it opens the browser print dialog; cancel it if you do not want to print.</li>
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
<td>Probe index, touches</td>
<td>Which probe and how many taps</td>
<td>0, 10</td>
<td>Wrong index measures nothing or the wrong sensor</td>
</tr>
<tr>
<td>Mesh area, spacing, tolerance, taper</td>
<td>Where and how densely the bed is measured</td>
<td>region of the reachable bed</td>
<td>An area outside the probe reach is clipped or rejected</td>
</tr>
<tr>
<td>Software limits M208</td>
<td>Travel allowed per axis</td>
<td>from config.g</td>
<td>Too large: crashes; too small: cannot reach the bed</td>
</tr>
<tr>
<td>Maintenance plan</td>
<td>Tasks and intervals</td>
<td>built-in list</td>
<td>Reminders lose meaning</td>
</tr>
<tr>
<td>Modes</td>
<td>Which modes the machine uses</td>
<td>all three active</td>
<td>A mode off hides its pages</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>Looking is for every role. Running procedures needs Operator or higher; limits and motion parameters need Administrator; every configuration write needs a plan, a preview and creates a backup (<code>machine_config</code> plan/apply). Without users everybody is admin.</p>
<h2>6. API operations used</h2>
<p><code>machine.*</code> family (probe, level, mesh, history, offsets, limits, motion tuning, maintenance, config plan/apply <code>machine.config.apply</code>, <code>machine.try</code>, <code>machine.mark_cross</code>), <code>workarea.release</code>, <code>profile.get/set</code>, <code>capabilities.get</code>, <code>preflight.run</code>. Closed G-code allow-list in the service (<code>machine_gcode.py</code>). Reference: <code>WorkshopService/docs/api/README.md</code>.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>"Axes not homed": home the axes from DWC first.</li>
<li>"No mesh active": run a mesh or load one; not an error.</li>
<li>A section says "not supported": the kinematics or board capability is missing (see <code>capabilities.get</code>).</li>
<li>Plan conflict ("a SD file changed"): read the three-column table and continue only if you accept the current state.</li>
<li>A stop in a procedure ends at the current step; it is not the emergency stop.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Medium-high (moves the machine, fires a low-power laser for the offsets)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li><code>0:/sys/workshop/config/machine.json</code> (the machine profile, with a <code>.bak</code>)</li>
<li>calibration records and maintenance counters (<code>machine-calibration</code>, <code>machine-maintenance</code> in the settings store)</li>
<li><code>config.g</code>, <code>bed.g</code> and the probe offset only through a plan with preview, a snapshot and a <code>.bak-&lt;stamp&gt;</code> copy</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>Only a closed list of G-code kinds can be tried or written (<code>machine_gcode.py</code>); every trial reverts by itself after its time.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Duet 3 + Pi; straight-axis kinematics (Cartesian, CoreXY and variants); the camera verification depends on a Vision measure operation that does not exist yet; real answers of G30/G32/G29/M671 are still partly simulated in tests.</p>
`;export{e as default};