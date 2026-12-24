// node afterdark/phase-01/tests/browser.cjs [base url]   Needs playwright and a server on the repository root.
const { chromium, devices } = require('playwright'), assert = require('node:assert/strict'), fs = require('node:fs');
const URL0 = (process.argv[2] || 'http://localhost:8123') + '/afterdark/phase-01/', OUT = process.env.OUT;
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const saves = { 'afterdark:save': '{"cash":4200,"garage":["a","b"]}', 'afterdark:gfx': 'high', 'afterdark:sound': '0', 'afterdark:kind': 'suv', 'afterdark:booting': '0' };
const overlap = (a, b) => a && b && a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
const wide = (w, h, m) => ({ viewport: { width: w, height: h }, ...(m ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}) });
const L = [['desktop', wide(1440, 900)], ['laptop', wide(1024, 640)], ['iphone', { ...devices['iPhone 13'] }], ['iphone-side', { ...devices['iPhone 13 landscape'] }], ['small-phone', wide(320, 568, 1)], ['tablet', wide(768, 1024, 1)]];
async function one(b, name, o) {
  const c = await b.newContext(o), p = await c.newPage(), bad = [], phone = !!o.hasTouch;
  p.on('pageerror', e => bad.push(e.message)); p.on('console', m => m.type() === 'error' && bad.push(m.text())); p.on('response', r => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()));
  await c.addInitScript(s => { if (!sessionStorage.seeded) { for (const k in s) localStorage.setItem(k, s[k]); sessionStorage.seeded = 1; } }, saves);
  await p.goto(URL0 + '?q=low&step&light'); await p.waitForFunction(() => window.__p1?.stat.control, null, { timeout: 50000 });
  const go = n => p.evaluate(n => { __p1.sim(n); __p1.draw(); const m = __p1.mover; return { x: m.x, z: m.z, v: m.speed, yaw: __p1.cam.yaw, d: __p1.cam.dist }; }, n);
  // layout: everything on screen, nothing on top of anything else, thumb-sized buttons
  const box = {}; for (const id of ['#top', '#tools', '#b-reset', '#b-stats', '#hint', ...(phone ? ['#stick', '#b-sprint'] : ['#pace', '#b-walk', '#b-jog'])]) { const l = p.locator(id); assert.ok(await l.isVisible(), id + ' visible'); box[id] = await l.boundingBox(); }
  const { width: W, height: H } = p.viewportSize(); for (const [id, r] of Object.entries(box)) { assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.width <= W + .5 && r.y + r.height <= H + .5, `${id} inside the screen`); if (phone && /b-/.test(id)) assert.ok(r.height >= 40 && r.width >= 40, `${id} ${r.width}x${r.height} big enough`); }
  const K = Object.keys(box).filter(k => !/b-(reset|stats|walk|jog)/.test(k)); K.forEach((a, i) => K.slice(i + 1).forEach(d => assert.ok(!overlap(box[a], box[d]), `${a} clear of ${d}`)));
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), W); if (OUT) await p.screenshot({ path: `${OUT}/${name}.png` });
  const a = await go(2); let r = {};
  if (!phone) {
    await p.keyboard.down('KeyW'); r.jog = await go(70); assert.ok(r.jog.v > 2.3 && r.jog.x > a.x + .8, 'W jogs forward'); await p.keyboard.down('ShiftLeft'); r.sprint = await go(50); assert.ok(r.sprint.v > 4.2, 'Shift sprints'); await p.keyboard.up('ShiftLeft'); await p.keyboard.press('KeyC'); r.walk = await go(70); assert.ok(r.walk.v < 1.8 && r.walk.v > 1, 'C walks'); await p.keyboard.up('KeyW'); r.stop = await go(80); assert.ok(r.stop.v < .02, 'letting go stops');
    await p.mouse.move(W / 2, H / 2); await p.mouse.down(); await p.mouse.move(W / 2 - 150, H / 2, { steps: 4 }); await p.mouse.up(); r.orbit = await go(1); assert.ok(Math.abs(r.orbit.yaw - r.stop.yaw) > .3, 'drag orbits'); await p.mouse.wheel(0, 300); await p.waitForTimeout(80); r.zoom = await go(1); assert.ok(r.zoom.d > r.orbit.d, 'wheel zooms');
    await p.keyboard.down('ArrowLeft'); r.left = await go(40); assert.ok(r.left.v > 1, 'arrows move'); await p.keyboard.up('ArrowLeft');
  } else {
    const s = await c.newCDPSession(p), T = async (type, ...pts) => { await s.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) }); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); /* touch moves arrive with the next frame */ }, sx = Math.round(W * .2), sy = Math.round(H * .72), rx = Math.round(W * .72), ry = Math.round(H * .45);
    await T('touchStart', [sx, sy, 1]); await T('touchMove', [sx, sy - 24, 1]); r.walk = await go(50); assert.ok(r.walk.v > .5 && r.walk.v < 1.9, 'half stick walks'); await T('touchMove', [sx, sy - 60, 1]); r.jog = await go(70); assert.ok(r.jog.v > 2.3, 'full stick jogs ' + r.jog.v);
    await T('touchStart', [sx, sy - 60, 1], [rx, ry, 2]); await T('touchMove', [sx, sy - 60, 1], [rx - 70, ry, 2]); r.both = await go(4); assert.ok(Math.abs(r.both.yaw - r.jog.yaw) > .1 && r.both.v > 2, `second thumb looks while the first moves: ${JSON.stringify([r.jog, r.both])}`); await T('touchEnd'); r.stop = await go(90); assert.ok(r.stop.v < .02, 'lifting stops');
    await p.locator('#b-sprint').tap(); assert.equal(await p.locator('#b-sprint').getAttribute('aria-pressed'), 'true');
  }
  await p.locator('#b-stats').click(); const f = await p.locator('#stats').boundingBox(); assert.ok(f.x >= 0 && f.x + f.width <= W + .5 && f.y + f.height <= H + .5, 'figures panel fits'); if (OUT) await p.screenshot({ path: `${OUT}/${name}-play.png` });
  const kept = await p.evaluate(() => ({ ...localStorage })); for (const k in saves) assert.equal(kept[k], saves[k], k + ' untouched'); assert.deepEqual(Object.keys(kept).filter(k => !(k in saves) && !k.startsWith('afterdark:p1:')), [], 'no other keys written');
  assert.deepEqual(bad, []); await c.close(); console.log('ok', name, Object.entries(r).map(([k, v]) => `${k} ${v.v.toFixed(1)}`).join(', '));
}
(async () => { const b = await chromium.launch({ args }); let fail = 0; const q = [...L]; await Promise.all([0, 1].map(async () => { for (let j; j = q.shift();) await one(b, ...j).catch(e => { fail++; console.log('FAIL', j[0], e.message.slice(0, 400)); }); })); await b.close(); process.exit(fail ? 1 : 0); })();
