[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-magenta.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![build-site](https://github.com/Duet3D/PluginRepository/actions/workflows/build_site.yml/badge.svg?branch=next)](https://github.com/Duet3D/PluginRepository/actions/workflows/build_site.yml)

# Duet3D Plugin Repository

Source of [plugins.duet3d.com](https://plugins.duet3d.com), a listing of third-party plugins for RepRapFirmware, DuetSoftwareFramework and DuetWebControl.
New submissions get an automated check for malicious code and spam, later releases are not checked. Duet3D does not test, endorse or support listed plugins. Authors stay responsible for their plugins and every release of them.

## Architecture

```
plugins/<id>.json  ->  generator/catalog.ts  ->  generated/catalog.json  ->  vite-ssg site (src/)  ->  GitHub Pages
  registry               nightly + on push         + readme/<id>.html          one static page per plugin
```

- `plugins/<id>.json` is the registry: one file per listed plugin, written when a plugin is listed. It holds only what cannot be derived from GitHub: repository, branch, summary, forum thread and who submitted it when.
- `generator/` turns the registry into the catalog. It lists every GitHub release of every plugin, downloads each plugin zip it has not seen before, hashes it and reads its `plugin.json`, and renders `PLUGIN.md` (or `README.md`) to sanitised HTML.
- `src/` is the site: Vue 3, Vuetify 4 and vite-ssg. It imports the catalog at build time and prerenders the home page, every plugin page and every author page.
- `plugin_reported.json` collects abuse reports from the Report issue form.

## Catalog

`catalog.json` is published next to the site and is meant to be read by other tools, DWC's plugin manager in particular. Its types live in `generator/schema.ts`.

- `schemaVersion` changes only for breaking changes. Additions to the format keep the version, so readers must ignore unknown fields.
- Every release lists all its plugin zips (`*.zip` except `*-srcmap.zip`), each with size, SHA-256, download count, the platform versions from its `plugin.json`, `sbcRequired` and `sbcPermissions`.
- `line` is the firmware line (`major.minor`) of a zip. All platform versions in a `plugin.json` must agree on it: `dwcVersion: 3.6` together with `sbcDSfVersion: 3.6.1` is line `3.6`, while `3.6` together with `3.7`, or a bare `3`, gives `null`. Such zips are only offered under "unknown version" and the generator logs a warning for them.
- A plugin with an optional SBC component (`sbcRequired: false`) is also offered for standalone boards.
- README HTML is not part of the catalog but published as `readme/<id>.html`.

The generator reuses the previous catalog as its cache: a zip is downloaded again only when its asset ID, size or `updated_at` changed, so a file replaced under the same tag is hashed again. Weekly download counts also start from the previous catalog.

## Workflows

| Workflow | Trigger | Purpose |
| --- | --- | --- |
| `build_site.yml` | push to `next`, dispatch, nightly via master | Test the generator, build the catalog and the site, deploy to `/next` |
| `submit_new_plugin.yml` | Plugin Submission issue | Prechecks, then a pull request labelled `ready-to-list` |
| `update_plugin.yml` | Plugin Update issue | Prechecks, then an automatically merged pull request |
| `remove_plugin.yml` | Plugin Removal issue | Pull request removing the plugin |
| `report_plugin.yml` | Plugin Report issue | Appends the report to `plugin_reported.json` |
| `merge_pr_on_issue.yml` | `list` label on an issue | Merges the pull request created for that issue |

A new plugin is listed once a Duet3D team member adds the `list` label to its submission issue. Releases and README changes of listed plugins are picked up automatically by the next build.

## Development

Node.js 24 or newer is required.

```
cd generator && npm ci && npm test
GITHUB_TOKEN=$(gh auth token) node catalog.ts
cd .. && npm ci && npm run dev
```

The generator writes to `generated/` by default (`OUT_DIR` overrides it). Without `GITHUB_TOKEN` it is limited to 60 GitHub API requests per hour, which is not enough for the whole registry.

| Variable | Default | Purpose |
| --- | --- | --- |
| `GITHUB_TOKEN` | none | GitHub API token |
| `PREVIOUS_CATALOG_URL` | `https://plugins.duet3d.com/next/catalog.json` | Catalog to reuse hashes and weekly counts from |
| `FULL_REBUILD` | `false` | `true` ignores the previous catalog and downloads every zip again |
| `OUT_DIR` | `generated` | Output directory for `catalog.json` and `readme/` |
| `SITE_BASE` | `/next/` | Base path of the site build |

## Recovery

- **A wrong hash or manifest in the catalog**: run `build_site.yml` manually with *full rebuild* checked.
- **A submission that created no pull request**: close and reopen the issue, which runs the checks again. If an earlier pull request for it exists, close it and delete its branch first, because the branch name only contains the date.
- **Merging failed or the `list` label was added too early**: remove the label and add it again, adding a label that is already present sends no event. Approve one submission at a time, each merge moves master and invalidates the base of the other open submission pull requests.
