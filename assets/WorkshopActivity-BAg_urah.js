var e=`<h1>WorkshopActivity (Activity)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopActivity/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/Activity</code> ("Activity"). What happened on the machine: summary of today / yesterday / 7 days, the full history of events with filters, phone notices (ntfy) with types, quiet hours and a camera photo or clip, and how to register live jobs sent by a program through the G-code bridge. Events are stored by the System service in the database (<code>duet.db</code>, table <code>activity</code>); each stores a message key plus parameters, and the page renders them in its own language.</p>
<p>Version documented: 2.12.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running. 2. For phone notices: the free app ntfy (Android / iOS) and Internet access from the Pi. 3. For photos or clips in notices: the camera relay (Camera plugin).</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopActivity-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. Open <em>Monitor &gt; Activity</em>. 4. Verify: the header shows "N events", "Phone alerts on" and "Last event: ..."; the chip "Attention: N" shows warnings.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Activity" (side menu: Plugins &gt; Activity). Its own side bar has four entries (icons only when collapsed with "&lt;&lt;"): Today, History, Phone alerts, Live jobs.</p>
<h3>Page header</h3>
<h4>Header chips</h4>
<ul>
<li>What: one-line state: the plugin version, "Attention: N" (events that need your look), "N events" (events in the history), "Phone alerts on/off", "Last event" with day and time and, while the first setup is unfinished, "N steps pending".</li>
<li>Where: right side of the page header "Activity" (picture 1, top right).</li>
<li>How: nothing to press.</li>
<li>Watch out: read only.</li>
</ul>
<h4>Pin / collapse the page side bar</h4>
<ul>
<li>What: keeps the four-entry side bar open with "Pin", or collapses it to icons with the double arrow.</li>
<li>Where: top of the page side bar (picture 1, left; picture 2, top-left arrow).</li>
<li>How: press "Pin" or the arrow.</li>
</ul>
<h3>Today</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopActivity/main/img/01-today-summary.png" alt="Today" /></p>
<p>Picture 1: "Summary" card: period buttons, tiles, the finished jobs list and below it the failures list.</p>
<h4>Summary of a period</h4>
<ul>
<li>What: counters for the chosen period: Jobs started, Finished, Cancelled, Job time, Energy of the jobs, Errors (red), Emergency stops, Machine warnings (orange).</li>
<li>Where: Today &gt; card "Summary" (picture 1).</li>
<li>How: 1. Press "Today", "Yesterday" or "7 days". 2. Press "Refresh" to read again.</li>
<li>Watch out: firmware messages are not translated.</li>
</ul>
<h4>Finished or cancelled jobs list</h4>
<ul>
<li>What: each job of the period with time, mode, duration and energy (kWh).</li>
<li>Where: below the tiles (picture 1).</li>
<li>How: scroll the list.</li>
</ul>
<h4>Failures and emergency stops list</h4>
<ul>
<li>What: the errors and emergency stops of the period with time and message; repeats are grouped ("(repeated N more times)").</li>
<li>Where: below the jobs list (scroll down in the card).</li>
<li>How: read it; use History to filter further.</li>
</ul>
<h3>History</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopActivity/main/img/02-history-filters.png" alt="History" /></p>
<p>Picture 2: "Activity history": the date-range button, Type, Find, "Hide service restarts", type chips, search box, "Group repeated", "Export CSV" and the table with a Delete link per row.</p>
<h4>Date range, type and Find</h4>
<ul>
<li>What: shows the events of the chosen days (default: the last 7 days) of one type or all.</li>
<li>Where: top row of "Activity history" (picture 2); the date-range button reads "Last 7 d" by default.</li>
<li>How: 1. Press the date-range button and pick the days. 2. Pick "Type" or press a type chip. 3. Press "Find".</li>
</ul>
<h4>Type chips</h4>
<ul>
<li>What: one chip per event type (All, Start, Finished, Warning, Error, Emergency, Mode, Zones, Camera, Config, Service...: only the types that exist in the history) to filter the list.</li>
<li>Where: below the first row (picture 2).</li>
<li>How: press a chip; press "All" to clear.</li>
</ul>
<h4>Hide service restarts</h4>
<ul>
<li>What: hides the rows of the system restarting itself.</li>
<li>Where: right of "Find" (picture 2); on by default.</li>
<li>How: tick or untick.</li>
</ul>
<h4>Search events and Group repeated</h4>
<ul>
<li>What: free-text search in the table; "Group repeated" joins identical consecutive rows.</li>
<li>Where: row under the chips (picture 2).</li>
<li>How: type in "Search events"; tick or untick "Group repeated".</li>
</ul>
<h4>Export CSV</h4>
<ul>
<li>What: downloads the listed events as a CSV file.</li>
<li>Where: button "Export CSV" next to "Group repeated" (picture 2).</li>
<li>How: 1. Set the filters. 2. Press "Export CSV".</li>
<li>Watch out: export before the history cleans old events by age. it downloads a file.</li>
</ul>
<h4>Event table, details and Delete</h4>
<ul>
<li>What: table Time, Type, Description, Duration, kWh; each row also shows the mode and the person that caused it. The "i" icon at the right of a row shows details (who and which role caused it); "Delete" removes that row.</li>
<li>Where: table at the bottom of picture 2.</li>
<li>How: press "i" for details.</li>
<li>Watch out: "Delete" is administrator only (<code>activity.delete</code>) and permanent; not pressed.</li>
</ul>
<h3>Phone alerts</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopActivity/main/img/03-phone-destination.png" alt="Destination" /></p>
<p>Picture 3: top of "Notifications": the Phone switch (top right), Server and Topic (a made-up topic here: yours is like a password), the buttons Save destination / Test / Generate new topic (red rectangle) and the last sent line.</p>
<h4>Phone notifications switch</h4>
<ul>
<li>What: turns notices to the phone (ntfy app, Android/iOS) on or off. Events are always saved in the history.</li>
<li>Where: top right of the "Notifications" card, labelled "Phone" (picture 3).</li>
<li>How: press the switch.</li>
</ul>
<h4>Server and topic: Save destination, Test, Generate new topic</h4>
<ul>
<li>What: the ntfy server (default <a href="https://ntfy.sh/" target="_blank" rel="noopener noreferrer nofollow ugc">https://ntfy.sh</a>) and the topic where notices are sent; "Save destination" stores them, "Test" sends a test notice, "Generate new topic" makes a new random topic.</li>
<li>Where: card "Server / Topic" (picture 3, red rectangle).</li>
<li>How: 1. Install ntfy on the phone. 2. Subscribe to the topic (link "Open / subscribe"). 3. Press "Test". 4. Check "Last sent" says sent.</li>
<li>Watch out: treat the topic as a password: whoever knows it reads your notices; do not share pictures of it. "Test" sends a real notice (operator role); changing the destination is technician or administrator.</li>
</ul>
<h4>Quiet hours</h4>
<ul>
<li>What: a time window ("From", "To") in which notices are not sent; the choice "During those hours" picks what happens. Events are still saved.</li>
<li>Where: card "Quiet hours" (picture 4, top).</li>
<li>How: 1. Set the switch On. 2. Choose From and To. 3. Press "Save hours".</li>
<li>Watch out: it only affects the types marked "Hours"; the emergency stop and fire ignore it unless you mark them.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopActivity/main/img/04-phone-event-types.png" alt="Event types" /></p>
<p>Picture 4: "Quiet hours" and "Which events to notify and how", with the first type cards.</p>
<h4>Notification camera and video length</h4>
<ul>
<li>What: the camera whose photo or video is attached and the video length (5 s). The video arrives as a second silent notice.</li>
<li>Where: top of "Which events to notify and how" (picture 4).</li>
<li>How: pick the camera and the length.</li>
<li>Watch out: with no camera the notice goes without attachment; whether a notice carries a photo or a video is chosen per type in its card (the fire notice goes without one by default).</li>
</ul>
<h4>Per-type card (notify, attachment, priority, hours, test)</h4>
<ul>
<li>What: one card per event type (Job started, Job finished or cancelled, errors, emergency, fire ...): switch to notify, "Test" for that type, Attachment (None, Photo, Clip), Priority, camera and the "Hours" tick (obey quiet hours).</li>
<li>Where: cards below the camera options (picture 4).</li>
<li>How: 1. Use the switch of the type. 2. Choose attachment and priority. 3. Press "Test" to receive an example.</li>
<li>Watch out: too many types means noise. Technician or administrator role.</li>
</ul>
<h3>Live jobs</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopActivity/main/img/05-live-jobs-gcode-lines.png" alt="Live jobs" /></p>
<p>Picture 5: "Log live jobs" with the two lines to paste.</p>
<h4>Log live jobs (Start / End lines)</h4>
<ul>
<li>What: a live job (sent line by line over the network or USB, no file) is not a job for the machine and would not be recorded. Two G-code lines make each live job appear in the history with duration, zone / material, kWh and cost.</li>
<li>Where: side bar &gt; Live jobs (picture 5).</li>
<li>How: 1. In the program that sends the job, open its device settings. 2. Paste <code>M118 P0 S"BRIDGE JOB START Trabajo en vivo"</code> in the Start GCode. 3. Paste <code>M118 P0 S"BRIDGE JOB END"</code> in the End GCode.</li>
<li>Watch out: if you cut a job by hand and End never arrives, the next start closes it as "no end". It also works from any macro or the console.</li>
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
<td>Phone notices on/off</td>
<td>ntfy notices</td>
<td>on here</td>
<td>Off: events only saved</td>
</tr>
<tr>
<td>Server / topic</td>
<td>Where notices go</td>
<td>ntfy.sh + random topic</td>
<td>A shared topic lets others read your notices</td>
</tr>
<tr>
<td>Quiet hours</td>
<td>Hours without notices</td>
<td>off</td>
<td>Missed notices (fire and emergency stop are excepted)</td>
</tr>
<tr>
<td>Types to notify</td>
<td>Per type on/off, sound, schedule</td>
<td>by type</td>
<td>Too many types = noise</td>
</tr>
<tr>
<td>Camera photo/clip</td>
<td>Attach a picture</td>
<td>photo</td>
<td>Needs the camera relay</td>
</tr>
<tr>
<td>Hide service restarts</td>
<td>History filter</td>
<td>on</td>
<td>n/a</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>Viewer: reads summary and history. Operator: can send the test notice. Technician/admin: change topic, hours and types; deleting rows and clearing history is administrator (<code>activity.delete</code>, <code>activity.clear</code>). The history also stores which user and role caused each event.</p>
<h2>6. API operations used</h2>
<p><code>activity.list</code>, <code>activity.summary</code>, <code>activity.delete</code>, <code>activity.clear</code>, <code>activity.log</code>, <code>notifications.get</code>, <code>notifications.type</code>, <code>notifications.mute</code>, <code>notifications.option</code> (also the default camera of the alerts), <code>camera.status</code> (the list of cameras).</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>No phone notices: install ntfy, subscribe to the topic, press "Test".</li>
<li>Too many "Camera" rows: the camera drops off WiFi; check the ESP32-CAM.</li>
<li>A live job is not listed: the program is not sending the Start / End lines (3.4).</li>
<li>Old events: the history cleans itself by age; export CSV first.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Low-medium (phone notices go to an Internet service once YOU turn them on; they are off by default)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>the event history in the service database (7 daily backups kept)</li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li>phone notices use the free service ntfy.sh (or your own server); they need Internet access from the Pi and are OFF until you turn them on</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li><strong>Off by default.</strong> Turning the phone notices on asks you to confirm, because from then on the event texts (and a camera photo or short video, if you choose one) are sent to a third-party server, <code>https://ntfy.sh</code> unless you set your own. Nothing is sent while they are off.</li>
<li>The notice topic works like a password: whoever knows it can read your notices. Keep it private.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Notices need Internet and the ntfy service; the topic is the only protection of the channel; firmware messages are shown as the firmware sends them (English).</p>
`;export{e as default};