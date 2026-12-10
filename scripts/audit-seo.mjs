import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { blocksIndexing, collectionErrors, crawlErrors, decode, indexablePages, pageErrors, projectRoot, readSeoPages, siteOrigin } from './seo-pages.mjs';

const pages = await readSeoPages();
const indexable = indexablePages(pages);
const errors = collectionErrors(indexable);
const { redirects } = JSON.parse(await readFile(path.join(projectRoot, 'vercel.json'), 'utf8'));
const redirectPaths = new Set(redirects.filter(rule => !rule.has && !rule.source.includes(':')).map(rule => rule.source.replace(/\/$/, '')));
const images = new Set();
for (const page of pages) {
  if (redirectPaths.has(new URL(page.url).pathname.replace(/\/$/, '')) || blocksIndexing(page.robots)) {
    if (page.titles.length !== 1 || !page.titles[0]) errors.push(page.url + ': expected one nonempty title');
    if (page.descriptions.length !== 1 || !page.descriptions[0]) errors.push(page.url + ': expected one nonempty description');
    continue;
  }
  for (const issue of pageErrors(page)) errors.push(page.url + ': ' + issue);
  for (const image of page.images.filter(url => url.startsWith(siteOrigin + '/'))) images.add(image);
}
for (const image of images) {
  const file = path.join(projectRoot, decodeURIComponent(new URL(image).pathname));
  if (!(await stat(file).catch(() => null))?.isFile()) errors.push('Missing social preview image: ' + image);
}
const sitemap = await readFile(path.join(projectRoot, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
const expected = new Set(indexable.map(page => page.url));
const listed = new Set(urls);
if (listed.size !== urls.length) errors.push('Duplicate URL in sitemap');
for (const url of expected) if (!listed.has(url)) errors.push('Missing from sitemap: ' + url);
for (const url of listed) {
  if (!expected.has(url)) errors.push('Unexpected sitemap entry: ' + url);
  if (redirectPaths.has(new URL(url).pathname.replace(/\/$/, ''))) errors.push('Redirect in sitemap: ' + url);
}
const robots = await readFile(path.join(projectRoot, 'robots.txt'), 'utf8');
errors.push(...crawlErrors(robots, listed));
if (!robots.includes('Sitemap: ' + siteOrigin + '/sitemap.xml')) errors.push('robots.txt must reference the canonical sitemap');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('SEO checks passed for ' + indexable.length + ' indexable pages, ' + images.size + ' social preview images and all public HTML exclusions.');
