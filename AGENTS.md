# AGENTS.md

Notes for AI agents (and future humans) working on this repository.

## What this repository is

The source of a personal blog. Two tools read the same Markdown files:

- **Obsidian** — the author's editor. The repository root *is* the vault.
- **Quartz 5** — the static site generator that publishes those files.

The Markdown files are the single source of truth for both. Apart from the
Quartz config and one CI workflow, there is no code here: no templates, no
theme, no build step.

## Quartz 5 runs only in CI — do not install it locally

Quartz is **not installed in this repository and must not be installed in it**.
There is deliberately no `package.json`, no lockfile, no `node_modules/`, no
vendored `quartz/` copy and no `public/` directory. The only files under
`quartz/` are the sanctioned `styles/custom.scss` and, if ever needed,
`static/` assets.

The site is built by `.github/workflows/deploy.yml`, which checks out the repo
and calls `quartz-community/action@v1` with `directory: .`. That action brings
its own Quartz 5 installation.

Consequences for agents:

- Do not run `npx quartz`, `npm install`, `npm create quartz`, or add a
  `package.json` / lockfile so that a local preview works.
- Do not vendor Quartz, copy theme files in, or "fix" the missing install.
- Do not commit `public/` or `.quartz-cache/`; both are gitignored on purpose.
- There is no way to render the site locally. When a change has to be verified,
  check that the Markdown/YAML parses and reason about the config; the real
  verification is the Action run after pushing to `master`.

### The two paths the action copies in

"Don't vendor the theme" is not the same as "don't style the site". Before
building, the action copies two paths from this repository over Quartz's own if
they exist:

- `quartz/styles/custom.scss` — custom styles. Quartz 5 has **no** `customCss`
  config key, so this file is the only way to reach CSS the theme config cannot
  express.
- `quartz/static/` — the favicon (`icon.png`), the default social image
  (`og-image.png`), and other files served from `/static/`.

These are sanctioned extension points, not vendoring: they are your files, they
are two known paths, and they need no install. Everything else under `quartz/`
is still off-limits, because the action ignores it and it would drift from the
Quartz release it was copied from.

Reach for `quartz.config.yaml` first — `theme.colors`, `theme.typography`,
`theme.fontOrigin`, plugin options and `layout` cover most of what you want.
Use `custom.scss` when the config genuinely cannot express the change, and keep
it small enough to re-verify by reading it.

### The visual world: Two-Ink Press

The site is set as a risograph zine. The tokens live in `quartz.config.yaml`;
`quartz/styles/custom.scss` turns them into the page.

- **Palette.** Paper `#f7f2e6`, riso blue `#0057b8`, riso magenta `#ef2e8b`;
  dark mode is night paper `#131416` with the same two inks. No third hue.
- **Type.** Bricolage Grotesque for titles and headings, Source Serif 4 for the
  reading column, DM Mono for meta, counters and code. Fonts are downloaded
  once at build time (`configuration.fonts.fontOrigin: selfHosted`), so the
  site makes no request to Google.
- **Frame.** Home and article pages use Quartz's `full-width` frame: one
  column, no sidebars. `page-title`, `search` and `darkmode` move into the
  header row; the `/articles` folder page keeps the default frame and the
  explorer. Do not delete those layout overrides: without them, the full-width
  frame has no site title or theme control. `reader-mode` is **not** enabled:
  its only effect in Quartz 5 is fading the sidebars, and this frame has none,
  so the button changed nothing.
- **Home.** `index.md`'s title is the masthead. The line `Contents` is styled
  into the contents heading; the list below becomes a two-column, numbered
  sheet. The row numbers are CSS counters over the list itself (01 upward), so
  adding or removing an essay needs no other edit.
- **Article.** The title is set uppercase with a two-plate misregistration
  (`text-shadow`), the first paragraph gets a magenta drop cap, and callouts
  read as printed provenance notes. These are CSS-only; the Markdown stays
  plain.
- **Popovers need `.page`.** On hover, Quartz copies the target's
  `.popover-hint` nodes into the *current* document, so the previewed article
  still carries the slug of the page it was peeked from. Any rule keyed on
  `body[data-slug]` must therefore be scoped with `.page` (the real page is
  `body > .page`; the popover sits beside it), or the home page's contents-sheet
  styling reappears inside the preview. Popover-specific sizing lives under
  `.popover`.
- **No local render.** The preview in `.impeccable/port-preview/` is a DOM
  stand-in for reasoning, not a build. The Action is the verification.

## Folder structure

```
.
├── index.md                 # home page   → /blog/
├── about-me.md              #             → /blog/about-me
├── articles/                # one file per post → /blog/articles/<filename>
├── quartz.config.yaml       # Quartz 5 config, extends: default
├── quartz/styles/custom.scss # the Two-Ink Press skin (copied by the action)
├── PRODUCT.md               # product truth for the site, not published
├── AGENTS.md                # this file, not published
├── .github/workflows/deploy.yml
├── .obsidian/               # vault settings, partly gitignored
└── .gitignore
```

