import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const dir = await mkdtemp(join(tmpdir(), 'portfolio-content-test-'));
const originalFetch = globalThis.fetch;
try {
  await build({
    entryPoints: {
      content: 'app/insights/content.ts',
      overview: 'app/insights/report-overview.ts',
      catalogue: 'app/insights/content-catalog.ts',
      queue: 'app/insights/inbox.ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outdir: dir,
    outExtension: { '.js': '.mjs' },
  });
  const { contentLibrary, itemMetrics, topEnquiryPages } = await import(pathToFileURL(join(dir, 'content.mjs')));
  const { contentPeriod, contentScope, contentItems, contentPaths } = await import(
    pathToFileURL(join(dir, 'catalogue.mjs'))
  );
  const { inboxFilters } = await import(pathToFileURL(join(dir, 'queue.mjs')));
  const path = '/templates/kinetic-press/',
    url = (q) => new URL('https://example.test/admin/?' + q);
  const period = contentPeriod(url('days=7&through=2020-04-28'));
  assert.deepEqual(period, { days: 7, start: '2020-04-22', end: '2020-04-28' });
  assert.deepEqual(contentPeriod(url('days=1&through=2020-04-28')), { days: 1, start: '2020-04-28', end: '2020-04-28' });
  for (const q of ['days=8', 'days=500&through=2020-04-28', 'through=2020-02-30', 'through=9999-01-01']) assert.throws(() => contentPeriod(url(q)));
  assert.throws(() => contentScope(url('source=/retired-item/')));
  assert.equal(inboxFilters(url('source=unassigned')).filter, 'all');
  for (const [page, section] of [
    ['/services/#creative', 'services'],
    ['/work/#app-kanakku', 'work'],
    [path, 'templates'],
    ['/blog/', 'insights'],
    ['/ar/qatar/', 'guides'],
    ['/gcc/qatar/', 'guides'],
    ['/growth-diagnostic/', 'tools'],
    ['/work/noctiluca/', 'play'],
    ['/games/#draw', 'play'],
    ['/contact/', 'other'],
  ]) {
    assert.equal(contentItems.get(page)?.section, section, page);
  }
  assert.equal(contentPaths[path + 'demo/'], path);
  assert.equal(contentPaths['/work/#app-staff'], '/work/showroom-staff-app/');
  assert.equal(contentPaths['/ar/qatar/'], '/ar/qatar/');
  for (const prefix of ['', '/ar']) {
    const guide = prefix + '/blog/local-seo-muscat-businesses/';
    assert.equal(contentItems.get(guide).section, 'insights');
    assert.equal(contentPaths[guide], guide);
    for (const id of ['restaurant-maps-audit', 'shop-seo-audit'])
      assert.equal(contentPaths[guide + '#' + id], guide);
  }
  const work = await readFile('work/index.html', 'utf8');
  for (const [alias, key] of Object.entries(contentPaths)) {
    assert.ok(contentItems.has(key), key);
    if (alias.startsWith('/work/#')) assert.ok(work.includes('id="' + alias.split('#')[1] + '"'), alias);
  }
  for (const { image } of contentItems.values()) if (image) await access('.' + image);
  globalThis.fetch = async () => {
    throw Error('Offline fixture');
  };
  assert.equal((await contentLibrary(period, false)).counts, null);
  assert.ok((await contentLibrary(period, true)).items.length >= 300);
  let calls = 0;
  globalThis.fetch = async (address, { body }) => {
    calls++;
    const request = JSON.parse(body);
    if (String(address).includes('searchAnalytics')) {
      assert.deepEqual(request.dimensions, []);
      const re = new RegExp(request.dimensionFilterGroups[0].filters[0].expression);
      assert.ok(re.test('https://hisanali.com' + path + 'demo/'));
      assert.ok(!re.test('https://hisanali.com' + path + 'other/'));
      return Response.json({});
    }
    const filter = request.dimensionFilter.andGroup.expressions.map((x) => x.filter);
    assert.deepEqual(filter[0].inListFilter.values, ['hisanali.com', 'www.hisanali.com']);
    assert.ok(filter[1].inListFilter.values.includes(path + 'demo/'));
    const name = request.metrics[0].name;
    if (name === 'sessions') {
      assert.equal(filter[1].fieldName, 'landingPage');
      return Response.json({ metricHeaders: [{ name }] });
    }
    assert.equal(filter[1].fieldName, 'pagePath');
    if (name === 'eventCount') {
      assert.deepEqual(filter[2].inListFilter.values, ['lead_whatsapp', 'lead_email', 'lead_phone']);
      return new Response(null, { status: 403 });
    }
    return Response.json({ metadata: { subjectToThresholding: true }, rows: [{ metricValues: [{ value: '37' }] }] });
  };
  const { metrics } = await itemMetrics(period, path, 'local-fixture', false);
  assert.equal(calls, 4);
  assert.deepEqual(metrics, {
    views: { value: 37, status: 'partial' },
    entries: { value: 0, status: 'reported' },
    contacts: { value: null, status: 'unavailable' },
    search: { value: null, status: 'unreported' },
  });
  const shared = await itemMetrics(period, '/services/#creative', 'local-fixture', false);
  assert.equal(calls, 4);
  assert.ok(Object.values(shared.metrics).every((m) => m.status === 'shared' && m.value === null));
  globalThis.fetch = async () => Response.json({});
  assert.equal((await itemMetrics(period, path, 'local-fixture', false)).metrics.views.status, 'unavailable');
  process.env.SUPABASE_URL = 'https://receipts.example.test';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'fixture';
  let reads = 0;
  globalThis.fetch = async (url, options) => {
    if (String(url).includes('/rpc/portfolio_content_counts'))
      return Response.json({[path]: 8, '/ar/qatar/': 5, '/growth-diagnostic/': 2, '/blog/': 1, unassigned: 20});
    reads++;
    assert.deepEqual(JSON.parse(options.body).metrics, [{name: 'screenPageViews'}]);
    return Response.json({metricHeaders: [{name: 'screenPageViews'}], rows: []});
  };
  const ranked = await topEnquiryPages(period, 'fixture', false);
  assert.deepEqual(ranked.pages.map(p => p.total), [8, 5, 2]);
  assert.equal(ranked.unassigned, 20);
  assert.equal(reads, 3);
  assert.deepEqual(ranked.pages[0].views, {value: 0, status: 'reported'});
  const withoutGoogle = await topEnquiryPages(period, null, false);
  assert.equal(withoutGoogle.pages[0].total, 8);
  assert.equal(withoutGoogle.pages[0].views.status, 'unavailable');
  const { recentPageViews } = await import(pathToFileURL(join(dir, 'overview.mjs')));
  const stamp = new Date().toISOString();
  globalThis.fetch = async url => {
    const endpoint = new URL(url), params = endpoint.searchParams;
    assert.ok(endpoint.pathname.endsWith('/portfolio_activity'));
    assert.equal(params.get('select'),'page,device,received_at,os:metadata->>os');
    assert.equal(params.get('event_name'),'eq.page_view');
    assert.equal(params.get('or'),'(metadata->>environment.is.null,metadata->>environment.neq.local-preview)');
    assert.equal(params.get('order'),'received_at.desc,id.desc');
    assert.equal(params.get('limit'),'3');
    assert.ok(Math.abs(Date.now() - Date.parse(params.get('received_at').slice(4)) - 1800000) < 2000);
    return Response.json([
      {page:'/contact/', device:'mobile', os:'Android', received_at:stamp, session_id:'private'},
      {page:'/gcc/', device:'desktop', received_at:stamp},
    ]);
  };
  const recent = await recentPageViews(false);
  assert.deepEqual(Object.keys(recent.rows[0]).sort(), ['device','os','page','received_at','title']);
  assert.equal(recent.rows[0].page,'/contact/');
  assert.equal(recent.rows[0].os,'Android');
  assert.equal(recent.rows[1].os,null);
  globalThis.fetch = async () => new Response('Unavailable',{status:503});
  await assert.rejects(recentPageViews(false));
  assert.equal((await recentPageViews(true)).rows.length,3);
  console.log('Passed catalogue, dates, source aliases, report coverage and independent provider failures.');
} finally {
  globalThis.fetch = originalFetch;
  await rm(dir, { recursive: true, force: true });
}
