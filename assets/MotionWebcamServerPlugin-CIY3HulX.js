var e=`<h1>Motion Webcam Server Plugin</h1>
<h2>Description</h2>
<p>This plugin runs the <a href="https://github.com/Motion-Project/motion" target="_blank" rel="noopener noreferrer nofollow ugc">motion</a> webcam streaming service as a DSF plugin. The main <code>motion.conf</code> file is accessible via <code>0:/sys/motion.conf</code>.</p>
<p>Note that the default configuration uses the default <code>/dev/video0</code> device node, which is generally applicable to external USB webcams. Depending on your choice of camera, extra customizations may be required.</p>
<h2>Setup in DWC</h2>
<p>To configure this service in DWC, go to the <code>Settings</code> -&gt; <code>Webcam</code> page and make the following changes:</p>
<ul>
<li>Enable <code>Show webcam feed</code></li>
<li>Set <code>Image URL</code> to <code>http://[HOSTNAME]:8081/0/stream</code></li>
<li>Set <code>Update interval</code> to <code>0</code></li>
<li>Go to the <code>Job</code> -&gt; <code>Webcam</code> page to see your live stream</li>
</ul>
<h2>No picture although the plugin is started</h2>
<p>The <code>motion</code> package comes with its own <code>motion.service</code>. If that service is running, it holds the camera and port 8081, and the instance started by this plugin gets neither.</p>
<p>With DSF 3.6.5 / 3.7.1 or newer the service is masked when the plugin installs the <code>motion</code> package. This is not done if the package was installed before the plugin, or if the plugin was installed as a Debian package. In that case run</p>
<pre><code>sudo systemctl mask --now motion.service
</code></pre>
<p>and restart the plugin.</p>
<h2>Build instructions</h2>
<p>Create a ZIP file of every file in the <code>src</code> directory and make sure <code>plugin.json</code> is at the root level. Once created, the ZIP can be installed as a third-party plugin.
If a Debian package is supposed to be generated, check out to the <code>pkg/build.sh</code> script.</p>
<h2>Logging</h2>
<p>Unfortunately this service outputs info and warning log messages even if the log level is initially set, so by default this plugin's configuration suppresses all the log messages and only sends them to the <code>duetpluginservice</code> journal log.</p>
<h3>Checking the journald log (recommended way)</h3>
<p>To view the log of the motion service, open a Linux console (or connect over SSH) and run</p>
<pre><code>journalctl -u duetpluginservice -f
</code></pre>
<p>Then restart the Motion Webcam Server plugin and look for potential errors.</p>
<h3>Modify plugin manifest to see all messages in DWC</h3>
<p>To see all the output messages from the motion service directly in DWC, open <code>plugin.json</code> and set <code>sbcOutputRedirected</code> from <code>false</code> to <code>true</code>. Then build the plugin again and overwrite the existing installation.
Once the plugin is restarted, all the log messages are written to the DWC console.</p>
<h3>Increasing the log level</h3>
<p>If you need further details, you can reset <code>log_level</code> in <code>motion.conf</code> from <code>3</code> (critical) to <code>6</code> (notice). Note that a restart of the plugin is required whenever the config file is modified.</p>
`;export{e as default};