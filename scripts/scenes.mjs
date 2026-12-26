// Draws the placeholder scenes used until a real photo is added to /photos.
import sharp from 'sharp';

const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const PAL = {
  dawn: { top: '#5d7067', low: '#d3d8c6', far: '#93a496', near: '#0d1511', glow: '#f1eed9' },
  forest: { top: '#17251d', low: '#5e7a63', far: '#3f5a48', near: '#060b08', glow: '#a9c2a0' },
  gold: { top: '#4a5147', low: '#c9b68c', far: '#8b8462', near: '#0f110a', glow: '#f4e3b4' },
  night: { top: '#040706', low: '#1f3029', far: '#15221c', near: '#020303', glow: '#cfdccb' },
};

function ridge(r, w, h, base, amp, fill, blur) {
  let y = base;
  const n = 90, k = [r() * 9, r() * 9, r() * 9];
  let d = `M0 ${h}`;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    y = base - amp * (0.6 * Math.sin(t * 4 + k[0]) + 0.3 * Math.sin(t * 11 + k[1]) + 0.12 * Math.sin(t * 29 + k[2]) + 0.05 * (r() - 0.5));
    d += `L${(t * w).toFixed(1)} ${y.toFixed(1)}`;
  }
  return `<path d="${d}L${w} ${h}Z" fill="${fill}" ${blur ? `filter="url(#b${blur})"` : ''}/>`;
}
function tree(r, x, y, len, width, fill, depth) {
  let out = '';
  const grow = (x0, y0, a, l, wd, d) => {
    const bend = (r() - 0.5) * 0.25;
    const x1 = x0 + Math.cos(a + bend) * l, y1 = y0 + Math.sin(a + bend) * l;
    const cx = x0 + Math.cos(a) * l * 0.5, cy = y0 + Math.sin(a) * l * 0.5;
    out += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke-width="${wd.toFixed(1)}"/>`;
    if (d === 0) return;
    const kids = d > 3 ? 2 : 2 + (r() > 0.55 ? 1 : 0);
    for (let i = 0; i < kids; i++)
      grow(x1, y1, a + bend + (i - (kids - 1) / 2) * (0.5 + r() * 0.45) + (r() - 0.5) * 0.3, l * (0.62 + r() * 0.2), wd * 0.64, d - 1);
  };
  grow(x, y, -Math.PI / 2 + (r() - 0.5) * 0.12, len, width, depth);
  return `<g stroke="${fill}" fill="none" stroke-linecap="round">${out}</g>`;
}
function grass(r, w, h, base, height, count, fill) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = r() * w, l = height * (0.35 + r() * 0.75), lean = (r() - 0.42) * l * 0.55, t = 1.5 + r() * w * 0.0022;
    d += `M${(x - t).toFixed(1)} ${h}Q${x.toFixed(1)} ${(base - l * 0.4).toFixed(1)} ${(x + lean).toFixed(1)} ${(base - l).toFixed(1)}Q${(x + t).toFixed(1)} ${(base - l * 0.35).toFixed(1)} ${(x + t).toFixed(1)} ${h}Z`;
  }
  return `<path d="${d}" fill="${fill}"/>`;
}
function flock(r, w, h, n, cx, cy, spread, size, fill) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = cx + (r() + r() - 1) * spread, y = cy + (r() + r() - 1) * spread * 0.38, s = size * (0.45 + r() * 0.8);
    const tilt = ((r() - 0.5) * 60).toFixed(0), fold = n === 1 ? 1 : 0.45 + r() * 0.5;
    o += `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt}) scale(${s.toFixed(2)} ${(s * fold).toFixed(2)})" d="M0 -5.4C1.7 -5.4 2.3 -3.6 2.6 -1.8C8 -5 14 -3.6 21 4C13.500 .4 8 1.200 3 3L2.300 9.500L-2.300 9.500L-3 3C-8 1.200 -13.500 .4 -21 4C-14 -3.600 -8 -5 -2.600 -1.800C-2.300 -3.600 -1.700 -5.400 0 -5.400Z"/>`;
  }
  return `<g fill="${fill}">${o}</g>`;
}

