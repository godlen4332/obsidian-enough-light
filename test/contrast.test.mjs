// Legibility bar from docs/enough-light-design.md §5. Reads the same palette
// data the build uses, so the theme and this test can never disagree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PALETTES, REQUIRED_KEYS } from '../src/palettes.mjs';
import { contrast, failures } from '../src/contrast.mjs';

test('contrast() matches known WCAG values', () => {
  assert.equal(contrast('#000000', '#ffffff').toFixed(1), '21.0');
  assert.equal(contrast('#ffffff', '#ffffff').toFixed(1), '1.0');
  assert.equal(contrast('#767676', '#ffffff').toFixed(2), '4.54');
});

// Sean, 2026-11-08: four light palettes (Honey, Slate, Sage, Daylight), three dark.
// 2026-12-05: plus his eye-test palettes, Honey Rust and Deep Butter (light), Espresso and Burgundy (dark).
// 0.0.17: plus Cream Porcelain (light), Hearth and Oxblood (dark); his palettes listed first.
test('fourteen palettes, seven light and seven dark, unique ids', () => {
  assert.equal(PALETTES.length, 14);
  assert.equal(PALETTES.filter(p => p.mode === 'light').length, 7, 'light');
  assert.equal(PALETTES.filter(p => p.mode === 'dark').length, 7, 'dark');
  assert.equal(new Set(PALETTES.map(p => p.id)).size, 14);
});

test('optional text settings stay in range (weights must be bundled faces)', () => {
  for (const p of PALETTES) {
    if (p.textWeight !== undefined) assert.ok([400, 600].includes(p.textWeight), `${p.id}.textWeight`);
    if (p.headWeight !== undefined) assert.ok([600, 700, 800].includes(p.headWeight), `${p.id}.headWeight`);
    for (const k of ['textGlow', 'textRaise']) if (p[k] !== undefined) assert.ok(p[k] >= 0 && p[k] <= 1, `${p.id}.${k}`);
    if (p.mode === 'light') assert.ok(!p.textRaise, `${p.id}: light pages stay flat`);
  }
});

// Sean, 2026-12-05: defaults are his eye-test winners.
test('exactly one default per mode: Honey Rust (light), Espresso (dark)', () => {
  assert.deepEqual(PALETTES.filter(p => p.isDefault).map(p => p.id).sort(), ['espresso', 'honeyrust']);
});

test('every palette defines every required key as a hex colour', () => {
  for (const p of PALETTES) {
    for (const k of REQUIRED_KEYS) {
      assert.match(String(p[k]), /^#[0-9a-f]{6}$/i, `${p.id}.${k}`);
    }
  }
});

test('dark palettes define ombre ends; light palettes do not', () => {
  for (const p of PALETTES) {
    if (p.mode === 'dark') {
      assert.ok(p.ombre?.pageFrom && p.ombre?.pageTo && p.ombre.h1?.length === 2 && p.ombre.h2?.length === 2, p.id);
    } else {
      assert.equal(p.ombre, undefined, p.id);
    }
  }
});

for (const p of PALETTES) {
  test(`${p.name}: meets the legibility bar`, () => {
    const f = failures(p);
    assert.deepEqual(f, [], f.map(x => `${x.pair} ${x.ratio.toFixed(2)} < ${x.min}`).join('\n'));
  });
}

// Text colour choices (0.0.19): every family × strength, on every palette, clears
// the body bar on every surface text sits on, and stays inside Sean's window.
import { textVariants, TARGET } from '../src/text-colours.mjs';
test('every text colour choice reads well on every palette and surface', () => {
  for (const p of PALETTES) {
    for (const v of textVariants(p)) {
      for (const k of ['bg', 'bg2', 'calloutBg', 'codeBg']) {
        const r = contrast(v.text, p[k]);
        const label = `${p.id} ${v.family ?? 'own'}${v.strong ? ' strong' : ''} on ${k}: ${r.toFixed(2)}`;
        assert.ok(r >= TARGET[p.mode][v.strong ? 'strong' : 'normal'] - 0.05, label);
        assert.ok(r <= (p.mode === 'dark' ? 14 : 12), `${label} (too stark)`);
      }
    }
  }
});
