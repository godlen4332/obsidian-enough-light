// Style Settings panel definition (design §4). The palette pickers are built
// from PALETTES and the six heading sections from one template, so nothing is
// written twice. scripts/build.mjs serialises this to the /* @settings */ YAML.
import { PALETTES } from './palettes.mjs';
import { TEXT_FAMILIES, TARGET } from './text-colours.mjs';

const DEFAULT_SIZES = { 1: 2, 2: 1.6, 3: 1.3, 4: 1.15, 5: 1.05, 6: 1 };
const lightDefault = PALETTES.find((p) => p.mode === 'light' && p.isDefault);
const darkDefault = PALETTES.find((p) => p.mode === 'dark' && p.isDefault);

// Previews (0.0.9). Style Settings renders an info-text with markdown: true
// through Obsidian's Markdown renderer, so a line of plain HTML comes through
// with its classes, and the theme's CSS (src/css/80-settings-preview.css plus
// the generated per-palette swatch variables) paints it. The dropdown itself
// is a native <select>, which no theme can colour.
const palettePreview = (mode) => ({
  id: `el-${mode}-palette-preview`,
  type: 'info-text',
  markdown: true,
  description: `<div class="el-swatches">${PALETTES.filter((p) => p.mode === mode)
    .map((p) => `<span class="el-sw el-sw-${p.id}"><span class="el-sw-name">${p.name}</span><span class="el-sw-h1">Heading</span><span class="el-sw-h2">Subheading</span><span class="el-sw-body">Text and <span class="el-sw-link">link</span></span></span>`)
    .join('')}</div>`,
});

// One live sample of all six levels; it reads the same --hN-* variables as
// notes, so it changes the moment a heading setting does.
const headingPreview = {
  id: 'el-heading-preview',
  type: 'info-text',
  markdown: true,
  description: `<div class="el-hp">${[1, 2, 3, 4, 5, 6].map((n) => `<div class="el-hp-${n}">Heading ${n}</div>`).join('')}</div>`,
};

const paletteSelect = (mode, title) => ({
  id: `el-${mode}-palette`,
  title,
  type: 'class-select',
  allowEmpty: false,
  default: `el-${mode}-${PALETTES.find((p) => p.mode === mode && p.isDefault).id}`,
  options: PALETTES.filter((p) => p.mode === mode).map((p) => ({ label: p.name, value: `el-${mode}-${p.id}` })),
});

// A colour that follows the palette until the user picks one (same pattern as
// the heading colours: the CSS reads var(--id, palette value)).
const themedColour = (id, title, key) => ({
  id,
  title,
  description: 'Follows the palette until you pick one. Reset to go back.',
  type: 'variable-themed-color',
  format: 'hex',
  opacity: false,
  'default-light': lightDefault[key],
  'default-dark': darkDefault[key],
});

const headingSection = (n) => [
  { id: `el-h${n}-heading`, title: `H${n}`, type: 'heading', level: 2, collapsed: true },
  // This level alone, live, at the top of its own section.
  {
    id: `el-h${n}-preview`,
    type: 'info-text',
    markdown: true,
    description: `<div class="el-hp el-hp-solo"><div class="el-hp-${n}">Heading ${n} sample</div></div>`,
  },
  {
    id: `el-h${n}-custom`,
    title: `H${n} colour`,
    description: 'Follows the palette until you pick one. Reset to go back.',
    type: 'variable-themed-color',
    format: 'hex',
    opacity: false,
    'default-light': lightDefault[`h${n}`],
    'default-dark': darkDefault[`h${n}`],
  },
  {
    id: `el-h${n}-size`,
    title: `H${n} size`,
    description: n <= 3 ? '1 is body size. A little smaller on phones.' : '1 is body size.',
    type: 'variable-number-slider',
    default: DEFAULT_SIZES[n],
    min: 0.8,
    max: 3.5,
    step: 0.05,
    format: 'em',
  },
  {
    id: `el-h${n}-font`,
    title: `H${n} font`,
    description: "One font name. Empty uses the pairing's font. Any other font shows only where it is installed; elsewhere the pairing's font is used.",
    type: 'variable-text',
    quotes: true,
    default: '',
  },
  {
    id: `el-h${n}-weight`,
    title: `H${n} weight`,
    type: 'class-select',
    allowEmpty: true,
    default: '',
    options: [
      { label: 'Regular', value: `el-h${n}-w-regular` },
      { label: 'Bold', value: `el-h${n}-w-bold` },
      { label: 'Heavy', value: `el-h${n}-w-heavy` },
    ],
  },
];

// Top line of the panel: the installed version (from manifest.json, filled in
// by the build) plus links, so any device shows which version it has even
// before Obsidian's theme browser lists the theme (Sean, 0.0.13).
const REPO = 'https://github.com/godlen4332/obsidian-enough-light';
export const aboutItem = (version) => ({
  id: 'el-about',
  type: 'info-text',
  markdown: true,
  description: `Enough Light ${version} · [What's new](${REPO}/releases) · [README](${REPO}#readme)`,
});

