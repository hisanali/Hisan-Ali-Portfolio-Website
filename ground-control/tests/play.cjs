// Browser play test for the Phase 03 art pass 1.  node ground-control/tests/play.cjs [screenshot-dir]
// Starts tools/serve.mjs (Brotli, like production), plays on a desktop and a phone profile, and writes
// measurements/phase-03.json. Needs Playwright with Chromium.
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
      await page.goto(`http://127.0.0.1:${port}/?q=${name === 'mobile' ? 'low' : 'medium'}&post=0`);
      await page.waitForFunction(() => window.__gc && window.__gc.metrics.control > 0, null, { timeout: 60000 });
      await page.waitForFunction(() => window.__gc.metrics.chunks.people > 0, null, { timeout: 120000 }); await sleep(1500);
      const m = await gc(() => ({ ...window.__gc.metrics, tier: window.__gc.tier }));
      const run = out.runs[name] = { network: net ? '25 Mbit/s down, 40 ms latency' : 'local, unthrottled', tier: m.tier, firstFrameS: +(m.firstFrame / 1000).toFixed(2), timeToControlS: +(m.control / 1000).toFixed(2),
        criticalBytes: m.criticalBytes, streamedBytes: m.streamedBytes, requests: m.requests, triangles: m.triangles, drawCalls: m.calls, chunkTriangles: m.chunks, softwareRendererFps: +m.fps.toFixed(1), physicsMsPerFrame: +m.physicsMs.toFixed(3) };
      await shot('1-crew-room');
      if (name === 'desktop-25mbit') { await ctx.close(); continue; }

      const at = (x, z, yaw) => page.evaluate(([x, z, yaw]) => { const p = window.__gc.player; p.x = x; p.z = z; if (yaw !== undefined) p.yaw = yaw; }, [x, z, yaw]);
      const press = async k => { await page.keyboard.press(k); await sleep(350); };
      if (name === 'desktop') {
        // walls: run west into the furniture, the walker must stop against it
        await page.keyboard.down('ShiftLeft'); await page.keyboard.down('KeyA'); const west = await settle(() => window.__gc.player.x); await page.keyboard.up('KeyA');
        assert.ok(west > 58.4 && west < 61, `stopped at the lockers, x=${west}`); run.wallStopX = +west.toFixed(2);
        // step 1: the crew door stays shut until the kit is taken
        await at(70, -328.6); await page.keyboard.down('KeyW'); const held = await settle(() => window.__gc.player.z); await page.keyboard.up('KeyW'); assert.ok(held > -330, 'door is shut without the kit');
        await at(76.2, -322.5); await sleep(300); await press('KeyE'); assert.equal(await gc(() => window.__gc.mission.step), 2); await sleep(1500);
        // step 2: out through the crew door and over the crossing
        await at(70, -327); await page.keyboard.down('KeyW'); await page.waitForFunction(() => window.__gc.player.z < -342, null, { timeout: 240000 }); await page.keyboard.up('KeyW'); await page.keyboard.up('ShiftLeft');
        const p = await gc(() => ({ ...window.__gc.player })); assert.ok(p.x > 69.2 && p.x < 70.8, 'left by the crew door'); run.leftByDoorX = +p.x.toFixed(2);
        assert.equal(await gc(() => window.__gc.mission.step), 3); assert.equal(await gc(() => window.__gc.mission.penalties.length), 0, 'used the crossing'); await shot('2-at-the-bays');
        // step 3: the seat is locked until the four checks are done and the charger is unplugged
        await at(67.5, -347); await press('KeyE'); assert.ok(!(await gc(() => window.__gc.player.driving)), 'seat locked before the walk-round');
        for (let i = 0; i < 4; i++) { const c = await gc(() => window.__gc.mission.checkPoints(window.__gc.car).find(c => !c.done)); if (!c) break; await at(c.x + (c.x < 65.5 ? -0.5 : c.x > 66.5 ? 0.5 : 0), c.z + (Math.abs(c.x - 66) < 0.5 ? (c.z > -347 ? 0.5 : -0.5) : 0)); await sleep(250); if (i === 0) await shot('3-walk-round'); await press('KeyE'); }
        assert.equal(await gc(() => window.__gc.mission.checks.size), 4); await at(67, -351.6); await sleep(250); await press('KeyE'); assert.ok(await gc(() => window.__gc.mission.unplugged), 'unplugged');
        await at(67.5, -347); await sleep(250); await press('KeyE'); assert.ok(await gc(() => window.__gc.player.driving), 'seated'); assert.equal(await gc(() => window.__gc.mission.step), 4);
        // drive south out of bay B2, hold the pedal across the road, and meet the facade: a clean stop and a collision penalty
        await page.keyboard.down('KeyW'); await page.waitForFunction(() => window.__gc.car.v === 0 && window.__gc.car.z > -340, null, { timeout: 240000 }); await page.keyboard.up('KeyW');
        const hit = await gc(() => ({ ...window.__gc.car })); assert.ok(hit.z < -330 - 1.5, `stopped at the facade, z=${hit.z}`); run.vehicleStoppedAtFacadeZ = +hit.z.toFixed(2);
        assert.ok(await gc(() => window.__gc.mission.penalties.some(p => p.why === 'Collision')), 'collision is penalised');
        // step 4: place the tractor on the drawbar and couple
        await gc(() => { Object.assign(window.__gc.car, { x: 93.7, z: -329.7, heading: Math.PI / 6, v: 0, steer: 0 }); }); await sleep(500); await shot('4-at-the-drawbar');
        await press('KeyE'); assert.ok(await gc(() => window.__gc.mission.coupled), 'coupled'); assert.equal(await gc(() => window.__gc.mission.step), 5);
        // step 5: tow out, the carts follow on their drawbars
        const c0 = await gc(() => window.__gc.carts.map(c => c.x)); await page.keyboard.down('KeyW'); await page.waitForFunction(() => window.__gc.car.z < -333.5, null, { timeout: 240000 }); await page.keyboard.up('KeyW');
        await page.keyboard.down('Space'); await settle(() => window.__gc.car.z); await page.keyboard.up('Space'); const c1 = await gc(() => window.__gc.carts.map(c => c.x)); assert.ok(c1.every((x, i) => x > c0[i] + 1), 'all three carts moved'); await shot('5-towing');
        await press('KeyT'); await sleep(400); await shot('6-tablet'); assert.ok(await page.locator('#tablet').isVisible()); await press('KeyT');
        // steps 6 to 8 from placed starts: lane, turn, park on the line with the assist
        await gc(() => window.__gc.jump(7)); await sleep(500); await shot('7-behind-the-tail');
        await gc(() => window.__gc.jump(8)); await sleep(300); await press('KeyC'); await press('KeyC'); assert.equal(await gc(() => window.__gc.camMode), 2);
        await gc(() => { const g = window.__gc; g.pilot = () => { const r = g.mission.reading(g.car); return r.stop > -0.12 ? { brake: true } : { throttle: g.car.v < Math.min(1.1, 0.3 - r.stop) ? 0.6 : 0, brake: g.car.v > 1.3 }; }; });
        await page.waitForFunction(() => window.__gc.car.v === 0 && window.__gc.mission.reading(window.__gc.car).stop > -0.3, null, { timeout: 300000 }); await sleep(600); await shot('8-parking-assist');
        assert.ok(await page.locator('#assist').isVisible()); await gc(() => { window.__gc.pilot = null; }); await press('KeyE');
        const res = await gc(() => window.__gc.mission.result); assert.ok(res && res.reading && Math.abs(res.reading.stop) <= 0.3, 'parked inside tolerance'); run.parkReading = res.reading; run.score = res.total;
        await sleep(1500); assert.ok(await page.locator('#result').isVisible()); await shot('9-result');
      } else {
        // phone: the stick walks, Use takes the kit, the Tablet button opens the task list
        const s = await page.locator('.stick').boundingBox(), cx = s.x + s.width / 2, cy = s.y + s.height / 2, cdp = await ctx.newCDPSession(page);
        const z0 = await gc(() => window.__gc.player.z);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy, id: 1 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx, y: cy - 30, id: 1 }] }); await page.waitForFunction(z => window.__gc.player.z < z - 1.2, z0, { timeout: 30000 });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        const z1 = await gc(() => window.__gc.player.z); assert.ok(z1 < z0 - 1, `stick walks north, ${z0} to ${z1}`); run.stickWalkedM = +(z0 - z1).toFixed(2);
        await at(76.2, -322.5, 0.5 * Math.PI); await sleep(400); await shot('2-kit'); await page.locator('.tb.use').tap(); await sleep(400); assert.ok(await gc(() => window.__gc.mission.kit), 'kit taken by touch');
        await page.locator('#tab-toggle').tap(); await sleep(400); assert.ok(await page.locator('#tablet').isVisible()); await shot('3-tablet'); await page.locator('#tab-toggle').tap();
        await gc(() => window.__gc.jump(8)); await sleep(600); await shot('4-parking');
      }
      await ctx.close();
    }
    assert.deepEqual(errors, []);
    fs.mkdirSync(path.join(root, 'measurements'), { recursive: true });
    fs.writeFileSync(path.join(root, 'measurements/phase-03.json'), JSON.stringify(out, null, 1) + '\n');
    console.log(JSON.stringify(out, null, 1));
  } finally { await browser.close(); server.kill(); }
})().catch(e => { console.error(e); process.exit(1); });
