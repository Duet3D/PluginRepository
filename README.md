[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-magenta.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![build-site](https://github.com/Duet3D/PluginRepository/actions/workflows/build_site.yml/badge.svg?branch=master)](https://github.com/Duet3D/PluginRepository/actions/workflows/build_site.yml)

# Duet3D Plugin Repository

Source of [plugins.duet3d.com](https://plugins.duet3d.com), a listing of third-party plugins for RepRapFirmware, DuetSoftwareFramework and DuetWebControl.
Duet3D does not test, endorse or support listed plugins. Authors stay responsible for their plugins and every release of them.

## Architecture

```
plugins/<id>.json  ->  generator/catalog.ts  ->  generated/catalog.json  ->  vite-ssg site (src/)  ->  GitHub Pages
  registry               nightly + on push         + readme/<id>.html          one static page per plugin
```

- `plugins/<id>.json` is the registry: one file per listed plugin, written when a plugin is listed. It holds only what cannot be derived from GitHub: `id` (the repository name), `author`, `repo`, `branch`, `abstract`, `forumThread`, `submittedBy`, `submittedOn` and `updatedOn`. `generator/tools/convert-registry.ts` created it from the front matter of the VuePress plugin pages.
- `generator/` turns the registry into the catalog. It lists every GitHub release of every plugin, downloads each plugin zip it has not seen before, hashes it and reads its `plugin.json`, and renders `PLUGIN.md` (or `README.md`) to sanitised HTML: markdown-it without raw HTML, then sanitize-html, with relative links resolved against the repository. GitHub requests are retried on network errors and 5xx responses, and warnings show up as annotations of the workflow run.
- `src/` is the site: Vue 3, Vuetify 4 and vite-ssg. It imports the catalog at build time and prerenders the home page, every plugin page, every author page and the guides.
- `plugin_reported.json` collects abuse reports from the Report issue form.

## Site

- Pages are written as flat `.html` files and GitHub Pages serves them with and without the extension, so the URLs of the VuePress site (`/plugins/<id>.html`, `/guide/submission.html`) keep working. The DSF and DWC wikis link to `/guide/submission.html`. The router redirects `*.html` to the clean route after hydration.
- The firmware line selector offers only `major.minor` lines and defaults to the newest line with a stable release. The selected line is kept in `?v=` (omitted for the default) and in localStorage, as are standalone mode and a dismissed disclaimer. Prerendered pages always use the defaults, and stored choices apply after hydration.
- Standalone mode hides zips with `sbcRequired: true` on every page.
- A download whose declared version is more specific than `major.minor` (`3.6.0`, `3.7.0-alpha.7`) is marked, because DSF and DWC only install it on that exact version.

## Catalog

`catalog.json` is published next to the site and is meant to be read by other tools, DWC's plugin manager in particular. Its types live in `generator/schema.ts`.

- `schemaVersion` changes only for breaking changes. Additions to the format keep the version, so readers must ignore unknown fields.
- Every release lists all its plugin zips (`*.zip` except `*-srcmap.zip`), each with size, SHA-256, download count, the platform versions from its `plugin.json`, `sbcRequired` and `sbcPermissions`.
- `line` is the firmware line of a zip, the most specific of the platform versions in its `plugin.json`. The others must be prefixes of it, the same way DSF and DWC compare versions: `dwcVersion: 3.6` together with `sbcDsfVersion: 3.6.1` is line `3.6`, `3.6` together with `3` is `3.6`, and a bare `3` is line `3`, which `lineMatches` treats as compatible with every 3.x. Conflicting versions such as `3.6` and `3.7` give `null`. Those zips are only offered under "unknown version" and the generator logs a warning for them.
- `lines` lists only `major.minor` lines, a bare major never becomes an entry of its own.
- A plugin with an optional SBC component (`sbcRequired: false`) is also offered for standalone boards.
- README HTML is not part of the catalog but published as `readme/<id>.html`.
- `catalog.json` is served with `Access-Control-Allow-Origin: *`, so a browser can fetch it from any origin. Release downloads from GitHub cannot, which is why DWC will need mirrored zips to install from the catalog.
- `schema.ts` also exports the helpers that interpret the catalog: `lineMatches`, `assetLine`, `isMinorLine` and `isExactVersion`. Readers should use them instead of reimplementing the rules.

The generator reuses the previous catalog as its cache: a zip is downloaded again only when its asset ID, size or `updated_at` changed, so a file replaced under the same tag is hashed again. `line` is recomputed from the stored platform versions on every run, so a change of the rules needs no full rebuild. Weekly download counts also start from the previous catalog.

## Workflows

| Workflow | Trigger | Purpose |
| --- | --- | --- |
| `build_site.yml` | push to master, daily at 01:17 UTC, dispatch | Type-check and test the generator, build the catalog and the site, deploy to GitHub Pages |
| `cla.yml` | pull requests | Contributor licence agreement |

Releases and README changes of listed plugins are picked up automatically by the next build.

The issue forms for submissions, updates and removals are collected but not processed yet: the workflows that turned them into pull requests belonged to the VuePress site and were removed with it. Until their replacement on the registry exists, a plugin is listed, changed or removed by editing `plugins/<id>.json` in a pull request. Abuse reports stay issues and are triaged by hand. The VuePress site and its workflows are kept on the `legacy` branch.

## Development

Node.js 24 or newer is required.

```
cd generator && npm ci && npm run typecheck && npm test
GITHUB_TOKEN=$(gh auth token) node catalog.ts
cd .. && npm ci && npm run dev
npm run build && npm run preview
```

`npm run build` type-checks with vue-tsc and prerenders into `dist/`. The site needs `generated/catalog.json`, so run the generator first.

The generator writes to `generated/` by default (`OUT_DIR` overrides it). Without `GITHUB_TOKEN` it is limited to 60 GitHub API requests per hour, which is not enough for the whole registry.

| Variable | Default | Purpose |
| --- | --- | --- |
| `GITHUB_TOKEN` | none | GitHub API token |
| `PREVIOUS_CATALOG_URL` | `https://plugins.duet3d.com/catalog.json` | Catalog to reuse hashes and weekly counts from |
| `FULL_REBUILD` | `false` | `true` ignores the previous catalog and downloads every zip again |
| `OUT_DIR` | `generated` | Output directory for `catalog.json` and `readme/` |
| `SITE_BASE` | `/` | Base path of the site build |

## Recovery

- **A wrong hash or manifest in the catalog**: run `build_site.yml` manually with *full rebuild* checked.
