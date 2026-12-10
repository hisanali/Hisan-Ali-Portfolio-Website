/* Builds the Arabic editions of selected Insights guides at /ar/blog/<slug>/.
   The Arabic text is not new: it is the reviewed Arabic in /i18n/ar/ (the
   per-article dictionary plus common, blog, blog-article and guides-extra),
   applied with the same matching rules as the old site-wide Arabic switch
   (site-i18n.js). The English page must be generated first.

   Usage: serve the repository root on port 8765, then
     node scripts/build-arabic-guides.cjs
     node scripts/generate-static-site.mjs
   It fails if more than 2% of an article's text is still English only (Arabic sentences that keep
   terms such as SEO or GA4 count as translated). */
const fs = require('fs');
const path = require('path');
const {chromium} = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const BASE = process.env.BASE_URL || 'http://localhost:8765';
const SITE = 'https://hisanali.com';
const briefServices = {
  'google-business-profile-oman': 'seo',
  'facebook-marketing-oman-2026': 'meta-ads',
  'lead-generation-services-oman': 'strategy',
  'digital-marketing-services-oman': 'strategy',
  'digital-marketing-agency-oman': 'consultation',
};
const GUIDES = [
  'digital-marketing-services-oman',
  'lead-generation-services-oman',
  'google-business-profile-oman',
  'digital-marketing-agency-oman',
  'digital-marketing-tools-oman',
  'facebook-marketing-oman-2026'
];
const routeMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'desk/locale/ar/routes.json'), 'utf8'));
const guideRoutes = Object.fromEntries(Object.entries(routeMap).filter(([, target]) => target.startsWith('/ar/blog/')));
const read = (name) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/ar', `${name}.json`), 'utf8')); } catch { return {}; } };

/* The engine is copied out of site-i18n.js so both always follow the same rules. */
const source = fs.readFileSync(path.join(ROOT, 'site-i18n.js'), 'utf8');
const core = source.slice(source.indexOf('  const SKIP_TAGS'), source.indexOf('  /* ---------- Blog articles'))
  .replace('let dictionary = null;', 'let dictionary = DICT;');
const engine = `window.__arTranslate = (DICT, guideRoutes, site) => { const extractMode = false;\n${core}
compilePatterns();
const root = document.querySelector('main');
const latin = () => { let n = 0; const left = []; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: (t) => { for (let e = t.parentElement; e && e !== root; e = e.parentElement) if (isSkipped(e)) return 2; return /[A-Za-z]{2}/.test(t.nodeValue) && !/[\u0600-\u06FF]/.test(t.nodeValue) ? 1 : 2; }}); let t; while ((t = w.nextNode())) { n += t.nodeValue.trim().length; left.push(t.nodeValue.trim()); } return {n, left}; };
const before = latin().n;
walk(root); translateHead();
for (const meta of document.querySelectorAll('meta[name="twitter:title"], meta[name="twitter:description"], meta[property="og:image:alt"]')) { const v = lookup(clean(meta.content || '')); if (v != null) meta.content = v; }
for (const link of root.querySelectorAll('a[href]:not([hreflang="en"])')) {
  const href = link.getAttribute('href');
  if (!href.startsWith('/blog/') && !href.startsWith(site + '/blog/')) continue;
  const url = new URL(href, site);
  if (url.searchParams.has('lang') && url.searchParams.get('lang') !== 'ar') continue;
  const native = guideRoutes[url.pathname.endsWith('/') ? url.pathname : url.pathname + '/'];
  if (!native) continue;
  url.searchParams.delete('lang');
  link.setAttribute('href', native + url.search + url.hash);
}
const after = latin();
const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent);
return {before, after: after.n, left: after.left, ld, html: document.documentElement.outerHTML};
};`;

