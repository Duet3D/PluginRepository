var e=`<h1>duet-gcode-postprocessor</h1>
<p>A <strong>G-code post-processor for RepRapFirmware</strong>, delivered as a DuetWebControl 3.7 plugin.</p>
<p>Browse the G-code files already on your Duet's SD card, apply find/replace rules, command
mappings, layer-anchored insertions and scripted transforms, preview the diff, then write the
result back — without a PC, a slicer re-slice, or an SD card shuffle.</p>
<blockquote>
<p><strong>Status: v1.0.0 — feature-complete and in active testing on real hardware.</strong> 800+ unit,
golden-file, safety and component tests pass; typecheck and <code>verify-build</code> are green against DWC
<code>v3.7-dev</code>. The plugin ZIP is about 72 KB. What is and is not implemented is listed in
<a href="https://github.com/jaysuk/duet-gcode-postprocessor/blob/main/PLAN.md#status" target="_blank" rel="noopener noreferrer nofollow ugc">PLAN.md</a>; <a href="https://github.com/jaysuk/duet-gcode-postprocessor/blob/main/docs/usage.md" target="_blank" rel="noopener noreferrer nofollow ugc">docs/usage.md</a> is the full guide.</p>
</blockquote>
<h2>What it does</h2>
<ul>
<li><strong>Browse</strong> the G-code on the SD card, and <strong>inspect</strong> any file: slicer, print time, layers,
extents, tools, temperatures, command histogram, dialect detection, and preflight checks against
the machine's own limits.</li>
<li><strong>Transform</strong> it with an ordered recipe: find and replace (PrusaSlicer-compatible), command
mapping that moves parameters properly, layer/Z/tool/object-anchored insertion, deletion,
parameter arithmetic, calibration-tower sweeps, a no-code rules tier and a JavaScript tier.</li>
<li><strong>Preview</strong> the exact diff before anything is written.</li>
<li><strong>Write it back safely</strong>: backup, atomic temp-then-move, post-write size verification, an
identity stamp that catches a repeat run, and a hard refusal to touch the file being printed.</li>
</ul>
<h2>Why</h2>
<p>Slicers already do this — PrusaSlicer has <em>G-code Substitutions</em> (find/replace with regex) and
<em>Post-processing scripts</em> (an external Perl/Python/Bash executable handed the output file path);
OrcaSlicer has the same. Both have two limitations this project fixes:</p>
<ol>
<li><strong>They only run at slice time.</strong> A file already on the SD card — sliced last month, sent by
someone else, downloaded from a model site — can't be touched without re-slicing.</li>
<li><strong>Post-processing scripts need a desktop.</strong> They shell out to a local interpreter. There is
nothing equivalent when the printer is the only machine in the loop.</li>
</ol>
<p>This plugin runs the same class of transformation <em>in the browser</em>, against the files already on
the board, from the same UI you're already looking at.</p>
<h2>Prior art / inspiration</h2>
<table>
<thead>
<tr>
<th>Project</th>
<th>What's borrowed</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://github.com/prusa3d/PrusaSlicer" target="_blank" rel="noopener noreferrer nofollow ugc">PrusaSlicer</a></td>
<td><em>G-code Substitutions</em> semantics — find/replace pairs with regex, case-sensitivity and whole-word flags, applied per layer block (<a href="https://help.prusa3d.com/article/g-code-substitutions_301694" target="_blank" rel="noopener noreferrer nofollow ugc">docs</a>)</td>
</tr>
<tr>
<td><a href="https://help.prusa3d.com/article/post-processing-scripts_283913" target="_blank" rel="noopener noreferrer nofollow ugc">PrusaSlicer</a> / <a href="https://github.com/OrcaSlicer/OrcaSlicer" target="_blank" rel="noopener noreferrer nofollow ugc">OrcaSlicer</a></td>
<td><em>Post-processing scripts</em> — the "hand the whole file to a script" model, reimagined as a sandboxed in-browser worker</td>
</tr>
<tr>
<td><a href="https://github.com/oozebot/preFlight" target="_blank" rel="noopener noreferrer nofollow ugc">oozeBot preFlight</a></td>
<td>Slicer-side profile/metadata conventions and the "know what produced this file" idea</td>
</tr>
<tr>
<td>oozeBot OPP</td>
<td>The concept of a dedicated post-processor pass for a specific printer family</td>
</tr>
</tbody>
</table>
<h2>Licence</h2>
<p>GPL-3.0-or-later, matching the other plugins in this family.</p>
`;export{e as default};