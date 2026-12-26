// Makes the logo files in /public/brand from brand/logo-white-on-black.jpg. Run again if the logo changes: node scripts/logo.mjs
import sharp from 'sharp';
const SRC = 'brand/logo-white-on-black.jpg', K = 2000 / 1932;
/** Brightness becomes opacity, so the black background disappears. lift > 1 keeps thin strokes visible when small. */
async function cut([x0, y0, x1, y1], width, lift = 1, wipe = []) {
  const box = { left: Math.round(x0 * K), top: Math.round(y0 * K), width: Math.round((x1 - x0) * K), height: Math.round((y1 - y0) * K) };
  const { data, info } = await sharp(SRC).extract(box).greyscale().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(info.width * info.height * 4, 255);
  for (let i = 0; i < info.width * info.height; i++) {
    const x = (i % info.width) / K + x0, y = Math.floor(i / info.width) / K + y0;
    const v = Math.max(0, (data[i * info.channels] - 14) / 241);
    px[i * 4 + 3] = wipe.some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d) ? 0 : Math.round(255 * v ** (1 / lift));
  }
  const cutout = await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  return sharp(await sharp(cutout).trim({ background: '#ffffff00', threshold: 1 }).png().toBuffer()).resize({ width });
}
const save = async (img, name) => { const i = await img.webp({ quality: 88, alphaQuality: 95 }).toFile(`public/brand/${name}.webp`); console.log(name, i.width, i.height, i.size); };
await save(await cut([100, 655, 1780, 1090], 1300), 'logo');
await save(await cut([100, 655, 1780, 955], 720, 1.7), 'logo-nav');
await save(await cut([232, 700, 1690, 955], 900, 1.2, [[232, 655, 380, 798], [1660, 700, 1700, 820]]), 'signature');
const paw = await (await cut([1655, 738, 1735, 818], 330)).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#0c130f' } }).composite([{ input: paw }]).png().toFile('src/app/icon.png');
