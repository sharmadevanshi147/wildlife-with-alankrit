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
  // The site is committed on top of main, so clips and photos already on GitHub are not uploaded a second time. Push main first.
  const env = { ...process.env, GIT_INDEX_FILE: path.join(root, '.git', 'pages-index') };
  const git = (...a) => execFileSync('git', ['-c', 'core.autocrlf=false', '-c', 'core.longpaths=true', ...a], { cwd: root, env, encoding: 'utf8', maxBuffer: 1e9 }).trim();
  fs.rmSync(path.join(pages, '.git'), { recursive: true, force: true });
  fs.rmSync(env.GIT_INDEX_FILE, { force: true });
  git(`--work-tree=${pages}`, 'add', '-A', '-f', '.');
  const site = git('commit-tree', git('write-tree'), '-p', 'HEAD', '-m', 'Publish site');
  fs.rmSync(env.GIT_INDEX_FILE, { force: true });
  execFileSync('git', ['-c', 'pack.useSparse=false', 'push', '--force', `https://github.com/${OWNER}/${REPO}.git`, `${site}:refs/heads/gh-pages`], { cwd: root, stdio: 'inherit' });
}
