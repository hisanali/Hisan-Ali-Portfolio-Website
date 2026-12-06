/* The list of files the offline app saves, written to desk/offline.json each time the site is
   generated (see scripts/generate-static-site.mjs and sw.js).

   For every tool in app/tools-catalog.ts it lists the page, the files its HTML loads, the fonts
   and images its stylesheets point to, and the fixed-version libraries its scripts load from
   cdnjs or jsdelivr. The PDF Editor and Packaging Studio load their code in chunks, so their
   whole bundle is listed, with the PDF worker and fonts but without OCR (15 MB of recognition
   data; reading text from a scan still needs a connection). Two are left out: the speed test
   needs Google's PageSpeed service, and Cube Studio needs the network for its phone link (and
   production serves it uncached on purpose).

   Tools that also have an Arabic page (/ar/tools/) save it with the English one.

   sw.js also reads each page it saves and adds any file the page loads that is not listed here,
   such as scripts added to the HTML at deploy time. */

import { createHash } from 'node:crypto';
import { tools } from './tools-catalog.ts';

type Read = (file: string) => string | null;
type Size = (file: string) => number;
type List = (dir: string) => string[];

const skip = new Set(['/tools/rubiks-cube/', '/speed-test/']);
/* pages that should open without a connection besides the tools */
const pages = ['/', '/tools/', '/offline/'];
/* the menu bar, fonts and search that every page uses */
const shellFiles = ['/desk/fonts/funnel-display.woff2', '/desk/fonts/geist.woff2', '/desk/fonts/geist-mono.woff2', '/desk/find.json', '/manifest.webmanifest', '/desk/icons/icon-192.png', '/desk/icons/icon-512.png'];
/* published sizes of the libraries, for the estimate shown before saving */
const cdnSizes: Record<string, number> = {
  'pdf-lib.min.js': 525_000, 'pdf.min.js': 320_000, 'pdf.worker.min.js': 1_070_000, 'jszip.min.js': 97_000,
  'pdfobject.min.js': 8_000, 'qr-code-styling.js': 55_000,
};
const studioDirs = ['/tools/studio-runtime/bundle/', '/tools/studio-runtime/datasheets/standard-fonts/', '/tools/studio-runtime/datasheets/cmaps/'];
const studioFiles = ['/tools/studio-runtime/datasheets/pdf.worker.4.8.69.min.js'];
const studios = new Set(['/tools/pdf-editor/', '/tools/packaging-studio/']);
/* Packaging Studio's default scene and paper; other materials (11 MB in all) are saved the first
   time someone picks them while online */
const packagingDefaults = ['scenes/studio-small-09.bin', 'scenes/materials/Paper006/Paper006_1K-JPG_Color.jpg', 'scenes/materials/Paper006/Paper006_1K-JPG_NormalGL.jpg', 'scenes/materials/Paper006/Paper006_1K-JPG_Roughness.jpg'].map((name) => `/tools/studio-runtime/packaging/${name}`);

