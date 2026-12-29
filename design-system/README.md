# USM Slides

A minimalist, modern, high-contrast system for HTML lecture slides at the University of Southern Maine. Its palette uses the two USM brand colors: **navy `#002E5D`** and **gold `#F5A706`**, plus neutrals tinted toward the navy. Type is **Inter**, one sans family in eight sizes. The logo is never used on slides. The idea throughout: one idea per slide, lots of white space, navy for words, gold for emphasis.

**Only the color rules are strict.** Type sizes, spacing, layouts and shapes are defaults: use them unless a slide needs something else. Two more things are fixed: **no footers** and **no branding** anywhere on a slide. Branding means a presenter name, an email or other contact details, an institution name, a course code or class name, a week or module label, or a logo.

## Files

Everything lives in this folder, `design-system/`. The master copy is in the `slides-template` repository on GitHub, and each course repository carries its own copy:

| File | What |
| --- | --- |
| `README.md` | These rules |
| `tokens.json` | Colors, type scale, spacing, radius, strokes as data |
| `usm-slides.css` | CSS variables for every token plus the slide classes (`usm-slide`, `usm-slide--navy`, `usm-eyebrow`, `usm-display`, `usm-h1`, `usm-h2`, `usm-lead`, `usm-body`, `usm-stat`, `usm-caption`, `usm-bar`, `usm-edge`, `usm-mark`, `usm-list`, `usm-panel`, `usm-cols`) |
| `usm-reveal.css` | Styles for decks presented with reveal.js: the slide canvas inside reveal and the navy/gold chrome |
| `usm-reveal.js` | Starts reveal.js with the standard setup (plugins, menu, chalkboard, slide number, progress bar) |
| `revealjs/` | reveal.js 5.1 and its plugins, the same builds the Course Slides (Quarto) decks use |
| `reveal-sample.html` | The seven layouts as a working reveal.js deck with fragments and speaker notes; copy it to start a deck |

Decks link the files relatively, e.g. a deck at the top of a repository uses `<link rel="stylesheet" href="design-system/usm-slides.css">`. When a token changes, update `tokens.json`, `usm-slides.css` and this README together. When the reveal setup changes, update `usm-reveal.css`, `usm-reveal.js` and the "Presenting with reveal.js" section together.

A **viewer artifact** ("USM Slides" design system in Claude) shows swatches, the type scale and slide previews. It is regenerated from the `slides-template` repository on request; edits made in the artifact are not synced back. Change the files in `slides-template` first, then copy the change into each course repository that should receive it.

## Principles

1. **High contrast first.** Every text color pair is 6.5:1 or better, so slides read on a washed-out classroom projector. The table below lists each pair.
2. **Minimal by default.** White slides, square corners, and the gold accent bar (`stroke-accent`, `accent-length`) as the usual decoration. Rounded corners, shadows and other shapes are fine when a slide needs them, as long as they stay in the palette.
3. **Navy speaks, gold points.** Navy carries headings and full-bleed title and section slides. Gold is for bars, shapes, one highlighted word on a navy slide, or a chart's single emphasized series. Never for text on white.
4. **Headlines are sentences.** A content slide's `h2` states the takeaway ("Demand falls when price rises"), not a topic label ("Demand").
5. **No footers, no branding.** Slides never carry a footer, a presenter name, an email or other contact details, an institution name, a course code, a class name, a week or module label or a logo. The slide number and progress bar come from reveal.js, not from the slide.

## Color

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | #002E5D | Headings on white; title and section slide backgrounds |
| `gold` | #F5A706 | Accent bar, shapes, highlights; text only on navy |
| `navy-deep` | #001F40 | A band that must stand apart from a navy slide |
| `surface` | #FFFFFF | Default slide background |
| `surface-subtle` | #F3F5F8 | Panels, tables, code blocks |
| `line` | #C9D1DB | Hairline rules (decorative only) |
| `ink` | #0D1B2A | Body text |
| `ink-muted` | #4A5A6E | Captions and sources |
| `on-navy` | #FFFFFF | Text on navy |
| `on-navy-muted` | #B8C4D4 | Secondary text on navy |
| `on-gold` | = navy | Text on a gold fill |

**Contrast (WCAG):** navy on white 13.6 · ink on white 17.4 · ink-muted on white 7.1, on surface-subtle 6.5 · white on navy 13.6 · on-navy-muted on navy 7.7 · gold on navy 6.7 · navy on gold 6.7. **Gold on white is 2.0, so it fails as text.** Use gold on white only for solid shapes of at least 8px.

**Palette is strict.** No extra hues. For charts, emphasize one series in gold or navy and draw the rest in `ink-muted` or `line`. If a chart really needs more than three categories, tell them apart by lightness (navy → ink-muted → line) and label them directly. Don't rely on a legend.

## Typography

