# Enough Light — roadmap

**Updated:** 2026-12-28 · **Current release:** 0.0.26 · Each open item is a GitHub issue (label `roadmap`).
Release details: `../CHANGELOG.md`. How to work on the theme: `enough-light-development.md`.

## Done

| Release | What |
|---|---|
| 0.01–0.0.16 | Theme built; palettes spread out; listed in Obsidian's community themes; README and iPhone fixes |
| 0.0.17 | Eye-test palettes become the defaults (Honey Rust, Espresso; font pairing D). Added Deep Butter, Cream Porcelain, Burgundy, Hearth, Oxblood. Ember fixed. Warm palettes listed first |
| 0.0.18 | Dark palettes no longer look alike: each has its own text colour and page shade |
| 0.0.19 | Text-colour menus, *Stronger text*, switches to turn off text glow and raised letters |
| 0.0.20 | Obsidian's eight named colours set per palette (callouts, code, canvas readable everywhere); variable fonts (625 → 482 KB); contributor docs and changelog (#1) |
| 0.0.21 | Compact layout for small phone screens under 500px (folding-phone outer screen): smaller text and title, tighter Properties, empty properties hidden; Layout settings |
| 0.0.22 | Style Settings no longer scrolls sideways on iPhone (long font names in the Fonts dropdown) |
| 0.0.24 | Second sideways-scroll fix: theme rows clip, and the Style Settings page can't scroll sideways on phones (0.0.23 failed its checks, never released) |
| 0.0.25 | Red buttons readable on every palette (#13), pairing C bold distinct (EL Mono C 600, #14), cleared heading font falls back (#11) |
| 0.0.26 | Small screen shows empty properties by default (a daily note's summary was hidden); hiding is now an opt-in Layout switch |

## Next

Ordered by value. Most are checks by eye first; a theme change follows only if the check finds something.

1. **Live in it** for 2–3 days, day and night (#2).
2. **iPhone**: weight, glow on Retina, sidebar text, 0.0.20 colours (#3). Small-screen layout and the Style Settings fix confirmed working or pending on the Duo.
3. **Long reading**: 10 minutes, then judge fatigue (#4).
4. **Everything besides body text**: links, tags, tables, toolbar, sidebar, file list; callouts and code in real notes (#5).
5. **In-between body weight**: 500 / 525 vs 600, now possible with variable fonts (#6).
6. **Glow vs no glow** after 10 minutes (#7).
7. **Night**: dark palettes at low brightness (#8).
8. **Colour-vision check** on heading families and named colours (#9).
9. **PDF export**: glow, raised letters and paper colour in print (#10).

Also open: ideas backlog (#12). Fixed in 0.0.25: #11, #13, #14.

**Obsidian 1.16 follow-ups (reviewed 2026-12-25):** footnote labels pick up the text glow; the phone number stepper is a fixed iOS grey; an "off" toggle uses the muted colour; callouts got a new border, padding and content indent (check the Note Toolbar band). Could use: `--page-side-padding` for the small-screen layout, `--font-weight-adjustment`.

## Outside the theme

- Note Toolbar places its bar between the note title and body in a way that pushes the body below in-document
  backlinks (upstream: chrisgurney/obsidian-note-toolbar#695). Worked around with a vault snippet, not in the theme.
