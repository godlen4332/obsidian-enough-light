# Enough Light — roadmap

**Updated:** 2026-12-11 · **Current release:** 0.0.19 · Colour rules and test history: the vault note
`projects/Project Enough Light - colour preferences.md`. Progress log: `enough-light-status.md`.

## Done
| Release | What |
|---|---|
| 0.01–0.0.16 | Theme built (`enough-light-plan.md`), palettes spread out, listed in Obsidian's community themes, README and iPhone fixes |
| 0.0.17 | Sean's eye-test palettes become the defaults (Honey Rust, Espresso; font pairing D). Added Deep Butter, Cream Porcelain, Burgundy, Hearth, Oxblood. Ember fixed. Sean's palettes listed first, cool ones last |
| 0.0.18 | Dark palettes no longer look alike: each has its own text colour and page shade |
| 0.0.19 | Text colour menus (dark: rose coral, coral, peach, amber, gold; light: rust, red-brown, wine, amber gold), *Stronger text*, switches to turn off text glow and raised letters |

## Next (not started; pick up only when Sean asks)
Ordered by value. Each is a test first; a theme change follows only if the test finds something.

1. **Live in it.** Use the default palettes in real notes for 2–3 days, day and night; note eye strain, not first impressions.
2. **iPhone.** Is weight 600 too heavy at phone sizes? Does glow blur on Retina? Check in bright light. Also confirm
   the phone sidebar text reads well (the phone-width preview shows pale sidebar text; probably the preview tool).
3. **Long reading.** A 10-minute read, then judge fatigue.
4. **Everything besides body text:** links, bold, italic, callouts, code, tags, highlights, tables, toolbar, sidebar, file list.
5. **In-between weight:** 500 vs 600 (needs a variable font or static 500 faces; only 400/600/700 are bundled).
6. **Glow vs no glow** on the same pair after 10 minutes of reading (the 0.0.19 switch makes this a one-click test).
7. **Night mode:** dark palettes at low screen brightness; coral may glare.
8. **Colour-vision check** on heading families (simulate deuteranopia) so heading levels still read apart.

## Housekeeping
- Remote branch `eye-test-palettes` is merged into `master`; delete when convenient.
- Upstream: Note Toolbar bug chrisgurney/obsidian-note-toolbar#695 (backlinks above the note body). When fixed,
  delete the vault snippet `note-toolbar-backlinks-fix.css`. Not a theme change.
