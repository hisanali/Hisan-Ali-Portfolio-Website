// Checks for the shops across the road on Maple Street: Lucky Noodle, Pixel Arcade and Pearl Tea.
// They stand on the far pavement turned to face the road, and everything about them runs the
// same as a shop on the near side: buying one on its pad, carrying stock by hand, customers who
// arrive along the far pavement, staff, travel from the map, the shop the camera treats as the
// one the player is in, the arcade's claw machine and its plush collection surviving a reload,
// and nothing on the far side hiding the player from the camera.
// Usage: node scripts/acrosstest.mjs [shotDir]   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + (e.stack ?? '').split('\n').slice(0, 4).join('\n')));

let failed = 0;
let count = 0;
const check = (name, ok, detail = '') => {
  count++;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
};
const shot = async (name) => { if (shotDir) await page.screenshot({ path: `${shotDir}/${name}.png` }); };
const gameWait = async (seconds) => {
  const start = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 300_000, polling: 100 });
};
const start = async () => {
  await page.goto(new URL('?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};
const watchToasts = () => page.evaluate(() => {
  window.__toasts = [];
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1 && /toast/.test(n.className)) window.__toasts.push(n.textContent);
  }).observe(document.body, { childList: true, subtree: true });
});
const seenToast = (re) => page.evaluate((src) => window.__toasts.some((t) => new RegExp(src, 'i').test(t)), re.source);
const put = (x, z) => page.evaluate(([x, z]) => { const g = window.__es; g.player.x = x; g.player.z = z; g.player.vx = 0; g.player.vz = 0; g.stage.snapTo(x, z); }, [x, z]);
/** Walks with the real controls (as if the stick were pushed that way) until there, or `seconds` of game time pass. */
const walkTo = async (x, z, seconds = 10) => {
  await page.evaluate(([x, z]) => {
    const g = window.__es;
    g.__arrived = false;
    g.bot = () => {
      const p = g.player;
      const dx = x - p.x, dz = z - p.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.15) { g.input.x = 0; g.input.y = 0; g.__arrived = true; return; }
      const k = Math.min(1, d / 0.5) / d;
      const c = Math.cos(g.stage.yaw), s = Math.sin(g.stage.yaw);
      g.input.x = (dx * c - dz * s) * k;
      g.input.y = (-dx * s - dz * c) * k;
    };
  }, [x, z]);
  const t0 = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([t0, n]) => window.__es.__arrived || window.__es.save.stats.playTime - t0 > n, [t0, seconds], { timeout: 300_000, polling: 50 });
  return page.evaluate(() => {
    const g = window.__es;
    g.bot = null; g.input.x = 0; g.input.y = 0;
    return { x: g.player.x, z: g.player.z, arrived: g.__arrived };
  });
};
/** Walks along the shop's own path (it goes round counters and walls), point by point. */
const walkPath = async (id, x, z) => {
  const path = await page.evaluate(([id, x, z]) => {
    const g = window.__es, s = g.sites.find((v) => v.def.id === id);
    const flat = s.findPath(g.player.x, g.player.z, x, z);
    const out = [];
    for (let i = 0; i < flat.length; i += 2) out.push([flat[i], flat[i + 1]]);
    out.push([x, z]);
    return out;
  }, [id, x, z]);
  let at = null;
  for (const [px, pz] of path) at = await walkTo(px, pz, 8);
  return at;
};
const site = (id, src) => page.evaluate(([id, src]) => new Function('g', 's', src)(window.__es, window.__es.sites.find((v) => v.def.id === id)), [id, src]);
const targets = (id) => site(id, 'return s.debugTargets();');

