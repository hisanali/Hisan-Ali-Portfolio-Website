// Flight, gates, scoring and collisions for Arcade mode. No rendering here, so it runs under node for tests.
import * as W from './world.js';

export const TUNE = {cruise: 85, boost: 115, brake: 55, accel: 26, turnRate: 0.85, pitchMax: 0.56, respond: 3.2, bankMax: 1.05, gateScale: 1.25, missPenalty: 3, resetPenalty: 5, shields: 3, laps: 3};
// Per-mode rules. Classic: height only, endless, one touch ends the run. Arcade: stabilised, three shields. Expert: full control, gates at listed size, one shield.
export const MODES = {classic: {gateScale: 1.5, shields: 0, gravity: 46, lift: 24, base: 75, gain: 1.4, max: 125, roof: 75}, arcade: {gateScale: 1.25, shields: 3}, expert: {gateScale: 1, shields: 1, roll: 2.0, pull: 0.95, yaw: 0.35}};
const LINE = W.racingLine(24), N = LINE.length;
export const line = LINE;
const tangent = (i) => { const a = LINE[(i - 1 + N) % N], b = LINE[(i + 1) % N], d = Math.hypot(b.x - a.x, b.y - a.y, b.alt - a.alt); return {x: (b.x - a.x) / d, y: (b.y - a.y) / d, z: (b.alt - a.alt) / d}; };
export const gates = W.GATES.map((g, i) => { const t = tangent(i * 24), h = Math.hypot(t.x, t.y); return {...g, i, li: i * 24, nx: t.x / h, ny: t.y / h, heading: Math.atan2(t.x, -t.y)}; });

// Solid things. Buildings are looked up through a 100 m grid.
const BLD = W.buildings().map((b) => ({...b, g: Math.max(0, W.elevation(b.x, b.y) - 1), r: Math.hypot(b.w, b.d) / 2 + 6})), grid = new Map();
BLD.forEach((b) => { for (let gx = Math.floor((b.x - b.r) / 100); gx <= Math.floor((b.x + b.r) / 100); gx += 1) for (let gy = Math.floor((b.y - b.r) / 100); gy <= Math.floor((b.y + b.r) / 100); gy += 1) { const k = gx * 1000 + gy; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(b); } });
export const solids = BLD;
const spireRadius = (h) => (h < 236 ? 30 - 17 * (h / 236) : h < 272 ? 26 : h < 300 ? 8 : h < 342 ? 3 : -1);
/** What the point (x, y, alt) is touching, or null. `room` is the jet's half span. */
export const hit = (x, y, alt, room = 3.6) => {
  if (alt < 2) return W.shore(x, y) > 0 ? 'ground' : 'water';
  if (alt < W.elevation(x, y) + 2.5) { const T = W.PLACES.tunnel, t = ((x - T.b.x) * (T.a.x - T.b.x) + (y - T.b.y) * (T.a.y - T.b.y)) / ((T.a.x - T.b.x) ** 2 + (T.a.y - T.b.y) ** 2); const off = Math.abs((x - T.b.x) * (T.a.y - T.b.y) - (y - T.b.y) * (T.a.x - T.b.x)) / Math.hypot(T.a.x - T.b.x, T.a.y - T.b.y); if (!(t > -0.03 && t < 1.03 && off < T.w / 2 - room && alt > T.floor + 2 && alt < T.floor + T.h - 1)) return 'ground'; }
  const B = W.PLACES.bridge;
  if (Math.abs(y - B.y) < 17 + room && x > B.x1 && x < B.x2 && alt > B.clear - 1 && alt < B.deck + 3) return 'bridge';
  if (alt < B.towerH + 5 && B.towers.some((tx) => Math.abs(x - tx) < 6 + room && Math.abs(Math.abs(y - B.y) - 19) < 5 + room)) return 'bridge';
  const S = W.PLACES.spire, sr = spireRadius(alt - 8); if (sr > 0 && Math.hypot(x - S.x, y - S.y) < sr + room) return 'spire';
  const cell = grid.get(Math.floor(x / 100) * 1000 + Math.floor(y / 100));
  if (cell) for (const b of cell) { if (alt > b.g + b.h + 2) continue; const dx = x - b.x, dy = y - b.y, c = Math.cos(b.rot), s = Math.sin(b.rot), lx = dx * c + dy * s, ly = -dx * s + dy * c; if (Math.abs(lx) < b.w / 2 + room && Math.abs(ly) < b.d / 2 + room) return 'building'; }
  return null;
};

