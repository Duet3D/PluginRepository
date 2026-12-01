var e=`<h1>BtnCmd</h1>
<p>A Duet Web Control (DWC) plugin which allows the user to create custom layouts with new panels and buttons, which can run Macros, g-code, Post http GET requests, send MQTT messages.</p>
<p><img src="https://raw.githubusercontent.com/MintyTrebor/BtnCmd/main/wikires/v0.8.13_BtnCmd_MainWindow_1.png" alt="BtnCmd Main Screen" /></p>
<p>Read the <a href="https://github.com/MintyTrebor/BtnCmd/wiki" target="_blank" rel="noopener noreferrer nofollow ugc">Wiki</a> for more info on how to install configure and use.</p>
<p>In BtnCmd you can create Tabs, with custom buttons in a freeform layout. You may also choose to display a selection of panels including:</p>
<ul>
<li>Standard DWC information &amp; control panels</li>
<li>DWC CNC Panels (Only available if using M452/M453 laser/cnc mode)</li>
<li>Standard DWC webcam</li>
<li>Alternative webcam</li>
<li>Remote Source (eg. A web service from your LAN)</li>
<li>Object Model Values</li>
<li>Text/Label Panel</li>
<li>User Created Custom Panels</li>
<li>Global Variable Input Panels (Change/update the value of global variables)</li>
<li>Custom Charts (Create your own charts from the Object Model)</li>
</ul>
<p><img src="https://raw.githubusercontent.com/MintyTrebor/BtnCmd/main/wikires/v0.8.13_BtnCmd_MainWindow_EditMode_1.png" alt="BtnCmd Edit Mode" /></p>
<p>The custom buttons can be configured to trigger one of five types of actions:</p>
<ul>
<li>Send a gcode command to the Duet Board</li>
<li>Run a Macro</li>
<li>Send a simple HTTP request.</li>
<li>Send a MQTT Message</li>
<li>Open a URL in a pop-up window</li>
</ul>
<p>BtnCmd runs in the browser, and is compatible with both standalone control boards and SBC + control board configurations.</p>
<p>Short Overview Video Below:<br />
<a href="https://www.youtube.com/watch?v=q5bTl3c3n_k" title="BtnCmd" target="_blank" rel="noopener noreferrer nofollow ugc"><img alt="BtnCmd" /></a></p>
<p>BtnCmd uses the following libraries/modules:</p>
<ul>
<li><a href="https://www.npmjs.com/package/deepmerge" target="_blank" rel="noopener noreferrer nofollow ugc">DeepMerge</a></li>
<li><a href="https://www.npmjs.com/package/vue-draggable-resizable" target="_blank" rel="noopener noreferrer nofollow ugc">vue-draggable-resizable</a></li>
<li><a href="https://www.npmjs.com/package/mqtt" target="_blank" rel="noopener noreferrer nofollow ugc">MQTT.js</a></li>
<li><a href="https://www.npmjs.com/package/axios" target="_blank" rel="noopener noreferrer nofollow ugc">axios</a></li>
<li><a href="https://www.npmjs.com/package/jsonpath" target="_blank" rel="noopener noreferrer nofollow ugc">jasonpath</a></li>
<li><a href="https://www.npmjs.com/package/vuedraggable" target="_blank" rel="noopener noreferrer nofollow ugc">vuedraggable</a></li>
</ul>
`;export{e as default};