// ---- 1. three shops across the road, for sale once their neighbour has grown ------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash']) g.save.flags['@' + k] = true;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.save.clock = 0.4;
  g.timeScale = 2;
});
const layout = await page.evaluate(() => {
  const g = window.__es;
  return {
    total: g.sites.length,
    south: g.sites.filter((s) => s.south).map((s) => ({ id: s.def.id, lot: [s.def.lotX, s.def.lotX + s.def.shell.w], owned: s.owned, forSale: s.buyAvailable(),
      turned: Math.abs(s.group.rotation.y - Math.PI) < 1e-6, front: s.group.position.z })),
  };
});
const ids = layout.south.map((s) => s.id).join();
check('21 businesses, three of them across the road on Maple Street', layout.total === 21 && ids === 'noodles,arcade,boba', JSON.stringify(layout));
check('the far shops are turned to face the road, their fronts on the far pavement', layout.south.every((s) => s.turned && Math.abs(s.front - 15.9) < 1e-6));
check('their lots do not overlap, and none are for sale in a new game', layout.south.every((s, i, a) => !s.owned && !s.forSale && (i === 0 || a[i - 1].lot[1] <= s.lot[0])));
// as when the machine is bought on its pad: the pads everywhere are brought up to date
await page.evaluate(() => { const g = window.__es; g.save.sites.coffee.unlocked.espresso1 = true; for (const s of g.sites) s.refreshPads(); });
await gameWait(2.5);
check('once Bean Scene has its espresso machine, a message points across the road to Lucky Noodle',
  await seenToast(/Lucky Noodle is for sale across the road/) && await site('noodles', 'return s.buyAvailable();'));

// ---- 2. crossing the road and buying the noodle bar ------------------------------------------
await put(26, 1.7);
const crossed = await walkTo(26, 13.8, 12);
check('the player walks across the road at the zebra crossing to the far pavement', crossed.z > 13.2, JSON.stringify(crossed));
const buyPad = (await targets('noodles')).pads.find((p) => p.id === '@buy');
check('the noodle bar\'s buy pad lies on the far pavement in front of it', buyPad && buyPad.z > 13 && buyPad.z < 15.9 && buyPad.x > 4 && buyPad.x < 18, JSON.stringify(buyPad));
await page.evaluate(() => { window.__es.save.cash = 60_000; });
await walkTo(buyPad.x, buyPad.z, 12);
await page.waitForFunction(() => window.__es.save.sites.noodles.owned, null, { timeout: 30_000, polling: 100 }).catch(() => {});
const bought = await page.evaluate(() => ({ owned: window.__es.save.sites.noodles.owned, active: window.__es.activeSite.def.id, cash: window.__es.save.cash }));
check('standing on the pad buys Lucky Noodle, and it becomes the shop the player is in', bought.owned && bought.active === 'noodles', JSON.stringify(bought));
await shot('a1-bought');

// ---- 3. the shop works: the wok, carrying noodles to the counter, customers from the far pavement ----
const wokPad = (await targets('noodles')).pads.find((p) => p.id === 'wok1');
await walkPath('noodles', wokPad.x, wokPad.z);
await page.waitForFunction(() => window.__es.save.sites.noodles.unlocked.wok1, null, { timeout: 30_000, polling: 100 }).catch(() => {});
check('the wok range is bought on its pad inside the shop', await page.evaluate(() => !!window.__es.save.sites.noodles.unlocked.wok1), JSON.stringify(wokPad));
await gameWait(10);
const src = (await targets('noodles')).sources[0];
const cooked = src.count + await page.evaluate(() => window.__es.player.stack.count);
check('the wok cooks noodles in the shop window, where the player picks them up', src && cooked > 0 && src.z > 15.9 && src.z < 20, JSON.stringify({ src, cooked }));
await walkPath('noodles', src.x, src.z);
await gameWait(2);
const holding = await page.evaluate(() => window.__es.player.stack.count);
const sink = (await targets('noodles')).sinks.find((s) => s.service);
await walkPath('noodles', sink.x, sink.z);
await gameWait(2.5);
const stocked = (await targets('noodles')).sinks.find((s) => s.service);
check('the player picks the noodles up and stocks the counter', holding > 0 && stocked.count > 0, JSON.stringify({ holding, stocked }));
// with nobody behind the counter yet, the player serves the queue by standing at it
const counter = (await targets('noodles')).services[0];
await walkPath('noodles', counter.x, counter.z);
await gameWait(40);
const trade = await page.evaluate(() => {
  const g = window.__es, s = g.sites.find((v) => v.def.id === 'noodles');
  return { served: s.save.stats.served, cash: s.uncollected(), revenue: s.save.stats.revenue };
});
check('customers come in off the far pavement and buy noodles', trade.served > 0 && trade.revenue > 0, JSON.stringify(trade));
const cashAt = (await targets('noodles')).cash[0];
const before = await page.evaluate(() => window.__es.save.cash);
if (cashAt) await walkPath('noodles', cashAt.x, cashAt.z);
await gameWait(2);
const after = await page.evaluate(() => window.__es.save.cash);
check('the player collects the takings from the counter tray', cashAt && after > before, JSON.stringify({ cashAt, before, after }));
await shot('a2-serving');

