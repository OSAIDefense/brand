// Builds every file in logo/ from the mark geometry and the site's fonts.
// The wordmark is outlined, so the SVGs need no fonts installed.
//
// Layout numbers come from the site header (src/components/Logo.astro in
// OSAIDefense/www) at a 16 px root, measured in Chrome: the mark is 34 px,
// "OSAI" is Public Sans 850 at 19.52 px, "Defense" is Source Serif 4 italic
// 600 at 21.86 px, and both words share one baseline.
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import * as fontkit from 'fontkit';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const OUT = new URL('../logo/', import.meta.url);

const NAVY = '#0a1730';
const BLUE = '#1f5fff';
const WHITE = '#ffffff';

// Header layout in CSS px, measured in Chrome (see the comment at the top).
const MARK = { x: 4, y: 4, size: 34 };
// Measured at 8x zoom; at 1x Chrome snaps the baseline to 28.06 px.
const BASELINE = 28.568359375;
const WORDS = [
  {
    text: 'OSAI',
    file: '@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2',
    axes: { wght: 850 },
    size: 19.52,
    x: 47.599609375,
    tracking: 0.3904,
  },
  {
    text: 'Defense',
    file: '@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-italic.woff2',
    // Chrome sets opsz to the font size in px (font-optical-sizing: auto).
    axes: { wght: 600, opsz: 21.8624 },
    size: 21.8624,
    x: 105.083984375,
    tracking: -0.1952,
  },
];

function markSvg(fg) {
  return [
    `<path d="M20 4.5a15.5 15.5 0 1 1-13.4 7.7" fill="none" stroke="${fg}" stroke-width="3.2" stroke-linecap="round"/>`,
    `<circle cx="6.6" cy="12.2" r="3.1" fill="${BLUE}"/>`,
    `<circle cx="20" cy="20" r="4.2" fill="${fg}"/>`,
    `<circle cx="12.3" cy="5.9" r="1.7" fill="${BLUE}"/>`,
  ].join('');
}

// Returns the outlined word as SVG path data plus its bounding box.
function outlineWord({ text, file, axes, size, x, tracking }) {
  const font = fontkit.openSync(require.resolve(file)).getVariation(axes);
  const scale = size / font.unitsPerEm;
  const run = font.layout(text);
  let pen = x;
  let d = '';
  let minY = Infinity;
  let maxY = -Infinity;
  let maxX = -Infinity;
  run.glyphs.forEach((glyph, i) => {
    const pos = run.positions[i];
    const path = glyph.path.scale(scale, -scale).translate(pen + pos.xOffset * scale, BASELINE - pos.yOffset * scale);
    d += path.toSVG();
    const box = path.bbox;
    if (Number.isFinite(box.minY)) {
      minY = Math.min(minY, box.minY);
      maxY = Math.max(maxY, box.maxY);
      maxX = Math.max(maxX, box.maxX);
    }
    pen += pos.xAdvance * scale + tracking;
  });
  return { d, minY, maxY, maxX };
}

function lockupSvg(fg) {
  const words = WORDS.map(outlineWord);
  // Tight box around the mark and the ink of both words, plus 1 px of air.
  const minX = MARK.x - 1;
  const minY = Math.min(MARK.y, ...words.map((w) => w.minY)) - 1;
  const maxX = Math.max(...words.map((w) => w.maxX)) + 1;
  const maxY = Math.max(MARK.y + MARK.size, ...words.map((w) => w.maxY)) + 1;
  const w = maxX - minX;
  const h = maxY - minY;
  const r = (n) => Math.round(n * 1000) / 1000;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(minX)} ${r(minY)} ${r(w)} ${r(h)}" width="${r(w * 4)}" height="${r(h * 4)}">`,
    '<title>OSAI Defense</title>',
    `<g transform="translate(${MARK.x} ${MARK.y}) scale(${MARK.size / 40})">${markSvg(fg)}</g>`,
    `<path fill="${fg}" d="${words.map((x) => x.d).join('')}"/>`,
    '</svg>\n',
  ].join('');
}

function standaloneMark(fg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="400" height="400"><title>OSAI Defense</title>${markSvg(fg)}</svg>\n`;
}

const png = (svg, width) => new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();

const FILES = {
  'osai-defense-logo-navy': lockupSvg(NAVY),
  'osai-defense-logo-white': lockupSvg(WHITE),
  'osai-defense-mark-navy': standaloneMark(NAVY),
  'osai-defense-mark-white': standaloneMark(WHITE),
};

await mkdir(new URL('svg/', OUT), { recursive: true });
await mkdir(new URL('png/', OUT), { recursive: true });
for (const [name, svg] of Object.entries(FILES)) {
  await writeFile(new URL(`svg/${name}.svg`, OUT), svg);
  const widths = name.includes('logo') ? [600, 1200, 3000] : [256, 512, 2048];
  for (const width of widths) {
    await writeFile(new URL(`png/${name}-${width}.png`, OUT), png(svg, width));
  }
}
console.log(`Wrote ${Object.keys(FILES).length} SVGs and their PNGs to logo/`);
