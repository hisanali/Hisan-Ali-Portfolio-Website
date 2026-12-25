// Follow the actual queue through a sale, an abandoned order and the rear turn.
// A car's centre can be off the plot while its doors or bumper still pass through the fence.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(new URL('?world=street', process.env.ES_URL ?? 'http://localhost:5183/').href);
  const consent = page.getByRole('button', { name: 'Essential only', exact: true });
  if (await consent.isVisible()) await consent.click();
  await page.locator('.boot-play').click();
  const results = await page.evaluate(() => {
    const g = window.__es, site = g.sites[0];
    g.running = false;
    g.persist = () => {};
    g.save.flags['@serve'] = true;
    g.save.cash = 1e8;
    site.setLive(true);
    for (const id of ['grill1', 'takeaway', 'drive']) site.unlock(id);
    const service = site.services.find(s => s.def.id === 'drive');
    const results = [];
    for (const owned of [false, true]) {
      if (owned) g.home.build('plot');
      if (g.home.has('plot') !== owned) throw Error('Plot ownership did not change');
      const west = g.home.ground.find(b => b.z0 < -15 && b.z1 === 0 && b.x1 < -30);
      const east = g.home.ground.find(b => b.z0 < -15 && b.z1 === 0 && b.x0 > -10);
      const back = g.home.ground.find(b => b.x1 - b.x0 > 30 && b.z1 < -14);
      const boxes = [west, east, back];
      if (boxes.includes(undefined)) throw Error('Home fence collision geometry missing');
      // The whole plot including the fence posts, even before the house is built.
      const lot = { x0: west.x0, x1: east.x1, z0: back.z0, z1: 0 };
      const dt = 1 / 60;
      let hits = 0, clearance = Infinity;
      const sample = car => {
        const sin = Math.sin(car.rot), cos = Math.cos(car.rot);
        // Separating axes of the car and the lot, using the actual bounds of the car model.
        const b = car.mesh.geometry;
        if (!b.boundingBox) b.computeBoundingBox();
        const bounds = b.boundingBox;
        const hw = Math.max(-bounds.min.x, bounds.max.x), hl = Math.max(-bounds.min.z, bounds.max.z);
        const lotW = (lot.x1 - lot.x0) / 2, lotL = (lot.z1 - lot.z0) / 2;
        const dx = car.x - lot.x0 - lotW, dz = car.z - lot.z0 - lotL;
        const gap = Math.max(
          Math.abs(dx) - lotW - hw * Math.abs(cos) - hl * Math.abs(sin),
          Math.abs(dz) - lotL - hw * Math.abs(sin) - hl * Math.abs(cos),
          Math.abs(dx * cos - dz * sin) - hw - lotW * Math.abs(cos) - lotL * Math.abs(sin),
          Math.abs(dx * sin + dz * cos) - hl - lotW * Math.abs(sin) - lotL * Math.abs(cos),
        );
        clearance = Math.min(clearance, gap);
        if (gap <= 0) hits++;
      };
      const tick = () => {
        site.updateCars(dt);
        for (const car of site.cars) sample(car);
      };
      const until = condition => {
        for (let i = 0; i < 1500 && !condition(); i++) tick();
        if (!condition()) throw Error('Queue or exit failed to advance');
      };
      for (const srv of site.services) srv.spawnTimer = 1e6;
      // Each arrival must clear the common spawn point before the next car can use it.
      for (let i = 0; i < 3; i++) {
        service.spawnTimer = 0;
        site.spawnCustomers(dt);
        until(() => service.cars.length === i + 1 && service.cars[i].x > site.x0 - 32);
      }
      until(() => service.cars.length === 3 && service.cars.every(c => c.atSlot));
      for (let i = 0; i < 3; i++) {
        const front = service.cars[0];
        until(() => front.atSlot && front.slot === 0);
        if (i === 1) {
          g.player.x = 8; g.player.z = 1;
          front.patience = 0;
        } else {
          g.player.x = site.wx(service.def.server[0]); g.player.z = service.def.server[1];
          for (const line of front.order) line.got = line.sent = line.need;
        }
        for (let t = 0; t < 300 && front.state !== 'exit'; t++) site.updateServices(dt);
        if (front.state !== 'exit') throw Error('Service failed to release car');
        tick();
      }
      until(() => !site.cars.length);
      results.push({ owned, hits, clearance });
    }
    return results;
  });
  console.log(results);
  assert.deepEqual(errors, []);
  assert.ok(results.every(r => r.hits === 0 && r.clearance > 0.15), 'car body must stay clear of the home fence at every step');
} finally {
  await browser.close();
}
