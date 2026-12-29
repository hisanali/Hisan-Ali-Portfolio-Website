import * as THREE from 'three';
import { shared } from './shading.js';
import { clamp, damp, lerp, noise, smooth, wrap } from './util.js';

/* ---------- The catch: bite, wrap, squeeze, swallow, let go ---------- */
// Everything is worked out round the point O just in front of the jaws, where the prey is held. `a` runs across the strike, `b` back toward the body, `v` up.
const GRIPPED = .30, DS = .045, MAX = 400, GRIP = .14, ROLL = .62, HOLD = .5, UNDO = .48, SWALLOW = 1.7, FREE = .42, PULLS = 5;
// How thick the animal is along its length, nose to tail.
const GIRTH = [[.46, .02], [.36, .055], [.28, .085], [.12, .10], [0, .125], [-.18, .148], [-.3, .12], [-.38, .035], [-.6, .015]];
const girthAt = (z) => { for (let i = 1; i < GIRTH.length; i++) if (z > GIRTH[i][0]) { const [a, b] = [GIRTH[i - 1], GIRTH[i]]; return lerp(b[1], a[1], clamp((z - b[0]) / (a[0] - b[0]))); } return .012; };
const ease = (t) => { t = clamp(t); return lerp(t * t * (3 - 2 * t), t, .35 * smooth(0, .15, t) * smooth(1, .85, t)); };
const E = new THREE.Vector3(), Z = new THREE.Vector3(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S1 = new THREE.Vector3(), S2 = new THREE.Vector3();

export const K = { shift: 1.19, r1: 1.35, peak: 0.79, last: 0.17, l0: 0.01, l1: 0.3, m0: 0.6, m1: 1.0, a0: 0.05, a1: 0.88, drift: 0.57, land: 1.37, fall: 0.61, s0: 0.0, sp: 3.05 };
export class Catch {
  // Is there room here to wrap up a meal: open ground, no water, and none of its own body in the way?
  static room(python, terrain, q) {
    const p = python, yaw = p.heading, m = p.headLength * .92, x = p.pos.x + Math.cos(yaw) * m, z = p.pos.z + Math.sin(yaw) * m;
    if (p.climbing || p.sunk > .02 || p.moult.phase === 'off' || p.length < 8 || p.dead) return false;
    if (terrain.clearance(x, z) < 1.45 + p.girth * .5 || terrain.clearance(p.pos.x, p.pos.z) < 1.05) return false;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, g = terrain.height(x + Math.cos(a) * 1.3, z + Math.sin(a) * 1.3); if (terrain.groundHeight(x + Math.cos(a) * 2, z + Math.sin(a) * 2) < -.2 || Math.abs(g - terrain.height(x, z)) > .75) return false; }
    const c = {}; p.path(2.4, c); if (Math.hypot(c.x - p.pos.x, c.z - p.pos.z) < 2.0) return false; // the neck must come in straight enough to roll
    return !p.touches(x, z, 1.75 + p.girth * .6, 4.2) && !!q;
  }

  constructor(python, terrain, prey, sound) {
    const p = this.python = python; this.terrain = terrain; this.prey = prey; this.sound = sound; this.t = 0; this.phase = 'grip'; this.wound = 0; this.k = 0; this.limp = 0; this.eaten = 0; this.done = false; this.fed = false; this.time = 0; this.high = null; this.beat = 0; this.round = 1; this.raise = 0; this.walk = 0; this.stuffed = 0;
    const yaw = this.yaw = p.heading, m = this.m = p.headLength * .92; this.f = [Math.cos(yaw), Math.sin(yaw)]; this.O = new THREE.Vector3(p.pos.x + this.f[0] * m, 0, p.pos.z + this.f[1] * m); this.from0 = this.O.clone();
    // The prey swings the shorter way round until it lies across the jaws, its back end toward the open side.
    const px = -this.f[1], pz = this.f[0], fx = Math.cos(prey.yaw), fz = Math.sin(prey.yaw), way = fx * px + fz * pz, open = (e) => Math.min(terrain.clearance(this.O.x - px * e * 1.6, this.O.z - pz * e * 1.6), 1.5), e = way + (open(1) - open(-1)) * .8 >= 0 ? 1 : -1; this.A = [px * e, pz * e]; this.e = e;
    this.size = prey.size; this.pts = new Float32Array(MAX * 6); this.len = new Float32Array(MAX); this.n = 0; this.plane = new Float32Array(MAX * 4); this.dir = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0); this.inward = new THREE.Vector3();
    // One loop of neck, one full wrap: sized to this snake and this animal.
    this.thick = .150 * this.size; this.shift = (p.headLength * .27 + p.girth + .03) * K.shift; this.lead = .2; this.fall = K.fall; this.size0 = p.girth; this.loose = 1; this.sway = 0; this.fit(1);
    this.held = prey.model.grab(prey.group); this.wound = 1; this.build(); this.last = this.D; this.finish = this.O.clone(); this.left = null; this.wound = 0; this.build(); p.coil = this;
  }

  // The bends for a wrap of a given slackness, worked out so that it always closes round the prey.
  fit(open) {
    const g = this.size0, R2 = this.R2 = (this.thick + g * .8) * open, R1 = this.R1 = Math.max(R2 * .94, g * K.r1), D = this.m + this.lead; let lo = 0, hi = 1.2; for (let i = 0; i < 26; i++) { const q = (lo + hi) / 2; if (D * Math.sin(q) - R1 * Math.cos(q) - R1 + R2 < 0) lo = q; else hi = q; }
    const th = (lo + hi) / 2; this.s1 = this.lead + R1 * (Math.PI + th); this.s2 = this.s1 + D * Math.cos(th) + R1 * Math.sin(th); this.s3 = this.s2 + R2 * (Math.PI + this.fall); // where one part gives way to the next
  }
  curve(s) { const { lead, s1, s2, R1, R2 } = this, w = .16, on = (a, b) => smooth(a - w, a + w, s) - smooth(b - w, b + w, s); return on(lead, s1) / R1 + (smooth(s2 - w, s2 + w, s)) / R2; }
  // The line of the body from the jaws back to the ground, for however much is wrapped so far.
  build() {
    this.fit(1 + .07 * this.loose + this.pulse); const p = this.python, T = this.terrain, L = this.wound * this.s3, n = Math.max(1, Math.ceil(L / DS)), ds = L / n || DS, q = this.plane, fall = lerp(.3, this.fall, smooth(0, .3, this.wound)); let b = this.m, v = 0, th = 0, s = 0;
    for (let i = 0; i <= (L ? n : 0); i++) { q[i * 4] = b; q[i * 4 + 1] = v; q[i * 4 + 2] = th; q[i * 4 + 3] = -this.shift * smooth(this.s1 + K.s0, this.s2 + this.R2 * K.sp, s); if (i === n) break; const k = this.curve(s + ds / 2); b += Math.cos(th - k * ds / 2) * ds; v += Math.sin(th - k * ds / 2) * ds; th -= k * ds; s += ds; }
    const count = L ? n : 0, turn = -fall - q[count * 4 + 2] + this.sway, c = Math.cos(turn), z = Math.sin(turn), out = this.pts, O = this.O, [fx, fz] = this.f, [hx, hz] = this.A; this.turn = turn;
    // The whole knot leans over to one side as it rolls, so the loop of neck swings round low instead of standing on end.
    const lean = this.lean = -lerp(K.peak * smooth(K.l0, K.l1, this.wound), K.last, smooth(K.m0, K.m1, this.wound)), cl = Math.cos(lean), sl = Math.sin(lean), ax = hx * cl, ay = sl, az = hz * cl, vx = -hx * sl, vy = cl, vz = -hz * sl; this.side = [ax, ay, az];
    // Rolling carries the prey off to the side, until the wrap lies over the body it came from and the neck beside it.
    const aside = this.shift * (1 + K.drift) * smooth(K.a0, K.a1, this.wound); O.x = this.from0.x + hx * aside; O.z = this.from0.z + hz * aside;
    // Height: as low as it can lie with every part of it clear of the ground.
    let y = -9; for (let i = 0; i <= count; i++) { const B = q[i * 4] * c - q[i * 4 + 1] * z, V = q[i * 4] * z + q[i * 4 + 1] * c, a = q[i * 4 + 3], X = O.x - fx * B + ax * a + vx * V, Y = O.z - fz * B + az * a + vz * V, r = p.radius(i * ds); y = Math.max(y, T.height(X, Y) + r * .8 - V * vy - ay * a); } y = Math.max(y, T.height(O.x, O.z) + this.size * .17); O.y = y += this.raise * this.python.headLength * .10;
    for (let i = 0; i <= count; i++) { const B = q[i * 4] * c - q[i * 4 + 1] * z, V = q[i * 4] * z + q[i * 4 + 1] * c, t = q[i * 4 + 2] + turn, a = q[i * 4 + 3], o = i * 6; out[o] = O.x - fx * B + ax * a + vx * V; out[o + 1] = y + V * vy + ay * a; out[o + 2] = O.z - fz * B + az * a + vz * V; const C = Math.cos(t), D2 = Math.sin(t); out[o + 3] = fx * D2 + vx * C; out[o + 4] = vy * C; out[o + 5] = fz * D2 + vz * C; }
    // From the wrap down onto its own track, touching along the way it was already lying.
    const e = count * 6, B = q[count * 4] * c - q[count * 4 + 1] * z, t = q[count * 4 + 2] + turn, last = this.last ?? B + K.land + p.girth * .8 - this.m, D = this.D = Math.max(.7, lerp(1.35 + p.girth * .8, last, smooth(0, 1, this.wound))), g = {}, h = {}, i0 = count + 1; p.path(D, g); p.path(D + .3, h);
    let dx = h.x - g.x, dz = h.z - g.z, l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const rr = p.radius(D + L), gy = T.height(g.x, g.z) + rr * .7, hy = T.height(h.x, h.z) + rr * .7, ty = clamp((hy - gy) / .3, -.4, .4), x0 = out[e], y0 = out[e + 1], z0 = out[e + 2], span = Math.hypot(g.x - x0, gy - y0, g.z - z0), k0 = span * 1.05, k1 = span * 1.0, tx = -fx * Math.cos(t) + vx * Math.sin(t), tv = vy * Math.sin(t), tz = -fz * Math.cos(t) + vz * Math.sin(t), m = 34;
    for (let i = 1; i <= m; i++) { const u = i / m, w = u * u, x = w * u, H = [2 * x - 3 * w + 1, x - 2 * w + u, 3 * w - 2 * x, x - w], o = e + i * 6; out[o] = H[0] * x0 + H[1] * tx * k0 + H[2] * g.x + H[3] * dx * k1; out[o + 1] = H[0] * y0 + H[1] * tv * k0 + H[2] * gy + H[3] * ty * k1; out[o + 2] = H[0] * z0 + H[1] * tz * k0 + H[2] * g.z + H[3] * dz * k1; const f = T.height(out[o], out[o + 2]) + p.radius(L + u * span) * .72; if (out[o + 1] < f) out[o + 1] = f; }
    // The back is carried along without twisting, and what turn is left to lie flat is let out evenly over the way down.
    const N = this.n = i0 + m, T3 = (i) => { const a = Math.max(0, i - 1) * 6, b = Math.min(N - 1, i + 1) * 6; E.set(out[b] - out[a], out[b + 1] - out[a + 1], out[b + 2] - out[a + 2]).normalize(); return E; };
    P.set(out[e + 3], out[e + 4], out[e + 5]); for (let i = i0; i < N; i++) { const o = i * 6; T3(i); P.addScaledVector(E, -P.dot(E)).normalize(); out[o + 3] = P.x; out[o + 4] = P.y; out[o + 5] = P.z; }
    T3(N - 1); Z.set(0, 1, 0).addScaledVector(E, -E.y).normalize(); let left = Math.atan2(S1.crossVectors(P, Z).dot(E), P.dot(Z)); const prev = this.left; if (prev != null) left = prev + wrap(left - prev); this.left = left;
    for (let i = i0; i < N; i++) { const o = i * 6, u = (i - i0 + 1) / m; T3(i); P.set(out[o + 3], out[o + 4], out[o + 5]).applyAxisAngle(E, left * (u * u * (3 - 2 * u))); out[o + 3] = P.x; out[o + 4] = P.y; out[o + 5] = P.z; }
    this.len[0] = 0; for (let i = 1; i < N; i++) { const o = i * 6; this.len[i] = this.len[i - 1] + Math.hypot(out[o] - out[o - 6], out[o + 1] - out[o - 5], out[o + 2] - out[o - 4]); } this.send = this.len[N - 1];
    // The head carries straight on from the first stretch of neck.
    this.inward.set(-fx * c + vx * z, vy * z, -fz * c + vz * z); this.dir.copy(this.inward).negate(); this.up.set(fx * z + vx * c, vy * c, fz * z + vz * c);
  }
  // How far the body has been drawn up along its own track.
  get drawn() { return (this.send - this.D) * this.k; }
  at(s, o) { const l = this.len, n = this.n; let i = this.i || 0; if (i > n - 2 || l[i] > s) i = 0; while (i < n - 2 && l[i + 1] < s) i++; this.i = i; const f = clamp((s - l[i]) / (l[i + 1] - l[i] || 1)), p = this.pts, a = i * 6; for (let k = 0; k < 6; k++) o[k] = lerp(p[a + k], p[a + 6 + k], f); return o; }

  skip() { if (this.phase === 'free' || this.time < .35) return false; this.hurried = true; this.go('free'); return true; }
  go(phase) { this.phase = phase; this.t = 0; }
  get pulse() { return this.throb || 0; }

  // Returns true on the tick the meal goes down.
  update(dt) {
    const p = this.python, was = this.fed; this.t += dt; this.time += dt; const t = this.t, x = this.O.x, z = this.O.z, strong = 1 - this.limp; let fight = 0;
    if (this.phase === 'grip') { this.k = smooth(.02, GRIP, t); if (t >= GRIP && p.slack < .02) { p.slack = 0; this.k = 1; this.go('roll'); this.sound.squeak(x, z); } fight = .8; }
    else if (this.phase === 'roll') { this.wound = ease(t / ROLL); fight = 1; if (t >= ROLL) this.go('hold'); }
    else if (this.phase === 'hold') { fight = Math.max(0, 1 - t / HOLD) ** .7; this.limp = smooth(HOLD * .5, HOLD, t); if (t >= HOLD) this.go('undo'); }
    // The wrap opens, and the jaws work round until the animal lies in line with them, head first.
    else if (this.phase === 'undo') { this.limp = 1; const q = clamp(t / UNDO); this.wound = 1 - ease(q); this.round = 1 - smooth(.35, 1, q); this.raise = smooth(.4, 1, q); if (q >= 1) { this.wound = 0; this.go('eat'); p.swallow(this.size * .30, { slow: .62, hold: true, part: 0 }); } }
    // One side of the jaws reaches forward while the other holds, so it goes down in pulls.
    else if (this.phase === 'eat') { const q = clamp(t / SWALLOW), n = q * PULLS, i = Math.floor(n), f = n - i, pull = (i + smooth(.25, .85, f)) / PULLS; this.walk = Math.sin(n * Math.PI) * smooth(0, .4, n) * smooth(PULLS, PULLS - .6, n); this.eaten = Math.max(this.eaten, pull * this.size * .80); this.reachOut = Math.sin(f * Math.PI) ** 2; this.meal(smooth(.15, 1, q)); if (i !== this.pulled) { this.pulled = i; this.sound.scuffle(x, z, .22); } if (q >= 1) this.go('free'); }
    else if (this.phase === 'free') { if (!this.fed) { this.fed = true; this.meal(1, true); this.sound.gulp(x, z); } const time = this.hurried ? .6 : FREE; this.from ??= this.wound; this.wound = this.from * (1 - ease(t / time)); this.walk *= Math.exp(-dt * 9); this.raise = damp(this.raise, 0, 5, dt); this.eaten += dt * (this.hurried ? 9 : 2.7) * this.size; if (t >= time) { this.k = 1 - smooth(0, .22, t - time); if (this.k <= 0) this.done = true; } }
    // It fights in bursts, and each time it breathes out the wrap takes up the slack.
    const burst = fight * smooth(-.25, .35, noise(this.time * 3.1, 7)); this.fight = Math.max(burst, fight * .35); this.sway = Math.sin(this.time * 17) * .035 * burst * smooth(.0, .3, this.wound); this.loose = this.phase === 'free' ? 1 : lerp(1, 0, smooth(.0, .5, this.phase === 'hold' ? this.t : this.phase === 'roll' || this.phase === 'grip' ? 0 : 9)); this.throb = .018 * Math.sin(this.time * 5.2) * (this.phase === 'hold' ? strong * smooth(0, .3, this.t) : 0);
    if ((this.beat -= dt) < 0 && fight > .2) { this.beat = .17 + Math.random() * .16; if (burst > .2) this.sound.scuffle(x, z, burst); if (Math.random() < .34 * fight) this.sound.squeak(x, z, fight); }
    // The mouth opens just as far as what is in it.
    const hl = p.headLength; let gape = .05, thick = 0; for (let d = 0; d < .5; d += .1) { const r = girthAt(GRIPPED - .15 - (this.eaten - d * hl) / this.size) * this.size * .92; thick = Math.max(thick, r / hl); gape = Math.max(gape, 2 * r / ((.86 - d) * hl) / 1.12); } this.stuffed = damp(this.stuffed, this.phase === 'eat' ? clamp(thick * 6) : 0, 9, dt);
    p.mouthTo = this.phase === 'eat' ? clamp(gape + .07 * (this.reachOut || 0), .12, .85) : this.phase === 'free' ? (this.eaten < this.size * 1.2 && !this.hurried ? .2 * (1 - clamp(t / .3)) + .05 : 0) : lerp(.8, .44, smooth(0, .16, this.time)) + .05 * this.fight * Math.sin(this.time * 21); p.liftTo = 0; p.lookAt = null; p.speed = 0; p.spin = 0; p.amp = 0; p.travel = p.heading = this.yaw;
    this.build(); return this.fed && !was;
  }
  // The shape of the meal slides down the throat as it goes in.
  meal(q, free) { const b = this.python.bulges.find((v) => v.hold); if (b) { b.part = q; if (free) b.hold = false; } else if (free) this.python.swallow(this.size * .30, { slow: .62 }); }

  // Where the prey is: from inside the mouth, round the lips, and out through the wrap. q is the distance from the lips.
  track(q, pos, fwd) {
    // Held across the jaws it bends round toward the wrap; taken in line it hangs a little under its own weight.
    const I = this.inward, u = this.round, hang = .62 * smooth(0, .5, q), [ax, ay, az] = this.side, X = S2.set(ax * u, ay * u + (1 - u) + 1e-3, az * u); X.addScaledVector(I, -X.dot(I)).normalize(); const R = .17, full = lerp(hang, Math.PI / 2, u), bow = (v) => smooth(-R, lerp(.55, R, u), v) * full, n = 12, step = q / n; pos.set(0, 0, 0);
    for (let i = 0; i < n; i++) { const w = bow(step * (i + .5)), c = Math.cos(w), s = Math.sin(w); pos.x -= (I.x * c + X.x * s) * step; pos.y -= (I.y * c + X.y * s) * step; pos.z -= (I.z * c + X.z * s) * step; }
    const w = bow(q), c = Math.cos(w), s = Math.sin(w); fwd.set(I.x * c + X.x * s, I.y * c + X.y * s, I.z * c + X.z * s); return pos;
  }
  // After the spine has settled: put the animal in the jaws, and hide what is already inside them.
  pose() {
    const q = this.prey, O = this.O, H = this.python.head.position; const out = this.eaten > this.size * 1.5 + .3 * this.python.headLength; q.group.visible = !out; if (out) { gulp(null); return; }
    const k = this.k0 = Math.max(this.k0 || 0, smooth(0, .14, this.time)); q.x = O.x; q.z = O.z; q.model.hold({ from: this.held, k, group: q.group, O, size: this.size, track: (v, a, b) => this.track(v, a, b), up: this.up, eaten: this.eaten + .15 * this.size * smooth(0, .25, this.time), fight: this.fight, limp: this.limp, t: this.time, ground: this.terrain.height(O.x, O.z), clear: this.clear ||= (v) => this.beside(v) });
    gulp(P.copy(H).addScaledVector(this.dir, this.python.headLength * .30), this.inward, k); void H;
  }
  // Something thin, such as a tail, lies on the coils and not through them.
  beside(v) {
    const p = this.pts, l = this.len; for (let i = 0; i < this.n; i += 2) { const s = l[i]; if (s < 1.6) continue; const o = i * 6, x = v.x - p[o], y = v.y - p[o + 1], z = v.z - p[o + 2], r = this.python.radius(s) * .98 + .03, d = Math.hypot(x, y, z); if (d < r && d > 1e-4) { const k = r / d; v.set(p[o] + x * k, p[o + 1] + y * k, p[o + 2] + z * k); } } return v;
  }
  drop() { gulp(null); if (this.python.coil === this) this.python.coil = null; for (const b of this.python.bulges) b.hold = false; }
}