## What gets published

The repository root is passed to Quartz as the content directory, so **every
`.md` file outside `ignorePatterns` becomes a page**. `index.md` is the home
page; adding another root-level file adds another root-level page.

`ignorePatterns` in `quartz.config.yaml` currently excludes `private`,
`templates`, `.obsidian`, `.impeccable`, `README.md`, `AGENTS.md`, `PRODUCT.md`.
A new non-content Markdown file at the root must be added to that list,
otherwise it ships as a public page.

Note that `ignorePatterns` **replaces** Quartz's default value instead of
merging with it, which is why the three defaults are repeated in the file. Keep
all entries together when editing.

## The home page article list is written by hand

`index.md` lists every article newest first as plain Markdown links, because
Quartz has no way to render a *filtered* page list inside a Markdown body:

- `PageList` only exists on generated pages — `@quartz-community/folder-page`
  (that is what `/articles` is) and `@quartz-community/tag-page`.
- `@quartz-community/recent-notes` is a layout component, not body content. Its
  default filter is `() => true`, so on a vault like this one it would also list
  `about-me.md` and the home page, and narrowing it to `articles/` needs a
  `filter` function in `quartz.ts` — a file this repo deliberately does not have.

So when an article is added, insert its line into `index.md` in date order and
stop there: the numbering comes from the list, and `/articles` regenerates
itself. Nothing on the home page states a total, deliberately — the archive is
expected to keep growing.

Sorting by date depends on `defaultDateType`, which the config sets to
`created` (see the comment there). Keep it: the `modified` date comes from git,
and one commit touched every article, so `modified` ordering collapses.

## Frontmatter rules

`title` and `date` are load-bearing; everything else is optional.

- **`title`** — required for every page. Filenames are URL slugs
  (`why-is-rxjs-unreadable.md`), and Quartz falls back to the *filename* when
  `title` is missing, which would publish "why-is-rxjs-unreadable" as a heading.
- **`date`** — required for articles, `YYYY-MM-DD`. Quartz falls back to the
  Git commit date when it is absent, and the `migrate to use quartz` commit
  touched every article, so all posts would collapse to that one date.
- **`description`** — optional, used only for `<meta name="description">` and
  link previews. Currently set on `index.md` only.

Do not add an `# H1` to the body of a page. Quartz already renders the
frontmatter `title` as the page heading; a second one duplicates the title and
pollutes the table of contents.

### The Properties block is not a frontmatter problem

Obsidian draws the YAML frontmatter as a "Properties" table at the top of a
note. That is a *view* setting, not content: `.obsidian/app.json` sets
`"propertiesInDocument": "hidden"` so notes open as plain text.

Quartz never renders frontmatter as a block — it only reads the fields. So when
someone asks to get rid of "that properties section", change the Obsidian
setting; **do not delete the frontmatter**, which would break titles and dates
on the published site.

## URLs and links

- `baseUrl` is `strawberry-choco.github.io/blog`: this is a GitHub *project*
  page, so every URL lives under `/blog`. Quartz prepends that prefix itself.
  Never hardcode `/blog` in a link or in `baseUrl` itself.
- Internal links are plain Markdown links, no wikilinks. Sibling files use a
  relative, extension-less path (`./defining-boundaries`); top-level pages use a
  root-absolute path (`/articles`, `/about-me`).
- Filenames are the URL, so renaming an article breaks inbound links. If a file
  must be renamed, add `aliases` (redirects) or keep the old name.

## Obsidian settings in the repo

`.obsidian/` is committed selectively, because these files decide how notes,
links and attachments are written:

- **Tracked:** `app.json`, `appearance.json`, `core-plugins.json`.
- **Ignored:** `workspace.json` (pane layout, conflicts constantly),
  `graph.json`, `plugins/`, caches, `.trash/`.

Do not commit layout state, and do not flip `propertiesInDocument` back to
`visible` or `source` "to make properties reachable" — the sidebar Properties
view still works with them hidden.

## Quartz config touchpoints

`quartz.config.yaml` is intentionally small and inherits everything else from
`default`. Things that are deliberate, not oversights:

- `analytics: null` — no third-party scripts on the site.
- `pageTitleSuffix: ""` — no "| Strawberry Choco's blog" appended to titles.
- The graph plugin is disabled (`@quartz-community/graph`), because a blog is
  read top to bottom rather than browsed as a digital garden. Explorer, search,
  backlinks and the table of contents come from the defaults.

## Editing style

- Articles live in `articles/`, are written in English, and open with a
  `> [!info]` callout noting the original publication when they are cross-posts.
- Code fences are annotated with a language (`typescript`, `bash`, ...).
- External links are absolute URLs; internal links follow the rules above.
- Keep commit-sized changes focused; the site rebuilds on every push to
  `master`.
