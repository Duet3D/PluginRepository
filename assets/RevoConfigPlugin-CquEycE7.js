var e=`<h1>E3D Revo Tool Configuration Plugin</h1>
<p>This plugin provides RepRapFirmware macro files for persistent storage of Revo tool configurations (variable nozzle diameters).
It can be used both in SBC and standalone mode, however currently only a single tool is supported (not suitable for tool changers).
RepRapFirmware 3.5 or newer is required to use them.</p>
<p>This script set is licensed under the terms of the MIT license. Use at your own risk.</p>
<h2>Installation</h2>
<p>To install this plugin, open DWC, go to <code>Settings -&gt; Plugins -&gt; External Plugins</code> and click on "Install Plugin".
Then select the plugin ZIP file and confirm the following steps.</p>
<p>Once installed, remove your existing tool definition from <code>config.g</code> (typically the <code>Tools</code> section) but write down the configured heater, fan, and extruder numbers mapped to your existing tool (typically <code>D0</code>, <code>H1</code>, <code>F0</code>).
Pass <code>F-1</code> if your tool has no fan.</p>
<p>Instead of this section, you should invoke <code>revo/config.g</code> with the corresponding parameters:</p>
<pre><code>; Revo tool config
M98 P"revo/config.g" D0 H1 F0
</code></pre>
<p>This will restore the last configured Revo insert on the next restart of the firmware.
Tool offsets are kept when the insert is changed, so a <code>G10 P0 ...</code> line may follow the <code>M98</code> call if your tool needs one.</p>
<p>The last configured insert is stored in <code>revo/restore-tool.g</code>, which is not part of the plugin, so updating or reinstalling the plugin keeps it.
Upgrading from version 1.3.0 or older removes it once, so select your insert again after that upgrade.</p>
<h2>Usage</h2>
<p>Upon installation, you can see a new <code>Revo</code> directory in the <code>Macros</code> list which contains the following items:</p>
<ul>
<li>High Flow (0.4mm to 1.4mm)</li>
<li>ObXidian (0.25mm to 0.8mm)</li>
<li>ObXidian High Flow (0.4mm to 1.4mm)</li>
<li>0.15mm Nozzle (Pink)</li>
<li>0.25mm Nozzle (Yellow)</li>
<li>0.4mm Nozzle (Red)</li>
<li>0.6mm Nozzle (Blue)</li>
<li>0.8mm Nozzle (Green)</li>
</ul>
<p>Using these macros you can reconfigure your Revo hotend whenever you've changed the nozzle insert.
Changes are saved permanently on the SD card for your convenience and the last configuration is restored on reboot.
The plain brass inserts sit at the top level and each of the other product lines has its own sub-directory.</p>
<p>The configured insert is reflected in the tool name, so DWC shows e.g. <code>Revo ObXidian HF Nozzle 0.6mm</code> for the 0.6mm ObXidian High Flow insert.</p>
<h3>Global variables</h3>
<p>In order to fine-tune filament instances, you can reference these globals in your filament configuration macros to set up the right PA, firmware retraction and volumetric limits:</p>
<table>
<thead>
<tr>
<th>Variable</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>global.nozzleDiameter</code></td>
<td>float</td>
<td>Diameter of the configured insert in mm</td>
</tr>
<tr>
<td><code>global.nozzleHighFlow</code></td>
<td>bool</td>
<td>Whether a high flow insert is configured</td>
</tr>
<tr>
<td><code>global.nozzleHardened</code></td>
<td>bool</td>
<td>Whether a hardened ObXidian insert is configured</td>
</tr>
</tbody>
</table>
<p>The two flags are independent, because an ObXidian insert may be a high flow one as well.</p>
<h2>Demo configuration for custom filaments</h2>
<p>Here is my demo configuration for a PETG filament definition that uses different PA and firmware retraction values for the 0.4 and 0.8mm nozzles.
The corresponding <code>load.g</code> script uses StallGuard when loading a filament. Bear in mind that these files are only demos and further fine-tuning may be required for your setup.</p>
<h3>Main config.g</h3>
<p>At the end of config.g, you can add something like</p>
<pre><code>; Filament config
global filamentType = ""
T0
M703
</code></pre>
<p>to restore the last filament.</p>
<h3>Filament config.g</h3>
<pre><code>set global.filamentType = "PETG"
M221 D0 S87

if global.nozzleDiameter == 0.4
  M572 D0 S0.55
  M207 P0 S4 F3600 Z0
elif global.nozzleDiameter == 0.8
  M572 D0 S0.325
  M207 P0 S5 F3000 Z0
else
  M572 D0 S0
  M207 P0 S5 F3000 Z0
  echo "Warning: Unsupported nozzle diameter"
</code></pre>
<h3>Filament load.g</h3>
<pre><code>M98 P"load.g"
</code></pre>
<h3>Filament unload.g</h3>
<pre><code>M98 P"unload.g" T160
</code></pre>
<h3>/sys/check-filament.g</h3>
<pre><code>if global.filamentType != param.F
  abort "Incorrect filament! Expected " ^ param.F ^ " but " ^ global.filamentType ^ " is loaded."
</code></pre>
<h3>/sys/load.g</h3>
<pre><code>; load filament using SG at 75% motor current
T0
M83
M913 E75
M302 P1
G1 H1 E750 F1800 
M913 E100
M302 P0

</code></pre>
<h3>/sys/unload.g</h3>
<pre><code>; heat up to the given temperature if necessary (as passed via the T parameter)
var hadToHeat = false
if sensors.analog[1].lastReading &lt; param.T
  set var.hadToHeat = true
  T0
  M568 S{param.T}
  M116

; retract 500mm of filament
G1 E-500 F6000

; turn off the nozzle again if we enabled it before
if var.hadToHeat == true
  M568 S0
</code></pre>
<h3>Sample start G-code (PrusaSlicer)</h3>
<p>To check if the right filament and nozzle is used, you can run these commands as part of your slicer start G-code:</p>
<pre><code>M98 P"check-filament.g" F"[filament_type]"
M98 P"revo/check-nozzle.g" S0.6
</code></pre>
<p>If either the loaded filament type or the nozzle widths (0.6mm in this case) don't match, the print is aborted immediately.
In the case of the previously mentioned PETG filament, make sure to set <code>Filament type</code> in the slicer to <code>PETG</code>.</p>
<p><code>check-nozzle.g</code> accepts two more optional parameters to verify the insert type as well, <code>H1</code> for a high flow insert and <code>O1</code> for a hardened ObXidian one:</p>
<pre><code>M98 P"revo/check-nozzle.g" S0.6 H1 O0
</code></pre>
<p>Both are only checked when they are present, so existing job files that pass <code>S</code> alone keep working.
PrusaSlicer 2.9 and newer can derive the high flow flag from the printer profile and demand a hardened insert for abrasive filaments:</p>
<pre><code>M98 P"revo/check-nozzle.g" S[nozzle_diameter] H{if nozzle_high_flow[0]}1{else}0{endif}{if filament_abrasive[0]} O1{endif}
</code></pre>
<p>PrusaSlicer has no printer setting for a hardened nozzle, so <code>O1</code> is only passed for abrasive filaments and other filaments may still print with an ObXidian insert.</p>
`;export{e as default};