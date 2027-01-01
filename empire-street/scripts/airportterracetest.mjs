// Watch from the public terrace and the airport shop on two phones with the same room clock.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { SKYLINE, skylineFlight } from '../src/config/airfield.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL ?? 'http://127.0.0.1:5278/',
  dir = process.env.ES_SHOT_DIR;
const b = (p, name) => p.getByRole('button', { name, exact: true });
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 40000 });
assert.equal(skylineFlight(239.95).code, skylineFlight(240.05).code);
assert.equal(skylineFlight(239.95).status, 'Boarding');
assert.equal(skylineFlight(250).code, skylineFlight(249.99).code);
const browser = await webkit.launch(),
  errors = [];
const phone = () => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
async function enter(context, name, code) {
  const p = await context.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|gl_invalid/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
  if (await b(p, 'Essential only').isVisible()) await b(p, 'Essential only').click();
  await p.locator('.boot-online').click();
  if (code) {
    await p.locator('[data-mode=join]').click();
    await p.locator('[name=code]').fill(code);
  }
  await p.locator('[name=name]').fill(name);
  const look = (name === 'Maya' ? 4 : 2) + (name === 'Maya' ? 1 : 0);
  await p.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await p.locator('label').filter({ has: p.locator(`[name=look][value="${look}"]`) }).click();
  await p.locator('.room-go').click();
  await wait(p, () => window.__es?.running && window.__es.room.connected && window.__es.airport.available);
  return p;
}
async function visit(p, name = 'Airport Viewing Terrace') {
  await b(p, 'World map').click();
  const search = p.locator('.atlas-search input');
  await search.fill(name);
  await search.press('Enter');
  await b(p, 'Travel').click();
}
async function sample(p) {
  return p.evaluate(() => {
    const g = window.__es,
      a = g.airport,
      s = g.sites.find((s) => s.def.departures);
    return {
      ...a.flight,
      scene: [s.plane.position.x, s.plane.position.y, s.plane.position.z],
      gear: s.plane.getObjectByName('Nose landing gear')?.visible,
      gearAngle: s.plane.getObjectByName('Nose landing gear')?.rotation.z,
      flap: s.plane.getObjectByName('Port trailing flap')?.quaternion.w,
      enamel: s.plane.material.isMeshPhongMaterial,
      ...a.frame,
      watching: a.watching,
      seat: g.player.restSpot?.id,
      guest: g.room.friends.map((q) => q.restSpot?.id),
      cash: g.save.cash,
      owned: s.owned,
    };
  });
}
try {
  const c1 = await phone(),
    c2 = await phone(),
    host = await enter(c1, 'Alex');
  const code = await host.evaluate(() => window.__es.room.code),
    guest = await enter(c2, 'Maya', code);
  await Promise.all([visit(host), visit(guest)]);
  await Promise.all([host, guest].map((p) => wait(p, () => window.__es.airport.visitorPost?.group.visible)));
  const original = await sample(host);
  assert.equal(original.owned, false);
  // Walk through the visitor arch on a new street using the normal movement and collision path.
  await visit(guest, 'Airport Security');
  await guest.evaluate(() => {
    const g = window.__es;
    g.input.joyX = Math.sin(g.stage.yaw);
    g.input.joyY = Math.cos(g.stage.yaw);
  });
  await Promise.all([host, guest].map((p) => wait(p, () => window.__es.airport.visitorPost.state === 'Checking')));
  await wait(guest, (z) => window.__es.player.z < z - 1.35, SKYLINE.visitorSecurity.z);
  await guest.evaluate(() => {
    window.__es.input.joyX = window.__es.input.joyY = 0;
  });
  await Promise.all([host, guest].map((p) => wait(p, () => window.__es.airport.visitorPost.state === 'Cleared')));
  const guard = await guest.evaluate(() => {
    const p = window.__es.airport.visitorPost;
    return [p.inspector.attire, p.beltOfficer.attire, p.tray.visible, p.interiorSigns.get('Cleared').visible];
  });
  assert.deepEqual(guard, ['security', 'security', true, true]);
  assert.equal((await sample(guest)).cash, original.cash);
  console.log(
    'PASS a guest walks through the visitor check and both phones see soldiers inspect and clear the same visitor.',
  );
  await visit(guest);
  await Promise.all([b(host, 'Sit by the runway').click(), b(guest, 'Sit by the runway').click()]);
  await Promise.all([host, guest].map((p) => wait(p, () =>
    window.__es.player.restSpot?.kind === 'terrace' && window.__es.room.friends[0]?.restSpot?.kind === 'terrace'
  )));
  const hSeat = await sample(host),
    gSeat = await sample(guest);
  assert.notEqual(hSeat.seat, gSeat.seat);
  assert.deepEqual(hSeat.guest, [gSeat.seat]);
  assert.deepEqual(gSeat.guest, [hSeat.seat]);
  await Promise.all([b(host, 'Watch flight').click(), b(guest, 'Watch flight').click()]);
  const phase = async (t) => {
    await host.evaluate((t) => {
      const g = window.__es;
      g.timeScale = .001;
      g.save.day = 1;
      g.save.clock = (100 + t) / 240;
      g.setWeather('sunny', 1000);
    }, t);
    await wait(host, (t) => Math.abs(window.__es.airport.flight.t - t) < .34, t);
    await wait(guest, (t) => Math.abs(window.__es.airport.flight.t - t) < .34, t);
    const [h, f] = await Promise.all([sample(host), sample(guest)]);
    assert.equal(h.code, f.code);
    assert.equal(h.status, f.status);
    assert(h.watching && f.watching);
    for (const obs of [h, f]) assert.deepEqual(obs.scene, [obs.x, obs.y, obs.z]);
    // The guest extrapolates the last host clock packet for up to 320 ms.
    assert(Math.abs(h.t - f.t) < .40, `Host and guest flight times differ: ${h.t} vs ${f.t}`);
    return f;
  };
  let current = await phase(42);
  assert.equal(current.status, 'Boarding');
  assert.equal(current.bridge, 1);
  assert(current.enamel && current.gear && current.gearAngle === 0 && current.flap === 1);
  assert.equal(current.x, SKYLINE.standX);
  assert.equal(current.z, SKYLINE.standZ);
  assert(await guest.evaluate(() => window.__es.airport.apron.bags.some((b) => b.visible)));
  if (dir) await guest.screenshot({ path: join(dir, 'airport-phone-gate.jpg'), quality: 92 });
  current = await phase(8);
  assert.equal(current.status, 'Taxiing out');
  assert(current.z < SKYLINE.standZ - 5 && current.bridge === 0 && current.y === 0);
  assert(current.flap < 0.99);
  current = await phase(15.2);
  assert.equal(current.status, 'Taking off');
  assert.equal(current.z, SKYLINE.runwayZ);
  assert(current.y > 0);
  assert(current.gearAngle < -0.05);
  current = await phase(16.95);
  assert.equal(current.gear, false);
  current = await phase(22.5);
  assert(current.gear && current.gearAngle === 0 && current.flap < 0.99);
  assert.equal(current.status, 'Landing');
  assert.equal(current.z, SKYLINE.runwayZ);
  assert(current.y > 0);
  current = await phase(26.4);
  assert.equal(current.y, 0);
  assert.equal(current.z, SKYLINE.runwayZ);
  console.log(
    'PASS two new players share a bench and see the same gate, loading bags, curved taxi, takeoff and touchdown on the runway.',
  );
  await b(host, 'Back to terrace').click();
  await visit(host, 'Sunprint Studio');
  await host.evaluate(() => {
    const g = window.__es;
    g.timeScale = 1;
    g.save.day = 1;
    g.save.clock = 238.8 / 240;
  });
  await wait(
    guest,
    () =>
      window.__es.airport.flight.t > 40 &&
      window.__es.airport.flight.t < 43 &&
      window.__es.airport.flight.status === 'Boarding',
  );
  assert.equal((await sample(guest)).bridge, 1);
  console.log(
    'PASS the clock stays continuous at midnight and the guest sees the aircraft while the room creator is across town.',
  );
  await host.close();
  await wait(
    guest,
    () => window.__es?.running && window.__es.room?.host && window.__es.player.restSpot?.kind === 'terrace',
  );
  assert.equal((await sample(guest)).seat, gSeat.seat);
  if (dir) await guest.screenshot({ path: join(dir, 'airport-phone-terrace.jpg'), quality: 92 });
  await b(guest, 'Stand up').click();
  await wait(guest, () => !window.__es.player.restSpot && !window.__es.airport.watching);
  assert.equal((await sample(guest)).cash, original.cash);
  await guest.evaluate(() => window.__es.persist(true));
  await guest.waitForTimeout(300);
  await guest.close();
  const back = await enter(c2, 'Maya', code);
  await visit(back);
  await b(back, 'Sit by the runway').click();
  assert.equal((await sample(back)).cash, original.cash);
  console.log(
    'PASS the remaining friend keeps their seat after host migration, steps away and re-enters by room code with their wallet intact.',
  );
  // Give this throwaway room a working business. Both players observe from outside the screening lane.
  const observer = await enter(c1, 'Alex', code);
  await Promise.all([visit(observer), visit(back)]);
  await back.evaluate(() => {
    const g = window.__es,
      s = g.sites.find((s) => s.def.departures);
    g.save.cash = 8e14;
    g.save.lifetime = 9e14;
    g.save.clock = 0.48;
    g.setWeather('sunny', 1000);
    s.unlock('@buy');
    s.unlock('agent1');
    s.services[0].stock.get('boarding').setCount(12);
    g.persist(true);
  });
  await wait(observer, () => window.__es.airport.terminalPost?.group.visible);
  await Promise.all(
    [back, observer].map((p) =>
      p.evaluate(() => {
        const g = window.__es;
        g.player.x = 510;
        g.player.z = -7.3;
        g.stage.snapTo(510, -7.3);
      }),
    ),
  );
  await wait(observer, () => {
    const g = window.__es;
    return (
      g.room.remoteAirportCheck > 0 &&
      g.airport.terminalPost.state === 'Checking' &&
      g.airport.terminalPost.tray.visible
    );
  });
  await wait(observer, () => window.__es.airport.terminalPost.state === 'Cleared');
  assert(
    await back.evaluate(() =>
      window.__es.sites
        .find((s) => s.def.departures)
        .customers.some((c) => ['screened', 'seat', 'eat', 'board', 'jetbridge'].includes(c.state)),
    ),
  );
  console.log(
    'PASS the second phone sees a ticketed NPC bag screened, the soldiers clear them and the passenger continues into the lounge.',
  );

  await back.evaluate(() => {
    const g = window.__es;
    const airport = g.sites.find((s) => s.def.departures);
    for (const id of ['row2', 'handler1', 'souvenirPallet', 'souvenirShelf']) airport.unlock(id);
    g.timeScale = .001;
    g.persist(true);
  });
  await wait(observer, () => window.__es.sites.find((s) => s.def.departures).isUnlocked('souvenirShelf'));
  await Promise.all([back, observer].map((p) => p.evaluate(() => {
    const g = window.__es;
    g.player.x = 502.7;
    g.player.z = -5.67;
    g.stage.snapTo(g.player.x, g.player.z);
  })));
  for (const [phase, shot] of [[15.02, 'takeoff'], [24.09, 'touchdown']]) {
    await back.evaluate((t) => {
      const g = window.__es;
      g.save.day = 1;
      g.save.clock = (100 + t) / 240;
    }, phase);
    await Promise.all([back, observer].map((p) => wait(p, (t) => {
      const g = window.__es;
      const { flight, frame, insideTerminal, watching } = g.airport;
      const { camera } = g.stage;
      const s = g.sites.find((site) => site.def.departures);
      if (!insideTerminal || watching || Math.abs(t - flight.t) > .24 || camera.fov < 54) return false;
      if (t < 18 ? frame.y < 1 : frame.y > .24 || frame.pitch <= 0) return false;
      const point = s.plane.position.clone();
      const inFrame = (v) => Math.abs(v.x) < .99 && Math.abs(v.y) < .80 && Math.abs(v.z) < 1;
      return inFrame(point.set(g.player.x, 1, g.player.z).project(camera))
        && [-11.45, 0, 10.48].every(x => inFrame(s.plane.localToWorld(point.set(x, 2.4, 0)).project(camera)));
    }, phase)));
    assert(await b(observer, 'Upgrades').isVisible());
    if (dir) await observer.screenshot({ path: join(dir, 'airport-shop-' + shot + '.jpg'), quality: 92 });
  }
  await observer.evaluate(() => {
    const g = window.__es;
    g.player.z = 1.7;
    g.stage.snapTo(g.player.x, g.player.z);
  });
  await wait(observer, () => !window.__es.airport.insideTerminal && window.__es.stage.camera.fov === 46);
  console.log('PASS takeoff and touchdown frame the full jet and the shopper on two portrait phones, and the street camera returns outside.');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
