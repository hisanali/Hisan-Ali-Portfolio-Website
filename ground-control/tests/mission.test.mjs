// Phase 02 checks from the plan: train handling, mission rules and a full scripted run.
import test from 'node:test';
import assert from 'node:assert/strict';
import { STEP, TRACTOR, CART, TOW_RADIUS, newVehicle, newCart, stepVehicle, stepTrain, couple, specFor, angleBetween } from '../src/physics.js';
import { createMission, RULES } from '../src/mission.js';
import { createRun, playMission } from './autopilot.mjs';

const train = n => { const car = newVehicle(0, 0, 0), carts = Array.from({ length: n }, (_, i) => newCart(0, 4 + i * 3.9, 0)); couple(car, carts); return { car, carts }; };
const run = (t, input, seconds) => { const spec = specFor(t.carts.length); for (let s = 0; s < seconds - 1e-9; s += STEP) { stepVehicle(t.car, input, spec); if (!stepTrain(t.car, t.carts, t.car.v * STEP)) return false; } return true; };

test('with three loaded carts: 25 km/h in about 9 s and 4.5 m to stop', () => {
  const t = train(3); run(t, { throttle: 1 }, 8.6); assert.ok(t.car.v * 3.6 < 25); run(t, { throttle: 1 }, 0.6); assert.ok(Math.abs(t.car.v * 3.6 - 25) < 0.01);
  const z = t.car.z; run(t, { brake: true }, 3); assert.equal(t.car.v, 0); assert.ok(Math.abs(Math.abs(t.car.z - z) - 4.5) < 0.1, `stopped in ${Math.abs(t.car.z - z).toFixed(2)} m`);
});

test('carts keep their 3.9 m spacing and sit still when parked', () => {
  const t = train(3); run(t, { throttle: 0.4, steer: 0.5 }, 12); run(t, { brake: true }, 3);
  const all = [t.car, ...t.carts]; for (let i = 1; i < all.length; i++) { const f = [Math.sin(all[i].heading), -Math.cos(all[i].heading)], tip = [all[i].x + f[0] * CART.tipToCentre, all[i].z + f[1] * CART.tipToCentre];
    const p = all[i - 1], pf = [Math.sin(p.heading), -Math.cos(p.heading)], back = i === 1 ? TRACTOR.length / 2 : CART.rear, hook = [p.x - pf[0] * back, p.z - pf[1] * back]; assert.ok(Math.hypot(tip[0] - hook[0], tip[1] - hook[1]) < 0.01, 'drawbar stays on its pin'); }
  const before = JSON.stringify(t); run(t, { brake: true }, 2); assert.equal(JSON.stringify(t), before, 'no jitter at rest');
});

test('on full tow lock each cart runs about 0.25 m inside the one ahead and the train does not fold', () => {
  const t = train(3), spec = specFor(3); for (let i = 0; i < 60 / STEP; i++) { t.car.v = 1; stepVehicle(t.car, { throttle: 0.3, steer: 1 }, spec); assert.ok(stepTrain(t.car, t.carts, t.car.v * STEP), 'no fold going forward'); }
  const R = TRACTOR.wheelbase / Math.tan(t.car.steer); assert.ok(Math.abs(R - TOW_RADIUS) < 0.01, `tow radius ${R.toFixed(2)} m`);
  const h = t.car.heading, cx = t.car.x - Math.sin(h) * TRACTOR.wheelbase / 2 + Math.cos(h) * R, cz = t.car.z + Math.cos(h) * TRACTOR.wheelbase / 2 + Math.sin(h) * R;
  const rad = o => Math.hypot(o.x - cx, o.z - cz), r = [rad(t.car), ...t.carts.map(rad)], cuts = [r[1] - r[2], r[2] - r[3]];
  for (const c of cuts) assert.ok(c > 0.15 && c < 0.4, `cut ${cuts.map(c => c.toFixed(2))}`);
});

test('reversing one cart a short way holds, reversing three folds', () => {
  const one = train(1); one.carts[0].heading = 0.03; assert.ok(run(one, { throttle: -0.5 }, 2.5), 'one cart, 2.5 s');
  const three = train(3); three.carts[0].heading = 0.03; let folded = false; for (let i = 0; i < 40 && !folded; i++) folded = !run(three, { throttle: -1 }, 1); assert.ok(folded, 'three carts fold in reverse');
});