// ---- 4. staff, the other two shops, and travel from the map ----------------------------------
await page.evaluate(() => {
  const g = window.__es;
  g.save.lifetime = 5e6;
  g.save.sites.pizza.unlocked.oven1 = true;
  g.save.sites.bakery.unlocked.breadOven = true;
  for (const id of ['coffee', 'pizza', 'bakery', 'arcade', 'boba']) g.sites.find((s) => s.def.id === id).unlock('@buy');
  for (const id of ['noodles', 'arcade', 'boba']) {
    const s = g.sites.find((v) => v.def.id === id);
    for (let pass = 0; pass < 40 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id);
  }
});
const staffed = await page.evaluate(() => window.__es.sites.filter((s) => s.south).map((s) => ({ id: s.def.id, staff: s.staff.length, manager: s.hasManager, pads: s.pads.length })));
check('every far shop can be built out: staff hired, a manager in each, no pads left', staffed.every((s) => s.staff >= 4 && s.manager && s.pads === 0), JSON.stringify(staffed));
const equipment = await page.evaluate(() => {
  const g = window.__es;
  g.travel('arcade');
  const arcade = g.sites.find(s => s.def.id === 'arcade');
  const screens = arcade.tables.map(t => t.screen);
  const readUV = (axis) => screens.map(s => s.geometry.attributes.uv[axis](0));
  const powerOut = arcade.ctx.powerOut;
  try {
    arcade.ctx.powerOut = () => false;
    arcade.drawEquipment(0, 0, false);
    const first = readUV('getX');
    const games = new Set(readUV('getY')).size;
    const textures = new Set(screens.map(s => s.material.map)).size;
    arcade.drawEquipment(0, .5, true);
    const animated = readUV('getX').every((x, i) => x !== first[i]);
    arcade.ctx.powerOut = () => true;
    arcade.drawEquipment(0, .5, true);
    const dark = screens.every(s => !s.visible);
    arcade.ctx.powerOut = () => false;
    arcade.drawEquipment(0, .5, true);
    const relit = screens.every(s => s.visible);
    const tea = g.sites.find(s => s.def.id === 'boba');
    const shaker = tea.producers.find(p => p.def.model === 'teabar').heat.children[0];
    tea.applyKitchenScene(new Set(['boba:teabar1']));
    tea.drawEquipment(.04, 0, true);
    const a = shaker.rotation.z;
    tea.drawEquipment(.14, 0, true);
    const shaken = Math.abs(a - shaker.rotation.z) > .01;
    tea.applyKitchenScene(new Set());
    tea.drawEquipment(.15, 0, true);
    return { games, textures, animated, dark, relit, shaken, rested: shaker.rotation.z === 0 };
  } finally {
    arcade.ctx.powerOut = powerOut;
  }
});
check('the four cabinets show four distinct animated demos on a shared texture', equipment.games === 4 && equipment.textures === 1 && equipment.animated);
check('a power cut blanks the cabinet screens and restoring power brings them back', equipment.dark && equipment.relit);
check('the tea shaker responds to the working and idle states sent to a friend', equipment.shaken && equipment.rested);
for (const id of ['noodles', 'arcade', 'boba']) {
  await page.evaluate((id) => window.__es.travel(id), id);
  await page.waitForTimeout(300);
  const at = await page.evaluate((id) => {
    const g = window.__es, s = g.sites.find((v) => v.def.id === id);
    return { x: g.player.x, z: g.player.z, active: g.activeSite.def.id, door: s.def.shell.door.map((d) => s.def.lotX + s.def.shell.w - d) };
  }, id);
  const [hi, lo] = at.door;
  check(`the map takes the player to ${id}: on the far pavement at its door, and into that shop`,
    at.active === id && at.z > 13 && at.z < 15.9 && at.x > lo - 0.01 && at.x < hi + 0.01, JSON.stringify(at));
}
await gameWait(25);
const busy = await page.evaluate(() => window.__es.sites.filter((s) => s.south).map((s) => ({ id: s.def.id, served: s.save.stats.served })));
check('the arcade and the tea bar serve customers too', busy.find((b) => b.id === 'arcade').served > 0 && busy.find((b) => b.id === 'boba').served > 0, JSON.stringify(busy));
const awake = await page.evaluate(() => {
  const g = window.__es, out = [];
  for (const [x, z] of [[10, 1.7], [10, 14.4], [38, 1.7], [38, 14.4], [53, 1.7], [53, 14.4]]) {
    g.player.x = x; g.player.z = z; g.pickActiveSite(true); out.push(g.activeSite.def.id);
  }
  return out;
});
check('the shop the player is in follows the side of the road they stand on', awake.join() === 'burger,noodles,coffee,arcade,pizza,boba', awake.join());

