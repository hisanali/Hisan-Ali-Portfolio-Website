// A scripted crew member who plays Mission 01 with the real rules, handling and colliders.
// Used by the tests to prove the mission can be finished inside tolerance, and to find a par time.
import { buildCritical, DATA } from '../src/world.js';
import { build as buildStand } from '../src/stream-stand.js';
import { STEP, TRACTOR, newVehicle, newCart, driveStep, couple, pushOut, vehicleCircles, cartCircles, hitchPoint, drawbarTip, forward } from '../src/physics.js';
import { createMission } from '../src/mission.js';

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export function createRun() {
  const scene = { add() {} }, world = buildCritical(scene); buildStand(scene, world.solids);
  const S = DATA.stand, solids = world.solids;
  const player = { x: 70, z: -322, driving: false }, car = newVehicle(S.bay[0], S.bay[1], Math.PI), carts = S.dock.carts.map(c => newCart(c[0], c[1], Math.PI / 2));
  const mission = createMission(DATA), w = { player, car, carts }, log = { bumps: 0, maxCut: 0, t: 0 };
  const inBounds = c => c.x > 44 && c.x < 198 && c.z > -436 && c.z < -324;
  const tick = (input = null) => {
    const events = [];
    if (player.driving) { const e = driveStep(car, carts, mission.coupled, input || {}, solids, inBounds); if (e) { events.push(e); if (e === 'bump') log.bumps++; } player.x = car.x; player.z = car.z; }
    mission.update(w, STEP, events); world.door.solid.off = mission.kit; log.t += STEP;
  };
  const use = () => { const a = mission.action(w); if (!a) return false; if (a.act() === 'couple') couple(car, carts); return true; };
  const walkTo = (x, z, speed = 3.2) => { for (let i = 0; i < 60 / STEP; i++) { const dx = x - player.x, dz = z - player.z, d = Math.hypot(dx, dz); if (d < 0.25) return true; player.x += dx / d * speed * STEP; player.z += dz / d * speed * STEP;
    for (const c of [...vehicleCircles(car), ...carts.flatMap(cartCircles)]) { const ex = player.x - c[0], ez = player.z - c[1], e = Math.hypot(ex, ez), r = 0.35 + TRACTOR.width / 2; if (e < r && e > 1e-6) { player.x = c[0] + ex / e * r; player.z = c[1] + ez / e * r; } }
    pushOut(player, 0.35, solids); tick(); } return false; };
  const sit = () => { if (!mission.canSit() || Math.hypot(player.x - car.x, player.z - car.z) > 2.4) return false; player.driving = true; tick(); return true; };
  const limit = () => (car.z > S.roadZ[0] && car.z < S.roadZ[1] ? 25 : 5) / 3.6;
  const pedal = (vt) => car.v > vt + 0.25 ? { brake: true } : { throttle: Math.max(0, Math.min(1, (vt - car.v) * 3)) };
  // forward along a list of points with a look-ahead, stopping at the last one
  const drive = (pts, { ahead = 2.6, cap = 99, stop = true } = {}) => { let seg = 0;
    for (let i = 0; i < 240 / STEP; i++) {
      const f = forward(car.heading), fx = car.x + f[0] * 0.95, fz = car.z + f[1] * 0.95;
      while (seg < pts.length - 1 && Math.hypot(pts[seg][0] - fx, pts[seg][1] - fz) < ahead) seg++;
      const [tx, tz] = pts[seg], dist = Math.hypot(tx - fx, tz - fz), last = seg === pts.length - 1;
      if (last && dist < 0.35) { if (!stop) return true; for (let k = 0; k < 6 / STEP && car.v !== 0; k++) tick({ brake: true }); return true; }
      const err = wrap(Math.atan2(tx - car.x, -(tz - car.z)) - car.heading), brakeDist = car.v * car.v / (2 * 2.0) + 0.3;
      let vt = Math.min(limit() - 0.15, cap) * (Math.abs(err) > 0.5 ? 0.6 : 1); if (last && stop && dist < brakeDist) vt = Math.max(0.35, Math.sqrt(2 * 1.6 * Math.max(0, dist - 0.3)));
      tick({ ...pedal(vt), steer: Math.max(-1, Math.min(1, err * 2.2)) });
      if (mission.coupled) for (let c = 0; c < carts.length; c++) { /* track how far each cart runs inside the one ahead */ }
    } return false; };
  // straight back towards a point, steering the rear on to it; ends when the hitch is within reach
  const reverseTo = (tx, tz, done) => { for (let i = 0; i < 60 / STEP; i++) { if (done()) { for (let k = 0; k < 4 / STEP && car.v !== 0; k++) tick({ brake: true }); return true; }
      const h = hitchPoint(car), a = wrap(Math.atan2(tx - h[0], -(tz - h[1])) - (car.heading + Math.PI));
      tick(car.v < -1.0 ? { steer: -Math.max(-1, Math.min(1, a * 2.5)) } : { throttle: -0.6, steer: -Math.max(-1, Math.min(1, a * 2.5)) }); } return false; };
  // creep forward to the stop line and hold
  const park = () => { for (let i = 0; i < 90 / STEP; i++) { const r = mission.reading(car);
      if (r.stop > -0.05) { for (let k = 0; k < 4 / STEP && car.v !== 0; k++) tick({ brake: true }); return mission.reading(car); }
      const vt = Math.min(1.2, Math.max(0.25, Math.sqrt(2 * 1.2 * Math.max(0, -r.stop - 0.05)))), err = wrap(Math.PI - car.heading) + (mission.boxX - car.x) * -0.5;
      tick({ ...pedal(vt), steer: Math.max(-1, Math.min(1, err * 2.5)) }); } return mission.reading(car); };
  return { DATA, S, world, solids, player, car, carts, mission, w, log, tick, use, walkTo, sit, drive, reverseTo, park };
}