// Whatever has passed behind this plane, within the head, is out of sight.
export function gulp(at, inward) { const a = shared.uGulp.value, b = shared.uGulpAt.value; if (!at) { a.set(0, 0, 0, 0); return; } a.set(inward.x, inward.y, inward.z, 1); b.copy(at); }

/* ---------- A small meal: no wrapping, just down ---------- */
// deep: where in the head the throat swallows it from sight; hoist: how far the head is raised to clear the ground.
// time: seconds from the bite to the last of it; long: how far it has to travel; gape; how far below the jaws' line its middle sits; and how much it is squeezed.
const MEAL = { mouse: [.95, .92, .6, -.27, .02, .74], frog: [.7, .62, .42, -.13, .02, .92], lizard: [1.25, 1.62, .34, -.078, .02, .96, .30, .05], bird: [1.3, .66, .62, -.235, .02, .8, .23, .30], fish: [.95, .60, .20, -.03, .0, .95, .36, .14], crab: [1.15, .92, .44, -.15, .02, .74, .30, .10] };
export class Mouthful {
  constructor(python, prey, terrain) { this.python = python; this.prey = prey; this.terrain = terrain; this.t = 0; this.from = prey.group.position.clone(); this.turn = prey.group.quaternion.clone(); [this.time, this.long, this.open, this.low, this.lip, this.thin, this.deep = .42, this.hoist = 0] = MEAL[prey.kind]; }
  update(dt) { this.t += dt; const p = this.python, q = clamp(this.t / this.time); p.hoist = q < .8 ? this.hoist : 0; p.mouthTo = Math.max(p.mouthTo, q < .86 ? this.open * (this.prey.kind === 'lizard' ? lerp(1, .32, smooth(.3, .6, q)) : 1) + .16 * Math.sin(this.t * 24) * (this.prey.kind === 'lizard' || this.prey.kind === 'fish' ? .4 : 1) : 0); if (q < 1) return false; this.end(); return true; }
  // Rides with the head: held by the nose, drawn in by turns.
  pose() {
    const q = this.prey, kind = q.kind, p = this.python, h = p.head, u = clamp(this.t / this.time), hl = p.headLength, s = q.size, I = E.set(0, 0, -1).applyQuaternion(h.quaternion), k = smooth(0, .08, this.t), inside = lerp(.10, 1, clamp(u + Math.sin(u * Math.PI * 6) * .03)) * this.long * 2 * s * .62; // how much of it is past the lips
    P.copy(h.position).addScaledVector(I, -hl * .86 + inside - this.long * .5 * s); Z.set(0, 1, 0).applyQuaternion(h.quaternion); P.addScaledVector(Z, this.low * s + this.lip * hl); Q.setFromAxisAngle(Z.set(0, 1, 0), Math.PI).premultiply(h.quaternion);
    const g = q.group, thin = lerp(1, this.thin, k); g.scale.set(s * thin, s * thin, s); g.position.lerpVectors(this.from, P, k); g.quaternion.slerpQuaternions(this.turn, Q, k); q.body.rotation.set(0, 0, 0);
    const t = this.t, kick = Math.max(0, 1 - t / (this.time * .75));
    if (kind === 'frog') q.model.pose({ air: .3 + .12 * Math.sin(t * 21) * kick, throat: 0, blink: 1 - kick, look: 0 });
    else if (kind === 'mouse') q.model.pose({ t, stride: t * 24, run: kick, gallop: .3, upright: 0, wash: 0, lookY: 0, sniff: 0, turn: Math.sin(t * 19) * .3 * kick, breath: 0 });
    else q.mouthed(t, kick, k, u);
    gulp(P.copy(h.position).addScaledVector(I, -hl * this.deep), I);
  }
  end() { this.python.hoist = 0; gulp(null); this.prey.remove(); }
}