// ---- 5. the claw machine and the plush collection --------------------------------------------
await page.evaluate(() => window.__es.travel('arcade'));
const spot = await site('arcade', 'return s.clawSpot();');
check('the arcade has a claw machine at the back, with a spot to stand at in view of the camera', spot && spot.z > 22 && spot.z < 25.9, JSON.stringify(spot));
await walkPath('arcade', spot.x, spot.z);
await page.waitForTimeout(400);
const button = await page.evaluate(() => [...document.querySelectorAll('#float-layer button')].filter((b) => !b.hidden).map((b) => b.textContent));
check('standing at the claw machine shows a button to play it', button.some((t) => /Play the claw/.test(t)), JSON.stringify(button));
await page.evaluate(() => {
  const g = window.__es, spend = g.spend.bind(g);
  g.save.cash = 10_000;
  g.__spent = [];
  g.spend = (n) => { g.__spent.push(n); return spend(n); };
});
await page.evaluate(() => [...document.querySelectorAll('#float-layer button')].find((b) => /Play the claw/.test(b.textContent)).click());
await page.waitForTimeout(150);
const playing = await page.evaluate(() => ({ spent: window.__es.__spent, busy: window.__es.sites.find((s) => s.def.id === 'arcade').claw.busy }));
check('a go costs $500 and sets the claw going', playing.spent.join() === '500' && playing.busy, JSON.stringify(playing));
await shot('a3-claw');
await page.waitForFunction(() => window.__es.save.plushies.reduce((a, b) => a + b, 0) === 1, null, { timeout: 20_000, polling: 100 }).catch(() => {});
const won = await page.evaluate(() => ({ plushies: window.__es.save.plushies, claws: window.__es.save.stats.claws, busy: window.__es.sites.find((s) => s.def.id === 'arcade').claw.busy }));
check('the claw always wins a plush, which joins the collection', won.plushies.reduce((a, b) => a + b, 0) === 1 && won.claws === 1 && !won.busy, JSON.stringify(won));
check('and the player is told which one', await seenToast(/You won a \w+ plush! \(1\/8\)/));
await gameWait(2);
check('the first plush earns the Grabby Hands achievement', await page.evaluate(() => !!window.__es.save.achievements.claw1));
// many more goes: the common toys come up most, and every kind turns up in the end
const tally = await page.evaluate(async () => {
  const g = window.__es;
  const claw = g.sites.find((s) => s.def.id === 'arcade').claw;
  g.save.cash = 1e9;
  for (let i = 0; i < 70; i++) {
    g.playClaw();
    while (claw.busy) await new Promise((r) => setTimeout(r, 20));
  }
  return g.save.plushies;
});
check('rare plushies come up less often than common ones, and repeats add to the count', tally.reduce((a, b) => a + b, 0) === 71 && tally[0] + tally[1] > tally[6] + tally[7], tally.join());
await page.evaluate(() => { const g = window.__es; g.save.plushies = g.save.plushies.map((n) => Math.max(1, n)); g.sites.find((s) => s.def.id === 'arcade').refreshPrizes(); });
await gameWait(2);
check('winning every one of the eight earns Claw Master', await page.evaluate(() => !!window.__es.save.achievements.plush8));
check('owning all three shops across the road earns Both Sides of the Street', await page.evaluate(() => !!window.__es.save.achievements.across3));
await page.evaluate(() => window.__es.travel('noodles'));
await page.waitForTimeout(300);
const away = await page.evaluate(() => [...document.querySelectorAll('#float-layer button')].filter((b) => !b.hidden && /claw/.test(b.textContent)).length);
check('walking away hides the claw button', away === 0);

