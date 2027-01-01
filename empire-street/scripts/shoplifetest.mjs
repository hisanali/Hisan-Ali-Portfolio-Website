// Two game clients and the local Worker. Seed the inventory and the order, then
// let the normal simulation, checkout, rendering and room replication run.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [];
async function enter(name, code) {
  const page = await browser.newPage({ viewport: { width: 460, height: 670 } });
  // Two software-rendered clients can take longer than the default timeout to advance a full sale.
  page.setDefaultTimeout(120_000);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(new URL('?world=street', process.env.ES_URL || 'http://localhost:5183/').href);
  await page.locator('.boot-online').click();
  await page.locator('[name=name]').fill(name);
  await page.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, 0); await page.locator('input[name=look][value="0"]').check({ force: true });
  if (code) {
    await page.locator('[data-mode=join]').click();
    await page.locator('[name=code]').fill(code);
  }
  await page.locator('.room-go').click();
  await page.waitForFunction(() => window.__es?.room?.connected);
  return page;
}
async function visit(page, id) {
  await page.evaluate(id => {
    const g = window.__es, site = g.sites.find(s => s.def.id === id);
    g.player.x = site.x0 + 8;
    g.player.z = 1.75;
    g.stage.snapTo(g.player.x, g.player.z);
    g.pickActiveSite(true);
  }, id);
}
try {
  const host = await enter('Host');
  const guest = await enter('Friend', await host.evaluate(() => window.__es.room.code));
  for (const mode of ['Bicycle', 'Walk']) {
    await guest.locator('[data-open=map]').click();
    await guest.getByRole('button', { name: mode, exact: true }).click();
    await host.waitForFunction(riding => window.__es.room.friends[0]?.cycling === riding, mode === 'Bicycle');
    if (mode === 'Bicycle') {
      await host.getByRole('button', { name: 'Ride with Friend', exact: true }).click();
      await guest.waitForFunction(() => window.__es.room.friends[0]?.passenger);
      const seat = await host.evaluate(() => {
        const g = window.__es, driver = g.room.friends[0], passenger = g.player;
        return { height: passenger.y - driver.y, behind: (driver.x - passenger.x) * Math.sin(driver.rot) +
          (driver.z - passenger.z) * Math.cos(driver.rot) };
      });
      assert.ok(seat.height > 0 && seat.behind > .35);
      await host.getByRole('button', { name: 'Hop off', exact: true }).click();
      await guest.waitForFunction(() => !window.__es.room.friends[0]?.passenger);
      await guest.evaluate(() => {
        const g = window.__es;
        g.setView('straight');
        g.player.x = 6; g.player.z = 7.4; g.player.rot = Math.PI / 2;
      });
      await guest.keyboard.down('ArrowRight');
      try {
        await guest.waitForFunction(() => window.__es.player.vx > 5);
      } finally {
        await guest.keyboard.up('ArrowRight');
      }
      await host.waitForFunction(() => window.__es.room.friends[0].brakeLight > .65);
      await host.waitForFunction(() => window.__es.room.friends[0].brakeLight < .08);
      console.log('PASS a rider slowing to a stop brightens and releases the rear lamp on their friend’s screen');
    }
  }
  console.log('PASS a friend can switch between bicycle and walking while standing on the street');
  await host.evaluate(() => {
    const g = window.__es;
    g.sites[0].unlock('grill1');
    g.persist(true);
  });
  await guest.waitForFunction(() => window.__es.sites[0].producers[0].heat?.visible);
  await host.evaluate(() => {
    const s = window.__es.sites[0], p = s.producers[0];
    p.out.setCount(p.def.cap + s.capBonus);
  });
  await guest.waitForFunction(() => window.__es.sites[0].producers[0].heat?.visible === false);
  console.log('PASS guest sees a working grill light and an idle grill go out');

  await host.evaluate(() => {
    const g = window.__es;
    g.sites.find(s => s.def.id === 'cinema').unlock('@buy');
    g.save.clock = 32 / 240;
    g.persist(true);
  });
  await guest.waitForFunction(() => window.__es.sites.find(s => s.def.id === 'cinema').owned);
  for (const p of [host, guest]) await visit(p, 'cinema');
  const readFilm = () => {
    const f = window.__es.sites.find(s => s.def.id === 'cinema').film;
    return { frame: f.lastFrame, image: f.material.map.image.toDataURL() };
  };
  await guest.waitForFunction(() => window.__es.sites.find(s => s.def.id === 'cinema').film.lastFrame > 240);
  const a = await host.evaluate(readFilm), b = await guest.evaluate(readFilm);
  assert.ok(Math.abs(a.frame - b.frame) < 14, 'both screens should show the same second of film');
  await guest.waitForFunction(n => window.__es.sites.find(s => s.def.id === 'cinema').film.lastFrame > n + 3, b.frame);
  assert.notEqual((await guest.evaluate(readFilm)).image, b.image);
  await host.evaluate(() => {
    const g = window.__es;
    g.powerSite = g.sites.find(s => s.def.id === 'cinema');
    g.event = { kind: 'powercut', t: 40, total: 40, label: 'Power cut' };
  });
  await guest.waitForFunction(() => window.__es.sites.find(s => s.def.id === 'cinema').film.lastFrame === -1);
  await host.evaluate(() => { window.__es.event = null; window.__es.powerSite = null; });
  await guest.waitForFunction(() => window.__es.sites.find(s => s.def.id === 'cinema').film.lastFrame > 0);
  console.log('PASS host and guest see the same film, the picture moves and the projector follows the power');

  await host.evaluate(() => {
    const g = window.__es, s = g.sites.find(s => s.def.id === 'furniture');
    for (const id of ['@buy', 'sofaShop', 'sofaFloor1', 'dock', 'dispatcher']) s.unlock(id);
    const shelf = s.shelves.find(sh => sh.def.id === 'sofaFloor1');
    shelf.pile.setCount(1);
    g.persist(true);
  });
  await guest.waitForFunction(() => window.__es.sites.find(s => s.def.id === 'furniture').isUnlocked('dispatcher'));
  for (const p of [host, guest]) await visit(p, 'furniture');
  const display = await guest.evaluate(() => {
    const sh = window.__es.sites.find(s => s.def.id === 'furniture').shelves.find(sh => sh.def.id === 'sofaFloor1');
    const sample = sh.mesh.getObjectByName('showroom-sofa');
    sample.geometry.computeBoundingBox();
    const size = sample.geometry.boundingBox;
    return { visible: sample.visible, width: size.max.x - size.min.x };
  });
  assert.ok(display.visible && display.width > 1.5 && display.width < 1.8);
  const parked = await host.evaluate(() => {
    const s = window.__es.sites.find(s => s.def.id === 'furniture');
    s.setLive(false);
    s.setLive(true);
    const dock = s.services.find(d => d.def.id === 'dock');
    for (const pile of dock.stock.values()) pile.setCount(3);
    const normal = s.makeOrder.bind(s);
    s.makeOrder = station => station === dock ? {
      vip: false, order: ['sofa', 'chair'].map(product => ({ product, need: 1, sent: 0, got: 0 })),
    } : normal(station);
    function park() {
      dock.spawnTimer = 0;
      s.spawnCustomers(0.01);
      dock.spawnTimer = 1000;
      const car = dock.cars[0];
      for (let i = 0; i < 2000 && !car.atSlot; i++) s.updateCars(1 / 60);
      if (!car.loader || !car.atSlot) throw Error('Expected an open pickup at the dock');
      dock.server.atPost = true;
      return car;
    }
    // Closing a shop resets its transient vehicles. A checkpoint taken in the
    // middle of an unpaid load must still contain all the pieces.
    const interrupted = park();
    for (let i = 0; i < 200 && !interrupted.loading; i++) s.updateServices(1 / 30);
    if (!interrupted.loading) throw Error('Expected the first load to start');
    s.updateServices(1);
    s.setLive(false);
    s.persist();
    if (s.save.stock['dock:sofa'] !== 3 || dock.cash.amount !== 0) throw Error('Interrupted load changed stock or cash');
    s.setLive(true);
    const car = park();
    return { id: car.mesh.id, parkedX: car.x };
  });
  await guest.waitForFunction(id => {
    const r = window.__es.room, mesh = r.cars.get(id);
    return mesh?.userData.pickupRig?.moving?.name === 'sofa'
      && mesh.getObjectByName('pickup-loader').visible
      && r.scene.chars.some(c => c[4].shirt === 0x4c7879 && c[5].carrying);
  }, parked.id);
  await guest.waitForFunction(id => {
    const rig = window.__es.room.cars.get(id)?.userData.pickupRig;
    return rig?.cargo.length === 1 && rig.moving?.name === 'chair';
  }, parked.id);
  await guest.waitForFunction(({ id, parkedX }) => {
    const mesh = window.__es.room.cars.get(id);
    return mesh?.userData.pickupRig?.cargo.length === 2 && mesh.position.x > parkedX + 0.6;
  }, parked);
  const paid = await host.evaluate(() => {
    const s = window.__es.sites.find(s => s.def.id === 'furniture'), dock = s.services.find(d => d.def.id === 'dock');
    s.persist();
    return { sales: dock.sales, cash: dock.cash.amount, chair: s.save.stock['dock:chair'], sofa: s.save.stock['dock:sofa'] };
  });
  assert.ok(paid.cash > 0);
  assert.deepEqual([paid.sales, paid.chair, paid.sofa], [1, 2, 2]);
  console.log('PASS full-size showroom, interrupted pickup retains stock, guest sees loader and both pieces drive away after one sale');
  const code = await host.evaluate(() => window.__es.room.code);
  await host.evaluate(() => {
    const g = window.__es, site = g.sites.find(s => s.def.id === 'bakery');
    site.unlock('@buy');
    site.unlock('breadOven');
    site.shelves[0].pile.setCount(1);
    g.persist(true);
  });
  await visit(host, 'bakery');
  await host.evaluate(() => { window.__es.sites.find(s => s.def.id === 'bakery').services[0].spawnTimer = 10000; });
  await visit(guest, 'bakery');
  const breadOnDisplay = expected => {
    const s = window.__es.sites.find(s => s.def.id === 'bakery');
    const shelf = s.shelves.find(sh => sh.def.id === 'breadShelf');
    const stock = shelf.mesh?.getObjectByName('shelf-stock-bread');
    return stock?.count === expected && stock.visible === (expected > 0) && shelf.pile.count === expected;
  };
  await guest.waitForFunction(breadOnDisplay, 1);
  await host.evaluate(() => {
    const g = window.__es, s = g.sites.find(s => s.def.id === 'bakery');
    const till = s.services[0];
    s.spawnWalker(till, false);
    s.customers.at(-1).browse.want = 1;
  });
  await host.waitForFunction(() => {
    const s = window.__es.sites.find(s => s.def.id === 'bakery');
    return s.customers.some(c => c.extras.some(line => line.product === 'bread' && line.count === 1));
  });
  await guest.waitForFunction(breadOnDisplay, 0);
  const landedAtSlot = await host.evaluate(() => {
    const g = window.__es, s = g.sites.find(s => s.def.id === 'bakery');
    const shelf = s.shelves.find(sh => sh.def.id === 'breadShelf'), stock = shelf.mesh.getObjectByName('shelf-stock-bread');
    stock.updateWorldMatrix(true, false);
    const m = stock.matrix.clone();
    stock.getMatrixAt(0, m);
    const onShelf = stock.localToWorld(stock.position.clone().setFromMatrixPosition(m));
    const at = shelf.pile.nextPos(onShelf.clone());
    g.player.stack.push('bread', 'bread', g.player.x, 1, g.player.z);
    [g.player.x, g.player.z] = [s.x0 + shelf.def.restock[0], shelf.def.restock[1]];
    return at.distanceTo(onShelf) < 0.001;
  });
  assert.ok(landedAtSlot, 'restock targets the rotated basket slot');
  await guest.waitForFunction(breadOnDisplay, 1);
  await guest.close();
  await host.close();
  const returning = await enter('Returning player', code);
  await returning.waitForFunction(breadOnDisplay, 1);
  console.log('PASS both screens see the last loaf picked up, the player restocks the empty basket, and the room reopens with that loaf');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
