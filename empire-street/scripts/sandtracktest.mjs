// Drive the actual roadster over each surface, then follow one tide all the way back out.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const browser = await webkit.launch();
try {
  const page = await browser.newPage({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error' && /shader|GL_INVALID/i.test(msg.text())) errors.push(msg.text());
  });
  await page.goto(new URL('?world=street', process.env.ES_URL || 'http://localhost:5183/').href);
  await page.locator('.boot-play').click();
  await page.waitForFunction(() => window.__es?.running);
  const results = await page.evaluate(() => {
    const g = window.__es,
      h = g.homeCars;
    g.running = false;
    g.persist = () => {};
    g.street.update(0, 301);
    for (const id of ['plot', 'ground', 'garden', 'garage', 'car']) g.home.build(id);
    g.rebuildCollision();
    h.render(g.time);
    const car = h.cars.get(1);
    const geometry = g.stage.scene.getObjectByName('Tyre imprints in beach sand').geometry;
    const { contact, life } = geometry.attributes;
    const checks = [],
      dt = 1 / 60;
    let tick = 0;
    const check = (value, label) => {
      if (!value) throw Error(label);
      checks.push(label);
    };
    function start(x, z, rot) {
      car.driving = false;
      h.render(g.time);
      h.apply(1, { x, z, rot, driving: true });
      h.move(0);
      g.stage.snapTo(x, z);
      g.render(0, 16);
    }
    function frame() {
      g.time += dt;
      g.save.clock = (g.save.clock + dt / 240) % 1;
      g.movePlayer(dt);
      if (++tick % 6 === 0) g.render(0.1, 16);
      else h.render(g.time);
    }
    function drive(x, z) {
      const yaw = g.stage.yaw;
      for (let i = 0; i < 420; i++) {
        const dx = x - car.x,
          dz = z - car.z,
          distance = Math.hypot(dx, dz);
        if (distance < 0.14) return;
        const power = Math.min(0.48, Math.max(0.12, distance * 0.24)) / distance;
        g.input.x = (dx * Math.cos(yaw) - dz * Math.sin(yaw)) * power;
        g.input.y = (-dx * Math.sin(yaw) - dz * Math.cos(yaw)) * power;
        frame();
      }
      throw Error('Car stopped at ' + [car.x, car.z] + ' on way to ' + [x, z]);
    }
    const count = () => geometry.instanceCount;
    for (const [x, name] of [
      [244.1, 'limestone'],
      [267, 'gravel'],
      [288.25, 'timber'],
    ]) {
      start(x, -10, Math.PI);
      drive(x, -17);
      check(count() === 0, name + ' approach stays clear');
    }
    start(232, -16.5, Math.PI / 2);
    drive(237.5, -16.5);
    check(count() === 0, 'the service road stays clear');
    start(91.8, 28, 0);
    drive(91.8, 37);
    check(count() === 0, 'driving over grass leaves no sand imprints');
    start(247.8, -17.5, Math.PI / 2);
    drive(255.3, -17.5);
    const lanes = Array.from({ length: count() }, (_, i) => contact.getY(i) + 17.5);
    check(
      lanes.length >= 36 &&
        lanes.every((d) => Math.abs(Math.abs(d) - 0.82) < 0.012) &&
        lanes.filter((d) => d > 0).length === lanes.filter((d) => d < 0).length,
      'two tracks directly behind the rear tyres',
    );
    const straight = count();
    drive(257.8, -17.1);
    drive(258.18, -16.93);
    check(
      count() > straight + 12 && Math.abs(contact.getW(count() - 1)) > 0.16,
      'each track bends through a real steering turn',
    );
    start(255.2, -17.5, Math.PI / 2);
    const reverse = count();
    drive(251.8, -17.5);
    check(
      count() > reverse + 15 &&
        contact.getX(count() - 1) < contact.getX(reverse + 2) &&
        contact.getZ(count() - 1) > 0.97,
      'reverse leaves the same tread orientation',
    );
    g.input.x = g.input.y = 0;
    h.speed = 0;
    const idle = count();
    for (let i = 0; i < 100; i++) frame();
    check(count() === idle, 'a stationary car adds no prints');
    Object.assign(car, { x: 295, z: -15 });
    h.render(g.time);
    check(count() === idle, 'a relocated car leaves no line across the beach');
    // At this latitude the offshore tyre runs on tidal sand and the inshore tyre stays dry.
    g.save.clock = (120 + 0.15) / 240;
    start(289.3, -64.3, Math.PI / 2);
    const waveStart = count();
    drive(297.5, -64.3);
    g.input.x = g.input.y = 0;
    h.speed = 0;
    const damp = [],
      dry = [];
    for (let i = waveStart; i < count(); i++) (contact.getY(i) < -64 ? damp : dry).push(i);
    check(damp.length >= 8 && dry.length >= 20, 'both wet and dry sand are reachable by driving');
    for (let i = 0; i < 540; i++) frame();
    const gone = (i) => life.getZ(i) <= g.time;
    check(damp.every(gone) && dry.every((i) => !gone(i)), 'the wave erases only the prints it reaches');
    for (let i = 0; i < 360; i++) frame();
    check(damp.every(gone) && dry.every((i) => !gone(i)), 'receding water leaves the washed sand clean');
    g.save.clock = 0.95;
    g.stage.snapTo(car.x, car.z);
    g.render(0.1, 16);
    check(
      g.stage.night > 0.65 && g.street.beachLife.tyreTracks.mesh.visible,
      'tracks still draw in the night scene',
    );
    g.time += 46;
    h.render(g.time);
    check(!g.street.beachLife.tyreTracks.mesh.visible, 'old imprints expire while the car is parked');
    return checks;
  });
  assert.deepEqual(errors, []);
  console.log('PASS', results.join(', '));
} finally {
  await browser.close();
}
