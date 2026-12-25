/* Builds one Insights article from a draft folder. See docs/daily-blog.md.

   node scripts/blog/publish-post.mjs build <draft>   page, cover, catalog line, Arabic file, hub
   node scripts/blog/publish-post.mjs check <slug>    opens the page in English and Arabic

   A draft folder holds post.json, body.html and ar.json ({ "English text": "Arabic text" }). */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const at = (...parts) => path.join(root, ...parts);
const exists = (file) => access(file).then(() => true, () => false);
const { chromium } = createRequire(import.meta.url)('playwright');
const fail = (message) => { console.error(message); process.exit(1); };
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* the cover: 1280 by 720, one flat colour, a serif headline and three short labels */
async function drawCover(post, file) {
  const font = async (name) => (await readFile(path.join(here, 'fonts', name))).toString('base64');
  const { background, accent, kicker, lines, chips } = post.cover;
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:CoverSerif;src:url(data:font/woff2;base64,${await font('dm-serif-display-latin-400-normal.woff2')})}
@font-face{font-family:CoverSans;src:url(data:font/woff2;base64,${await font('inter-latin-300-normal.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1280px;height:720px;overflow:hidden;position:relative;background:${background};border-top:12px solid ${accent};font-family:CoverSans;color:#fffdf5}
svg{position:absolute;left:0;top:-12px}div,h1,p{position:absolute;left:84px;white-space:nowrap}
.k{top:73px;font-size:29px;color:${accent}}h1{top:168px;font:400 104px/120px CoverSerif}
.c{top:511px;display:flex;gap:21px}.c span{min-width:159px;height:56px;padding:0 24px;border-radius:12px;background:${accent};color:${background};font-size:21px;line-height:56px;text-align:center}
.b{top:626px;font-size:22px}</style>
<svg width="1280" height="720" fill="none" stroke="${accent}">${[240, 300, 360, 420].map((r) => `<circle cx="1100" cy="540" r="${r}"/>`).join('')}</svg>
<div class="k">${kicker.map((part) => escape(part.toUpperCase())).join(' &nbsp;/&nbsp; ')}</div>
<h1>${lines.map(escape).join('<br>')}</h1>
<div class="c">${chips.map((chip) => `<span>${escape(chip.toUpperCase())}</span>`).join('')}</div>
<p class="b">HISAN ALI &nbsp;/&nbsp; MARKETING IN OMAN</p>`;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    if (await page.evaluate(() => [...document.fonts].some((face) => face.status !== 'loaded'))) fail('The cover fonts did not load.');
    const width = await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().right);
    if (width > 1230) fail(`The cover headline is too wide (${Math.round(width)} px). Shorten its lines.`);
    const png = (await page.screenshot()).toString('base64');
    const webp = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = 'data:image/png;base64,' + data;
      await image.decode();
      const canvas = Object.assign(document.createElement('canvas'), { width: 1280, height: 720 });
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', 0.86).split(',')[1];
    }, png);
    await writeFile(file, Buffer.from(webp, 'base64'));
  } finally { await browser.close(); }
}

/* plain h2/h3 and table tags in a draft become the site's own markup */
function dressBody(body) {
  return body.trim()
    .replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_, tag, text) => {
      const id = text.replace(/<[^>]+>/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      return `<${tag} id="${id}">${text}</${tag}>`;
    })
    .replace(/<table>([\s\S]*?)<\/table>/g, '<div class="ed-table" role="region" aria-label="Example data table" tabindex="0"><table>$1</table></div>');
}

async function build(draft) {
  const post = JSON.parse(await readFile(path.join(draft, 'post.json'), 'utf8'));
  const arabic = JSON.parse(await readFile(path.join(draft, 'ar.json'), 'utf8'));
  const catalogFile = at('app/insights-catalog.ts');
  let catalog = await readFile(catalogFile, 'utf8');
  const { slug, date } = post;
  const listed = catalog.includes(`"slug": "${slug}"`);
  if (listed && !process.argv.includes('--rebuild')) fail(`${slug} is already published. Use --rebuild to change it.`);
  if (post.sources.length < 2) fail('Name at least two sources.');

  const body = dressBody(await readFile(path.join(draft, 'body.html'), 'utf8'))
    + `\n<p class="ed-sources"><strong>Sources:</strong> ${post.sources.map(([name, url]) => `<a href="${escape(url)}">${escape(name)}</a>`).join(' · ')}</p>`;
  const links = [...body.matchAll(/href="\/blog\/([^/"]+)\//g)].map((match) => match[1]).concat(post.related.map(([, related]) => related));
  for (const link of links) if (!(await exists(at('blog', link, 'index.html')))) fail(`There is no article at /blog/${link}/`);

  const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const read = Math.max(3, Math.ceil(words / 200));
  const url = `https://hisanali.com/blog/${slug}/`;
  const image = `/blog-cards/${slug}.webp`;
  const crumb = (position, name, item) => ({ '@type': 'ListItem', position, name, item });
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', '@id': `${url}#article`, headline: post.title, description: post.description, datePublished: date, dateModified: date,
      image: `https://hisanali.com${image}`, author: { '@type': 'Person', name: 'Hisan Ali', url: 'https://hisanali.com/about/' }, publisher: { '@type': 'Person', name: 'Hisan Ali' },
      mainEntityOfPage: url, articleSection: post.category, wordCount: words, timeRequired: `PT${read}M`, inLanguage: 'en' },
    { '@type': 'BreadcrumbList', itemListElement: [crumb(1, 'Home', 'https://hisanali.com/'), crumb(2, 'Insights', 'https://hisanali.com/blog/'), crumb(3, post.title, url)] },
  ] }).replace(/</g, '\\u003c');
  const humanDate = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const alt = `Editorial cover: ${post.cover.lines.join(' ')}.`;
  const text = { slug, date, humanDate, read, alt, metaTitle: post.metaTitle, title: post.title, description: post.description, category: post.category, deck: post.deck, caption: post.caption, ctaTitle: post.cta.title, ctaText: post.cta.text, ctaService: post.cta.service };
  const raw = { jsonLd, body, related: post.related.map(([name, related]) => `<a href="/blog/${related}/" class="related-post-item"><h4>${escape(name)}</h4></a>`).join('\n') };
  const template = await readFile(path.join(here, 'post-template.html'), 'utf8');
  const page = template.replace(/\{\{(\w+)\}\}/g, (_, key) => raw[key] ?? escape(String(text[key] ?? fail(`post.json has no value for ${key}`))));

  await drawCover(post, at('blog-cards', `${slug}.webp`));
  await mkdir(at('blog', slug), { recursive: true });
  await writeFile(at('blog', slug, 'index.html'), page);

  const entry = { slug, date, read, topics: post.topics, ...(post.local && { local: true }), cat: post.category, title: post.title, text: post.deck, img: image, alt, cta: 'Read guide' };
  const line = `  {${Object.entries(entry).map(([key, value]) => `"${key}": ${Array.isArray(value) ? `[${value.map((item) => JSON.stringify(item)).join(', ')}]` : JSON.stringify(value)}`).join(', ')}},`;
  const lines = catalog.split('\n').filter((old) => !old.includes(`"slug": "${slug}"`));
  lines.splice(lines.findIndex((old) => old.startsWith('export const articles')) + 1, 0, line);
  await writeFile(catalogFile, lines.join('\n'));

  await writeFile(at('desk/locale/ar/pages', `blog--${slug}.json`), JSON.stringify(arabic, null, 1) + '\n');
  const routesFile = at('desk/locale/ar/routes.json');
  const routes = JSON.parse(await readFile(routesFile, 'utf8'));
  routes[`/blog/${slug}/`] = '';
  await writeFile(routesFile, JSON.stringify(routes));
  execFileSync('node', [at('scripts/generate-static-site.mjs')], { cwd: root, stdio: ['ignore', 'inherit', 'ignore'] });
  console.log(`Built /blog/${slug}/ (${words} words, ${read} min read)`);
}

