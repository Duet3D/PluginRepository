var e=`<h1>README</h1>
<p>This plugin provides periodic or instant backups of duet3d SBC files.  Backups are made to a Github repository, thereby facilitating the ability to roll back to earlier file versions.</p>
<p><strong>Modes of operation</strong>
There are two modes of operation, depending on whether the archive option is used.</p>
<p><em><strong>Files deleted from the source are deleted from the main branch (default)</strong></em>
The designated directories are compared to the files in the <code>main</code> branch. Files are either Added (new files), Updated (if changed), or Skipped (if not changed).  Files that have been deleted from the designated directories are removed from the <code>main</code> branch.  In this way, the <code>main</code> branch is a snapshot of the designated directories.</p>
<p>If you need to recover to the latest version - a simple download of the top level <code>main</code> branch is all that is needed.</p>
<p>Github history still provides access to previously deleted files.</p>
<p><em><strong>Files are not deleted from the main branch</strong></em>
The behavior is the same as above, except that files which are deleted from the source are NOT  deleted from the main branch.  This makes recovery a little more involved.</p>
<p><strong>Prerequisites:</strong>
Duet3d SBC V3.x
Python &gt;= 3.8</p>
<p>Tested with Debian Bullseye and Bookwork on V3.5.4 and V3.6</p>
<p><em><strong>Note:  If running on Bookworm you must be using DSF V3.6 or higher.</strong></em></p>
<p><strong>Versions</strong></p>
<p><em><strong>V1.0</strong></em></p>
<ul>
<li>Initial release</li>
</ul>
<p><em><strong>V1.1</strong></em></p>
<ul>
<li>Added messages, sent to DWC</li>
<li>Displays time to next backup using local time (previously GMT)</li>
<li>Added <code>-duetPassword</code> to support for printers that use a password</li>
<li>Added <code>-verbose</code> to enable more detailed log messages.</li>
</ul>
<p><em><strong>V1.2</strong></em></p>
<ul>
<li>Added <code>-noDelete</code> option</li>
<li>Compares files to determine if an update is needed.</li>
<li>Added date / time of last change to file (except initial save).</li>
</ul>
<p><em><strong>V1.3</strong></em></p>
<ul>
<li>README.md file shows date and time of last backup
-README.md prevented from being deleted</li>
<li>Added <code>-ignore</code>. Can specify files that are not to be backed up. This also causes these files to be deleted unless <code>-noDelete</code> is set.</li>
</ul>
<p><em><strong>V1.4</strong></em></p>
<ul>
<li>Added logging to logfile</li>
<li>updated deprecated python calls</li>
<li>added file change summary info to README.md
'''</li>
</ul>
<p><em><strong>V1.5</strong></em></p>
<ul>
<li>updated python packages to allow newer versions</li>
<li>fixed a non-critical error in shutdown</li>
<li>enforced mandatory options</li>
<li>fixed error when <code>-ignore</code> was not provided</li>
<li>fixed issue handling multiple <code>-ignore</code></li>
</ul>
<p><em><strong>V1.6</strong></em></p>
<ul>
<li>extended meaning of -noDelete</li>
<li>made printer connection handling more efficint</li>
<li>improved on DWC messages</li>
<li>added aliases for Jobs and System folders</li>
<li>tolerates incorrect case in the default top level sd folder names</li>
<li>does not require duet board to be powered up, only SBC</li>
</ul>
<p><em><strong>V2.0</strong></em></p>
<ul>
<li>expanded noDelete to allow selection of directories</li>
<li>-ignore files will be deleted if syncing file</li>
<li>changed API so both Standalaone and SBC compatible</li>
<li>made printer connection handling more efficient</li>
<li>improved on DWC messages</li>
<li>added aliases for Jobs and System folders</li>
<li>tolerates incorrect case in the default sd folder names</li>
<li>removed .gitignore file (redundant)</li>
</ul>
<h3>Setup</h3>
<p>Instructions for setup / installation are in the file <code>Documents/setup.md</code></p>
`;export{e as default};