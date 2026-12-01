var e=`<h1>WorkshopPiHealth (System health)</h1>
<p>&lt;!-- notice:start --&gt;</p>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopPiHealth/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.
&lt;!-- notice:end --&gt;</p>
</blockquote>
<p>Page <code>/Plugins/PiHealth</code> ("System health"). How the workshop computer (the Raspberry Pi) is doing: CPU, temperature, RAM, storage, power and throttling, network / WiFi, services (DCS, DWS, DPS, G-code bridge, kiosk, camera), Duet and screens, the programs, the system log, the database and phone alerts. It uses data DSF already publishes (it adds no load). The service stores the history for 7 days (table <code>health_samples</code>), also for phones and new tabs; the last minutes are live.</p>
<p>Version documented: 2.10.x on DWC 3.6.3 (Raspberry Pi 4 Model B, Debian 13, DSF 3.6.3).</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running (stores the samples). 2. Optional: user <code>dsf</code> in the group <code>systemd-journal</code> (<code>sudo usermod -aG systemd-journal dsf</code> and restart) to see "Retries" and "Status requests per minute". 3. For phone alerts: the notification target set in the Activity page.</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopPiHealth-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. Open <em>Monitor &gt; System health</em>. 4. Verify: the header shows the computer model, and below it the uptime, OS and DSF version.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "System health" (side menu: Plugins &gt; PiHealth). It is one long page of cards, no side bar.</p>
<h3>Header</h3>
<h4>Computer model and start-up</h4>
<ul>
<li>What: the version of the plugin and a chip with the model of the workshop computer (here Raspberry Pi 4 Model B); if something needs attention a chip with the count of pending items appears next to the rocket icon, which opens the start-up list.</li>
<li>Where: top right of the page header (picture 1).</li>
<li>How: nothing to press; open the rocket to see what is ready and what is missing.</li>
</ul>
<h4>Uptime and versions</h4>
<ul>
<li>What: time since the last restart, operating system and DSF version.</li>
<li>Where: first line under the header (picture 1, "On for ...").</li>
<li>How: read only.</li>
</ul>
<h4>Range of the charts</h4>
<ul>
<li>What: the time span of all the charts of the page. The service keeps 7 days of history, also seen by new phones and tabs; the latest minutes are live.</li>
<li>Where: the "Range" button under the uptime line (red rectangle, picture 1); it shows the current range ("Last 1 h").</li>
<li>How: press it and pick a quick range, a relative span (minutes, hours, days, weeks or months back from now) or exact dates and times.</li>
<li>Watch out: the data is already published by DSF and adds no load to the system.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPiHealth/main/img/01-header-range-cpu-temperature.png" alt="CPU and temperature" /></p>
<p>Picture 1: header, range button (red rectangle) and the CPU and Temperature cards.</p>
<h3>Cards</h3>
<p>Every card shows a state chip (OK / warning / alarm), the current value, a bar, the alert and limit text and a chart with a dashed limit line and a "Scale: linear" chip, and a "What it is and how to use it" help fold.</p>
<h4>CPU</h4>
<ul>
<li>What: average use of the 4 cores. Alert from 80 %, limit 95 %.</li>
<li>Where: left card of the first row (picture 1).</li>
<li>How: read it; use it to see if the system is overloaded.</li>
</ul>
<h4>Temperature</h4>
<ul>
<li>What: temperature of the system CPU. Alert from 70 C; at 80 C the system starts slowing down so it does not overheat.</li>
<li>Where: right card of the first row (picture 1).</li>
<li>How: read it; if it stays high check the fan or the case.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPiHealth/main/img/02-ram-storage-power-network.png" alt="RAM, storage, power and network" /></p>
<p>Picture 2: RAM, Storage, "Power and performance" and "Network / WiFi" (network name and addresses are sample values).</p>
<h4>RAM memory</h4>
<ul>
<li>What: memory in use of the total. Alert from 80 %, limit 90 %.</li>
<li>Where: picture 2, top left.</li>
</ul>
<h4>Storage</h4>
<ul>
<li>What: use of the SD card (system and files) and of <code>/boot/firmware</code>, with free space. Alert from 80 % used, limit 90 %.</li>
<li>Where: picture 2, top right.</li>
<li>How: read it; free space before the card fills up (the database and videos live here).</li>
</ul>
<h4>Power and performance</h4>
<ul>
<li>What: Undervoltage (now and since boot), Throttled by heat, CPU speed, Load (1 / 5 / 15 min; with 4 cores, 4 means all busy), Clock synchronized with Internet time, Last restart.</li>
<li>Where: picture 2, bottom left.</li>
<li>Watch out: undervoltage means the 5 V supply is too low (cable or supply) and can cause hangs and restarts.</li>
</ul>
<h4>Network / WiFi</h4>
<ul>
<li>What: signal in % and dBm, network name, speed, channel, IP, router, and latency chips to the router, the Internet, the energy meter and the phone-notice service, plus a chart of the signal.</li>
<li>Where: picture 2, bottom right.</li>
<li>How: read it; slow or missing latency chips point to the WiFi.</li>
<li>Watch out: it shows the network name and addresses: hide them before sharing a picture.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPiHealth/main/img/03-services-and-duet-screens.png" alt="Services and Duet" /></p>
<p>Picture 3: "Services" (left) and "Duet and screens" (right) with sample values.</p>
<h4>Services</h4>
<ul>
<li>What: state and start time of Duet control (DCS), Web server (DWS), Plugin service (DPS) and G-code bridge (Telnet); Kiosk screen (open); Camera port 8090 (answers); the programs connected to the bridge with their names; "Motor data N s ago".</li>
<li>Where: picture 3, left card.</li>
<li>How: read it. A stopped service raises the alert "Service stopped".</li>
<li>Watch out: to see a name instead of "client1" set it in your program or in Services &gt; Bridge &gt; Configure.</li>
</ul>
<h4>Duet and screens</h4>
<ul>
<li>What: Duet state and firmware, main board temperature and voltage, CAN expansion boards (for example EXP1XD "timedOut" when powered off), retries system to Duet in the last hour, DWC sessions per computer and status requests per minute.</li>
<li>Where: picture 3, right card.</li>
<li>Watch out: "Retries" and "requests per minute" need the <code>dsf</code> user in the <code>systemd-journal</code> group (the page shows the command).</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPiHealth/main/img/04-database-card.png" alt="Database" /></p>
<p>Picture 4: the database card (left) and the Programs card.</p>
<h4>Database</h4>
<ul>
<li>What: a chip with the database state (healthy) and another with the backups state (on / off / failing / overdue); size, rows, unused space, last write and free space of the system database; the backups (last, next, how many, 7 daily + 4 weekly kept, free space, where they are stored); warnings when the database and its backups are on the same card and when old backups will be deleted; copies kept from before a migration.</li>
<li>Where: card "Database" below the Services card (picture 4); the button "See the detail in Service &gt; Data and copies &gt; Database" at its top right opens the Service page.</li>
<li>How: read it; use that button to see the tables and change backups.</li>
<li>Watch out: if the card fails both the database and the backups are lost: plug a USB stick.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPiHealth/main/img/05-phone-alerts.png" alt="Phone alerts" /></p>
<p>Picture 5: the "Phone alerts" card with its six switches (the System log card above it).</p>
<h4>Phone alerts</h4>
<ul>
<li>What: a chip says whether notifications are on; six switches choose what notifies the phone: High temperature (CPU 75 C or more for 60 s), Undervoltage (immediate), WiFi down (60 s; arrives when the network returns), Service stopped (30 s), Unexpected restart (boot without a clean shutdown), Low space or large database (under 2 GB or 10 % free, or over 200 MB).</li>
<li>Where: last card of the page (picture 5).</li>
<li>How: 1. Set the phone destination and the main switch on the Activity page. 2. Turn each switch on or off here.</li>
<li>Watch out: an alert is sent when the condition lasts (not for a spike), never repeated within 30 min, and one more when it returns to normal; each is also stored in Activity.</li>
</ul>
<h2>4. Settings</h2>
<p>The page is read-only. Thresholds are fixed (CPU 80 / 95 %, temperature 70 / 80 C, RAM 80 / 90 %, storage 80 / 90 %). Alerts on / off and the phone target are set in the Activity page; types in <code>notifications.type</code>.</p>
<h2>5. Roles</h2>
<p>Any role can read. Changing alert types is technician or admin. Without users: admin.</p>
<h2>6. API operations used</h2>
<p><code>health.history</code>, <code>notifications.type</code>, <code>view.heartbeat</code>; live values come from the object model published by the service.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>Undervoltage "yes": change the Pi supply or cable and do not share it with motors or the heated bed.</li>
<li>Temperature over 70 C: improve cooling.</li>
<li>"Retries" shows a hint about <code>systemd-journal</code>: add <code>dsf</code> to that group.</li>
<li>Charts empty after an update: the history is kept 7 days; wait for new samples.</li>
<li>"The system shut down uncleanly" (black box) appears in the service page after a power cut: see the black box there.</li>
</ol>
<p>&lt;!-- permissions:start --&gt;</p>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Low</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>its history in the plugin data and the service database</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>It reads the Pi (temperature, memory, Wi-Fi, services); it changes nothing.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<p>&lt;!-- permissions:end --&gt;</p>
<h2>8. Limits</h2>
<p>Raspberry Pi only; data are those DSF publishes plus the service samples; the history is 7 days.</p>
`;export{e as default};