var e=`<h1>WorkshopRS485 (RS485 devices)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopRS485/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/RS485</code> ("RS485 devices"). Talks to equipment on an RS485 / Modbus bus: servos (the T3D servo here), spindle drives (VFD), meters. It finds adapters and devices by itself, shows torque, current and alarm codes live, keeps a history, reads and writes registers by hand, imports and exports device profiles and has a step-by-step diagnostic. It has its own backend (<code>main.py</code>, pyserial) and depends on the System service.</p>
<p>Version documented: 2.9.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running. 2. <code>pyserial==3.5</code>: DSF downloads it from PyPI (pypi.org) into the plugin's own venv when you install the plugin, so the Pi needs Internet for that step only; nothing is downloaded while the plugin runs (to install offline, stage the wheel in a local pip cache first). 3. An RS485 adapter: USB (FTDI etc., shows as <code>/dev/ttyUSB0</code>) or the RS485 port of the Duet. 4. The plugin's service user in the group <code>dialout</code> (step 2 of the checklist verifies it). 5. Only one master per bus: do not connect another program to the same adapter.</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopRS485-&lt;ver&gt;.zip</code>. Start. 3. Reload DWC; <em>Plugins &gt; RS485</em> appears. 4. Verify in the page: header "All fine", chip "RS485 1: connected", start-up chip ("2 steps pending" until a device answers). In the service page the start-up list shows "RS485 devices: n of 6 steps pending".</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "RS485 devices" (side menu: Plugins &gt; RS485). Its side bar has four entries: Devices, Buses and adapters, How it works, Diagnostics (icons only when collapsed with the double arrow). Red rectangles mark the control described.</p>
<h3>Page header</h3>
<h4>State chips, Refresh and pending steps</h4>
<ul>
<li>What: "All fine" (or the number of faults or warnings, for example "Fault: 1"), "RS485 1: connected" (the state of the first bus), the button "Refresh" and "N steps pending" (setup steps not done).</li>
<li>Where: top right of the page header (any picture).</li>
<li>How: press "Refresh" to read the state again.</li>
</ul>
<h3>Devices</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopRS485/main/img/01-devices-warning-and-servo-card.png" alt="Devices" /></p>
<p>Picture 1: the orange banner with "Diagnose" and "Mark as absent", the card "Servo 1" with "Edit", and its tabs (red rectangles).</p>
<h4>Banner: adapter connected but no device answers</h4>
<ul>
<li>What: tells which bus has an adapter and which device does not answer ("Servo 1 not responding (never answered)").</li>
<li>Where: top of the Devices entry (picture 1).</li>
<li>How: press "Diagnose" to open the step-by-step check, or "Mark as absent".</li>
<li>Watch out: a device that moves no axis never stops the machine.</li>
</ul>
<h4>Mark as absent / Watch again</h4>
<ul>
<li>What: "Mark as absent" tells the system the device is absent on purpose: it is not watched and does not count as a fault; it is tried once a minute. "Watch again" undoes it.</li>
<li>Where: banner and device card; "Watch again" on an absent device (picture 2).</li>
<li>How: 1. Press "Mark as absent". 2. Later press "Watch again".</li>
<li>Watch out: it changes the monitoring.</li>
</ul>
<h4>Device card (state, Edit, collapse)</h4>
<ul>
<li>What: one card per device: name, chips (Warning, no axis), model, bus, address and the last answer; "no answer from address 1 - moves no axis: the machine can keep working"; "Edit" changes the device; the arrow collapses the card.</li>
<li>Where: picture 1, below the banner.</li>
<li>How: press "Edit" to change the device (name, bus, address, axis and what happens on a fault).</li>
<li>Watch out: See Roles.</li>
</ul>
<h4>Tiles: Alarm, Torque, Current, If it fails</h4>
<ul>
<li>What: Alarm, Torque (peak and limit 150 %), Current and "If it fails" (here "only warns", read every 0.5 s, with the number of readings).</li>
<li>Where: row of tiles in the card (picture 1).</li>
<li>How: read only.</li>
</ul>
<h4>Tabs: Charts, Live states, Parameters, Alarm codes, History</h4>
<ul>
<li>What: Charts of torque and current (they appear when readings arrive), Live states, Parameters of the device, the list of Alarm codes and the History of events.</li>
<li>Where: tab row of the card (red rectangle, picture 1).</li>
<li>How: press a tab.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopRS485/main/img/02-device-profile-and-registers.png" alt="Device profile" /></p>
<p>Picture 2: the second device (absent on purpose) with its Parameters tab ("Read all again", the search box, the groups and the table of parameters); "Export profile (JSON)" at the top.</p>
<h4>Export profile (JSON)</h4>
<ul>
<li>What: exports the parameters and alarms of the device in the common format (the T3D profile is a sample for another device), as <code>workshop-rs485-device-&lt;date&gt;-&lt;time&gt;.json</code> (see "Files this page downloads and reads").</li>
<li>Where: line under the charts of the card (red rectangle, picture 2, top).</li>
<li>How: press it to download the JSON file.</li>
<li>Watch out: it downloads a file.</li>
</ul>
<h4>Device profile and register table</h4>
<ul>
<li>What: the Parameters tab of the card (the Alarm codes tab holds the alarms of the profile): the parameters of the profile are grouped (here "Speed and limits" and "Control"); each row shows the register, the name, the value "On the servo" and a "Change to" field.</li>
<li>Where: Parameters tab of the device card (picture 2).</li>
<li>How: press a group to see its parameters and read a row for its details.</li>
</ul>
<h4>Read all and search</h4>
<ul>
<li>What: "Read all" reads every parameter of the profile (once read, the button says "Read all again"); the search box filters by number, name or word.</li>
<li>Where: above the groups, in the Parameters tab (red rectangle, picture 2).</li>
<li>How: press "Read all" (or "Read all again").</li>
<li>Watch out: it only reads.</li>
</ul>
<h4>Backups of the servo parameters (T3D)</h4>
<ul>
<li>What: in the Parameters tab of a T3D servo, "Backups" saves what was read to the SD (with a note), lists the backups of this servo to compare with, restore or delete, downloads the parameters as a file and loads a file as changes.</li>
<li>Where: top bar of the Parameters tab.</li>
<li>How: 1. Read all. 2. Press Backups, write a note and Save, or "Download JSON". To go back to a backup press Restore, or "Load JSON as changes" and choose a file: a window lists the registers that would change (<code>P-004 Control mode: 0 -&gt; 1</code>), warns about another servo, values the manual does not allow and values you typed and have not written, and nothing happens until you press Apply.</li>
<li>Watch out: Restore and Load do not write to the servo: the values go to the list of pending changes and you write them with "Write to the servo"; only documented parameters that can be written are loaded.</li>
</ul>
<h4>Read or write a register by hand</h4>
<ul>
<li>What: fields register, function and value with the buttons Read and Write, for any register.</li>
<li>Where: inside the device card, in the profile area (scroll down).</li>
<li>How: 1. Choose the register and the function. 2. Press Read, or type a value and press Write.</li>
<li>Watch out: Write changes the drive (it can start a motor or change its limits): use it only with the drive manual and the machine safe.</li>
</ul>
<h4>Identify the device and Explore registers</h4>
<ul>
<li>What: "Which device it is / Identify" asks the device for its identity (Modbus function 43). "Explore registers" reads a range and lists the registers that exist without changing anything; one tap adds a register to the watched list.</li>
<li>Where: inside the device card, profile area (scroll down).</li>
<li>How: choose the range, press explore, then add the registers you want.</li>
</ul>
<h4>Add device and Add from a JSON profile</h4>
<ul>
<li>What: "Add device" creates a device by hand (name, bus, address, profile); "Add from a JSON profile" loads a profile file.</li>
<li>Where: bottom of the Devices entry.</li>
<li>How: 1. Press the button. 2. Fill the data or choose the file: a window lists the device, the parameters and alarms, the registers that will be read on every cycle (marking the ones of yours it replaces), what stays and any warning (a skipped row, a bus with another speed or format). 3. Press Apply, then Save.</li>
<li>Watch out: nothing is loaded until you press Apply and nothing is stored until Save; a new device has no axis until you assign one.</li>
</ul>
<h3>Buses and adapters</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopRS485/main/img/03-buses-and-adapters.png" alt="Buses and adapters" /></p>
<p>Picture 3: "Automatic detection" with its two switches and "Search everything now", the adapters list and "Buses" with "+ Another bus" (red rectangles).</p>
<h4>Automatic detection switches</h4>
<ul>
<li>What: "Search for new devices automatically": plugging a new adapter makes the system try every speed and format until something answers and create its bus; on existing buses, every 2 minutes it looks for new addresses (1-16), never during a job. "Add them automatically (no axis, they only warn)": what shows up is added with no axis and you get a notice in Activity and on the phone.</li>
<li>Where: top card (red rectangle, picture 3).</li>
<li>How: press each switch.</li>
<li>Watch out: review a found device and assign its axis before relying on it.</li>
</ul>
<h4>Search everything now</h4>
<ul>
<li>What: runs the search at once on all adapters.</li>
<li>Where: top right of the card (red rectangle, picture 3).</li>
<li>How: press it and wait; it may take a while.</li>
</ul>
<h4>Adapters connected to the system</h4>
<ul>
<li>What: lists the USB serial adapters the system sees, with port, chip and driver, and which bus uses each.</li>
<li>Where: card under the detection (picture 3).</li>
<li>Watch out: the name contains the adapter serial number: blur it before sharing a picture.</li>
</ul>
<h4>Buses</h4>
<ul>
<li>What: a bus is one adapter (or the Duet's RS485). Each bus is a card with its counts of good answers / no response / CRC, the devices on it and the fields name, kind (USB adapter or Duet's RS485), adapter (port), speed and format (here 19200, 8E1); "Find devices (1-32)" looks for addresses, "Advanced" opens the other bus settings and "+ Another bus" adds a bus.</li>
<li>Where: card "Buses" (picture 3, bottom).</li>
<li>How: 1. Press "+ Another bus" and fill name, adapter, speed and format. 2. Press "Find devices (1-32)" on a bus to search.</li>
<li>Watch out: the system is the only master: do not connect another program to the same adapter.</li>
</ul>
<h3>How it works</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopRS485/main/img/04-how-it-works-checklist.png" alt="Checklist" /></p>
<p>Picture 4: the start-up checklist.</p>
<h4>Start-up checklist</h4>
<ul>
<li>What: five steps that tick themselves: 1 adapter connected, 2 permission to use the serial port (the service is in the <code>dialout</code> group), 3 bus configured and open, 4 the device answers (orange: check address, speed and format - on the servo P-181/182/183 - and the A/B wiring), 5 monitoring working.</li>
<li>Where: entry "How it works" (picture 4).</li>
<li>How: read it from the top; the first orange step is where the problem is.</li>
</ul>
<h4>More details</h4>
<ul>
<li>What: a fold "More details (wiring, several devices, Duet, macros)".</li>
<li>Where: bottom of the checklist (picture 4).</li>
<li>How: press it to unfold.</li>
</ul>
<h3>Diagnostics</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopRS485/main/img/05-diagnostics-address-search.png" alt="Diagnostics" /></p>
<p>Picture 5: "Diagnose" per bus and the card "Search all addresses".</p>
<h4>Diagnose a bus</h4>
<ul>
<li>What: checks step by step whether the adapter is connected, the port opens, data arrives and which devices answer. It reads only: it changes nothing on the devices.</li>
<li>Where: one row per bus with the button "Diagnose" (red rectangle, picture 5, top).</li>
<li>How: press "Diagnose" and read the result.</li>
</ul>
<h4>Search all addresses</h4>
<ul>
<li>What: asks address by address whether anyone answers, with the speed and format you pick (or all). It is slow ("takes up to 2 min") and only runs when you ask; devices already working keep being read in between.</li>
<li>Where: card "Search all addresses": Where (bus), Speed, Format, From, To, Wait (ms) and the button "Find" (red rectangle, picture 5).</li>
<li>How: 1. Choose the bus, speed and format. 2. Set From and To (default 1 to 32). 3. Press "Find".</li>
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
<td>Bus: port, speed, format</td>
<td>Serial line</td>
<td>19200 8E1</td>
<td>Wrong values: no answers (CRC errors)</td>
</tr>
<tr>
<td>Device address and profile</td>
<td>Modbus slave</td>
<td>per device</td>
<td>Wrong address: no answers</td>
</tr>
<tr>
<td>Axis of a device</td>
<td>Which axis it protects</td>
<td>none</td>
<td>With an axis, its failures act on the machine</td>
</tr>
<tr>
<td>If it fails</td>
<td>Only warn / pause / stop</td>
<td>Only warn</td>
<td>"stop" with a flaky cable stops jobs</td>
</tr>
<tr>
<td>Read period</td>
<td>Polling</td>
<td>0.5 s</td>
<td>Too fast loads the bus</td>
</tr>
<tr>
<td>Auto detection</td>
<td>Find adapters and devices</td>
<td>on, add without axis</td>
<td>Off: manual setup only</td>
</tr>
<tr>
<td>Mark as absent</td>
<td>Not watched, tried once a minute</td>
<td>off</td>
<td>Hides real failures</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>Own table <code>OP_ROLES</code> + <code>ACTION_ROLES</code> (<code>rs485_access.py</code>, equal to the service's): reading state: any role; reading registers: operator; writing registers, adding or editing devices, imports: administrator; a new action stays administrator-only until classified. Without users: open.</p>
<h2>6. API operations used</h2>
<p>RS485 backend actions (devices, buses, read/write register, scan, diagnose, profile import/export) under <code>/machine/WorkshopRS485/...</code>, plus <code>profile.get</code>, <code>settings.*</code> and the shared notifications of the service (alerts to Activity and phone).</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>"Adapter connected, but no device answers": check address, speed and format in the servo (P-181/182/183), A/B wiring (swap A and B), power, and use Find.</li>
<li>Step 2 fails: the service user is not in group <code>dialout</code>.</li>
<li>A toast about <code>.../WorkshopRS485/venv/lib/python3.13/site-packages</code>: DSF is reporting the plugin's Python environment; if pyserial is missing reinstall the plugin (stop it first).</li>
<li>Two programs on one adapter: only one master; stop the other.</li>
<li>Device needed no more: "Mark as absent" instead of deleting it.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>High (own Python process; writes to an industrial bus; can send M25 / M112 on a device fault)</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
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
<td><code>dsf/main.py</code> (<code>CommandConnection.perform_simple_code</code>): <code>M25</code> / <code>M112</code> on a device fault and the codes of its own actions</td>
</tr>
<tr>
<td><code>codeInterceptionReadWrite</code></td>
<td>intercept G-code (M3/M4/M5, a device fault) and let it through or change it</td>
<td><code>dsf/main.py</code> (<code>InterceptConnection</code>, Pre mode, with a filter list): reacts to the codes of a device with an axis</td>
</tr>
<tr>
<td><code>objectModelReadWrite</code></td>
<td>read the state of the machine and publish its own data in it</td>
<td><code>dsf/main.py</code>: <code>set_plugin_data</code> of its device state</td>
</tr>
<tr>
<td><code>fileSystemAccess</code></td>
<td>read and write files outside the DSF folders (keys, camera files)</td>
<td>reads and writes <code>0:/sys/workshop/config/rs485.json</code> and <code>data/rs485-history.json</code>, <code>rs485-seen.json</code>, <code>rs485-backups/</code> (<code>dsf/main.py</code>); opens the serial adapter <code>/dev/ttyUSB*</code> / <code>/dev/ttyACM*</code> and reads its sysfs data (<code>dsf/bus.py</code>, <code>dsf/diagnosis.py</code>); writes its log <code>rs485.log</code> in the plugin folder. Not measured with the permission probe: unverified whether a narrower permission would cover them</td>
</tr>
<tr>
<td><code>registerHttpEndpoints</code></td>
<td>answer on its own address (an API endpoint under /machine/&lt;Id&gt;/)</td>
<td><code>dsf/workshop_api.py</code>: <code>/machine/WorkshopRS485/api</code>, served by DWC's own web server</td>
</tr>
<tr>
<td><code>networkAccess</code></td>
<td>open network connections (notices, the meter, the camera, the service API)</td>
<td>no listener of its own. Its only connection is to <code>http://127.0.0.1/machine/WorkshopService/api</code> for the role of the caller (<code>dsf/rs485_access.py</code>). Not measured: unverified whether DSF needs this permission for that loopback call or for its own IPC socket</td>
</tr>
</tbody>
</table>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Runs a program on the Pi:</strong> <code>main.py</code> as the <code>dsf</code> user (restarted by DSF if it stops).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>its devices, buses and profiles under <code>0:/sys/workshop/</code></li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li>the <code>dsf</code> user must be in the <code>dialout</code> group to open the USB-RS485 adapter</li>
<li><strong>Downloads from the Internet when you install it:</strong> DSF fetches <code>pyserial</code> from PyPI (pypi.org) into the private venv <code>/opt/dsf/plugins/WorkshopRS485/venv</code>, with the exact version pinned in <code>plugin.json</code>. This happens only at install time; nothing is downloaded while the plugin runs. To install without Internet on the Pi, put the <code>pyserial</code> wheel in a local pip cache or index first</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>Its API applies the roles before any write to a bus. A device with no axis only warns: it never pauses a job.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Modbus RTU only; one master per bus; registers shown in the sample profile (ACME VFD-200) are an example: verify against the real manual before writing; a Duet-side RS485 port needs the Duet to be free.</p>
<h2>Files this page downloads and reads</h2>
<p>Every file is named <code>&lt;name&gt;-&lt;YYYYMMDD-HHMMSS&gt;.json</code> (local time of the browser), UTF-8, indented with two spaces, and is a Workshop file: an envelope
<code>{ "format", "version", "plugin": "WorkshopRS485", "createdAt" (ISO 8601, UTC), "machine": { "name", "board", "firmware" }, "data" }</code>. The page refuses
a file of another format, plugin or version (and a bare profile written without the envelope), a file larger than 5 MB, and anything that is not JSON; a file from
a machine with another name is still offered, with a warning. Nothing is applied from a file without a window that shows what it holds and what would change.</p>
<p><strong>Device profile (<code>workshop-rs485-device</code>, version 1).</strong> <code>data</code> is the device profile: <code>device</code> (<code>brand</code>, <code>model</code>, <code>baud</code>, <code>parity</code>, <code>stop_bits</code>, <code>address</code>, <code>notes</code>),
<code>alarm_register</code> (<code>register</code>, <code>function</code>, <code>no_alarm</code>), <code>parameters</code> (<code>register</code>, <code>function</code>, <code>name</code>, <code>unit</code>, <code>scale</code>, <code>access</code>, <code>signed</code>, <code>watch</code>, <code>min</code>, <code>max</code>,
<code>default</code>, <code>description</code>, <code>options</code>) and <code>alarms</code> (<code>code</code>, <code>text</code>, <code>cause</code>, <code>what_to_do</code>, <code>action</code>). Every key is optional and the service checks the profile (a bad row is
skipped with a warning). The window of the import lists the registers that would be read on every cycle, the ones of yours that it replaces and the ones that stay. The
example for a spindle drive is <code>examples/rs485/example-vfd.rs485.json</code>.</p>
<p><strong>Servo parameters (<code>workshop-rs485-servo-params</code>, version 1).</strong> <code>data</code> is <code>{ "device": "&lt;id of the servo&gt;", "date" (ISO 8601), "note", "params": { "&lt;register&gt;": &lt;value stored in the servo&gt; } }</code>: the
registers that answered (the ones that failed or do not exist are left out). The backups the service keeps on the SD (<code>0:/sys/workshop/data/rs485-backups/</code>) hold the same
four keys. Loading puts the documented, writable parameters whose value differs in the list of pending changes; entries that are not a register 0-255 or not a whole number are ignored.</p>
`;export{e as default};