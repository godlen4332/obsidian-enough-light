// THE single source of every colour in Enough Light ("say it once").
// The build turns this into CSS; test/contrast.test.mjs checks it against the
// legibility bar. CSS layers in src/css/ never contain a colour literal.
//
// Keys:
//   bg / bg2        page / sidebars, tabs, secondary panes
//   text / muted    body text / labels, "Empty", breadcrumbs, placeholders
//   border          hairlines (decoration only, not text)
//   h1..h6, link    headings and links (text: ≥ 4.5:1)
//   accent          cursor, checkbox, focus ring, active tab marker (UI: ≥ 3:1)
//   tagBg/tagFg, calloutBg, codeBg, selection
//   toolbar/toolbarText   note-toolbar band (Sean's yellow band in light)
//   today           the note-toolbar "Today" button colour (colour only — design §12)
//   glow            heading glow strength (0–1)
//   ombre           dark only: page fade ends and gradient-heading ends (design §11)
//
// Optional (palettes from Sean's 2026-12-05 eye tests; the others leave them out and nothing changes):
//   textWeight      body text weight (400 or 600: the bundled faces)
//   headWeight      one weight for every heading level (the per-level weight menu still wins)
//   textGlow        body text glow in the text's own colour (0–1)
//   textRaise       raised edge on text and headings (0–1; light pages keep 0, flat)

export const REQUIRED_KEYS = [
  'bg', 'bg2', 'text', 'muted', 'border',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'link', 'accent',
  'tagBg', 'tagFg', 'calloutBg', 'codeBg', 'selection', 'toolbar', 'toolbarText', 'today',
];

