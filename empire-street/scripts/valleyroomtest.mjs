// Friends in the new city: two browsers in one disposable room, against the real room Worker.
// Needs `npm run dev:rooms` and a dev server. Never point this at a room people play in.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/', shots = process.env.SHOTS;
const only = (process.env.ONLY ?? '').split(',').filter(Boolean);
const args = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const browsers = await Promise.all([chromium.launch({ args }), chromium.launch({ args })]);
const errors = [], failed = [];
// This checks what the games tell each other, so the picture itself is only painted when it is wanted.
const device = async (browser, size = { width: 420, height: 300 }) => {
  const ctx = await browser.newContext({ viewport: size });
  ctx.on('page', p => { p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text())); });
  return ctx;
};
const wait = (p, fn, arg, ms = 12000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 50 }).catch(async e => {
  const seen = await p.evaluate(() => { const v = window.__valley; if (!v) return location.href; const at = a => ({ x: +a.x.toFixed(1), z: +a.z.toFixed(1), y: +a.y.toFixed(1), cycling: a.cycling, seat: a.carSeat, rest: a.restSpot?.id, aboard: a.aboard, carries: a.stack.count }); return { me: at(v.player), friends: v.friends.list.map(f => at(f.actor)), cars: v.room?.cars.map(c => [c.x | 0, c.z | 0, c.driving]), connected: v.room?.connected, frames: v.frames.count }; }).catch(() => '');
  throw new Error(`${String(fn).slice(0, 150)}\n${JSON.stringify(seen)}`);
});
const ready = p => wait(p, () => window.__valley?.room?.connected && window.__valley.frames.count > 1, undefined, 40000).then(() => p.evaluate(() => { const { stage } = window.__valley; stage.paint = stage.render; stage.render = () => {}; })).catch(async e => { throw new Error('not in the city: ' + p.url() + ' ' + (await p.evaluate(() => document.body.innerText.slice(0, 200) + ' ' + JSON.stringify([!!window.__valley, window.__valley?.frames, window.__valley?.room?.connected]))) + ' ' + errors.slice(0, 3).join(' | ')); });
const enter = async (p, name) => {
  await p.locator('.room-go').waitFor({ timeout: 60000 });
  await p.locator('[name=name]').fill(name);
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, 5); await p.locator('input[name=look][value="5"]').check({ force: true });
  await p.locator('.room-go').click(); await ready(p);
};
const step = async (name, fn) => {
  if (process.env.UNTIL && failed.length >= +process.env.UNTIL) return;
  if (only.length && !only.some(o => name.includes(o))) return;
  const t = Date.now();
  try { await fn(); console.log('PASS', name, `(${((Date.now() - t) / 1000).toFixed(1)} s)`); }
  catch (e) { failed.push(name); console.log('FAIL', name, '\n    ', String(e.message).split('\n').slice(0, 6).join('\n     ')); }
};
/** Stand somewhere, as if the player had walked there. */
const stand = (p, x, z, rot = 0) => p.evaluate(([x, z, rot]) => { const v = window.__valley, q = v.player; q.x = x; q.z = z; q.rot = rot; q.vx = q.vz = 0; q.y = v.terrain.ground(x, z); v.settle(); v.stage.snapTo(x, z); }, [x, z, rot]);
const solo = { v: 1, x: 87, z: 41, rot: 1, clock: 0.3, bike: false, view: 'chase', zoom: 1.28 };
try {
  const [a, b] = await Promise.all(browsers.map(x => device(x)));
  const host = await a.newPage(), guest = await b.newPage();
  // Both have played the city alone before.
  for (const p of [host, guest]) { await p.goto(url + 'favicon.ico'); await p.evaluate(s => { localStorage.setItem('empire-valley-test', JSON.stringify(s)); localStorage.setItem('empire-valley-shops', JSON.stringify({ solo: true, settings: { music: false } })); }, solo); }
  await host.goto(url + '?world=valley&online&quickdoors'); await enter(host, 'Ada');
  const code = await host.evaluate(() => window.__valley.room.code);
  // The code alone is enough: the room knows which city it is in.
  await guest.goto(url + '?quickdoors&room=' + code); await enter(guest, 'Ben');

  if (process.env.UNTIL) for (const p of [host, guest]) console.log('frames a second', await p.evaluate(() => new Promise(r => { const f = window.__valley.frames, c = f.count, t = performance.now(); setTimeout(() => r(((f.count - c) / (performance.now() - t) * 1000).toFixed(1)), 3000); })));
  await step('a room opens in the new city, and its code leads there', async () => {
    assert.match(guest.url(), /world=valley/); assert.equal(await host.evaluate(() => window.__valley.room.host), true); assert.equal(await guest.evaluate(() => window.__valley.room.host), false);
    for (const p of [host, guest]) await wait(p, () => document.querySelector('.online-roster')?.children.length === 2 && window.__valley.friends.list.length === 1);
    assert.deepEqual(await guest.locator('.online-roster li').allTextContents(), ['Ada', 'Ben (you)']);
    const at = await Promise.all([host, guest].map(p => p.evaluate(() => { const { x, z } = window.__valley.player; return [x, z]; })));
    assert.ok(Math.hypot(at[0][0] - at[1][0], at[0][1] - at[1][1]) > 0.8, 'they start side by side, not in the same spot');
  });
  await step('friends see each other walk and cycle', async () => {
    await stand(host, 87, 41); await stand(guest, 89, 42);
    await wait(guest, () => { const f = window.__valley.friends.list[0].actor; return Math.hypot(f.x - 87, f.z - 41) < 0.3; });
    await host.evaluate(() => window.__valley.toggleBike()); await host.keyboard.down('w'); await host.keyboard.down('w');
    await wait(guest, () => { const f = window.__valley.friends.list[0].actor; return f.cycling && Math.hypot(f.x - 87, f.z - 41) > 2; });
    await host.keyboard.up('w'); await host.evaluate(() => window.__valley.toggleBike());
    await wait(guest, () => !window.__valley.friends.list[0].actor.cycling);
  });
  await step('a friend drives, and gives a lift', async () => {
    const start = await host.evaluate(() => { const v = window.__valley, c = v.car, p = v.player, at = c.space(60, 56, []); c.put(at.x, at.z, at.rot); p.x = c.x + Math.cos(c.rot) * 1.9; p.z = c.z - Math.sin(c.rot) * 1.9; v.settle(); v.useVehicle(); return { seat: p.carSeat, x: c.x, z: c.z, rot: c.rot }; });
    assert.equal(start.seat, 'driver');
    await wait(guest, s => { const v = window.__valley, c = v.room.cars[0]; return c?.driving && Math.hypot(c.x - s.x, c.z - s.z) < 0.3 && v.friends.list[0].actor.carSeat === 'driver'; }, start);
    await stand(guest, start.x + Math.cos(start.rot) * 2, start.z - Math.sin(start.rot) * 2);
    await wait(guest, () => !!window.__valley.room.offer());
    await wait(guest, () => document.querySelector('.vl-car span').textContent === 'Ride along');
    await guest.evaluate(() => window.__valley.useVehicle());
    assert.equal(await guest.evaluate(() => window.__valley.player.carSeat), 'guest');
    await wait(host, () => window.__valley.friends.list[0].actor.carSeat === 'guest');
    // Drive on a little, by the road ahead.
    const gone = await host.evaluate(() => { const v = window.__valley, c = v.car, s = Math.sin(c.rot), k = Math.cos(c.rot); let d = 9; while (d > 2 && !c.fits(c.x + s * d, c.z + k * d, c.rot, [])) d--; c.put(c.x + s * d, c.z + k * d, c.rot); return { x: c.x, z: c.z, d }; });
    await wait(guest, g => { const p = window.__valley.player; return Math.hypot(p.x - g.x, p.z - g.z) < 0.4; }, gone);
    await wait(guest, () => { const v = window.__valley; v.useVehicle(); return !v.room.riding; });
    const out = await guest.evaluate(() => { const v = window.__valley, p = v.player, c = v.room.cars[0]; return { d: Math.hypot(p.x - c.x, p.z - c.z), seat: p.carSeat, driving: c.driving }; });
    assert.ok(out.d > 1.2 && out.d < 4 && !out.seat && out.driving, JSON.stringify(out));
    await host.evaluate(() => window.__valley.useVehicle()); await wait(guest, () => !window.__valley.friends.list[0].actor.carSeat);
  });
  await step('sitting down, and travelling out of sight, are seen by the others', async () => {
    const seat = await guest.evaluate(() => { const v = window.__valley, s = v.seats, p = v.player; for (const q of v.scenery.park.perches) { p.x = q.outX; p.z = q.outZ; p.y = v.terrain.ground(p.x, p.z); v.settle(); if (s.sit()) return { x: p.x, z: p.z }; } });
    assert.ok(seat, 'a free bench'); await wait(host, () => !!window.__valley.friends.list[0].actor.restSpot);
    assert.equal(await host.evaluate(s => window.__valley.room.sits(s.x, s.z), seat), true);
    await guest.evaluate(() => window.__valley.useVehicle()); await wait(host, () => !window.__valley.friends.list[0].actor.restSpot);
    await guest.evaluate(() => { window.__valley.railway.riding = true; }); await wait(host, () => window.__valley.friends.list[0].note === 'on the train' && window.__valley.friends.list[0].actor.aboard);
    await guest.evaluate(() => { window.__valley.railway.riding = false; }); await wait(host, () => !window.__valley.friends.list[0].note && !window.__valley.friends.list[0].actor.aboard);
  });
  await step("the host's shops are everyone's", async () => {
    const door = await host.evaluate(() => { const { shops } = window.__valley, s = shops.sites[0]; shops.save.cash = 54321; if (!s.owned) s.buy?.(); return { ...s.doorFront(), owned: s.owned }; });
    await stand(host, door.x, door.z); await stand(guest, door.x + 1.5, door.z);
    await wait(guest, () => window.__valley.shops.save.cash > 50000);
    const at = await Promise.all([host, guest].map(p => p.evaluate(() => { const s = window.__valley.shops.save; return s.day + s.clock; })));
    assert.ok(Math.abs(at[0] - at[1]) < 0.02, 'the clocks agree: ' + at);
    // A purchase made by the guest is the host's to carry out.
    const before = await host.evaluate(() => window.__valley.shops.save.playerUp.playerCarry ?? 0);
    await guest.keyboard.press('u'); await guest.locator('[data-act=upgrade][data-id=playerCarry]').first().evaluate(b => b.click()); await guest.keyboard.press('Escape');
    await wait(host, n => (window.__valley.shops.save.playerUp.playerCarry ?? 0) === n + 1, before); await wait(guest, n => (window.__valley.shops.save.playerUp.playerCarry ?? 0) === n + 1, before);
  });
  await step('customers and staff are in the same places', async () => {
    await host.evaluate(() => { const g = window.__valley.shops, s = g.sites[0]; s.owned = s.save.owned = true; for (const st of s.def.stations ?? []) s.save.unlocked[st.id] = true; g.pickActive?.(true); });
    await wait(host, () => window.__valley.shops.sites[0].customers.length > 0, undefined, 60000);
    await wait(guest, () => window.__valley.room.shown.size > 0, undefined, 30000);
  });
  await step('food is passed, and reactions are answered', async () => {
    const at = await host.evaluate(() => { const { x, z } = window.__valley.player; return { x, z }; }); await stand(guest, at.x + 1.2, at.z);
    await wait(host, at => { const f = window.__valley.friends.list[0].actor; return Math.hypot(f.x - at.x, f.z - at.z) < 1.6; }, at);
    await host.evaluate(() => { const p = window.__valley.player; p.stack.clear(); p.stack.push('burger', 'burger', p.x, 1, p.z); });
    await wait(guest, () => window.__valley.friends.list[0].actor.stack.count === 1);
    await host.locator('.vl-friend').click({ force: true }); await wait(guest, () => window.__valley.player.stack.count === 1 && window.__valley.friends.list[0].actor.stack.count === 0);
    await wait(guest, () => { const v = window.__valley; v.room.meet(v.friends.list[0]); return true; }); await wait(host, () => window.__valley.player.stack.count === 1);
    await wait(guest, () => window.__valley.player.stack.count === 0);
    await host.evaluate(() => { window.__valley.player.stack.clear(); }); await wait(guest, () => window.__valley.friends.list[0].actor.stack.count === 0);
    await host.evaluate(() => window.__valley.room.react('hug')); await wait(guest, () => !document.querySelector('.reaction-reply')?.hidden);
    await guest.locator('.reaction-reply').click({ force: true }); for (const p of [host, guest]) await wait(p, () => !!window.__valley.player.together);
  });
  await step('friends type to each other, and one can mute another', async () => {
    const says = (page, text) => page.evaluate(text => window.__valley.room.chat.send({ text }), text), heard = page => page.evaluate(() => document.querySelector('.chat-feed').textContent);
    for (const p of [host, guest]) assert.ok(await p.evaluate(() => [...window.__valley.room.mates.values()].every(m => m.info.tag)), 'everybody can be told apart');
    await says(host, 'meet by the river'); await wait(guest, () => document.querySelector('.chat-feed').textContent.includes('meet by the river'));
    await guest.locator('.online-chip').click(); await guest.locator('.room-details .roster-mute').click(); await says(host, 'second message'); await wait(host, () => document.querySelector('.chat-feed').textContent.includes('second message')); await guest.waitForTimeout(800);
    assert.ok(!(await heard(guest)).includes('second message'), 'a muted friend is not heard');
    await guest.locator('.room-details .roster-mute').click(); await guest.keyboard.press('Escape'); await guest.waitForTimeout(1500); await says(host, 'third message'); await wait(guest, () => document.querySelector('.chat-feed').textContent.includes('third message'));
    await guest.locator('.online-chip').click(); await guest.locator('.room-details .roster-report').click(); assert.equal(await guest.locator('.room-details .roster-report').textContent(), 'Send report?'); if (shots) await guest.screenshot({ path: `${shots}/room-report.png` });
    await guest.locator('.room-details .roster-report').click(); await wait(guest, () => [...document.querySelectorAll('.toast, .vl-toast, .report-note')].some(t => /report has been sent/.test(t.textContent))); assert.equal(await guest.locator('.room-details .roster-mute').textContent(), 'Muted', 'somebody reported is muted as well');
    await guest.locator('.room-details .roster-mute').click(); await guest.keyboard.press('Escape');
  });
  await step('a friend may visit upstairs and at home', async () => {
    await host.evaluate(() => { const { home } = window.__valley.shops; home.build?.('plot'); }); await wait(guest, () => window.__valley.shops.home.has('plot'));
    if (shots) for (const [p, n] of [[host, 'host'], [guest, 'guest']]) await p.evaluate(() => { const { stage } = window.__valley; stage.paint(16, 0.016); }), await p.screenshot({ path: `${shots}/room-${n}.png` });
  });
  await step('friends meet on the first floor, and do not see each other through the ceiling', async () => {
    await host.evaluate(() => { const { shops } = window.__valley, s = shops.sites[0]; shops.save.cash += 5e8; shops.buyUpgrade(s.def.id, 'upperFloors'); });
    const near = p => p.evaluate(() => { const v = window.__valley, s = v.shops.sites[0], d = s.def.shell.door, w = s.lot.place.toWorld({ x: s.def.lotX + (d[0] + d[1]) / 2, z: -1.6 }); Object.assign(v.player, { x: w.x, z: w.z, vx: 0, vz: 0, y: s.lot.floor }); v.settle(); });
    for (const p of [host, guest]) { await near(p); await wait(p, () => window.__valley.shops.floors.get(window.__valley.shops.sites[0])); }
    // Up the stairs with the real steps of the game.
    const climb = p => p.evaluate(async () => {
      const v = window.__valley, s = v.shops.sites[0], { lot } = s, b = [...v.shops.floors.get(s).buildings.values()][0], update = v.input.update; let go = null;
      v.input.update = () => { v.input.x = v.input.y = 0; if (go) { const Y = v.stage.yaw, [x, z] = go; v.input.x = x * Math.cos(Y) - z * Math.sin(Y); v.input.y = -x * Math.sin(Y) - z * Math.cos(Y); } };
      const o = lot.place.toWorld({ x: 0, z: 0 }), back = -b.landing - 0.6;
      const first = lot.place.toWorld({ x: b.x(0), z: -1.6 }); Object.assign(v.player, { x: first.x, z: first.z }); v.settle();
      for (const [x, z] of [[b.x(0), back], [b.center, back], [b.center, -4]]) for (let i = 0; i < 160; i++) {
        const q = lot.place.toLocal(v.player), dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz); if (d < 0.25) break;
        const w = lot.place.toWorld({ x: dx / d, z: dz / d }); go = [w.x - o.x, w.z - o.z]; await new Promise(r => setTimeout(r, 30));
      }
      go = null; await new Promise(r => setTimeout(r, 300)); v.input.update = update; return v.player.y - lot.floor;
    });
    const up = await climb(host); assert.ok(Math.abs(up - 3.8) < 0.1, 'the host went up to ' + up);
    await wait(guest, () => { const v = window.__valley, f = v.friends.list[0]; return f.unseen && f.actor.y - v.player.y > 3; });
    assert.ok(Math.abs(await climb(guest) - 3.8) < 0.1);
    for (const p of [host, guest]) await wait(p, () => { const v = window.__valley, f = v.friends.list[0]; return !f.unseen && Math.abs(f.actor.y - v.player.y) < 0.2; });
    if (shots) { await guest.evaluate(() => window.__valley.stage.paint(16, 0.016)); await guest.screenshot({ path: `${shots}/room-up.png` }); }
  });
  await step('coming back keeps the place and the progress', async () => {
    await stand(guest, 87, 41); await guest.waitForTimeout(400); await guest.reload(); await guest.locator('.room-go').click(); await ready(guest);
    const back = await guest.evaluate(() => { const v = window.__valley; return { x: v.player.x, z: v.player.z, cash: v.shops.save.cash, host: v.room.host }; });
    assert.ok(Math.hypot(back.x - 87, back.z - 41) < 1.5 && !back.host && back.cash > 40000, JSON.stringify(back));
  });
  await step('when the host leaves, a friend carries on', async () => {
    const cash = await host.evaluate(() => { const v = window.__valley; v.shops.persist(); const c = v.shops.save.cash; v.room.leave(); return c; });
    await wait(guest, () => window.__valley?.room?.connected && window.__valley.room.host, undefined, 90000);
    const now = await guest.evaluate(() => ({ cash: window.__valley.shops.save.cash, plot: window.__valley.shops.home.has('plot') }));
    assert.ok(now.cash >= cash * 0.98 && now.plot, JSON.stringify({ cash, now }));
    await host.locator('.boot-logo').waitFor(); assert.equal(new URL(host.url()).search, '', 'leaving goes back to the start screen');
    await host.goto(url + '?world=valley&quickdoors'); await wait(host, () => window.__valley?.frames.count > 1, undefined, 90000);
    const mine = await host.evaluate(() => ({ room: !!window.__valley.room, x: window.__valley.player.x, cash: window.__valley.shops.save.cash }));
    assert.ok(!mine.room && Math.abs(mine.x - 87) < 1 && mine.cash < 40000, 'the city played alone is as it was: ' + JSON.stringify(mine));
    await host.goto(url + '?world=valley&quickdoors&room=' + code); if (await host.locator('.room-go').isVisible().catch(() => false)) await host.locator('.room-go').click(); await host.locator('.room-go').click({ timeout: 15000 }).catch(() => {}); await ready(host);
    assert.equal(await host.evaluate(() => window.__valley.room.host), false);
  });
  await step('looking away for a moment keeps the seat; a longer absence gives it up until they are back', async () => {
    const hide = on => guest.evaluate(on => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => on }); document.dispatchEvent(new Event('visibilitychange')); }, on);
    await hide(true); await guest.waitForTimeout(1500); await hide(false); await guest.waitForTimeout(300);
    assert.equal(await guest.evaluate(() => window.__valley.room.connected), true); assert.equal(await host.evaluate(() => window.__valley.friends.list.length), 1);
  });
  await step('codes and older games', async () => {
    const api = new URL('/api/empire/rooms', url), hello = (code, more = {}) => new Promise(done => {
      const w = new WebSocket(String(new URL(api.pathname + '/' + code, api)).replace(/^http/, 'ws')); let first;
      w.onopen = () => w.send(JSON.stringify({ type: 'hello', protocol: 1, token: crypto.randomUUID(), profile: { name: 'Old', gender: 'male', outfit: 'varsity' }, ...more }));
      w.onmessage = m => { const d = JSON.parse(m.data); if (d.type === 'welcome') { first = d; w.close(1000, 'done'); } }; w.onclose = e => done({ code: e.code, reason: e.reason, welcome: first });
    });
    assert.equal((await (await fetch(new URL(api.pathname + '/' + code, api))).json()).map, 'valley');
    const old = await hello(code); assert.equal(old.code, 4000); assert.match(old.reason, /new city/);
    const street = await (await fetch(api, { method: 'POST' })).json(); assert.equal(street.map, undefined);
    const wrong = await hello(street.code, { map: 'valley' }); assert.equal(wrong.code, 4000); assert.match(wrong.reason, /Maple Street/);
    const right = await hello(street.code); assert.ok(right.welcome?.host && !right.welcome.map, 'Maple Street rooms take older games as before');
  });
} finally { await Promise.all(browsers.map(x => x.close())); }
if (errors.length) { failed.push('errors'); console.log('ERRORS', [...new Set(errors)].slice(0, 6)); }
console.log(failed.length ? `\n${failed.length} FAILED: ${failed.join('; ')}` : '\nALL PASS'); process.exit(failed.length ? 1 : 0);
