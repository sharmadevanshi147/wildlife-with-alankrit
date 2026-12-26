// Serves the finished site from /out at http://127.0.0.1:4173
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const root = path.resolve(import.meta.dirname, '../out');
const type = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', avif: 'image/avif', jpg: 'image/jpeg', txt: 'text/plain', xml: 'application/xml', mp4: 'video/mp4', webm: 'video/webm' };
http.createServer((q, s) => {
  try { send(q, s); } catch { if (!s.headersSent) s.writeHead(503, { 'retry-after': '2' }); s.end('Rebuilding, reload in a moment.'); }
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173'));
function send(q, s) {
  let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (f !== root && !f.startsWith(root + path.sep)) { s.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  const ok = fs.existsSync(f); if (!ok) f = path.join(root, '404.html');
  const zip = /\.(html|js|css|json|svg|txt|xml)$/.test(f) && /\bgzip\b/.test(q.headers['accept-encoding'] ?? '');
  const body = zip ? zlib.gzipSync(fs.readFileSync(f)) : fs.readFileSync(f);
  const r = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range ?? '');
  if (ok && !zip && r && +r[1] < body.length) {
    const end = Math.min(r[2] ? +r[2] : Infinity, body.length - 1), part = body.subarray(+r[1], end + 1);
    s.writeHead(206, { 'content-type': type[path.extname(f).slice(1)] ?? 'application/octet-stream', 'content-length': part.length, 'content-range': `bytes ${r[1]}-${end}/${body.length}`, 'accept-ranges': 'bytes' });
    s.end(q.method === 'HEAD' ? undefined : part); return;
  }
  s.writeHead(ok ? 200 : 404, { 'content-type': type[path.extname(f).slice(1)] ?? 'application/octet-stream', 'content-length': body.length, 'cache-control': 'no-cache', ...(zip && { 'content-encoding': 'gzip' }) });
  s.end(q.method === 'HEAD' ? undefined : body);
}