async function check(slug) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const server = createServer(async (request, response) => {
    let file = decodeURIComponent(new URL(request.url, 'http://local').pathname);
    if (file.endsWith('/')) file += 'index.html';
    try {
      const data = await readFile(at('.' + path.posix.normalize(file)));
      response.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(data);
    } catch { response.writeHead(404).end(); }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const problems = [];
  try {
    for (const lang of ['en', 'ar']) for (const [size, width] of [['desktop', 1280], ['phone', 390]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.route('**/*', (route) => (route.request().url().startsWith(base) ? route.continue() : route.abort()));
      await page.goto(`${base}/blog/${slug}/${lang === 'ar' ? '?lang=ar' : ''}`, { waitUntil: 'load' });
      if (lang === 'ar') await page.waitForFunction(() => document.documentElement.lang === 'ar', null, { timeout: 10000 }).catch(() => problems.push('The Arabic version did not load'));
      await page.waitForTimeout(1000);
      const result = await page.evaluate(async () => {
        const cover = document.querySelector('.blog-featured-image img');
        await cover?.decode().catch(() => {});
        const article = document.querySelector('#blog-content');
        const missing = [];
        const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const text = walker.currentNode.data.trim().replace(/\s+/g, ' ');
          if (/[a-z]{2}/i.test(text) && !/[ء-ي]/.test(text) && !walker.currentNode.parentElement.closest('script,style,noscript,svg,code,pre,[translate="no"],[class*="listen"],[class*="share"]')) missing.push(text);
        }
        return { h1: document.querySelector('h1')?.textContent, title: document.title, description: document.querySelector('meta[name=description]').content, cover: cover?.naturalWidth, wide: document.documentElement.scrollWidth - innerWidth, paragraphs: article?.querySelectorAll('p').length, missing };
      });
      if (!result.cover) problems.push(`${lang} ${size}: the cover did not load`);
      if (result.wide > 1) problems.push(`${lang} ${size}: the page scrolls sideways by ${result.wide}px`);
      console.log(`${lang} ${size}: ${result.h1}`);
      if (lang === 'ar' && size === 'desktop') {
        for (const key of ['title', 'description']) if (!/[ء-ي]/.test(result[key])) result.missing.push(result[key]);
        console.log('Still in English on the Arabic page (names are fine):', JSON.stringify([...new Set(result.missing)], null, 1));
      }
      await page.screenshot({ path: path.join('/tmp', `${slug}-${lang}-${size}.png`), fullPage: size === 'desktop' });
      await page.close();
    }
  } finally { await browser.close(); server.close(); }
  if (problems.length) fail(problems.join('\n'));
  console.log(`Screenshots: /tmp/${slug}-{en,ar}-{desktop,phone}.png`);
}

const [command, target] = process.argv.slice(2);
if (command === 'build' && target) await build(path.resolve(target));
else if (command === 'check' && target) await check(target);
else fail('Usage: publish-post.mjs build <draft folder> | check <slug>');
