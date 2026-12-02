var e=`<h1>WorkshopPower (Consumption)</h1>
<blockquote>
<p><strong>Read before installing.</strong> This plugin runs with real permissions on your machine. Read <a href="https://github.com/jhonf441/WorkshopPower/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer nofollow ugc">SECURITY.md</a> and the section <strong>Permissions and what it changes</strong> below: they say what it can do, which files it writes, and what it sends outside your network (nothing, unless you turn a feature on).</p>
</blockquote>
<blockquote>
<p><strong>The Workshop users and roles do not protect DWC itself.</strong> Anyone who can open DWC on your network can send G-code, move the machine, edit <code>config.g</code> and upload files, whatever the Workshop roles say: Duet has no roles of its own. Set a DWC password (<code>M551</code>) and keep the machine on a network you trust.</p>
</blockquote>
<p>Page <code>/Plugins/Power</code> ("Power usage"). Shows what the machine uses: now (watts, volts, amps), by period (day / month / year), by finished job, and a detailed history; with cost from a price per kWh and a monthly cap. It reads a smart energy meter (here a Tuya meter, read only) through the System service. The meter section configures the meter.</p>
<p>Version documented: 2.11.x on DWC 3.6.3.</p>
<h2>1. Requirements</h2>
<ol>
<li>WorkshopService running (reads the meter every 30 s, stores consumption in the database <code>duet.db</code>, table <code>consumption</code>). 2. An energy meter the service can read (machine profile <code>meter</code>: <code>{kind: tuya | none | ...}</code>); Tuya needs the device id, local key and address, entered in the Meter section (stored in <code>/opt/dsf/conf/workshop-secrets.json</code>, mode 600). 3. Python <code>tinytuya</code> is used by the service for Tuya.</li>
</ol>
<h2>2. Install</h2>
<ol>
<li>Install WorkshopService. 2. DWC &gt; Settings &gt; Plugins &gt; Install <code>WorkshopPower-&lt;ver&gt;.zip</code>; Start. Reload DWC. 3. Open <em>Monitor &gt; Power usage</em>. 4. Open <em>Meter</em> and set up the meter (see 3.5). Verify: the Summary shows a live reading ("Live" with the age of the reading) and the header shows no warning.</li>
</ol>
<h2>3. Functions</h2>
<p>The page is "Power usage" (side menu: Plugins &gt; Power). Its side bar has five entries: Summary, By period, Jobs, History, Meter (icons only when collapsed with the double arrow). Red rectangles mark the control described.</p>
<h3>Page header</h3>
<h4>State chip and pending steps</h4>
<ul>
<li>What: the version of the plugin and "N step(s) pending" (setup steps not done yet, for example the meter or the price); a warning appears next to them when there is no recent reading or the monthly limit is near.</li>
<li>Where: top right of the page header (picture 1).</li>
<li>How: read only.</li>
</ul>
<h3>Summary</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPower/main/img/01-summary-live-power.png" alt="Summary" /></p>
<p>Picture 1: the "Now" card with the live state and the "Meter" link at its top right (red rectangle), tiles Power / Today / This month / Month projection, "Set limit" and "Change" (red rectangles).</p>
<h4>Live power</h4>
<ul>
<li>What: the power now in watts (W), voltage and current, with the cost per hour at this power, the chip "Live - N s ago" and the "Meter" link.</li>
<li>Where: first tile of the "Now" card; the chip and the link are at the top right of the card (picture 1).</li>
<li>How: the "Meter" link opens the Meter entry of the side bar.</li>
<li>Watch out: W is the power at this moment; kWh is the accumulated energy.</li>
</ul>
<h4>Today, This month and Month projection</h4>
<ul>
<li>What: energy and cost of today, of the month so far, and the projected total for the month.</li>
<li>Where: the three tiles next to the Power tile (picture 1).</li>
<li>How: read only.</li>
</ul>
<h4>Monthly energy limit</h4>
<ul>
<li>What: you choose how many kWh you want to use at most per month and the page warns when you get close.</li>
<li>Where: group "Monthly energy limit", button "Set limit" (red rectangle, picture 1).</li>
<li>How: 1. Press "Set limit". 2. Type the kWh in the field that appears. 3. Press Save (or Cancel). Once set, the group shows the use against the limit with "Change" and "Remove limit".</li>
<li>Watch out: the limit is saved only in this browser.</li>
</ul>
<h4>Rate (price per kWh)</h4>
<ul>
<li>What: the price used for all costs (here 800 COP per kWh). The currency follows the DWC language or the machine profile.</li>
<li>Where: line "Rate" with the link "Change" (red rectangle, picture 1, bottom).</li>
<li>How: 1. Press "Change". 2. Type the price. 3. Save.</li>
<li>Watch out: it changes the cost shown everywhere (see Roles).</li>
</ul>
<h3>By period</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPower/main/img/02-energy-by-period.png" alt="By period" /></p>
<p>Picture 2: "Energy per period": Day / Month / Year, date arrows, totals and the hourly bars.</p>
<h4>Day / Month / Year and date arrows</h4>
<ul>
<li>What: chooses the span (a day by hours, a month by days, a year by months) and moves to the previous or next one.</li>
<li>Where: the buttons under the title and the arrows next to the date (picture 2).</li>
<li>How: 1. Press Day, Month or Year. 2. Use the arrows to move.</li>
</ul>
<h4>Period totals and comparison</h4>
<ul>
<li>What: total energy and cost of the period, how much less or more than the previous period at the same time, average per hour and the hour with the highest usage.</li>
<li>Where: above the chart: the total at the left, the average and the busiest hour at the right (picture 2).</li>
</ul>
<h4>Bar chart per hour</h4>
<ul>
<li>What: bars per hour with the dotted average ("avg.") and the previous day as grey ticks to compare; tap a bar for its value.</li>
<li>Where: chart in the lower part of picture 2.</li>
</ul>
<h4>Export CSV (by period)</h4>
<ul>
<li>What: downloads the period as a CSV file.</li>
<li>Where: button "Export CSV" at the top right of the card (picture 2).</li>
<li>Watch out: it downloads a file.</li>
</ul>
<h3>Jobs</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPower/main/img/03-finished-jobs.png" alt="Jobs" /></p>
<p>Picture 3: "Finished jobs" with the filters and "Export CSV" (red rectangles), tiles and "Energy per process".</p>
<h4>Filters and sort</h4>
<ul>
<li>What: the period (7 days / 30 days), the mode (All and one button per mode, shown when there is more than one), "Sort by" (Most recent and others), the grouping ("No grouping" / "By mode") and "Hide cancelled".</li>
<li>Where: top of the card (red rectangles, picture 3).</li>
<li>How: press the buttons; the tiles and the list follow.</li>
</ul>
<h4>Job tiles and energy per process</h4>
<ul>
<li>What: Jobs (count and time working), Energy (total and the largest job), Cost, Average per job; bars "Energy per process" by mode with jobs and time.</li>
<li>Where: under the filters (picture 3).</li>
</ul>
<h4>Job list by day and Export CSV</h4>
<ul>
<li>What: the list of jobs grouped by day with energy and cost of each; "Export CSV" downloads it.</li>
<li>Where: below "Energy per process"; button at the top right of the card.</li>
<li>Watch out: "Export CSV" downloads a file.</li>
</ul>
<h3>History</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPower/main/img/04-detailed-history.png" alt="History" /></p>
<p>Picture 4: "Detailed history" with the time range button (red rectangle), tiles and the Power chart.</p>
<h4>Time range</h4>
<ul>
<li>What: the span of the readings: the button shows the chosen range (here "Last 24 h"); it offers quick ranges, a "last N units" range and an absolute range from one day and time to another.</li>
<li>Where: top right of the card (red rectangle, picture 4).</li>
<li>How: 1. Press the button. 2. Pick a quick range, or set the relative or absolute range.</li>
</ul>
<h4>Tiles and charts</h4>
<ul>
<li>What: Consumed, Average, Peak, Idle (power when nothing works, with its cost per day) and Readings (one every 30 s); charts Power (W) with the peak line, Voltage (V) and Current (A) over time.</li>
<li>Where: tiles and chart under the span buttons (picture 4); voltage and current charts are below (scroll the card).</li>
<li>Watch out: a gap in the chart is a time without readings.</li>
</ul>
<h3>Meter</h3>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPower/main/img/05-meter-settings.png" alt="Meter settings" /></p>
<p>Picture 5: "Meter settings": the list of meters with "Add meter" and "Edit" (red rectangles), and "Meter health" below. ID, address, version and key are blurred.</p>
<h4>Tuya accounts (optional)</h4>
<ul>
<li>What: with the Access ID and Access Secret of a Tuya cloud project (platform.tuya.com) the search lists your devices by name and the service takes each local key, so you do not type it. Several accounts can be saved and removed one by one.</li>
<li>How: 1. Pair the meter with the Smart Life or Tuya Smart app. 2. Create a cloud project in your region and link that app account to it. 3. Add the account in the card "Tuya accounts". 4. Add the meter and search.</li>
<li>Watch out: a meter is not added to any account from this page; it belongs to the app account you paired it with. This talks to the Tuya cloud (see Safety notes). Needs the "IoT Core" service of the project, whose free trial expires and can be extended on platform.tuya.com.</li>
</ul>
<h4>Meter list and state</h4>
<ul>
<li>What: each meter with its name, state dot, current power ("Answering"), the roles (here "powers the system" and "cut last") and its ID, IP, version and key (partly hidden).</li>
<li>Where: card "Meter settings" (picture 5).</li>
<li>Watch out: it shows the address and part of the key: blur them before sharing a picture. The line "On shutdown it cuts" tells which meter the shutdown cuts last (the one powering the system).</li>
</ul>
<h4>Add meter and Edit</h4>
<ul>
<li>What: "Add meter" registers another meter; "Edit" changes the name, the device data and the roles of one.</li>
<li>Where: red rectangles in picture 5.</li>
<li>How: 1. Press "Add meter" or "Edit". 2. Fill the data. 3. Save, or cancel.</li>
<li>Watch out: For a Tuya meter the local key changes every time the device is paired again in the Tuya app: search again and save it (or type the new key). If the reading stops, check also that the meter kept its IP address: reserve it in your router. The reading uses <code>updatedps(["6"])</code>, which fails about one time in three on the local network, so the service retries up to 4 times.</li>
</ul>
<p><img src="https://raw.githubusercontent.com/jhonf441/WorkshopPower/main/img/06-meter-health.png" alt="Meter health" /></p>
<p>Picture 6: bottom of the Meter entry: "Meter health" (red rectangle).</p>
<h4>Meter health</h4>
<ul>
<li>What: the state of the reading process, a short note on why isolated failures are normal, last reading, good readings, failures and success percentage, time between readings, and the last failure with its time.</li>
<li>Where: bottom of the Meter entry (picture 6).</li>
<li>How: read only.</li>
<li>Watch out: failures are normal at a low percentage (the meter misses some answers).</li>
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
<td>Price per kWh (<code>energy.rate_set</code>)</td>
<td>Cost basis</td>
<td>800 COP (this machine)</td>
<td>All costs wrong</td>
</tr>
<tr>
<td>Monthly cap (kWh)</td>
<td>Page warning</td>
<td>none, per browser</td>
<td>Lost on another browser</td>
</tr>
<tr>
<td>Meter (kind, device, key)</td>
<td>Where the data come from</td>
<td>none</td>
<td>No reading: "no meter"</td>
</tr>
<tr>
<td>Reading period</td>
<td>Sampling</td>
<td>30 s</td>
<td>n/a</td>
</tr>
</tbody>
</table>
<h2>5. Roles</h2>
<p>Looking: any role. Changing the price and the meter: technician or admin (<code>profile.set</code>, <code>energy.rate_set</code>). The same meter also powers the safe shutdown (cut of the whole machine) used by the Control bar; the consumption page reads it read-only.</p>
<h2>6. API operations used</h2>
<p><code>energy.history</code>, <code>energy.period</code>, <code>energy.rate_get</code>, <code>energy.rate_set</code>, <code>activity.list</code>, <code>profile.set</code>, <code>view.heartbeat</code>.</p>
<h2>7. Troubleshooting</h2>
<ol>
<li>No "Live" chip / no reading: the meter does not answer; check its network and the key (Tuya key rotates when re-paired).</li>
<li>Readings missing in the chart: the service was stopped or the meter unreachable; gaps are not interpolated.</li>
<li>Cost looks wrong: change the price in the Summary.</li>
<li>The monthly cap vanished: it is stored per browser only.</li>
</ol>
<h2>Permissions and what it changes</h2>
<p>Risk: <strong>Low</strong>. Read this before installing; the full document is <code>security.md</code> of the Workshop plugins.</p>
<p><strong>DSF permissions:</strong> none. It is a page of DWC (it runs in your browser) and everything it does goes through the API of <code>WorkshopService</code>, which applies the roles (viewer, operator, technician, administrator) in the server.</p>
<p><strong>Depends on:</strong> <code>WorkshopService</code> (install it first, uninstall it last).</p>
<p><strong>Files it writes:</strong></p>
<ul>
<li>consumption history in the service database</li>
<li>the key of each Tuya meter and the Access Secret of each Tuya account in <code>/opt/dsf/conf/workshop-secrets.json</code> (mode 600)</li>
</ul>
<p><strong>What it needs outside the zip</strong> (each one is a separate step you do on purpose and can undo):</p>
<ul>
<li><code>tinytuya</code> to read the meter on your network (done by the service)</li>
</ul>
<p><strong>Safety notes:</strong></p>
<ul>
<li>Reading the meter does not need internet. The tariff and the monthly limit are yours.</li>
<li>Optional: with the Access ID and Access Secret of your own Tuya cloud project the service asks the Tuya cloud for your meters and their keys, only when you add the account or search. Without an account nothing goes to Tuya.</li>
</ul>
<p>Uninstalling removes the plugin folder; your data in <code>0:/sys/workshop/</code> and <code>/opt/dsf/conf/workshop-*.json</code> stays.</p>
<h2>8. Limits</h2>
<p>Reads one meter; kWh by job are estimates from the 30 s readings; Tuya local protocol drops some reads (retried).</p>
`;export{e as default};