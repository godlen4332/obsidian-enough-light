# Enough Light — development

Start here if you are changing the theme (person or agent). Design rules: `enough-light-design.md`.
What's next: `enough-light-roadmap.md` and the GitHub issues. Release history: `../CHANGELOG.md`.

## Layout

| Path | What |
|---|---|
| `src/palettes.mjs` | Every palette colour. The only place a colour is written by hand. |
| `src/ui-colours.mjs` | Obsidian's eight named colours, derived per palette (design §9). |
| `src/text-colours.mjs` | The text-colour menu, derived per palette. |
| `src/contrast.mjs`, `src/oklch.mjs` | Contrast maths and the legibility bar; OKLCH ↔ hex. |
| `src/settings.mjs` | The Style Settings panel. |
| `src/css/*.css` | Hand-written layers, in file order. No colour literals. |
| `scripts/build.mjs` | Builds `theme.css` (committed; CI checks it matches `src/`). |
| `scripts/dev.mjs` | Build and install into a vault: `npm run dev -- "<vault>" [--watch]`. |
| `scripts/preview.sh` | Headless-Chrome renders on Obsidian's real `app.css` → `preview/out/`, and `cover.png`. |
| `scripts/fetch-fonts.sh` | Rebuilds `fonts/woff2/` from Google Fonts sources. |
| `test/` | `npm test`: contrast, named colours, build contract, fonts, manifest. |

## Change a palette

1. Edit `src/palettes.mjs`.
2. `npm test` (a failing contrast pair names the key and ratio).
3. `./scripts/preview.sh`, then look at `preview/out/palettes.png`, `picks.png` and `colours.png`.
4. Install into a test vault with `npm run dev -- "<vault>"` and look in Obsidian, light and dark, desktop and phone.

## Release

1. Bump `version` in `manifest.json` **and** `package.json` (semver, no `v`); add a `CHANGELOG.md` entry.
2. `npm run build && npm test`; commit (`theme.css` included).
3. Tag exactly the version (`git tag 0.0.20`), push branch and tag.
4. `gh release create <version> theme.css manifest.json --title <version> --notes-file <notes>`.
   The community directory reads the release assets; the tag must equal `manifest.json`'s version.

## Rules the tests enforce

- Every palette passes the legibility bar (design §5), including named colours on every surface.
- No `!important`, no ID selectors, no remote `url()`/`@import`, no colour literals in `src/css/`.
- Every required font weight has a real face; `theme.css` ≤ 520 KB (500 until 0.0.25 added EL Mono C 600).
- Style Settings items, samples and phone layouts keep their shape (see `test/build.test.mjs`).