const local = (url: string) => url.startsWith('/') && !url.startsWith('//');
const bare = (url: string) => url.split('#')[0];
const file = (url: string) => decodeURIComponent(url.split(/[?#]/)[0]).replace(/^\//, '');

/* resolves a relative reference against the file it appears in */
function resolve(ref: string, from: string) {
  if (/^(?:https?:|data:|blob:|#|mailto:|tel:|javascript:)/i.test(ref)) return /^https:/.test(ref) ? ref : null;
  if (local(ref)) return ref;
  const base = from.replace(/[^/]*$/, '');
  const parts = (base + ref).split('/');
  const out: string[] = [];
  for (const part of parts) {
    if (part === '..') out.pop();
    else if (part !== '.') out.push(part);
  }
  return out.join('/');
}

/* files a page's HTML loads: scripts, stylesheets, preloads, icons and images */
function htmlRefs(html: string, at: string) {
  const refs = new Set<string>();
  const head = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const match of head.matchAll(/<(script|link|img|source|video|audio)\b[^>]*>/gi)) {
    const tag = match[0];
    if (/^<link/i.test(tag) && !/\brel=["'](?:stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)["']/i.test(tag)) continue;
    for (const attr of tag.matchAll(/\s(?:src|href)=["']([^"']+)["']/gi)) {
      const url = resolve(attr[1], at);
      if (url) refs.add(bare(url));
    }
    const srcset = tag.match(/\ssrcset=["']([^"']+)["']/i);
    if (srcset) for (const part of srcset[1].split(',')) { const url = resolve(part.trim().split(/\s+/)[0], at); if (url) refs.add(bare(url)); }
  }
  return refs;
}

/* fonts and images a stylesheet points to */
function cssRefs(css: string, at: string) {
  const refs = new Set<string>();
  for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
    const url = resolve(match[1], at);
    if (url && local(url)) refs.add(bare(url));
  }
  return refs;
}

/* fixed-version libraries a script loads from a public CDN, and files it names by path */
function jsRefs(js: string, at: string) {
  const refs = new Set<string>();
  for (const match of js.matchAll(/https:\/\/(?:cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)\/[^'"`\s)]+/g)) {
    if (!/\$\{/.test(match[0]) && /\.(?:m?js|css|wasm|json)$/.test(match[0])) refs.add(match[0]);
  }
  for (const match of js.matchAll(/(?:import\s*(?:[\w*{}\s,]+from\s*)?|import\()\s*["'](\.{1,2}\/[^"']+\.m?js)["']/g)) {
    const url = resolve(match[1], at);
    if (url) refs.add(url);
  }
  return refs;
}

export function buildOfflineIndex(read: Read, size: Size, list: List) {
  const seen = new Map<string, Set<string>>();
  const collect = (start: Iterable<string>) => {
    const found = new Set<string>();
    const queue = [...start];
    while (queue.length) {
      const url = queue.shift()!;
      if (found.has(url)) continue;
      found.add(url);
      if (!local(url)) continue;
      const path = file(url);
      if (seen.has(path)) { for (const next of seen.get(path)!) queue.push(next); continue; }
      const text = /\.(?:css|m?js)$/.test(path) ? read(path) : null;
      const next = text == null ? new Set<string>() : path.endsWith('.css') ? cssRefs(text, url) : jsRefs(text, url);
      seen.set(path, next);
      queue.push(...next);
    }
    return found;
  };

  const entries = tools.filter((tool) => !skip.has(tool.href)).map((tool) => {
    const html = read(`${tool.href.slice(1)}index.html`) || '';
    const start = new Set([tool.href, ...htmlRefs(html, tool.href)]);
    // a tool with an Arabic page (/ar/tools/…) saves both languages
    const arabic = read(`ar${tool.href}index.html`);
    if (arabic) for (const url of [`/ar${tool.href}`, ...htmlRefs(arabic, `/ar${tool.href}`)]) start.add(url);
    if (studios.has(tool.href)) {
      for (const dir of studioDirs) for (const name of list(dir.slice(1))) start.add(dir + name);
      studioFiles.forEach((url) => start.add(url));
      if (tool.href === '/tools/packaging-studio/') packagingDefaults.forEach((url) => start.add(url));
    }
    const files = [...collect(start)].filter((url) => !/googletagmanager|google-analytics|_vercel|\/api\//.test(url));
    return { url: tool.href, name: tool.name, files };
  });

  const shell = [...collect([...pages, ...shellFiles, ...pages.flatMap((page) => [...htmlRefs(read(`${page.slice(1)}index.html`) || '', page)])])]
    .filter((url) => !/googletagmanager|_vercel|\/api\//.test(url) && (local(url) || /cdnjs|jsdelivr/.test(url)));

  // the estimate shown before saving: local files from disk, libraries at their published size
  const all = new Set([...shell, ...entries.flatMap((entry) => entry.files)]);
  let bytes = 0;
  for (const url of all) {
    if (local(url)) bytes += url.endsWith('/') ? size(`${file(url)}index.html`) : size(file(url));
    else bytes += cdnSizes[url.split('/').pop() || ''] || 0;
  }
  const version = createHash('sha1').update(JSON.stringify([shell, entries]) + bytes).digest('hex').slice(0, 12);
  return JSON.stringify({ version, bytes, shell, tools: entries });
}