// ---- 6. the map ------------------------------------------------------------------------------
await page.evaluate(() => document.querySelector('.side-btn[data-open="map"]').click());
await page.waitForTimeout(400);
const mapText = await page.evaluate(() => document.querySelector('.sheet')?.textContent ?? '');
const tags = (mapText.match(/across the road/g) ?? []).length;
check('the map lists the three far shops with an "across the road" tag', tags === 3 && /Lucky Noodle/.test(mapText) && /Pixel Arcade/.test(mapText) && /Pearl Tea/.test(mapText), `${tags} tags`);

// ---- 7. nothing on the far side hides the player from the camera -----------------------------
// The same shape at half the size: the camera is the same, and the many frames draw sooner.
await page.setViewportSize({ width: 195, height: 422 });
const blocked = await page.evaluate(async () => {
  const THREE = await import('/node_modules/three/build/three.module.js');
  const g = window.__es;
  const ray = new THREE.Raycaster();
  ray.camera = g.stage.camera;
  const far = g.sites.filter((s) => s.south);
  const spots = [];
  for (const s of far) {
    const x0 = s.def.lotX, x1 = s.def.lotX + s.def.shell.w;
    for (let x = x0 + 0.8; x < x1 - 0.5; x += 1.6) {
      spots.push([x, 13.4], [x, 14.6]);
      // inside, everywhere the player can stand (not in a counter or a machine)
      for (let z = 16.8; z < 15.9 + s.def.shell.d - 0.6; z += 1.5) {
        if (!s.worldObstacles.some((o) => x > o.x0 - 0.3 && x < o.x1 + 0.3 && z > o.z0 - 0.3 && z < o.z1 + 0.3)) spots.push([x, z]);
      }
    }
  }
  const out = [];
  const to = new THREE.Vector3(), from = new THREE.Vector3();
  for (const [x, z] of spots) {
    g.player.x = x; g.player.z = z;
    g.stage.snapTo(x, z);
    // the camera settles on its next frame
    for (let f = 0; f < 3; f++) await new Promise((r) => requestAnimationFrame(r));
    g.player.x = x; g.player.z = z;
    g.stage.camera.updateMatrixWorld();
    from.setFromMatrixPosition(g.stage.camera.matrixWorld);
    to.set(x, 1.1, z);
    const dist = from.distanceTo(to);
    ray.set(from, to.clone().sub(from).normalize());
    ray.far = dist - 0.45;
    // the buildings themselves: walls, shopfront, fascia and sign (tall machines inside may hide someone for a step, as on the near side)
    const hits = ray.intersectObjects(far.map((s) => s.shell.group), true)
      .filter((h) => h.object.visible && !(h.object.material?.transparent) && h.object.type !== 'Sprite' && h.object.type !== 'Points');
    if (hits.length) out.push({ x: +x.toFixed(1), z: +z.toFixed(1), by: hits[0].object.name || hits[0].object.type, hit: hits[0].point.toArray().map((v) => +v.toFixed(2)), cam: from.toArray().map((v) => +v.toFixed(1)) });
  }
  return { spots: spots.length, out };
});
check('from the far pavement and inside every far shop, their walls, shopfronts and signs never hide the player from the camera',
  blocked.spots > 50 && blocked.out.length === 0, JSON.stringify({ spots: blocked.spots, blocked: blocked.out.slice(0, 6) }));

await page.setViewportSize({ width: 390, height: 844 });

// ---- 8. a reload ----------------------------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.player.x = 40; g.player.z = 14.2; delete g.persist; g.persist(true); });
await page.waitForTimeout(500);
await start();
const back = await page.evaluate(() => {
  const g = window.__es;
  return { owned: g.sites.filter((s) => s.south && s.owned).length, plushies: g.save.plushies, claws: g.save.stats.claws, claw: !!g.sites.find((s) => s.def.id === 'arcade').claw,
    x: g.player.x, z: g.player.z, active: g.activeSite.def.id };
});
check('the far shops, the plush collection and where the player stood all survive a reload',
  back.owned === 3 && back.plushies.every((n) => n > 0) && back.claws === 71 && back.claw && Math.abs(back.z - 14.2) < 0.01 && back.active === 'arcade', JSON.stringify(back));
await shot('a4-reload');

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
