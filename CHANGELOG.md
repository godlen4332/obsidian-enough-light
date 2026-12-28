# Changelog

Every release of Enough Light, newest first. Each version has a GitHub release with `theme.css` and `manifest.json`.

## 0.0.26 (2026-12-28)

**Empty properties show on the small screen again**

- On a narrow phone screen (under 500px, such as a folding phone's outer screen) empty properties were hidden, so a
  blank field a template asks for, like a daily note's summary, could not be seen or filled. Every property now
  shows by default, and plugins such as Pretty Properties keep deciding what to hide.
- To hide empty properties anyway: Style Settings → Enough Light → Layout → **Small screen: hide empty properties**.
  The old "show empty properties" switch is gone.

## 0.0.25 (2026-12-25)

**Three readability fixes**

- **Red buttons read on every palette** (#13). With "Use Obsidian's accent colour" on, the text on red Delete and
  warning buttons, the Properties error marker and the Bases error badge could fall to 2.7:1 on dark palettes.
  It now uses a colour chosen for each palette's red (at least 5.5:1).
- **Bold stands out in pairing C** (#14). Without IBM Plex Mono installed, body text on the 600-weight palettes
  (Espresso, Burgundy, Deep Butter) drew at the same weight as bold. A real 600 face is now bundled
  (theme.css grows by about 23 KB).
- **Clearing a heading's font no longer breaks it** (#11). Emptying an "H1 font" … "H6 font" box left that heading in
  the body font. It now falls back to the pairing's heading font, and so does a font that isn't installed.

## 0.0.24 (2026-12-25)

**Style Settings sideways scroll, second fix**

(The 0.0.23 tag failed its checks and was never released.)

- 0.0.22 was not enough on a real iPhone. Each Enough Light row now clips its own width, and the Style Settings
  page on a phone can no longer scroll sideways.

## 0.0.22 (2026-12-25)

**Style Settings no longer scrolls sideways on iPhone**

- **Settings → Style Settings → Enough Light** fits the screen on iPhone. The long font names in the Fonts
  dropdown made the whole panel scroll sideways; a name too long for the box now ends in "…".

## 0.0.21 (2026-12-23)

**A compact layout for small phone screens**

- **Phone screens narrower than 500px** (such as the outer screen of a folding phone) get a compact note: text at
  85% of your size, a smaller note title that fits on one line, and a tighter Properties block with shorter rows,
  smaller type and a narrower label column, so values stop wrapping. Wider screens are unchanged.
- **Empty properties are hidden** on the small screen. The property you are typing in stays visible.
- **Settings → Style Settings → Enough Light → Layout:** text size, title size, show empty properties, or turn the
  small-screen layout off.

## 0.0.20 (2026-12-11)

**Colours that read everywhere, and a lighter file**

- **Callouts, code and canvas match your palette.** Obsidian's eight named colours (used for callout icons, code
  highlighting, canvas cards and warning text) were its own bright defaults; on light palettes some were hard to
  see. Each palette now sets all eight in its own warmer register, always easy to read on the page, sidebar,
  callouts and code blocks, and still easy to tell apart.
- **Quote callouts** use the palette's muted text instead of Obsidian's light grey.
- **Smaller theme file:** 625 KB → 482 KB. Atkinson Hyperlegible Next and Mono, Inter and JetBrains Mono are now
  variable fonts, so they draw every weight as set instead of rounding to the nearest bundled one. What you may
  notice in those fonts: medium-weight interface text (sidebar headings, the properties title) is a true medium
  (it drew as regular); where body text is semi-bold (most warm palettes), *italics* now match it (they drew one
  step heavier) and ***bold italic*** is a true extra-bold; pairing B's body text and pairing C's headings are a
  true semi-bold (they drew bold). Poppins and EL Mono C are unchanged.
- Docs for contributors (`docs/`), and this changelog.

## 0.0.19 (2026-12-05)

**Choose your text colour**

Settings → Style Settings → Enough Light → **Accent and text colours** has three new controls:
- **Dark mode text colour**: rose coral, coral, peach, amber or gold.
- **Light mode text colour**: rust, red-brown, wine or amber gold.
- **Stronger text**: a step more contrast.

Each colour is set to a comfortable contrast on whichever palette you're using: 9.5:1 on dark pages and 7.5:1 on light ones. So any combination stays easy to read. Leave the menu empty to keep the palette's own colour.

Under **Effects** there are two new switches. You can turn off the **text glow** and the **raised letters** separately.

## 0.0.18 (2026-12-05)

**Dark palettes that look like themselves**

The dark palettes had started to look alike. Each one now has its own text colour and its own set of heading colours:
- **Espresso** (default): rose coral text on a coffee-brown page.
- **Burgundy**: peach text on a wine page.
- **Hearth**: coral text on a red-brown page.
- **Oxblood**: glowing amber text on a deeper red page.
- **Ember**: gold text on warm brown.

Every text colour is one that was rated top marks on its page in the eye tests. All of them pass the theme's contrast check.

## 0.0.17 (2026-12-05)

**Warm palettes, picked by eye**

Seven palettes come from side-by-side eye tests, and two of them are the new defaults.

**New defaults**
- **Honey Rust** (light): honey paper, rust text with a soft glow.
- **Espresso** (dark): dark coffee, coral text, slightly raised.

**New palettes**
- Light: **Deep Butter** and **Cream Porcelain**.
- Dark: **Burgundy**, **Hearth** and **Oxblood**.

**What's better**
- **Easier to read.** Body text is semi-bold, at a contrast range chosen in the tests: 9–10:1 on dark pages and 7–8:1 on light ones.
- **Headings stand apart.** They are a wide family of warm colours. On dark pages they are brighter and more golden than the text; on light pages, redder.
- **Ember** now has rose coral text, and its green heading is replaced with amber.
- **New default font:** Atkinson Hyperlegible Next. Code stays monospaced.
- **The menu lists the warm palettes first.** Slate, Sage, Daylight, Arcane and Deep Sea are unchanged.

If you chose a palette before, Style Settings keeps your choice.

## 0.0.16 (2026-11-29)

Shorter, plainer README and Style Settings text.

## 0.0.15 (2026-11-27)

Fixes sideways scrolling on the theme's page on iPhone: long links now wrap.

## 0.0.14 (2026-11-27)

Fixes sideways scrolling in Style Settings on iPhone: palette samples now wrap, two per row on a phone.

## 0.0.13 (2026-11-27)

Style Settings now opens with the installed version and links to what's new and the README.

## 0.0.12 (2026-11-27)

Each palette picker and its samples now sit together in one card in Style Settings.

## 0.0.11 (2026-11-27)

Heading glow is now a 'Heading glow' switch, on by default.

## 0.0.10 (2026-11-27)

Readable palette samples in Style Settings (heading, subheading, text and link in each palette's colours; the one in use is ticked), and a live sample at the top of each heading level's section.

## 0.0.9 (2026-11-27)

Style Settings previews: a chip for every palette under each palette picker (the one in use is outlined), and a live H1–H6 sample at the top of Headings.

## 0.0.8 (2026-11-26)

Housekeeping for the Obsidian theme directory: plain MIT licence file, 512x288 screenshot, manifest limited to the documented fields, and lower-specificity selectors (no ID selectors) so your own snippets can override the theme more easily. No visual changes.

## 0.0.7 (2026-11-25)

New Style Settings options:
- Use Obsidian's accent colour (Settings → Appearance → Accent color) instead of the palette's.
- Colours for bold, italic and highlighted text.
- Line width (when Readable line length is on).

Fix: H4–H6 size settings no longer say they shrink on phones (only H1–H3 do).

## 0.0.6 (2026-11-25)

Ready for Obsidian's theme directory: semver version, MIT licence, font licence notice inside theme.css, IBM Plex Mono embedded as "EL Mono C" (OFL reserved name), no !important, neutral screenshot.

## v0.05 (2026-11-25)

Seven palettes. Ember is now warm brown paper with gold, copper and rose (no blue), so it no longer looks like Arcane. Install: copy theme.css and manifest.json into <vault>/.obsidian/themes/Enough Light/.
