var e=`<h1>usbStream</h1>
<p>This is a simple video streamer for use with usb cameras.  It streams video in jpg format from a url.
It is particularly useful when you want to same video feed to be consumed by more than one application.  For example a timelapse recording application and to also monitor in real time.</p>
<p>&lt;br&gt;usbStream is designed to run as a Duet3d DWC plugin.  It can also be run standalone&lt;br&gt;
&lt;br&gt;The live video can be displayed in a web browser&lt;br&gt;
&lt;br&gt;Alternatively - the httpViewer plugin can be used with DWC&lt;br&gt;</p>
<p>This is based on a prior program, videostream. I removed the embedded pi camera elements as there are other programs for the pi camera with more extensive capability.  I additionally made some incremental improvements.</p>
<p>A note on latency:  There are several layers of software between the camera and a browser (or other client).  As well, CPU capability, memory etc. all have an effect.  The latency of usbStream, across a local network is a little less than 1 second.  This is about as good as it gets.</p>
<h3>Version 1.0.0</h3>
<p>[1]  Initial version</p>
<h3>Version 1.0.1 and 1.0.2</h3>
<p>[1]  Changes to Exposure setting handling</p>
<h3>Version 1.2</h3>
<p>[1]  Restructured code for easier maintenance.</p>
<h2>General Description</h2>
<p>The main capabilities include:</p>
<ol>
<li>Automatically scans for available cameras and determines the resolutions it / they support.</li>
<li>Supports USB cameras (most should work).</li>
<li>Is light in its use of system resources</li>
<li>Allows camera selection if more than one camera is available.</li>
<li>Allows video size selections.</li>
<li>Allows video rotation.</li>
<li>Allows video format selection</li>
<li>Can provide exposure control (Camera and OS dependent - see option notes)</li>
</ol>
<p><strong>Note that Cameras vary and may not accept all the settings described above</strong></p>
<h2>Requirements</h2>
<ul>
<li>Python3 - will be installed into a virtual environment</li>
<li>Linux</li>
<li>v4l2 libraries</li>
<li>Certain python libraries.  The program will complain if they are missing. <strong>In particular OpenCV needs to be V3.4 or later.</strong></li>
</ul>
<p>*** Note ***</p>
<ul>
<li>Testing has been on a Raspberry Pi 3B+ using Bookworm</li>
<li>the opencv method supports USB cameras on most platforms and MAY in certain cases support Raspberry Pi embedded cameras (but this is not a design goal or tested).
It is possible to run usbStream.py as a stand-alone program (on most OS's) but capabilities may vary.</li>
</ul>
<h3>Usage</h3>
<p><strong>Accessing the video stream</strong></p>
<p>The video is accessed using a http link (e.g. using a browser).
The url is of the form:</p>
<pre><code>http://&lt;ipaddress&gt;:&lt;port&gt;/stream   #Note that /stream is required
</code></pre>
<hr />
<h3>Configuration file</h3>
<p>On startup, the plugin looks for a configuration file.  By default this is
/opt/dfs/sd/sys/usbStream/usbStream.config</p>
<p>It can be edited from the DWC UI by navigating to:
system--&gt;usbStream--&gt;usbStream.conf</p>
<p>Details of configuration options are in <code>Documents/config.md</code></p>
`;export{e as default};