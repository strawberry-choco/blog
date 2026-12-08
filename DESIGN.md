---
name: Strawberry Choco
description: Two-Ink Press — essays on cheap paper, printed with one magenta plate and one blue plate.
colors:
  paper: "#f7f2e6"
  paper-shade: "#efe7d7"
  night-paper: "#131416"
  night-paper-shade: "#1c1d21"
  ink: "#161616"
  night-ink: "#f2ebdd"
  body-ink: "#4b4740"
  night-body-ink: "#bcb4a6"
  rule: "#d3c5ad"
  night-rule: "#3a3b40"
  muted-ink: "#6a6153"
  night-muted-ink: "#a79d8c"
  faint-ink: "#7a7062"
  night-faint-ink: "#948b7c"
  riso-blue: "#0057b8"
  night-riso-blue: "#71a8ff"
  riso-magenta: "#ef2e8b"
  night-riso-magenta: "#ff79bd"
  magenta-ink: "#c41867"
  night-magenta-ink: "#ff8cc4"
  marker: "#ffd9ea"
  night-marker: "#3a1a2b"
typography:
  masthead:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "0.01em"
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.9rem, 8.6vw, 7rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  quote:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.28
  body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.72
  label:
    fontFamily: "DM Mono, ui-monospace, monospace"
    fontSize: "0.68rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  none: "0"
spacing:
  xs: "0.35rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  xxl: "4rem"
components:
  masthead-title:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.masthead}"
  masthead-title-hover:
    backgroundColor: "transparent"
    textColor: "{colors.magenta-ink}"
  article-title:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  header-action:
    backgroundColor: "transparent"
    textColor: "{colors.body-ink}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.55rem"
    height: "2rem"
  header-action-hover:
    backgroundColor: "{colors.riso-magenta}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.55rem"
    height: "2rem"
  essay-chip:
    backgroundColor: "{colors.riso-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.25em 0.55em 0.2em"
  prose-link:
    backgroundColor: "transparent"
    textColor: "{colors.riso-blue}"
  prose-link-hover:
    backgroundColor: "{colors.riso-blue}"
    textColor: "{colors.paper}"
  pull-quote:
    backgroundColor: "transparent"
    textColor: "{colors.magenta-ink}"
    typography: "{typography.quote}"
  contents-entry:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  opening-paragraph:
    textColor: "{colors.body-ink}"
    typography: "{typography.body}"
  callout:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.body-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1rem"
  code-block:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.body-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1rem"
---

# Design System: Strawberry Choco

## Overview

**Creative North Star: "The Two-Ink Press"**

This is a press, not a container. One cheap sheet of paper goes in; two plates come down on it — a magenta plate and a blue plate — and everything you see is the result of that mechanical fact. Titles are set tight and heavy and then deliberately out of register, so the magenta sits two pixels low and the blue three pixels left. What looks like decoration is the physical accident of a press that was not quite aligned. The frame gets to be playful about this. The reading column does not.

The system exists to carry essays, so its ambition is spent in places that do not tax the reader: a masthead that could be a cover, a contents sheet numbered like a table of contents, a drop cap that lands in magenta, pull-quotes wide enough to be scanned. Inside the prose, restraint is the expression — a serif at a comfortable measure, headings anchored by hairline rules, no shadows, no cards, no chrome. The paper is never white and the night mode is never black; both are paper with ink on them.

The palette is exactly two printing inks plus the paper they sit on. There is no third accent, no gradient, no tint ladder. Where a normal interface would reach for a soft grey card to create separation, this one reaches for a 1px rule or a slightly darker sheet. Where it would reach for a shadow, this one reaches for a thicker rule. Density is editorial rather than lush: generous vertical rhythm, small uppercase mono labels, and a lot of air around short paragraphs.

**Key Characteristics:**
- Two inks only: riso blue for links and system marks, riso magenta for hover, quotes and the drop cap.
- Misregistration, not gradient: offset `text-shadow` on every title, blue up-left and magenta down-right.
- Everything is square. Radius is zero on buttons, callouts, inputs, code and images.
- Flat by default. No shadow exists anywhere in the system; depth comes from rules, paper tone and type weight.
- Frames may shout, columns must whisper: 1160px frame, 680px reading column.
- Night mode is the same two plates on night paper, not a desaturated copy.

## Colors

Two printing inks on warm paper, inverted at night into the same two inks on a cooler sheet.

