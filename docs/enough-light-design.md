# Enough Light — design

The rules the theme is built to. Section numbers are cited from code comments
(`design §5` and so on), so they stay put. The maintainer's working notes and
build history live outside this repository.

## 1. What it is

A calm, legible Obsidian theme: warm or cool paper by day, a quiet glow by
night. Seven light and seven dark palettes, chosen separately; bundled fonts so
every device looks the same; Style Settings controls for anyone who wants them.

## 2. Principles, in priority order

1. **Legibility first.** Every choice gives way to reading comfort. The contrast bar (§5) is a test, not a goal.
2. **Say it once.** Each visual signal does one job. A heading's level is carried by size and weight, helped by
   colour, never repeated with underlines, borders or icons. Glow is spent on headings and body text only. No
   stacked decoration (border + shadow + tint on one element). Every colour is defined once, in
   `src/palettes.mjs`, and read everywhere through variables.
3. **Calm.** Effects are optional and soft; nothing animates.
4. **Same on every device.** Mac, iPhone and iPad look the same (bundled fonts, §6) and stay fast.

**Anti-goals:** a heading or label you have to squint at; a glow that blurs letters; overlapping effects; a theme
that looks different on the phone; headings told apart only by colour.

## 3. Palettes

One light and one dark palette, picked in Style Settings; Obsidian's light/dark switch moves between them. The
defaults are **Honey Rust** (light) and **Espresso** (dark). The warm palettes come from eye tests in which
around 350 page-and-text pairs were rated for pleasure and ease of reading; the findings that shaped them:

- **Light pages:** under 6:1 is hard, 7–9:1 is the sweet spot, past 12:1 adds nothing.
- **Dark pages:** saturated colour (OKLCH chroma 0.10–0.13) at 9–10:1 reads best; pale near-white text scores lower.
- Rate the **pair**, not the page: the right text colour rescues a page.
- Weight 600 and a soft glow help; a heavy raised edge hurts.

Each palette defines page and sidebar backgrounds, body and muted text, H1–H6, link, accent, tag, callout, code,
selection and note-toolbar colours (keys documented at the top of `src/palettes.mjs`). Text-colour menus
(`src/text-colours.mjs`) and Obsidian's eight named colours (`src/ui-colours.mjs`, §9) are derived from each
palette at build time, at a fixed contrast on its hardest surface.

## 4. Settings panel (Style Settings)

Defined in `src/settings.mjs`; palette options and samples are generated from `src/palettes.mjs`.

- **Palettes**, with a sample of every choice.
- **Accent and text colours**: palette or Obsidian accent; text-colour families per mode; *Stronger text*;
  bold, italic and highlight colours.
- **Layout**: line width.
- **Effects**: heading glow, text glow, raised letters, dark-mode ombre (page fade, gradient headings).
- **Fonts**: four pairings (§6).
- **Headings H1–H6**: colour, size, font, weight, each with a live sample. A custom colour cannot be
  contrast-checked, and its description says so.

The theme must look right with no Style Settings at all: the default palettes answer to the bare
`.theme-light` / `.theme-dark` classes.

## 5. Legibility bar

WCAG contrast against the real background (for ombre: the worst point of both gradients). Values live in
`src/contrast.mjs` (`BAR`) and `npm test` fails any palette below them.

- Body text **≥ 7:1** on page, sidebar, callout and code backgrounds.
- Headings, links, tags, muted text, placeholders **≥ 4.5:1**; headings aim for ≥ 5.5:1.
- Named colours (callout icons, code highlighting) **≥ 4.5:1** on page, sidebar, callout and code backgrounds and on
  Obsidian's tinted states (destructive button, hovered menu item) (§9). Not held: code tokens inside a text
  selection, and red text on a phone's brief tap highlight (temporary states).
- UI marks (cursor, checkbox, focus ring) **≥ 3:1**.
- Glow never reduces contrast: letters stay solid, glow sits behind.
- Heading levels differ by size and weight; colour is never the only signal.
- `prefers-contrast: more` → muted text becomes body text, glow and raised edges off.

## 6. Fonts

Bundled (SIL OFL 1.1, Latin subset, woff2, base64 inside `theme.css`) so every device renders the same.
Atkinson Hyperlegible Next and Mono, Inter and JetBrains Mono are **variable** (one face per style covers the
weight range); Poppins and EL Mono C are static. `scripts/fetch-fonts.sh` rebuilds them.

| Pairing | Headings | Body |
|---|---|---|
| **D** (default) | Atkinson Hyperlegible Next | Atkinson Hyperlegible Next |
| A | Atkinson Hyperlegible Next | Atkinson Hyperlegible Mono |
| B | Poppins | JetBrains Mono |
| C | Inter | EL Mono C (IBM Plex Mono, renamed: "Plex" is a Reserved Font Name) |

Obsidian's own Appearance font fields still win when filled in. Size budget: `theme.css` ≤ 520 KB (test; raised from 500 in 0.0.25 for EL Mono C 600).

## 7. Coverage

Note body, tabs, sidebars and file lists, status bar, properties, Bases and Dataview tables, callouts, tags, code
blocks, blockquotes, tables, checkboxes, embeds, canvas and graph colours, the Note Toolbar plugin's band, the
Style Settings panel, the community theme page. Plugin UIs inherit the palette variables; they are not restyled
one by one.

## 8. Devices

Desktop and mobile. Effects are cheap: shadows only, static ombre backgrounds. On phones H1–H3 shrink a little
(`--el-hscale`) so an H1 does not wrap into three lines. Nothing in Style Settings may scroll sideways on a phone
(test).

## 9. Named colours

Obsidian builds callout icons, code highlighting, canvas cards and error/success/warning text from eight colours
(`--color-red` … `--color-pink`, plus `-rgb` forms). Their defaults are bright and cool, and on light pages four
of them fall to 1.7–2.8:1. The theme sets all eight per palette: a hue and colour strength each, pulled toward the
warm register, placed at 5.5:1 (light) or 6:1 (dark) on the palette's hardest surface. They stay quieter than body
text and at least 0.05 apart in OKLab so a warning never looks like a tip. Code tokens map onto them in
`src/css/10-base.css`; the quote callout, a fixed grey in Obsidian, uses muted text instead.

## 10. Build

Plain Node, no framework. `scripts/build.mjs` writes `theme.css` from the Style Settings block, fonts, generated
palette variables and the hand-written layers in `src/css/` (no colour literals there). CSS rules: no
`!important`, no ID selectors, nothing loaded from the network, low specificity so snippets can override.

## 11. Ombre (dark only, optional)

Gradient headings fade H1 → H2 colour (H2 → H3 for H2); the page fade runs between two page shades. Both ends of
both gradients must pass §5. Works with any dark palette.

## 12. Note Toolbar

The Note Toolbar plugin's band takes the palette's toolbar colour; buttons are plain and hover is a colour change
only. A "Today" button can use the palette's `--el-today` colour through a user snippet; the theme does not
target any one button.
