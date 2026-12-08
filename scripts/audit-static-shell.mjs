import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptsDirectory, '..');
const ignoredDirectories = new Set(['.git', '.next', '.vercel', 'node_modules', 'empire-street']);
const pages = [];

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
    const itemPath = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(itemPath);
    else if (entry.name === 'index.html') pages.push(itemPath);
  }
}

const count = (source, pattern) => (source.match(pattern) || []).length;
const failures = [];
const missingAssets = new Set();

await collect(projectRoot);

for (const pagePath of pages) {
  const relative = path.relative(projectRoot, pagePath);
  const source = await readFile(pagePath, 'utf8');
  const isHome = relative === 'index.html';
  const isBlogArticle = relative.startsWith(`blog${path.sep}`) && relative !== path.join('blog', 'index.html');
  // Redesigned pages use the Open Desk shell (app/desk-shell.ts); the rest keep the earlier one.
  const isDesk = /<html\b[^>]*\bdata-shell="desk"/.test(source);
  const checks = isDesk ? [
    ['desk header', count(source, /class="d-bar"/g) === 1],
    ['desk footer', count(source, /class="d-foot"/g) === 1],
    ['desk dock', count(source, /data-d-dock/g) === 1],
    ['desk mobile menu', count(source, /data-d-sheet(?=[ >])/g) === 1 && count(source, /data-d-burger/g) === 1],
    ['desk initializer', count(source, /id="desk-init"/g) === 1],
    ['desk stylesheet', count(source, /href="\/desk\/desk\.css/g) === 1],
    ['desk script', count(source, /src="\/desk\/desk\.js/g) === 1],
    ['no earlier shell', !/site-shell\.(?:css|js)|site-header\.(?:css|js)|interior-redesign\.css/.test(source)],
    ['main landmark', count(source, /<main\b[^>]*id="main"/g) === 1],
    ['Work navigation', source.includes('href="/work/"')],
    ['Tools navigation', source.includes('href="/tools/"')],
    ['Play navigation', source.includes('href="/games/"')],
    ['Growth diagnostic path', source.includes('href="/growth-diagnostic/"')],
    ['Contact navigation', source.includes('href="/contact/"')]
  ] : [
    ['shared header', count(source, /class="ua-header hd"/g) === 1],
    ['shared footer', count(source, /class="ua-footer"/g) === 1],
    ['theme initializer', count(source, /id="theme-init"/g) === 1],
    ['light default', source.includes("const dark=savedTheme==='dark'")],
    ['reading initializer', source.includes("localStorage.getItem('preferred-reading-mode')")],
    ['reading control scope', count(source, /data-ua-reading-toggle/g) === (isBlogArticle ? 1 : 0)],
    ['single reading switch', count(source, /class="ua-reading-toggle"/g) === (isBlogArticle ? 1 : 0) && !source.includes('data-palette-value=')],
    ['site-shell stylesheet', count(source, /href="\/site-shell\.css/g) === 1],
    ['site-shell script', count(source, /src="\/site-shell\.js/g) === 1],
    ['mobile menu control', count(source, /data-ua-menu-button/g) === 1],
    ['Work navigation', source.includes('href="/work/"')],
    ['Lab navigation', source.includes('href="/lab/"')],
    ['Mega menu panels', ['services', 'insights', 'lab'].every((name) => source.includes(`data-hd-panel="${name}"`)) && source.includes('class="hd-mobile"')],
    ['site-header stylesheet', count(source, /href="\/site-header\.css/g) === 1],
    ['site-header script', count(source, /src="\/site-header\.js/g) === 1],
    ['Growth diagnostic path', source.includes('href="/growth-diagnostic/"')],
    ['Contact navigation', source.includes('href="/contact/"')],
    ['no emoji theme glyphs', !/<button[^>]*theme-toggle[^>]*>[^<]*[☀☾]/u.test(source)]
  ];

  if (!isHome && !isDesk) {
    checks.push(
      ['interior stylesheet', count(source, /href="\/interior-redesign\.css/g) === 1],
      ['quality repair stylesheet', count(source, /href="\/quality-repairs\.css/g) === 1],
      ['interior script', count(source, /src="\/interior-redesign\.js/g) === 1]
    );
  }

  for (const [label, passed] of checks) {
    if (!passed) failures.push(`${relative}: ${label}`);
  }

  for (const match of source.matchAll(/(?:src|href)="(\/[^"?#]+\.[a-z0-9]{2,5})(?:[?#][^"]*)?"/gi)) {
    if (match[1].startsWith('/_vercel/')) continue;
    if (relative === 'tools/favicon-generator/index.html' && /^\/(?:favicon-(?:16|32)|apple-touch-icon)\.png$/.test(match[1])) continue;
    const assetPath = path.join(projectRoot, decodeURIComponent(match[1]).replace(/^\/+/, ''));
    try {
      const asset = await stat(assetPath);
      if (!asset.isFile()) missingAssets.add(`${relative}: ${match[1]}`);
    } catch {
      missingAssets.add(`${relative}: ${match[1]}`);
    }
  }
}

if (failures.length || missingAssets.size) {
  console.error(JSON.stringify({ pages: pages.length, failures, missingAssets: [...missingAssets] }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({ pages: pages.length, shellChecks: 'passed', assetChecks: 'passed' }));
