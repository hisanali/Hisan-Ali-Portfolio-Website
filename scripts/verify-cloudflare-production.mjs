import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const config = JSON.parse(await readFile('wrangler.production.jsonc', 'utf8'));
const route = config.routes[0];
const base = `https://api.cloudflare.com/client/v4/zones/${route.zone_id}/workers/routes`;
async function api(url, options = {}) {
  const response = await fetch(url, {...options, headers: {Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, 'Content-Type': 'application/json'}});
  const data = await response.json();
  assert(response.ok && data.success, `Cloudflare route request failed: ${response.status}`);
  return data.result;
}
// A deployment can replace the route a moment before this runs, so a route id from the list may already be gone; look it up again and retry.
let fallbackError;
for (let attempt = 0; attempt < 6; attempt++) {
  try {
    const current = (await api(base)).find(r => r.pattern === route.pattern && r.script === config.name);
    assert(current, 'Production route is missing');
    await api(`${base}/${current.id}`, {method: 'PUT', body: JSON.stringify({pattern: current.pattern, script: config.name, request_limit_fail_open: true})});
    assert((await api(`${base}/${current.id}`)).request_limit_fail_open, 'Vercel fallback is not enabled');
    fallbackError = null;
    break;
  } catch (error) {
    fallbackError = error;
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
}
if (fallbackError) throw fallbackError;
// Compare deployed content with this build; retry while edge caches converge.
for (const path of ['empire-street/index.html', 'empire-street/sw.js', 'empire-street/manifest.webmanifest', 'site-shell.js', 'tactile.js', 'tactile.css', 'site-robot.js', 'site-robot.css', 'desk/desk.css', 'desk/desk.js', 'desk/find.js', 'desk/find.css', 'desk/find.json', 'desk/offline.json', 'desk/offline.js', 'desk/offline.css', 'sw.js', 'manifest.webmanifest', 'desk/home.js', 'desk/home.css', 'desk/hero.js', 'desk/hero.css', '_vercel/insights/script.js', '_vercel/speed-insights/script.js', 'tools/shared/tool-kit.css', 'tools/shared/tool-kit-rtl.css', 'tools/shared/tool-kit.js', 'tools/shared/hub.css', 'tools/shared/hub.js', 'games/play.css', 'games/player.css', 'games/launcher.js', 'games/tic-online.bundle.js', 'games/multiplayer.bundle.js', 'games/supabase.bundle.js', 'desk/pages.css', 'desk/services.js', 'desk/about.js', 'desk/contact.css', 'desk/article.css', 'desk/arabic-reader.css', 'desk/article.js', 'desk/insights.css', 'desk/insights.js', 'ar/ar.css', 'desk/legal.css', 'desk/legal.js', 'desk/market.css', 'desk/speed.css', 'desk/lab.css', 'desk/diagnostic.css', 'desk/error.css', 'resources/resource.css', 'games/neon.css']) {
  const expected = await readFile(`.vercel/site-static/${path}`, 'utf8');
  let matched = false;
  for (let attempt = 0; attempt < 12; attempt++) {
    const response = await fetch(`https://hisanali.com/${path}?deploy=${process.env.GITHUB_SHA || Date.now()}`, {cache: 'no-store'});
    if (response.ok && await response.text() === expected) { matched = true; break; }
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
  assert(matched, `Live ${path} does not match the deployment`);
}
const home = await fetch('https://hisanali.com/');
assert(home.ok, `Homepage returned ${home.status}`);
const homeHtml = await home.text();
assert(homeHtml.includes('/desk/desk.js'), 'Homepage is missing the Open Desk shell');
assert(homeHtml.includes('class="hq-lede"') && homeHtml.includes('data-hq-photo') && homeHtml.includes('/desk/hero.js'), 'Homepage is missing the portrait hero and its introduction');
assert(!homeHtml.includes('87.4M'), 'Homepage exposes a private campaign figure');
assert(homeHtml.includes('<b>700+</b><span>projects handled</span>') && homeHtml.includes('<b>250+</b><span>campaigns managed</span>'), 'Homepage is missing the confirmed personal stats');
assert(homeHtml.includes('thumb-foundry.webp') && homeHtml.includes('thumb-staff-app.webp') && homeHtml.includes('thumb-empire-street-app.webp') && homeHtml.includes('device-bella.webp'), 'Homepage is missing the interactive sites and apps tiles');
assert(!homeHtml.includes('project slots open'), 'Homepage still shows the outdated project slots claim');
const toolsHub = await fetch('https://hisanali.com/tools/');
assert(toolsHub.ok, `Tools hub returned ${toolsHub.status}`);
assert((await toolsHub.text()).includes('hub-studios'), 'Tools hub is missing the studio tier');
const playHub = await fetch('https://hisanali.com/games/');
assert(playHub.ok, `Play hub returned ${playHub.status}`);
const playHtml = await playHub.text();
assert(playHtml.includes('p-quick') && playHtml.includes('p-big is-lead" href="/over-oman/') && !playHtml.includes('/nightdrift/'), 'Play hub has an outdated game lineup');
assert(playHtml.includes('href="/empire-street/"'), 'Play hub is missing Empire Street');
const empireScript = (await readFile('.vercel/site-static/empire-street/index.html', 'utf8')).match(/src="\.\/(assets\/[^"]+\.js)"/)?.[1];
assert(empireScript && (await fetch(`https://hisanali.com/empire-street/${empireScript}`)).ok, 'Empire Street game script is not live');
for (const [path, marker] of [['work/', 'device-scoot.webp'], ['work/', 'id="bella-bathwares"'], ['work/', 'href="/work/oman-national-day/"'], ['work/', 'id="app-kanakku"'], ['work/', 'kanakku-app.webp'], ['work/', 'staff-app.webp'], ['work/', 'id="site-tideworn"'], ['services/', 'data-sv-add'], ['about/', 'a-beliefs'], ['contact/', 'data-ct-composer']]) {
  const page = await fetch(`https://hisanali.com/${path}`);
  assert(page.ok, `/${path} returned ${page.status}`);
  const html = await page.text();
  if (path === 'work/') assert(!html.includes('id="bella-results"'), 'Retired campaign results returned to Work');
  assert(html.includes('/desk/pages.css') && html.includes(marker), `/${path} is not on the Open Desk page system`);
}
for (const prefix of ['', 'ar/']) {
  const url = 'https://hisanali.com/' + prefix + 'work/oman-national-day/';
  const project = await fetch(url);
  const body = await project.text();
  assert(project.ok && body.includes('muscat.jpg') && !/bella|بيلا/i.test(body), 'Check the independent National Day project at ' + url);
}
const insights = await fetch('https://hisanali.com/blog/');
assert(insights.ok, `Insights hub returned ${insights.status}`);
const insightsHtml = await insights.text();
assert(insightsHtml.includes('/desk/insights.js') && insightsHtml.includes('data-in-grid'), 'Insights hub is not on the Open Desk page system');
// The newest article must open, and be listed on the hub and in the sitemap. The daily post relies on this check.
const newest = (await readFile('app/insights-catalog.ts', 'utf8')).match(/^  \{"slug": "([^"]+)"/m)?.[1];
assert(newest, 'No newest article found in app/insights-catalog.ts');
let newestProblem;
for (let attempt = 0; attempt < 12; attempt++) {
  const [page, cover, hub, sitemap] = await Promise.all([`blog/${newest}/`, `blog-cards/${newest}.webp`, 'blog/', 'sitemap.xml'].map((path) => fetch(`https://hisanali.com/${path}`, {cache: 'no-store'})));
  newestProblem = !page.ok || !(await page.text()).includes(`/blog/${newest}/#article`) ? `page returned ${page.status}`
    : !cover.ok ? `cover returned ${cover.status}`
    : !(await hub.text()).includes(`/blog/${newest}/`) ? 'missing from the Insights hub'
    : !(await sitemap.text()).includes(`/blog/${newest}/`) ? 'missing from the sitemap' : null;
  if (!newestProblem) break;
  await new Promise(resolve => setTimeout(resolve, 5000));
}
assert(!newestProblem, `Newest article ${newest}: ${newestProblem}`);
console.log(`Newest article is live: https://hisanali.com/blog/${newest}/`);
const article = await fetch('https://hisanali.com/blog/ads-incrementality-test-oman/');
assert(article.ok, `Sample article returned ${article.status}`);
const articleHtml = await article.text();
assert(articleHtml.includes('/desk/article.css') && !articleHtml.includes('class="ua-header'), 'Articles are not on the Open Desk article template');
// Phase 8: Arabic pages right to left on the desk, the remaining pages on the desk, and the error page
for (const [path, markers] of [['ar/uae/', ['dir="rtl"', 'class="d-bar"', '/ar/ar.css']], ['ar/', ['dir="rtl"', 'class="hq"', 'id="ar-free-tools"', '/desk/home.css', '/desk/home-ar.css', 'id="gcc-markets"', 'href="/ar/contact/?service=google-ads&amp;from=%2Fservices%2F%23google-ads"']], ['legal/terms/', ['/desk/legal.css']], ['gcc/oman/', ['/desk/market.css']], ['speed-test/', ['/desk/speed.css']], ['lab/', ['/desk/lab.css']], ['growth-diagnostic/', ['/desk/diagnostic.css']], ['resources/oman-marketing-calendar-2027/', ['data-shell="desk"']], ['ar/tools/whatsapp-link-generator/', ['dir="rtl"', 'tool-kit-rtl.css']], ['ar/tools/qr-code-generator/', ['dir="rtl"', 'tool-kit-rtl.css']], ['ar/tools/keyword-hashtag-builder/', ['dir="rtl"', 'tool-kit-rtl.css']], ['ar/tools/image-to-pdf/', ['dir="rtl"', 'tool-kit-rtl.css']], ['ar/', ['id="ar-guides"']], ['ar/blog/digital-marketing-services-oman/', ['dir="rtl"', 'hreflang="en" href="https://hisanali.com/blog/digital-marketing-services-oman/"', '/desk/article.css']], ['ar/blog/lead-generation-services-oman/', ['dir="rtl"', 'hreflang="en" href="https://hisanali.com/blog/lead-generation-services-oman/"', '/desk/article.css']], ['ar/blog/google-business-profile-oman/', ['dir="rtl"', 'hreflang="en" href="https://hisanali.com/blog/google-business-profile-oman/"', '/desk/article.css']], ['ar/blog/digital-marketing-agency-oman/', ['dir="rtl"', 'hreflang="en" href="https://hisanali.com/blog/digital-marketing-agency-oman/"', '/desk/article.css']], ['ar/blog/facebook-marketing-oman-2026/', ['dir="rtl"', 'hreflang="en" href="https://hisanali.com/blog/facebook-marketing-oman-2026/"', '/desk/article.css']]]) {
  const page = await fetch(`https://hisanali.com/${path}`);
  assert(page.ok, `/${path} returned ${page.status}`);
  const html = await page.text();
  assert(markers.every((marker) => html.includes(marker)) && !html.includes('class="ua-header'), `/${path} is not on the Open Desk page system`);
}
const legacyServices = await fetch('https://hisanali.com/services/?lang=ar&service=seo', {redirect: 'manual'});
assert([301, 308].includes(legacyServices.status), 'Legacy Arabic Services must permanently redirect');
const servicesLocation = new URL(legacyServices.headers.get('location'), legacyServices.url);
assert(servicesLocation.pathname === '/ar/services/' && servicesLocation.searchParams.get('service') === 'seo' && !servicesLocation.searchParams.has('lang'), 'Arabic Services redirect lost its destination or enquiry context');
const arabicServices = await fetch('https://hisanali.com/ar/services/');
const servicesHtml = await arabicServices.text();
assert(arabicServices.ok && servicesHtml.includes('rel="canonical" href="https://hisanali.com/ar/services/"') && servicesHtml.includes('hreflang="en" href="https://hisanali.com/services/"') && servicesHtml.includes('dir="rtl"') && servicesHtml.includes('data-sv-add'), 'Arabic Services catalogue is missing from the live HTML');
const muscatGuidePath = '/blog/local-seo-muscat-businesses/';
const arabicMuscatPath = '/ar' + muscatGuidePath;
const oldMuscat = await fetch(`https://hisanali.com${muscatGuidePath}?lang=ar&utm_source=guide`, {redirect: 'manual'});
assert([301, 308].includes(oldMuscat.status), 'Legacy Arabic Muscat guide must permanently redirect');
const muscatLocation = new URL(oldMuscat.headers.get('location'), oldMuscat.url);
assert.equal(muscatLocation.href, `https://hisanali.com${arabicMuscatPath}?utm_source=guide`, 'Arabic Muscat guide redirect lost its destination or campaign context');
for (const [path, lang, otherPath, otherLang] of [[muscatGuidePath, 'en', arabicMuscatPath, 'ar'], [arabicMuscatPath, 'ar', muscatGuidePath, 'en']]) {
  const page = await fetch(`https://hisanali.com${path}`);
  assert.equal(page.status, 200, `Muscat guide returned ${page.status} for ${lang}`);
  const html = await page.text();
  assert(html.includes(`rel="canonical" href="https://hisanali.com${path}"`) && html.includes(`hreflang="${otherLang}" href="https://hisanali.com${otherPath}"`), `Muscat guide canonical or alternate missing for ${lang}`);
  assert(html.includes('id="restaurant-maps-audit"') && html.includes('id="shop-seo-audit"'), `Muscat audit example anchors missing for ${lang}`);
  const contactPath = lang === 'ar' ? '/ar/contact/' : '/contact/';
  const siteOrigin = new URL(page.url).origin;
  const guideBriefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)]
    .map(match => new URL(match[1].replaceAll('&amp;', '&'), page.url))
    .filter(link => link.origin === siteOrigin && link.pathname === contactPath && link.hash === '#brief' && link.searchParams.get('service') === 'seo');
  for (const fragment of ['#restaurant-maps-audit', '#shop-seo-audit', '']) {
    assert(guideBriefs.some(link => link.searchParams.get('from') === path + fragment), `Missing ${lang} SEO enquiry source for ${path}${fragment}`);
  }
}
const missing = await fetch(`https://hisanali.com/no-such-page-${Date.now()}/`);
assert(missing.status === 404 && (await missing.text()).includes('/desk/error.css'), `Missing pages return ${missing.status} without the error page`);
console.log('Production assets verified; Vercel fallback enabled.');
