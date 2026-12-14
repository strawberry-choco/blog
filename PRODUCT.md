# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Software engineers, mostly mid-to-senior, who arrive from a link, a search result, or a
colleague's pointer, and usually while working on the same class of decision the post is
about. They read on desktop and on a phone, often in one sitting. On arrival they are
deciding whether this author's judgement is worth their attention — the content has to
answer that in the first screen, not the bio.

The second user is the author: the same files are his working notes in Obsidian, so every
page has to stay worth opening as plain Markdown.

## Product Purpose

Publish essays about the parts of software engineering that tutorials leave out — where to
draw boundaries, how state changes leak across a system, why some abstractions cost more
than they save — and give a reader a reason to come back for the next one.

Success is measured in return visits, not raw reach: a reader arrives, finishes the piece,
and later comes back on his own. The site exists to be read and re-read, not to be counted.

## Positioning

Written from the position of judgement after the mistake rather than from documentation. The
author says what he got wrong before he understood it, and the essay is the working-out, not
the answer key. A neighbouring "how to test in five steps" blog cannot truthfully copy that,
because the claim is experience-shaped: the value is in the reasoning being visible, including
where it first went wrong.

## Operating Context

- Markdown edited in Obsidian is the single source of truth. The repository root **is** the
  vault; Obsidian and Quartz read the same files.
- Publishing happens entirely in GitHub Actions through `quartz-community/action@v1`. Nothing
  builds on the author's machine, and no local preview exists.
- The action checks out its own Quartz 5 (5.4.0+) release. The repository deliberately holds
  only content plus `quartz.config.yaml`.
- The action copies two optional paths from the repository over Quartz's own before building:
  `quartz/styles/custom.scss` (custom styles) and `quartz/static/` (favicon, social image,
  files served from `/static/`). These are the sanctioned extension points for anything the
  config cannot express.
- The site is a GitHub *project* page at `strawberry-choco.github.io/blog`, so every URL lives
  under `/blog` and the prefix is applied by Quartz, never written by hand.
- Several posts are cross-posts; when they are, a `> [!info]` callout at the top names the
  original publication.
- The home page list of articles is maintained by hand in `index.md`, newest first, because
  Quartz cannot render a filtered page list inside a Markdown body.
- Verification of any change is the Action run after a push to `master`. There is no other
  way to look at the rendered site.

## Capabilities and Constraints

Confirmed today:

- Twelve published essays (2022-08 → 2024-07), all in English, all software engineering.
- Two content shapes going forward: mostly long essays, plus occasional short notes. The two
  must be distinguishable to a reader. The mechanism — separate folder, tag, or callout
  convention — is **undecided**.
- Theme levers: `theme.colors` (separate `lightMode` / `darkMode` values for light, lightgray,
  gray, darkgray, dark, secondary, tertiary, highlight, textHighlight), `theme.typography`
  (title, header, body, code, with weights), `configuration.fonts.fontOrigin: selfHosted`,
  plugin options and `layout`. The masthead, contents sheet, article frame and drop cap live in
  `quartz/styles/custom.scss`, which the action copies in. Quartz 5 has **no** `customCss`
  config key, so this is the only way to reach that CSS.
- Frontmatter `title` and `date` are load-bearing; `date` must be `YYYY-MM-DD` because the git
  dates collapse onto the migration commit. Bodies carry no `# H1`.
- Third-party scripts are off (`analytics: null`) and that is deliberate.
- The graph plugin is disabled on purpose: a blog is read top to bottom, not browsed as a garden.
- A feed is expected from Quartz's default plugins but has **not** been verified against the
  deployed output. Confirm before promising one.

Undecided, do not assume:

- Whether short notes get their own route or list, or sit inline with the essays.
- Whether there is any subscription or contact mechanism beyond a feed.
- Whether tags are ever used (none are, on any post).
- Whether the site will ever leave `strawberry-choco.github.io/blog`.

Hard limits, from `AGENTS.md` and reconfirmed here:

- No `package.json`, lockfile, `node_modules/`, vendored `quartz/` copy, or local Quartz install.
- No committed `public/` or `.quartz-cache/`.
- A new non-content `.md` file at the repository root must be added to `ignorePatterns` in
  `quartz.config.yaml` or it ships as a public page. `ignorePatterns` **replaces** Quartz's
  defaults rather than merging, so the default entries must stay in the list.

## Brand Commitments

- The name is **Strawberry Choco** (`pageTitle: "Strawberry Choco's blog"`, GitHub handle
  `strawberry-choco`). It is established and should not be re-litigated.
- `pageTitleSuffix` stays empty: no "| Strawberry Choco's blog" appended to page titles.
- Voice: first person, plain, unhurried, willing to admit error. No marketing register, no
  exclamation marks, no listicle framing, no "delve into". Hedging is rare and deliberate.
  Claims are made in the first person and are the author's own experience.
- Language is English, throughout, including new content.
- Visual world: **Two-Ink Press**, chosen 2026-12. Paper `#f7f2e6`, riso blue
  `#0057b8`, riso magenta `#ef2e8b`; dark mode is night paper `#131416` with the same two
  inks. Bricolage Grotesque for titles, Literata for the reading column, DM Mono for
  meta. Fonts are self-hosted at build time. The frame may be playful; the reading column
  stays quiet. `quartz/styles/custom.scss` carries the skin.
- No logo has been chosen. The favicon is the S stamp: an ink square with a magenta S
  and the magenta plate offset behind it, on paper. `quartz/static/icon.png` is the
  512px source; `quartz/static/` also holds the pointer trail and the OFL notices for
  Bricolage Grotesque, Literata, and DM Mono.

## Evidence on Hand

- `articles/` — twelve real published essays, the actual proof of the positioning. Quotable
  fragments for any new surface must come from these, not from invention.
- `index.md` — the author's own one-paragraph description of what the blog is for.
- `about-me.md` — the author's own account: senior fullstack engineer, eight years, writes
  about judgement calls, off-clock interests in history and social science.
- `articles/assets/writing-integration-tests-with-medusajs/` — screenshots used by one post.

Absent, and must not be fabricated: reader counts or traffic claims, testimonials, press or
mentions, client or employer names, subscriber numbers, a headshot, a logo, a tagline beyond
what `index.md` already says.

## Product Principles

1. **The post is the product.** Every surface question is settled by asking whether it gets a
   reader into an essay and out the other side. Chrome that does not serve that loses.
2. **Return beats reach.** No mechanic that spends the reader's trust to buy a visit: no
   interstitials, no tracking, no gate in front of the prose.
3. **Judgement, never instruction.** Framing must not turn an essay into a tutorial, a listicle,
   or a thought-leadership post. If a caption or a label would fit a How-To blog, rewrite it.
4. **The frame may be loud; the column stays quiet.** Colour, stickers and misregistration
   belong to the masthead, the contents sheet and the article frame. Nothing inside the
   reading column competes with the prose; craft shows up in measure, rhythm, and typography.
5. **The vault stays readable.** Anything added must still read as plain Markdown in Obsidian.
   A feature that only works once rendered does not get to exist.

## Accessibility & Inclusion

Not established by the author; this is the baseline the work must hold regardless: WCAG AA
contrast in **both** light and dark mode, visible focus states, semantic heading order with a
single H1 from the frontmatter title, a readable measure at 200% zoom, 44px minimum touch
targets on mobile, and no motion that ignores `prefers-reduced-motion`.
