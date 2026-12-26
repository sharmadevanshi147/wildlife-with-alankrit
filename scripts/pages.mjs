/**
 * Puts the site on GitHub Pages.
 *   node scripts/pages.mjs build   makes the Pages version in /.pages
 *   node scripts/pages.mjs push    uploads /.pages to the gh-pages branch
 *   npm run deploy                 does both
 * It is built on this computer because the original photos are not kept on GitHub.
 */
import { execFileSync, execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const OWNER = 'sharmadevanshi147', REPO = 'wildlife-with-alankrit';
const root = path.resolve(import.meta.dirname, '..'), pages = path.join(root, '.pages');
const what = process.argv[2];
if (what !== 'push') {
  const env = { ...process.env, NEXT_PUBLIC_BASE_PATH: `/${REPO}`, NEXT_PUBLIC_SITE_URL: `https://${OWNER}.github.io/${REPO}` };
  execSync('npm run build', { cwd: root, env, stdio: 'inherit' });
  fs.rmSync(pages, { recursive: true, force: true });
  fs.cpSync(path.join(root, 'out'), pages, { recursive: true });
  fs.writeFileSync(path.join(pages, '.nojekyll'), ''); // GitHub would otherwise skip the _next folder
}
if (what !== 'build') {
  const read = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();
  const git = (...a) => execFileSync('git', a, { cwd: pages, stdio: 'inherit' });
  fs.rmSync(path.join(pages, '.git'), { recursive: true, force: true });
  git('init', '-q', '-b', 'gh-pages');
  git('config', 'user.name', read('config', 'user.name')); git('config', 'user.email', read('config', 'user.email'));
  git('config', 'core.autocrlf', 'false'); git('config', 'core.longpaths', 'true'); git('config', 'gc.auto', '0'); git('config', 'maintenance.auto', 'false'); git('config', 'http.postBuffer', '209715200');
  git('add', '-A'); git('commit', '-q', '-m', 'Publish site');
  git('push', '--force', `https://github.com/${OWNER}/${REPO}.git`, 'gh-pages');
}
