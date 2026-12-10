import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const dir = await mkdtemp(join(tmpdir(), 'portfolio-connections-test-'));
const originalFetch = globalThis.fetch;
try {
  await build({
    entryPoints: ['app/insights/connections.ts', 'app/insights/enquiries.ts'],
    bundle: true, platform: 'node', format: 'esm', outdir: dir, outExtension: { '.js': '.mjs' },
  });
  const { checkConnections, connectionSelection } = await import(pathToFileURL(join(dir, 'connections.mjs')));
  const { sheetSnapshot } = await import(pathToFileURL(join(dir, 'enquiries.mjs')));
  assert.throws(() => connectionSelection('unknown'));
  const sparse = sheetSnapshot([['Timestamp', 'Name'], ['2025-03-01', 'Old'], [], ['2025-05-02', 'New']]);
  assert.deepEqual(sparse.rowNumbers, [2, 4]);
  assert.deepEqual(sparse.rows.map(row => row[1]), ['Old', 'New']);

  process.env.SUPABASE_URL = 'https://storage.example.test';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'local-test';
  let partial = false, sheetAllowed = true;
  const counts = { 'eq.accepted': 4, 'eq.pending': 1, 'eq.unconfirmed': 2 };
  globalThis.fetch = async (target, options) => {
    const url = new URL(target);
    if (url.hostname === 'storage.example.test') {
      assert.equal(options.method, 'HEAD');
      assert.equal(options.headers.Prefer, 'count=exact');
      assert.equal(url.searchParams.get('select'), 'id');
      const state = url.searchParams.get('sheet_delivery');
      if (state) assert.match(url.searchParams.get('created_at'), /^gte\.\d{4}-\d\d-\d\dT00:00:00\+04:00$/);
      return new Response(null, {headers: {'Content-Range': '*/' + (state ? counts[state] : 9)}});
    }
    if (url.hostname === 'sheets.googleapis.com') {
      assert.ok(decodeURIComponent(url.pathname).endsWith("'Form responses 1'!A1:H1"));
      return sheetAllowed ? Response.json({values: [['Timestamp','Name']]}) : new Response(null, {status: 403});
    }
    if (url.hostname === 'analyticsdata.googleapis.com') {
      const request = JSON.parse(options.body);
      assert.deepEqual(request.dimensionFilter.filter.inListFilter.values, ['hisanali.com','www.hisanali.com']);
      const date = request.dateRanges[0].startDate.replaceAll('-', '');
      return Response.json({
        metricHeaders: [{name:'sessions'}],
        metadata: {subjectToThresholding:partial},
        rows: [{dimensionValues:[{value:date}]}],
      });
    }
    assert.equal(url.hostname, 'www.googleapis.com');
    assert.equal(JSON.parse(options.body).dataState, 'final');
    return Response.json({});
  };
  const storage = await checkConnections(connectionSelection('storage'), null, false);
  assert.equal(storage[0].detail, '9 stored receipts');
  assert.equal(storage[1].status, 'attention');
  assert.equal(storage[1].detail, '4 accepted · 1 pending · 2 unconfirmed');
  const google = () => checkConnections(connectionSelection('google'), 'fixture', false);
  assert.deepEqual((await google()).map(row => row.status), ['ready','earlier','empty']);
  partial = true;
  sheetAllowed = false;
  assert.deepEqual((await google()).map(row => row.status), ['unavailable','partial','empty']);
  const disconnected = await checkConnections(connectionSelection('google'), null, false);
  assert.ok(disconnected.every(row => row.status === 'unavailable' && Number.isFinite(Date.parse(row.checkedAt))));
  console.log('Passed source coverage, partial failures, delivery counts and physical sheet row numbering.');
} finally {
  globalThis.fetch = originalFetch;
  await rm(dir, {recursive: true, force: true});
}