export const SETTINGS = {
  name: 'Enough Light',
  id: 'enough-light',
  settings: [
    { id: 'el-palettes', title: 'Palettes', type: 'heading', level: 1, collapsed: false },
    paletteSelect('light', 'Light palette'),
    palettePreview('light'),
    paletteSelect('dark', 'Dark palette'),
    palettePreview('dark'),

    { id: 'el-colours', title: 'Accent and text colours', type: 'heading', level: 1, collapsed: true },
    {
      id: 'el-accent-obsidian',
      title: "Use Obsidian's accent colour",
      description: "Off: the palette's accent. On: the one in Settings → Appearance.",
      type: 'class-toggle',
      default: false,
    },
    // Text colour families (Sean's eye tests, 2026-12-05): each is placed at the
    // right contrast for whichever palette is live, so every choice reads well.
    ...['dark', 'light'].map((mode) => ({
      id: `el-${mode}-text-colour`,
      title: `${mode === 'dark' ? 'Dark' : 'Light'} mode text colour`,
      description: "Empty: the palette's own text colour.",
      type: 'class-select',
      allowEmpty: true,
      default: '',
      options: TEXT_FAMILIES[mode].map((f) => ({ label: f.label, value: `el-${mode[0]}text-${f.id}` })),
    })),
    {
      id: 'el-text-strong',
      title: 'Stronger text',
      description: `More contrast: ${TARGET.dark.strong}:1 on dark pages, ${TARGET.light.strong}:1 on light ones.`,
      type: 'class-toggle',
      default: false,
    },
    themedColour('el-bold-custom', 'Bold text colour', 'text'),
    themedColour('el-italic-custom', 'Italic text colour', 'text'),
    themedColour('el-highlight-custom', 'Highlight colour (==text==)', 'selection'),

    { id: 'el-layout', title: 'Layout', type: 'heading', level: 1, collapsed: true },
    {
      id: 'file-line-width',
      title: 'Line width',
      description: 'Applies when Readable line length is on.',
      type: 'variable-number-slider',
      default: 700,
      min: 480,
      max: 1400,
      step: 20,
      format: 'px',
    },
    // Small screen (Sean, 2026-12-23, iPhone outer screen): phones narrower
    // than 500px get a compact note: smaller text, title and properties.
    {
      id: 'el-small-info',
      type: 'info-text',
      description: 'Small screen: a phone screen narrower than 500px, such as the outer screen of a folding phone.',
    },
    {
      id: 'el-small-off',
      title: 'Turn off the small-screen layout',
      type: 'class-toggle',
      default: false,
    },
    {
      id: 'el-small-text',
      title: 'Small screen: text size',
      description: 'Share of your normal text size. 1 = the same.',
      type: 'variable-number-slider',
      default: 0.85,
      min: 0.7,
      max: 1,
      step: 0.05,
    },
    {
      id: 'el-small-title',
      title: 'Small screen: note title size',
      description: 'Share of the normal title size.',
      type: 'variable-number-slider',
      default: 0.7,
      min: 0.5,
      max: 1,
      step: 0.05,
    },
    {
      id: 'el-small-hide-empty',
      title: 'Small screen: hide empty properties',
      description: 'On: empty properties are hidden to save space (the one you are typing in stays). Off: every property shows, so a blank one like a summary can be filled in.',
      type: 'class-toggle',
      default: false,
    },

    { id: 'el-effects', title: 'Effects', type: 'heading', level: 1, collapsed: false },
    { id: 'el-glow', title: 'Heading glow', type: 'class-toggle', default: true },
    { id: 'el-text-glow-off', title: 'Turn off text glow', description: 'For palettes whose body text glows.', type: 'class-toggle', default: false },
    { id: 'el-raise-off', title: 'Turn off raised letters', description: 'For dark palettes whose letters sit slightly raised.', type: 'class-toggle', default: false },
    { id: 'el-ombre-page', title: 'Ombre page fade (dark mode)', type: 'class-toggle', default: false },
    { id: 'el-ombre-headings', title: 'Ombre headings (dark mode)', type: 'class-toggle', default: false },

    { id: 'el-fonts-heading', title: 'Fonts', type: 'heading', level: 1, collapsed: false },
    {
      id: 'el-fonts',
      title: 'Font pairing',
      description: "They come with the theme, so every device matches. Fonts set in Settings → Appearance take over.",
      type: 'class-select',
      allowEmpty: false,
      default: 'el-fonts-d',
      options: [
        { label: 'D — Atkinson Hyperlegible Next (default)', value: 'el-fonts-d' },
        { label: 'A — Atkinson Hyperlegible Next + Mono', value: 'el-fonts-a' },
        { label: 'B — Poppins + JetBrains Mono', value: 'el-fonts-b' },
        { label: 'C — Inter + EL Mono (from IBM Plex Mono)', value: 'el-fonts-c' },
      ],
    },

    { id: 'el-headings', title: 'Headings', type: 'heading', level: 1, collapsed: true },
    headingPreview,
    ...[1, 2, 3, 4, 5, 6].flatMap(headingSection),
  ],
};
