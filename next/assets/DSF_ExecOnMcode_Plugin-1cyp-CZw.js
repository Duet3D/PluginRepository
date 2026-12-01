var e=`<h1>DSF_ExecOnMcode_Plugin</h1>
<p>This branch supports <strong>DuetWebControl / DuetSoftwareFramework 3.7</strong>.
See <a href="https://github.com/LoicGRENON/DSF_ExecOnMcode_Plugin/blob/main/MIGRATION-3.7.md" target="_blank" rel="noopener noreferrer nofollow ugc">MIGRATION-3.7.md</a> for API changes, build/test instructions
and the scope of hardware validation.</p>
<p><img src="https://user-images.githubusercontent.com/974748/212554271-af1bf32e-a8fa-4a3b-988b-4c76a5a31052.png" alt="ExecOnMcode" /></p>
<h2>Description</h2>
<p>ExecOnMcode is a SBC plugin for <a href="https://github.com/Duet3D/DuetSoftwareFramework" target="_blank" rel="noopener noreferrer nofollow ugc">DuetSoftwareFramework</a> and based on <a href="https://github.com/Duet3D/dsf-python" target="_blank" rel="noopener noreferrer nofollow ugc">dsf-python</a> to run commands on user-defined M-Codes.</p>
<p>This plugin is based on the original idea from <a href="https://github.com/wilriker/execonmcode" target="_blank" rel="noopener noreferrer nofollow ugc">wilriker's execonmcode</a>.</p>
<p>It provides M1200 M-Code which is used to update the interception filters.</p>
<p>Others M-Codes and related commands can be added by editing the <code>ExecOnMcode.json</code> file located in System directory and then issuing <code>M1200</code> (or restarting the plugin) to update the interception filters.</p>
<p>Command arguments can be passed from G-Code parameters, e.g: when issuing <code>Mxxx "arg1 arg2"</code>, the parameters <code>arg1 arg2</code> will be appended as arguments to the command triggered by <code>Mxxx</code>.</p>
<h2>Installation</h2>
<ol>
<li>Open the <strong>Plugins</strong> page in Duet Web Control 3.7.</li>
<li>Select <strong>Install plugin</strong>, choose the plugin ZIP and follow the installation steps.</li>
<li>Start the plugin. Open <strong>ExecOnMcode</strong> under <strong>Preferences</strong> to edit commands.</li>
</ol>
<p>Configuration is stored at <code>0:/sys/ExecOnMcode/ExecOnMcode.json</code>. Opening the
panel only reads it; saving uploads the file and sends <code>M1200</code> to reload filters.</p>
<h2>Limitations</h2>
<p>As the plugin runs under <em>dsf</em> user on the system, the command you wish to run using <em>ExecOnMcode</em> should be allowed to be run from that user.</p>
<p>If for some reason you want to go beyond that limitation, create a <code>010_dsf-nopasswd</code> file into <code>/etc/sudoers.d/</code> with the following content : <code>dsf ALL=(ALL) NOPASSWD: ALL</code>
&lt;br&gt;Then use <code>sudo</code> with the command you wish to run using <em>ExecOnMcode</em>.</p>
`;export{e as default};