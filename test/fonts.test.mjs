// Bundled fonts contract (design §6).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCss } from '../scripts/build.mjs';

// family → [weight, style] pairs that must render with a real face (not synthesised).
export const REQUIRED_FACES = {
  // 600: body weight of the Espresso, Burgundy and Deep Butter palettes (Sean's eye tests, 2026-12-05).
  'Atkinson Hyperlegible Next': [[400, 'normal'], [500, 'normal'], [525, 'normal'], [600, 'normal'], [700, 'normal'], [800, 'normal'], [400, 'italic'], [600, 'italic'], [700, 'italic'], [800, 'italic']],
  // 800: bold over a 600 body (Obsidian makes bold = body weight + 200).
  'Atkinson Hyperlegible Mono': [[400, 'normal'], [600, 'normal'], [700, 'normal'], [800, 'normal'], [400, 'italic'], [700, 'italic'], [800, 'italic']],
  'Poppins': [[400, 'normal'], [700, 'normal'], [800, 'normal']],
  'Inter': [[400, 'normal'], [700, 'normal'], [800, 'normal']],
  'JetBrains Mono': [[400, 'normal'], [700, 'normal'], [800, 'normal'], [400, 'italic'], [700, 'italic'], [800, 'italic']],
  // 600 (0.0.25, #14): the 600 palettes' body; bold (800) then lands on 700, a step above.
  'EL Mono C': [[400, 'normal'], [600, 'normal'], [700, 'normal'], [400, 'italic'], [700, 'italic']],
};

// 0.0.20: Atkinson, Inter and JetBrains are variable (one face covers a weight
// range); Poppins and EL Mono C stay static.
export const VARIABLE = ['Atkinson Hyperlegible Next', 'Atkinson Hyperlegible Mono', 'Inter', 'JetBrains Mono'];

const css = buildCss({ fonts: true });
const faces = [...css.matchAll(/@font-face \{ font-family: "([^"]+)"; font-weight: (\d+)(?: (\d+))?; font-style: (\w+);[^}]*base64,/g)]
  .map(([, family, lo, hi, style]) => ({ family, lo: +lo, hi: +(hi ?? lo), style }));

for (const [family, req] of Object.entries(REQUIRED_FACES)) {
  test(`${family}: every required weight has a real face`, () => {
    for (const [w, s] of req) {
      assert.ok(faces.some((f) => f.family === family && f.style === s && f.lo <= w && w <= f.hi), `${family} ${w} ${s}`);
    }
  });
}

test('variable families ship one face per style; static ones one per weight', () => {
  for (const f of faces) assert.equal(VARIABLE.includes(f.family), f.lo < f.hi, `${f.family} ${f.lo}-${f.hi}`);
  for (const fam of VARIABLE) {
    for (const s of ['normal', 'italic']) {
      assert.ok(faces.filter((f) => f.family === fam && f.style === s).length <= 1, `${fam} ${s}`);
    }
  }
});

test('no unexpected faces (keeps the file small)', () => {
  const n = [...css.matchAll(/@font-face/g)].length;
  assert.equal(n, faces.length, 'every @font-face parsed');
  assert.equal(n, 15, '4 variable families (7 faces) + Poppins 3 + EL Mono C 5 (see fetch-fonts.sh)');
});

// 0.0.20: variable fonts took theme.css from ~625 KB to under 500 KB. 0.0.25 added
// EL Mono C 600 (~23 KB, #14), so the budget is 520 KB. Keep it there.
test('built theme.css stays within the size budget (≤ 520 KB)', () => {
  assert.ok(css.length <= 520 * 1024, `${(css.length / 1024).toFixed(0)} KB`);
});

test('no embedded family uses a Reserved Font Name (IBM Plex Mono reserves "Plex")', () => {
  assert.doesNotMatch(css, /font-family: "[^"]*Plex[^"]*"; font-weight/);
});

test('theme.css carries the OFL notice for every bundled font', () => {
  for (const family of Object.keys(REQUIRED_FACES)) assert.match(css.slice(0, 4000), new RegExp(family), family);
  assert.match(css.slice(0, 4000), /SIL Open Font License 1\.1/);
});
