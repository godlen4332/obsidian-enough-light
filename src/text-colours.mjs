// Text colour choices (Sean's eye tests, 2026-12-05). Each family is a hue and
// colour strength he rated well; the build places it at the right contrast on
// every palette, so any choice on any palette is one inside his range.
import { oklch, atContrast } from './oklch.mjs';
import { contrast } from './contrast.mjs';

export const TEXT_FAMILIES = {
  dark: [
    { id: 'rosecoral', label: 'Rose coral', H: 18, C: 0.12 },
    { id: 'coral', label: 'Coral', H: 32, C: 0.13 },
    { id: 'peach', label: 'Peach', H: 50, C: 0.12 },
    { id: 'amber', label: 'Amber', H: 65, C: 0.12 },
    { id: 'gold', label: 'Gold', H: 78, C: 0.12 },
  ],
  light: [
    { id: 'rust', label: 'Rust', H: 50, C: 0.15 },
    { id: 'redbrown', label: 'Red-brown', H: 35, C: 0.13 },
    { id: 'wine', label: 'Wine', H: 5, C: 0.13 },
    { id: 'amber', label: 'Amber gold', H: 75, C: 0.12 },
  ],
};

// Contrast on the hardest surface the text sits on. Normal sits in his sweet
// spot (dark 9–10:1, light 7–8:1); Stronger is one step up, still inside it.
export const TARGET = { dark: { normal: 9.5, strong: 11 }, light: { normal: 7.5, strong: 9 } };

const SURFACES = ['bg', 'bg2', 'calloutBg', 'codeBg'];

/** The surface text reads worst on: the lightest on a dark page, the darkest on a light one. */
export function worstSurface(p) {
  return SURFACES.map((k) => p[k]).sort((a, b) => contrast(p.text, a) - contrast(p.text, b))[0];
}

/** Text colour for palette p with a family (or null for the palette's own hue) at normal or strong. */
export function textColour(p, family, strong) {
  if (!family && !strong) return p.text;
  const { H, C } = family ?? oklch(p.text);
  return atContrast(worstSurface(p), TARGET[p.mode][strong ? 'strong' : 'normal'], C, H);
}

/** Every variant a reader can choose: [{ family: id|null, strong, text }]. The plain palette text is left out. */
export function textVariants(p) {
  const out = [];
  for (const f of [null, ...TEXT_FAMILIES[p.mode]]) {
    for (const strong of [false, true]) {
      if (!f && !strong) continue;
      out.push({ family: f?.id ?? null, strong, text: textColour(p, f, strong) });
    }
  }
  return out;
}
