import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyDeskShell } from '../app/desk-shell.ts';
import { prepareInteriorPage } from '../app/page-renderer.ts';
import { articles, insightMaps } from '../app/insights-catalog.ts';

const scriptsDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptsDirectory, '..');
const ignoredDirectories = new Set(['.git', '.next', '.vercel', 'node_modules']);

const sourceHome = await readFile(path.join(projectRoot, 'home-desk.html'), 'utf8');
await writeFile(path.join(projectRoot, 'index.html'), applyDeskShell(sourceHome, '/'), 'utf8');
// the error page: served for any address with no page, by the Cloudflare Worker and by Vercel
const sourceMissing = await readFile(path.join(projectRoot, '404-desk.html'), 'utf8');
await writeFile(path.join(projectRoot, '404.html'), applyDeskShell(sourceMissing, '/404'), 'utf8');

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
      await writeFile(indexPath, prepareInteriorPage(source, pathname), 'utf8');
      renderedPages += 1;
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }

    await renderDirectory(childDirectory);
  }
}

await renderDirectory(projectRoot);
console.log(`Generated shared static shell for ${renderedPages} pages`);

// Every article folder should be listed in app/insights-catalog.ts, or the hub will not show it.
const listed = new Set([...articles.map((article) => article.slug), ...insightMaps.map((map) => map.href.split('/')[2])]);
const unlisted = [];
for (const entry of await readdir(path.join(projectRoot, 'blog'), { withFileTypes: true })) {
  if (!entry.isDirectory() || listed.has(entry.name)) continue;
  try { await readFile(path.join(projectRoot, 'blog', entry.name, 'index.html')); unlisted.push(entry.name); } catch {}
}
if (unlisted.length) console.warn(`Insights hub: add these articles to app/insights-catalog.ts: ${unlisted.join(', ')}`);
