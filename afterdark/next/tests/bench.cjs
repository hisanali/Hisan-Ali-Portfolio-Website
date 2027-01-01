// node tests/bench.cjs <base url> [runs]   Same browser, server, screen and network for both games, one after the other, cache off.
const { chromium } = require('playwright'); const [base = 'http://localhost:8124', runs = 1] = process.argv.slice(2);
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const NET = { open: null, '4g': { offline: false, latency: 60, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 } };
const G = { afterdark: { path: '/afterdark/next/?q=low', on: () => window.__p1?.stat.control > 0 }, mabela: { path: '/afterdark/next/mabela.html?q=low', on: () => window.__p1?.stat.control > 0 }, lantern: { path: '/lantern-quarter/?dev&q=low', on: () => document.body?.dataset.mode === 'play' } };
async function go(name, net, screen, play) {
  const g = G[name], b = await chromium.launch({ args }), c = await b.newContext({ viewport: screen }), p = await c.newPage(), s = await c.newCDPSession(p); let bytes = 0, reqs = 0;
  await s.send('Network.enable'); await s.send('Network.setCacheDisabled', { cacheDisabled: true }); if (NET[net]) await s.send('Network.emulateNetworkConditions', NET[net]);
  s.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; reqs++; }); await p.route(u => !u.href.startsWith(base) && u.protocol.startsWith('http'), r => r.abort());
  // Lantern Quarter waits on its title screen; press its button the moment it can be pressed, so no reading time is counted against it
  await p.addInitScript(() => { const o = new MutationObserver(() => { const b = document.getElementById('start'), t = document.getElementById('title'); if (b && t && !t.hidden && document.documentElement.dataset.ready) { o.disconnect(); window.titleAt = performance.now(); b.click(); } }); o.observe(document, { subtree: true, childList: true, attributes: true }); });
  await p.goto(base + g.path, { waitUntil: 'commit' }); await p.waitForFunction(g.on, null, { timeout: 100000, polling: 50 }); const at = await p.evaluate(() => window.__p1 ? __p1.stat.control : titleAt); const r = { game: name, net, screen: screen.width + 'x' + screen.height, control_s: +(at / 1000).toFixed(2), kb: Math.round(bytes / 1024), requests: reqs };
  if (play) {
    if (name !== 'lantern') await p.waitForFunction(() => window.__p1.detail, null, { timeout: 300000 }); await p.keyboard.down('KeyW');
    Object.assign(r, await p.evaluate(ms => new Promise(done => { const t0 = performance.now(), f = []; let l = t0; const k = t => { const n = performance.now(); f.push(n - l); l = n; if (n - t0 < ms) return requestAnimationFrame(k); f.shift(); f.sort((a, b) => a - b); const R = (window.__p1 || window.LQ).renderer.info; done({ frames: f.length, frame_ms: Math.round(f[f.length >> 1]), triangles: R.render.triangles, draws: R.render.calls, textures: R.memory.textures, geometries: R.memory.geometries }); }; requestAnimationFrame(k); }), play)); r.kb_playing = Math.round(bytes / 1024);
  }
  await b.close(); console.log(JSON.stringify(r));
}
(async () => { const only = process.env.ONLY; for (let i = 0; i < runs; i++) for (const n of (process.env.GAMES || 'afterdark,mabela,lantern').split(',')) { if (only !== 'play') { await go(n, 'open', { width: 1280, height: 720 }); await go(n, '4g', { width: 390, height: 844 }); } if (only !== 'start') await go(n, 'open', { width: 480, height: 270 }, 14000); } })();