### Primary
- **Riso Blue** (#0057b8): the system ink. Inline links, the "Essay" chip, the top rule of a callout, the focus ring, breadcrumb hover. In dark mode it lifts to **Night Riso Blue** (#71a8ff) so it still reads as ink rather than as a glowing UI accent.
- **Riso Magenta** (#ef2e8b): the interaction ink. Hover fills on header controls, the left rule of a pull-quote, the drop cap, the dot screen beside the masthead, selection. Never used to fill a large surface. Dark mode: **Night Riso Magenta** (#ff79bd).
- **Magenta Ink** (#c41867): the readable form of magenta, used where magenta text has to survive AA on paper — pull-quote text, hovered contents-sheet links, the list counter. Dark mode: **Night Magenta Ink** (#ff8cc4). Raw riso magenta is too light to carry text; this is the press being honest about ink absorption.

### Neutral
- **Paper** (#f7f2e6): the page. Warm, slightly yellow, never white. **Night Paper** (#131416) at night — cooler and darker than the day sheet.
- **Paper Shade** (#efe7d7): the second sheet, used for code blocks, inline code, callouts. Depth without shadow. Night: **Night Paper Shade** (#1c1d21).
- **Ink** (#161616): headings, rules, the header underline, table head rules, borders on code and images. Night: **Night Ink** (#f2ebdd).
- **Body Ink** (#4b4740): prose. Softer than the heading black, still AA on paper. Night: **Night Body Ink** (#bcb4a6).
- **Rule** (#d3c5ad): hairlines — the 1px dividers under meta lines, contents entries, table rows, images. Night: **Night Rule** (#3a3b40).
- **Muted Ink** (#6a6153): breadcrumbs, dates, footer, table headers, meta labels. Night: **Night Muted Ink** (#a79d8c).
- **Faint Ink** (#7a7062): Quartz's own chrome only (scrollbar thumb, inherited component borders). Do not use it in new surfaces; reach for Muted Ink. Night: **Night Faint Ink** (#948b7c).
- **Marker** (#ffd9ea): the text-highlight wash behind search hits. Night: **Night Marker** (#3a1a2b).

### Named Rules
**The Two Plates Rule.** There are two inks and no third. No gradients, no opacity ramps of the accent, no invented teal or amber for states. A state is expressed by swapping which plate is on top — blue text becomes a blue block with paper text; magenta fills a control that was transparent.

**The Paper-First Rule.** Backgrounds are paper, never `#fff` and never `#000`. If a surface needs to separate itself, it uses Paper Shade, not a shadow and not a lighter grey.

**The Interaction Ink Rule.** Magenta is the press reacting to a finger. It belongs to hover, focus, selection, drop caps and quotes. If magenta appears in a resting body-copy state, something is wrong.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, sans-serif)
**Body Font:** Source Serif 4 (with Georgia, serif)
**Label/Mono Font:** DM Mono (with ui-monospace, monospace)

**Character:** A variable grotesque with visible joints against a warm text serif — the headline face looks machined and slightly awkward, the reading face looks like a book. The mono is the press's own voice: labels, dates, counters, footers, all uppercase and small. Three faces, three jobs, no overlap.

### Hierarchy
- **Display** (800, `clamp(2.9rem, 8.6vw, 7rem)`, 0.86): the home masthead only. Uppercase, tracked tight (`-0.045em`), balanced, capped at 760px, with the 5px/4px and -4px/-3px two-plate shadow. At 800px it drops to `clamp(2.5rem, 11vw, 4rem)` with a 3px/2px shadow.
- **Headline** (800, `clamp(2.1rem, 4.6vw, 3.4rem)`, 0.95): the article title. Same misregistration at 3px/2px and -2px/-2px. Popover previews reuse it at 1.55rem with a 2px/1.5px shadow.
- **Title** (700, 1.6rem, 1.15): `h2` in prose. Uppercase is not used here; instead it opens with a 2px ink rule above it, which is what separates sections.
- **Subtitle** (700, 0.95rem, 1.15, `0.07em`, uppercase): `h3`. The same size as `h4` but set in caps and tracked out, so hierarchy is carried by case rather than by size.
- **Body** (400, 1.1rem, 1.72): Source Serif 4 in a 680px column, roughly 65–70 characters. Mobile drops to 1.02rem. The home intro is the exception: 1.35rem at weight 600 and a 52ch measure.
- **Label** (400/500, 0.68rem, `0.06em`–`0.08em`, uppercase): DM Mono. Breadcrumbs, dates, the meta line, the contents-sheet numbers, table headers, footer links, header controls.
- **Quote** (700, 1.4rem, 1.28): Bricolage Grotesque in Magenta Ink, held to 32ch, behind a 6px magenta rule.

### Named Rules
**The Three Voices Rule.** Bricolage Grotesque never sets a paragraph. Source Serif 4 never sets a label. DM Mono never sets anything a reader reads for more than one line. Any new surface that breaks this has broken the press.

**The Uppercase Is Structural Rule.** Caps belong to titles, `h3`, labels and meta. Never in body copy, never for emphasis inside a sentence — that is what `strong` set in Ink is for.

**The Measure Rule.** Prose is 680px or narrower; pull-quotes are 32ch; the home intro is 52ch; home paragraphs are 65ch. Long lines are the one failure this system cannot style its way out of.

## Layout

A 1160px frame with 2rem gutters holds everything, centred, no sidebars on any content page (`full-width` template; `padding: 0` on the body, padding moved to `.center`). Inside that frame three widths nest: the frame itself, an 820px title block, and a 680px reading column. The home page is the one surface that uses the full 1160px for its contents sheet, because a two-column index is the point.

The vertical model is rule-driven. The header closes with a 2px ink rule; the meta line closes with a 1px hairline; contents entries close with hairlines; the colophon opens with a hairline; the footer opens with a 1px ink rule. Nothing is separated by space alone, and nothing is separated by a container.

The contents sheet is a two-column list with a 4rem gap, `break-inside: avoid` per entry, and a CSS counter printed as a leading-zero number in Magenta Ink. Each entry is a two-line block: title in Bricolage 600 at 1.03rem, date in mono at 0.68rem. At 800px it collapses to one column.

Breakpoints are coarse and few: 1100px drops the masthead dot screen; 800px tightens gutters to 1.25rem, shrinks the masthead, hides the search label, and collapses the contents to a single column. There is no tablet-specific state between them, on purpose.

`/articles` is the one page that keeps Quartz's default frame and its explorer sidebar, because an archive is a place to browse rather than to read. Everything else is stripped.

### Named Rules
**The Frame vs Column Rule.** Chrome lives at 1160px; prose lives at 680px. A paragraph that touches the frame edge is a bug, not a style choice.

**The Rule Before Box Rule.** When two things need to look separate, add a 1px Rule or a 2px Ink rule. Do not add a card, a background panel or a shadow.

## Elevation & Depth

There are no shadows in this system. Not on cards, not on controls, not on hover, not on focus. The press is flat: paper lies on a table, ink sits on paper, and that is the whole physical model. Depth is conveyed by three things only: the 2px ink rules that close a section, the 1px hairlines that divide rows, and the Paper Shade tint that marks an inset surface (code, callouts). The offset `text-shadow` on titles is a fourth mark on the page but not depth — it is misregistration.

The only floating surface is the hover preview, and the skin adds nothing to it: Quartz's own popover keeps its default border and background, while the skin rescales the title, drop cap and shadow so a peek reads at preview size.

### Named Rules
**The Flat Ink Rule.** `box-shadow` is banned. If a surface must float, it gets a border and a Paper Shade, or it does not float. Hover states never lift, scale or glow; they change color.

**The Misregistration Rule.** A text-shadow offset on this site means "second plate", never "drop shadow". It is hard-edged, in Riso Magenta and Riso Blue, and only on Bricolage titles. Never blur it. The cursor trail is the same misregistration in time: the plate lags, then registers.

## Shapes

Square is the form language. Every radius in the system is 0 — header controls, callout boxes, code blocks, inline code, images, table cells. Nothing is rounded, nothing is pill-shaped, nothing has a soft corner. The only non-rectangular form is the dot screen (a 9px radial-gradient grid) that sits to the right of the masthead at 72% opacity and disappears below 1100px.

Borders are the shape vocabulary: 2px Ink under the header and above `h2` and `hr`, 1px Rule under meta and rows, 6px Magenta on the left of a quote, 1px Ink around code blocks and images, 2px Blue along the top of a callout.

## Components

Everything is a printed element: stamped, ruled, or set in type. Controls are square stamps that invert on hover; prose elements are defined by hairlines rather than by containers.

### Buttons
- **Shape:** square, `border-radius: 0`.
- **Header action** (search, theme): transparent background, 1px Rule border, DM Mono 0.68rem uppercase at `0.07em`, 2rem tall, `0.25rem 0.55rem` padding, Body Ink. The theme toggle is a 2rem × 2rem square with the icon in flow, painted `currentColor`.
- **Hover / Focus:** border goes Ink, background fills Riso Magenta, text and icon go #161616. Instant, no transition. Focus is a 2px Riso Blue outline at 3px offset.

### Chips
- **Style:** the "Essay" mark on an article's meta line: Riso Blue background, paper-coloured DM Mono at 0.68rem uppercase, `0.25em 0.55em 0.2em` padding, no radius, no border. It is generated by `::before`, not markup, so the vault stays clean.
- **State:** static. There is no selected state and no filter chip anywhere on the site.

### Cards / Containers
- **Corner Style:** square.
- **Background:** Paper Shade only, and only for callouts and code.
- **Shadow Strategy:** none — see Elevation.
- **Border:** callouts carry 1px Rule with a 2px Riso Blue top edge; code blocks carry 1px Ink.
- **Internal Padding:** 0.8rem–1rem.

### Inputs / Fields
Nothing is styled as a form on the public site; search is a Quartz modal that inherits the theme tokens. If an input is ever added: 1px Rule stroke, Paper background, square corners, DM Mono label above, and a 2px Riso Blue focus outline — never a glow or a filled field.

### Cursor
The pointer is a stamp, not an arrow, and it carries the same misregistration as the titles at 1px scale.
- **Idle:** a 12px square of Ink with the Riso Magenta plate 3px low and right, its hot spot at the stamp's centre. Body, headings, code, everything the page does not name otherwise.
- **Link:** the stamp grows to 16px and the plates swap — Riso Magenta in front, Riso Blue behind. Anchors, buttons, the header controls, folder rows.
- **Caret:** the stamp turned on edge — a 2px Ink rule 16px tall with the magenta plate at its lower-right corner. Prose paragraphs, list items, table cells, quotes, and any text field.
- **Trail:** the second plate is not welded to the stamp. A 55%-ink copy of the current plate follows the pointer with a 38ms lag and settles under the real plate; the native cursor stays at full ink. It is a single screen of the existing ink, not a third colour or a fade ramp. Off on coarse pointers and under `prefers-reduced-motion`.
- **Artwork:** an SVG data URI, so the inks cannot be CSS variables — the two plates are written out twice, the night pair under `html[saved-theme="dark"]`. Each `url()` keeps its keyword fallback (`auto`, `pointer`, `text`), which is the path Safari takes: WebKit has never rendered SVG cursors, so it shows its own and the stamp simply does not exist there.
- **Rule:** the cursor is chrome, not content. No third ink, no blur, no size animation on hover; the hover is a plate swap, and the hot spot stays at the middle of the mark so it never lies about where a click lands.

### Navigation
- **Header:** a single row, 2px Ink underline, site title left in Bricolage 1.05rem/800 uppercase at `0.01em`, controls right in DM Mono. The title turns Magenta Ink on hover; the controls invert to magenta.
- **Breadcrumbs:** DM Mono 0.68rem uppercase in Muted Ink, above the title, links turning Riso Blue on hover. Hidden on home and colophon.
- **Archive sidebar:** `/articles` only — Quartz's explorer at 0.72rem DM Mono, links in Body Ink, Riso Blue on hover.
- **Mobile:** labels drop, controls become squares, gutters tighten; the header never becomes a hamburger.

### Contents Sheet (signature)
The home page is a printed table of contents, not a list of cards. Two columns of hairline-separated entries, each prefixed by a leading-zero counter in Magenta Ink, title and date stacked; the section opens with a "Contents" heading underlined by a 4px Ink rule and ends with a mono colophon line. Hovering an entry's title turns it Magenta Ink with a 2px underline at 3px offset.

### Article Frame (signature)
Title in Bricolage 800 uppercase with the two-plate shadow, a breadcrumb above, an Essay chip and date below on a hairline, then prose. The first paragraph carries a 3.6em drop cap in Magenta Ink, Bricolage 800 at 0.76 line-height, floated with `0.05em 0.09em 0 0` margins. If a post opens with a callout, the drop cap moves to the paragraph after it.

## Do's and Don'ts

### Do:
- **Do** keep every surface square: `border-radius: 0` on buttons, callouts, code, images, inputs.
- **Do** build separation from 1px Rule hairlines, 2px Ink section rules, and Paper Shade — in that order of preference.
- **Do** set titles in Bricolage Grotesque 800, uppercase, tracked tight, with the hard two-plate `text-shadow` (magenta down-right, blue up-left, no blur).
- **Do** use Riso Magenta only as an interaction or press mark: hover fills, drop caps, quote rules, counters, selection.
- **Do** keep prose inside 680px and at 1.72 line-height; keep labels at 0.68rem DM Mono uppercase.
- **Do** define both light and dark values for every new color, and check AA on Night Paper as well as Paper.
- **Do** respect `prefers-reduced-motion` — the skin already collapses all transitions and animations to 0.001ms.

### Don't:
- **Don't** add a third ink, a gradient, an opacity ramp of an accent, or a tinted "success/error" palette. State changes swap plates or change weight.
- **Don't** use `box-shadow` for elevation, focus, hover or cards. Hover never lifts or scales.
- **Don't** set a paragraph in Bricolage Grotesque or DM Mono; don't put serif type in a label.
- **Don't** put magenta in resting body copy, or raw Riso Magenta as text where Magenta Ink is required for contrast.
- **Don't** use white `#fff` or black `#000` as a background, and don't desaturate night mode into grey.
- **Don't** introduce cards, panels, pills, or rounded corners to separate content that a rule can separate.
- **Don't** widen the reading column, or let the frame's playful chrome (dot screen, misregistration) cross into the prose.
