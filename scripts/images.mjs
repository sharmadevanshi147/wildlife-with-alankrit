/**
 * Photo pipeline.
 *   photos/<id>.(jpg|jpeg|png|webp|tif|tiff)  your originals, never modified
 *   photos/placeholders/<id>.jpg              drawn automatically until the original arrives
 *   public/img/<id>-<width>.(avif|webp)       what the site serves
 * Ids are listed in src/data/photos.json. Only changed photos are rebuilt.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { renderScene } from './scenes.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(ROOT, ...p);
const WIDTHS = [480, 960, 1600, 2400];
const VERSION = 1;
const photos = JSON.parse(fs.readFileSync(at('src/data/photos.json'), 'utf8'));
const manifestPath = at('src/data/images.generated.json');
const old = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
for (const d of ['photos/placeholders', 'public/img']) fs.mkdirSync(at(d), { recursive: true });

const originals = {};
for (const f of fs.readdirSync(at('photos'))) {
  const m = f.match(/^(.+)\.(jpe?g|png|webp|tiff?)$/i);
  if (m) originals[m[1].toLowerCase()] = at('photos', f);
}

const out = {};
async function build(id, p) {
  const real = originals[id];
  const src = real ?? at('photos/placeholders', `${id}.jpg`);
  if (!real && !fs.existsSync(src)) {
    const [a, b] = p.ratio.split(':').map(Number);
    const k = 1920 / Math.max(a, b);
    fs.writeFileSync(src, await renderScene(p.scene, Math.round(a * k), Math.round(b * k)));
  }
  const hash = createHash('sha1').update(fs.readFileSync(src)).update(String(VERSION)).digest('hex').slice(0, 10);
  const prev = old[id];
  if (prev?.hash === hash && prev.widths.every((w) => ['avif', 'webp'].every((e) => fs.existsSync(at('public/img', `${id}-${w}.${e}`))))) {
    out[id] = { ...prev, placeholder: !real };
    return;
  }
  const base = await sharp(src).rotate().toBuffer({ resolveWithObject: true });
  const { width, height } = base.info;
  // Prints are for sale, so the site never serves a file large enough to print well.
  const cap = id.startsWith('print-') ? 1600 : Infinity;
  const widths = WIDTHS.filter((w) => w < width && w <= cap);
  if (!widths.length || (widths.length < WIDTHS.length && width > widths.at(-1) * 1.15 && width <= cap)) widths.push(width);
  for (const w of widths) {
    const img = sharp(base.data).resize(w);
    await img.clone().avif({ quality: 55, effort: 3 }).toFile(at('public/img', `${id}-${w}.avif`));
    await img.clone().webp({ quality: 76 }).toFile(at('public/img', `${id}-${w}.webp`));
  }
  const tiny = await sharp(base.data).resize(16).webp({ quality: 40 }).toBuffer();
  out[id] = { hash, width, height, widths, blur: `data:image/webp;base64,${tiny.toString('base64')}`, placeholder: !real };
}

const queue = Object.entries(photos);
await Promise.all(Array.from({ length: Math.max(2, Math.min(4, os.cpus().length >> 1)) }, async () => {
  for (let next; (next = queue.shift()); ) await build(...next);
}));

const ids = Object.keys(photos);
fs.writeFileSync(manifestPath, JSON.stringify(Object.fromEntries(ids.map((id) => [id, out[id]])), null, 1));

// The social sharing image uses the group safari photo.
if (originals['type-group'] || !fs.existsSync(at('public/og.jpg'))) await sharp(originals['type-group'] ?? originals['hero-1'] ?? at('photos/placeholders/hero-1.jpg')).rotate().resize(1200, 630, { position: 'bottom' }).jpeg({ quality: 80 }).toFile(at('public/og.jpg'));

const missing = ids.filter((id) => out[id].placeholder);
fs.writeFileSync(at('PHOTOS-NEEDED.md'), missing.length
  ? `# Photos still needed (${missing.length})\n\nSave each photo in \`/photos\` using the file name shown, then rebuild. The placeholder and its label disappear by themselves.\n\n| File name | Shape | What it shows |\n|---|---|---|\n${missing.map((id) => `| \`${id}.jpg\` | ${photos[id].ratio} | ${photos[id].need} |`).join('\n')}\n`
  : '# Photos\n\nEvery photo is in place.\n');
console.log(`Photos: ${ids.length - missing.length} real, ${missing.length} placeholders. See PHOTOS-NEEDED.md`);
