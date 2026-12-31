import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { applyDeskShell } from '../app/desk-shell.ts';
import { prepareInteriorPage } from '../app/page-renderer.ts';
import { templateImages } from './template-images.mjs';
import { generateSitemap } from './generate-sitemap.mjs';
import { articles, insightMaps } from '../app/insights-catalog.ts';

const scriptsDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptsDirectory, '..');
const versionImages = templateImages(projectRoot);
const ignoredDirectories = new Set(['.git', '.next', '.vercel', 'node_modules', 'empire-street', 'design']);

const sourceHome = await readFile(path.join(projectRoot, 'home-desk.html'), 'utf8');
await writeFile(path.join(projectRoot, 'index.html'), versionImages(applyDeskShell(sourceHome, '/'), '/'), 'utf8');
// Both languages use the same rendered home sections and interactive controls.
const arabicMain = execFileSync('python3', [path.join(scriptsDirectory, 'render-arabic-home.py')], { encoding: 'utf8' });
const regionalHead = await readFile(path.join(projectRoot, 'app/arabic-home-head.html'), 'utf8');
const arabicHome = sourceHome
  .replace('<html lang="en"', '<html lang="ar" dir="rtl"')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>(?=[^<]*<\/head>)/, '<link rel="stylesheet" href="/desk/home-ar.css">')
  .replace(/<title>[\s\S]*?<!--desk:head-->/, regionalHead + '<link rel="icon" href="/favicon.png"><!--desk:head-->')
  .replace(/<main\b[\s\S]*?<\/main>/, () => arabicMain);
await writeFile(path.join(projectRoot, 'ar/index.html'), versionImages(applyDeskShell(arabicHome, '/ar/'), '/ar/'), 'utf8');
// the error page: served for any address with no page, by the Cloudflare Worker and by Vercel
const sourceMissing = await readFile(path.join(projectRoot, '404-desk.html'), 'utf8');
await writeFile(path.join(projectRoot, '404.html'), applyDeskShell(sourceMissing, '/404'), 'utf8');

// Build these Arabic pages from their English sources before applying the shared shell.
for (const route of ['services', 'freelance-digital-marketer-oman', 'blog/local-seo-muscat-businesses']) {
  const directory = path.join(projectRoot, 'ar', route);
  const html = execFileSync('python3', [path.join(scriptsDirectory, 'render-arabic-interiors.py'), '--page', route], { encoding: 'utf8' });
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html, 'utf8');
}

let renderedPages = 1;

async function renderDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || ignoredDirectories.has(entry.name)) continue;
    const childDirectory = path.join(directory, entry.name);
    const indexPath = path.join(childDirectory, 'index.html');

    try {
      const source = await readFile(indexPath, 'utf8');
      const relativeDirectory = path.relative(projectRoot, childDirectory).split(path.sep).join('/');
      const pathname = `/${relativeDirectory}/`;
      await writeFile(indexPath, versionImages(prepareInteriorPage(source, pathname), pathname), 'utf8');
      renderedPages += 1;
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }

    await renderDirectory(childDirectory);
  }
}

await renderDirectory(projectRoot);
execFileSync('python3', [path.join(scriptsDirectory, 'render-arabic-interiors.py')]);
console.log(`Generated shared static shell for ${renderedPages} pages`);

// Every article folder should be listed in app/insights-catalog.ts, or the hub will not show it.
const listed = new Set([...articles.map((article) => article.slug), ...insightMaps.map((map) => map.href.split('/')[2])]);
const unlisted = [];
for (const entry of await readdir(path.join(projectRoot, 'blog'), { withFileTypes: true })) {
  if (!entry.isDirectory() || listed.has(entry.name)) continue;
  try { await readFile(path.join(projectRoot, 'blog', entry.name, 'index.html')); unlisted.push(entry.name); } catch {}
}
if (unlisted.length) console.warn(`Insights hub: add these articles to app/insights-catalog.ts: ${unlisted.join(', ')}`);

// The Ctrl/⌘ K site search reads desk/find.json; see app/find-index.ts.
const { buildFindIndex } = await import('../app/find-index.ts');
const { readFileSync } = await import('node:fs');
const sitemapPaths = await generateSitemap();
const findIndex = buildFindIndex(sitemapPaths, (pathname) => {
  try { return readFileSync(path.join(projectRoot, pathname.endsWith('/') ? pathname + 'index.html' : pathname + '.html'), 'utf8'); } catch { return ''; }
});
await writeFile(path.join(projectRoot, 'desk', 'find.json'), findIndex, 'utf8');
console.log(`Site search: ${JSON.parse(findIndex).length} entries, ${(findIndex.length / 1024).toFixed(0)} KB`);

// The offline app (sw.js) saves the files listed in desk/offline.json; see app/offline-index.ts.
const { buildOfflineIndex } = await import('../app/offline-index.ts');
const { statSync, readdirSync } = await import('node:fs');
const offlineIndex = buildOfflineIndex(
  (file) => { try { return readFileSync(path.join(projectRoot, file), 'utf8'); } catch { return null; } },
  (file) => { try { return statSync(path.join(projectRoot, file)).size; } catch { return 0; } },
  (dir) => { try { return readdirSync(path.join(projectRoot, dir), { withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => entry.name); } catch { return []; } },
);
await writeFile(path.join(projectRoot, 'desk', 'offline.json'), offlineIndex, 'utf8');
const offlineSummary = JSON.parse(offlineIndex);
console.log(`Offline app: ${offlineSummary.tools.length} tools, about ${(offlineSummary.bytes / 1048576).toFixed(1)} MB`);
