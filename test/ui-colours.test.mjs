// Obsidian's eight named colours, per palette (0.0.20). Before this release the
// theme left them at Obsidian's defaults, which measured 1.7–2.8:1 on every
// light palette (yellow, cyan, green, orange) — callout icons and code strings
// were hard to read. These tests pin the fix: every colour reads on every
// surface it lands on, the eight stay apart, and the built CSS carries them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PALETTES } from '../src/palettes.mjs';
import { contrast, BAR } from '../src/contrast.mjs';
import { oklch } from '../src/oklch.mjs';
import { UI_HUES, UI_SURFACES, uiColours, rgbTriplet } from '../src/ui-colours.mjs';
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
  const base = readFileSync(new URL('../src/css/10-base.css', import.meta.url), 'utf8');
  const tokens = ['comment', 'function', 'important', 'keyword', 'operator', 'property', 'punctuation', 'string', 'tag', 'value'];
  for (const t of tokens) {
    const m = base.match(new RegExp(`--code-${t}: ([^;]+);`));
    assert.ok(m, `--code-${t} is set`);
    assert.match(m[1], /^var\(--(color-(red|orange|yellow|green|cyan|blue|purple|pink)|text-faint|text-muted)\)$/, `--code-${t}: ${m[1]}`);
  }
});
