// Exercise the actual rendered pixels. A shader can fail to compile even when the TypeScript build passes.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 700 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /shader|WebGL|GL_INVALID/i.test(message.text())) errors.push(message.text());
  });
  await page.goto(new URL('?world=street', process.env.ES_URL ?? 'http://localhost:5183/').href);
  const consent = page.getByRole('button', { name: 'Essential only', exact: true });
  if (await consent.isVisible()) await consent.click();
  await page.locator('.boot-play').click();
  const result = await page.evaluate(() => {
    const g = window.__es, stage = g.stage, player = g.player;
    g.running = false;
    g.goal = null;
    g.save.clock = 0.48;
    stage.setView('left');
    stage.setZoom(0.88, true);
    stage.camera.zoom = 1.9;
    stage.camera.updateProjectionMatrix();
    const focus = (x, z) => {
      stage.snapTo(x - 1, z + 2.4);
      stage.follow(x - 1, z + 2.4, 0);
    };
    const buffer = document.createElement('canvas');
    buffer.width = 390; buffer.height = 700;
    const ctx = buffer.getContext('2d', { willReadFrequently: true });
    const pixels = () => {
      stage.render(16, 0);
      ctx.drawImage(stage.renderer.domElement, 0, 0, buffer.width, buffer.height);
      return ctx.getImageData(0, 0, buffer.width, buffer.height).data;
    };
    const different = (a, b) => {
      let count = 0;
      for (let i = 0; i < a.length; i += 4) {
        if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 12) count++;
      }
      return count;
    };
    const car = g.street.traffic[0].mesh;
    car.position.set(13, -0.12, 10.25);
    const shadow = car.getObjectByName('car-ground-shadow');
    const shadows = [];
    for (const [quality, heading] of [['low', 0], ['auto', 0.65], ['high', 1.57]]) {
      stage.setQuality(quality);
      stage.setTime(g.save.clock);
      car.position.x += 1.15;
      car.rotation.y = heading;
      focus(car.position.x, car.position.z);
      shadow.visible = false;
      const without = pixels();
      shadow.visible = true;
      shadows.push(different(without, pixels()));
    }
    const water = stage.scene.getObjectByName('garden-water');
    focus(water.position.x, water.position.z);
    // Isolate the fountain from ambient traffic so only real changes to its pixels can pass.
    for (const traffic of g.street.traffic) traffic.mesh.visible = false;
    const still = pixels();
    const idle = different(still, pixels());
    g.street.update(0.27, water.position.x);
    const flow = different(still, pixels());

    const walk = (x, y, steps) => {
      player.vx = 0; player.vz = 0;
      for (let i = 0; i < steps; i++) player.move(1 / 60, { x, y }, 0, g.playerObstacles(), 0);
    };
    player.x = water.position.x; player.z = 1;
    walk(0, 1, 260);
    const basinStop = player.z - water.position.z;
    walk(1, 0, 46);
    walk(0, 1, 200);
    const behindBasin = player.z < water.position.z - 0.8;
    player.x = water.position.x + 2.5; player.z = 1;
    walk(0, 1, 110);
    const wallStop = player.z;
    const lane = [[1.12,-2.46], [1.90,-3.55], [2.02,-4.85], [1.77,-5.96], [1.02,-6.81]];
    const circuits = [-1, 1].map(side => {
      player.x = water.position.x;
      player.z = 0.9;
      player.vx = player.vz = 0;
      const route = [[0,-1.4], ...lane.map(([x,z]) => [side*x,z]), [0,-7.10],
        ...lane.slice().reverse().map(([x,z]) => [-side*x,z]), [0,-1.4], [0,0.9]];
      return route.every(([x,z]) => {
        for (let frame = 0; frame < 130; frame++) {
          const dx = water.position.x + x - player.x, dz = z - player.z;
          const distance = Math.hypot(dx, dz);
          if (distance < 0.11) return true;
          player.move(1/60, { x: dx/distance, y: -dz/distance }, 0, g.playerObstacles(), 0);
        }
        return false;
      });
    });
    // The sign face must move relative to its backing from both sides of the street,
    // even with real-time shadows off. A word painted on the board would give zero.
    const board = g.sites[0].shell.group.getObjectByName('shop-sign-burger');
    const letters = board.getObjectByName('raised-shop-name');
    const relief = [];
    stage.setQuality('low');
    for (const view of ['left', 'right']) {
      stage.setView(view);
      const x = board.position.x + (view === 'left' ? -1.04 : 1.04), z = board.position.z + 2.45;
      stage.snapTo(x, z);
      stage.follow(x, z, 2, board.position.y);
      letters.scale.z = 0.01;
      const flat = pixels();
      letters.scale.z = 1;
      relief.push(different(flat, pixels()));
    }
    return { shadows, idle, flow, basinStop, behindBasin, wallStop, circuits, relief };
  });
  const terraces = await page.evaluate(() => {
    const g = window.__es, player = g.player, checks = [];
    g.persist = () => {};
    for (const site of g.sites) {
      const patio = site.tables.find(t => t.def.id === 'patio' && t.def.model === 'patio');
      if (!patio) continue;
      if (!site.owned) site.unlock('@buy');
      for (const p of site.producers) if (p.def.unlock) site.unlock(p.def.id);
      const counter = site.services.find(s => s.def.id === patio.def.for);
      counter.def.dineChance = 1;
      for (const t of site.tables) if (t !== patio) t.trash.setCount(1);
      for (let i = 0; i < 2; i++) {
        site.spawnWalker(counter, false);
        const diner = site.customers.at(-1);
        [diner.x, diner.z] = site.slotPos(counter, 0);
        site.completeSale(counter, diner);
      }
      const door = site.def.shell.door.map(x => site.x0 + x);
      const usesDoor = site.customers.slice(-2).every(diner => {
        let x = diner.x, z = diner.z;
        for (let i = 0; i < diner.path.length; i += 2) {
          const nx = diner.path[i], nz = diner.path[i + 1];
          if (z < 0 && nz >= 0) {
            const crossing = x + (nx - x) * -z / (nz - z);
            return crossing >= door[0] && crossing <= door[1];
          }
          x = nx; z = nz;
        }
        return false;
      });
      for (let frame = 0; frame < 900 && !patio.seats.every(s => s.who?.sitting); frame++) {
        site.updateCustomers(1 / 60);
      }
      const eating = patio.seats.every(({ who, x, z }) => who?.mealTray && who.sitting && who.x === x && who.z === z);
      g.rebuildCollision();
      const lane = 1.47;
      const passes = [-1, 1].map(direction => {
        player.x = patio.x - direction * 1.65; player.z = lane;
        player.vx = player.vz = 0;
        for (let frame = 0; frame < 120 && direction * (player.x - patio.x) < 1.65; frame++) {
          player.move(1 / 60, { x: direction, y: 0 }, 0, g.playerObstacles(), 0);
          if (Math.abs(player.z - lane) > 0.01) return false;
        }
        return direction * (player.x - patio.x) >= 1.65;
      });
      const diners = patio.seats.map(s => s.who);
      for (const diner of diners) if (diner) diner.eatT = 0;
      site.updateCustomers(1 / 60);
      const leavesStreetSide = diners.every(d => d?.state === 'leave' && d.path.every((v, i) => i % 2 === 0 || v > 0));
      checks.push({ shop: site.def.id, usesDoor, eating, passes, leavesStreetSide });
    }
    return checks;
  });
  assert.equal(terraces.length, 5);
  for (const t of terraces) {
    assert.ok(t.usesDoor && t.eating && t.leavesStreetSide && t.passes.every(Boolean), JSON.stringify(t));
  }
  console.log('PASS both diners reach each terrace through the door and the player walks straight past in both directions');
  assert.ok(result.relief.every(n => n > 100), 'raised lettering moves against the backing in both views: ' + result.relief);
  assert.deepEqual(errors, []);
  assert.ok(result.shadows.every(n => n > 100), 'visible moving-car shadow at each heading and quality: ' + result.shadows);
  assert.ok(result.circuits.every(Boolean), 'walk a full loop in each direction and exit the garden gate');
  assert.equal(result.idle, 0, 'frozen fountain remains still');
  assert.ok(result.flow > 100, 'visible fountain flow: ' + result.flow);
  assert.ok(result.basinStop > 1.30 && result.basinStop < 1.85 && result.behindBasin && result.wallStop > 0.3,
    'walk through the gate, around the basin, and stop at the wall: ' + JSON.stringify(result));
  console.log('PASS car shadow at three headings and quality settings, moving water, and garden collisions', result);
} finally {
  await browser.close();
}
