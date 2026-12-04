var e=`<h1>MillDeck</h1>
<p><img src="https://raw.githubusercontent.com/snowtomcat/MillDeck/main/docs/images/milldeck-02/walkthrough.gif" alt="MillDeck walkthrough" /></p>
<p>MillDeck is a CNC plugin for Duet Web Control 3.7. I built it to check my coordinates, jog into position and preview a toolpath without jumping between screens.</p>
<p>Created by Snowtomcat (a.k.a. Kosmich on the Duet 3D forum)</p>
<ul>
<li><strong>CNC Control</strong> puts work and machine coordinates, jog controls and the toolpath on one screen.</li>
<li><strong>Job Control</strong> shows the toolpath alongside the G-code monitor, which can follow the line reported by the controller.</li>
<li><strong>Machine</strong> shows recent events and configured utilities. You can bind configurable controls to the G-code commands or macros you already use.</li>
</ul>
<h2>Compatibility</h2>
<p>MillDeck 1.0.0 targets Duet Web Control and RepRapFirmware 3.7. SBC mode is recommended. The package can be installed by DWC in standalone mode on compatible boards. MillDeck's standalone operation still needs a hands-on check. Manual Driver Reset requires an SBC running Duet Software Framework. The optional Raspberry Pi logger is installed separately.</p>
<p>Start with the <a href="https://github.com/snowtomcat/MillDeck/blob/main/docs/INSTALLATION.md" target="_blank" rel="noopener noreferrer nofollow ugc">installation guide</a> and <a href="https://github.com/snowtomcat/MillDeck/blob/main/docs/CONFIGURATION.md" target="_blank" rel="noopener noreferrer nofollow ugc">configuration guide</a>. Before running a job, verify machine motion, limits, clearance and macro bindings at the machine. See <a href="https://github.com/snowtomcat/MillDeck/blob/main/docs/SAFETY.md" target="_blank" rel="noopener noreferrer nofollow ugc">Safety</a> and <a href="https://github.com/snowtomcat/MillDeck/blob/main/docs/KNOWN_LIMITATIONS.md" target="_blank" rel="noopener noreferrer nofollow ugc">Known limitations</a>.</p>
<p><a href="https://github.com/snowtomcat/MillDeck#readme" target="_blank" rel="noopener noreferrer nofollow ugc">See more screenshots in the GitHub README</a>.</p>
`;export{e as default};