export const PALETTES = [
  // ---------- LIGHT (Sean's warm palettes first; cool ones last, kept for others) ----------
  {
    // Sean's eye tests (2026-12-05): Honey page, rich rust text at 8:1 with a soft glow, weight 600
    // (at 400 he rated it easy-to-read 3/5; every 600 pair scored 4-5);
    // headings redder and darker than the text (wine, walnut, plum, olive-gold), weight 600, no heading glow.
    id: 'honeyrust', name: 'Honey Rust', mode: 'light', isDefault: true,
    bg: '#faf6ec', bg2: '#f3ecd9', text: '#823303', muted: '#7e594a', border: '#d8d2c1',
    h1: '#7a0d29', h2: '#5f3601', h3: '#6b2860', h4: '#584404', h5: '#6d3e2a', h6: '#715244',
    link: '#991a36', accent: '#a24102',
    tagBg: '#f6d3c5', tagFg: '#7e3000', calloutBg: '#f3ecdb', codeBg: '#f3eee0', selection: '#eec489',
    toolbar: '#efcc83', toolbarText: '#5f320e', today: '#a21d11',
    glow: 0, textWeight: 600, headWeight: 600, textGlow: 0.3, textRaise: 0,
  },
  {
    // Sean's eye tests (2026-12-05): deep butter page, red-brown text at 7:1, weight 600, soft glow;
    // headings redder (crimson, walnut, plum, gold), weight 700, glowing. Side surfaces are PALER than
    // the page so text keeps 7:1 on them.
    id: 'deepbutter', name: 'Deep Butter', mode: 'light', isDefault: false,
    bg: '#fbe9b0', bg2: '#fef3d2', text: '#783c29', muted: '#7c6056', border: '#d9c585',
    h1: '#a2001e', h2: '#744b05', h3: '#8c2e7d', h4: '#705706', h5: '#6a463a', h6: '#70564f',
    link: '#9e203a', accent: '#a24102',
    tagBg: '#fdbfab', tagFg: '#762405', calloutBg: '#fff2c8', codeBg: '#fcf0ca', selection: '#e2b77d',
    toolbar: '#efcc83', toolbarText: '#5f320e', today: '#a21d11',
    glow: 0.29, textWeight: 600, headWeight: 700, textGlow: 0.3, textRaise: 0,
  },
  {
    // Sean's eye tests (2026-12-05): his top light page, glowing rust text at 8:1 (pleasing 5);
    // headings redder (crimson, walnut, plum, gold), weight 700. Side surfaces paler than the page.
    id: 'creamporcelain', name: 'Cream Porcelain', mode: 'light', isDefault: false,
    bg: '#fef7e1', bg2: '#f7edce', text: '#833404', muted: '#7e5a4a', border: '#dcd3b6',
    h1: '#8d081d', h2: '#674100', h3: '#7a2b6d', h4: '#644c00', h5: '#6d3f2a', h6: '#715244',
    link: '#991b37', accent: '#a24102',
    tagBg: '#fed2bf', tagFg: '#7f3000', calloutBg: '#f6edd0', codeBg: '#f7efd5', selection: '#efc489',
    toolbar: '#efcc83', toolbarText: '#5f320e', today: '#a21d11',
    glow: 0.2, textWeight: 600, headWeight: 700, textGlow: 0.3, textRaise: 0,
  },
  {
    id: 'honey', name: 'Honey', mode: 'light', isDefault: false,
    bg: '#faf6ec', bg2: '#f3ecdb', text: '#3b3226', muted: '#6b5f4c', border: '#e3d8bf',
    h1: '#7a3a10', h2: '#7d5608', h3: '#4d5c20', h4: '#6e4a26', h5: '#574e41', h6: '#62574a',
    link: '#9a4a18', accent: '#8f6312',
    tagBg: '#f1e2b4', tagFg: '#6b4a10', calloutBg: '#f5ebcf', codeBg: '#f1ead8', selection: '#f0dc9c',
    toolbar: '#e3c677', toolbarText: '#3e2f10', today: '#7a3a10',
    glow: 0.35,
  },
  {
    // Cool blue-grey paper; navy, plum, teal headings.
    id: 'slate', name: 'Slate', mode: 'light', isDefault: false,
    bg: '#eef1f4', bg2: '#e3e8ee', text: '#22282f', muted: '#545e6a', border: '#cfd6de',
    h1: '#1d4a7a', h2: '#6a3f8f', h3: '#1f6159', h4: '#7a4a12', h5: '#3e4650', h6: '#4c5560',
    link: '#1d5b96', accent: '#2a63a8',
    tagBg: '#dde6f0', tagFg: '#1d4a7a', calloutBg: '#e2e8ef', codeBg: '#e4e9ef', selection: '#c9d8ea',
    toolbar: '#d6dee8', toolbarText: '#1d2a3a', today: '#1d4a7a',
    glow: 0.25,
  },
  {
    // Soft green paper; forest, terracotta, indigo headings.
    id: 'sage', name: 'Sage', mode: 'light', isDefault: false,
    bg: '#f0f3ea', bg2: '#e5eadc', text: '#283026', muted: '#556050', border: '#d3dac6',
    h1: '#2f5a2a', h2: '#8a3f16', h3: '#3a4f86', h4: '#6a5410', h5: '#3f473c', h6: '#4d5848',
    link: '#2f6a4a', accent: '#3d7044',
    tagBg: '#dfe8d3', tagFg: '#2f5a2a', calloutBg: '#e5ebdb', codeBg: '#e7ecdf', selection: '#d2e2c0',
    toolbar: '#d5e0c4', toolbarText: '#24301f', today: '#8a3f16',
    glow: 0.3,
  },
  {
    // Bright white paper; Arcane's teal, magenta, blue by day.
    id: 'daylight', name: 'Daylight', mode: 'light', isDefault: false,
    bg: '#ffffff', bg2: '#f3f4f6', text: '#1f2328', muted: '#59606b', border: '#dfe2e7',
    h1: '#08695f', h2: '#a3289e', h3: '#2559c7', h4: '#7d5200', h5: '#3d434b', h6: '#59606b',
    link: '#2559c7', accent: '#2559c7',
    tagBg: '#f3e3f2', tagFg: '#8a2386', calloutBg: '#f1f3f6', codeBg: '#f3f4f6', selection: '#d6e4fb',
    toolbar: '#e8f3f1', toolbarText: '#0b3e38', today: '#a3289e',
    glow: 0.3,
  },
  // ---------- DARK ----------
  {
    // Sean's eye tests (2026-12-05), his first dark 5/5: coral text at 9:1, weight 600, soft glow,
    // slightly raised; headings brighter and more golden than the text (peach, gold, rose), weight 700.
    id: 'espresso', name: 'Espresso', mode: 'dark', isDefault: true,
    bg: '#1e130a', bg2: '#27190e', text: '#fe9b9b', muted: '#af8483', border: '#3d2c1e',
    h1: '#ffcd9d', h2: '#fed260', h3: '#ffbec1', h4: '#f2cd71', h5: '#d89d9c', h6: '#b7908f',
    link: '#f2b057', accent: '#f47a7d',
    tagBg: '#3f1c1d', tagFg: '#fda6a5', calloutBg: '#28180b', codeBg: '#26180d', selection: '#5d2628',
    toolbar: '#2c1c0e', toolbarText: '#fed260', today: '#ffcd9d',
    glow: 0.26, textWeight: 600, headWeight: 700, textGlow: 0.3, textRaise: 0.25,
    ombre: { pageFrom: '#1e130a', pageTo: '#25120b', h1: ['#ffcd9d', '#fed260'], h2: ['#fed260', '#ffbec1'] },
  },
  {
    // Sean's eye tests (2026-12-05), rated 5/5 pleasing and easy: peach text at 9:1, weight 600, faint
    // glow, slightly raised; headings strong gold and rose, weight 600, faint glow.
    id: 'burgundy', name: 'Burgundy', mode: 'dark', isDefault: false,
    bg: '#231115', bg2: '#2c171b', text: '#fe9f6e', muted: '#af8672', border: '#43292e',
    h1: '#febd4e', h2: '#f8c212', h3: '#ffaba0', h4: '#eebc2b', h5: '#d9a184', h6: '#b89380',
    link: '#f3b158', accent: '#ef8449',
    tagBg: '#421f0d', tagFg: '#feac83', calloutBg: '#2e151b', codeBg: '#2b151a', selection: '#5d2d12',
    toolbar: '#32191f', toolbarText: '#f8c212', today: '#febd4e',
    glow: 0.1, textWeight: 600, headWeight: 600, textGlow: 0.15, textRaise: 0.25,
    ombre: { pageFrom: '#231115', pageTo: '#27111d', h1: ['#febd4e', '#f8c212'], h2: ['#f8c212', '#ffaba0'] },
  },
  {
    // Sean's eye tests (2026-12-05): four 5/5 pairs on this page; coral text at 9:1, weight 600,
    // soft glow, slightly raised; headings brighter and golder (apricot, gold, rose).
    id: 'hearth', name: 'Hearth', mode: 'dark', isDefault: false,
    bg: '#21130f', bg2: '#2a1914', text: '#ff9d86', muted: '#b0857b', border: '#412b25',
    h1: '#ffc57c', h2: '#fdca3a', h3: '#fdb6b2', h4: '#f0c557', h5: '#daa091', h6: '#b89188',
    link: '#f3b158', accent: '#f37e63',
    tagBg: '#411f17', tagFg: '#ffab96', calloutBg: '#2c1812', codeBg: '#291813', selection: '#5e2a1e',
    toolbar: '#301b16', toolbarText: '#fdca3a', today: '#ffc57c',
    glow: 0.26, textWeight: 600, headWeight: 700, textGlow: 0.25, textRaise: 0.25,
    ombre: { pageFrom: '#21130f', pageTo: '#271213', h1: ['#ffc57c', '#fdca3a'], h2: ['#fdca3a', '#fdb6b2'] },
  },
  {
    // Sean's eye tests (2026-12-05): rose coral text at 9:1 (pleasing 5), weight 600, soft glow,
    // slightly raised; headings brighter and golder (peach, gold, rose).
    id: 'oxblood', name: 'Oxblood', mode: 'dark', isDefault: false,
    bg: '#2d0f0d', bg2: '#371512', text: '#fe9f9e', muted: '#b08685', border: '#4f2724',
    h1: '#fec79d', h2: '#fecd44', h3: '#feb7c2', h4: '#f2c859', h5: '#dba1a0', h6: '#b99392',
    link: '#f5b35b', accent: '#f47a7c',
    tagBg: '#4d181b', tagFg: '#fdacab', calloutBg: '#381311', codeBg: '#351411', selection: '#622b2c',
    toolbar: '#3d1714', toolbarText: '#fecd44', today: '#fec79d',
    glow: 0.26, textWeight: 600, headWeight: 700, textGlow: 0.25, textRaise: 0.25,
    ombre: { pageFrom: '#2d0f0d', pageTo: '#320d17', h1: ['#fec79d', '#fecd44'], h2: ['#fecd44', '#feb7c2'] },
  },
  {
    // Warm brown "embers" paper; gold, copper, rose headings, no blue (kept apart from Arcane, 2026-11-08).
    // 2026-12-05: rose coral text at 9:1 (Sean rated cream text lower), amber H4 replaces the green one, his text recipe.
    id: 'ember', name: 'Ember', mode: 'dark', isDefault: false,
    bg: '#1f1611', bg2: '#271c15', text: '#fe9f9e', muted: '#b5a490', border: '#3d2d22',
    h1: '#f2c35b', h2: '#f08a4b', h3: '#e88aa0', h4: '#f5b581', h5: '#d8cbb6', h6: '#b5a490',
    link: '#f5b15f', accent: '#d08a2a',
    tagBg: '#3a2618', tagFg: '#f2b36b', calloutBg: '#2a1d16', codeBg: '#261b15', selection: '#5a3a1c',
    toolbar: '#2c1f16', toolbarText: '#f2c35b', today: '#f08a4b',
    glow: 0.5, textWeight: 600, headWeight: 700, textGlow: 0.25, textRaise: 0.25,
    ombre: { pageFrom: '#1f1611', pageTo: '#2a1410', h1: ['#f2c35b', '#f08a4b'], h2: ['#f08a4b', '#e88aa0'] },
  },
  {
    id: 'arcane', name: 'Arcane', mode: 'dark', isDefault: false,
    bg: '#161512', bg2: '#1d1c19', text: '#e6e1d6', muted: '#a8a296', border: '#34322c',
    h1: '#5fd3c4', h2: '#cf6fd6', h3: '#6aa8ff', h4: '#e0b45e', h5: '#c9c3b6', h6: '#a8a296',
    link: '#6aa8ff', accent: '#4f8ae6',
    tagBg: '#2a2235', tagFg: '#d99be0', calloutBg: '#1e2321', codeBg: '#201f1b', selection: '#2b3a52',
    toolbar: '#1d1c19', toolbarText: '#7fd8cc', today: '#e0b45e',
    glow: 0.5,
    ombre: { pageFrom: '#161512', pageTo: '#181b22', h1: ['#5fd3c4', '#cf6fd6'], h2: ['#cf6fd6', '#6aa8ff'] },
  },
  {
    id: 'deepsea', name: 'Deep Sea', mode: 'dark', isDefault: false,
    bg: '#0c1424', bg2: '#111b30', text: '#dde6f2', muted: '#9aa8bf', border: '#24304a',
    h1: '#7cc4ff', h2: '#5fd3c4', h3: '#b9a8ff', h4: '#e0b45e', h5: '#c3cde0', h6: '#9aa8bf',
    link: '#7cc4ff', accent: '#4a7fd8',
    tagBg: '#1d2a48', tagFg: '#9cc8ff', calloutBg: '#16213a', codeBg: '#111b30', selection: '#233a63',
    toolbar: '#111c33', toolbarText: '#9cc8ff', today: '#e0b45e',
    glow: 0.45,
    ombre: { pageFrom: '#0c1424', pageTo: '#1a1735', h1: ['#7cc4ff', '#8f7dff'], h2: ['#5fd3c4', '#6aa8ff'] },
  },
];