Inter, loaded from Google Fonts (weights 400, 500, 700, 800):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&display=swap" rel="stylesheet">
```

Sizes assume a **1920 × 1080** slide canvas. Scale the whole slide, not the type.

| Style | Size / line height / weight | Use |
| --- | --- | --- |
| `display` | 128 / 0.95 / 800, −3% tracking | Title slide title |
| `h1` | 80 / 1.0 / 700 | Section slide title |
| `h2` | 56 / 1.1 / 700 | Content slide headline |
| `lead` | 40 / 1.3 / 400 | Subtitle, single statement |
| `body` | 32 / 1.4 / 400 | Bullets, paragraphs (minimum reading size) |
| `stat` | 200 / 0.9 / 800 | One big number |
| `eyebrow` | 22 / 1.2 / 700, uppercase, +14% tracking | Kicker above a title |
| `caption` | 22 / 1.35 / 500 | Sources, footnotes |

Rules: left-aligned, never justified. No more than 5 bullets and about 40 words of body text per slide. Bold (700) for emphasis; no italics for emphasis, no underlines except links. Numbers use `font-variant-numeric: tabular-nums`.

## Layout

- **Canvas** 1920 × 1080. **Safe margins** `space-16` (128px) left and right, `space-12` (96px) top and bottom.
- **Grid** 12 columns with a `space-6` (48px) gutter. Text columns span at most 8 of them (about 60 characters per line at `body`).
- **Rhythm**: eyebrow → `space-4` → title → `space-6` → body. Bullets are `space-3` apart.
- **Corners** are square by default (`radius-none`), with `radius-sm` on small tags. Round them when a slide needs it.

## Slide types

| Layout | Background | Pattern |
| --- | --- | --- |
| **Title** | navy | Gold eyebrow, white `display` title, gold bar under the title, `on-navy-muted` subtitle about the topic (never a name or institution) |
| **Section** | navy | Large gold section number (`stat`), white `h1`, gold `stroke-accent` down the left edge |
| **Content** | white | Navy `eyebrow`, navy `h2` with gold bar under it, `ink` body |
| **Statement** | white | One `lead`- or `h1`-sized sentence in navy, one key word may sit on a gold highlight |
| **Stat** | white | Navy `stat` number, gold bar, `body` explanation, `caption` source |
| **Two-column** | white | `h2` across the top, two 6-column blocks or a text + figure split |
| **Closing** | navy | Mirrors the title slide: gold eyebrow, white `display` prompt, gold bar. No contact details |

`reveal-sample.html` shows each one as a working deck.

## Presenting with reveal.js

Decks are presented with reveal.js 5.1, set up the same way as the Course Slides (Quarto) decks. `reveal-sample.html` is a working deck: copy it, fix the paths (a deck at the top of a repository uses `design-system/revealjs/...`, `design-system/usm-slides.css`, `design-system/usm-reveal.css`, `design-system/usm-reveal.js`) and replace the slides.

**A deck**

```html
<div class="reveal"><div class="slides">
  <section class="usm-slide" id="demand" data-menu-title="Demand falls when price rises">
    <p class="usm-eyebrow">Demand</p>
    <h2 class="usm-h2" style="margin-top:32px">Demand falls when price rises, all else equal</h2>
    <span class="usm-bar" style="margin-top:32px"></span>
    <ul class="usm-list usm-body" style="margin-top:64px">
      <li>The law of demand holds for almost every normal good</li>
      <li class="fragment" data-notes="Note for this bullet.">Income, tastes and related prices shift the whole curve</li>
    </ul>
    <aside class="notes">Note for the slide as it first appears.</aside>
  </section>
</div></div>
```

- Each slide is a `<section class="usm-slide">`: the same 1920 × 1080 canvas and classes as before. Navy slides add `usm-slide--navy`; `usm-reveal.js` makes their background full-bleed and switches the chrome to gold.
- `id` sets the slide's link (`deck.html#/demand`); `data-menu-title` sets its name in the menu.
- **Steps are fragments.** Add `class="fragment"` to anything that should appear on the next press. Speaker notes go in `<aside class="notes">`; a fragment's own note goes in its `data-notes` attribute and replaces the slide note while that step is current.
- The head and script tags are in `reveal-sample.html`. Load order: `reset.css`, `reveal.css`, the plugin stylesheets, `usm-slides.css`, `usm-reveal.css`; then `reveal.js`, the plugins, and `usm-reveal.js` last.
- To change a reveal option for one deck, set `window.usmRevealConfig = { ... }` in a script tag before `usm-reveal.js`.

**What the setup gives every deck**

| Feature | How |
| --- | --- |
| Menu with slide list and Tools panel | button top right, or `M` |
| Chalkboard and notes canvas | buttons top right, or `B` and `C` (`D` downloads drawings) |
| Overview | `O` or `Esc` |
| Jump to slide | `G`, or a link such as `#/demand` |
| Speaker view with notes, next slide, timer | `S` |
| PDF export mode | `E`, then print to PDF |
| Scroll view | `R` |
| Search, zoom, keyboard help, pause | `Ctrl+Shift+F`, `Alt`+click, `?`, `.` |
| Slide number (`3 / 12`) and progress bar | bottom right and bottom edge, always on |

Canvas: 1920 × 1080 with no outer margin, transition none. Chrome colors follow the palette: navy on white slides, gold on navy slides. The setup leaves out math and code highlighting; add those plugins to a deck that needs them.

## Voice on slides

Plain, direct and short. Sentence case for every heading. No exclamation marks, no emoji.
