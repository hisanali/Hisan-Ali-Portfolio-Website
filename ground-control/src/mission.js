// Mission 01: first baggage run. Rules and scoring only, no rendering, so it runs in the game and in Node.
// The working rules here are invented for play. They are not real airport procedure.
import { TRACTOR, hitchPoint, drawbarTip, angleBetween, forward } from './physics.js';

export const RULES = { stop: 0.30, side: 0.25, angle: 4, par: 270, roadLimit: 25, standLimit: 5, coupleReach: 1.0, coupleAngle: 78 };
export const STEPS = [
  { t: 'Clock in', hint: 'Take your radio, tablet and vest from the charging dock.' },
  { t: 'Cross to the bays', hint: 'Leave by the crew door and use the marked crossing.' },
  { t: 'Check the tractor', hint: 'Walk round T-07, check four points, unplug the charger, take the seat.' },
  { t: 'Couple three carts', hint: 'Drive to the baggage dock and reverse up to the drawbar.' },
  { t: 'Tow along the road', hint: 'Head east on the service road. The limit is 25 km/h.' },
  { t: 'Up the equipment lane', hint: 'Turn into the A01 lane and hold walking pace, 5 km/h.' },
  { t: 'Turn behind the tail', hint: 'Swing right through the marked arc behind the aircraft.' },
  { t: 'Park in the cart box', hint: 'Roll south and stop on the yellow line, short of the red wing line.' }
];
const CHECKS = [['tyres', 'check the tyres', -1.15, 0.9], ['pin', 'check the hitch pin', 0, -2.0], ['charge', 'read the charge level', 1.15, 0.1], ['beacon', 'test the beacon', 0, 2.0]];
const deg = r => r * 180 / Math.PI;

