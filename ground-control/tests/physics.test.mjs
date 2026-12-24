// Handling checks from the Phase 00 plan that do not need a browser.  node --test ground-control/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { STEP, TRACTOR, newVehicle, stepVehicle, overlaps, pushOut } from '../src/physics.js';

const run = (s, input, seconds, dt = STEP) => { for (let t = 0; t < seconds - 1e-9; t += dt) stepVehicle(s, input, TRACTOR, dt); return s; };

test('reaches 25 km/h in about 6 s and never exceeds it', () => {
  const s = newVehicle(0, 0, 0); run(s, { throttle: 1 }, 5.5); assert.ok(s.v * 3.6 < 25);
  run(s, { throttle: 1 }, 0.6); assert.ok(Math.abs(s.v * 3.6 - 25) < 0.01); run(s, { throttle: 1 }, 5); assert.ok(s.v * 3.6 <= 25.0001);
});

test('brakes from 25 km/h to rest in 3.4 m and stays at rest', () => {
  const s = newVehicle(0, 0, 0); run(s, { throttle: 1 }, 8); const z0 = s.z; run(s, { brake: true }, 3);
  assert.equal(s.v, 0); assert.ok(Math.abs(Math.abs(s.z - z0) - 3.4) < 0.1, `stopped in ${Math.abs(s.z - z0).toFixed(2)} m`);
  const z1 = s.z; run(s, { brake: true }, 1); assert.equal(s.z, z1);
});

test('turning circle is 6.5 m at the outer front wheel', () => {
  const s = newVehicle(0, 0, 0); run(s, { throttle: 0.2, steer: 1 }, 3); // settle on full lock at low speed
  const rear = Math.abs(TRACTOR.wheelbase / Math.tan(s.steer)), outer = Math.hypot(rear + TRACTOR.track / 2, TRACTOR.wheelbase);
  assert.ok(Math.abs(outer * 2 - 6.5) < 0.05, `circle ${(outer * 2).toFixed(2)} m`);
});

test('steering is limited at speed', () => {
  const s = newVehicle(0, 0, 0); run(s, { throttle: 1 }, 8); run(s, { throttle: 1, steer: 1 }, 2);
  assert.ok(s.v * s.v / TRACTOR.wheelbase * Math.tan(s.steer) <= TRACTOR.lateral + 0.01);
});

test('reverse is capped at 8 km/h and heads backwards', () => {
  const s = newVehicle(0, 0, 0); run(s, { throttle: -1 }, 6); assert.ok(Math.abs(s.v * 3.6 + 8) < 0.01); assert.ok(s.z > 0, 'facing north, reversing moves south');
});

test('same result at 30, 60 and 120 frames per second', () => {
  const drive = fps => { const s = newVehicle(0, 0, 0); let acc = 0; const input = t => ({ throttle: t < 4 ? 1 : 0.3, steer: t > 2 && t < 5 ? 0.6 : 0, brake: t > 7 });
    for (let f = 0, t = 0; f < fps * 9; f++) { acc += 1 / fps; while (acc >= STEP - 1e-12) { stepVehicle(s, input(t)); t += STEP; acc -= STEP; } } return s; };
  const a = drive(30), b = drive(60), c = drive(120);
  for (const k of ['x', 'z', 'heading']) { assert.ok(Math.abs(a[k] - c[k]) < 0.02, `${k} 30 vs 120: ${a[k]} ${c[k]}`); assert.ok(Math.abs(b[k] - c[k]) < 0.02, `${k} 60 vs 120`); }
});

test('walls stop a walker cleanly and ignore boxes overhead', () => {
  const wall = { x0: 0, x1: 10, z0: -0.15, z1: 0.15, y0: 0, y1: 3 }, roof = { x0: -5, x1: 5, z0: 1, z1: 9, y0: 6, y1: 7 };
  const p = pushOut({ x: 5, z: 0.3 }, 0.35, [wall, roof]); assert.ok(Math.abs(p.z - 0.5) < 1e-9);
  assert.equal(overlaps(0, 5, 0.35, [wall, roof]), null); assert.equal(overlaps(5, 0.2, 0.35, [wall, roof]), wall);
  wall.off = true; assert.equal(overlaps(5, 0.2, 0.35, [wall, roof]), null);
});
