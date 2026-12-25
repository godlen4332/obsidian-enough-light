// Obsidian's eight named colours (--color-red … --color-pink), set per palette.
//
// Why (0.0.20): Obsidian builds callout icons, code highlighting, canvas cards,
// error/success/warning text and more from these eight. Its defaults are bright
// and cool, and on every light palette yellow, cyan, green and orange measured
// 1.7–2.8:1 (under even the 3:1 bar for icons). Here each colour is a hue and a
// colour strength, placed at a fixed contrast on the palette's hardest surface,
// so all eight read on every palette and sit in the theme's warm register:
// the cool hues are muted and pulled a step toward warm, but stay far enough
// apart to tell a warning from a tip.
import { atContrast, oklch } from './oklch.mjs';
import { contrast } from './contrast.mjs';

// OKLCH hue (degrees) and colour strength. Obsidian's defaults sit at roughly
// red 25, orange 55, yellow 90, green 150, cyan 195, blue 255, purple 295, pink 350.
export const UI_HUES = {
  red: { H: 27, C: 0.15 },
  orange: { H: 52, C: 0.14 },
  yellow: { H: 82, C: 0.13 },
  green: { H: 138, C: 0.11 },
  cyan: { H: 192, C: 0.08 },
  blue: { H: 248, C: 0.10 },
  purple: { H: 312, C: 0.10 },
  pink: { H: 355, C: 0.12 },
};

// Contrast on the hardest surface. 5.5:1 / 6:1 clear the 4.5:1 text bar with
// room to spare, so the same colours serve as code-highlighting text, not just
// icons (3:1), and stay under the body text (light 7.5:1, dark 9.5:1) so they
// never shout over it. Light is 5.5, not 5: Obsidian tints a destructive
// button 10% red and a hovered menu item 7% text colour, and at 5:1 the red
// "Delete" on those tints fell to ~4.4:1 (review, 0.0.20).
export const UI_TARGET = { light: 5.5, dark: 6 };

// Tinted states Obsidian lays over the sidebar colour (settings rows, menus)
// or the page (modals, phone settings): [what, colour key or
// 'red', alpha]. Tests hold every named colour to 4.5:1 on these too.
export const UI_TINTS = [
  ['destructive button (10% red)', 'red', 0.10],
  ['hovered menu item (7% text)', 'text', 0.07],
];

/** fg at alpha over bg, composited in sRGB. */
export function over(fg, bg, alpha) {
  const ch = (h, i) => parseInt(h.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map((i) => Math.round(ch(fg, i) * alpha + ch(bg, i) * (1 - alpha)).toString(16).padStart(2, '0')).join('');
}

// Every surface these colours land on: page, sidebar, callout and code block.
export const UI_SURFACES = ['bg', 'bg2', 'calloutBg', 'codeBg'];

/** The surface a colour reads worst on: the darkest on a light page, the lightest on a dark one. */
export function hardestSurface(p) {
  const L = (k) => oklch(p[k]).L;
  const sorted = [...UI_SURFACES].sort((a, b) => L(a) - L(b));
  return p[p.mode === 'light' ? sorted[0] : sorted[sorted.length - 1]];
}

/** { red: '#…', … } for palette p. */
export function uiColours(p) {
  const bg = hardestSurface(p);
  return Object.fromEntries(Object.entries(UI_HUES).map(([k, { H, C }]) => [k, atContrast(bg, UI_TARGET[p.mode], C, H)]));
}

/** Lowest contrast of each colour across all the palette's surfaces (for tests and the doc). */
export function uiContrast(p) {
  const cols = uiColours(p);
  return Object.fromEntries(Object.entries(cols).map(([k, v]) => [k, Math.min(...UI_SURFACES.map((s) => contrast(v, p[s])))]));
}

/** "r, g, b", the form Obsidian's --color-*-rgb variables take (error/success backgrounds and snippets read these). */
export const rgbTriplet = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');

/**
 * Text on a red fill (Delete confirm, warning buttons, error badges): the
 * palette's text or page colour, whichever reads better on this palette's red.
 * Why (0.0.25, #13): Obsidian puts --text-on-accent on red fills. With "Use
 * Obsidian's accent colour" on, that is chosen from the accent, not the red,
 * and white landed on the dark palettes' red at 2.65–2.84:1.
 */
export function onRed(p) {
  const red = uiColours(p).red;
  return contrast(p.text, red) >= contrast(p.bg, red) ? p.text : p.bg;
}
