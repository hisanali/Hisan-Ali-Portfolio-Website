// Serve the repo on localhost:8123. The start and the door must line up for
// both input methods, and loading the far end of Road 10 must be reversible.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const url = (process.env.BASE_URL || 'http://localhost:8123') + '/afterdark/next/mabela.html?step';
const metal = process.platform === 'darwin';
async function check(browser, width, height, touch, halban) {
  const p = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('response', r => { if (r.status() >= 400) errors.push([r.url(), r.status()]); });
  p.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 240)); });
  try {
    await p.goto(url + (halban ? '&start=halban' : '') + (touch ? '&q=low' : '&q=high'));
    await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready, null, { timeout: 90000 });
    const start = await p.evaluate(() => {
      const a = __p1;
      a.world.rate = 0;
      a.sim(30);
      a.shine(1);
      a.draw();
      return [a.mover.x, a.mover.z];
    });
    assert.equal(await p.locator('#stick').isVisible(), touch);
    if (touch) {
      const overlaps = (a,b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
      const box = id => p.locator('#' + id).boundingBox();
      assert.equal(overlaps(await box('hint'), await box('hud')), false, 'movement hint obscures player status');
      await p.locator('#b-stats').tap();
      assert.equal(overlaps(await box('stats'), await box('tools')), false, 'figures obscure controls');
      await p.locator('#b-stats').tap();
    }
    const screen = await p.context().newCDPSession(p);
    const finger = (type, y) => screen.send('Input.dispatchTouchEvent', { type, touchPoints: y ? [{ x: width * .21, y }] : [] });
    if (touch) {
      await finger('touchStart', height * .68);
      await finger('touchMove', height * .68 - 60);
    } else await p.keyboard.down('KeyW');
    const arrived = await p.evaluate(() => {
      const a = __p1;
      for (let i = 0; i < 40 && a.mover.z < -9; i++) a.sim(10);
      a.draw();
      return [a.mover.x, a.mover.z, a.world.indoors, a.cam.open, a.mover.z - a.camera.position.z];
    });
    if (touch) await finger('touchEnd');
    else await p.keyboard.up('KeyW');
    if (halban) {
      // This is a non-enterable shop. Walking forward should pass both sets
      // of rails and stop just short of the glass, even in portrait.
      assert.ok(!arrived[2] && arrived[1] > -11.55 && arrived[1] < -10.9 && Math.abs(arrived[0] - 32.63) < .2, 'showroom ' + arrived);
      assert.ok(arrived[4] > 2.6, 'camera caught on the railing ' + arrived);
    } else {
      assert.ok(arrived[2] && arrived[1] >= -9 && Math.abs(arrived[0]) < 2, 'blocked at ' + arrived);
    }
    assert.equal(arrived[3], 0);
    if (touch) await p.locator('#b-reset').tap();
    else await p.keyboard.press('KeyR');
    assert.deepEqual(await p.evaluate(() => [__p1.mover.x, __p1.mover.z]), start);
    if (!touch && !halban) await p.evaluate(() => {
      const a = __p1;
      for (const [x, z, hour] of [[-14, -16, 11], [-748, 683, 11], [-14, -16, 20]]) {
        a.world.time(hour, 1);
        a.mover.reset(x, z, 0);
        a.stream.settle(x, z);
        a.sim(15);
        a.shops.settle(a.camera.position);
        a.shine(1);
        a.draw();
        if (a.renderer.getContext().isContextLost()) throw Error('WebGL context lost');
      }
    });
    assert.deepEqual(errors, []);
    console.log('PASS', halban ? 'Halban' : 'Bella', width, height, touch ? 'touch' : halban ? 'keyboard' : 'keyboard and district changes');
  } finally { await p.close(); }
}
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist',
    ...(metal ? ['--use-angle=metal'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])] });
  try {
    for (const start of [false, true]) {
      await check(b, 960, 540, false, start);
      await check(b, 390, 844, true, start);
      await check(b, 844, 390, true, start);
    }
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
