#!/usr/bin/env node
// Builds theme.css: header → @settings block → embedded fonts → palette
// variables (from src/palettes.mjs) → hand-written layers (src/css/*.css).
// Usage: node scripts/build.mjs [--no-fonts] [--out <file>]
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PALETTES } from '../src/palettes.mjs';
import { onAccent } from '../src/contrast.mjs';
import { SETTINGS, aboutItem } from '../src/settings.mjs';
import { textVariants } from '../src/text-colours.mjs';
import { uiColours, rgbTriplet, onRed } from '../src/ui-colours.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(ROOT, 'manifest.json'), 'utf8'));

const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

// ---------- Style Settings YAML (just the subset of YAML this file needs) ----------
// Quote only when YAML needs it (colours start with '#', titles may hold ':' or '&', '' is empty).
const scalar = (v) =>
  typeof v === 'string' && (v === '' || /[:#&*!|>'"%@`,[\]{}]|^[-?\s]|\s$/.test(v))
    ? `'${v.replace(/'/g, "''")}'`
    : String(v);
function yamlItem(obj, indent) {
  const pad = ' '.repeat(indent);
  return Object.entries(obj)
    .map(([k, v], i) => {
      const lead = i === 0 ? `${pad}- ` : `${pad}  `;
      if (Array.isArray(v)) return `${lead}${k}:\n${v.map((o) => yamlItem(o, indent + 4)).join('\n')}`;
      return `${lead}${k}: ${scalar(v)}`;
    })
    .join('\n');
}
export function settingsBlock() {
  // name/id stay unquoted so tools (and our test) can read them plainly.
  return `/* @settings\nname: ${SETTINGS.name}\nid: ${SETTINGS.id}\nsettings:\n${[aboutItem(pkg.version), ...SETTINGS.settings].map((s) => yamlItem(s, 2)).join('\n')}\n*/`;
}

// ---------- Palette variables ----------
// Raised edge and text glow, the same recipe as the eye-test page Sean rated
// (2026-12-05), so what he picked there is what he gets: the edge offset grows
// with textRaise; the glow is the text's own colour, faded.
export function textShadows(p) {
  const r = p.textRaise ?? 0, g = p.textGlow ?? 0, o = +(0.5 + r).toFixed(2), f = (x) => +x.toFixed(2);
  const raise = r > 0 ? (p.mode === 'dark'
    ? `0 -${o}px 0 rgba(255, 244, 224, ${f(0.28 * r)}), 0 ${f(o * 1.5)}px ${o}px rgba(0, 0, 0, ${f(0.7 * r)})`
    : `-${o}px -${o}px 0 rgba(255, 255, 255, ${f(0.9 * r)}), ${o}px ${o}px ${o}px rgba(70, 35, 0, ${f(0.35 * r)})`) : '';
  const glow = g > 0 ? `0 0 ${f(0.2 + 0.4 * g)}em ${p.text}${Math.round(0.65 * g * 255).toString(16).padStart(2, '0')}` : '';
  return { raise, glow };
}
export function paletteVars(p) {
  const skip = new Set(['id', 'name', 'mode', 'isDefault', 'ombre', 'glow', 'textGlow', 'textRaise']);
  const lines = Object.entries(p)
    .filter(([k]) => !skip.has(k))
    .map(([k, v]) => `  --el-${kebab(k)}: ${v};`);
  lines.push(`  --el-on-accent: ${onAccent(p)};`);
  lines.push(`  --el-on-red: ${onRed(p)};`);
  lines.push(`  --el-glow: ${p.glow};`);
  // Obsidian's eight named colours, placed for this palette (src/ui-colours.mjs).
  // Callouts, canvas and code read the hex (Obsidian 1.16). The -rgb form is kept for
  // Obsidian's --background-modifier-error/success-rgb and for snippets using rgba(var(--color-red-rgb), …).
  for (const [k, v] of Object.entries(uiColours(p))) {
    lines.push(`  --color-${k}: ${v};`, `  --color-${k}-rgb: ${rgbTriplet(v)};`);
  }
  const { raise, glow } = textShadows(p);
  if (raise) lines.push(`  --el-raise-p: ${raise};`);
  if (glow) lines.push(`  --el-text-glow-p: ${glow};`);
  if (p.ombre) {
    lines.push(`  --el-ombre-page-from: ${p.ombre.pageFrom};`, `  --el-ombre-page-to: ${p.ombre.pageTo};`);
    lines.push(`  --el-ombre-h1-a: ${p.ombre.h1[0]};`, `  --el-ombre-h1-b: ${p.ombre.h1[1]};`);
    lines.push(`  --el-ombre-h2-a: ${p.ombre.h2[0]};`, `  --el-ombre-h2-b: ${p.ombre.h2[1]};`);
  }
  return lines.join('\n');
}
export function paletteCss() {
  return PALETTES.map((p) => {
    // The default palette also answers to the bare mode class, so the theme
    // is correct with no Style Settings class at all.
    const sel = [`body.theme-${p.mode}.el-${p.mode}-${p.id}`];
    if (p.isDefault) sel.unshift(`body.theme-${p.mode}`);
    return `/* ${p.name} (${p.mode}${p.isDefault ? ', default' : ''}) */\n${sel.join(',\n')} {\n${paletteVars(p)}\n}`;
  }).join('\n\n');
}

// ---------- Text colour and strength choices (Style Settings) ----------
// One rule per palette × family × strength. The default palette also answers
// with no palette class (like its main block); a palette's own rule carries one
// more class, so it always wins over the default's.
export function textVariantCss() {
  const rules = [];
  for (const p of PALETTES) {
    const bases = [`body.theme-${p.mode}.el-${p.mode}-${p.id}`];
    if (p.isDefault) bases.unshift(`body.theme-${p.mode}`);
    for (const v of textVariants(p)) {
      const cls = `${v.family ? `.el-${p.mode[0]}text-${v.family}` : ''}${v.strong ? '.el-text-strong' : ''}`;
      const { glow } = textShadows({ ...p, text: v.text });
      const body = [`  --el-text: ${v.text};`, ...(glow ? [`  --el-text-glow-p: ${glow};`] : [])].join('\n');
      rules.push(`${bases.map((s) => s + cls).join(',\n')} {\n${body}\n}`);
    }
  }
  return rules.join('\n');
}

// ---------- Settings swatches: each palette's own colours, for its preview chip ----------
// The chip shows that palette whatever palette is live, so these are plain
// classes, not body-scoped. The live palette's chip gets an outline (the
// default one also when Style Settings has set no class yet).
export function swatchCss() {
  const chips = PALETTES.map((p) =>
    `.el-sw-${p.id} { --sw-bg: ${p.bg}; --sw-text: ${p.text}; --sw-muted: ${p.muted}; --sw-border: ${p.border}; --sw-h1: ${p.h1}; --sw-h2: ${p.h2}; --sw-link: ${p.link}; }`);
  const live = PALETTES.map((p) => {
    const others = PALETTES.filter((o) => o.mode === p.mode && o.id !== p.id).map((o) => `:not(.el-${o.mode}-${o.id})`).join('');
    const sel = [`body.el-${p.mode}-${p.id} .el-sw-${p.id}`];
    if (p.isDefault) sel.push(`body${others} .el-sw-${p.id}`);
    return sel.join(',\n');
  });
  // Inset frame (an outline gets clipped by the settings row) plus a tick and
  // bold name, so the live palette is marked in words, not just colour.
  const sels = live.join(',\n');
  const name = live.flatMap((l) => l.split(',\n')).map((x) => `${x} .el-sw-name`).join(',\n');
  return [...chips,
    `${sels} {\n  box-shadow: inset 0 0 0 2px var(--interactive-accent);\n}`,
    `${name} {\n  font-weight: 700;\n  color: var(--sw-text);\n}`,
    `${name.replace(/ \.el-sw-name/g, ' .el-sw-name::before')} {\n  content: "✓ ";\n}`,
  ].join('\n');
}

// ---------- Fonts: fonts/woff2/<Family>__<weight>__<style>.woff2 ----------
export function fontFaceCss() {
  const dir = join(ROOT, 'fonts', 'woff2');
  if (!existsSync(dir)) return '';
  return readdirSync(dir)
    .filter((f) => f.endsWith('.woff2'))
    .sort()
    .map((f) => {
      // weight is "600" (static) or "400-800" (variable): CSS wants "400 800" for a range.
      const [family, w, style] = f.replace(/\.woff2$/, '').split('__');
      const weight = w.replace('-', ' ');
      const b64 = readFileSync(join(dir, f)).toString('base64');
      return `@font-face { font-family: "${family}"; font-weight: ${weight}; font-style: ${style}; font-display: swap; src: url(data:font/woff2;base64,${b64}) format("woff2"); }`;
    })
    .join('\n');
}

// ---------- Font licence notice: travels inside theme.css, since users get only that file ----------
export function fontLicenceCss() {
  const dir = join(ROOT, 'fonts', 'licenses');
  if (!existsSync(dir)) return '';
  const lines = readdirSync(dir).filter((f) => f.endsWith(' - OFL.txt')).sort().map((f) => {
    const family = f.replace(' - OFL.txt', '');
    const copyright = readFileSync(join(dir, f), 'utf8').split('\n').find((l) => /copyright/i.test(l))?.trim() ?? '';
    const shown = family === 'IBM Plex Mono' ? 'EL Mono C (IBM Plex Mono, subset and renamed: "Plex" is a Reserved Font Name)' : family;
    return `   ${shown}: ${copyright}`;
  });
  return ['/* Bundled fonts, embedded below under the SIL Open Font License 1.1 (https://openfontlicense.org).',
    '   Full licence texts: https://github.com/godlen4332/obsidian-enough-light/tree/master/fonts/licenses',
    ...lines, '*/'].join('\n');
}

export function buildCss({ fonts = true } = {}) {
  const layers = readdirSync(join(ROOT, 'src', 'css'))
    .filter((f) => f.endsWith('.css'))
    .sort()
    .map((f) => readFileSync(join(ROOT, 'src', 'css', f), 'utf8'))
    .join('\n');
  return [
    `/* Enough Light ${pkg.version} — a calm, legible Obsidian theme. Built file: edit src/, not this. */`,
    fontLicenceCss(),
    settingsBlock(),
    fonts ? fontFaceCss() : '',
    '/* ===== Palettes (generated from src/palettes.mjs) ===== */',
    paletteCss(),
    textVariantCss(),
    swatchCss(),
    layers,
  ].filter(Boolean).join('\n\n') + '\n';
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : join(ROOT, 'theme.css');
  const css = buildCss({ fonts: !args.includes('--no-fonts') });
  writeFileSync(out, css);
  console.log(`wrote ${out} (${(css.length / 1024).toFixed(0)} KB)`);
}
