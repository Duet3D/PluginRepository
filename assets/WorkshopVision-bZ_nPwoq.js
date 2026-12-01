var e=`<h1>WorkshopVision (Vision)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopVision/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Vision</code> ("Vision (camera)"). Measures with the bridge camera: finds parts, holes and circles, shows dimensions over the video, keeps a library of known parts, compares the bed before and after cutting, aligns a design with 2 marks and cuts on top of them, calibrates the camera (pixels to millimetres), and watches for fire and smoke during laser jobs. It has its own backend (<code>vision.py</code>, OpenCV, port 8095) and depends on the System service.</p>
<p>Version documented: 2.11.x on DWC 3.6.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running. 2. OpenCV on the Pi (shown in the page header chip "OpenCV 5.0.0"; the pre-install check warns if missing). DSF downloads <code>opencv-python-headless==5.0.0.93</code>, <code>numpy==2.5.4</code> and <code>dsf-python==3.6.0</code> from PyPI (pypi.org) into the plugin's own venv when you install it: the Pi needs Internet for that step only (a few minutes) and nothing is downloaded while the plugin runs. To install offline, stage the wheels of those three packages in a local pip cache first. 3. A camera calibrated for the bed (chip "calibrada + altura"). 4. Port 8095 free. 5. Camera relay running (shared with Camera and Workbench).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. Stop nothing: DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopVision-&lt;ver&gt;.zip</code> (it has a backend; its Python dependencies are installed by DSF). Start. 3. Reload DWC; <em>Plugins &gt; Vision (camera)</em> appears. 4. Verify: header chips "OpenCV &lt;ver&gt;", fps, "camera without image" (orange) or "calibrated + height" (green), switch "In Work zones: Yes" and the start-up chip (it counts what is still to do, for example "1 step pending" until everything is set up) and the version chip ("v2.11.0").</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Vision (camera)" (side menu: Plugins &gt; Vision). Its side bar has three groups: "Measure" (Step by step, Detect and measure, Live, Saved parts), "Job" (Before and after, Cut on marks) and "Camera" (Calibrate the camera (guided), Calibrate, Settings). Names show when the bar is open, icons only when collapsed with the double arrow; "Pin" keeps the bar open when you choose a section. The camera image is at the left and the card of the chosen tool at the right. Red rectangles mark the control described.</p>
<h3>Page header</h3>
<h4>Engine, speed and calibration chips</h4>
<ul>
<li>What: the version of the plugin ("v2.11.0"), "OpenCV 5.0.0" (the detection engine), the frames per second of the camera ("18 fps"), "calibrated + height" or "camera without image" and, when something is missing, the start-up chip "N steps pending" (press it to see each step).</li>
<li>Where: header, right (any picture).</li>
<li>How: read only.</li>
</ul>
<h4>In Work zones switch</h4>
<ul>
<li>What: shows or hides the camera video under the map of the work zones (Workbench / Zones), aligned with the calibration; it follows the gantry in Y and Z.</li>
<li>Where: green switch "In Work zones" at the right of the header (red rectangle, picture 1).</li>
<li>How: press the switch.</li>
<li>Watch out: it needs the camera calibrated.</li>
</ul>
<h3>Measure</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/01-detect-and-measure-image-source.png" alt="Detect and measure" /></p>
<p>Picture 1: Detect and measure: the video with rulers in bed millimetres, the card "Image to measure" and the card "Detections" (red rectangles).</p>
<h4>Image to measure: Live video or Measuring photo</h4>
<ul>
<li>What: "Live video" is quick for looking and aiming (the resolution is the camera's own image profile); "Measuring photo" is precise: the camera switches to 2048x1536 for a few seconds. The line "gantry at Y321.3 Z7.5" says where the camera is.</li>
<li>Where: card "Image to measure" (red rectangle, picture 1).</li>
<li>How: press one of the two buttons; then analyze the image.</li>
<li>Watch out: the measuring photo changes the camera mode for a few seconds.</li>
</ul>
<h4>Detections list and filters</h4>
<ul>
<li>What: the parts and holes found in the image ("4 found"): chips All, Part, Hole; each card shows size, position X Y, rotation, shape, area and perimeter (for example "Part 1: 49.8x37.3, X 340 Y 412.5, rotation 89.87 deg"). Detections also appear in the Workbench map, layer Vision.</li>
<li>Where: card "Detections" (picture 1 and picture 2).</li>
<li>How: press a chip to filter; tap a detection (here or on the image) to see its actions (set as mark A / B, save as part...).</li>
</ul>
<h4>Height of what you measure</h4>
<ul>
<li>What: the camera measures on the plane of the bed, so a tall object looks bigger; type the height of the part you measure (for example the rim of a glass).</li>
<li>Where: field at the top of "Detections" (picture 2).</li>
<li>How: type the height in mm.</li>
</ul>
<h4>Dimensions and Dimensions report</h4>
<ul>
<li>What: the toggle "Dimensions: Yes" shows the dimensions on the image; "Dimensions report" downloads a table (CSV, for a spreadsheet) with the part and each hole: position on the machine, position from the bottom-left corner of the part, diameter and roundness (see "Files this page writes").</li>
<li>Where: two buttons in "Detections" (red rectangle, picture 1).</li>
<li>How: press the toggle or the report button.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/02-detections-and-see-live.png" alt="Detections" /></p>
<p>Picture 2: the detections list, "See live" under the image and the dimension buttons (red rectangles).</p>
<h4>Image bar and See live</h4>
<ul>
<li>What: under the video a bar says "Image from &lt;time&gt; - 800x600" (the time of the analyzed image); "See live" goes back to the live video.</li>
<li>Where: bottom left of the image (red rectangle, picture 2).</li>
<li>How: press "See live".</li>
</ul>
<h4>Tool bar of the image</h4>
<ul>
<li>What: under the video: View / Measure / Area / Zone / Move tools, zoom, view, grid, ruler, "Find", head, Live, Analyze, Save, Settings and Full screen; a footer shows the size, analysis time and scale (for example "8 px/mm, 1 px = 0.13 mm") and what is searched (Part, Holes).</li>
<li>Where: below the image.</li>
<li>How: choose a tool and press Analyze; tap a detection.</li>
</ul>
<h4>Advanced: detection parameters</h4>
<ul>
<li>What: separation, sensitivity and minimum sizes of the detection.</li>
<li>Where: fold "Advanced: detection parameters" under the detections.</li>
<li>How: unfold it and change one value at a time.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/03-step-by-step.png" alt="Step by step" /></p>
<p>Picture 3: Step by step with "Done" and "Start over" (red rectangles).</p>
<h4>Step by step (guided)</h4>
<ul>
<li>What: the guided path: 1 put the material on the bed (flat, bed clear around it; if the camera is not calibrated, calibrate first), 2 choose the image, 3 detect the part, 4 tap the part in the image, 5 use it.</li>
<li>Where: Step by step (picture 3).</li>
<li>How: 1. Press "Done" in step 1. 2. Follow each step. 3. Press "Start over" to restart.</li>
</ul>
<h4>Live detection</h4>
<ul>
<li>What: continuous detection on the live video (the fps in the header).</li>
<li>Where: entry "Live" of the side bar.</li>
<li>How: press it to see the detections follow the video.</li>
<li>Watch out: video running.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/04-saved-parts.png" alt="Saved parts" /></p>
<p>Picture 4: "Save a part" with "Analyze" and "Saved parts" with its option (red rectangles).</p>
<h4>Save a part</h4>
<ul>
<li>What: analyze the image and tap a part (or a rectangle) to choose it; its shape and sizes are saved and afterwards it is marked with its name every time it shows in the image.</li>
<li>Where: card "Save a part" (picture 4).</li>
<li>How: 1. Press "Analyze". 2. Tap the part. 3. Give it a name and save.</li>
</ul>
<h4>Saved parts and recognition</h4>
<ul>
<li>What: the list of saved parts and the option "Recognize them by themselves in the image (star name)".</li>
<li>Where: card "Saved parts" (picture 4; "There are no saved parts yet.").</li>
<li>How: tick or untick the option.</li>
</ul>
<h3>Job</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/05-before-and-after.png" alt="Before and after" /></p>
<p>Picture 5: "Before photo" (red rectangle).</p>
<h4>Before and after</h4>
<ul>
<li>What: compares the bed before and after cutting: 1) before cutting, with the camera looking at the part, press "Before photo"; 2) after the cut, WITHOUT moving the camera, press "Compare". What changed shows in red: what was cut, what moved or what was left half-done. Useful to see at a glance whether a part was not cut through.</li>
<li>Where: Before and after (picture 5).</li>
<li>How: 1. Press "Before photo". 2. Cut. 3. Press "Compare" (it appears after the first photo).</li>
<li>Watch out: do not move the camera between the two photos.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/06-cut-on-marks.png" alt="Cut on marks" /></p>
<p>Picture 6: "Cut on marks": the four fields of the two marks (red rectangle).</p>
<h4>Cut on marks</h4>
<ul>
<li>What: aligns the design with 2 marks on an already printed or moved part and cuts on top. 1) Put two marks (circles or crosses) far apart in your design and note where they are (fields Mark A / Mark B in the design, X and Y; defaults A 0,0 and B 100,0). 2) Analyze the image, tap each detected mark and choose Mark A / Mark B in its actions. 3) Use the origin in Zones and, if the part is rotated, apply the rotation before cutting. The card says "Mark A on the machine: not chosen - Mark B: not chosen" until you choose them.</li>
<li>Where: Cut on marks (picture 6).</li>
<li>How: type the design coordinates of both marks, then choose them on the image.</li>
<li>Watch out: check the rotation before cutting.</li>
</ul>
<h3>Camera</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/07-guided-calibration.png" alt="Guided calibration" /></p>
<p>Picture 7: "Calibrate the camera (guided)": five steps (red rectangles on "Refresh" and "Start over").</p>
<h4>Calibrate the camera (guided)</h4>
<ul>
<li>What: calibrates the camera in five steps with the marker sheet: 1 check the image (here "The camera is not sending an image" because the image was not ready), 2 put the sheet with the 4 markers on the bed, flat and in view, with the camera above it (machine still and axes homed), 3 take the photo of the sheet, 4 calibrate, 5 save.</li>
<li>Where: Camera &gt; "Calibrate the camera (guided)" (picture 7).</li>
<li>How: 1. Press "Refresh" if the image is missing. 2. Follow the steps in order. 3. "Start over" restarts.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/08-calibration-assistant-methods.png" alt="Calibration assistant" /></p>
<p>Picture 8: "Calibration assistant": the method buttons (red rectangles).</p>
<h4>Calibrate: choose a method</h4>
<ul>
<li>What: the advanced calibration assistant. With the laser: "Laser crosses" (the easiest, nothing to print). Without laser: "A4 sheet" (nothing to print) or "Chessboard" (the most accurate by hand; it corrects the lens); also "ArUco" markers or "Points by hand".</li>
<li>Where: Camera &gt; Calibrate, step "Choose a method and calibrate" (picture 8).</li>
<li>How: press the method and follow its steps.</li>
<li>Watch out: "Laser crosses" FIRES THE LASER and moves the gantry; not run.</li>
</ul>
<h4>Second height and Check</h4>
<ul>
<li>What: "Second height": to measure and take photos at any Z, calibrate again with the gantry 50 mm or more higher or lower (the laser crosses do it on their own). "Check": measure something of known size in Detect and measure: the difference is the real error; the button "Go to Detect and measure" jumps there.</li>
<li>Where: steps 3 and 4 of the assistant (picture 8).</li>
<li>How: calibrate at the second height, then measure a ruler.</li>
</ul>
<h3>Settings</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/09-settings-processing-and-fire-watch.png" alt="Settings" /></p>
<p>Picture 9: the Settings cards "Camera processing" and "Fire and smoke watch" (red rectangles).</p>
<h4>Camera processing</h4>
<ul>
<li>What: switch "Processing the camera (automatic mode)": the service receives images only when needed. Off: it does not receive frames, makes no timelapse and does not watch the camera, even with Vision, Camera or Workbench open; the same switch turns it back on.</li>
<li>Where: card "Camera processing" (red rectangle, picture 9).</li>
<li>How: press the switch.</li>
<li>Watch out: turning it off also stops the timelapse and the fire watch.</li>
</ul>
<h4>Fire and smoke watch</h4>
<ul>
<li>What: switch "Watch during laser jobs": while a laser job runs the camera looks at the bed about twice per second; a flame or dense smoke for a few seconds is logged in Activity, notified to the phone and, after a countdown that can be cancelled, does what you choose in "On detection": "Just warn", "Pause the job" (default once you switch the watch on) or "Emergency stop". A fold "How it works and its limits" explains what it cannot detect.</li>
<li>Where: card "Fire and smoke watch" (red rectangles, picture 9).</li>
<li>How: 1. Turn the switch on. 2. Choose the action. 3. Read "How it works and its limits".</li>
<li>Watch out: it is an aid, not a fire protection system. Technician role.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopVision/main/img/10-settings-sensitivity-and-exposure.png" alt="Sensitivity and exposure" /></p>
<p>Picture 10: sensitivity, the last detection and the photo exposure (red rectangles).</p>
<h4>Sensitivity</h4>
<ul>
<li>What: Low, Medium (default) or High. High warns earlier (smaller flame, less time) but may be fooled by materials that glow when cut; low needs a bigger flame and more time. Below it the page shows the last detection with its photo.</li>
<li>Where: card "Fire and smoke watch", below the action (red rectangle, picture 10).</li>
<li>How: press one of the three buttons.</li>
</ul>
<h4>Where the camera is mounted</h4>
<ul>
<li>What: "On the gantry (follows Y and Z)" or "On the carriage (follows X, Y and Z)": how the image moves with the machine.</li>
<li>Where: card at the top of the middle column (picture 9).</li>
<li>How: choose the one that matches your machine.</li>
<li>Watch out: a wrong choice makes the map and the measures wrong.</li>
</ul>
<h4>Measuring photos</h4>
<ul>
<li>What: measuring photo size (here 2048x1536, the maximum), minimum Z for photos (60 mm), mosaic overlap (0 to 0.5) and unused border (0 to 0.2), with its Save button. Calibration is per resolution: if you change the measuring photo resolution, calibrate again.</li>
<li>Where: card "Measuring photos" (picture 9, middle column).</li>
<li>How: 1. Change the values. 2. Press "Save".</li>
</ul>
<h4>Photo exposure</h4>
<ul>
<li>What: Automatic, "Adjust by itself" (default: it checks the photo and, if it comes out burnt or dark, corrects and takes another, up to 3 times; best with white or shiny material), Compensate or Manual; fields "Starting level" and "Target brightness" (0 to 255, here 115); Save. The surveillance video stays automatic.</li>
<li>Where: card "Photo exposure" (red rectangle, picture 10).</li>
<li>How: choose the mode and the values, press "Save".</li>
</ul>
<h4>Light for the photo, Camera and Work zones map</h4>
<ul>
<li>What: "Light for the photo" (only when the Lights plugin is installed): choose which lights turn on only during the photo (the usual work light; extra zones of Lights appear here). "Camera": which camera Vision looks at, chosen from the list of cameras of the system (only the ones the relay serves; the main one by default). The same camera is the video of the camera layer of the work zones map. "Work zones map": the video shows under the map (its opacity is chosen on the map itself, in Layers, and is kept per screen).</li>
<li>Where: right column of Settings ("Camera" and "Work zones map": picture 9, right; "Work zones map": picture 10, top right).</li>
<li>How: change the value and press its "Save".</li>
<li>Watch out: the camera is read by the system, not by the browser.</li>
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
<td>Processing the camera</td>
<td>Service receives frames</td>
<td>automatic</td>
<td>Off: no timelapse, no fire watch</td>
</tr>
<tr>
<td>Watch fire and smoke during laser</td>
<td>2 looks per second while lasing</td>
<td>No (off until you switch it on)</td>
<td>Off: no automatic fire warning</td>
</tr>
<tr>
<td>On detection</td>
<td>Only warn / pause the job / emergency stop</td>
<td>Pause the job</td>
<td>Emergency stop on a false alarm kills a job</td>
</tr>
<tr>
<td>Sensitivity</td>
<td>Low / Medium / High</td>
<td>Medium</td>
<td>High: false alarms on bright material</td>
</tr>
<tr>
<td>Measurement photo resolution</td>
<td>Pixels</td>
<td>2048x1536</td>
<td>Changing it needs a new calibration</td>
</tr>
<tr>
<td>Minimum Z for photos</td>
<td>Head height limit for mosaic photos</td>
<td>60 mm</td>
<td>Too low: head too near the part</td>
</tr>
<tr>
<td>Exposure</td>
<td>Photo exposure mode</td>
<td>Adjust by itself, 115</td>
<td>Burnt photo: wrong measures</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>The backend (port 8095) asks the service who is calling (<code>vision_access.py</code>): GET reads need operator or a viewer with "camera for viewers"; a picture without headers may use the day key; POSTs need operator or technician; saving calibration and settings: technician. Without users: the Pi itself is not limited, the network can only read (every POST answers <code>first_admin_required</code>) until the first administrator exists, unless the roles were switched off on purpose. A fire-watch action "pause" or "emergency stop" acts on the machine.</p>
<h2>6. API operations used</h2>
<p>Vision's own HTTP on :8095 (<code>vision.get</code>, <code>vision.post</code> through the service client), <code>lights.get</code>, <code>modules.set</code> (processing switch), <code>machine.workarea.save</code>, <code>camera.*</code>. Machine v2 uses <code>vision.measure</code> for camera verification (not available yet).</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>"camera without image": the camera is off or the relay is stopped; check Camera and the service.</li>
<li>Header says OpenCV missing: install <code>opencv-python-headless</code> for the Pi's Python (preflight warns).</li>
<li>Measures off by size: enter the height of what you measure, or calibrate the second height.</li>
<li>Calibration lost after changing resolution: calibrate again.</li>
<li>Port 8095 busy: another process uses it; see preflight.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>High (own Python process; fire watch can pause a job or send an emergency stop)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions</strong> (DSF shows them and you approve them when you install; the zip asks for nothing else):</p>
<table>
<thead>
<tr>
<th>Permission</th>
<th>What it lets the plugin do</th>
<th>Where the code uses it</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>commandExecution</code></td>
<td>send G-code to the board</td>
<td><code>dsf/dsf_io.py</code> (<code>CommandConnection</code>): the G-code of a fire-watch action (pause <code>M25</code>, <code>M112</code>) and of the calibration photos</td>
</tr>
<tr>
<td><code>objectModelRead</code></td>
<td>read the state of the machine</td>
<td><code>dsf/dsf_io.py</code> (one <code>SubscribeConnection</code> in patch mode with a filter list): job, mode, laser</td>
</tr>
<tr>
<td><code>networkAccess</code></td>
<td>open network connections (notices, the meter, the camera, the service API)</td>
<td>listens on port 8095 (<code>WORKSHOP_VISION_BIND</code>, default all interfaces: <code>dsf/vision.py</code> <code>BIND</code> / <code>PORT</code>); connects to the camera relay <code>127.0.0.1:8090</code> and <code>127.0.0.1:8090/key</code> (<code>dsf/vision.py</code>), to DSF and the service on <code>127.0.0.1</code> for roles (<code>dsf/vision.py</code>, <code>dsf/dsf_io.py</code>), and to the cameras you configure on your LAN (<code>dsf/vision.py</code>, <code>dsf/direct_camera.py</code>). No Internet host</td>
</tr>
<tr>
<td><code>fileSystemAccess</code></td>
<td>read and write files outside the DSF folders (keys, camera files)</td>
<td>reads and writes <code>0:/sys/workshop/config/vision.json</code>, <code>data/vision-bed.json</code>, <code>data/vision-fire-log.jsonl</code> and <code>data/vision-fire/</code> (fire-watch photos), reads <code>config/laser.json</code> (<code>dsf/vision.py</code>, <code>dsf/fire_watch.py</code>, <code>dsf/laser_calibration.py</code>) and reads <code>/opt/dsf/conf/workshop-api-token</code> (<code>dsf/dsf_io.py</code>). Not measured with the permission probe (only the service was): unverified whether a narrower DSF permission would cover them</td>
</tr>
</tbody>
</table>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Runs a program on the Pi:</strong> <code>vision.py</code> as the <code>dsf</code> user (restarted by DSF if it stops).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>its settings, bed photos and calibration under <code>0:/sys/workshop/</code></li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li><strong>Downloads from the Internet when you install it:</strong> DSF fetches <code>opencv-python-headless</code>, <code>numpy</code> and <code>dsf-python</code> from PyPI (pypi.org) into the private venv <code>/opt/dsf/plugins/WorkshopVision/venv</code>, with the exact versions pinned in <code>plugin.json</code>. This happens only at install time and takes a few minutes; nothing is downloaded while the plugin runs. To install without Internet on the Pi, put the wheels of those three packages in a local pip cache or index first</li>
<li>port 8095 (all interfaces by default; <code>WORKSHOP_VISION_BIND=127.0.0.1</code> keeps it on the Pi)</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>The fire and smoke watch is a help, NOT a safety system. With no users, the network can only look on port 8095: calibration, photos and fire-watch answers are refused until the first administrator exists (the Pi itself is not limited).</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Measures on the bed plane (tall objects need the height); fire watch is an aid, not a certified detector and never replaces being present; Vision has no <code>/measure</code> for Machine v2 yet; stops with the plugin (and its backend rests when stopped).</p>
<h2>Files this page writes</h2>
<p>Every file is named <code>&lt;name&gt;-&lt;YYYYMMDD-HHMMSS&gt;.&lt;extension&gt;</code> (local time of the browser). None of them is read back by the page.</p>
<p><strong>Dimensions report (<code>workshop-vision-dimensions-...csv</code>).</strong> UTF-8 with a byte order mark, comma separated, lines end with CRLF (a spreadsheet whose list separator is <code>;</code> opens it in one column: use its text import, Data, From text/CSV).
The first row holds the column keys, always in English. A number carries no unit and uses a dot; an empty cell means no value. One row for the part and one per hole, in the order along the part.</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>element</code></td>
<td><code>part</code> or <code>hole</code></td>
</tr>
<tr>
<td><code>number</code></td>
<td>Number of the hole (1, 2...); empty for the part</td>
</tr>
<tr>
<td><code>machine_x_mm</code>, <code>machine_y_mm</code></td>
<td>Bottom-left corner of the part, or centre of the hole, in mm of the machine</td>
</tr>
<tr>
<td><code>along_mm</code>, <code>across_mm</code></td>
<td>Position from the bottom-left corner of the part along its two sides (0 and 0 for the part)</td>
</tr>
<tr>
<td><code>diameter_mm</code>, <code>roundness</code></td>
<td>Of the hole (roundness 1 is a perfect circle); empty when the camera did not measure it</td>
</tr>
<tr>
<td><code>length_mm</code>, <code>width_mm</code>, <code>rotation_deg</code></td>
<td>Of the part only: the sides of its smallest enclosing rectangle and its rotation</td>
</tr>
</tbody>
</table>
<p><strong>Piece drawing (<code>workshop-vision-piece-&lt;name of the piece&gt;-...svg</code>).</strong> The outline and the holes of a detected piece in an SVG in mm, Y downward, with 0,0 at the top-left corner of the outline; a comment names the piece and says where its bottom-left corner was on the machine.
It is a drawing, not data: it has no envelope.</p>
<p><strong>Camera image (<code>workshop-vision-image-...jpg</code>).</strong> The image shown with what is drawn on it, at its resolution (JPEG). It is a picture, not data: it has no envelope.</p>
`;export{e as default};