test('train handling is the same at 30, 60 and 120 frames per second', () => {
  const go = fps => { const t = train(3), spec = specFor(3); let acc = 0, time = 0; const input = s => ({ throttle: s < 5 ? 1 : 0.3, steer: s > 2 && s < 6 ? 0.7 : 0, brake: s > 9 });
    for (let f = 0; f < fps * 11; f++) { acc += 1 / fps; while (acc >= STEP - 1e-12) { stepVehicle(t.car, input(time), spec); stepTrain(t.car, t.carts, t.car.v * STEP); time += STEP; acc -= STEP; } } return t.carts[2]; };
  const a = go(30), b = go(60), c = go(120); for (const k of ['x', 'z']) { assert.ok(Math.abs(a[k] - c[k]) < 0.03, `${k}: ${a[k]} vs ${c[k]}`); assert.ok(Math.abs(b[k] - c[k]) < 0.03); }
});

test('a full train costs far less than 1 ms of physics per frame', () => {
  const t = train(3), spec = specFor(3), t0 = performance.now(), frames = 2000; for (let f = 0; f < frames * 4; f++) { stepVehicle(t.car, { throttle: 0.5, steer: 0.2 }, spec); stepTrain(t.car, t.carts, t.car.v * STEP); }
  const per = (performance.now() - t0) / frames; assert.ok(per < 0.2, `${per.toFixed(4)} ms for the four steps of a 30 fps frame`);
});

test('parking readings match the plan to 0.02 m', () => {
  const r = createRun(), m = r.mission, [x, z] = r.S.train.tractor; const read = m.reading({ x, z, heading: Math.PI });
  assert.ok(Math.abs(read.stop) < 0.02 && Math.abs(read.side) < 0.02 && read.angle < 0.01, JSON.stringify(read));
  assert.equal(m.reading({ x: x + 0.2, z: z - 0.5, heading: Math.PI }).stop, -0.5); assert.equal(m.reading({ x: x + 0.2, z, heading: Math.PI }).side, 0.2);
  assert.ok(m.inTolerance({ stop: 0.3, side: -0.25, angle: 4 })); assert.ok(!m.inTolerance({ stop: 0.31, side: 0, angle: 0 }));
});

test('rules: the seat is locked until the walk-round is done, the wing line ends the attempt', () => {
  const r = createRun(), m = r.mission; assert.ok(!m.canSit()); m.step = 3; ['tyres', 'pin', 'charge', 'beacon'].forEach(c => m.checks.add(c)); assert.ok(!m.canSit()); m.unplugged = true; assert.ok(m.canSit());
  const f = createMission(r.DATA); f.step = 8; f.coupled = true; f.update({ player: { x: 0, z: 0, driving: true }, car: { x: 127.8, z: -377.2, heading: Math.PI, v: 0.5 }, carts: r.carts }, STEP); assert.match(f.failed, /wing line/);
});

test('rules: speeding, leaving the lane and crossing off the zebra cost points', () => {
  const r = createRun(), m = r.mission; m.kit = true; m.step = 2; const w = { player: { x: 75, z: -336, driving: false }, car: r.car, carts: r.carts }; m.update(w, STEP); assert.equal(m.penalties[0].why, 'Crossed the road off the marked crossing');
  const s = createMission(r.DATA); s.step = 6; s.coupled = true; const lane = { player: { x: 0, z: 0, driving: true }, car: { x: 113.2, z: -360, heading: 0, v: 3 }, carts: [] };
  for (let i = 0; i < 2.2 / STEP; i++) s.update(lane, STEP); assert.equal(s.penalties.find(p => p.why === 'Over the speed limit').points, 4);
  lane.car.x = 111.2; s.update(lane, STEP); lane.car.x = 113; s.update(lane, STEP); lane.car.x = 111.2; s.update(lane, STEP); assert.equal(s.penalties.find(p => p.why === 'Left the equipment lane').count, 2);
});

test('a scripted crew member finishes Mission 01 inside tolerance, on par, without a collision', () => {
  const r = playMission(), res = r.mission.result;
  console.log(`      autopilot: ${res.grade} ${res.total}/100 in ${Math.floor(res.time / 60)}:${String(Math.floor(res.time % 60)).padStart(2, '0')}, reading ${JSON.stringify(res.reading)}, penalties ${JSON.stringify(res.penalties)}`);
  assert.ok(r.mission.inTolerance(res.reading)); assert.equal(r.log.bumps, 0); assert.ok(res.time <= RULES.par, `time ${res.time.toFixed(0)} s against par ${RULES.par}`); assert.ok(res.total >= 90, `score ${res.total}`);
  for (const c of r.carts) assert.ok(Math.abs(c.x - r.S.cartBox.centre) < 0.4 && c.z > r.S.cartBox.z[0] - 0.2 && c.z < r.S.cartBox.z[1], `cart inside the box: ${c.x.toFixed(2)}, ${c.z.toFixed(2)}`);
});
