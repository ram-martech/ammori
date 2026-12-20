import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../package.json', import.meta.url));
const opentype = require('opentype.js');
const fdir = new URL('../node_modules/@fontsource/', import.meta.url).pathname;
const toAB = (b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
const rozha = opentype.parse(toAB(fs.readFileSync(fdir + 'rozha-one/files/rozha-one-latin-400-normal.woff')));
const serif = opentype.parse(toAB(fs.readFileSync(fdir + 'noto-serif/files/noto-serif-latin-600-normal.woff')));

const C = { red: '#8E3027', yellow: '#E5B642', cream: '#F5EBDD', green: '#526647', maroon: '#612C2A' };

// centred text as a path
function textPath(font, text, cx, baseline, size, fill, tracking = 0) {
  const glyphs = font.stringToGlyphs(text);
  const scale = size / font.unitsPerEm;
  let width = 0;
  glyphs.forEach((g, i) => { width += g.advanceWidth * scale + (i < glyphs.length - 1 ? tracking : 0); });
  let x = cx - width / 2; let d = '';
  glyphs.forEach((g) => { d += g.getPath(x, baseline, size).toPathData(2); x += g.advanceWidth * scale + tracking; });
  return { svg: `<path d="${d}" fill="${fill}"/>`, width };
}
// text around a circle (top arc reads clockwise, bottom arc reads left-to-right)
function arcText(font, text, cx, cy, r, size, fill, { bottom = false, tracking = 0 } = {}) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(text);
  const widths = glyphs.map((g) => g.advanceWidth * scale + tracking);
  const total = widths.reduce((a, b) => a + b, 0) - tracking;
  const totalAngle = total / r; // radians
  let a = (bottom ? Math.PI / 2 + totalAngle / 2 : -Math.PI / 2 - totalAngle / 2);
  let out = '';
  glyphs.forEach((g, i) => {
    const w = widths[i] - tracking;
    const mid = bottom ? a - (w / 2) / r : a + (w / 2) / r;
    const px = cx + r * Math.cos(mid), py = cy + r * Math.sin(mid);
    const rot = (mid * 180) / Math.PI + (bottom ? -90 : 90);
    const d = g.getPath(-w / 2, bottom ? size * 0.72 : 0, size).toPathData(2);
    if (d) out += `<path transform="translate(${px.toFixed(2)} ${py.toFixed(2)}) rotate(${rot.toFixed(2)})" d="${d}" fill="${fill}"/>`;
    a = bottom ? a - widths[i] / r : a + widths[i] / r;
  });
  return out;
}

const art = fs.readFileSync(new URL('./emblem-art.svg', import.meta.url), 'utf8');
const inner = art.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
// art without outer rings for reuse inside other marks
const artCore = inner.replace(/<circle cx="120" cy="120" r="116"[^>]*\/>/, '').replace(/<circle cx="120" cy="120" r="108" fill="none"[^>]*\/>/, '');

// 1. Primary emblem lockup
{
  const wm = textPath(rozha, 'AMMORI', 160, 338, 64, C.red, 4);
  const tag = textPath(serif, 'A LITTLE TASTE OF HOME', 160, 372, 13, C.maroon, 2.6);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 392" role="img" aria-label="AMMORI emblem: grandmother's hands holding a pickle jar">
<rect width="320" height="392" fill="${C.cream}"/>
<g transform="translate(40 12)">${inner}</g>
${wm.svg}
<path d="M${160 - wm.width / 2} 350 H${160 + wm.width / 2}" stroke="${C.yellow}" stroke-width="2.5"/>
${tag.svg}
</svg>`;
  fs.writeFileSync(new URL('../src/assets/brand/', import.meta.url).pathname + 'ammori-emblem.svg', svg);
}
// 2. Compact wordmark
{
  const wm = textPath(rozha, 'AMMORI', 200, 92, 96, C.red, 6);
  const left = 200 - wm.width / 2, right = 200 + wm.width / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 128" role="img" aria-label="AMMORI">
${wm.svg}
<g stroke="${C.maroon}" stroke-width="2" stroke-linecap="round">
<path d="M${left} 110 H${200 - 14}" stroke="${C.yellow}" stroke-width="3"/>
<path d="M${200 + 14} 110 H${right}" stroke="${C.yellow}" stroke-width="3"/>
</g>
<circle cx="200" cy="110" r="4" fill="${C.green}"/><circle cx="190" cy="110" r="2" fill="${C.maroon}"/><circle cx="210" cy="110" r="2" fill="${C.maroon}"/>
</svg>`;
  fs.writeFileSync(new URL('../src/assets/brand/', import.meta.url).pathname + 'ammori-wordmark.svg', svg);
}
// 3. Jar-lid stamp
{
  const top = arcText(rozha, 'AMMORI', 160, 160, 118, 34, C.cream, { tracking: 6 });
  const bottom = arcText(serif, 'A LITTLE TASTE OF HOME', 160, 160, 120, 13, C.cream, { bottom: true, tracking: 2.2 });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="AMMORI jar-lid stamp">
<circle cx="160" cy="160" r="156" fill="${C.red}"/>
<circle cx="160" cy="160" r="148" fill="none" stroke="${C.yellow}" stroke-width="2"/>
<circle cx="160" cy="160" r="98" fill="${C.cream}" stroke="${C.yellow}" stroke-width="3"/>
${top}${bottom}
<circle cx="46" cy="160" r="4" fill="${C.yellow}"/><circle cx="274" cy="160" r="4" fill="${C.yellow}"/>
<g transform="translate(160 160) scale(0.78) translate(-120 -120)"><defs><clipPath id="s"><circle cx="120" cy="120" r="120"/></clipPath></defs><g clip-path="url(#s)">${artCore}</g></g>
</svg>`;
  fs.writeFileSync(new URL('../src/assets/brand/', import.meta.url).pathname + 'ammori-stamp.svg', svg);
}
// Mark only (favicon / small use)
fs.writeFileSync(new URL('../src/assets/brand/', import.meta.url).pathname + 'ammori-mark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="AMMORI">${inner}</svg>`);
console.log('ok');
