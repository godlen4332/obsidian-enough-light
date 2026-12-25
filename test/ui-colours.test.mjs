// Obsidian's eight named colours, per palette (0.0.20). Before this release the
// theme left them at Obsidian's defaults, which measured 1.7–2.8:1 on every
// light palette (yellow, cyan, green, orange) — callout icons and code strings
// were hard to read. These tests pin the fix: every colour reads on every
// surface it lands on, the eight stay apart, and the built CSS carries them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { PALETTES } from '../src/palettes.mjs';
import { contrast, BAR } from '../src/contrast.mjs';
import { oklch } from '../src/oklch.mjs';
import { UI_HUES, UI_SURFACES, UI_TINTS, uiColours, rgbTriplet, over, onRed } from '../src/ui-colours.mjs';
import { buildCss } from '../scripts/build.mjs';

const css = buildCss({ fonts: false });
const NAMES = Object.keys(UI_HUES);
const lab = (h) => { const o = oklch(h), r = (o.H * Math.PI) / 180; return [o.L, o.C * Math.cos(r), o.C * Math.sin(r)]; };

test('all eight of Obsidian\'s named colours are set', () => {
  assert.deepEqual(NAMES, ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'pink']);
});

for (const p of PALETTES) {
  test(`${p.name}: every named colour reads as text (≥ 4.5:1) on page, sidebar, callout and code`, () => {
    const cols = uiColours(p);
    for (const k of NAMES) {
      for (const s of UI_SURFACES) {
        const r = contrast(cols[k], p[s]);
        assert.ok(r >= BAR.text, `${k} ${cols[k]} on ${s} ${p[s]}: ${r.toFixed(2)}`);
      }
    }
  });

  test(`${p.name}: named colours read on Obsidian's tinted states (destructive button, hovered menu item)`, () => {
    const cols = uiColours(p);
    // Over the sidebar colour (settings rows, menus) and the page (modals, phone settings).
    for (const [what, key, alpha] of UI_TINTS) {
      for (const under of ['bg', 'bg2']) {
        const surface = over(key === 'red' ? cols.red : p[key], p[under], alpha);
        for (const k of NAMES) {
          const r = contrast(cols[k], surface);
          assert.ok(r >= BAR.text, `${k} on ${what} over ${under} ${surface}: ${r.toFixed(2)}`);
        }
      }
    }
  });

  test(`${p.name}: named colours stay quieter than body text`, () => {
    // They mark things (a warning, a string); the words themselves stay the strongest thing on the page.
    const cols = uiColours(p);
    for (const k of NAMES) assert.ok(contrast(cols[k], p.bg) < contrast(p.text, p.bg), `${k} louder than text`);
  });

  test(`${p.name}: the eight colours are easy to tell apart`, () => {
    // OKLab distance; ~0.02 is a just-noticeable difference, so 0.05 is plainly different.
    const cols = uiColours(p);
    for (let i = 0; i < NAMES.length; i++) {
      for (let j = i + 1; j < NAMES.length; j++) {
        const [a, b] = [lab(cols[NAMES[i]]), lab(cols[NAMES[j]])];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        assert.ok(d >= 0.05, `${NAMES[i]}/${NAMES[j]}: ${d.toFixed(3)}`);
      }
    }
  });

  test(`${p.name}: built CSS sets each colour and its rgb form (error/success backgrounds read -rgb)`, () => {
    const sel = `body.theme-${p.mode}.el-${p.mode}-${p.id}`;
    // Exact selector: "…el-light-honey" must not match "…el-light-honeyrust".
    const at = css.search(new RegExp(`${sel.replace(/\./g, '\\.')}\\s*\\{`));
    const block = css.slice(at).match(/\{([^}]*)\}/)[1];
    for (const [k, v] of Object.entries(uiColours(p))) {
      assert.match(block, new RegExp(`--color-${k}: ${v};`), k);
      assert.match(block, new RegExp(`--color-${k}-rgb: ${rgbTriplet(v)};`), `${k}-rgb`);
    }
  });
}

test('rgbTriplet gives Obsidian\'s "r, g, b" form', () => {
  assert.equal(rgbTriplet('#af3d37'), '175, 61, 55');
});

test('every code-highlighting token reads a named colour or faint/muted text (which high-contrast mode raises), nothing else', () => {
  // Every layer, every declaration: an override in another file or later in
  // the same file must obey the rule too.
  const dir = new URL('../src/css/', import.meta.url);
  const all = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(new URL(f, dir), 'utf8')).join('\n');
  const tokens = ['comment', 'function', 'important', 'keyword', 'operator', 'property', 'punctuation', 'string', 'tag', 'value'];
  for (const t of tokens) {
    const decls = [...all.matchAll(new RegExp(`--code-${t}:\\s*([^;]+);`, 'g'))].map((m) => m[1]);
    assert.ok(decls.length > 0, `--code-${t} is set`);
    for (const d of decls) assert.match(d, /^var\(--(color-(red|orange|yellow|green|cyan|blue|purple|pink)|text-faint|text-muted)\)$/, `--code-${t}: ${d}`);
  }
});

test("quote callouts use muted text, not Obsidian's fixed grey", () => {
  const base = readFileSync(new URL('../src/css/10-base.css', import.meta.url), 'utf8');
  assert.match(base, /--callout-quote: var\(--text-muted\);/); // high-contrast mode raises --text-muted
});

test('over() composites in sRGB', () => {
  assert.equal(over('#ff0000', '#ffffff', 0.1), '#ffe6e6');
});

test('text on red fills clears 4.5:1 on every palette, and the CSS uses it (#13)', () => {
  for (const p of PALETTES) {
    const r = contrast(onRed(p), uiColours(p).red);
    assert.ok(r >= BAR.text, `${p.id}: ${r.toFixed(2)}`);
  }
  const css = buildCss({ fonts: false });
  assert.match(css, /--el-on-red: #[0-9a-f]{6};/);
  assert.match(css, /body button\.mod-destructive\.mod-cta \{\s*--text-color: var\(--el-on-red\);/);
});
