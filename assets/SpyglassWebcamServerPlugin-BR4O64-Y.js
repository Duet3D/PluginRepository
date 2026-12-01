var e=`<h1>Spyglass Plugin</h1>
<h2>Description</h2>
<p>This plugin runs the <a href="https://github.com/roamingthings/spyglass" target="_blank" rel="noopener noreferrer nofollow ugc">Spyglass</a> webcam streaming service as a DSF plugin. The main <code>spyglass.conf</code> file is accessible via <code>0:/sys/spyglass.conf</code>.</p>
<p>Depending on your choice of camera, extra customizations may be required.</p>
<p>This plugin requires DSF &gt;= 3.5 and Python &gt;= 3.8 (i.e. Debian Bookworm or newer).</p>
<p>The WebRTC settings in <code>spyglass.conf</code> have no effect unless the <code>python3-aiortc</code> package is installed, which this plugin does not pull in. Without it, only the MJPEG stream and snapshot endpoints are served.</p>
<h2>Setup in DWC</h2>
<p>To configure this service in DWC, go to the <code>Settings</code> -&gt; <code>Webcam</code> page and make the following changes:</p>
<ul>
<li>Enable <code>Show webcam feed</code></li>
<li>Set <code>Image URL</code> to <code>http://[HOSTNAME]:8080/stream</code></li>
<li>Set <code>Update interval</code> to <code>0</code></li>
<li>Go to the <code>Job</code> -&gt; <code>Webcam</code> page to see your live stream</li>
</ul>
<p>For snapshots it is also possible to use <code>http://[HOSTNAME]:8080/snapshot</code> instead.</p>
<h2>Build instructions</h2>
<p>Create a ZIP file of every file in the <code>src</code> directory and make sure <code>plugin.json</code> is at the root level. Once created, the ZIP can be installed as a third-party plugin.
If a Debian package is supposed to be generated, check out to the <code>pkg/build.sh</code> script.</p>
<h2>Logging</h2>
<p>Unfortunately this service outputs info and warning log messages even if the log level is initially set, so by default this plugin's configuration suppresses all the log messages and only sends them to the <code>duetpluginservice</code> journal log.</p>
<h3>Checking the journald log (recommended way)</h3>
<p>To view the log of the Spyglass service, open a Linux console (or connect over SSH) and run</p>
<pre><code>journalctl -u duetpluginservice -f
</code></pre>
<p>Then restart the Spyglass Webcam Server plugin and look for potential errors.</p>
<h3>Modify plugin manifest to see all messages in DWC</h3>
<p>To see all the output messages from the Spyglass service directly in DWC, open <code>plugin.json</code> and set <code>sbcOutputRedirected</code> from <code>false</code> to <code>true</code>. Then build the plugin again and overwrite the existing installation.
Once the plugin is restarted, all the log messages are written to the DWC console.</p>
`;export{e as default};