export async function renderScene(spec, w, h) {
  const [kind, palName, seed] = spec.split(' ');
  const p = PAL[palName], r = rng(+seed * 7919), u = Math.max(w, h);
  const hz = h * (kind === 'sky' ? 0.9 : kind === 'grass' ? 0.6 : kind === 'water' ? 0.56 : 0.66);
  const gx = w * (0.28 + r() * 0.44), gy = hz - h * (0.08 + r() * 0.16);
  const b = [];
  b.push(`<rect width="${w}" height="${h}" fill="url(#sky)"/>`);
  if (kind === 'night') {
    for (let i = 0; i < 420; i++) b.push(`<circle cx="${(r() * w).toFixed(1)}" cy="${(r() * hz).toFixed(1)}" r="${(r() ** 4 * u * 0.0014 + u * 0.00035).toFixed(2)}" fill="#eef2e6" opacity="${(0.25 + r() * 0.7).toFixed(2)}"/>`);
  }
  b.push(`<circle cx="${gx}" cy="${gy}" r="${u * 0.42}" fill="url(#glow)"/>`);
  if (kind !== 'night' && palName !== 'forest') b.push(`<circle cx="${gx}" cy="${gy}" r="${u * 0.021}" fill="${p.glow}" opacity=".85" filter="url(#b1)"/>`);
  const land = [];
  const layers = kind === 'ridge' ? 6 : kind === 'sky' ? 2 : 3;
  for (let i = 0; i < layers; i++) {
    const t = i / layers;
    land.push(ridge(r, w, h, hz - h * (kind === 'ridge' ? 0.3 - t * 0.42 : 0.1 - t * 0.1), h * (kind === 'ridge' ? 0.1 : 0.035), mix(p.far, p.near, t * (kind === 'ridge' ? 0.95 : 0.5)), i < 2 ? 1 : 0));
    land.push(`<rect y="${hz - h * 0.25 + t * h * 0.3}" width="${w}" height="${h * 0.3}" fill="url(#fog)" opacity="${0.5 - t * 0.35}"/>`);
  }
  if (kind === 'forest' || kind === 'night') {
    for (let L = 0; L < 3; L++) {
      const n = [16, 9, 4][L], col = mix(p.far, p.near, [0.35, 0.7, 1][L]);
      let g = '';
      for (let i = 0; i < n; i++) {
        let x = ((i + r()) / n) * w;
        if (L === 2) x = i % 2 ? w * (0.84 + r() * 0.18) : w * (r() * 0.16);
        g += tree(r, x, h * (0.83 + L * 0.12), u * (0.09 + L * 0.055) * (0.8 + r() * 0.4), u * (0.004 + L * 0.005), col, 6);
      }
      g += ridge(r, w, h, h * (0.8 + L * 0.11), h * 0.02, col, 0);
      land.push(`<g ${L < 2 ? `filter="url(#b${L ? 1 : 2})"` : ''}>${g}</g>`);
      land.push(`<rect y="${h * 0.45}" width="${w}" height="${h * 0.55}" fill="url(#fog)" opacity="${[0.6, 0.25, 0][L]}"/>`);
    }
  }
  if (kind === 'water') {
    let g = '';
    for (let i = 0; i < 7; i++) g += tree(r, (i < 4 ? r() * 0.3 : 0.72 + r() * 0.3) * w, hz + 4, u * 0.035 * (0.7 + r() * 0.7), u * 0.0028, mix(p.far, p.near, 0.6), 5);
    const scene = b.join('') + land.join('') + g + flock(r, w, h, 16, gx, hz - h * 0.26, u * 0.26, u / 1500, p.near);
    let rip = '';
    for (let i = 0; i < 90; i++) { const t = r() ** 1.6, y = hz + t * (h - hz), l = u * (0.02 + t * 0.16) * r(); rip += `<rect x="${(r() * w).toFixed(0)}" y="${y.toFixed(1)}" width="${l.toFixed(0)}" height="${(0.8 + t * 2.4).toFixed(1)}" fill="${r() > 0.5 ? p.glow : p.near}" opacity="${(0.05 + r() * 0.13).toFixed(2)}"/>`; }
    b.length = 0; land.length = 0;
    b.push(`<clipPath id="t"><rect width="${w}" height="${hz}"/></clipPath><clipPath id="w"><rect y="${hz}" width="${w}" height="${h - hz}"/></clipPath>
      <g clip-path="url(#t)">${scene}</g><g clip-path="url(#w)"><g transform="translate(0 ${2 * hz}) scale(1 -1)" filter="url(#b1)">${scene}</g><rect y="${hz}" width="${w}" height="${h - hz}" fill="url(#deep)"/>${rip}</g>`);
    land.push(grass(r, w * 0.34, h, h * 0.98, h * 0.3, 60, p.near), `<g transform="translate(${w * 0.8} 0)">${grass(r, w * 0.22, h, h, h * 0.22, 44, p.near)}</g>`);
  }
  if (kind === 'grass') {
    land.push(tree(r, w * (0.16 + r() * 0.1), hz + h * 0.06, u * 0.085, u * 0.007, mix(p.far, p.near, 0.6), 7));
    land.push(`<g filter="url(#b1)">${grass(r, w, h, h * 0.76, h * 0.16, 420, mix(p.far, p.near, 0.45))}</g>`);
    land.push(grass(r, w, h, h * 0.9, h * 0.26, 300, mix(p.far, p.near, 0.8)));
    land.push(`<g filter="url(#b2)">${grass(r, w, h, h * 1.04, h * 0.42, 60, p.near)}</g>`);
  }
  if (kind === 'sky') {
    land.push(flock(r, w, h, 26, w * 0.5, h * 0.36, u * 0.34, u / 1050, mix(p.far, p.near, 0.7)));
    land.push(flock(r, w, h, 1, w * 0.52, h * 0.46, 1, u / 210, p.near));
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${p.top}"/><stop offset="${hz / h}" stop-color="${p.low}"/><stop offset="1" stop-color="${p.far}"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="${p.glow}" stop-opacity=".6"/><stop offset=".35" stop-color="${p.glow}" stop-opacity=".18"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
    <linearGradient id="fog" x2="0" y2="1"><stop stop-color="${p.low}" stop-opacity="0"/><stop offset=".5" stop-color="${p.low}" stop-opacity=".8"/><stop offset="1" stop-color="${p.low}" stop-opacity="0"/></linearGradient>
    <linearGradient id="deep" x2="0" y2="1"><stop stop-color="${p.near}" stop-opacity=".15"/><stop offset="1" stop-color="${p.near}" stop-opacity=".82"/></linearGradient>
    <radialGradient id="vig" r=".8"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
    <filter id="b1"><feGaussianBlur stdDeviation="${u * 0.0011}"/></filter><filter id="b2"><feGaussianBlur stdDeviation="${u * 0.0032}"/></filter></defs>
    ${b.join('')}${land.join('')}<rect width="${w}" height="${h}" fill="url(#vig)"/></svg>`;
  const noise = await sharp({ create: { width: w, height: h, channels: 3, background: '#808080', noise: { type: 'gaussian', mean: 128, sigma: 9 } } }).png().toBuffer();
  return sharp(Buffer.from(svg)).composite([{ input: noise, blend: 'soft-light' }]).jpeg({ quality: 90 }).toBuffer();
}
