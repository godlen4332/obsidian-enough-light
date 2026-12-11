# Enough Light — status / resume point

**Updated:** 2026-12-11 · **Version:** 0.0.19 (`master` 4d520cb, released, CI 63/63 green) · no open issues or PRs

> **Resuming from another tool?** Read the newest dated sections at the bottom first (0.0.17–0.0.19, then "Open"). Roadmap: `enough-light-roadmap.md`.
> Sean's colour rules and test history live in the vault note `projects/Project Enough Light - colour preferences.md`.

## Where things are
- Live vault: `~/obs 2025-04-13/obs-2025-04-13` (NOT `~/Documents/obsidian-SRC` — that one was touched by
  mistake and restored). Installed with `npm run dev -- "$HOME/obs 2025-04-13/obs-2025-04-13"`.
- In the live vault: theme = Enough Light; snippets `ntb-cyan-glow` and `sodium` turned off (Sean OK'd);
  Appearance fonts left as Sean has them (Berkeley Mono / Iosevka) — **Sean: don't change fonts**.
- v0.02 fixed: unreadable selected tab (sodium leaked `--nav-item-color-active`); theme now owns all
  nav/hover/focus/icon colours (regression test).
- Sean confirmed "better" after reload.

## v0.03 (2026-11-08) — light palettes spread out
Sean approved ("those color ideas look great. make it so"). Light palettes are now **Honey** (warm yellow),
**Slate** (cool blue-grey; navy/plum/teal) and **Sage** (soft green; forest/terracotta/indigo), replacing
Parchment & Ink and Sunlit. v0.04: Sean said "keep all 4", so **Daylight** (bright white, Arcane's colours by day) is the fourth light
palette. Now 7 palettes: 4 light, 3 dark (count test updated). Sean's saved choice is Honey, so
nothing he selected disappeared. Installed in the live vault.

## How to change a palette
1. Edit `src/palettes.mjs` (Style Settings options regenerate automatically).
2. `npm test` → `./scripts/preview.sh` → look at `preview/out/palettes.png`.
3. Bump version 0.01, `npm run dev -- "<live vault>"`, commit, tag, push. Tell Sean to reload if needed.
4. A removed palette id that Sean had selected falls back to the mode's default.

## Not done yet
- Never seen on iPhone/iPad (Obsidian Sync: enable "Installed community themes" + "Active community theme").
- No independent code review of the build yet (plan's final review step).

## v0.05 (2026-11-08)
- Ember reworked (Sean: "arcane and ember also look too similar"): warm brown paper, gold/copper/rose, no blue.
- Theme-list thumbnail `cover.png` + README; `manifest.json` has `repo` + `screenshot`. They stay blank in
  Obsidian until the repo is public (Obsidian fetches both from raw.githubusercontent.com without login).
  **Open question for Sean: make the repo public?**
- iPhone "fonts not installed": Appearance names Mac-only fonts. `scripts/personal-fonts.sh "<vault>"` writes
  the `enough-light-sean-fonts` snippet (568 KB). Sean must turn it on (Appearance → CSS snippets).
- Vault `appearance.json` shows `ntb-cyan-glow` and `sodium` enabled again (Sync likely restored them).

## Sharing — parked by Sean (2026-11-08, "not yet")
Repo stays private. When Sean wants to share, do a "share-ready" pass first, then publish:
- MIT licence; switch to x.y.z versions (`1.0.0`); GitHub release per version with `theme.css` + `manifest.json`.
- Today-button rule targets Sean's own Note Toolbar button id → make it a Style Settings option or drop it.
- README: remove personal vault path / Berkeley mention. Size 531 KB (fonts) is allowed but heavy.
- Then: make repo public → friends install via BRAT → after ~a week, PR to `obsidianmd/obsidian-releases`
  (`community-css-themes.json`). Making public and submitting each need Sean's go.

## Getting the theme onto iPhone/iPad (2026-11-25)
- The theme reaches other devices ONLY through Obsidian Sync. It cannot come from the theme store while the repo is private.
- Sync's **Installed themes and snippets** and **Appearance settings** switches are per device: turn both on, on the Mac AND on each iPad/iPhone, then fully restart Obsidian there.
- Then pick Enough Light under Appearance → Themes and turn on the `enough-light-sean-fonts` snippet.
- Sean asked "why isn't this theme on my ipad" on 2026-11-25; the cause above is likely but unconfirmed (the iPad's settings can't be seen from the Mac).

## Open with Sean (2026-11-25)
- iPad: turn on the two Sync switches (above); report back if the theme still doesn't appear.
- Turn on `enough-light-sean-fonts`; turn `sodium` and `ntb-cyan-glow` back off.
- Sharing still parked; independent review of the build not done.

## Store-ready (2026-11-25, v0.0.6)
- Sean OK'd going public and submitting (2026-11-25).
- Version is now semver (`0.0.6` = old "0.06"); the release tag must equal it exactly, no `v`.
- Added `LICENSE` (MIT; fonts stay OFL), a font licence header inside theme.css, `test/manifest.test.mjs`
  and `.github/workflows/test.yml` (tests run on GitHub: no tests on Sean's Mac).
- IBM Plex Mono reserves the name "Plex", so the subset copy is renamed **EL Mono C** (file and name table,
  `scripts/rename-font.py`); a real installed IBM Plex Mono still wins via the font stack.
- Removed `!important` (high contrast now zeroes `--el-glow`; the blanket reduced-motion rule is gone: the theme has no motion).
- Sean's Today-button UUID rule moved from the theme to his personal snippet (`personal-fonts.sh`).
- Cover re-shot with neutral sample text (garden notes), not Sean's journal.
- Submission is via community.obsidian.md (sign in, link GitHub, add theme), not a PR to obsidian-releases.

## History scrub + submission (2026-11-25)
- Sean submitted Enough Light at community.obsidian.md (2026-11-25); pending review (not yet in community-css-themes.json).
- Personal line ("Solo journey…/Kate") and the old cover scrubbed from ALL history with git filter-repo; master + v0.01–v0.05 force-pushed by Sean.
- Tag `0.0.6` re-pointed locally to 77bd44e; needs `git push --force origin 0.0.6` (Sean runs it; force-push is blocked for Claude). Until then the old history stays reachable via that tag.
- Backup of pre-scrub history: scratchpad bundle `enough-light-before-scrub.bundle` (Mac only, temporary).
- Berkeley Mono confirmed never committed in any version, release, or theme.css; only the vault snippet carries it (Sync → Sean's own devices).

## 0.0.7 (2026-11-25)

- New Style Settings: "Use Obsidian's accent colour" (class `el-accent-obsidian`; every accent use reads
  `--el-accent-live`; text on accent is black/white from `--accent-l`), bold/italic/highlight colours
  (`--el-*-custom` with palette fallback), line width (drives Obsidian's `--file-line-width`).
- H4–H6 size descriptions no longer claim to shrink on phones (`--el-hscale` covers H1–H3 only).
- CI green at ba7ddcd; release 0.0.7 published with assets; installed in Sean's vault.
- Not yet checked by eye in Obsidian: the accent toggle with a light accent (black text expected).
- Open ideas from the customisation review: per-type callout colours, density, one heading-scale slider,
  monochrome headings; possible empty `--el-hN-font` bug (untested).
- Still pending: Sean's `git push --force origin 0.0.6` (remote tag still at pre-scrub 39f2005);
  directory listing still awaiting Obsidian review.

## 0.0.8 — directory-review audit (2026-11-26)

Research: obsidian-releases PRs are closed (since 2026-05); submission is community.obsidian.md, which scans each
release automatically (Manifest / Releases / Source code / Build verification; Error blocks install, Warning does
not; "Request review" in the entry menu re-scans). Top removal reason: remote resources (16 of 26). Rules checked:
name (no "Obsidian"/"Theme", Basic Latin), manifest fields, tag == version, assets, README/LICENSE/screenshot,
no remote assets, avoid !important, low specificity.

Found and fixed:
- LICENSE had a font note appended, so GitHub showed NOASSERTION ("custom licence" warning). Now plain MIT; GitHub detects MIT. Font note stays in README.
- cover.png was 1024x576 (old validator: >1000x500 = error). Now 512x288; preview.sh resizes.
- manifest had undocumented `repo` and `screenshot` keys; removed.
- Four `:not(#el)` ID-specificity tricks removed (guideline: low specificity, let snippets override).
- New tests: no !important, no ID selectors, no remote url()/@import in built CSS, screenshot 512x288, plain MIT, manifest fields + name rules. CI 43/43 at 639b911; release 0.0.8 published; installed in vault.

Decided 2026-11-27 (Sean): keep the "CSS larger than recommended" warning. theme.css is ~548 KB, ~500 KB of it
embedded fonts for the four pairings. The warning does not block install or approval; do not trim pairings for it.
Public listing: not in community-css-themes.json as of 2026-11-27 08:25 UTC; next steps are scan 0.0.8, then Request review.

## 0.0.9 (2026-11-27): Style Settings previews
- Under each palette picker: a row of chips, one per palette of that mode (page colour, text, H1–H3 dots, accent square).
  The palette in use is outlined, in both modes. Chip colours are generated from palettes.mjs (swatchCss in build.mjs).
- Top of Headings: a live H1–H6 sample reading the same --hN-* variables as notes (colour, size, font, weight, glow, ombre).
- How: info-text items with markdown: true; Style Settings renders them with Obsidian's Markdown renderer into
  .style-settings-markdown, so plain HTML with classes comes through. Styles in src/css/80-settings-preview.css,
  all scoped to .style-settings-markdown. The dropdown list itself is a native menu and cannot be coloured.
- Checked by rendering the built CSS in headless Chrome (dark, light, and ombre + pairing B + H1 regular).

## 0.0.10 (2026-11-27): previews Sean can read
- Sean: dot chips were too small to interpret. Chips are now tiny pages in that palette: name, "Heading" (H1 colour),
  "Subheading" (H2), "Text and link" (text + link colours), 14–18px, in a grid that fills the row.
  The palette in use gets an inset frame (an outline was clipped by the settings row) and "✓ Name" in bold.
- Sean: wants a live sample inside each heading section too. Each H section now opens with "Heading N sample",
  styled by that level's settings; the all-levels panel at the top of Headings stays.

## 0.0.11 (2026-11-27): glow switch reads the right way round
- "Turn off heading glow" (el-glow-off) became "Heading glow" (el-glow, class-toggle, default on). CSS keys on body.el-glow.
- Trade-off: without the Style Settings plugin no class is set, so glow is off there (before, it was on). Told Sean.

## 0.0.12 (2026-11-27)
- Palette picker and its samples now read as one card (Sean chose option 1 over radio buttons, which a theme
  can't do). Obsidian draws each setting as its own card (.setting-item: border, radius, margin-bottom 8px, read
  from the app's CSS); 80-settings-preview.css drops the picker's bottom edge and gap and the samples' top edge,
  keyed on Style Settings' data-id inside .style-settings-container. Test pins both modes and that each preview
  sits directly after its picker. Headless render checked; Sean to eyeball in the vault.

## 0.0.13 (2026-11-27)
- Top line of the Style Settings panel: "Enough Light <version> · What's new · README". The theme browser shows
  version/author/README only for themes on Obsidian's public list; a Sync/BRAT copy shows just the name until
  then, so this gives every device (Sean's iPhone via Obsidian Sync) the version. The build fills it from
  manifest.json (aboutItem in settings.mjs), so it can't drift. Test pins it as the first item.
- Sean's iPhone gets the theme via Obsidian Sync (Themes and snippets on); new releases copied into the Mac
  vault reach it automatically.
- Website listing public: https://community.obsidian.md/themes/enough-light (2026-11-27). Not yet in
  community-css-themes.json (the in-app browser's list), which is mirrored on a schedule.

## 0.0.14 (2026-11-27)
- Sean: "in style settings, ios, sideways scrolling bug". Cause: the palette chips were an auto-fill grid
  (minmax 150px, max-width 760); inside Style Settings' flex row its minimum width was every column side by
  side (~630–659px), wider than the phone panel. Proof: headless render of the whole generated panel at 360px,
  old CSS overflows to 659px, new CSS has nothing past the panel edge. Fix: wrapping flex, chips 1 1 130px
  (max 180px, min-width 0): two per row on a phone, four in a row on desktop. Test pins it.

## 0.0.15 (2026-11-27)
- Theme is LISTED (community-css-themes.json, 2026-11-27); the iPhone theme page shows README and version.
- That page scrolled sideways: Obsidian gives .community-modal-readme overflow-wrap: break-word but not
  .community-modal-meta, and the repo URL ("https://github.com/godlen4332/obsidian-" has no break point) is
  wider than a phone in this theme's wide font. 50-components.css sets overflow-wrap: anywhere on both.
  Proof: mock-up at 360px, old scrollWidth 362 > 360, new 360. Test pins it.

## 0.0.16 (2026-11-29)
- README rewritten in Cutaway's shape (title with tagline, "The name.", Principles, then plain sections) and cut
  to what a reader needs: no ratios, file names, scripts or Develop section (Sean: "superfluous… technical
  details not needed"). No tables (they scroll sideways on the iPhone theme page).
- Style Settings text shortened to one plain sentence or none; font option C relabelled
  "Inter + EL Mono (from IBM Plex Mono)". Ids, values and defaults unchanged, so saved settings carry over.

## Not the theme: backlinks above the note body (2026-12-05)
- Obsidian 1.16 lays the editor out as a grid ([title][properties][text][backlinks], app.css .cm-sizer.has-backlinks);
  Note Toolbar 1.36.16 (latest) inserts its container as an extra grid child, which takes the [text] row and pushes
  the note body below the in-document backlinks. Upstream: chrisgurney/obsidian-note-toolbar#695 (open).
- Workaround: vault snippet `note-toolbar-backlinks-fix.css` (adds a [toolbar] row, pins .cm-contentContainer to
  [text]), enabled 2026-12-05. Measured on "sean verbatims": body y 1340 -> 415, backlinks 415 -> 47722.
  Delete it when Note Toolbar ships the fix. Kept out of the theme and out of Cutaway on purpose.

## Open (2026-12-05, at compact)
- Check after compact, read-only via `obsidian eval` where possible: (1) iPhone no sideways scroll in Style
  Settings / theme page, top line says 0.0.16; (2) Style Settings load error gone on iPhone; (3) Mac palette
  picker + samples read as one card. iPhone items need Sean's eyes.

## Open (2026-11-29)
- The iOS/Mac "error while loading" was Style Settings 1.0.9 failing on a Style Settings tab left open in the
  workspace (an unloaded tab has no setSettings). Fix: close that tab. Mac confirmed (workspace.json 06:09 has
  none); iPhone not yet confirmed.
- Sean to check: iPhone no sideways scroll, top line says 0.0.16; Mac palette picker + samples as one card.
- Decided: colour pickers apply on Save (Style Settings behaviour), live with it. iPhone gets the theme via
  Obsidian Sync (Themes and snippets on), not BRAT. Size warning accepted.

## 0.0.17–0.0.19 (2026-12-05) — Sean's eye-test picks become the theme
- Source: ~350 ratings on the eye-test page; rules, likes/dislikes and heuristics are in the vault note
  `projects/Project Enough Light - colour preferences.md` (start there before any colour work).
- **0.0.17:** defaults Honey Rust (light) and Espresso (dark), font pairing D (Atkinson Hyperlegible Next + Mono).
  Added Deep Butter, Cream Porcelain (light), Burgundy, Hearth, Oxblood (dark); Ember fixed. Menus list Sean's
  palettes first, cool ones last. 14 palettes (7 light, 7 dark).
- **0.0.18:** dark palettes looked alike ("bunching"); each now has its own text family and page shift.
- **0.0.19:** text colour menus (`src/text-colours.mjs`; built at 9.5:1 dark / 7.5:1 light on the live palette's
  worst surface), *Stronger text* toggle (11:1 / 9:1), switches to turn off text glow and raised letters.
- Optional palette keys: textWeight, headWeight, textGlow, textRaise (see header of `src/palettes.mjs`).
- Branch `eye-test-palettes` is fully merged; the remote copy can be deleted (`git push origin --delete eye-test-palettes`).
- Share link: `obsidian://show-theme?name=Enough%20Light`.

## Open (2026-12-08)
- Nothing in progress. Next ideas, only if Sean asks: the "Testing that would help next" list in the vault note
  (live in it for days, iPhone, night mode, long reading, colour-vision check on heading families).
- Known, unconfirmed: the phone-width preview shows pale sidebar text; likely the preview tool, not checked on a phone.
