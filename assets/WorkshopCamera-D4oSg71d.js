var e=`<h1>WorkshopCamera (Camera and timelapses)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopCamera/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Two things in one plugin: (a) a floating camera viewer available on every DWC page (live video, photo capture with date, job and position, focus helper, flash / light, orientation, camera list, start / stop of the system relay and image profiles) and (b) the page <code>/Plugins/Timelapses</code> ("Timelapses and captures") that records timelapses of jobs or by hand, edits them, and manages videos and photos. Recording and video building are done by the System service (camera relay on port 8090 and <code>ffmpeg</code>; OpenCV is not needed).</p>
<p>Version documented: 2.18.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running (camera relay and timelapse engine; it rests only if Camera, Vision and Workbench are all stopped). 2. <code>ffmpeg</code> on the Pi. 3. One or more cameras with an MJPEG stream (ESP32-CAM <code>http://&lt;ip&gt;:81/stream</code>, or any MJPEG source). Up to 4 cameras. 4. Free space: with less than 2 GB free the system does not record.</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopCamera-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. A camera button appears in the Control bar (side bar, "Camera") and the page "Timelapses and captures" under <em>Plugins</em>. 4. Open the page "Timelapses and captures", section Cameras, and add the camera address there. Without a camera the plugin shows "no camera" help.</li>
</ol>
<h2>3. Functions</h2>
<p>The plugin has two parts: the floating camera viewer (available on every DWC page, opened with the "Camera" button of the Control bar) and the page "Timelapses and captures" (side menu: Plugins &gt; Timelapses and captures). The page side bar has six entries: Live, Library, Studio, Cameras, Image, Storage (see "Page layout" below). Red rectangles mark the control described.</p>
<h3>Floating viewer</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/01-camera-viewer.png" alt="Camera viewer" /></p>
<p>Picture 1: the viewer with its top buttons, the camera selector and the bottom buttons (red rectangles).</p>
<h4>Open and close the viewer</h4>
<ul>
<li>What: shows the live image of a camera in a window over any page.</li>
<li>Where: opened by the button "Camera" of the group "LOCAL" in the Control bar; closed with the cross at the top right of the window (picture 1).</li>
<li>How: 1. Open the Control bar. 2. Press "Camera". 3. Press the cross to close it.</li>
<li>Watch out: it only affects this screen; no process stops. Closing it is the way to stop watching without cutting the camera for others.</li>
</ul>
<h4>Move and resize the window</h4>
<ul>
<li>What: the window can be dragged and resized from the corner handle at the bottom right.</li>
<li>Where: the window (picture 1).</li>
<li>How: drag the window by its top area, or the corner handle.</li>
</ul>
<h4>Camera selector</h4>
<ul>
<li>What: one button per camera ("Main", "Side"); the selected one is blue. When a camera does not answer, the viewer says so and offers Retry.</li>
<li>Where: top centre of the window (red rectangle, picture 1).</li>
<li>How: press a camera name.</li>
</ul>
<h4>Photo mode and live video</h4>
<ul>
<li>What: the badge "PHOTO - every 3 s" means the viewer shows a photo every 3 seconds (light on the network); the play button switches to live video ("LIVE") and back.</li>
<li>Where: round play button at the top left (picture 1, first button).</li>
<li>How: press it once for live video, again to return to photo mode.</li>
<li>Watch out: live video uses more network and CPU of the camera.</li>
</ul>
<h4>Flash</h4>
<ul>
<li>What: turns the workshop light strip on for the camera (the ESP32-CAM has no LED of its own). The yellow colour means it is on.</li>
<li>Where: lightning button at the top left of the window (picture 1, second button, shown only for a camera with a flash).</li>
<li>How: press it to switch the flash on or off. The system remembers it and switches it off by itself when nobody looks at the camera any more (or after 10 minutes), so closing the viewer never leaves it on.</li>
<li>Watch out: it changes the real lights.</li>
</ul>
<h4>Capture a photo</h4>
<ul>
<li>What: saves a photo with the date, the job and the position; it appears in "Captures".</li>
<li>Where: first button of the bottom row (picture 1).</li>
<li>How: press it.</li>
<li>Watch out: it writes a file on the system. A camera that does not go through the system relay cannot be captured.</li>
</ul>
<h4>All cameras (grid)</h4>
<ul>
<li>What: shows all the cameras together.</li>
<li>Where: second button of the bottom row (picture 1).</li>
<li>How: press it, press again to go back.</li>
</ul>
<h4>Zoom in and zoom out</h4>
<ul>
<li>What: digital zoom of the image.</li>
<li>Where: third and fourth buttons of the bottom row, "+" and "-" (picture 1).</li>
<li>How: press them, or use the wheel or a pinch over the image.</li>
</ul>
<h4>Open capture and timelapse</h4>
<ul>
<li>What: opens the page "Timelapses and captures" of this plugin, where a timelapse is started and stopped (section Live, "Record timelapse...").</li>
<li>Where: wide button of the bottom row (picture 1).</li>
<li>How: press it.</li>
<li>Watch out: a timelapse records to the system card and needs more than 2 GB free.</li>
</ul>
<h4>Focus assistant</h4>
<ul>
<li>What: a sharpness meter: turn the lens and the bar rises when the image is sharper; stop at the peak. "Best" keeps the highest value and the restart link clears it. It says "Too dark to focus: turn on the flash" when the image is dark.</li>
<li>Where: button "Focus assistant (sharpness meter)" of the section Image of the page (the focus tool of the section Live leads to it).</li>
<li>How: 1. Press it. 2. Turn the lens slowly. 3. Stop at the peak.</li>
<li>Watch out: it does not work on cameras that do not allow measuring their image.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/02-cameras-sheet-and-orientation.png" alt="Cameras" /></p>
<p>Picture 2: the section Cameras of the page: the list and its buttons (red rectangles).</p>
<h4>Cameras section (list)</h4>
<ul>
<li>What: the list of cameras (the same on every screen; the one shown is per screen) with their address and state ("watching", "at rest - photo in N ms", "not answering for N min"). Any camera with an MJPEG stream works (ESP32-CAM, IP camera, mjpg-streamer, motion).</li>
<li>Where: section Cameras of the page (picture 2).</li>
<li>How: press Cameras in the side bar of the page.</li>
</ul>
<h4>Edit a camera, Add camera and Search cameras</h4>
<ul>
<li>What: "Edit" changes a camera (name, address); "+ Add camera" adds one (up to 4); "Search cameras" looks for cameras on the network.</li>
<li>Where: section Cameras (red rectangles, picture 2).</li>
<li>How: 1. Press the button. 2. Fill or choose. 3. Save, or cancel.</li>
<li>Watch out: Technician role.</li>
</ul>
<h4>System relay: state, Stop relay and Start relay</h4>
<ul>
<li>What: the relay is the process of the system (port 8090) that shares the camera video with every screen and makes the captures and timelapses. Its Stop and Start belong to WorkshopService: the row of the camera relay on the page of the System service, and an optional tile of the control bar. This plugin shows where the video of each camera comes from and offers "Restart the relay" in the help that appears when a camera does not respond.</li>
<li>Where: page of the System service (row of the camera relay); the help of the section Live.</li>
<li>How: 1. Open the page of the System service. 2. Press Stop or Start in the row of the camera relay; stopping asks for a second tap.</li>
<li>Watch out: stopping it cuts the camera for EVERYONE watching it now, on every screen, and no capture or timelapse can be made until it starts again. To stop watching only on your screen, close the viewer. Technician role.</li>
</ul>
<h4>Orientation</h4>
<ul>
<li>What: Auto (uses the Vision calibration, only for the calibrated camera), 0, 90, 180, 270 degrees, Horizontal mirror and Mirror vertically; it applies to this screen only.</li>
<li>Where: "Orientation" in the section Image (picture 3, bottom).</li>
<li>How: press the option you want.</li>
</ul>
<h4>See all</h4>
<ul>
<li>What: "See all" shows every camera together; the profiles and the orientation are in the section Image.</li>
<li>Where: button under the list of the section Cameras (picture 2).</li>
<li>How: press the button.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/03-camera-settings-profiles.png" alt="Profiles" /></p>
<p>Picture 3: the section Image: the profiles and the automatic switch (red rectangles), then the orientation.</p>
<h4>Image profiles</h4>
<ul>
<li>What: Balanced (good and smooth, for everyday), During cut (less exposure: the laser dot does not burn out the image), Detail (more resolution to align or focus, fewer frames per second), Low light (more exposure and gain, some noise; the flash helps more) and Smooth / slow network (small, light image). One shows "suggested now".</li>
<li>Where: section Image (picture 3, top).</li>
<li>How: press a profile to apply it to the camera.</li>
<li>Watch out: it changes the settings of the real camera.</li>
</ul>
<h4>Switch automatically to the suggested profile</h4>
<ul>
<li>What: when ticked, the viewer uses "During cut" while a laser cut runs and "Balanced" the rest of the time.</li>
<li>Where: checkbox under the profiles (red rectangle, picture 3).</li>
<li>How: tick or untick.</li>
</ul>
<h4>Fine tuning</h4>
<ul>
<li>What: finer image values of the camera: resolution, quality and sliders. What you change is saved on top of the chosen profile; choosing a profile clears the fine changes.</li>
<li>Where: bottom of the section Image (not in picture 3).</li>
<li>How: change the values.</li>
</ul>
<h3>Page layout (since 2.12)</h3>
<p>The page <code>/Plugins/Timelapses</code> has a side bar with six sections in three groups, each one a SINGLE card whose parts are sub-sections. The older "Record / Studio / Videos / Captures / Settings" tabs below were folded into them (the sections below keep describing what each part does): Operate = <strong>Live</strong> (capture now, record a timelapse, light, quick image profiles, the 3 s preview photo, "Open the floating viewer") and <strong>Library</strong> (videos and captures); Video quality = <strong>Studio</strong>; Configure = <strong>Cameras</strong>, <strong>Image</strong> (preview, focus assistant, profile chips, orientation, fine tuning) and <strong>Storage</strong> (usage, limits, notices, and the system relay inside the same card). Choosing a section from far down the page scrolls to its start. Saved tab ids migrate (<code>record</code> to Live, <code>videos</code> and <code>captures</code> to Library, <code>settings</code> to Storage). The operator sees Live and Library; the technician sees all six.</p>
<h3>Section: Live (record a timelapse)</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/04-record-timelapse-and-schedule.png" alt="Record" /></p>
<p>Picture 4: the form "Record timelapse" of the section Live, opened with "Record timelapse..." (red rectangles).</p>
<h4>Record timelapse: Start</h4>
<ul>
<li>What: records with the cameras and layout of the form until you press Stop. "When" chooses how it starts: "With every job (starts and ends by itself)", "Now, until I tap Stop" or "Scheduled...". A name is optional.</li>
<li>Where: form "Record timelapse" of the section Live (picture 4).</li>
<li>How: 1. Press "Record timelapse...". 2. Choose "When" and the cameras. 3. Type a name if you want. 4. Press "Start". 5. Stop it later from the same section or from the viewer page.</li>
<li>Watch out: with less than 2 GB free on the system it does not start and stops what is recording.</li>
</ul>
<h4>Schedule</h4>
<ul>
<li>What: with "When" set to "Scheduled...", the system starts and stops by itself, even if you close the page: "Starts" and "Stops" date and time, a name and the button "Schedule". Without a start time it starts now; without a stop time it keeps going until Stop or the maximum duration.</li>
<li>Where: form "Record timelapse" of the section Live.</li>
<li>How: 1. Choose "Scheduled...". 2. Choose the dates. 3. Press "Schedule".</li>
</ul>
<h4>More options</h4>
<ul>
<li>What: the rest of the settings of the recording (date and time on the photos, maximum duration, how the video is built); "Adjust in the Studio" leads to framing, color and delivery.</li>
<li>Where: "More options" in the form (picture 4).</li>
<li>How: unfold it and change the values.</li>
</ul>
<h4>Capture now</h4>
<ul>
<li>What: "Capture all" in the card Actions saves a photo with the date, job and position of the cameras; it shows in the Library.</li>
<li>Where: card Actions of the section Live (right of the picture).</li>
<li>How: press the button.</li>
<li>Watch out: writes a file.</li>
</ul>
<h3>Section: Studio</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/05-studio-preview-and-capture.png" alt="Studio" /></p>
<p>Picture 5: the section Studio: "Preview" and "Capture" (the camera buttons of the preview are marked).</p>
<h4>Preview</h4>
<ul>
<li>What: a real photo of the camera with the framing and colour already applied: what the video will look like. Buttons choose the camera.</li>
<li>Where: "Preview" of the section Studio (red rectangles on the camera buttons, picture 5). "New still" takes another photo.</li>
<li>How: press a camera name.</li>
</ul>
<h4>Capture: interval, ramp, date and time, flicker, keep photos</h4>
<ul>
<li>What: "A still every N s"; "Interval ramp (day to night)"; "Date and time on every still"; "Smooth light flicker"; "Keep the stills for the editor" (a .zip with every still and <code>frames.csv</code> is saved next to the video; it takes space and counts in the video limit).</li>
<li>Where: "Capture" of the section Studio (picture 5).</li>
<li>How: type the interval and tick the options.</li>
</ul>
<h4>Framing, size and slow push</h4>
<ul>
<li>What: crop to a cinema format (aspect ratio), choose the size and add a slow push (zoom) and stabilization.</li>
<li>Where: "Framing" under Capture (picture 5, bottom; scroll for the rest).</li>
<li>How: choose the aspect ratio and the other values.</li>
</ul>
<h4>Presets</h4>
<ul>
<li>What: one tap sets codec, frame, colour and speed: Web 1080p, Cinema 2.39:1, Editor: ProRes, Editor: DNxHR, Vertical 9:16, Quick draft.</li>
<li>Where: "Presets" of the section Studio (scroll down; at the bottom of picture 5).</li>
<li>How: press a preset.</li>
</ul>
<h3>Section: Library (videos and captures)</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/06-videos-list.png" alt="Videos" /></p>
<p>Picture 6: the tab "Videos (3)" of the section Library with the search box (red rectangle).</p>
<h4>Videos list: search, select, view, download, rename, trim, speed</h4>
<ul>
<li>What: searchable list of videos with a checkbox to choose several: name, date, length, size and camera. Each can be viewed, downloaded, renamed, trimmed or sped up (editing creates a NEW video; the original stays). Delete and download are on each item. The names in the picture are sample files.</li>
<li>Where: section Library, tab Videos (picture 6).</li>
<li>How: 1. Search by name. 2. Tick one or several. 3. Press the action you need.</li>
<li>Watch out: delete is permanent.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/07-captures-gallery.png" alt="Captures" /></p>
<p>Picture 7: the tab "Captures (13)" of the section Library with the search box (red rectangle).</p>
<h4>Captures gallery</h4>
<ul>
<li>What: the photos with their date, job and position (name <code>YYYYMMDD-HHMMSS-...</code>) and the camera; tick several to download or delete.</li>
<li>Where: section Library, tab Captures (picture 7).</li>
<li>How: search by name, tick, then press download or delete.</li>
<li>Watch out: delete is permanent.</li>
</ul>
<h3>Sections: Live (recording options) and Storage</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopCamera/main/img/08-settings-recording-video-storage.png" alt="Settings" /></p>
<p>Picture 8: the section Storage: space for the videos, maximum of videos and captures, and the wait before deleting (red rectangles).</p>
<h4>Recording</h4>
<ul>
<li>What: "Timelapse of every job (starts and ends with the job)" on or off; cameras (up to 4); Photos: By time or One per layer (3D printing); one photo every N s; date and time written on each photo; maximum duration (15 min to 24 h, default 12 h): when reached it stops and builds the video; it also stops if less than 2 GB is left free.</li>
<li>Where: form "Record timelapse" of the section Live, "When" and "More options" (picture 4).</li>
<li>How: change the values and press "Save settings" at the bottom of the page.</li>
</ul>
<h4>How the video is built</h4>
<ul>
<li>What: Speed (Slow 10 / Normal 15 / Fast 24 / Very fast 30 frames/s); name and date at the start and its size; smooth light changes; hold still at the end (seconds). One hour of recording gives 360 photos per camera and 24 s of video; with 2 or more cameras the video is a mosaic or alternates.</li>
<li>Where: "More options" of the form "Record timelapse" and the section Studio.</li>
<li>How: choose the values and save.</li>
</ul>
<h4>Where it's stored</h4>
<ul>
<li>What: videos in <code>0:/workshop/camera/timelapse</code> and photos in <code>0:/workshop/camera/captures</code>; the space for the videos (1.5 / 4 / 5 / 8 / 11 GB), the maximum number of videos (10 to 200) and captures (100 to 3000), and how long to notify and wait before deleting the oldest (1 hour to 7 days). Kept items are never deleted automatically.</li>
<li>Where: section Storage (picture 8).</li>
<li>How: choose the limits and save.</li>
<li>Watch out: when a limit is exceeded the oldest items are marked for deletion and a phone notification arrives.</li>
</ul>
<h4>Phone notifications and Save settings</h4>
<ul>
<li>What: a warning when a camera stops answering (lower in the page; whether an alert carries a photo or a video is chosen per type in the Activity page); "Save settings" stores everything in the system for every screen.</li>
<li>Where: bottom of the section Storage (picture 8).</li>
<li>How: tick the options and press "Save settings".</li>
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
<td>Camera address</td>
<td>MJPEG stream URL; changing it cuts the video a few seconds on all screens</td>
<td>per camera</td>
<td>Wrong URL: no image</td>
</tr>
<tr>
<td>Go through the relay</td>
<td>Several screens, captures and timelapse</td>
<td>on</td>
<td>Off: direct, no capture or timelapse</td>
</tr>
<tr>
<td>Photos every N s</td>
<td>Timelapse interval</td>
<td>10 s</td>
<td>Too short fills the disk</td>
</tr>
<tr>
<td>Max duration</td>
<td>Auto stop</td>
<td>12 h</td>
<td>Too long uses space</td>
</tr>
<tr>
<td>Video limits (GB, count)</td>
<td>Old ones get marked for deletion with a phone notice and a grace period; kept ones never deleted</td>
<td>5 GB, 30 videos</td>
<td>Over the limit: oldest marked</td>
</tr>
<tr>
<td>Image profile</td>
<td>Resolution, exposure, gain</td>
<td>Balanced</td>
<td>Laser dot burns the image: use "during cut"</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>Viewer: sees the camera only if "camera for viewers" is on (service Users section); operator: capture, start / stop timelapse; technician: camera list and settings, start / stop of the system relay; admin: all. The relay (8090) asks the service who calls. Without users: open.</p>
<h2>6. API operations used</h2>
<p><code>camera.status</code> (also the list of cameras), <code>camera.service</code>, <code>camera.detect</code>, <code>settings.set</code> (the list of cameras, <code>cameras.json</code>), <code>camera.start</code>, <code>camera.stop</code>, <code>camera.flash</code>, <code>vision.get</code>, plus the relay's own endpoints on port 8090 for the video and captures.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>Black or frozen stream: the camera is off or has no WiFi; changes apply when it returns.</li>
<li>"This camera doesn't go through the system relay: it can't be captured.": enable the relay option in its settings.</li>
<li>Timelapse does not start: less than 2 GB free, or ffmpeg missing (service preflight shows it).</li>
<li>Video never appears: it is built on the system when it ends (a few minutes); see "The system is building a video: it shows up in Videos when it's done.".</li>
<li>Phone notice "will be deleted": keep or download it within the grace period.</li>
<li>The viewer is black on every screen and the camera relay is stopped: press Start in the row of the camera relay on the page of the System service.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Low</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>photos and timelapse videos in <code>0:/workshop/camera/</code> (outside <code>sys/</code> on purpose: they weigh GB)</li>
<li>its profiles in <code>0:/sys/workshop/config/</code></li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li><code>ffmpeg</code> on the Pi (done by the service) for videos</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>The viewer and the relay follow the users of the service: with no users anyone on the network can watch the camera, but only the Pi itself can change the camera settings until the first administrator exists.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Maximum 4 cameras; MJPEG streams only; videos are built on the Pi (CPU); photos from the viewer need the relay.</p>
`;export{e as default};