import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { blocksIndexing, collectionErrors, crawlErrors, decode, pageErrors, parseSeoPage, siteOrigin } from './seo-pages.mjs';

// Fetch sitemap pages, their public preview images, and the configured public redirects.
const origin = new URL(process.argv[2] || siteOrigin).origin;
const output = process.argv[3];
const request = (pathname, method = 'GET') => fetch(new URL(pathname, origin), { method, redirect: 'manual', signal: AbortSignal.timeout(20000) });
async function eachBounded(items, check) {
  const results = new Array(items.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(items.length, 4) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await check(items[index]);
    }
  }));
  return results;
}
const sitemapResponse = await request('/sitemap.xml');
assert.equal(sitemapResponse.status, 200, 'Sitemap must return 200');
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
assert(urls.length > 0, 'Sitemap must contain URLs');
assert.equal(new Set(urls).size, urls.length, 'Sitemap must not contain duplicates');
const robotsResponse = await request('/robots.txt');
assert.equal(robotsResponse.status, 200, 'robots.txt must return 200');
const robots = await robotsResponse.text();
assert(robots.includes('Sitemap: ' + siteOrigin + '/sitemap.xml'), 'robots.txt must advertise sitemap');
const pageRecords = [];
const imageUrls = new Set();
const pages = await eachBounded(urls, async url => {
  try {
    const canonical = new URL(url);
    assert.equal(canonical.origin, siteOrigin, 'Unexpected sitemap origin');
    const response = await request(canonical.pathname + canonical.search);
    const page = parseSeoPage(await response.text(), url);
    const errors = pageErrors(page);
    if (response.status !== 200) errors.push('HTTP ' + response.status);
    if (!response.headers.get('content-type')?.includes('text/html')) errors.push('Not HTML');
    if (blocksIndexing([response.headers.get('x-robots-tag'), page.robots].join(','))) errors.push('Indexing blocked');
    const { lang, titles, descriptions, headings, alternates } = page;
    pageRecords.push({ url, lang, titles, descriptions, alternates });
    for (const image of page.images.filter(value => value.startsWith(siteOrigin + '/'))) imageUrls.add(image);
    return { url, status: response.status, title: titles[0], description: descriptions[0], heading: headings[0], lang, canonical: page.canonicals[0], images: page.images, errors };
  } catch (error) { return { url, errors: [String(error)] }; }
});
const siteErrors = [...collectionErrors(pageRecords), ...crawlErrors(robots, urls)];
const images = await eachBounded([...imageUrls].sort(), async url => {
  try {
    const { pathname, search } = new URL(url);
    const response = await request(pathname + search, 'HEAD');
    const type = response.headers.get('content-type') || '';
    return { url, status: response.status, type, pass: response.status === 200 && type.startsWith('image/') };
  } catch (error) { return { url, pass: false, error: String(error) }; }
});
const { redirects: configured } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const redirects = await eachBounded(configured.filter(rule => !rule.has && !rule.source.includes(':')), async rule => {
  try {
    const response = await request(rule.source, 'HEAD');
    const location = response.headers.get('location');
    const expected = new URL(rule.destination, origin).href;
    let destination = location ? new URL(location, origin).href : null;
    // Edge routing may normalize a trailing slash before applying a permanent redirect.
    if ([301, 308].includes(response.status) && destination !== expected && destination?.startsWith(origin + '/')) {
      const next = await request(destination, 'HEAD');
      if ([301, 308].includes(next.status) && next.headers.get('location')) destination = new URL(next.headers.get('location'), origin).href;
    }
    return { source: rule.source, status: response.status, destination, pass: [301, 308].includes(response.status) && destination === expected };
  } catch (error) { return { source: rule.source, pass: false, error: String(error) }; }
});
const missing = await request('/missing-page-for-portfolio-seo-check/', 'HEAD');
if (missing.status !== 404) siteErrors.push('Unknown page returned HTTP ' + missing.status + ' instead of 404');
const report = { checkedAt: new Date().toISOString(), origin, pages: pages.sort((a, b) => a.url.localeCompare(b.url)), images, redirects, siteErrors, missingPageStatus: missing.status };
if (output) await writeFile(output, JSON.stringify(report, null, 2));
const failures = [...pages.filter(page => page.errors.length), ...images.filter(image => !image.pass), ...redirects.filter(rule => !rule.pass), ...siteErrors];
console.log('Checked ' + pages.length + ' sitemap pages, ' + images.length + ' social preview images, ' + redirects.length + ' redirects and the 404 response. ' + failures.length + ' failures.');
if (failures.length) { console.error(JSON.stringify(failures, null, 2)); process.exitCode = 1; }