const spawnAt = (li, s) => { const p = LINE[(li % N + N) % N], t = tangent((li % N + N) % N); Object.assign(s, {x: p.x, y: p.y, alt: p.alt, heading: Math.atan2(t.x, -t.y), pitch: Math.asin(t.z), bank: 0, speed: TUNE.cruise, turn: 0}); };
// The race has a rolling start about 400 m before gate 06, where the opening sequence hands over. A lap is sixteen gates from there.
export const FIRST = 5;
export const START = (() => { let i = gates[FIRST].li, d = 0; while (d < 400) { const a = LINE[i], b = LINE[i - 1]; d += Math.hypot(a.x - b.x, a.y - b.y, a.alt - b.alt); i -= 1; } return i; })();
export const create = (mode = 'arcade') => { const s = {mode, u: START, off: 0, vy: 0, held: false, throttle: 0.5, next: FIRST, lap: 0, passed: 0, started: true, finished: false, time: 0, lapStart: 0, laps: [], penalty: 0, score: 0, streak: 0, mult: 1, shields: MODES[mode].shields, boost: 1, safe: 1.5, cleared: 0, missed: 0, hits: 0, lastGate: -1, splits: [], events: []}; spawnAt(START, s); return s; };
/** Put the jet on the racing line at index li, pointing along it, with the next gate set to match. Used by the opening sequence. */
export const place = (s, li) => { spawnAt(li, s); s.u = ((li % N) + N) % N; s.off = 0; s.vy = 0; s.next = Math.ceil((((li % N) + N) % N) / 24) % gates.length; s.safe = 0.2; return s; };
const say = (s, type, data = {}) => { s.events.push({type, ...data}); };

// Classic: the jet rides the racing line by itself. The player only lifts; gravity starts with the first lift and never stops. Height is kept as an offset from the line.
const stepClassic = (s, input, dt) => { const C = MODES.classic;
  if (input.lift && !s.held) { s.vy = C.lift; s.live = true; say(s, 'lift'); } s.held = !!input.lift; if (s.live) s.vy -= C.gravity * dt; s.off += s.vy * dt; if (s.off > C.roof) { s.off = C.roof; s.vy = Math.min(0, s.vy); }
  s.speed = Math.min(C.max, C.base + s.cleared * C.gain); const before = s.u, i0 = Math.floor(s.u) % N, a0 = LINE[i0], b0 = LINE[(i0 + 1) % N]; s.u += s.speed * dt / Math.max(1, Math.hypot(b0.x - a0.x, b0.y - a0.y, b0.alt - a0.alt));
  const g = gates[s.next], gu = g.li + (g.li < before - 1 ? N : 0), crossed = before < gu && s.u >= gu; if (s.u >= N) s.u -= N;
  const i = Math.floor(s.u) % N, f = s.u - Math.floor(s.u), a = LINE[i], b = LINE[(i + 1) % N], c = LINE[(i + 2) % N], h0 = Math.atan2(b.x - a.x, -(b.y - a.y)), h1 = Math.atan2(c.x - b.x, -(c.y - b.y)); let dh = h1 - h0; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
  s.x = a.x + (b.x - a.x) * f; s.y = a.y + (b.y - a.y) * f; s.alt = a.alt + (b.alt - a.alt) * f + s.off; s.heading = h0 + dh * f; const k = Math.min(1, 4 * dt); s.bank += (Math.max(-1, Math.min(1, dh * 5)) - s.bank) * k; s.pitch += (Math.max(-0.5, Math.min(0.5, s.vy / 60)) - s.pitch) * Math.min(1, 8 * dt); s.time += dt;
  if (crossed) { if (Math.abs(s.alt - g.alt) <= g.h / 2 * C.gateScale) { s.cleared += 1; s.score += 1; s.passed += 1; s.lastGate = s.next; s.next = (s.next + 1) % gates.length; say(s, 'gate', {n: g.n, i: g.i, pts: 1, centre: Math.round(100 * (1 - Math.abs(s.alt - g.alt) / (g.h / 2 * C.gateScale)))}); } else { s.finished = true; say(s, 'down', {what: 'gate', n: g.n}); return s; } }
  const what = hit(s.x, s.y, s.alt, 2.5); if (what) { s.finished = true; say(s, 'down', {what}); }
  return s; };
