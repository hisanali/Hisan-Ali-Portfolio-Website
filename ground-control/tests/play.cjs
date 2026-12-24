// Browser play test for the Phase 01 grey-box.  node ground-control/tests/play.cjs [screenshot-dir]
// Starts tools/serve.mjs (Brotli, like production), plays on a desktop and a phone profile, and writes
// measurements/phase-01.json. Needs Playwright with Chromium.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs'), assert = require('assert');
const root = path.join(__dirname, '..'), shots = process.argv[2], port = 4300 + Math.floor(Math.random() * 500);

(async () => {
  const server = spawn(process.execPath, [path.join(root, 'tools/serve.mjs'), String(port)], { stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise(r => server.stdout.once('data', r));
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const out = { note: 'Written by tests/play.cjs. Headless Chromium with a software renderer on a shared container: transfer sizes and behaviour are valid, frame rate is not a device measurement.', date: new Date().toISOString().slice(0, 10), runs: {} }, errors = [];
  try {
    for (const [name, opts, net] of [
      ['desktop', { viewport: { width: 1440, height: 900 } }, null],
      ['desktop-25mbit', { viewport: { width: 1440, height: 900 } }, { downloadThroughput: 25e6 / 8, uploadThroughput: 5e6 / 8, latency: 40 }],
      ['mobile', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, { downloadThroughput: 25e6 / 8, uploadThroughput: 5e6 / 8, latency: 40 }]]) {
      const ctx = await browser.newContext(opts), page = await ctx.newPage();
      page.on('pageerror', e => errors.push(`${name}: ${e.message}`)); page.on('console', m => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
      if (net) { const cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, ...net }); }
      const shot = async tag => { if (shots) await page.screenshot({ path: path.join(shots, `${name}-${tag}.png`) }); };
      const gc = fn => page.evaluate(fn), sleep = ms => page.waitForTimeout(ms);
      const settle = async read => { let a = await gc(read); for (let i = 0; i < 80; i++) { await sleep(700); const b = await gc(read); if (Math.abs(b - a) < 1e-4) return b; a = b; } throw new Error('never settled'); };
      await page.goto(`http://127.0.0.1:${port}/?q=${name === 'mobile' ? 'low' : 'medium'}`);
      await page.waitForFunction(() => window.__gc && window.__gc.metrics.control > 0, null, { timeout: 60000 });
      await page.waitForFunction(() => window.__gc.metrics.chunks.far > 0, null, { timeout: 60000 }); await sleep(1500);
      const m = await gc(() => ({ ...window.__gc.metrics, tier: window.__gc.tier }));
      const run = out.runs[name] = { network: net ? '25 Mbit/s down, 40 ms latency' : 'local, unthrottled', tier: m.tier, firstFrameS: +(m.firstFrame / 1000).toFixed(2), timeToControlS: +(m.control / 1000).toFixed(2),
        criticalBytes: m.criticalBytes, streamedBytes: m.streamedBytes, requests: m.requests, triangles: m.triangles, drawCalls: m.calls, chunkTriangles: m.chunks, softwareRendererFps: +m.fps.toFixed(1) };
      await shot('1-crew-room');
      if (name === 'desktop-25mbit') { await ctx.close(); continue; }

      if (name === 'desktop') {
        // walls: run west into the lockers, the walker must stop against them
        await page.keyboard.down('ShiftLeft'); await page.keyboard.down('KeyA'); const west = await settle(() => window.__gc.player.x); await page.keyboard.up('KeyA');
        assert.ok(west > 58.4 && west < 61, `stopped at the lockers, x=${west}`); run.wallStopX = +west.toFixed(2);
        // back to the door line, then out through the crew door and over the crossing
        await gc(() => { window.__gc.player.x = 70; window.__gc.player.z = -322; });
        await page.keyboard.down('KeyW'); await page.waitForFunction(() => window.__gc.player.z < -333, null, { timeout: 30000 }); await page.keyboard.up('KeyW'); await page.keyboard.up('ShiftLeft');
        const p = await gc(() => ({ ...window.__gc.player })); assert.ok(p.x > 69.2 && p.x < 70.8, 'left by the crew door'); run.leftByDoorX = +p.x.toFixed(2); await shot('2-outside');
        // a closed facade: walking back at the wall beside the door does not get through
        await gc(() => { window.__gc.player.x = 74; window.__gc.player.z = -331.5; window.__gc.player.yaw = Math.PI; });
        await page.keyboard.down('KeyW'); const wz = await settle(() => window.__gc.player.z); await page.keyboard.up('KeyW');
        assert.ok(wz > -331.4 && wz < -330.4, 'facade is solid');
        // take the seat of T-07
        await gc(() => { window.__gc.player.x = 67.5; window.__gc.player.z = -347; }); await sleep(200); await shot('3-at-tractor');
        await page.keyboard.press('KeyE'); await sleep(300); assert.ok(await gc(() => window.__gc.player.driving), 'seated'); await shot('4-chase');
        // drive south out of bay B2, hold the pedal across the road, and meet the facade
        await page.keyboard.down('KeyW'); await page.waitForFunction(() => window.__gc.car.z > -346, null, { timeout: 30000 }); const moving = await gc(() => ({ ...window.__gc.car })); assert.ok(moving.z > -346.5 && moving.v > 0.5, 'moves off');
        await page.waitForFunction(() => window.__gc.car.v === 0 && window.__gc.car.z > -340, null, { timeout: 30000 }); await page.keyboard.up('KeyW');
        const hit = await gc(() => ({ ...window.__gc.car })); assert.ok(hit.z < -330 - 1.5, `stopped at the facade, z=${hit.z}`); run.vehicleStoppedAtFacadeZ = +hit.z.toFixed(2);
        // reverse, brake, cameras, step off
        await page.keyboard.down('KeyS'); await page.waitForFunction(z => window.__gc.car.z < z - 1.5, hit.z, { timeout: 30000 }); await page.keyboard.up('KeyS'); await page.keyboard.down('Space'); await settle(() => window.__gc.car.z); await page.keyboard.up('Space');
        const back = await gc(() => ({ ...window.__gc.car })); assert.ok(back.z < hit.z - 0.5 && back.v === 0, 'reversed and held');
        await page.keyboard.press('KeyC'); await sleep(300); assert.equal(await gc(() => window.__gc.camMode), 1); await shot('5-seat');
        await page.keyboard.press('KeyC'); await sleep(200); await page.keyboard.press('KeyE'); await sleep(300); assert.ok(!(await gc(() => window.__gc.player.driving)), 'stepped off');
        // placed views for the visual check against the Phase 00 sheets
        await gc(() => { const g = window.__gc; Object.assign(g.car, { x: 113.2, z: -372, heading: 0, v: 0 }); g.player.x = 104; g.player.z = -410; g.player.yaw = 0.82 * Math.PI; }); await sleep(600); await shot('6-stand-from-northwest');
        await gc(() => { const g = window.__gc; g.player.x = 150; g.player.z = -372; g.player.yaw = 1.5 * Math.PI; }); await sleep(600); await shot('7-under-the-bridge');
        await gc(() => { const g = window.__gc; Object.assign(g.car, { x: 127.8, z: -390, heading: Math.PI, v: 0 }); g.player.x = 126.4; g.player.z = -390; }); await sleep(200);
        await page.keyboard.press('KeyE'); await sleep(300); await page.keyboard.press('KeyC'); await page.keyboard.press('KeyC'); await sleep(400); assert.equal(await gc(() => window.__gc.camMode), 2); await shot('8-parking-overhead');
      } else {
        // phone: the stick walks, Use takes the seat
        const s = await page.locator('.stick').boundingBox(), cx = s.x + s.width / 2, cy = s.y + s.height / 2, cdp = await ctx.newCDPSession(page);
        const z0 = await gc(() => window.__gc.player.z);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy, id: 1 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx, y: cy - 30, id: 1 }] }); await page.waitForFunction(z => window.__gc.player.z < z - 1.2, z0, { timeout: 30000 });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        const z1 = await gc(() => window.__gc.player.z); assert.ok(z1 < z0 - 1, `stick walks north, ${z0} to ${z1}`); run.stickWalkedM = +(z0 - z1).toFixed(2);
        await gc(() => { window.__gc.player.x = 67.5; window.__gc.player.z = -347; window.__gc.player.yaw = 0.6 * Math.PI; }); await sleep(300);
        await page.locator('.tb.use').tap(); await sleep(400); assert.ok(await gc(() => window.__gc.player.driving), 'seated by touch'); await shot('2-driving');
      }
      await ctx.close();
    }
    assert.deepEqual(errors, []);
    fs.mkdirSync(path.join(root, 'measurements'), { recursive: true });
    fs.writeFileSync(path.join(root, 'measurements/phase-01.json'), JSON.stringify(out, null, 1) + '\n');
    console.log(JSON.stringify(out, null, 1));
  } finally { await browser.close(); server.kill(); }
})().catch(e => { console.error(e); process.exit(1); });
