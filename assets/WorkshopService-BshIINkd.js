var e=`<h1>WorkshopService (System service)</h1>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopService/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.</p>
</blockquote>
<p>WorkshopService is the base of every other workshop plugin. It has two parts: a Python backend that runs on the Raspberry Pi under DSF (central API, database, status LEDs, safety monitors, G-code bridge) and one DWC page, "System service" (<code>/Plugins/WorkshopService</code>). Every other plugin depends on it and is installed after it.</p>
<p>Version documented: 2.65.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>Duet 3 + Raspberry Pi in SBC mode (DSF 3.6). Nothing else is supported (not Duet 2, not without a Pi).</li>
<li>DWC 3.6. The release carries one strict zip, <code>WorkshopService-&lt;ver&gt;-dwc3.6.zip</code>; the DWC 3.7 line is built but not published yet.</li>
<li>DSF 3.6 needs nothing extra for the service.</li>
<li>A login user on the Pi that can write <code>/opt/dsf/plugins</code>, and SSH from your PC with a key.</li>
</ol>
<h2>2. Install (step by step)</h2>
<ol>
<li>Pick the zip that matches your DWC line (this machine: DWC 3.6.3, so <code>-dwc3.6.zip</code>).</li>
<li>From a PC: <code>tools/install.sh --host &lt;pi&gt; --user &lt;login&gt; --version &lt;ver&gt; --zip &lt;zip&gt; --dry-run</code> and read the pre-install check (OK / WARNING / ERROR). Fix every ERROR.</li>
<li>Wait until the machine is idle (the service is down for some seconds: jog, lights and safety monitors rest).</li>
<li>Run the same command without <code>--dry-run</code>. On a first install it runs DSF's <code>PluginManager install</code>, starts the service and puts <code>WorkshopService</code> first in <code>machine.enabledPlugins</code>.</li>
<li>Reload every DWC tab (and the kiosk). Open <em>Plugins &gt; System service</em>.</li>
<li>Check the page: the header chip ("Attention: N") is plausible and Home shows the new version and the new "Running since ..." time.</li>
</ol>
<p>Full details: <code>WorkshopService/docs/INSTALL.md</code>. Alternative: Settings &gt; Plugins &gt; Install (upload the zip) and then Start; the script is preferred because it also gives owner and execute bit.</p>
<h2>3. Functions</h2>
<p>The page is "System service" (side menu: Plugins &gt; System service). Its side bar has eight sections: Home, Control, Diagnostics, Connections, Data and backups, Machine setup, Access and Security. A section with tabs shows them under the side bar title. Access and Security are for administrators; anyone else sees one locked entry, "Administration". Red rectangles mark the control described. Addresses are blurred and every name, key and value in the pictures is an example.</p>
<h3>Page header and banner</h3>
<h4>Health chip</h4>
<ul>
<li>What: the overall state of the service ("Attention: 1" here; it counts what needs a look).</li>
<li>Where: top right of the page header (any picture), next to the chip of your own session ("No roles" while nobody has been created).</li>
<li>How: read only; open Home to see what is pending.</li>
</ul>
<h4>Open mode banner</h4>
<ul>
<li>What: the orange banner "Open mode. No people were created: everybody can do everything." It warns that anyone with access to DWC is an administrator while no people exist.</li>
<li>Where: under the header (any picture).</li>
<li>How: go to Access &gt; People and create the first administrator (see "People" below).</li>
<li>Watch out: creating the first administrator turns the roles on for everybody; have a PIN ready. The owner creates users and PINs.</li>
</ul>
<h3>Home</h3>
<ul>
<li>What: the first thing you see: a state band ("Attention: N", version and uptime), the card "Needs attention" with each notice and a link to where it is solved, the card "Now" (machine state, movement, job in progress, programs connected through the bridge, who you are) and the card "Actions of today" with the main automations (power everything off when the job ends, power off in a while, close the live job, automatic air with the laser).</li>
<li>Where: Home (not pictured: its values change all the time).</li>
<li>How: read it; press the link of a notice to go where it is solved.</li>
</ul>
<h3>Machine setup</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/01-summary-start-up-checklist.png" alt="Machine setup, Status tab" /></p>
<p>Picture 1: the Status tab with the verdict band, the card "What each plugin said the last time", "Refresh" and the first row, "First administrator", with "Create administrator" (red rectangles).</p>
<h4>Verdict band and colour legend</h4>
<ul>
<li>What: the band counts what is left ("5 things to do": plugins ready, plugins with steps left, changes to apply, files to review). The legend says what Green, Yellow, Red and Grey mean.</li>
<li>Where: top of Machine setup &gt; Status (picture 1).</li>
<li>How: read only.</li>
</ul>
<h4>Refresh</h4>
<ul>
<li>What: asks every plugin for its start-up summary again.</li>
<li>Where: top right of the card (red rectangle, picture 1).</li>
<li>How: press "Refresh", then read the list.</li>
</ul>
<h4>Create administrator</h4>
<ul>
<li>What: the first row says nobody exists yet and offers "Create administrator"; the first user becomes the administrator and turns the roles on.</li>
<li>Where: first row of the list (red rectangle, picture 1).</li>
<li>How: press it and follow the dialog, or use Access &gt; People.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/02-summary-ready-list.png" alt="Plugin rows" /></p>
<p>Picture 2: the rest of the list: one row per installed plugin with its state ("Ready" or "N of M steps pending") and the link "What it is and how to use it" (red rectangles).</p>
<h4>Plugin rows</h4>
<ul>
<li>What: one row per installed plugin: its name, what it does and its state: "Ready", "N of M steps pending" or "not known yet" when it never reported. Each plugin keeps its own start-up card on its page; here you see the result and where to go.</li>
<li>Where: picture 2.</li>
<li>How: read the state; press "What it is and how to use it" to unfold the explanation of that row.</li>
</ul>
<h4>Files, Changes and Package</h4>
<ul>
<li>What: the other tabs of Machine setup. Files: the files each plugin keeps on the machine. Changes: changes waiting to be applied. Package: export and import the settings package (page settings, work zones, macros and machine modes); it never includes users, PINs, keys or the database, and imported machine modes go to <code>sys/workshop/imported/</code> to be read, never applied.</li>
<li>Where: tab row of Machine setup (not pictured).</li>
<li>How: open the tab; Export downloads a file.</li>
</ul>
<h3>Control</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/03-processes-and-automations.png" alt="Automations" /></p>
<p>Picture 3: Control &gt; Automations: "When a job ends" and "Only while the laser works" (red rectangles on the shutdown switch, the air switch and the air delay).</p>
<h4>Automations</h4>
<ul>
<li>What: everything the machine does by itself, in cards. "When a job ends": power everything off when the job ends (default NOT armed) and close the live job after a while without activity (15 s, 30 s, 1 min or Never). "Who may move the machine": movement of the machine, with "Advanced / Release time". "Only while the laser works": automatic air with the laser and the air delay when it stops (0 s, 2 s, 5 s, 10 s, 20 s or any value from 0 to 60 s, default 2 s). "Protections": the protection guard, what it does when a protection falls, what it watches and its tolerances. "What the service does by itself": automatic status lights, bed by zones and the camera relay. "Live job". Each row has its switch or buttons and a link "What it is and how to use it".</li>
<li>Where: Control &gt; Automations (picture 3).</li>
<li>How: press the switch or choose a value; read "What it is and how to use it" before changing a row.</li>
<li>Watch out: if "Power everything off when the job ends" is armed, the machine powers off at the end of the next job. The air needs the air macros of the Control bar.</li>
</ul>
<h4>Communication with the Duet</h4>
<ul>
<li>What: through which channel of the Duet the Pi sends its orders (service codes: automatic Aux2 / Aux / SBC, the first free; Jog: SBC or other). The channels that belong to the firmware (HTTP, Telnet, File, Daemon...) cannot be chosen. Normally it is left on automatic.</li>
<li>Where: Control &gt; Communication with the Duet (not pictured).</li>
<li>How: change a channel only if a busy channel delays lights and reads; the page asks to confirm.</li>
</ul>
<h3>Diagnostics</h3>
<h4>Processes</h4>
<ul>
<li>What: "Processes of the service": counters On time, With a notice, Stopped and Resting, a filter (All, Need attention, Stopped) with a search, and the processes grouped (Safety, Machine control, Data and history, Support). Open a group to see each process with its state, last heartbeat and restarts. A process that falls is restarted by itself; a module rests when the plugin that needs it is stopped.</li>
<li>Where: Diagnostics &gt; Processes (not pictured).</li>
<li>How: read only; each process has a mode Auto / Always / Never (safety modules ignore Auto rest: only an explicit Never stops them).</li>
</ul>
<h4>Load on the board and Unclean shutdowns</h4>
<ul>
<li>What: "Load on the board" shows how much the service asks of the Duet. "Unclean shutdowns" shows the black box notice when the last shutdown was not clean: the last data saved, the most probable cause and the last minutes of CPU / memory / temperature, with a way to download the report and to hide the notice.</li>
<li>Where: the other two tabs of Diagnostics (not pictured; the notice appears only when it applies).</li>
<li>How: open the tab.</li>
</ul>
<h3>Connections: G-code bridge</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/04-gcode-bridge-status.png" alt="Bridge status" /></p>
<p>Picture 4: the state band, the card "G-code bridge (Telnet)" and "Machine control" with "Release control" (red rectangle). The address is blurred.</p>
<h4>Bridge state</h4>
<ul>
<li>What: the bridge is for programs that send live G-code over the network (laser / CNC programs, scripts, an ESP32). The state band says "Up to date", the version, the uptime and whether the network needs a key ("Local network - no key"); "Contract" shows the contract the bridge was written for. The card shows the address of the Pi and port 23 and "Restart the bridge" (it cuts the connections; they come back by themselves). When the bridge unit is installed on the Pi, a switch "Bridge running on this Pi" starts or stops it.</li>
<li>Where: top of Connections &gt; G-code bridge (picture 4).</li>
<li>How: "What it is and how to use it" opens the explanation.</li>
<li>Watch out: stopping or restarting the bridge cuts every connected program.</li>
</ul>
<h4>Machine control and Release control</h4>
<ul>
<li>What: only one connection has control (the first that sends an order keeps it); the others only query. The card shows who has it and for how long; "Release control" lets go.</li>
<li>Where: card "Machine control" (red rectangle, picture 4).</li>
<li>How: press "Release control" to free it.</li>
<li>Watch out: it can cut a program in use.</li>
</ul>
<h4>Counters and last hour chart</h4>
<ul>
<li>What: Connected (n / max), Commands, Rejected, Machine response, Traffic, Material lines skipped and Errors; below, the chart "Last hour (per minute)" of queries, orders and rejections (touch a bar to see its minute).</li>
<li>Where: tiles under the control card and the chart (picture 4).</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/05-gcode-bridge-connections.png" alt="Bridge connections" /></p>
<p>Picture 5: "Connections (4)": one row per program with its buttons (red rectangles). Addresses are blurred.</p>
<h4>Connections: Give it control, Release, Trust this IP, Remove trust, Kick, Block</h4>
<ul>
<li>What: one row per program: name (the pencil renames it), time connected, counters and the last command; the badges "Has control" or "Listening", "Trusted" and "saved name". Buttons: "Release" / "Give it control" moves the control; "Trust this IP" puts the address in the trusted list and "Remove trust" takes it out; "Kick" disconnects it; "Block" refuses it.</li>
<li>Where: section "Connections" (picture 5).</li>
<li>How: press the button of the row.</li>
<li>Watch out: Block and Kick cut a working program.</li>
</ul>
<h4>Security and key, Configuration, Activity, Commands and Debug</h4>
<ul>
<li>What: folded sections below the connections. Security and key: trusted IPs and the key (<code>BRIDGE KEY &lt;key&gt;</code>). Configuration: maximum connections (default 8), a single connection with control (exclusive), wait for the board to accept a line, "queries in job", the welcome with help and the lines to paste in the program's device settings. Activity: the log of events. Commands: the commands the bridge received. Debug: the debug log.</li>
<li>Where: below picture 5 (not pictured: they show addresses and the key).</li>
<li>How: press the title of a section to unfold it.</li>
</ul>
<h3>Connections: Received commands</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/06-received-commands.png" alt="Received commands" /></p>
<p>Picture 6: the live log header, counters, period buttons and filters (red rectangles).</p>
<h4>Live log: Pause and Refresh</h4>
<ul>
<li>What: a live record of every API call; "Pause" freezes it and "Refresh" reads it again.</li>
<li>Where: top right of the card (red rectangles, picture 6).</li>
<li>How: press Pause or Refresh.</li>
</ul>
<h4>Counters and period</h4>
<ul>
<li>What: change something, reads, with error and average time; the periods Today, Yesterday, 7 days, 30 days and a date range.</li>
<li>Where: tiles under the title and the first red rectangle (picture 6).</li>
</ul>
<h4>Filters</h4>
<ul>
<li>What: the buttons "Change something", "Readings" and "All" and, under "More filters", the filters by command, how it came through, channel, origin, plugin or page and result, a search and the switch "Errors only".</li>
<li>Where: second red rectangle and "More filters" (picture 6).</li>
<li>How: press a button, open "More filters" and choose.</li>
</ul>
<h4>Command rows</h4>
<ul>
<li>What: each row shows the time, who made it (page, external program, local), the operation, its parameters, the result and the duration.</li>
<li>Where: list under the filters (bottom of picture 6).</li>
</ul>
<h3>Connections: API reference</h3>
<ul>
<li>What: lists every API operation by category (333 operations in this build), described by the service itself, with a search and the buttons All / Only read / Change something.</li>
<li>Where: Connections &gt; API reference (not pictured).</li>
<li>How: open a category to read its operations.</li>
</ul>
<h3>Data and backups</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/07-database-and-backups.png" alt="Backups" /></p>
<p>Picture 7: the Backups tab: "Refresh" and "Back up now" (red rectangles).</p>
<h4>Database</h4>
<ul>
<li>What: the SQLite file <code>/opt/dsf/sd/sys/workshop/duet.db</code>: size, rows, last write, free space on the card and the table list (Activity, Audit log, Received commands, consumption, health...) with rows and first and last date; the chip "Check passed" says the integrity check was good.</li>
<li>Where: Data and backups &gt; Database (not pictured).</li>
<li>How: read it; "Refresh" reads again.</li>
</ul>
<h4>Backups and Back up now</h4>
<ul>
<li>What: one compressed, verified copy each day; the daily and weekly copies kept are set in "Backup settings" (default 7 daily and 4 weekly; the oldest are deleted by age, with a phone warning 7 days before). The tab shows the last backup, the next one, the number of copies with their size and the free space. "Back up now" makes one at once. It does not include the camera photos or videos nor the keys (meter, alerts): those are entered again by hand.</li>
<li>Where: Data and backups &gt; Backups (picture 7).</li>
<li>How: press "Back up now".</li>
<li>Watch out: the note "The database and its backups are on the same card" means that if the card fails both are lost: connect a USB drive and choose "Copy in another place".</li>
</ul>
<h4>Backup settings, saved backups and folder</h4>
<ul>
<li>What: below the card: Automatic backups (switch), Daily and Weekly backups kept, "Copy in another place" (automatic: the USB drive that is connected), "Save the settings" (nothing is saved until you touch it), the list "Saved backups" (a copy you keep is never deleted automatically) and "Where they are kept" with "Change folder".</li>
<li>Where: below picture 7.</li>
</ul>
<h3>Access</h3>
<h4>How access works</h4>
<ul>
<li>What: the diagram on top of every tab of Access: person (name and PIN), base role, profiles, ceiling and result. "Stopping is always allowed", "What nothing allows is denied" and "If something denies, the denial wins"; only the Administrator role administers access.</li>
<li>Where: top of Access (pictures 8, 10 and 11).</li>
</ul>
<h4>People</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/08-users-switched-off.png" alt="People" /></p>
<p>Picture 8: Access &gt; People with no people yet: "There are no people yet", the name and PIN fields and "Create administrator" (red rectangles).</p>
<ul>
<li>What: with no people the service is in open mode: nobody has to identify, everybody is administrator and the camera and Vision are open on the network. The card asks for a name, a PIN and the PIN again, and shows the PIN rules; "Create administrator" creates the first person and turns the roles on. With people, the card "People and groups" lists them (name, role, PIN, reset PIN, close sessions), with a search and the switch People / Groups.</li>
<li>Where: Access &gt; People (picture 8; the list of people is not pictured: it shows names).</li>
<li>How: type the name and the PIN twice and press "Create administrator".</li>
<li>Watch out: write the PIN down: if it is forgotten the users file has to be deleted on the Raspberry to start over. Administrator only.</li>
</ul>
<h4>Profiles, Templates and Who can do what</h4>
<ul>
<li>What: Profiles are named sets of rules (allow or deny) that can be given to people and groups; Templates start a profile from a model; "Who can do what" shows what a person really can do and lets you try a case.</li>
<li>Where: tabs of Access (not pictured).</li>
<li>How: open the tab.</li>
</ul>
<h4>Keys</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/10-api-and-keys.png" alt="Access keys" /></p>
<p>Picture 10: Access &gt; Keys: "Access keys" with "Refresh" and "New key" (red rectangle) and two example keys.</p>
<ul>
<li>What: a key lets an external program (an app, a phone, another computer) use the API with the permissions you choose, without giving it the DWC password. Each service has its own and can be switched off or deleted. The list shows the name, the state, what it can do (for example "Read, Power: 115 operations"), the last use, the expiry (an expired key does not work even if it is on), the creation date and the On switch; "Open" shows the detail, the pencil edits and the bin deletes.</li>
<li>Where: Access &gt; Keys (picture 10).</li>
<li>How: 1. Press "New key". 2. Name the service, choose what it may do and the expiry. 3. Save and copy the key now.</li>
<li>Watch out: a key is like a password; do not share it or its pictures.</li>
</ul>
<h4>Settings: DWC password</h4>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/11-dwc-password.png" alt="DWC password" /></p>
<p>Picture 11: Access &gt; Settings: the two password fields and "Set" (red rectangles).</p>
<ul>
<li>What: shows whether DWC has a password (M551); with one, DWC asks for it when connecting from any screen and the service rejects page requests without a valid session. It is saved in <code>sys/config.g</code> as an <code>M551 P"..."</code> line (that is how RepRapFirmware keeps it: there is no other place) and applies at once. Before every change the service copies <code>config.g</code> to <code>config.g.bak-password-&lt;date&gt;</code> WITHOUT the password (the M551 line is commented out in the copy), so the backups do not pile up old passwords; restoring such a copy leaves DWC without a password. The card checks the new password as you type (10 to 60 characters, no quotes, semicolons, braces or backslashes, not only letters or digits, not common, both entries match). Only an administrator can set or remove it.</li>
<li>Where: Access &gt; Settings (picture 11).</li>
<li>How: 1. Type the password twice. 2. Press "Set".</li>
<li>Watch out: if you forget it DWC will not let you in: log into the system over SSH and delete the M551 line from <code>/opt/dsf/sd/sys/config.g</code>. Without a password anyone on the network controls the machine. The DWC password is a door for casual visitors, not strong security: it is stored as plain text in <code>config.g</code> (readable by whoever can read the SD card or the file area of DWC once logged in) and travels unencrypted over plain HTTP on your network. For real control use the users with PIN of this page (the PIN is stored only as a hash and the roles are applied in the server).</li>
</ul>
<h3>Security</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopService/main/img/09-audit.png" alt="Audit" /></p>
<p>Picture 9: Security &gt; Recorded activity: the period and result filters and the list (red rectangles).</p>
<h4>Recorded activity</h4>
<ul>
<li>What: who did what, from which device: changes, refused attempts and logins. The card shows the verification chain ("Verify now" checks that no row was edited), the recent alerts of the last 30 days (it warns when somebody is refused 8 or more times in 60 s) with a link "See the refusals", and the list with the buttons for the period, "Refused by permission", "Refused or failed" and "Detail", "More filters" (person, group, operation, target, result) and "View" for each row. Read only: nobody can delete it from here, it only cleans itself by age; "Export" saves the range and "Activity settings" sets how long rows are kept.</li>
<li>Where: Security &gt; Recorded activity (picture 9).</li>
<li>How: choose the period and the filters.</li>
</ul>
<h4>Review and Report</h4>
<ul>
<li>What: Review checks the access settings (people, keys, profiles) and lists what to fix; Report summarises it to read or save.</li>
<li>Where: tabs Review and Report of Security (not pictured).</li>
<li>How: open the tab.</li>
</ul>
<h2>4. Settings</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Where</th>
<th>What for</th>
<th>Default</th>
<th>If wrong</th>
</tr>
</thead>
<tbody>
<tr>
<td>Air auto with laser, "turn off after M5"</td>
<td>Control &gt; Automations</td>
<td>Air assist follows M3/M4 and stops after M5</td>
<td>on, 2 s</td>
<td>0 s cuts air at once; too long wastes air</td>
</tr>
<tr>
<td>Shutdown after job</td>
<td>Control &gt; Automations</td>
<td>Powers the machine off at the end</td>
<td>off (NO)</td>
<td>on by mistake powers off after every job</td>
</tr>
<tr>
<td>Process mode Auto/Always/Never</td>
<td>Diagnostics &gt; Processes</td>
<td>Force a module on or off</td>
<td>Auto</td>
<td>Never on a safety module removes protection</td>
</tr>
<tr>
<td>Bridge active, key, trusted IPs, max connections, exclusive</td>
<td>Connections &gt; G-code bridge</td>
<td>Live G-code over Telnet</td>
<td>active, no key, 8, exclusive</td>
<td>see the G-code bridge functions above</td>
</tr>
<tr>
<td>Backups</td>
<td>Data and backups &gt; Backups</td>
<td>Daily backup, retention</td>
<td>on</td>
<td>Without it a card failure loses history</td>
</tr>
<tr>
<td>Users / roles</td>
<td>Access &gt; People</td>
<td>PIN login</td>
<td>off</td>
<td>off = everybody admin</td>
</tr>
<tr>
<td>Duet channel for service codes / Jog</td>
<td>Control &gt; Communication with the Duet</td>
<td>Which channel carries service G-code</td>
<td>automatic</td>
<td>A busy channel delays lights and reads</td>
</tr>
</tbody>
</table>
<p>Settings live outside the plugin folder: <code>0:/sys/workshop/config/service.json</code>, <code>/opt/dsf/conf/workshop-secrets.json</code>, <code>/opt/dsf/conf/workshop-users.json</code> (mode 600). Uninstalling the plugin does not delete them.</p>
<h2>5. Roles and permissions</h2>
<p>Four roles, applied in the server for every API operation (<code>dsf/permissions.py</code>): Viewer (looks), Operator (moves and runs jobs in allowed modes), Technician (settings, mode change), Admin (everything, users, power). Without users everybody who reaches DWC is admin, but the camera relay, Vision and the G-code bridge only let the network look (reads and queries); the first user created turns roles on. Token header <code>X-Workshop-Token</code>. The page shows a "read only" chip when your role can only look.</p>
<h2>6. API operations used</h2>
<p>The page uses <code>POST/GET /machine/WorkshopService/api</code>: <code>api.describe</code>, <code>capabilities.get</code>, <code>profile.get/set</code>, <code>preflight.run</code>, <code>settings.get/set/merge</code>, <code>users.*</code>, <code>audit.*</code>, <code>activity.*</code>, <code>db.*</code> (backup), <code>bridge.*</code>, <code>guard.status/set</code>, <code>keys.*</code>, <code>health.*</code>. Full table: <code>WorkshopService/docs/api/README.md</code> and the API section of the page.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>Page says "The system service is missing" or "The system service is stopped": start WorkshopService in Settings &gt; Plugins (stop Vision and RS485 first if Stop does nothing).</li>
<li>Plugin shown as "partially started" with only Stop: press Stop, then Start; last resort add the id to <code>machine.enabledPlugins</code> (PUT as <code>application/octet-stream</code>).</li>
<li>Other plugins fail with "depends on WorkshopService which is not loaded": WorkshopService must be first in <code>machine.enabledPlugins</code>.</li>
<li>After installing check that <code>machine.enabledPlugins</code> still lists your plugins (DWC 3.6 drops one that failed to load); reload every tab.</li>
<li>"This Duet is not in SBC mode": the base is not supported.</li>
<li>Check <code>journalctl -k | grep DENIED | grep Workshop</code> for AppArmor denials.</li>
</ol>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>High (backend with broad permissions; it can shut the system down)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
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
<td>G-code through <code>CommandConnection</code>: <code>dsf/jog_move.py</code> (jog moves), <code>dsf/status_light.py</code> (<code>M150</code> LEDs), <code>dsf/machine_ops.py</code>, <code>dsf/machine_workarea.py</code>, <code>dsf/machine_height.py</code>, <code>dsf/frame_ops.py</code> (Machine page actions, only the closed list of <code>dsf/machine_gcode.py</code>), <code>dsf/main.py</code></td>
</tr>
<tr>
<td><code>codeInterceptionReadWrite</code></td>
<td>intercept G-code (M3/M4/M5, a device fault) and let it through or change it</td>
<td><code>dsf/main.py</code> (<code>InterceptConnection</code>, <code>M3</code>/<code>M4</code>/<code>M5</code> for the air assist and the live-job activity), <code>dsf/bed_zones_intercept.py</code> (<code>M140</code>/<code>M190</code> for bed zones) and <code>dsf/jog_move.py</code> (a lock that blocks motion codes while a jog runs)</td>
</tr>
<tr>
<td><code>objectModelReadWrite</code></td>
<td>read the state of the machine and publish its own data in it</td>
<td><code>dsf/machine_state.py</code> (one subscription to the model) and <code>dsf/publisher.py</code> (<code>set_plugin_data</code> of the plugin's own data)</td>
</tr>
<tr>
<td><code>networkAccess</code></td>
<td>open network connections (notices, the meter, the camera, the service API)</td>
<td>listens: the camera relay <code>dsf/camera_relay.py</code> (port 8090, <code>camera_relay.bind</code>) and the optional G-code bridge on port 23 (its own process); connects: the LAN (cameras, the Tuya meter in <code>dsf/tuya_meter.py</code>), DSF on <code>localhost</code>, <code>ntfy.sh</code> only when you turn the phone notices on (<code>dsf/notifier.py</code>), and the Tuya cloud only when you add a Tuya account or search its devices (<code>dsf/tuya_cloud.py</code>)</td>
</tr>
<tr>
<td><code>registerHttpEndpoints</code></td>
<td>answer on its own address (an API endpoint under /machine/&lt;Id&gt;/)</td>
<td><code>dsf/workshop_api.py</code>: <code>/machine/WorkshopService/api</code> (POST and GET)</td>
</tr>
<tr>
<td><code>writeSystem</code></td>
<td>lock files under 0:/sys (the history database needs it)</td>
<td>SQLite file locks in <code>0:/sys/workshop/data/duet.db</code> (<code>dsf/db.py</code>); measured with <code>tools/permission_probe.py</code>: without it every API call is HTTP 500</td>
</tr>
<tr>
<td><code>fileSystemAccess</code></td>
<td>read and write files outside the DSF folders (keys, camera files)</td>
<td><code>/opt/dsf/conf/workshop-secrets.json</code>, <code>workshop-users.json</code>, <code>workshop-roles.json</code>, <code>workshop-api-token</code>, <code>workshop-camera.key</code> (<code>dsf/paths.py</code>, <code>dsf/config_store.py</code>, <code>dsf/users.py</code>, <code>dsf/role_store.py</code>, <code>dsf/api_ops.py</code>, <code>dsf/camera_key.py</code>); camera files in <code>/opt/dsf/sd/workshop/camera/</code> (<code>dsf/camera_*.py</code>); reads of <code>/proc</code> and <code>/sys/class/thermal</code> (<code>dsf/health_poller.py</code>, <code>dsf/cpu_meter.py</code>); the LED SPI device named in DSF's <code>config.json</code> (<code>dsf/pi_leds.py</code>). Measured: without it every call is 401. It could not be narrowed: the files are outside the folders the narrower permissions cover (unverified: DSF's list of folder permissions was not checked on the machine)</td>
</tr>
<tr>
<td><code>launchProcesses</code></td>
<td>start programs (ffmpeg, pinctrl, systemctl, sudo shutdown)</td>
<td><code>ffmpeg</code> (<code>dsf/camera_assembly.py</code>, <code>dsf/camera_timelapse.py</code>, <code>dsf/camera_notice.py</code>), <code>pinctrl</code> (<code>dsf/pi_leds.py</code>), <code>vcgencmd</code>, <code>ip</code>, <code>nmcli</code>, <code>ping</code>, <code>systemctl</code>, <code>journalctl</code> (<code>dsf/health_poller.py</code>), <code>systemctl</code> for the bridge unit (<code>dsf/bridge_service.py</code>), <code>sudo -n shutdown</code> / <code>sudo -n reboot</code> (<code>dsf/handlers/shutdown_all.py</code>, <code>dsf/handlers/reset_all.py</code>). Measured: without it <code>exec</code> of <code>ip</code> and <code>vcgencmd</code> is denied. DSF has no per-program permission</td>
</tr>
</tbody>
</table>
<p><strong>Runs a program on the Pi:</strong> <code>main.py</code> as the <code>dsf</code> user (restarted by DSF if it stops).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li><code>0:/sys/workshop/</code> (settings, data, history database <code>duet.db</code>, macros it generates, work zones, backups)</li>
<li><code>/opt/dsf/conf/workshop-secrets.json</code> and <code>workshop-users.json</code> (mode 600), <code>workshop-camera.key</code></li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li>Internet access to <code>ntfy.sh</code> (or your own ntfy server) from the Pi, only if you turn the phone notifications on (off by default, see the safety notes)</li>
<li><code>/etc/sudoers.d/dsf-power</code>, only if you want the shutdown / restart buttons: you create it by hand (steps below)</li>
<li>the G-code bridge (<code>sudo bridge/install.sh</code>): systemd unit, polkit rule and <code>/opt/workshop-bridge</code>; <code>sudo bridge/install.sh uninstall</code> removes them</li>
<li>ports: the camera relay (8090 by default, all interfaces; <code>camera_relay.bind</code> keeps it on the Pi) and the G-code bridge (23)</li>
<li><code>ffmpeg</code> for timelapses and snapshots; <code>tinytuya</code> for a Tuya energy meter</li>
<li>the <code>kiosk/</code> helper scripts of the touch-screen Pi, only if you copy them to your home folder (table below); they are not in the zip</li>
<li><code>sudo tools/uninstall-system-rules.sh</code> removes the sudoers rule again (and, with <code>--bridge</code>, the bridge)</li>
</ul>
<p><strong>How to: the shutdown / restart rule (sudoers)</strong></p>
<ol>
<li>On the Pi run <code>sudo visudo -f /etc/sudoers.d/dsf-power</code> and write this single line, then save:
<code>dsf ALL=(root) NOPASSWD: /usr/sbin/shutdown, /usr/sbin/reboot</code></li>
<li>Check the syntax: <code>sudo visudo -c</code> (it must report that the files parsed OK). Check what <code>dsf</code> may run: <code>sudo -l -U dsf</code>.</li>
<li>Test without shutting down: <code>sudo -u dsf sudo -n -l /usr/sbin/shutdown</code> prints the path when the rule works and an error when it does not. The real test is the <em>Shut down now</em> button, which powers the Pi off.</li>
<li>Undo: <code>sudo rm /etc/sudoers.d/dsf-power</code>. Without the file those buttons log an error and the system keeps running.</li>
</ol>
<p><strong>How to: the G-code bridge</strong></p>
<ol>
<li>From the <code>bridge</code> folder of the WorkshopService sources, on the Pi: <code>sudo ./install.sh</code> (the same command updates it later). It copies the code to <code>/opt/workshop-bridge</code>, writes and starts the unit <code>workshop-gcode-bridge.service</code> and writes the polkit rule <code>49-workshop-gcode-bridge.rules</code>, which lets the <code>dsf</code> user start and stop only that unit.</li>
<li>Check: <code>systemctl status workshop-gcode-bridge</code>, or the "G-code bridge" section of the System service page.</li>
<li>Undo: <code>sudo ./install.sh uninstall</code> removes the unit, the rule and <code>/opt/workshop-bridge</code> (your data in <code>0:/sys/workshop</code> stays); <code>sudo ./install.sh no-control</code> removes only the polkit rule (the page can then no longer start or stop the bridge).</li>
</ol>
<p><strong>About AppArmor</strong></p>
<ul>
<li>DSF writes the profile <code>/etc/apparmor.d/dsf.&lt;PluginId&gt;</code> from the manifest when the plugin is INSTALLED, not when it is only reloaded or restarted. The permissions you approve in DWC become its lines (details and measurements: <code>docs/PERMISSIONS.md</code> of the WorkshopService repository).</li>
<li>To see whether it blocks something: <code>journalctl -k | grep DENIED | grep Workshop</code> (no output means no denial).</li>
<li>If the profile is old or a feature is denied after an update that changed the permissions, install the plugin again from DWC so DSF rewrites the profile, then check the command above once more.</li>
</ul>
<p><strong>How to: the <code>kiosk/</code> scripts</strong></p>
<p>They are in the WorkshopService source repository, NOT in the zip: installing the plugin never copies them. You copy the ones you want to your home folder on the kiosk Pi; they run as your login user, not as <code>dsf</code>, and none of them needs <code>sudo</code> except <code>chromium-no-zoom</code> (to install it) and <code>capture.sh</code>.</p>
<table>
<thead>
<tr>
<th>Script</th>
<th>What it does</th>
<th>What it writes</th>
<th>How it starts</th>
<th>Remove</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ensure-emergencyfab.sh</code></td>
<td>puts back into <code>machine.enabledPlugins</code> of <code>0:/sys/dwc-settings.json</code> the plugins DWC dropped, only when no screen has DWC open; skips plugins you stopped on purpose</td>
<td>that file, through DSF's file API on <code>http://localhost</code>; its log <code>~/ensure-emergencyfab.log</code></td>
<td>line in <code>~/.config/labwc/autostart</code></td>
<td>delete the line and the files</td>
</tr>
<tr>
<td><code>keyboard-watchdog.sh</code></td>
<td>starts the on-screen keyboard (squeekboard) when a touch screen exists and it is not running</td>
<td>nothing</td>
<td><code>~/.config/labwc/autostart</code></td>
<td>delete the line</td>
</tr>
<tr>
<td><code>wifi-watchdog.sh</code></td>
<td>keeps the Pi on the saved Wi-Fi profile <code>DUET</code>: switches the radio on, deletes duplicate profiles named <code>DUET &lt;n&gt;</code>, brings <code>DUET</code> up (<code>nmcli</code>)</td>
<td>NetworkManager connections</td>
<td><code>~/.config/labwc/autostart</code></td>
<td>delete the line (the profile named in <code>PROFILE</code> is not removed)</td>
</tr>
<tr>
<td><code>display-watchdog.sh</code>, <code>touch-unlock.sh</code></td>
<td>take the black lock layer (<code>swaylock</code>) away with <code>SIGUSR1</code> after the touch controller re-enumerates or the screen is touched; they never kill it</td>
<td>nothing</td>
<td><code>~/.config/labwc/autostart</code></td>
<td>delete the lines</td>
</tr>
<tr>
<td><code>screensaver-on.sh</code>, <code>screensaver-off.sh</code></td>
<td>the idle screensaver: put up and take away the black <code>swaylock</code> layer</td>
<td><code>/tmp/duet-ss.pid</code> (removed)</td>
<td>called by <code>swayidle</code></td>
<td>remove them from the <code>swayidle</code> command</td>
</tr>
<tr>
<td><code>kiosk-osk.py</code></td>
<td>shows / hides the keyboard when the page asks, over D-Bus</td>
<td>nothing; listens on <code>127.0.0.1:8099</code> only</td>
<td><code>~/.config/labwc/autostart</code></td>
<td>delete the line</td>
</tr>
<tr>
<td><code>kiosk-three-fingers.py</code></td>
<td>closes the kiosk browser (<code>pkill -f app=http://localhost</code>) when the screen is tapped with three fingers at once</td>
<td>nothing</td>
<td><code>~/.config/labwc/autostart</code></td>
<td>delete the line</td>
</tr>
<tr>
<td><code>chromium-shim.sh</code></td>
<td>runs Chromium with <code>--autoplay-policy=no-user-gesture-required</code> so DWC can beep</td>
<td>nothing</td>
<td>copied as <code>~/kiosk-bin/chromium</code>, put first in <code>PATH</code> of the autostart</td>
<td>delete <code>~/kiosk-bin/chromium</code> and the <code>PATH</code> part</td>
</tr>
<tr>
<td><code>chromium-no-zoom</code></td>
<td>adds <code>--disable-pinch</code> to Chromium</td>
<td><code>/etc/chromium.d/98-no-zoom</code> (needs <code>sudo</code>)</td>
<td>read by Chromium's launcher</td>
<td><code>sudo rm /etc/chromium.d/98-no-zoom</code></td>
</tr>
<tr>
<td><code>capture.sh</code></td>
<td>diagnostic for the G-code bridge: records port 23 with <code>tcpdump</code> until you press Ctrl+C</td>
<td><code>/tmp/live_job.pcap</code> (needs <code>sudo</code>)</td>
<td>by hand only</td>
<td>nothing to remove</td>
</tr>
</tbody>
</table>
<p><strong>How to: remove everything the Workshop set added outside the zip</strong></p>
<p>Uninstalling a plugin from DWC removes only its own folder. This is everything else, in the order to do it. The last two rows DELETE YOUR DATA and cannot be undone: export the history and take a backup first.</p>
<table>
<thead>
<tr>
<th>What</th>
<th>Command</th>
<th>Deletes your data?</th>
</tr>
</thead>
<tbody>
<tr>
<td>The plugins</td>
<td>in DWC <em>Settings &gt; Plugins</em>, or <code>PluginManager uninstall &lt;Id&gt;</code>: the plugins that depend on <code>WorkshopService</code> first (stop Vision and RS485 before), <code>WorkshopService</code> last</td>
<td>no</td>
</tr>
<tr>
<td>The AppArmor profile DSF wrote at install (<code>/etc/apparmor.d/dsf.&lt;Id&gt;</code>)</td>
<td>check <code>ls /etc/apparmor.d/dsf.*</code>; if one is left after uninstalling, <code>sudo apparmor_parser -R /etc/apparmor.d/dsf.&lt;Id&gt; &amp;&amp; sudo rm /etc/apparmor.d/dsf.&lt;Id&gt;</code> (unverified: whether DSF removes it by itself)</td>
<td>no</td>
</tr>
<tr>
<td>The shutdown / restart rule</td>
<td><code>sudo tools/uninstall-system-rules.sh</code> (add <code>--dry-run</code> to only list); by hand: <code>sudo rm /etc/sudoers.d/dsf-power</code> and then <code>sudo visudo -c</code></td>
<td>no</td>
</tr>
<tr>
<td>The G-code bridge: unit, polkit rule, <code>/opt/workshop-bridge</code></td>
<td><code>sudo bridge/install.sh uninstall</code> (or <code>sudo tools/uninstall-system-rules.sh --bridge</code>)</td>
<td>no</td>
</tr>
<tr>
<td>The kiosk helpers</td>
<td>the table above: delete their lines from <code>~/.config/labwc/autostart</code>, the copies in your home folder, <code>~/kiosk-bin/chromium</code>, and <code>sudo rm /etc/chromium.d/98-no-zoom</code></td>
<td>no</td>
</tr>
<tr>
<td>Keys, users, roles, API token, camera key</td>
<td><code>sudo rm /opt/dsf/conf/workshop-secrets.json /opt/dsf/conf/workshop-users.json /opt/dsf/conf/workshop-roles.json /opt/dsf/conf/workshop-api-token /opt/dsf/conf/workshop-camera.key</code>. A new install makes a NEW camera key: an ESP32-CAM flashed with the old one stops authenticating</td>
<td><strong>yes</strong></td>
</tr>
<tr>
<td>Settings, history database, zones, macros and camera files</td>
<td><code>sudo rm -rf /opt/dsf/sd/sys/workshop /opt/dsf/sd/workshop</code>, and <code>/opt/dsf/sd/sys/workshop-model-agent</code> and <code>/opt/dsf/sd/sys/workshop-globals.g</code> if you used Model Explorer</td>
<td><strong>yes</strong></td>
</tr>
</tbody>
</table>
<p>Changes you made through the pages to your own files (<code>config.g</code> LED count from Lights, the mode files from Printing) keep a <code>.bak</code> next to them; uninstalling does not revert them.</p>
<p><strong>Safety notes:</strong></p>
<ul>
<li><strong>No users: the network can only look.</strong> Until the first administrator exists, the camera relay (8090), Vision (8095) and the G-code bridge (23) answer reads and queries from the network but refuse everything that changes something (the camera settings, calibration, G-code orders); only the Pi itself is not limited. Whoever reaches DWC is still an administrator (a DWC password is the protection there), so create the first administrator in the Users section. If you switch the roles off on purpose (with an administrator's PIN), the relay and Vision are open to the network again. A bridge without a password, an allowed list or a trusted address refuses every order: <code>install.sh</code> asks for one.</li>
<li><strong>Nothing leaves your network by default.</strong> Phone notifications (ntfy) are OFF until you turn them on in the Activity page, which asks you to confirm. Once on, event texts (job end, job pause, errors, Pi health, power) go to a third-party server, <code>https://ntfy.sh</code> unless you set your own, and a camera photo or short video is attached when the camera is configured and the type's attachment is set. Anyone who knows the random topic can read them, so keep it private. While they are on, the Pi also sends a <code>HEAD</code> request to that server to measure latency. Turn them off to stop all of it.</li>
<li><strong>Tuya cloud, only if you use it.</strong> If you add the access keys of your own Tuya cloud project to find the local key of a meter, the service contacts the Tuya cloud when you add the account or search, and receives the list of your devices with their keys. Without an account it never does.</li>
<li>The Pi health page pings a public address (<code>1.1.1.1</code>) for its "internet" latency only if you set <code>health.internet_check</code> to <code>true</code> in the service settings; it is off by default.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<h2>8. Limits</h2>
<p>Duet 3 + Pi only. A plugin update of the service is made by copying files (never <code>PluginManager install</code> over it). No custom G-code codes: everything goes through the API. Install with the machine idle.</p>
<h2>9. Update, rollback and uninstall</h2>
<p>Update: same <code>install.sh</code> (it backs up to <code>~/sd-backup/WorkshopService-pre-&lt;ver&gt;</code>). Rollback: <code>tools/install.sh ... --rollback &lt;ver&gt;</code>. Uninstall: first every dependent plugin, the service last (<code>PluginManager uninstall &lt;Id&gt;</code>); your data stays in <code>0:/sys/workshop</code>. See ../README.md.</p>
`;export{e as default};