const translateLd = (text, dict, slug) => {
  const en = `${SITE}/blog/${slug}/`, ar = `${SITE}/ar/blog/${slug}/`;
  const visit = (v) => {
    if (typeof v === 'string') {
      if (v === en) return ar;
      const key = v.replace(/\s+/g, ' ').trim();
      return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : v;
    }
    if (Array.isArray(v)) return v.map(visit);
    if (v && typeof v === 'object') {
      const o = {};
      for (const [k, x] of Object.entries(v)) o[k] = k === 'inLanguage' ? 'ar' : visit(x);
      return o;
    }
    return v;
  };
  try { return JSON.stringify(visit(JSON.parse(text))); } catch { return text; }
};

(async () => {
  const browser = await chromium.launch(process.env.CHROME_CHANNEL ? {channel: process.env.CHROME_CHANNEL} : {});
  const context = await browser.newContext();
  // Scripts stay off: what is saved is the page as written, not what scripts build at runtime.
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (!url.startsWith(BASE) || /\.m?js(\?|$)/.test(url)) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  let failed = false;
  for (const slug of GUIDES.filter(slug => !process.argv[2] || process.argv[2] === slug)) {
    const dict = Object.assign({}, read('common'), read('blog'), read('blog-article'), read(`blog--${slug}`), read('guides-extra'));
    await page.goto(`${BASE}/blog/${slug}/`, {waitUntil: 'domcontentloaded'});
    await page.addScriptTag({content: engine});
    const r = await page.evaluate(([dict, routes, site]) => window.__arTranslate(dict, routes, site), [dict, guideRoutes, SITE]);
    const share = r.after / r.before;
    console.log(`${slug}: ${(100 - share * 100).toFixed(1)}% translated (${r.after} of ${r.before} English characters left)`);
    if (share > 0.02) { failed = true; r.left.forEach((t) => console.log('   left:', t.slice(0, 120))); continue; }

    const en = `${SITE}/blog/${slug}/`, ar = `${SITE}/ar/blog/${slug}/`;
    let html = '<!DOCTYPE html>\n' + r.html;
    html = html.replace(/<html\b[^>]*>/, (tag) => tag.replace(/\slang="[^"]*"/, '').replace(/\sclass="d-js"/, '').replace('<html', '<html lang="ar" dir="rtl"'));
    html = html.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\s*/g, '');
    html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${ar}">\n  <link rel="alternate" hreflang="en" href="${en}">\n  <link rel="alternate" hreflang="ar" href="${ar}">\n  <link rel="alternate" hreflang="x-default" href="${en}">\n  <link rel="preload" href="/desk/fonts/noto-kufi-arabic.woff2" as="font" type="font/woff2" crossorigin>`);
    html = html.replace(/(<meta property="og:url" content=")[^"]*"/, `$1${ar}"`);
    html = html.replace(/<meta property="og:locale" content="[^"]*">/, '').replace(/(<meta property="og:type"[^>]*>)/, '$1\n  <meta property="og:locale" content="ar_OM">');
    let i = 0;
    html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (_m, a, _b, c) => a + translateLd(r.ld[i++], dict, slug) + c);
    html = html.replace(/href="(\/tools\/[a-z0-9-]+\/)"/g, (tag, url) =>
      fs.existsSync(path.join(ROOT, 'ar', url, 'index.html')) ? `href="/ar${url}"` : tag);
    html = html.replaceAll('href="/contact/?service=', 'href="/ar/contact/?service=');
    if (briefServices[slug]) html = html.replaceAll('href="/contact/"', `href="/ar/contact/?service=${briefServices[slug]}#brief"`);
    const out = path.join(ROOT, 'ar/blog', slug, 'index.html');
    fs.mkdirSync(path.dirname(out), {recursive: true});
    fs.writeFileSync(out, html);

    // The English page points to its Arabic edition.
    const file = path.join(ROOT, 'blog', slug, 'index.html');
    let page_ = fs.readFileSync(file, 'utf8').replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\s*/g, '');
    page_ = page_.replace(/(<link rel="canonical" href="[^"]*">)/, `$1\n  <link rel="alternate" hreflang="en" href="${en}">\n  <link rel="alternate" hreflang="ar" href="${ar}">\n  <link rel="alternate" hreflang="x-default" href="${en}">`);
    fs.writeFileSync(file, page_);
  }
  await browser.close();
  if (failed) process.exit(1);
})();
