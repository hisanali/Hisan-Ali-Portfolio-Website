import { readdir, readFile, writeFile, copyFile, mkdir, rm, access } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { isPublicAsset } from '../app/insights/security.ts';

import { withSiteActivity } from '../app/site-activity-shell.ts';

const root = process.cwd();
await build({entryPoints: ['scripts/portfolio-admin-entry.ts'], outfile: 'api/portfolio-admin.mjs', bundle: true, platform: 'node', format: 'esm', target: 'node24'});
await build({entryPoints: ['scripts/site-activity-entry.ts'], outfile: 'api/site-activity.mjs', bundle: true, platform: 'node', format: 'esm', target: 'node24'});
await build({entryPoints: ['scripts/contact-enquiry-entry.ts'], outfile: 'api/contact-enquiry.mjs', bundle: true, platform: 'node', format: 'esm', target: 'node24'});
const output = path.join(root, '.vercel', 'site-static');
const internal = new Set(['app', 'components', 'api', 'server', 'scripts', 'node_modules', 'docs', 'tests', 'cloudflare', 'empire-street']);
await rm(output, { recursive: true, force: true });
let count = 0;
async function copy(directory, relative = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || (!relative && directory === root && internal.has(entry.name))) continue;
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) { await copy(path.join(directory, entry.name), name); continue; }
    if (!entry.isFile() || !isPublicAsset(name.split(path.sep)) || /(?:^|\.)config\.[cm]?js$/.test(entry.name)) continue;
    await mkdir(path.dirname(path.join(output, name)), { recursive: true });
    if (entry.name.endsWith('.html')) await writeFile(path.join(output, name), withSiteActivity(await readFile(path.join(directory, entry.name), 'utf8')));
    else await copyFile(path.join(directory, entry.name), path.join(output, name));
    count++;
  }
}
await copy(root);
// Empire Street is built from empire-street/ (see build-cloudflare-production.sh) and served as an
// installable app at /empire-street/. The single-file copies made for other hosts are left out.
async function copyBuilt(directory, relative) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) { await copyBuilt(path.join(directory, entry.name), name); continue; }
    if (!entry.isFile() || /^empire-street(?:\.fragment)?\.html$/.test(entry.name) || !isPublicAsset(name.split(path.sep))) continue;
    await mkdir(path.dirname(path.join(output, name)), { recursive: true });
    if (entry.name.endsWith('.html')) await writeFile(path.join(output, name), withSiteActivity(await readFile(path.join(directory, entry.name), 'utf8')));
    else await copyFile(path.join(directory, entry.name), path.join(output, name));
    count++;
  }
}
await copyBuilt(path.join(root, 'empire-street', 'dist'), 'empire-street');
// Existing /public/... URLs stay available; admin assets also use the standard root URLs.
await copy(path.join(root, 'public', 'insights'), 'insights');
for (const required of ['index.html', 'gcc/index.html', 'ar/index.html', 'sitemap.xml', 'insights/dashboard.js', 'insights/admin-format.js', 'insights/dashboard.css', 'insights/inbox.js', 'insights/inbox.css', 'insights/workspace.js', 'insights/content.js', 'insights/content.css', 'insights/overview.js', 'insights/overview.css', 'insights/report-detail.css', 'insights/manage.js', 'insights/manage.css', 'insights/signin.css', 'insights/arrows.css', 'insights/admin.webmanifest', 'insights/admin-180.png', 'insights/admin-192.png', 'insights/admin-512.png', 'insights/mobile.css', 'insights/account.js', 'insights/account.css', 'empire-street/index.html', 'empire-street/sw.js', 'empire-street/manifest.webmanifest']) await access(path.join(output, required));
console.log(`Prepared ${count} public files; server code and credentials are excluded.`);
