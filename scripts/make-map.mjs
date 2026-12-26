// Makes a small India outline from @svg-maps/india (MapSVG, CC BY 4.0). Run once: node scripts/make-map.mjs
import fs from 'node:fs';
import india from '@svg-maps/india';
const map = india.default ?? india;
function rings(d) {
  const t = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g), out = []; let i = 0, x = 0, y = 0, c = '', cur;
  const n = () => parseFloat(t[i++]);
  while (i < t.length) {
    if (/^[a-zA-Z]$/.test(t[i])) c = t[i++];
    const rel = c === c.toLowerCase(), k = c.toLowerCase();
    if (k === 'z') { [x, y] = cur[0]; continue; }
    if (k === 'h') { const a = n(); x = rel ? x + a : a; } else if (k === 'v') { const a = n(); y = rel ? y + a : a; }
    else { if (k === 'c') i += 4; const a = n(), b = n(); x = rel ? x + a : a; y = rel ? y + b : b; }
    if (k === 'm') { cur = []; out.push(cur); c = rel ? 'l' : 'L'; }
    cur.push([x, y]);
  }
  return out;
}
function simplify(p, tol) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let m = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const t = L ? Math.max(0, Math.min(1, ((p[i][0] - a[0]) * dx + (p[i][1] - a[1]) * dy) / L)) : 0;
    const zoomed = p[i][0] > 92 && p[i][0] < 112 && p[i][1] > 415 && p[i][1] < 480; // the map zooms in here, so keep every bend
    const d = Math.hypot(p[i][0] - a[0] - t * dx, p[i][1] - a[1] - t * dy) * (zoomed ? 20 : 1);
    if (d > m) { m = d; k = i; }
  }
  return m > tol ? [...simplify(p.slice(0, k + 1), tol).slice(0, -1), ...simplify(p.slice(k), tol)] : [a, b];
}
const d = map.locations.map((l) => rings(l.path).map((r) => { const s = simplify(r, 0.55); return 'M' + (s.length < 4 ? r : s).map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'; }).join('')).join('');
fs.writeFileSync('public/india.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${map.viewBox}"><path id="india" vector-effect="non-scaling-stroke" stroke-linejoin="round" d="${d}"/></svg>`);
console.log((fs.statSync('public/india.svg').size / 1024).toFixed(0) + ' KB');
