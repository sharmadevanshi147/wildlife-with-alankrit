// Next.js on Windows nests its page-preload files in folders. Browsers ask for the flat names, so add those too.
import fs from 'node:fs'; import path from 'node:path';
const out = path.resolve(import.meta.dirname, '../out');
const flat = (base, dir, name) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const n = `${name}.${e.name}`, p = path.join(dir, e.name); e.isDirectory() ? flat(base, p, n) : fs.copyFileSync(p, path.join(base, n)); } };
const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) { const p = path.join(dir, e.name); e.name.startsWith('__next.') ? flat(dir, p, e.name) : e.name !== '_next' && e.name !== 'img' && walk(p); } };
walk(out);