/** Taps for the demo and the tests in Classic: lift whenever the jet sinks below the line. */
export const tapper = (s) => ({lift: !s.held && (!s.live || (s.off < -1 && s.vy < 0))});

const lapCheck = (s) => { s.passed += 1; s.splits.push(s.time + s.penalty); if (s.passed % gates.length) return; s.laps.push(s.time - s.lapStart); s.lapStart = s.time; s.lap += 1; say(s, 'lap', {time: s.laps[s.laps.length - 1], lap: s.lap}); if (s.lap >= TUNE.laps) { s.finished = true; say(s, 'finish', {time: s.time + s.penalty}); } };

/** Advance one step. input: {turn -1..1 (right positive), climb -1..1 (up positive), boost, brake}. */
export const step = (s, input, dt) => {
  if (s.finished) return s;
  if (s.mode === 'classic') return stepClassic(s, input, dt);
  const turnIn = Math.max(-1, Math.min(1, input.turn || 0)), climbIn = Math.max(-1, Math.min(1, input.climb || 0));
  if (s.mode === 'expert') { const E = MODES.expert, pull = climbIn * E.pull;
    s.throttle = Math.max(0, Math.min(1, s.throttle + ((input.boost ? 1 : 0) - (input.brake ? 1 : 0)) * 0.6 * dt)); const want = TUNE.brake + (TUNE.boost + 10 - TUNE.brake) * s.throttle;
    s.speed += Math.max(-TUNE.accel * dt, Math.min(TUNE.accel * dt, want - s.speed)) - 9.81 * Math.sin(s.pitch) * 0.5 * dt; s.speed = Math.max(45, Math.min(140, s.speed));
    s.bank = Math.max(-1.45, Math.min(1.45, s.bank + turnIn * E.roll * dt)); s.pitch = Math.max(-1.2, Math.min(1.2, s.pitch + pull * Math.cos(s.bank) * dt));
    s.heading += (pull * Math.sin(s.bank) / Math.max(0.3, Math.cos(s.pitch)) + 9.81 * Math.tan(s.bank) / s.speed * 0.55 + Math.max(-1, Math.min(1, input.yaw || 0)) * E.yaw) * dt; s.turn = turnIn; s.boost = s.throttle; }
  else { const k = Math.min(1, TUNE.respond * dt), boosting = !!input.boost && s.boost > 0.02; s.boost = Math.max(0, Math.min(1, s.boost + (boosting ? -dt / 4 : dt / 12)));
    const want = boosting ? TUNE.boost : input.brake ? TUNE.brake : TUNE.cruise; s.speed += Math.max(-TUNE.accel * dt, Math.min(TUNE.accel * dt, want - s.speed));
    s.turn += (turnIn - s.turn) * k; s.heading += s.turn * TUNE.turnRate * dt; s.bank += (s.turn * TUNE.bankMax - s.bank) * k; s.pitch += (climbIn * TUNE.pitchMax - s.pitch) * k; }
  const px = s.x, py = s.y, pa = s.alt, cp = Math.cos(s.pitch), d = s.speed * dt;
  s.x += Math.sin(s.heading) * cp * d; s.y -= Math.cos(s.heading) * cp * d; s.alt = Math.min(1200, s.alt + Math.sin(s.pitch) * d);
  if (s.started) s.time += dt; s.safe = Math.max(0, s.safe - dt);
  // next gate: did this step cross its plane?
  const g = gates[s.next], before = (px - g.x) * g.nx + (py - g.y) * g.ny, after = (s.x - g.x) * g.nx + (s.y - g.y) * g.ny;
  if (before < 0 && after >= 0) {
    const f = before / (before - after), cx = px + (s.x - px) * f, cy = py + (s.y - py) * f, ca = pa + (s.alt - pa) * f, side = (cx - g.x) * -g.ny + (cy - g.y) * g.nx, up = ca - g.alt, hw = g.w / 2 * MODES[s.mode].gateScale, hh = g.h / 2 * MODES[s.mode].gateScale;
    if (Math.abs(side) <= hw && Math.abs(up) <= hh) {
      const centre = Math.round(100 * Math.max(0, 1 - Math.hypot(side / hw, up / hh))); s.streak += 1; s.mult = Math.min(5, 1 + Math.floor(s.streak / 4)); const pts = (100 + centre) * s.mult; s.score += pts; s.cleared += 1; s.lastGate = s.next; s.next = (s.next + 1) % gates.length; say(s, 'gate', {n: g.n, i: g.i, pts, centre}); lapCheck(s);
    } else if (Math.hypot(side, up) < 450) { s.streak = 0; s.mult = 1; s.missed += 1; s.penalty += TUNE.missPenalty; s.lastGate = s.next; s.next = (s.next + 1) % gates.length; say(s, 'miss', {n: g.n}); lapCheck(s); }
  }
  // collisions
  const what = s.safe > 0 ? null : hit(s.x, s.y, s.alt);
  if (what) { s.hits += 1; s.shields -= 1; s.streak = 0; s.mult = 1;
    if (s.shields <= 0) { s.shields = MODES[s.mode].shields; s.penalty += TUNE.resetPenalty; spawnAt(s.lastGate < 0 ? START : gates[s.lastGate].li + 2, s); say(s, 'reset', {what}); }
    else { // back onto the line at the nearest point between the last gate and the next one, never past the next gate
      const from = s.lastGate < 0 ? START - 2 : gates[s.lastGate].li + 1, span = ((gates[s.next].li - from) % N + N) % N || N, top = Math.max(0, span - 4); let best = 0, bd = 1e9;
      for (let j = 0; j <= top; j += 1) { const q = LINE[((from + j) % N + N) % N], dd = (q.x - s.x) ** 2 + (q.y - s.y) ** 2 + (q.alt - s.alt) ** 2; if (dd < bd) { bd = dd; best = j; } }
      spawnAt(from + Math.min(best + 2, top), s); say(s, 'hit', {what}); }
    s.safe = 1.5; }
  return s;
};