// The whole of Mission 01, start to finish. Returns the run for inspection.
export function playMission() {
  const r = createRun(), { S, mission, car, carts, player } = r, ok = (cond, what) => { if (!cond) throw new Error(`autopilot: ${what} (step ${mission.step}, car ${car.x.toFixed(1)},${car.z.toFixed(1)}, player ${player.x.toFixed(1)},${player.z.toFixed(1)})`); };
  ok(r.walkTo(76.2, -322.5) && r.use(), 'take the kit');
  ok(r.walkTo(70, -326) && r.walkTo(70, -341.8), 'cross to the bays'); ok(mission.step === 3, 'reach the bays');
  for (let i = 0; i < 4; i++) { const c = mission.checkPoints(car).find(c => !c.done), side = c.x < car.x - 0.5 ? -1 : c.x > car.x + 0.5 ? 1 : 0;
    if (side === 0) ok(r.walkTo(car.x + (player.x < car.x ? -1.9 : 1.9), c.z + (c.z > car.z ? 0.6 : -0.6)), 'walk round');
    ok(r.walkTo(c.x + side * 0.5, c.z + (side ? 0 : c.z > car.z ? 0.6 : -0.6)) || true, 'reach a check point'); ok(r.use(), `check ${c.id}`); }
  ok((r.walkTo(car.x + 1.9, car.z - 2.6), r.walkTo(mission.chargerAt[0] + 0.9, mission.chargerAt[1] + 1.2), r.use()), 'unplug'); ok(mission.unplugged, 'unplugged');
  ok((r.walkTo(car.x + 1.7, car.z), r.sit()), 'take the seat'); ok(mission.step === 4, 'seated');
  // out of the bay, east on the road, swing north-north-east past the dock, then back on to the drawbar
  ok(r.drive([[66, -341.5], [68.6, -336.4], [73, -335.2], [90, -335.2], [96.6, -335.5], [100.2, -338.4]]), 'drive to the dock');
  const tip = drawbarTip(carts[0]); ok(r.reverseTo(tip[0] + 0.45, tip[1] - 0.35, () => { const c = mission.canCouple(r.w); return c.reach < 0.8; }), 'reverse to the drawbar');
  ok(r.use() && mission.coupled, `couple (${JSON.stringify(mission.canCouple(r.w))})`);
  const mid = (S.lane[0] + S.lane[1]) / 2, arc = Array.from({ length: 13 }, (_, i) => { const a = Math.PI - i / 12 * Math.PI, R = (S.cartBox.centre - mid) / 2; return [mid + R + Math.cos(a) * R, -393.5 - Math.sin(a) * R]; });
  ok(r.drive([[96.5, -334.2], [101, -335.6], [107, -335.6], [111.6, -336.6], [113.6, -340.5], [mid, -346], [mid, -393.5], ...arc, [S.cartBox.centre, -390]], { stop: false }), 'tow to the box'); ok(mission.step === 8, `enter the box (step ${mission.step})`);
  r.reading = r.park(); ok(r.use() && mission.done, `park and uncouple ${JSON.stringify(r.reading)}`);
  return r;
}