export function createMission(D) {
  const S = D.stand, cb = S.cartBox;
  const m = { step: 1, time: 0, timing: false, done: false, failed: '', checks: new Set(), unplugged: false, kit: false, coupled: false, penalties: [], note: '', noteFor: 0,
    speeding: 0, flags: {}, result: null,
    kitAt: [77.4, -322.5], chargerAt: [S.bay[0], -352.85], stopZ: -376.9, wingZ: -375.7, boxX: cb.centre };

  const fine = (why, points) => { const p = m.penalties.find(q => q.why === why); if (p) { p.points += points; p.count++; } else m.penalties.push({ why, points, count: 1 }); m.note = `${why}: \u2212${points}`; m.noteFor = 4; };
  const edge = (key, now, why, points) => { if (now && !m.flags[key]) fine(why, points); m.flags[key] = now; };
  const near = (a, x, z, r) => Math.hypot(a.x - x, a.z - z) < r;

  m.checkPoints = car => { const f = forward(car.heading), r = [-f[1], f[0]]; return CHECKS.map(([id, label, side, ahead]) => ({ id, label, x: car.x + r[0] * side + f[0] * ahead, z: car.z + r[1] * side + f[1] * ahead, done: m.checks.has(id) })); };
  m.reading = car => { const f = forward(car.heading); return { stop: +(car.z + f[1] * TRACTOR.length / 2 - m.stopZ).toFixed(3), side: +(car.x - m.boxX).toFixed(3), angle: +deg(angleBetween(car.heading, Math.PI)).toFixed(2) }; };
  m.inTolerance = r => Math.abs(r.stop) <= RULES.stop && Math.abs(r.side) <= RULES.side && r.angle <= RULES.angle;
  m.canCouple = w => { const h = hitchPoint(w.car), t = drawbarTip(w.carts[0]); return { reach: Math.hypot(h[0] - t[0], h[1] - t[1]), angle: deg(angleBetween(w.car.heading, w.carts[0].heading)) }; };
  m.canSit = () => m.step > 3 || (m.checks.size === 4 && m.unplugged);

  // Where the player should go next, for the beacon and the tablet map.
  m.target = w => {
    if (m.done || m.failed) return null;
    switch (m.step) {
      case 1: return { x: m.kitAt[0], z: m.kitAt[1] };
      case 2: return { x: S.bay[0] + 1.6, z: S.bay[1] + 3 };
      case 3: { const c = m.checkPoints(w.car).find(c => !c.done); return c ? { x: c.x, z: c.z } : !m.unplugged ? { x: m.chargerAt[0], z: m.chargerAt[1] } : { x: w.car.x, z: w.car.z }; }
      case 4: { const t = drawbarTip(w.carts[0]); return { x: t[0], z: t[1] }; }
      case 5: return { x: (S.lane[0] + S.lane[1]) / 2, z: -344 };
      case 6: return { x: (S.lane[0] + S.lane[1]) / 2, z: -392 };
      case 7: return { x: cb.centre, z: -392 };
      default: return { x: cb.centre, z: m.stopZ - TRACTOR.length / 2 };
    }
  };

  // What E would do right now, as { label, act } or null.
  m.action = w => {
    if (m.done || m.failed) return null;
    const p = w.player;
    if (!p.driving) {
      if (m.step === 1 && near(p, m.kitAt[0], m.kitAt[1], 1.9)) return { label: 'take your radio, tablet and vest', act: () => { m.kit = true; m.step = 2; } };
      if (m.step === 3) {
        const c = m.checkPoints(w.car).find(c => !c.done && near(p, c.x, c.z, 1.1)); if (c) return { label: c.label, act: () => m.checks.add(c.id) };
        if (m.checks.size === 4 && !m.unplugged && near(p, m.chargerAt[0], m.chargerAt[1], 2.1)) return { label: 'unplug the charger', act: () => { m.unplugged = true; } };
      }
      return null;
    }
    if (Math.abs(w.car.v) > 0.6) return null;
    if (m.step === 4) { const c = m.canCouple(w); if (c.reach <= RULES.coupleReach && c.angle <= RULES.coupleAngle) return { label: 'drop the hitch pin', act: () => { m.coupled = true; m.step = 5; return 'couple'; } }; }
    if (m.step === 8 && w.car.v === 0 && m.reading(w.car).stop > -1.5) return { label: 'set the brake and pull the pin', act: () => {
      const r = m.reading(w.car); if (!m.inTolerance(r)) { fine('Parked outside tolerance', 2); m.note = 'Not inside tolerance yet. Adjust and try again.'; m.noteFor = 4; return; }
      m.coupled = false; m.done = true; m.timing = false; m.result = score(r); return 'uncouple'; } };
    return null;
  };

  function score(reading) {
    const over = Math.max(0, m.time - RULES.par); if (over > 0) m.penalties.push({ why: 'Over par time', points: Math.min(20, Math.ceil(over / 5)), count: 1 });
    const lost = m.penalties.reduce((a, p) => a + p.points, 0), total = Math.max(0, 100 - lost);
    return { total, grade: total >= 90 ? 'A' : total >= 75 ? 'B' : total >= 60 ? 'C' : 'D', time: m.time, reading, penalties: m.penalties };
  }

  // Called every physics step with the world as it now stands. events: ['bump'] when the vehicle was stopped by a collision.
  m.update = (w, dt, events = []) => {
    if (m.done || m.failed) return;
    if (m.timing) m.time += dt; if (m.noteFor > 0) m.noteFor -= dt;
    const p = w.player, car = w.car, onRoad = z => z > S.roadZ[0] && z < S.roadZ[1];
    if (m.step === 2) {
      if (!m.timing && p.z < S.facadeZ - 0.5) m.timing = true;
      edge('offCrossing', !p.driving && onRoad(p.z) && (p.x < 68 || p.x > 72), 'Crossed the road off the marked crossing', 3);
      if (p.z < S.roadZ[0] - 1.2 && p.x > 58 && p.x < 78) m.step = 3;
    }
    if (m.step === 3 && p.driving) m.step = 4;
    if (!p.driving) return;
    for (const e of events) if (e === 'bump') fine('Collision', 5);
    const kmh = Math.abs(car.v) * 3.6, limit = onRoad(car.z) ? RULES.roadLimit : RULES.standLimit;
    if (kmh > limit + 1.5) { m.speeding += dt; if (m.speeding >= 1) { m.speeding -= 1; if ((m.penalties.find(q => q.why === 'Over the speed limit') || { points: 0 }).points < 20) fine('Over the speed limit', 2); } }
    const train = [car, ...(m.coupled ? w.carts : [])];
    if (m.step >= 5) {
      edge('rear', train.some(t => t.z < S.rear), 'Crossed the stand rear limit', 5);
      const inRed = car.x > 119 && car.x < 161 && car.z > -396 && car.z < -346, corridor = Math.abs(car.x - cb.centre) < 2.4 && car.z < m.wingZ + 1;
      edge('restraint', inRed && !corridor, 'Crossed the equipment restraint line', 5);
    }
    if (m.step === 5 && car.x > S.lane[0] && car.x < S.lane[1] && car.z < -342) m.step = 6;
    if (m.step === 6) {
      edge('lane', train.some(t => t.z < -343 && t.z > -390 && (t.x < S.lane[0] + 0.7 || t.x > S.lane[1] - 0.7)), 'Left the equipment lane', 4);
      if (car.z < -392) m.step = 7;
    }
    if (m.step === 7 && Math.abs(car.x - cb.centre) < 1.3 && car.z > -393.5 && car.z < -385 && angleBetween(car.heading, Math.PI) < 0.6) m.step = 8;
    if (m.step >= 7 && car.z + TRACTOR.length / 2 > m.wingZ && Math.abs(car.x - cb.centre) < 4 && angleBetween(car.heading, Math.PI) < 1) { m.failed = 'The tractor crossed the red wing line.'; m.timing = false; }
  };
  return m;
}
