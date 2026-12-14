# AGENTS.md

Notes for AI agents (and future humans) working on this repository.

Keep this file short: it is loaded into context on every task. It states the
rules that are easy to get wrong, not the reasoning behind them. Reasoning
belongs in the commit message, and anything about how the site looks belongs
next to the code that does it — `quartz.config.yaml` and
`quartz/styles/custom.scss` are commented for that reason. Product and brand
truth lives in `PRODUCT.md`, the visual system in `DESIGN.md`; do not restate
either here.

## What this repository is

A personal blog. The repository root **is** an Obsidian vault, and Quartz 5
publishes the same Markdown files. There is no build here beyond the config
and CI. The runtime assets are the cursor trail, injected after the build, and
the favicon, copied from `quartz/static/icon.png`.

## Quartz runs in CI only — never install it here

`.github/workflows/deploy.yml` calls `quartz-community/action@v1` with
`directory: .`; that action brings its own Quartz 5. So:

- Do not run `npx quartz`, `npm install` or `npm create quartz`, and do not add
  `package.json`, a lockfile, `node_modules/`, a vendored `quartz/` copy or a
  committed `public/`. None of it is needed and all of it drifts.
- There is no local render. Verify by parsing the Markdown/YAML and reading the
  config; the trail script and injector can be checked with `node --check` and
  a temporary output folder. The real check is the Action run after pushing to
  `master`.
- Only two paths under `quartz/` belong to this repository:
  `styles/custom.scss` and `static/`. The action copies those over Quartz's own
  before building. Anything else placed there is ignored. `static/` holds
  `icon.png` and `cursor-trail.js`.
- The action copies `static/` but cannot add a script tag to the generated
  pages. `deploy.yml` builds with `upload-pages-artifact: false`, runs
  `.github/scripts/inject-cursor-trail.mjs` over the output, then uploads the
  artifact. Do not add script tags to Markdown to work around this.

## Layout

```
index.md                    home page            → /blog/
about-me.md                                      → /blog/about-me
articles/                   one file per post    → /blog/articles/<file>
quartz.config.yaml          Quartz 5 config, extends: default
quartz/styles/custom.scss   the Two-Ink Press skin
quartz/static/icon.png         the S stamp favicon
quartz/static/cursor-trail.js  the Offset pointer trail
PRODUCT.md                  product truth, not published
DESIGN.md                   visual system, not published
.github/scripts/inject-cursor-trail.mjs
.github/workflows/deploy.yml
.obsidian/                  vault settings, partly gitignored
```

## Publishing

Every `.md` outside `ignorePatterns` becomes a page. A new non-content file at
the root must be added to that list in `quartz.config.yaml`, and the list
**replaces** Quartz's defaults rather than merging, so keep the defaults in it.

## Adding an article

1. `articles/<slug>.md`. The filename is the URL, so renaming one breaks
   inbound links — add `aliases` or keep the name.
2. Frontmatter `title` and `date` (`YYYY-MM-DD`). Both are load-bearing: without
   them Quartz falls back to the filename and to the git commit date.
3. No `# H1` in the body. The `title` is already the page heading; a second one
   duplicates it and pollutes the table of contents.
4. Add its line to `index.md`, newest first. The row numbers are a CSS counter
   over that list and `/articles` regenerates itself, so nothing else to touch.
5. A cross-post opens with a `> [!info]` callout naming the original.

## Links

`baseUrl` is a GitHub project page, so every URL lives under `/blog` and Quartz
prefixes it. Never write `/blog` by hand. Internal links are Markdown, no
wikilinks, and extension-less: `./defining-boundaries`, `/articles`.

## Style

- Reach for `quartz.config.yaml` first; `custom.scss` only for what the config
  cannot express.
- Articles are English, first person. Code fences are annotated with a
  language; external links are absolute URLs.
- Do not commit Obsidian layout state: `workspace.json`, `graph.json`,
  `plugins/`, caches.
- Obsidian's Properties table is a view setting in `.obsidian/app.json`, not
  content. Never delete frontmatter to hide it.
