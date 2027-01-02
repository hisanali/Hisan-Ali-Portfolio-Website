// Driving in the new city: every kind of vehicle can be taken, its door is opened, got through and shut,
// a knock never holds a car, people skip aside, and friends see what somebody drives. Needs the game
// (npm run dev), and for `friends` the room server (npm run dev:rooms). `node scripts/drivetest.mjs doors`: one part.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright-core')); }
const BASE = process.env.BASE_URL ?? process.env.ES_URL ?? 'http://localhost:5183/', only = process.argv.slice(2);
const launch = () => chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let failed = 0; const errors = [];
const check = (ok, text) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); };
const open = async (query, look = { viewport: { width: 640, height: 360 } }, browser = undefined) => {
  const b = browser ?? await launch(), page = await (await b.newContext(look)).newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('hisan-cookie-choice', 'essential'));
  await page.goto(BASE + '?world=valley&fresh&day' + query, { timeout: 120_000 });
  await page.waitForFunction(() => window.__valley?.frames?.count > 1, undefined, { timeout: 100_000 });
  await page.evaluate(() => {
    // The test turns the clock itself, so a slow machine sees just what a fast one does.
    window.requestAnimationFrame = () => 0; const v = window.__valley, P = v.player;
    window.step = s => { for (let i = 0; i < Math.round(s * 60); i++) v.advance(1 / 60); };
    window.beside = (c, u, w) => { const s = Math.sin(c.rot), k = Math.cos(c.rot); P.x = c.x + k * u + s * w; P.z = c.z - s * u + k * w; P.y = v.terrain.ground(P.x, P.z); v.settle(); };
  });
  return { page, close: () => b.close() };
};
/** Real fingers, a car to sit in, and a long straight road with nobody else on it. */
async function atTheWheel(width, height, drive) {
  const { page, close } = await open('&quiet&view=behind', { viewport: { width, height }, hasTouch: true, isMobile: true });
  const cdp = await page.context().newCDPSession(page), held = new Map(), send = type => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...held].map(([id, p]) => ({ id, ...p })) });
  const down = (id, p) => { held.set(id, p); return send('touchStart'); }, move = (id, p) => { held.set(id, p); return send('touchMove'); }, up = id => { const p = held.get(id); held.delete(id); return cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ id, ...p }] }); };
  const go = s => page.evaluate(t => { const c = __valley.car; go60(t); return { v: c.speed, rot: c.rot, x: c.x, z: c.z, yaw: __valley.stage.yaw }; }, s);
  const mid = q => page.evaluate(k => { const r = document.querySelector(k).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, r: r.width / 2 }; }, q), turned = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), at = `${width}×${height}`;
  await page.evaluate(d => { const v = __valley; v.shops.save.settings.drive = d; beside(v.car, 2.1, -0.4); step(0.1); v.useVehicle(); step(6); window.go60 = s => { for (let i = 0; i < Math.round(s * 60); i++) { v.advance(1 / 60); v.stage.followBehind(v.player, 1 / 60, []); } };
    // A long straight piece of road, with nobody else on it.
    const c = v.car; let best; v.obstacles = () => []; v.traffic.boxes = () => [];
    for (const e of v.net.edges) if (e.spec.speed && e.kind !== 'path') for (let s = 8; s + 70 < e.length; s += 10) { const p = v.net.frame(e, s), q = v.net.frame(e, s + 60), m = v.net.frame(e, s + 30), bend = 2 - p.tx * q.tx - p.tz * q.tz - (p.tx * m.tx + p.tz * m.tz - 1) + Math.abs(p.y - q.y) * 0.02; if (!best || bend < best.bend) best = { bend, p }; }
    window.again = v0 => { const was = c.speed; c.put(best.p.x, best.p.z, Math.atan2(best.p.tx, best.p.tz)); c.speed = v0 ?? was; c.seat(v.player); }; again(0); go60(0.3); v.draw(1 / 60, 16); }, drive);
  /** Which of these buttons and signs lie on top of each other or off the screen. */
  const clash = list => page.evaluate(names => { const box = names.map(q => [q, document.querySelector(q)?.getBoundingClientRect()]).filter(([, r]) => r?.width), hits = [];
    for (let i = 0; i < box.length; i++) for (let j = i + 1; j < box.length; j++) { const [a, p] = box[i], [b, q] = box[j]; if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) hits.push(a + b); }
    return { n: box.length, hits, off: box.filter(([, r]) => r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight).map(b => b[0]) }; }, list);
  return { page, close, down, move, up, go, mid, turned, at, clash };
}

