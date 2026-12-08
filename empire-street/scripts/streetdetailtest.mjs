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
  await page.goto(process.env.ES_URL ?? 'http://localhost:5183/');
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
    walk(0, 1, 150);
    const basinStop = player.z - water.position.z;
    walk(1, 0, 27);
    walk(0, 1, 115);
    const behindBasin = player.z < water.position.z - 0.8;
    player.x = water.position.x + 2.5; player.z = 1;
    walk(0, 1, 60);
    return { shadows, idle, flow, basinStop, behindBasin, wallStop: player.z };
  });
  assert.deepEqual(errors, []);
  assert.ok(result.shadows.every(n => n > 100), 'visible moving-car shadow at each heading and quality: ' + result.shadows);
  assert.equal(result.idle, 0, 'frozen fountain remains still');
  assert.ok(result.flow > 100, 'visible fountain flow: ' + result.flow);
  assert.ok(result.basinStop > 1.30 && result.basinStop < 1.85 && result.behindBasin && result.wallStop > 0.3,
    'walk through the gate, around the basin, and stop at the wall: ' + JSON.stringify(result));
  console.log('PASS car shadow at three headings and quality settings, moving water, and garden collisions', result);
} finally {
  await browser.close();
}
