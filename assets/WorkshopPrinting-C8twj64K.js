var e=`<h1>WorkshopPrinting (3D printing)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopPrinting/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Printing</code> ("3D printing"). Heaters, extruder, material profiles and the current job (FFF mode): state, preheat and configuration, head and mode guide, printer tests, pellet zones and feed, extruder flow, nozzle change and PID calibration (M303). It is made for pellet extruders and also works with a filament extruder (see <em>Extruder type</em>).</p>
<p>Version documented: 2.37.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running. 2. FFF mode defined in the machine (<code>sys/modefff.g</code>: tool with extruder, heaters, sensors, fans). 3. Mode FFF enabled in the Machine plugin (Machine &gt; Machine modes).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopPrinting-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. Open <em>Plugins &gt; 3D printing</em>. 4. Verify: the header chips "All fine" and "Mode FFF" and the side bar with the Operate, Prepare and Configure groups.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "3D printing" (side menu: Plugins &gt; Printing). Its side bar has three groups: "Operate" (Status, Current job, Tool, Bed (live)), "Prepare" (Job files, Profiles, Prepare job) and "Configure" (Tests, Head and mode, Extruder zones, Bed zones, Extruder and flow, PID). The Tool entry shows the part that fits the tool: the pellet panel for a pellet extruder, or the filament panel with the load and unload assistant for a filament extruder; with a filament extruder the Extruder zones entry is hidden (see Extruder type). The temperatures and values in the pictures are examples.</p>
<h3>Page header and side bar</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/01-status-cards.png" alt="Status" /></p>
<p>Picture 1: the page header (red rectangle at the top right), the side bar (left) and the heater rows of Status.</p>
<h4>Header chips</h4>
<ul>
<li>What: the overall state ("All fine", or the number of things to look at), the machine mode ("Mode FFF") and the active tool.</li>
<li>Where: top right of the page header (picture 1).</li>
<li>How: read only. Heater faults, cold extrusion allowed and a mode other than FFF show here as attention items.</li>
</ul>
<h4>Side bar</h4>
<ul>
<li>What: the sections of the page in three groups, Operate, Prepare and Configure. It shows only what your role may use.</li>
<li>Where: left of the page (picture 1). The arrow at its top collapses it to icons.</li>
<li>How: press a section to open it.</li>
</ul>
<h4>Start-up checklist</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/25-startup-checklist.png" alt="Start-up" /></p>
<p>Picture 25: the start-up checklist opened from the rocket icon.</p>
<ul>
<li>What: what this page needs from the machine, with a progress bar and the list of cards to review.</li>
<li>Where: the rocket icon at the right end of the header (picture 25).</li>
<li>How: press the icon; "Show them" lists the cards.</li>
</ul>
<h3>Operate</h3>
<h4>Status</h4>
<ul>
<li>What: one row per heater (bed and each nozzle zone) with the temperature, the target, the limit, the heating state and a power bar. At the top right of the Status card, the "Turn all off" button.</li>
<li>Where: Operate &gt; Status, top (picture 1).</li>
<li>How: read only.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/02-status-fans-and-config.png" alt="Status, lower part" /></p>
<p>Picture 2: fans, the cold extrusion protection and the list "How it is configured".</p>
<h4>Temperatures chart</h4>
<ul>
<li>What: the temperature of every heater for the last 5 or 10 minutes. Solid line: temperature; dashes: target; dots: the limit (M143), with the Limits button.</li>
<li>Where: below the heaters (picture 1 and 2). Tap the chart to see the values at that moment.</li>
<li>How: choose 5 min or 10 min.</li>
</ul>
<h4>Fans</h4>
<ul>
<li>What: each fan with its speed; "(automatic)" marks a fan that follows a temperature.</li>
<li>Where: under the chart (picture 2, first red rectangle).</li>
<li>How: read only; the speed is changed in the Tool section.</li>
</ul>
<h4>Turn all off</h4>
<ul>
<li>What: sets the target of every heater to off.</li>
<li>Where: button at the top right of the Status card (picture 1).</li>
<li>How: press it; it changes the real machine.</li>
</ul>
<h4>How it is configured</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/03-status-heater-detail.png" alt="Heater detail" /></p>
<p>Picture 3: a heater opened: where it belongs, output, sensor, limit, model and control.</p>
<ul>
<li>What: for each heater, the tool and zone it belongs to, its sensor (M308), its limit (M143), its model (M307) and the PID in use.</li>
<li>Where: the fold "How it is configured" under the fans (picture 2); open it and then a row (picture 3).</li>
<li>How: open a row; "Read from the board" asks the board for M950, M308, M307 and M143 and shows the answers (read only).</li>
</ul>
<h4>Cold extrusion</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/04-status-cold-extrusion.png" alt="Cold extrusion" /></p>
<p>Picture 4: the cold extrusion protection.</p>
<ul>
<li>What: tells whether the extruder is locked (it does not push below the minimum nozzle temperature nor retract below its own) and lets a technician allow it.</li>
<li>Where: block beside the fans in Status (picture 4).</li>
<li>How: "Allow cold extrusion" unlocks it until the board restarts. It switches a protection off: use it only when you know why.</li>
</ul>
<h4>Pellet panel</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/05-pellet-panel.png" alt="Pellet panel" /></p>
<p>Picture 5: the extruder drawing and the editor of the selected zone.</p>
<ul>
<li>What: live drawing of the pellet extruder: hopper with its feeding state, the screw motor, the throat and part fans and the heat zones with temperature, setpoint and power. The colour says the state: at temperature, heating, overshoot, fault or off.</li>
<li>Where: Operate &gt; Tool, with the fold "See scheme and settings" open (a pellet tool). Tap a part of the drawing to see its editor under it (red rectangles in picture 5).</li>
<li>How: tap a zone; type a temperature and press "Heat this zone" or "Turn zone off". "Tune PID" opens the PID section for that zone.</li>
<li>Watch out: the buttons heat the real machine.</li>
</ul>
<h4>Screw motor</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/06-pellet-panel-motor.png" alt="Screw motor" /></p>
<p>Picture 6: the motor selected.</p>
<ul>
<li>What: speed and data of the screw motor, a short motor test (extrude or retract a few millimetres), the flow factor, the pressure advance and a shortcut to the flow calibration.</li>
<li>Where: tap the motor in the drawing (picture 6).</li>
<li>How: type length and speed and press Extrude or Retract; type a flow percentage or a pressure advance and press Apply. The motor does not run while a zone is below the cold extrusion temperature.</li>
<li>Watch out: flow applies now and is lost when the board restarts; pressure advance is also kept for the start when a technician applies it.</li>
</ul>
<h4>Fans (live)</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/07-pellet-panel-fan.png" alt="Fan editor" /></p>
<p>Picture 7: the throat fan selected.</p>
<ul>
<li>What: for a thermostatic fan, the temperature where it starts and the one where it reaches full speed.</li>
<li>Where: tap a fan in the drawing (picture 7).</li>
<li>How: type both temperatures and press Apply. The saved value stays in the configuration file.</li>
</ul>
<h4>Hopper feeding</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/08-pellet-panel-feeding.png" alt="Hopper feeding" /></p>
<p>Picture 8: the hopper selected.</p>
<ul>
<li>What: the level sensor, the feeding mechanism and a manual feed.</li>
<li>Where: tap the hopper in the drawing (picture 8).</li>
<li>How: "Feed 6 s" runs the mechanism for the configured time. In automatic mode the board feeds by itself when the sensor says the hopper is empty.</li>
</ul>
<h4>Profiles</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/09-materials.png" alt="Profiles" /></p>
<p>Picture 9: the list of profiles and the editor of the chosen one.</p>
<ul>
<li>What: one profile per plastic: the list (left) shows its type and its nozzle and bed temperature; the editor (right) has the basics (name, type Pellet or Filament, nozzle, bed, fan and density; the density is used by the flow calibration) and the temperature of each nozzle and bed zone.</li>
<li>Where: Prepare &gt; Profiles (picture 9).</li>
<li>How: pick a profile and press Preheat to heat the bed and the nozzle (zone 1 goes to the profile temperature and the others follow the steps of Extruder zones, unless they have their own value); edit the fields and press Save; New creates a profile and Duplicate copies the chosen one. A value above the machine limit shows in red.</li>
<li>Watch out: Preheat heats the real machine.</li>
</ul>
<h4>Load material</h4>
<ul>
<li>What: a short assistant to feed filament into a filament tool or take it out: heat to the material temperature, push or pull a length at a safe speed, cool down. It is hidden for a pellet tool.</li>
<li>Where: Operate &gt; Tool, under the filament panel (operator).</li>
<li>How: 1. choose the material (its nozzle temperature comes from its profile; "Tool temperature" uses the target the tool already has) and press Heat twice; wait for "ready". 2. press Load or Unload twice. When the board has the filament macros (<code>0:/filaments/&lt;name&gt;/load.g</code> and <code>unload.g</code>) the buttons run M701 / M702 (M701 only with a material chosen, since its name is the folder; with "Tool temperature" Load moves directly); otherwise they move the extruder directly (M83 + G1 E) with the length (1 to 800 mm) and the speed (1 to 20 mm/s) you type; unloading pushes 3 mm first to soften the tip. 3. Cool down if you are not printing now (it turns the heaters off and clears the active and standby temperatures of the tool, <code>M568 S0 R0 A0</code>, so nothing heats it again when the tool is selected later).</li>
<li>Watch out: the extruder never moves while the nozzle is below the cold extrusion temperature of the board, with a job running, or when the nozzle reads no temperature; Heat and Cool down are not offered either with a job running or the machine busy (the temperatures of a job come from the file). The reason is written next to the buttons.</li>
</ul>
<h4>Current job</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/11-job-running.png" alt="Current job running" /></p>
<p>Picture 11: a job in progress.</p>
<ul>
<li>What: the state of the print (file, progress, layer, height, elapsed and remaining time), the card of the file, the job controls and live adjustments, and a layer view with a 3D view. The temperatures are in Status ("See temperatures" opens it).</li>
<li>Where: Operate &gt; Current job (picture 11).</li>
<li>How: the state follows the job the machine is running.</li>
</ul>
<h4>Job control</h4>
<ul>
<li>What: the controls of the print in progress, in the Current job section under the print state: Pause (M25), Resume (M24) and Cancel (M0, two taps, only while paused, like DWC); Z baby-stepping (M290) in steps of 0.02 and 0.05 mm (two taps per step) with the sum the board applies and "Reset to 0" (two taps); the speed factor (M220, 10 to 300 %) and the flow factor of each extruder of the tool (M221 D, 10 to 300 %).</li>
<li>Where: Operate &gt; Current job (operator; a viewer sees the values with the buttons grey).</li>
<li>How: the Z steps and the percentages work only while a job runs (a printing or paused file job, or a live job); with no job their buttons are grey and the card says so. They apply at once and stay applied after the job ends, until you put them back, the board restarts or a file changes them: with no job running the card warns about what a job left applied (Z sum, speed, flow), and "Reset to 0" and "100 %" are always available to put it back before the next job. The Z sum is capped at 2 mm either way: more than that is a wrong Z offset, not a correction. A live job has its controls in the Jog bar.</li>
</ul>
<h4>3D view</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/10-job-3d-view.png" alt="3D view" /></p>
<p>Picture 10: the 3D view of a file with the layer slider.</p>
<ul>
<li>What: the G-code of a file of <code>0:/gcodes</code> drawn in 3D, layer by layer. It only shows; nothing is sent to the machine.</li>
<li>Where: "Layer view" under the live adjustments: the file list and "View in 3D"; the slider and the view buttons under it (picture 10).</li>
<li>How: choose a file and press "View in 3D". Move the slider to see up to a layer ("Up to this layer") or only that layer ("Only this layer"). Drag to turn, wheel or two fingers to zoom; Isometric, Top, Front and Show bed set the view.</li>
</ul>
<h3>Configure</h3>
<h4>Tests</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/12-printer-tests.png" alt="Printer tests" /></p>
<p>Picture 12: the guided tests.</p>
<ul>
<li>What: a checklist of 8 steps (temperature sensors, each heater heats, fans, the extruder pushes outward, extruder flow, and more). "Each heater heats" is a real test, one by one: it sets the heater to 60 °C (the bed and the chamber to 40) and checks that it rises 5 °C in less than 2 minutes, then turns it off.</li>
<li>Where: Configure &gt; Tests (picture 12).</li>
<li>How: open the step and press the test button of a heater (for example "Test bed"); the next step opens when it is done.</li>
<li>Watch out: the tests heat the machine; never run them unattended.</li>
</ul>
<h4>Head and mode</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/13-head-change-guide.png" alt="Head and mode" /></p>
<p>Picture 13: the head and mode guide.</p>
<ul>
<li>What: a guide to change the head of a machine that works in several modes: turn the laser or the spindle off (M5), raise Z 30 mm, remove the head and mount the pellet extruder (connect heater, thermistor, fans and driver, with the machine off or the motors still), put the print surface on and clear the bed, switch the mode, home (G28) and check the nozzle Z height before the first layer.</li>
<li>Where: Configure &gt; Head and mode (picture 13). It appears only when the machine uses more than one mode.</li>
<li>How: choose the target mode (for example FFF or CNC when the machine is in Laser), then do the steps in order.</li>
<li>Watch out: "Raise Z" and "Home" move the machine; make sure nothing is in the way and the machine is powered.</li>
</ul>
<h4>Extruder zones</h4>
<ul>
<li>What: where the pellet extruder is configured: heat zones, fans, feeding, motor, nozzle and panel layout. What you watch and run live is in the Tool section. It writes <code>modefff.g</code> with a <code>.bak</code> copy; reload FFF mode afterwards.</li>
<li>Where: Configure &gt; Extruder zones, with six parts that open one at a time (pictures 14 to 19). It is hidden with a filament extruder.</li>
</ul>
<h4>Heat zones</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/14-setup-zones.png" alt="Heat zones" /></p>
<p>Picture 14: the zones in order.</p>
<ul>
<li>What: the zones from the nozzle (zone 1) to the inlet, each with its heater and sensor, its temperature, its limit and the step: how many °C colder than the nozzle it works.</li>
<li>Where: part "Heat zones" (picture 14).</li>
<li>How: change the order with the arrows or by dragging a row (it tells what that implies before writing); type the steps and press "Save steps"; "+ Zone" adds a zone; "Monitoring sensor" opens a sensor to watch a zone.</li>
<li>Watch out: keep the inlet colder than the nozzle so the pellet does not soften early. Saving changes the machine configuration.</li>
</ul>
<h4>Fans (setup)</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/15-setup-fans.png" alt="Fans" /></p>
<p>Picture 15: the fans of the board and the form to add one.</p>
<ul>
<li>What: the fans the board has with their output and speed, and a form to define a new fan (a part fan or a thermostatic throat fan): name, output connector and frequency.</li>
<li>Where: part "Fans" (picture 15).</li>
<li>How: press "Fan", fill the form and press "Add fan". The connector must be free and the fan wired there.</li>
</ul>
<h4>Feeding</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/16-setup-feeding.png" alt="Feeding" /></p>
<p>Picture 16: the feeding of the hopper.</p>
<ul>
<li>What: manual or automatic feeding, the level sensor (an input of the board and what value means "pellet"), the feeding mechanism (an output and its frequency) and the times: how long each run lasts, the wait between runs and the maximum time.</li>
<li>Where: part "Feeding" (picture 16).</li>
<li>How: choose the mode, fill the sensor and the mechanism and press "Save feeding". "Feed 6 s" tests the mechanism and "Remove feeding" deletes the lines.</li>
<li>Watch out: saving writes lines into <code>modefff.g</code> (with a backup); the board uses them when FFF mode is reloaded.</li>
</ul>
<h4>Motor</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/17-setup-motor.png" alt="Motor" /></p>
<p>Picture 17: the screw motor data.</p>
<ul>
<li>What: steps per mm, microsteps, maximum speed, acceleration and jerk of the extruder motor, and the flow and pressure advance now in use. Below, the screw motor card: the acceleration, the jerk and the top speed as the board reports them (the speed in mm/s and in mm/min), three starting points to begin with (soft, balanced, fast) and the retraction (length and speed).</li>
<li>Where: part "Motor" (picture 17).</li>
<li>How: to change the acceleration, the jerk or the top speed press "Change in Machine" next to it: Machine &gt; Motion opens on that value, shows the change before it writes it, keeps a backup and records it in the history. Type the retraction and press "Save the retraction": it is applied now and saved in <code>modefff.g</code> with a <code>.bak</code> copy. "Calibrate screw flow" opens the Extruder section and "Open the pellet panel" the live panel.</li>
<li>Watch out: Machine changes the first extruder only; for another extruder the card says so and you change its <code>M201</code>, <code>M203</code> and <code>M566</code> lines in the configuration file.</li>
</ul>
<h4>Nozzle</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/18-setup-nozzle.png" alt="Nozzle" /></p>
<p>Picture 18: the nozzle change guide.</p>
<ul>
<li>What: the firmware does not know the nozzle diameter. The guide takes you through a nozzle change (hot, because the pellet inside is hard when cold) and says what to redo with the new diameter. It keeps the calibrations of each diameter (flow, PID, pressure advance).</li>
<li>Where: part "Nozzle" (picture 18).</li>
<li>How: type the new diameter and the melt temperature and follow the guide.</li>
<li>Watch out: the nozzle is hot while you change it.</li>
</ul>
<h4>Panel layout</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/19-setup-panel-layout.png" alt="Panel layout" /></p>
<p>Picture 19: vertical or horizontal.</p>
<ul>
<li>What: how the pellet scheme of the Tool section is drawn, with the extruder axis vertical or horizontal. It is a choice of the machine and it is saved.</li>
<li>Where: part "Panel layout" (picture 19).</li>
<li>How: press Vertical or Horizontal.</li>
</ul>
<h4>Extruder and flow</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/20-extruder-type-purge-flow.png" alt="Extruder" /></p>
<p>Picture 20: extruder type, purge and flow calibration.</p>
<ul>
<li>What: the extruder type, a purge and the calibration of the flow by weight.</li>
<li>Where: Configure &gt; Extruder and flow (picture 20).</li>
<li>How: see the next three functions.</li>
</ul>
<h4>Extruder type</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/22-extruder-filament-type.png" alt="Filament type" /></p>
<p>Picture 22: with Filament chosen the Extruder zones entry is gone and the flow guide talks about filament.</p>
<ul>
<li>What: the type is a choice of each tool, so one machine can have a pellet tool and a filament tool. Pellets (the default) shows the pellet scheme in Tool and the Extruder zones page for that tool. Filament shows the filament panel instead, hides Extruder zones and calibrates the flow with filament.</li>
<li>Where: the Tool section says the type of the tool you are looking at, with a Change button; the setting itself is at the top of the Extruder and flow section (picture 20 and 22). With more than one tool, a Tool selector under the page header chooses which tool the page works on (by default the one the machine has now).</li>
<li>How: choose the tool, then press Pellets or Filament (technician).</li>
</ul>
<h4>Purge</h4>
<ul>
<li>What: pushes plastic out of the nozzle: when starting, when changing material or to clean.</li>
<li>Where: Extruder and flow section (picture 20).</li>
<li>How: type the length and the speed and press Purge, then press again to confirm. Collect what comes out with tweezers (it is hot).</li>
<li>Watch out: the nozzle must be at temperature.</li>
</ul>
<h4>Calibrate the flow (by weight)</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/21-extruder-flow-result.png" alt="Flow calculation" /></p>
<p>Picture 21: the calculation after typing the weight.</p>
<ul>
<li>What: the slicer computes the extrusion for a given filament diameter; you extrude a length, weigh what comes out and the page computes the new steps per mm (M92 E).</li>
<li>Where: Extruder and flow section (picture 20 and 21).</li>
<li>How: 1. Preheat the material and purge until it comes out evenly. 2. Choose the material, the diameter used in the slicer, the length and the speed and press "Extrude to weigh"; collect everything that comes out. 3. Weigh it (ideally with a 0.01 g scale) and type the weight: the page shows the expected weight, the measured one, the percentage and the new value. 4. "Apply now" uses it until the mode changes; "Save to modefff.g" keeps it (with a <code>.bak</code> copy).</li>
<li>Watch out: if the result is very different from the expected one, check the weight, the diameter and that you collected everything before changing anything.</li>
</ul>
<h4>PID</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/23-pid-model.png" alt="PID model" /></p>
<p>Picture 23: the model of a heater.</p>
<ul>
<li>What: the PID calibration (M303) of each heater: it heats and cools several times to learn the heater response, with a chart of temperature and power sampled by the service. It also shows the model the board has now.</li>
<li>Where: Configure &gt; PID (picture 23).</li>
<li>How: choose the heater (Bed or a nozzle zone), type the temperature and press "Calibrate...". "Save to modefff.g" replaces the M307 line of that heater (with a <code>.bak</code> copy); "Read again" asks the board again.</li>
<li>Watch out: it heats and cools the machine for several minutes; never run it unattended. While it lasts the status light marks an active risk.</li>
</ul>
<h4>Heater analysis</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPrinting/main/img/24-pid-values-and-calcs.png" alt="PID values" /></p>
<p>Picture 24: the PID values and the calculations with them.</p>
<ul>
<li>What: "How it is and how it works" rates the model (for example Good) and lists the board values (heating, cooling, exponent, dead time, maximum power, voltage), the PID values with what each means, the limit and the sensor, and calculations with the target: the maximum at full power, the power to hold, the time to get there and the margin to the limit. A table lists all the heaters at a glance.</li>
<li>Where: PID section, below the model (picture 24).</li>
<li>How: read only.</li>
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
<td>Active mode</td>
<td>Laser / CNC / FFF</td>
<td>per machine</td>
<td>Printing pages off outside FFF</td>
</tr>
<tr>
<td>Extruder type (of each tool)</td>
<td>Pellets or Filament</td>
<td>Pellets</td>
<td>Filament hides the pellet scheme and Extruder zones of that tool</td>
</tr>
<tr>
<td>Zones (heater + sensor)</td>
<td>Heater and sensor per pellet zone</td>
<td>from <code>modefff.g</code></td>
<td>Wrong sensor: thermal runaway or no heat</td>
</tr>
<tr>
<td>Zone steps</td>
<td>°C colder than the nozzle</td>
<td>per material</td>
<td>Equal or hotter inlet: jams the throat</td>
</tr>
<tr>
<td>Pellet flow, nozzle diameter</td>
<td>Extrusion calibration</td>
<td>by weight</td>
<td>Under or over extrusion</td>
</tr>
<tr>
<td>PID values</td>
<td>Heater loop</td>
<td>from M303</td>
<td>Oscillation or overshoot</td>
</tr>
</tbody>
</table>
<p>Files written: <code>sys/modefff.g</code> (backup <code>.bak-&lt;stamp&gt;</code>), <code>0:/sys/workshop/config/printing.json</code> (profiles, steps, feeding, panel layout, extruder type, nozzle profiles).</p>
<h2>5. Roles</h2>
<p>Viewing: any role. Heating, tests, preheat, fan changes, loading material, pausing / resuming / cancelling the job, Z baby-stepping and the speed and flow factors: operator or technician; changes to the configuration (zones, feeding, extruder type, flow, PID) and allowing cold extrusion: technician or admin. Without users: admin.</p>
<h2>6. API operations used</h2>
<p><code>jobs.preview</code>, <code>pid.trace</code>, <code>risk.start</code>, <code>risk.end</code> (marks hot operations as risk for the status light), <code>activity.log</code>, <code>view.heartbeat</code>, <code>settings.*</code>.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>Printing pages are grey or off: the machine is not in FFF mode; use the mode button of the Control bar or the Machine plugin.</li>
<li>"Z not homed": home the machine first.</li>
<li>After saving the configuration the board does not use it: reload FFF mode (the page says so).</li>
<li>PID chart empty: the process <code>pid_trace</code> rests when Printing is stopped.</li>
<li>No pellet scheme in Tool: the extruder type is Filament (Extruder and flow section).</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Medium (heats; edits the mode files)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li><code>modefff.g</code>, <code>select*.g</code> and <code>printing.json</code> through a preview and a <code>.bak</code> copy</li>
<li>its PID and pellet settings under <code>0:/sys/workshop/</code></li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>Heating tests and PID tuning ask for a double tap and stay off unless you start them.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Made for pellet extruders by default; for a filament extruder, set the extruder type to Filament in the Extruder and flow section (it hides the pellet scheme and Extruder zones). The nozzle diameter is not known by the firmware; heater tests and PID heat the machine: do them with someone present.</p>
`;export{e as default};