/** The pilot asks to be put back at the last gate. */
export const recover = (s) => { if (s.finished) return; s.penalty += TUNE.resetPenalty; s.streak = 0; s.mult = 1; s.shields = MODES[s.mode].shields; spawnAt(s.lastGate < 0 ? START : gates[s.lastGate].li + 2, s); s.safe = 1.5; say(s, 'reset', {what: 'pilot'}); };

/** A simple pilot that follows the racing line; used by the tests and the demo flight. */
export const autopilot = (s) => {
  let best = 0, bd = 1e9; const from = gates[(s.next - 1 + gates.length) % gates.length].li - 30;
  for (let j = 0; j < 80; j += 1) { const i = (from + j + N * 2) % N, q = LINE[i], dd = (q.x - s.x) ** 2 + (q.y - s.y) ** 2; if (dd < bd) { bd = dd; best = i; } }
  const spacing = LINE.length_m / N, ahead = LINE[(best + Math.max(3, Math.round(s.speed * 1.5 / spacing))) % N];
  let dh = Math.atan2(ahead.x - s.x, -(ahead.y - s.y)) - s.heading; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
  const want = Math.atan2(ahead.alt - s.alt, Math.hypot(ahead.x - s.x, ahead.y - s.y));
  if (s.mode === 'expert') { const bankWant = Math.max(-1.1, Math.min(1.1, dh * 2.6)), pitchWant = Math.max(-0.6, Math.min(0.6, want * 1.3)); return {turn: Math.max(-1, Math.min(1, (bankWant - s.bank) * 3)), climb: Math.max(-1, Math.min(1, (pitchWant - s.pitch) * 4 / Math.max(0.5, Math.cos(s.bank)) + Math.abs(Math.sin(s.bank)) * 0.25)), yaw: Math.max(-1, Math.min(1, dh * 2)), boost: s.speed < 78, brake: s.speed > 88 || Math.abs(dh) > 0.45}; }
  return {turn: Math.max(-1, Math.min(1, dh * 2.2)), climb: Math.max(-1, Math.min(1, want / TUNE.pitchMax * 1.25)), boost: false, brake: Math.abs(dh) > 0.5};
};