const parts = {
  async doors() {
    const { page, close } = await open('&quiet');
    const r = await page.evaluate(() => {
      const v = __valley, P = v.player, c = v.car, out = { wide: 0, step: 0, order: [] }; beside(c, -2.2, -0.8); step(0.1); out.label = v.handyLabel; v.useVehicle();
      let t = 0, last = { x: P.x, z: P.z }, say = s => out.order.at(-1) !== s && out.order.push(s); out.started = !!v.boarding && !c.driving;
      while (v.boarding && t < 12) { step(1 / 60); t += 1 / 60; const o = Math.abs(c.ajar ?? 0); out.wide = Math.max(out.wide, o); if (!P.carSeat) out.step = Math.max(out.step, Math.hypot(P.x - last.x, P.z - last.z)); last = { x: P.x, z: P.z }; if (P.carSeat) say(o > 0.05 ? 'in, open' : 'in, shut'); }
      out.time = t; out.seat = P.carSeat; out.driving = c.driving; step(0.3); v.useVehicle(); t = 0; while (v.boarding && t < 12) { step(1 / 60); t += 1 / 60; }
      out.off = t; out.out = !P.carSeat && !c.driving; out.near = Math.hypot(P.x - c.x, P.z - c.z); return out;
    });
    check(r.label === 'Drive' && r.started && r.time > 1.8 && r.time < 6 && r.seat && r.driving, `getting in takes the time it takes: door, step in, sit, shut (${r.time.toFixed(1)} s)`);
    check(r.wide > 0.8, `the door swings all the way open (${(r.wide * 100).toFixed(0)}%)`);
    check(r.step < 0.12, `nobody appears in the seat: the longest single move is ${r.step.toFixed(3)} m`);
    check(r.out && r.off > 1.2 && r.off < 6 && r.near < 2.6, `getting out is done the same way (${r.off.toFixed(1)} s, ${r.near.toFixed(1)} m from the car)`);
    await close();
  },
  /** In by the passenger's side, and across to the wheel inside; every kind that has a door there. */
  async sides() {
    const { page, close } = await open('&quiet');
    const r = await page.evaluate(() => {
      const v = __valley, P = v.player, kinds = ['car', 'saloon', 'pickup', 'van', 'truck', 'engine', 'ambulance', 'bubble', 'estate', 'coupe', 'offroad', 'limousine', 'camper', 'buggy', 'baron', 'fellrunner', 'grandee', 'solenne', 'drover', 'falchion', 'halcyon', 'larkspur'], out = [], home = v.car, spot = { x: home.x, z: home.z, rot: home.rot };
      const Car = home.constructor, local = c => (P.x - c.x) * Math.cos(c.rot) - (P.z - c.z) * Math.sin(c.rot);
      for (const kind of kinds) {
        const c = kind === 'car' ? home : new Car(v.net, v.terrain, v.scenery.solids, 0xc8553d, kind); if (c !== home) { home.put(spot.x + 60, spot.z + 60, 0); v.borrowed.push(c); v.stage.scene.add(c.mesh); }
        c.put(spot.x, spot.z, spot.rot);
        const go = () => { const a = { side: v.boarding?.side, t: 0, step: 0, far: 0, slid: 0, open: 0 }; let last = { x: P.x, y: P.y, z: P.z }; while (v.boarding && a.t < 12) { step(1 / 60); a.t += 1 / 60; if (!v.boarding) break; a.step = Math.max(a.step, Math.hypot(P.x - last.x, P.y - last.y, P.z - last.z)); last = { x: P.x, y: P.y, z: P.z }; const u = local(c), o = Math.abs(c.ajar ?? 0); if (o < 0.02 && P.sitIn?.k === 1 && Math.abs(u) < 0.25) a.slid++; if (o > 0.05) a.open = Math.max(a.open, u < 0 ? 1 : 0); } a.end = local(c); return a; };
        beside(c, c.spec.hw + 1.2, c.spec.door.z0); step(0.1); v.getIn(c); const a = go(); a.seat = P.carSeat; a.driving = c.driving; step(0.3);
        const way = v.doorway; v.doorway = () => 1; v.getOut(c); v.doorway = way; const b = go(); b.out = !P.carSeat && !c.driving;
        beside(c, -c.spec.hw - 1.2, c.spec.door.z0); step(0.1); v.getIn(c); const n = go(); v.getOut(c); go(); out.push({ kind, a, b, n: { side: n.side, t: n.t } });
        if (c !== home) { v.borrowed.splice(v.borrowed.indexOf(c), 1); c.mesh.removeFromParent(); }
      }
      return out;
    });
    for (const { kind, a, b, n } of r) {
      check(a.side === 1 && a.slid > 3 && !a.open && a.driving && a.seat === 'driver', `${kind}: in by the far door, door shut, then across to the wheel (${a.t.toFixed(1)} s, ${a.slid} frames over the middle)`);
      check(a.step < 0.12 && b.step < 0.13, `${kind}: never jumps (${a.step.toFixed(3)} m in, ${b.step.toFixed(3)} m out)`);
      check(b.out && b.slid > 3 && b.end > 0.9, `${kind}: out by the far door goes back across first (${b.t.toFixed(1)} s)`);
      check(n.side === -1 && n.t < a.t, `${kind}: from the driver's side it is the driver's door (${n.t.toFixed(1)} s)`);
    }
    await close();
  },
  /** Running with a thumb: a real tap and a real drag, in both positions of the phone. */
  async run() {
    const { page, close } = await open('&quiet', { viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true });
    for (const [width, height] of [[740, 360], [360, 740]]) {
      await page.setViewportSize({ width, height }); await page.evaluate(() => step(0.1));
      const cdp = await page.context().newCDPSession(page), at = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 90, y, id: 1 }] });
      const pace = () => page.evaluate(() => { const P = __valley.player, p = { x: P.x, z: P.z }; step(0.8); return { v: Math.hypot(P.vx, P.vz), blend: P.runBlend }; });
      const drag = async () => { await at('touchStart', height - 90); await at('touchMove', height - 130); await page.waitForTimeout(120); const r = await pace(); await at('touchEnd'); return r; };
      const walk = await drag(); await page.locator('.vl-run').tap(); const run = await drag(), stop = await pace(); await page.locator('.vl-run').tap(); const again = await drag();
      check(walk.v > 1 && run.v > 4.5 && run.blend > 0.8 && stop.v < 0.2 && again.v < 2.1, `${width}×${height}: Run goes ${run.v.toFixed(1)} m/s against ${walk.v.toFixed(1)} walking, stops with the thumb, and turns off (${[run.blend, stop.v, again.v].map(n => n.toFixed(2))})`);
      const clash = await page.evaluate(() => { const r = document.querySelector('.vl-run').getBoundingClientRect(); return [...document.querySelectorAll('.vl button, .vl-stick')].filter(e => { const q = e.getBoundingClientRect(); return !e.classList.contains('vl-run') && q.width && getComputedStyle(e).visibility !== 'hidden' && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; }).map(e => e.className); });
      check(!clash.length, `${width}×${height}: the Run button covers nothing ${clash}`);
    }
    await page.evaluate(() => { const v = __valley; beside(v.car, 2.1, -0.4); step(0.1); v.useVehicle(); }); 
    check(await page.evaluate(() => { step(5); __valley.draw(1 / 60, 16); return document.querySelector('.vl-run').hidden && __valley.car.driving; }), 'Run steps aside at the wheel');
    await close();
  },
  /** The steering wheel and the pedals, with real fingers: two thumbs at once, on a phone and on a tablet. */
  async wheel() {
    for (const [width, height] of [[844, 390], [667, 330], [1180, 820]]) {
      const { page, close, down, move, up, go, mid, turned, at } = await atTheWheel(width, height, 'wheel');
      const seen = await page.evaluate(() => { const on = q => !!document.querySelector(q)?.getClientRects().length, list = ['.vl-place', '.vl-mini', '.vl-corner', '.vl-helm', '.vl-stop', '.vl-gas', '.vl-speed', '.vl-car', '.goal'], box = list.map(q => [q, document.querySelector(q)?.getBoundingClientRect()]).filter(([, r]) => r?.width), hits = [];
        for (let i = 0; i < box.length; i++) for (let j = i + 1; j < box.length; j++) { const [a, p] = box[i], [b, q] = box[j]; if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) hits.push(a + b); }
        const off = box.filter(([, r]) => r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight).map(b => b[0]); return { on: on('.vl-helm') && on('.vl-gas') && on('.vl-stop'), old: on('.vl-brake') || on('.vl-stick') || on('.vl-horn'), hits, off }; });
      check(seen.on && !seen.old && !seen.hits.length && !seen.off.length, `${at}: wheel and pedals are there without asking, nothing overlaps ${seen.hits} ${seen.off}`);
      const big = await page.evaluate(() => { const r = q => document.querySelector(q)?.getBoundingClientRect(), box = ['.vl-helm', '.vl-gas', '.vl-stop', '.vl-speed', '.vl-view', '.vl-car'].map(r), hits = box.some((a, i) => box.some((b, j) => i < j && a?.width && b?.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)); return { wheel: box[0].width, gas: box[1].width, hits }; });
      check(!big.hits && big.wheel >= (width > 1000 ? 185 : 110) && big.wheel <= 220 && big.gas >= (width > 1000 ? 110 : 60), `${at}: the wheel is ${big.wheel.toFixed(0)} px across and the accelerator ${big.gas.toFixed(0)}, clear of the other buttons`);
      const w = await mid('.vl-helm'), gas = await mid('.vl-gas'), stop = await mid('.vl-stop'), rim = a => ({ x: w.x + Math.sin(a) * w.r * 0.85, y: w.y - Math.cos(a) * w.r * 0.85 });
      await down(1, gas); const a = await go(1.6); check(a.v > 6, `${at}: the accelerator goes (${a.v.toFixed(1)} m/s)`);
      await down(2, rim(-0.6)); for (const t of [-0.2, 0.2, 0.6]) await move(2, rim(t)); const b = await go(0.7); check(turned(a.rot, b.rot) < -0.15 && b.v > 5, `${at}: both thumbs at once, right goes right (${turned(a.rot, b.rot).toFixed(2)})`);
      for (const t of [0.2, -0.2, -0.6, -1, -1.4, -1.8]) await move(2, rim(t)); const c = await go(0.7); check(turned(b.rot, c.rot) > 0.15, `${at}: left goes left (${turned(b.rot, c.rot).toFixed(2)})`);
      await up(2); await page.evaluate(() => again()); const d0 = await go(1), d = await go(0.5); check(Math.abs(turned(d0.rot, d.rot)) < 0.02 && await page.evaluate(() => __valley.input.pedals.steer === 0), `${at}: let go, the wheel comes back to the middle and the car runs straight (${turned(d0.rot, d.rot).toFixed(3)}, ${await page.evaluate(() => [__valley.input.pedals.steer, __valley.car.steering, __valley.car.speed].map(n => n.toFixed(3)))})`);
      check(Math.abs(turned(d.yaw, d.rot + Math.PI)) < 0.35, `${at}: the view stays behind the car (${turned(d.yaw, d.rot + Math.PI).toFixed(2)})`);
      await page.evaluate(() => again()); await up(1); const e = await go(0.5); check(e.v > d.v * 0.6 && e.v < d.v, `${at}: off the pedal it rolls on, slowing (${d.v.toFixed(1)} to ${e.v.toFixed(1)})`);
      await page.evaluate(() => again(0)); await down(1, gas); await go(0.8); await move(1, stop); const f = await go(0.15), lit = await page.evaluate(() => __valley.car.braking); await go(1); const g = await go(1.2); check(lit && f.v > 0 && g.v < -1, `${at}: one thumb slides over to the brake: it stops, then backs up (${g.v.toFixed(1)})`);
      await up(1); const side = async to => { await down(2, rim(-1.2)); for (let i = 1; i <= 6; i++) await move(2, rim(-1.2 + to * i / 6 * 90 / (w.r * 0.85))); await page.waitForTimeout(150); const k = await page.evaluate(() => { step(1 / 30); return __valley.input.pedals.steer; }); await up(2); await go(1); return k; }, full = [await side(1), await side(-1)];
      if (process.env.SHOT && width > 1000) { await page.evaluate(() => __valley.draw(1 / 60, 16)); await page.screenshot({ path: process.env.SHOT }); }
      check(full[0] > 0.97 && full[1] < -0.97, `${at}: a thumb's width of movement, 90 px, turns the wheel all the way (${full.map(n => n.toFixed(2))})`);
      await go(3); await page.evaluate(() => __valley.draw(1 / 60, 16)); const honk = await page.evaluate(() => __valley.honked); await down(3, { x: w.x, y: w.y }); await up(3); check(await page.evaluate(h => __valley.honked > h, honk), `${at}: the middle of the wheel is the horn`);
      const yaw = (await go(0.1)).yaw; await down(4, { x: width * 0.5, y: height * 0.45 }); for (let i = 1; i < 6; i++) await move(4, { x: width * 0.5 - i * 14, y: height * 0.45 }); const look = await go(0.6); await up(4); check(Math.abs(turned(yaw, look.yaw)) > 0.2 && Math.abs(look.v) < 0.3, `${at}: a drag on the picture looks round and drives nothing`);
      await page.evaluate(() => { __valley.shops.setDrive('stick'); step(0.1); __valley.draw(1 / 60, 16); }); check(await page.evaluate(() => !document.querySelector('.vl-helm').getClientRects().length && !!document.querySelector('.vl-brake').getClientRects().length), `${at}: the thumb drag is still there in Settings`);
      await page.evaluate(() => { __valley.shops.setDrive('wheel'); step(0.1); __valley.useVehicle(); step(6); __valley.draw(1 / 60, 16); }); check(await page.evaluate(() => !__valley.player.carSeat && !document.querySelector('.vl-helm').getClientRects().length && !__valley.input.pedals), `${at}: on foot they are gone`);
      await close();
    }
  },
  /** The same with the four arrows, chosen in Settings: steering eases in, one thumb rolls from side to side, and both pedals work as before. */
  async arrows() {
    for (const [width, height] of [[844, 390], [667, 330], [1180, 820]]) {
      const { page, close, down, move, up, go, mid, turned, at, clash } = await atTheWheel(width, height, 'arrows');
      const seen = await clash(['.vl-place', '.vl-mini', '.vl-corner', '.vl-left', '.vl-right', '.vl-toot', '.vl-stop', '.vl-gas', '.vl-speed', '.vl-car', '.goal']);
      check(seen.n >= 9 && !seen.hits.length && !seen.off.length && await page.evaluate(() => !document.querySelector('.vl-helm').getClientRects().length && !document.querySelector('.vl-brake').getClientRects().length), `${at}: four arrows and the horn, no wheel, nothing overlaps ${seen.hits} ${seen.off}`);
      if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}-${width}.png` });
      const left = await mid('.vl-left'), right = await mid('.vl-right'), gas = await mid('.vl-gas'), stop = await mid('.vl-stop'), steer = () => page.evaluate(() => __valley.input.pedals.steer);
      await down(1, gas); const a = await go(1.6); check(a.v > 6, `${at}: the green arrow goes (${a.v.toFixed(1)} m/s)`);
      await down(2, right); await go(0.1); const early = await steer(); const b = await go(0.6), full = await steer(); check(early > 0.03 && early < 0.6 && full > 0.98, `${at}: a tap steers a little, holding it goes right round (${early.toFixed(2)}, then ${full.toFixed(2)})`);
      check(turned(a.rot, b.rot) < -0.15 && b.v > 5, `${at}: right goes right, both thumbs at once (${turned(a.rot, b.rot).toFixed(2)})`);
      await move(2, left); const c = await go(0.8); check(await steer() < -0.98 && turned(b.rot, c.rot) > 0.1, `${at}: the thumb rolls over to left without lifting (${turned(b.rot, c.rot).toFixed(2)})`);
      await up(2); await page.evaluate(() => again()); const d0 = await go(0.6), d = await go(0.5); check(Math.abs(turned(d0.rot, d.rot)) < 0.02 && await steer() === 0, `${at}: let go, it runs straight`);
      await up(1); await page.evaluate(() => again(0)); await down(1, gas); await go(0.8); await move(1, stop); await go(1.1); const g = await go(1.2); check(g.v < -1, `${at}: the red arrow stops it, then backs up (${g.v.toFixed(1)})`);
      await up(1); await go(3); const honk = await page.evaluate(() => __valley.honked), toot = await mid('.vl-toot'); await down(3, toot); await up(3); check(await page.evaluate(h => __valley.honked > h, honk), `${at}: the horn is above the arrows`);
      const yaw = (await go(0.1)).yaw; await down(4, { x: width * 0.5, y: height * 0.45 }); for (let i = 1; i < 6; i++) await move(4, { x: width * 0.5 - i * 14, y: height * 0.45 }); const look = await go(0.6); await up(4); check(Math.abs(turned(yaw, look.yaw)) > 0.2 && Math.abs(look.v) < 0.3, `${at}: a drag on the picture still looks round`);
      await page.evaluate(() => { __valley.shops.setDrive('wheel'); step(0.1); __valley.draw(1 / 60, 16); }); check(await page.evaluate(() => !!document.querySelector('.vl-helm').getClientRects().length && !document.querySelector('.vl-arrows').getClientRects().length), `${at}: the wheel comes back when it is chosen`);
      await page.evaluate(() => { __valley.shops.setDrive('arrows'); step(0.1); __valley.useVehicle(); step(6); __valley.draw(1 / 60, 16); }); check(await page.evaluate(() => !__valley.player.carSeat && !document.querySelector('.vl-arrows').getClientRects().length && !__valley.input.pedals), `${at}: on foot they are gone`);
      await close();
    }
  },
  /** One of everything on wheels, from wherever it is found. */
  /** The city's cars come in different shapes, and what one gets into is the car one saw. */
  async styles() {
    const { page, close } = await open('');
    const r = await page.evaluate(() => {
      const v = __valley, P = v.player, T = v.traffic, all = () => [...T.cars, ...T.parked].filter(c => c.kind === 'car' && !c.role), seen = {}, rode = []; step(2);
      for (const c of all()) seen[c.style ?? 'saloon'] = (seen[c.style ?? 'saloon'] ?? 0) + 1;
      const drives = new Set(v.borrow.w.gardens.filter(g => g.car && g.parked !== undefined).map(g => g.parked)).size;
      for (const style of Object.keys(seen).filter(k => k !== 'saloon')) for (const c of T.parked.filter(c => c.style === style)) {
        const parts = m => { let n = 0; m.traverse(o => { if (/wheel/.test(o.parent?.name + o.parent?.parent?.name)) n += o.geometry?.index?.count ?? 0; }); return n; }, body = parts(c.mesh); let label;
        for (const [u, w] of [[-2.05, 0.6], [2.05, 0.6], [0, 2.9], [0, -2.9]]) { beside(c, u, w); step(0.05); if (v.ride?.key === c) { label = v.handyLabel; break; } } if (!label) continue;
        v.useVehicle(); let t = 0; while (t++ < 900 && !(v.atWheel?.driving && !v.boarding && !v.waiting)) step(1 / 60);
        const w = v.atWheel; if (!w) continue;
        rode.push({ style, label, kind: w.kind, paint: w.paint === c.color, body: parts(w.mesh) >= body && !!w.cabin /* a modelled car shows its full wheels once one drives it */, top: w.spec.top });
        v.useVehicle(); t = 0; while (t++ < 600 && (v.boarding || P.carSeat)) step(1 / 60); w.mesh.removeFromParent(); v.borrowed.splice(v.borrowed.indexOf(w), 1); break;
      }
      return { seen, drives, rode };
    });
    check(Object.keys(r.seen).length >= 6, `cars on the road and in the car parks come in ${Object.keys(r.seen).length} shapes: ${Object.entries(r.seen).map(e => e.join(' ')).join(', ')}`);
    check(r.drives >= 5, `${r.drives} different cars stand on people's drives`);
    check(r.rode.length >= 3 && r.rode.every(q => q.kind === q.style && q.paint && q.body && /^Drive /.test(q.label)), `what one gets into is the very car that stood there: ${r.rode.map(q => q.label).join(', ')}`);
    await close();
  },
  /** The View button by finger: from behind, from one's own seat, from above; and the seat is left with the car. */
  async inside() {
    const { page, close, down, up, go, mid, at, clash } = await atTheWheel(844, 390, 'wheel');
    const see = async () => { await go(0.6); return page.evaluate(() => { const v = __valley, s = v.stage, c = v.car, e = c.mesh.worldToLocal(s.camera.position.clone()), p = c.cabin.plan;
      v.draw(1 / 60, 16); return { inside: s.inside, chase: s.chase, unseen: !!v.player.unseen, off: Math.hypot(e.x, e.z), roof: p.roof - e.y, dash: e.y - p.dash }; }); };
    const press = async () => { await down(1, await mid('.vl-view')); await up(1); await page.waitForTimeout(150); return see(); };
    const behind = await see(), over = await clash(['.vl-view', '.vl-car', '.vl-gas', '.vl-stop', '.vl-speed', '.vl-helm', '.vl-mini', '.vl-menu', '.goal']), seat = await press(), again = await press();
    check(!behind.inside && behind.chase && behind.off > 3 && over.n > 6 && !over.hits.length && !over.off.length, `${at}: driving starts from behind the car, and the button for the inside is clear of the rest ${over.hits} ${over.off}`);
    check(seat.inside && seat.unseen && seat.off < 1.2 && seat.roof > 0.05 && seat.dash > 0.1, `one tap sits in the driver's seat, ${seat.dash.toFixed(2)} m above the dashboard and ${seat.roof.toFixed(2)} m under the roof`);
    check(!again.inside && !again.unseen && again.chase && again.off > 3, 'another looks from outside again');
    await page.keyboard.press('c'); const key = await see(); await page.keyboard.press('c'); const above = await see(); await page.keyboard.press('c'); const round = await see();
    check(key.inside && !above.inside && !above.chase && round.chase && !round.inside, 'and C goes from behind to inside to above and round again');
    await press(); await page.evaluate(() => { __valley.car.speed = 0; __valley.useVehicle(); }); await go(6);
    const out = await page.evaluate(() => { __valley.draw(1 / 60, 16); return { seat: !!__valley.stage.seat, unseen: !!__valley.player.unseen, far: __valley.stage.camera.position.distanceTo(__valley.player.pos ?? { x: __valley.player.x, y: __valley.player.y, z: __valley.player.z }) }; });
    check(!out.seat && !out.unseen, 'getting out leaves the seat, and the driver is seen whole again');
    await close();
  },
  /** Every vehicle in a car park or at the station, from a few steps behind it or in front of it. */
  async bays() {
    const { page, close } = await open('&quiet');
    const r = await page.evaluate(() => {
      const v = __valley, P = v.player, out = [], all = v.traffic.parked.filter(c => c.off);
      for (const c of all) {
        const kind = v.borrow.kindOf(c), at = c.x.toFixed(0) + ',' + c.z.toFixed(0); let label, far;
        for (const w of [-1, 1]) for (const u of [0, -0.7, 0.7]) { if (label) continue; beside(c, u, w * ((c.box?.hd ?? 2.1) + 2.3)); P.y = c.y ?? P.y; step(0.05); if (v.ride?.key === c) label = v.handyLabel; }
        if (label) {
          v.useVehicle(); let t = 0; while (t++ < 1200 && !(v.atWheel?.driving && !v.boarding && !v.waiting)) step(1 / 60);
          const w = v.atWheel; if (w?.driving) { const x = w.x, z = w.z, old = v.input.update; v.input.update = () => {}; far = 0; for (const y of [1, -1]) { v.input.x = 0; v.input.y = y; step(1.5); far = Math.max(far, Math.hypot(w.x - x, w.z - z)); } v.input.y = 0; v.input.braking = true; step(1.2); v.input.braking = false; v.input.update = old; v.useVehicle(); t = 0; while (t++ < 700 && (v.boarding || P.carSeat)) step(1 / 60);  for (const o of v.borrowed.splice(0)) o.mesh.removeFromParent(); }
        }
        out.push({ kind, at, label, far });
      }
      return out;
    });
    for (const q of r) check(q.label && q.far > 1, `${q.kind} standing at ${q.at}: ${q.label ? `"${q.label}" from a few steps off, drove ${q.far?.toFixed(1)} m` : 'never offered'}`);
    check(r.length > 12, `${r.length} vehicles standing about`); await close();
  },
  /** The ground under wheels: as drawn, with no steps in it, and a bicycle that stays on it. */
  async smooth() {
    const { page, close } = await open('&quiet');
    const r = await page.evaluate(() => {
      const v = __valley, t = v.terrain, net = v.net, P = v.player, f = {}, out = { spots: 0, sudden: 0, off: 0 };
      for (const e of net.edges) if (!e.foot) for (const lat of [0, e.hw * 0.8, -e.hw * 0.8]) { let y0; for (let s = e.t0 + 0.3; s < e.t1 - 0.3; s += 0.1) { net.frame(e, s, lat, f); const y = t.ground(f.x, f.z); out.spots++; if (y0 !== undefined && Math.abs(y - y0) > 0.07) out.sudden++; if (Math.abs(y - f.y) > 0.03) out.off++; y0 = y; } }
      // A real ride: along roads, and slantwise over kerbs and junctions.
      const old = v.input.update; v.input.update = () => {}; const ride = { gap: 0, jolt: 0, rides: 0, metres: 0, at: '' };
      const roads = net.edges.filter(e => !e.foot && e.t1 - e.t0 > 30);
      for (let i = 0; i < roads.length; i++) for (const y of [1, -1]) {
        const e = roads[i]; net.frame(e, y > 0 ? e.t0 + 4 : (e.t0 + e.t1) / 2, e.hw * 0.5 * y, f); P.x = f.x; P.z = f.z; P.y = t.ground(f.x, f.z); P.vx = P.vz = 0; v.settle(); P.bikeSelected = true; P.cycling = false; step(0.2);
        let y0 = P.y, d0, g0 = 0, x = P.x, z = P.z; v.input.x = i % 3 - 1; v.input.y = y; ride.rides++;
        for (let k = 0; k < 200; k++) {
          step(1 / 60); const gone = Math.hypot(P.x - x, P.z - z), d = P.y - y0; ride.metres += gone;
          /* A hop over a fence is meant. */ const hop = v.vault.active, landed = P.hopped && !hop; P.hopped = hop; if (hop || landed) d0 = undefined; else if (P.cycling && gone < 0.5 && k > 20) { const g = Math.abs(P.y - t.ground(P.x, P.z)); if (g > ride.gap) { ride.gap = g; ride.at = `${e.name} ${P.x.toFixed(1)},${P.z.toFixed(1)}`; } /* Slowed by a wall on a slope, it climbs less in a frame too: that is no jump. */ if (d0 !== undefined && gone > g0 * 0.6 && Math.abs(d - d0 * Math.min(1, gone / g0)) > ride.jolt) { ride.jolt = Math.abs(d - d0 * Math.min(1, gone / g0)); ride.where = `${e.name} ${P.x.toFixed(1)},${P.z.toFixed(1)}`; } d0 = d; }
          g0 = gone; y0 = P.y; x = P.x; z = P.z;
        }
      }
      v.input.x = v.input.y = 0; v.input.update = old; return { ...out, ...ride };
    });
    check(r.spots > 1e5 && !r.sudden, `${r.sudden} sudden steps in ${r.spots} spots on the roads`);
    check(!r.off, `${r.off} spots where the ground is not where the road is drawn`);
    check(r.metres > 400 && r.gap < 0.2, `a bicycle stays on the ground over ${r.metres.toFixed(0)} m of ${r.rides} rides: at most ${r.gap.toFixed(3)} m off, on a kerb (${r.at})`);
    check(r.jolt < 0.09, `and never jumps: at most ${r.jolt.toFixed(3)} m from one frame to the next (${r.where})`); await close();
  },
  async every() {
    const { page, close } = await open('');
    const r = await page.evaluate(() => {
      const v = __valley, P = v.player, T = v.traffic, list = {}; step(3);
      const take = (name, pick) => {
        let c, label, tries = 0;
        do { step(tries ? 8 : 0); c = pick(); if (!c) continue; const hw = c.box?.hw ?? 0.95; label = undefined;
          // In a row of bays another one may be nearer from the side: then from in front.
          for (const [u, w] of [[-(hw + 1.1), 1], [-(hw + 0.6), 0.6], [0, (c.box?.hd ?? 2) + 0.9]]) { beside(c, u, w); step(0.05); if (v.ride && Math.hypot(v.ride.x - c.x, v.ride.z - c.z) < 1) { label = v.handyLabel; break; } } if (!label) continue;
          const before = v.borrowed.length, was = v.borrowed.at(-1); v.useVehicle(); let t = 0; while (t++ < 900 && !(v.atWheel?.driving && !v.boarding && !v.waiting)) step(1 / 60);
          const w = v.atWheel; if (!w?.driving || (w === was && v.borrowed.length === before)) continue;
          const x = w.x, z = w.z, old = v.input.update; v.input.update = () => {}; let far = 0; for (const y of [1, -1]) { v.input.x = 0; v.input.y = y; step(2); far = Math.max(far, Math.hypot(w.x - x, w.z - z)); } v.input.y = 0; v.input.braking = true; step(1.5); v.input.braking = false; v.input.update = old;
          v.useVehicle(); t = 0; while (t++ < 600 && (v.boarding || P.carSeat)) step(1 / 60);
          // Boxed in by the traffic round it: take the next one.
          if (far < 2 && tries < 12 && T.cars.some(o => o !== c && Math.hypot(o.x - x, o.z - z) < 10)) continue;
          list[name] = { label, kind: w.kind, far: +far.toFixed(1), out: !P.carSeat }; return;
        } while (++tries < 14); list[name] = { missing: true, label };
      };
      for (const k of ['engine', 'ambulance', 'patrol']) take('station ' + k, () => v.rescue.units.map(u => u.car).find(c => v.borrow.kindOf(c) === k && T.parked.includes(c)));
      take('driveway', () => { const g = v.borrow.w.gardens.find(g => g.car && g.parked !== undefined); return g && { x: g.car.x, z: g.car.z, rot: g.facing }; });
      const road = kind => () => T.cars.filter(c => c.kind === kind && !c.turn && !c.errand && (kind === 'bus' || kind === 'taxi' || !c.role)).sort((a, b) => a.v - b.v)[0];
      for (const k of ['car', 'taxi', 'pickup', 'van', 'truck', 'bus']) take(k, road(k));
      take('parked', () => T.parked.find(c => c.off && !c.role && Math.abs(c.y - v.terrain.ground(c.x, c.z)) < 1));
      return list;
    });
    for (const [name, q] of Object.entries(r)) check(!q.missing && q.far > 2 && q.out, `${name}: ${q.missing ? 'none could be taken' + (q.label ? ` (${q.label})` : '') : `"${q.label}", drove ${q.far} m, got out`}`);
    const shop = await open('&own=burger,pizza'), call = await shop.page.evaluate(() => {
      // Customers' own cars, and the scooters of a delivery kitchen, while they wait outside.
      const v = __valley, P = v.player, got = {};
      for (let i = 0; i < 90 && Object.keys(got).length < 2; i++) {
        const site = v.shops.sites.filter(s => s.save?.owned ?? true)[i % 3]; if (!site) continue; if (i < 3 || i % 3 === 0) { P.x = site.lot.x; P.z = site.lot.z; v.settle(); } step(2);
        for (const s of v.shops.sites) for (const c of s.callers) {
          const b = v.shops.box(c.mesh), kind = c.mesh.userData.vehicle?.kind; if (!kind || got[kind] || c.v > 0.2) continue; const rot = Math.atan2(b.s, b.c); beside({ x: b.x, z: b.z, rot }, -(b.hw + 0.9), 0.4); P.rot = rot + Math.PI / 2; step(0.05); if (!v.ride) continue;
          const label = v.handyLabel; v.useVehicle(); let t = 0; while (t++ < 900 && !(v.atWheel?.driving && !v.boarding && !v.waiting)) step(1 / 60); if (!v.atWheel) continue; const w = v.atWheel; v.useVehicle(); t = 0; while (t++ < 600 && (v.boarding || P.carSeat)) step(1 / 60); got[kind] = { label, kind: w.kind, out: !P.carSeat };
        }
      } return got;
    }); await shop.close();
    check(Object.keys(call).length > 0 && Object.values(call).every(q => q.out), `customers' vehicles outside the shops too (${JSON.stringify(call)})`);
    const bike = await page.evaluate(() => {
      const v = __valley, P = v.player, all = v.scenery.bikes.all, n = all.length, q = all.find(b => !v.borrow.at({ ...P, x: b.x, z: b.z })) ?? all[0]; P.x = q.x; P.z = q.z + 1; P.y = q.y; v.settle(); step(0.1);
      const seen = !!v.rack; v.useVehicle(); step(0.3); const on = P.bikeSelected, left = all.length; P.x += 6; v.settle(); step(0.2); v.toggleBike(); step(0.3); return { seen, on, taken: n - left, back: v.scenery.bikes.all.length === n, off: !P.bikeSelected };
    });
    check(bike.seen && bike.on && bike.taken === 1 && bike.off && bike.back, `a parked bicycle can be ridden off, and stands where it is left (${JSON.stringify(bike)})`);
    await close();
  },
  /** Driven blind from all over the city, then backed out of whatever was hit. */
  async knocks() {
    const { page, close } = await open('&quiet&quickdoors');
    const r = await page.evaluate(() => {
      const v = __valley, c = v.car, out = { n: 0, hits: 0, stuck: 0, through: 0, wet: 0 }, pull = (x, y) => ({ x, y, reversing: false, braking: false, keyboardTravel: true });
      const obs = () => v.obstacles(c), run = (t, x, y) => { let top = 0; for (let k = 0; k < t * 60; k++) { c.drive(1 / 60, pull(x, y), 0, true, false, obs()); top = Math.max(top, Math.abs(c.speed)); } return top; };
      c.hit = () => out.hits++; c.pace = 1; out.top = run(3, 0, 1); let seed = 7; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647;
      for (let k = 0; k < 420; k++) {
        const a = rnd() * 6.28, d = rnd() * 260, X = Math.sin(a) * d, Z = Math.cos(a) * d; if (v.terrain.depth(X, Z) > 0.1) continue; c.put(X, Z, rnd() * 6.28);
        if (c.pressed(X, Z, c.rot, obs()) > 0 || [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]].some(([u, w]) => c.bad(X + Math.sin(c.rot) * w * 1.86 + Math.cos(c.rot) * u * 0.92, Z + Math.cos(c.rot) * w * 1.86 - Math.sin(c.rot) * u * 0.92) > 0)) continue;
        out.n++; run(4, rnd() < 0.5 ? 0 : rnd() < 0.5 ? -1 : 1, 1); if (c.pressed(c.x, c.z, c.rot, obs()) > 0.12) out.through++; if (c.bad(c.x, c.z) > 0.05) out.wet++;
        let best = 0; for (const [x, y] of [[0, -1], [1, -1], [-1, -1], [0, 1], [1, 1], [-1, 1]]) { const q = [c.x, c.z]; run(1.5, x, y); best = Math.max(best, Math.hypot(c.x - q[0], c.z - q[1])); if (best > 3) break; }
        if (best < 0.4) out.stuck++;
      }
      return out;
    });
    check(r.top > 17, `flat out the car does ${(r.top * 3.6).toFixed(0)} km/h`);
    check(r.n > 150 && r.hits > 100 && !r.stuck, `after ${r.hits} knocks in ${r.n} blind drives it always comes away again (${r.stuck} held)`);
    check(!r.through && !r.wet, `never through a wall (${r.through}) or into the water (${r.wet})`);
    const p = await page.evaluate(() => {
      const v = __valley, P = v.player, c = v.car, L = v.life, o = { n: 0, hit: 0, hops: 0 }, seen = new Set(); step(2); c.driving = true; c.seat(P); v.input.update = () => {};
      for (let k = 0; k < 240; k++) {
        const t = L.near.find(r => r.at?.kind !== 'seat' && !seen.has(r)); if (!t) { const e = { x: 0, z: 0 }; L.where(L.people[k * 37 % L.people.length], e); c.put(e.x + 15, e.z, 0); c.seat(P); v.input.y = 0; step(1.5); continue; }
        seen.add(t); const a = k * 1.3; c.put(t.x - Math.sin(a) * 9, t.z - Math.cos(a) * 9, a); c.speed = 9; c.seat(P); v.input.x = 0; v.input.y = 1; let h = 0, j = 0;
        for (let i = 0; i < 75; i++) { step(1 / 60); if (t.hop > 0) j = 1; const dx = t.x - c.x, dz = t.z - c.z, s = Math.sin(c.rot), q = Math.cos(c.rot); if (Math.abs(dx * q - dz * s) < c.box.hw - 0.05 && Math.abs(dx * s + dz * q) < c.box.hd - 0.05) h = 1; }
        if (h) (o.who ??= []).push([+t.x.toFixed(1), +t.z.toFixed(1), t.at?.kind, +a.toFixed(1), +c.x.toFixed(1), +c.z.toFixed(1), +c.speed.toFixed(1), j]); o.n++; o.hit += h; o.hops += j;
      } return o;
    });
    // A few (one in twenty here, as in 0.49) are shut in between the car and two walls, with nowhere to skip to.
    check(p.n > 60 && p.hops > p.n / 2 && p.hit <= p.n * 0.07, `people skip out of the way: ${p.hops} of ${p.n} had to, ${p.hit} were touched ${JSON.stringify(p.who ?? '')}`);
    await close();
  },
  async buttons() {
    for (const [name, w, h] of [['phone on its side', 844, 390], ['small phone on its side', 667, 375], ['phone upright', 390, 844], ['small phone', 360, 640], ['desktop', 1280, 720]]) {
      const { page, close } = await open('&quickdoors', { viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 1000 });
      const bad = await page.evaluate(() => {
        const v = __valley, P = v.player, e = v.net.edge('market-d'), f = v.net.frame(e, 12, e.spec.lane), c = v.car; c.put(f.x, f.z, Math.atan2(f.tx, f.tz)); c.driving = true; c.seat(P); step(1); for (let i = 0; i < 6; i++) v.draw(1 / 30, 33);
        document.querySelector('.goal-text')?.append(' down the long street'); const list = ['.vl-place', '.vl-mini', '.goal', '.vl-corner', '.vl-stick', '.vl-car', '.vl-horn', '.vl-brake', '.vl-helm', '.vl-stop', '.vl-gas', '.vl-speed'].flatMap(q => [...document.querySelectorAll(q)].map(e => [q, e.getBoundingClientRect()])).filter(([, r]) => r.width), bad = [];
        list.forEach(([q, a], i) => { if (a.left < -1 || a.top < -1 || a.right > innerWidth + 1 || a.bottom > innerHeight + 1) bad.push(q + ' leaves the screen'); list.slice(i + 1).forEach(([r, b]) => { const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 1 && y > 1) bad.push(`${q} on ${r} ${x.toFixed()}x${y.toFixed()}`); }); });
        if (document.querySelector('.reverse-drive')) bad.push('a reverse button'); if (document.querySelector('.vl-speed button')) bad.push('speed buttons');
        // The top speed is chosen in the settings, and the car keeps to it.
        const save = () => v.shops.save.settings.vehicleSpeed, was = save(); v.shops.setTravelSpeed('vehicleSpeed', 60); v.advance(1 / 30); const slow = v.car.pace; v.shops.setTravelSpeed('vehicleSpeed', 100); v.advance(1 / 30); if (!(slow < v.car.pace)) bad.push(`speed setting ${slow} ${v.car.pace}`); v.shops.setTravelSpeed('vehicleSpeed', was); return bad;
      });
      check(!bad.length, `${name}: brake, horn, speed and Get out each have their own place${bad.length ? ': ' + bad.join(', ') : ''}`); await close();
    }
  },
  /** Everybody else's cars: something inside them, somebody at the wheel, and front wheels that point where they are going. */
  async others() {
    const { page, close } = await open('');
    const r = await page.evaluate(async () => {
      const AIM = m => m.getObjectByName('wheels')?.children.find(h => h.position.z > 0.3 && h.children.length)?.rotation.y ?? 0, v = __valley, T = v.traffic, P = v.player, out = { cars: 0, open: 0, driver: 0, near: 0, bends: 0, turned: 0, straight: 0 };
      const cars = () => T.cars.filter(c => c.mesh && !['bus', 'scooter'].includes(c.kind) && !['engine'].includes(c.style)); for (let k = 0; k < 6000 && T.inside.busy; k++) T.inside.step(4, () => 0);
      for (const c of cars()) { out.cars++; if (c.mesh.userData.glance) out.open++; }
      for (const c of cars().filter(c => !c.off && c.kind !== 'truck').slice(0, 6)) { P.x = c.x + 5; P.z = c.z + 5; v.advance(1 / 60); v.draw(1 / 60, 16); out.near++; if (c.mesh.userData.glance?.near) out.driver++; }
      const most = new Map(); for (let i = 0; i < 1500; i++) { v.advance(1 / 60); if (i % 5 === 0) { v.draw(1 / 12, 83); for (const c of cars()) if (c.v > 1 && c.mesh.visible && Math.abs(c.steer ?? 0) > 0.15 && Math.hypot(c.x - P.x, c.z - P.z) < 90) most.set(c.id, Math.max(most.get(c.id) ?? 0, Math.abs(AIM(c.mesh) - c.steer))); } }
      out.bends = most.size; out.turned = [...most.values()].filter(a => a < 0.12).length; return out;
    });
    check(r.cars > 10 && r.open === r.cars, `every car in the traffic has an inside (${r.open} of ${r.cars})`);
    check(r.near > 3 && r.driver === r.near, `and somebody at the wheel (${r.driver} of ${r.near})`);
    check(r.bends > 2 && r.turned >= r.bends * 0.8, `front wheels turn into the corners (${r.turned} of ${r.bends} cars)`); await close();
  },
  async friends() {
    const bs = await Promise.all([launch(), launch()]);
    const enter = async (b, name, query) => {
      const page = await (await b.newContext({ viewport: { width: 420, height: 300 } })).newPage(); page.on('pageerror', e => errors.push(e.message + ' ' + String(e.stack).split('\n')[1])); await page.addInitScript(() => localStorage.setItem('hisan-cookie-choice', 'essential')); await page.goto(BASE + query);
      await page.locator('.room-go').waitFor({ timeout: 60_000 }); await page.locator('[name=name]').fill(name); await page.locator('.room-go').click(); await page.waitForFunction(() => window.__valley?.room?.connected && window.__valley.frames.count > 1, undefined, { timeout: 60_000 });
      await page.evaluate(() => { __valley.stage.render = () => {}; }); return page;
    };
    const a = await enter(bs[0], 'Ada', '?world=valley&online'), b = await enter(bs[1], 'Ben', '?room=' + await a.evaluate(() => __valley.room.code));
    // In by the passenger's side, with the friend looking on.
    const by = await a.evaluate(() => { const v = __valley, P = v.player, c = v.car, s = Math.sin(c.rot), k = Math.cos(c.rot); P.x = c.x + k * 2.1 - s * 0.4; P.z = c.z - s * 2.1 - k * 0.4; v.settle(); return [c.x + s * 4, c.z + k * 4]; });
    await b.evaluate(([x, z]) => { const v = __valley; v.player.x = x; v.player.z = z; v.settle(); window.over = []; window.eye = setInterval(() => { for (const m of v.room.mates.values()) if (m.boarding && m.actor.sitIn?.over) over.push(m.actor.sitIn.over); }, 8); }, by);
    await a.waitForTimeout(700); await a.evaluate(() => __valley.useVehicle());
    await a.waitForFunction(() => window.__valley.atWheel?.driving && !window.__valley.boarding, undefined, { timeout: 40_000 }).catch(() => {}); await b.waitForTimeout(900);
    const over = await b.evaluate(() => { clearInterval(eye); return { n: over.length, most: Math.max(0, ...over), at: __valley.room.cars.some(c => c.driving) }; });
    check(over.n > 2 && over.most > 0.6 && over.at, `a friend sees somebody move across to the wheel (${over.n} looks, ${(over.most * 100).toFixed(0)}% of the way)`);
    // Round a bend, with the friend watching the front wheels.
    await b.evaluate(async () => { const AIM = m => m.getObjectByName('wheels')?.children.find(h => h.position.z > 0.3 && h.children.length)?.rotation.y ?? 0; window.aims = []; window.eye = setInterval(() => { const c = __valley.room.cars.find(c => c.driving); if (c?.mesh) aims.push([AIM(c.mesh), (() => { const m = c.mesh.getObjectByName('cabin'); return m && m.visible && c.mesh.visible ? m.geometry.attributes.position.count : 0; })()]); }, 30); });
    await a.keyboard.down('w'); await a.keyboard.down('d'); await a.waitForTimeout(3500); await a.keyboard.up('d'); await a.keyboard.up('w');
    await a.waitForFunction(() => { const c = window.__valley.atWheel; return !c || Math.abs(c.speed) < 0.05; }, undefined, { timeout: 30_000 }).catch(() => {});
    const aims = await b.evaluate(() => { clearInterval(eye); return { n: aims.length, most: Math.max(0, ...aims.map(a => Math.abs(a[0]))), cabin: Math.max(0, ...aims.map(a => a[1])) }; });
    check(aims.n > 5 && aims.most > 0.12 && aims.cabin > 1000, `the friend sees the front wheels turn (${aims.most.toFixed(2)} rad) and the inside of the car (${aims.cabin} points of it)`);
    await a.evaluate(() => __valley.useVehicle()); await a.waitForFunction(() => !window.__valley.boarding && !window.__valley.player.carSeat, undefined, { timeout: 40_000 }).catch(() => {});
    const got = await a.evaluate(async () => { const v = __valley, P = v.player, c = v.rescue.units.map(u => u.car).find(c => v.borrow.kindOf(c) === 'ambulance'), s = Math.sin(c.rot), k = Math.cos(c.rot); P.x = c.x + s * 3; P.z = c.z + k * 3; v.settle(); await new Promise(r => setTimeout(r, 600)); v.useVehicle(); return 'ambulance'; });
    const wheel = await a.waitForFunction(() => window.__valley.atWheel?.driving && !window.__valley.boarding, undefined, { timeout: 40_000 }).then(() => true, () => false);
    await b.evaluate(([x, z]) => { const v = __valley; v.player.x = x + 4; v.player.z = z + 4; v.settle(); }, await a.evaluate(() => [__valley.player.x, __valley.player.z]));
    const seen = await b.waitForFunction(kind => { const c = window.__valley.room.cars.find(c => c.driving); return c && c.kind === kind && c.mesh.parent; }, got, { timeout: 15_000 }).then(() => true, () => false);
    check(wheel && seen, `a friend sees which vehicle somebody drives (${got})`);
    const ride = await b.evaluate(async () => { const v = __valley, c = v.room.cars.find(c => c.driving); if (!c) return; v.player.x = c.x + Math.cos(c.rot) * 1.9; v.player.z = c.z - Math.sin(c.rot) * 1.9; v.settle(); await new Promise(r => setTimeout(r, 900)); const offered = !!v.room.offer(); if (offered) v.room.board(); await new Promise(r => setTimeout(r, 1200)); return offered && v.player.carSeat; });
    check(ride === 'guest', `and can get in beside them (${ride})`); await Promise.all(bs.map(b => b.close()));
  },
  // Over the grass, straight down, wherever the hills are; and over the garden fences in the way.
  async downhill() {
    const { page, close } = await open('&quiet&weather=sunny');
    const r = await page.evaluate(() => {
      const v = __valley, t = v.terrain, P = v.player, I = v.input, sol = v.scenery.solids, G = (x, z) => t.ground(x, z); v.stop(); I.update = () => {};
      const push = (x, z) => { const w = v.stage.yaw, c = Math.cos(w), s = Math.sin(w); I.x = x * c - z * s; I.y = -x * s - z * c; };
      const put = (x, z, nx, nz, riding) => { P.bikeSelected = riding; P.cycling = false; P.x = x; P.z = z; P.vx = P.vz = 0; P.rot = Math.atan2(nx, nz); v.settle(); P.y = G(x, z); };
      const out = { n: [0, 0], still: [0, 0], drop: 0, fences: [0, 0], over: [0, 0], jolt: 0 };
      for (let x = -240; x <= 240; x += 24) for (let z = -285; z < 100; z += 24) {
        const gx = G(x + 4, z) - G(x - 4, z), gz = G(x, z + 4) - G(x, z - 4), l = Math.hypot(gx, gz), q = { x, z }, hit = v.net.query(x, z);
        if (l < 1 || t.water(x, z) > -0.4 || t.lots.distance(x, z) < 1 || hit?.span || sol.push(q, 0.5)) continue;
        for (const k of [0, 1]) {
          put(x, z, -gx / l, -gz / l, !!k); out.n[k]++; let from = { x, z }, still = false;
          for (let i = 0; i < 180; i++) { push(-gx / l, -gz / l); const y = P.y; v.advance(1 / 30); out.drop = Math.max(out.drop, y - P.y); if (i % 60 === 59) { still = Math.hypot(P.x - from.x, P.z - from.z) < 0.5; from = { x: P.x, z: P.z }; } }
          if (still && t.water(P.x - gx / l * 2, P.z - gz / l * 2) < -0.1) out.still[k]++;
        }
      }
      let i = 0; for (const o of sol.all) { if (!o.low || ++i % 15) continue; const nx = o.s, nz = o.c;
        if (![-2, -1.4, -0.8, 0.8, 1.2].every(d => { const x = o.x + nx * (o.hd * Math.sign(d) + d), z = o.z + nz * (o.hd * Math.sign(d) + d); return !sol.push({ x, z }, 0.45) && t.water(x, z) < -0.1 && t.lots.distance(x, z) > 0.3 && Math.abs(G(x, z) - G(o.x, o.z)) < 1.2; })) continue;
        // Nobody rides straight up a steep bank, so a fence along the top of one is for walkers only.
        const bank = [2.1, 1.7, 1.3, 0.9, 0.5].some(d => G(o.x - nx * (d - 0.7), o.z - nz * (d - 0.7)) - G(o.x - nx * d, o.z - nz * d) > 0.55 * 0.7);
        for (const k of bank ? [0] : [0, 1]) { put(o.x - nx * (o.hd + 2), o.z - nz * (o.hd + 2), nx, nz, !!k); out.fences[k]++; for (let j = 0; j < 180; j++) { push(nx, nz); const y = P.y; v.advance(1 / 60); out.jolt = Math.max(out.jolt, Math.abs(P.y - y)); if ((P.x - o.x) * nx + (P.z - o.z) * nz > o.hd + 0.3 && !v.vault.active) { out.over[k]++; break; } } } }
      return out;
    });
    check(r.still[0] <= r.n[0] * 0.06 && r.still[1] <= r.n[1] * 0.12, `nothing unseen stops you on the way down (${r.still[0]} of ${r.n[0]} on foot, ${r.still[1]} of ${r.n[1]} riding, at houses and trees)`);
    check(r.drop < 0.6, `and the ground never breaks away (most ${r.drop.toFixed(2)} m in a step)`);
    check(r.fences[0] > 20 && r.fences[1] > 9 && r.over[0] >= r.fences[0] * 0.95 && r.over[1] >= r.fences[1] * 0.9, `a low fence is hopped over (${r.over[0]} of ${r.fences[0]} on foot, ${r.over[1]} of ${r.fences[1]} riding)`);
    check(r.jolt < 0.25, `in one smooth arc (${r.jolt.toFixed(2)} m at most in a frame)`); await close();
  },
  // On the back of a friend's bicycle: offered, seen from both sides, carried along, and off again.
  async pillion() {
    const bs = await Promise.all([launch(), launch()]);
    const enter = async (b, name, query) => {
      const page = await (await b.newContext({ viewport: { width: 420, height: 300 } })).newPage(); page.on('pageerror', e => errors.push(e.message + ' ' + String(e.stack).split('\n')[1])); await page.addInitScript(() => localStorage.setItem('hisan-cookie-choice', 'essential')); await page.goto(BASE + query);
      await page.locator('.room-go').waitFor({ timeout: 60_000 }); await page.locator('[name=name]').fill(name); await page.locator('.room-go').click(); await page.waitForFunction(() => window.__valley?.room?.connected && window.__valley.frames.count > 1, undefined, { timeout: 60_000 });
      await page.evaluate(() => { const r = __valley.stage.render; __valley.stage.render = () => {}; window.picture = () => r.call(__valley.stage); }); return page;
    };
    const a = await enter(bs[0], 'Ada', '?world=valley&online&quiet'), b = await enter(bs[1], 'Ben', '?room=' + await a.evaluate(() => __valley.room.code) + '&quiet');
    // A long straight stretch of an avenue for Ada, with Ben waiting on the pavement.
    const at = await a.evaluate(() => { const v = __valley, P = v.player, e = v.net.edges.filter(e => e.kind === 'avenue' && !e.span).sort((a, b) => (b.t1 - b.t0) - (a.t1 - a.t0))[0], p = v.net.frame(e, (e.t0 + e.t1) / 2 - 12, 0), q = v.net.frame(e, (e.t0 + e.t1) / 2 + 12, 0); P.x = p.x; P.z = p.z; P.rot = Math.atan2(q.x - p.x, q.z - p.z); P.bikeSelected = true; v.settle(); return [P.x, P.z, P.rot]; });
    await b.evaluate(([x, z, r]) => { const v = __valley; v.player.x = x + Math.cos(r) * 1.6; v.player.z = z - Math.sin(r) * 1.6; v.settle(); }, at);
    const offered = await b.waitForFunction(() => window.__valley.room.offer()?.actor.cycling && [...document.querySelectorAll('button')].some(b => /Hop on the back/.test(b.textContent)), undefined, { timeout: 12_000 }).then(() => true, () => false);
    check(offered, 'a friend waiting on a bicycle offers the back of it');
    await b.evaluate(() => __valley.useVehicle());
    const seen = await a.waitForFunction(() => { const v = window.__valley, m = v.room.friends[0]; return m.passenger && v.player.rearOccupied && Math.hypot(m.x - v.player.x, m.z - v.player.z) < 0.7; }, undefined, { timeout: 8000 }).then(() => true, () => false);
    check(seen, 'the rider has them sitting right behind');
    // Off they go together.
    const from = await a.evaluate(() => { const v = __valley, I = v.input, u = I.update; const P = v.player, r = P.rot; I.update = () => { const w = v.stage.yaw; I.x = Math.sin(r) * Math.cos(w) - Math.cos(r) * Math.sin(w); I.y = -Math.sin(r) * Math.sin(w) - Math.cos(r) * Math.cos(w); }; window.halt = () => { I.update = u; I.x = I.y = 0; }; return [P.x, P.z]; });
    const gap = await b.evaluate(async () => { const v = __valley, P = v.player; let most = 0, tall = 0; for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 50)); const m = v.room.friends[0]; if (!P.passenger) return { off: true }; most = Math.max(most, Math.hypot(m.x - P.x, m.z - P.z)); tall = Math.max(tall, Math.abs(P.y - m.y)); } return { most, tall, early: v.room.alight(true), button: [...document.querySelectorAll('button')].some(b => /Hop off/.test(b.textContent)) }; });
    const gone = await a.evaluate(([x, z]) => Math.hypot(__valley.player.x - x, __valley.player.z - z), from);
    check(gone > 5 && gap.most < 0.7 && gap.tall < 0.6, `they ride along together (${gone.toFixed(0)} m, never ${gap.most?.toFixed(2)} m apart)`);
    check(gap.early === false && gap.button, 'nobody hops off while it is moving, and the button says how to');
    if (process.env.SHOT) for (const [p, n] of [[a, 'rider'], [b, 'back']]) { await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(400); const d = await p.evaluate(side => { picture(); if (side) { const v = __valley, P = v.player, c = v.stage.camera, r = P.rot; c.position.set(P.x + Math.cos(r) * 3.6 + Math.sin(r) * 1.6, P.y + 1.7, P.z - Math.sin(r) * 3.6 + Math.cos(r) * 1.6); c.lookAt(P.x, P.y + 0.9, P.z); c.updateMatrixWorld(); v.stage.renderer.render(v.stage.scene, c); } return __valley.stage.renderer.domElement.toDataURL('image/png'); }, n === 'back'); (await import('node:fs')).writeFileSync(`${process.env.SHOT}-${n}.png`, Buffer.from(d.split(',')[1], 'base64')); }
    await a.evaluate(() => halt()); await b.waitForFunction(() => window.__valley.room.others()[0].pace < 1, undefined, { timeout: 10_000 }).catch(() => {});
    const off = await b.evaluate(() => { const v = __valley, P = v.player; v.useVehicle(); const m = v.room.friends[0]; return { free: !P.passenger && !v.room.riding, near: Math.hypot(P.x - m.x, P.z - m.z), level: Math.abs(P.y - v.terrain.ground(P.x, P.z)) }; });
    check(off.free && off.near > 0.6 && off.near < 2, `and off again beside it (${off.near.toFixed(1)} m)`);
    // Back on, and then the rider puts the bicycle away.
    await b.waitForTimeout(500); const again = await b.evaluate(() => { __valley.useVehicle(); return __valley.player.passenger; }); await a.waitForTimeout(700); await a.evaluate(() => { __valley.player.bikeSelected = false; });
    const down = await b.waitForFunction(() => !window.__valley.player.passenger && !window.__valley.room.riding, undefined, { timeout: 8000 }).then(() => true, () => false);
    const clear = await a.waitForFunction(() => !window.__valley.player.rearOccupied && !window.__valley.room.friends[0].passenger, undefined, { timeout: 8000 }).then(() => true, () => false);
    check(again && down && clear, 'when the bicycle is put away the passenger is back on their feet'); await Promise.all(bs.map(b => b.close()));
  },
};
for (const [name, run] of Object.entries(parts)) if (!only.length || only.includes(name)) { console.log(name); try { await run(); } catch (e) { check(false, `${name}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); } }
check(!errors.length, `no errors on the page ${errors.slice(0, 3).join(' | ')}`); console.log(failed ? `${failed} FAILED` : 'All fine'); process.exit(failed ? 1 : 0);
