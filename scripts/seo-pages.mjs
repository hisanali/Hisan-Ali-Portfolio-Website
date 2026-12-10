import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isPublicAsset, staticBuildExcludedDirectories } from '../app/insights/security.ts';

export const siteOrigin = 'https://hisanali.com';
export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const decode = (value = '') => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
export const escapeXml = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
export function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(match => [match[1].toLowerCase(), decode(match[2] ?? match[3])]));
}
export function parseSeoPage(html, url) {
  const markup = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, '');
  const active = markup.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const head = active.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(match => attributes(match[0]));
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(match => attributes(match[0]));
  const metaValues = (key, value) => metas.filter(meta => meta[key]?.toLowerCase() === value).map(meta => meta.content?.trim() || '');
  const text = value => decode(value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim());
  const titles = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(match => text(match[1]));
  const headings = [...active.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => text(match[1]));
  const descriptions = metaValues('name', 'description');
  const robots = [...metaValues('name', 'robots'), ...metaValues('name', 'googlebot')].join(',');
  const canonicals = links.filter(link => link.rel?.toLowerCase() === 'canonical').map(link => link.href);
  const alternates = links.filter(link => link.rel?.toLowerCase() === 'alternate' && link.hreflang);
  const social = Object.fromEntries(['title', 'description', 'url', 'image'].map(key => [key, metaValues('property', 'og:' + key)]));
  const images = [...new Set([...social.image, ...metaValues('name', 'twitter:image')])];
  const { lang, dir } = attributes(active.match(/<html\b[^>]*>/i)?.[0] || '');
  const structuredData = [...markup.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
  return { html, head, url, canonicals, robots, metas, titles, descriptions, headings, social, images, lang, dir, alternates, structuredData };
}
export const blocksIndexing = robots => /\b(?:noindex|none)\b/i.test(robots);
export async function readSeoPages() {
  const pages = [];
  async function add(relative) {
    const file = path.join(projectRoot, relative);
    const route = ('/' + relative).replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    pages.push({ file, ...parseSeoPage(await readFile(file, 'utf8'), siteOrigin + route) });
  }
  async function walk(parts) {
    for (const entry of await readdir(path.join(projectRoot, ...parts), { withFileTypes: true })) {
      const next = [...parts, entry.name];
      if ((!parts.length && staticBuildExcludedDirectories.has(entry.name)) || !isPublicAsset(next)) continue;
      if (entry.isDirectory()) await walk(next);
      else if (entry.isFile() && entry.name.endsWith('.html')) await add(next.join('/'));
    }
  }
  await walk([]);
  // The static builder exposes only the Vite build of Empire Street.
  await add('empire-street/index.html');
  return pages.sort((a, b) => a.url.localeCompare(b.url));
}
export function indexablePages(pages) {
  return pages.filter(page => !blocksIndexing(page.robots) && page.canonicals.length === 1 && page.canonicals[0] === page.url);
}

export function pageErrors(page) {
  const errors = [];
  const onlyValue = (arr, label) => { if (arr.length !== 1 || !arr[0]) errors.push('Expected one nonempty ' + label); };
  onlyValue(page.titles, 'title');
  onlyValue(page.descriptions, 'description');
  onlyValue(page.headings, 'main heading outside inactive templates');
  if (page.canonicals.length !== 1 || page.canonicals[0] !== page.url) errors.push('Expected one self-referencing canonical');
  const arabic = new URL(page.url).pathname.startsWith('/ar/');
  if (page.lang?.split('-')[0] !== (arabic ? 'ar' : 'en') || (arabic && page.dir !== 'rtl')) errors.push('Incorrect HTML language or Arabic text direction');
  for (const [key, values] of Object.entries(page.social)) {
    if (!values.some(Boolean)) errors.push('Missing og:' + key);
  }
  if (page.social.url.length && (page.social.url.length !== 1 || page.social.url[0] !== page.url)) errors.push('og:url differs from the canonical');
  for (const image of page.images) {
    if (!image.startsWith(siteOrigin + '/')) errors.push('Expected a public site-hosted social preview image');
  }
  for (const block of page.structuredData) {
    try { JSON.parse(block); } catch { errors.push('Invalid JSON-LD'); }
  }
  return errors;
}

export function collectionErrors(pages) {
  const errors = [];
  const pagesByUrl = new Map(pages.map(page => [page.url, page]));
  for (const [field, name] of [['titles', 'title'], ['descriptions', 'description']]) {
    const seen = new Map();
    for (const page of pages) {
      const value = page[field][0]?.replace(/\s+/g, ' ').toLowerCase();
      if (!value) continue;
      if (seen.has(value)) errors.push(page.url + ': duplicate ' + name + ' with ' + seen.get(value));
      else seen.set(value, page.url);
    }
  }
  for (const page of pages) {
    const arabic = new URL(page.url).pathname.startsWith('/ar/');
    if (arabic && !page.alternates.some(link => link.hreflang === 'en')) errors.push(page.url + ': missing English counterpart');
    if (!page.alternates.length) continue;
    const languages = new Set();
    for (const { hreflang, href } of page.alternates) {
      if (languages.has(hreflang)) errors.push(page.url + ': duplicate ' + hreflang + ' alternate');
      languages.add(hreflang);
      const target = pagesByUrl.get(href);
      if (!target) { errors.push(page.url + ': alternate outside the sitemap ' + href); continue; }
      if (hreflang === 'x-default') continue;
      if (target.lang?.split('-')[0] !== hreflang.split('-')[0]) errors.push(page.url + ': language mismatch for ' + href);
      if (!target.alternates.some(link => link.hreflang === page.lang && link.href === page.url)) errors.push(page.url + ': missing reciprocal alternate on ' + href);
    }
    if (!page.alternates.some(link => link.hreflang === page.lang && link.href === page.url)) errors.push(page.url + ': missing self alternate');
  }
  return errors;
}

// Check the most specific Googlebot group and its longest matching path rule.
// Both the preview and production audits use the canonical URL's path and query.
export function crawlErrors(robots, urls) {
  const groups = [];
  let group;
  for (const line of robots.split(/\r?\n/)) {
    const entry = line.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
    if (!entry) continue;
    const name = entry[1].toLowerCase();
    const value = entry[2];
    if (name === 'user-agent') {
      if (!group || group.rules.length) { group = { agents: [], rules: [] }; groups.push(group); }
      group.agents.push(value.toLowerCase());
    } else if (group && value && (name === 'allow' || name === 'disallow')) {
      const end = value.endsWith('$');
      const pattern = (end ? value.slice(0, -1) : value).split('*').map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
      group.rules.push({ pattern: new RegExp('^' + pattern + (end ? '$' : '')), length: Buffer.byteLength(value.replace(/[\*$]/g, '')), allow: name === 'allow' });
    }
  }
  const google = groups.filter(group => group.agents.includes('googlebot'));
  const applicable = google.length ? google : groups.filter(group => group.agents.includes('*'));
  const rules = applicable.flatMap(group => group.rules).sort((a, b) => b.length - a.length || Number(b.allow) - Number(a.allow));
  const errors = [];
  for (const url of urls) {
    const { pathname, search } = new URL(url);
    if (rules.find(rule => rule.pattern.test(pathname + search))?.allow === false) errors.push(url + ': robots.txt disallows Googlebot');
  }
  return errors;
}
