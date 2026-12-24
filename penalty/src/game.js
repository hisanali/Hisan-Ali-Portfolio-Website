// One match, with no screen attached: who kicks, what each keeper does, when a kick is over, and a recording of it all.
import { Ball, Net, solveShot, LINE, GOAL } from './physics.js';
import { Kicker } from './kicker.js';
import { Keeper, STAND, diveTime } from './keeper.js';
import { Shootout } from './rules.js';
import { POSE } from './pose.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const STEP = 1 / 120;
// read: how often the rival keeper picks the right side. off: how far out he is when he does. assist: how far your own hands correct a dive. slow: time scale while you face a shot.
export const LEVELS = {
  easy: { read: 0.27, off: 0.62, late: 0.12, assist: 0.62, slow: 0.74, speed: [16.5, 20], wide: 2.6, err: 0.1, dummy: 0.1 },
  regular: { read: 0.4, off: 0.46, late: 0.07, assist: 0.46, slow: 0.86, speed: [19.5, 24], wide: 3.05, err: 0.17, dummy: 0.5 },
  pro: { read: 0.54, off: 0.33, late: 0.035, assist: 0.34, slow: 1, speed: [22.5, 27.5], wide: 3.3, err: 0.2, dummy: 0.85 },
};
export function snapshot(P, o) { for (let i = 0; i < P.gp.length; i++) { const p = P.gp[i], q = P.gq[i], j = i * 7; o[j] = p.x; o[j + 1] = p.y; o[j + 2] = p.z; o[j + 3] = q.x; o[j + 4] = q.y; o[j + 5] = q.z; o[j + 6] = q.w; } return o; }
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export class Game {
  constructor(motion, { seed = Date.now(), level = 'regular' } = {}) {
    this.rand = rng(seed); this.level = level; this.ball = new Ball(); this.ball.ahead = (t, o) => o.copy(this.ball.p); this.net = new Net(); this.kicker = new Kicker(motion, this.ball); this.keeper = new Keeper(motion, this.ball);
    this.events = []; this.tape = new Tape(this); this.pose = [0, 1].map(() => [new Float32Array(POSE), new Float32Array(POSE)]); this.b0 = this.ball.p.clone(); this.q0 = this.ball.q.clone(); this.habit = [0, 0, 0]; this.first = 0; this.start(0);
  }
  get L() { return LEVELS[this.level]; }
  gauss() { return Math.sqrt(-2 * Math.log(1 - this.rand() * 0.9999)) * Math.cos(this.rand() * Math.PI * 2); }
  say(type, d = {}) { this.events.push({ type, ...d }); }
  start(first = 0) { this.first = first; this.match = new Shootout(first); this.habit = [0, 0, 0]; this.stage(); }
  rematch() { this.start(1 - this.first); }
  // Side 0 is the person playing. They shoot on their own turn and keep goal on the other.
  get mine() { return this.side === 0; }
  stage() {
    this.side = this.match.turn; this.ball.reset(); this.net.reset(); this.kicker.stage(); this.kicker.mood = null; this.keeper.set = 0; this.keeper.stage(0); this.keeper.hit = -9; this.keeper.mood = null; this.keeper.assist = this.mine ? 0.24 : this.L.assist; for (let i = 0; i < 40; i++) this.kicker.tick(STEP);
    this.phase = 'ready'; this.t = 0; this.clock = 0; this.shot = null; this.result = null; this.plan = null; this.touched = false; this.post = false; this.contact = null; this.tape.clear(); this.wait = this.mine ? Infinity : 1.5 + this.rand() * 0.9; for (const p of this.pose) { snapshot(p === this.pose[0] ? this.kicker : this.keeper, p[1]); p[0].set(p[1]); } this.b0.copy(this.ball.p); this.q0.copy(this.ball.q); this.say('stage', { side: this.side, stakes: this.match.stakes });
  }
  // x, y on the goal line, power 0-1, curl -1..1, chip
  shoot({ x, y, power, curl = 0, chip = false }) {
    if (this.phase !== 'ready' || !this.mine) return false; power = clamp(power, 0, 1); curl = clamp(curl, -1, 1); x = clamp(x, -5, 5); y = clamp(y, 0.11, 3.6); const over = Math.max(0, power - 0.9) / 0.1, sig = chip ? 0.09 : 0.03 + 0.1 * power * power + Math.abs(curl) * 0.06;
    const tx = x + this.gauss() * sig + this.gauss() * over * 0.32, ty = chip ? clamp(y, 1.15, 2.3) + this.gauss() * 0.06 : Math.max(0.11, y + this.gauss() * sig * 0.7 + over * (0.12 + 0.55 * this.rand())); this.run({ x: tx, y: ty, speed: lerp(13.5, 29, power), power, curl, chip, meant: x }); this.habit[x < -0.9 ? 0 : x > 0.9 ? 2 : 1]++; return true;
  }
  dive(x, y) { if (this.mine || (this.phase !== 'run' && this.phase !== 'live')) return false; if (this.contact !== null && this.clock - this.contact > 1.2) return false; const ok = this.keeper.dive(x, y); if (ok) { this.say('dive', { x, y }); this.dived = this.clock; } return ok; }
  run(shot) { this.shot = shot; this.phase = 'run'; this.dived = null; this.clock = 0; this.tape.clear(); this.keeper.set = 1; this.kicker.go({ x: shot.x, power: clamp(shot.power, 0.3, 1), launch: () => this.launch() }); this.say('run'); }
  rival() { // the computer's penalty
    const L = this.L, r = this.rand(), side = this.rand() < 0.5 ? -1 : 1, chip = r < 0.06, mid = !chip && r < 0.14; const x = mid || chip ? this.gauss() * 0.3 : side * lerp(1.3, L.wide, Math.sqrt(this.rand())), y = chip ? 1.7 + this.rand() * 0.4 : this.rand() < 0.62 ? 0.16 + this.rand() * 0.55 : 0.8 + this.rand() * 1.25;
    const sp = lerp(...L.speed, this.rand()); return { x: x + this.gauss() * L.err, y: Math.max(0.11, y + this.gauss() * L.err), speed: sp, power: (sp - 13.5) / 15.5, curl: this.rand() < 0.3 ? -side * this.rand() * 0.6 : 0, chip, meant: x };
  }
  think() { // the rival keeper commits as the kicker's foot comes down, timed to be at full stretch as the ball arrives
    const L = this.L, S = this.shot, right = S.meant < -0.75 ? 0 : S.meant > 0.75 ? 2 : 1, n = this.habit[0] + this.habit[1] + this.habit[2]; let pick; const lean = n > 2 ? (this.habit[right] / n - 0.36) * 0.45 : 0;
    if (this.rand() < L.read + lean - (right === 1 ? 0.25 : 0) - Math.max(0, S.speed - 24) * 0.02) pick = right; else { const o = [0, 2, 0, 2, 0, 2, 1].filter(v => v !== right); pick = o[Math.floor(this.rand() * o.length)]; }
    let x, y; if (pick === right) { x = S.x + this.gauss() * L.off; y = clamp((S.chip ? 1.1 : S.y) + this.gauss() * L.off * 0.7, 0.15, 2.4); } else { x = pick === 1 ? this.gauss() * 0.2 : (pick - 1) * (1.5 + this.rand() * 1.4); y = 0.25 + this.rand() * 1.3; }
    x = clamp(x, -3.35, 3.35); if (pick === 1) x = clamp(x, -0.7, 0.7); const T = Math.abs(x) > 0.72 ? diveTime(x) : 0.32, fly = S.chip ? 0.5 : 10.05 / S.speed + 0.02; this.plan = { x, y, at: Math.max(-0.3, fly - T + this.gauss() * L.late) };
  }
  launch() {
    let S = this.shot; if (!this.mine && this.dived !== null && this.clock - this.dived > 0.4 && this.rand() < this.L.dummy) { const d = Math.sign(this.keeper.act?.dx || this.keeper.p.x) || 1; S = this.shot = { ...S, x: -d * (1.4 + this.rand() * 1.1), y: 0.3 + this.rand() * 0.5, chip: false, curl: 0, switched: true }; }
    const q = solveShot(S.x, S.y, S.speed, S.curl, S.chip); this.ball.strike(q.v, q.w); this.phase = 'live'; this.contact = this.clock; this.say('kick', { power: S.power, chip: S.chip, x: S.x, y: S.y, speed: q.v.length() });
  }
  decide(kind) { if (this.result) return; const scored = kind === 'goal', before = this.match.stakes; this.result = { kind, scored, side: this.side, touched: this.touched, post: this.post, at: this.clock, x: this.ball.p.x, y: this.ball.p.y, sudden: this.match.sudden }; this.match.record(scored); this.result.winner = this.match.winner; this.result.stakes = before; this.phase = 'after'; this.t = 0; this.kicker.mood = scored ? 'joy' : 'gutted'; this.keeper.mood = scored ? 'gutted' : 'joy'; this.say('result', this.result); }
  next() { if (this.phase !== 'done') return false; if (this.match.winner !== null) { this.phase = 'over'; if (this.ball.held) { this.keeper.stood(this.ball, STEP); snapshot(this.keeper, this.pose[1][1]); this.pose[1][0].set(this.pose[1][1]); this.b0.copy(this.ball.p); } this.say('over', { winner: this.match.winner, score: this.match.score }); return true; } this.stage(); return true; }
  step() {
    const dt = STEP, { ball: b, net, kicker: k, keeper: g } = this; for (const p of this.pose) p[0].set(p[1]); this.b0.copy(b.p); this.q0.copy(b.q); this.t += dt; this.clock += dt;
    if (this.phase === 'ready' && !this.mine && this.t > this.wait) this.run(this.rival());
    if (this.phase === 'run' && this.mine && k.kick && !this.plan) this.think();
    if (this.plan && !this.plan.done && this.mine) { const to = k.kick && !k.kick.hit ? k.kick.age - k.kick.T : this.contact !== null ? this.clock - this.contact : -9; if (to >= this.plan.at) { this.plan.done = true; g.dive(this.plan.x, this.plan.y); } }
    k.tick(dt); for (const e of k.events) if (e.type === 'step') this.say('step', { s: e.s, x: e.x, z: e.z }); else if (e.type === 'shot') this.say('boot', { gap: e.gap, foot: k.foot[e.foot || 'r'].last.clone() });
    g.tick(dt); this.pass(g.events); const n = g.events.length; b.step(dt, net, f => g.touch(b, f, dt)); this.pass(g.events.slice(n)); g.carry(b, dt); net.step(dt);
    for (const e of b.events) { if (e.type === 'post') this.post = true; if (e.type === 'goal') this.decide('goal'); this.say(e.type === 'goal' ? 'crossed' : e.type, e.type === 'goal' ? { v: e.v } : { e: e.e, bar: e.bar }); } b.events.length = 0;
    if (this.phase === 'live') { const s = this.clock - this.contact, v = b.v; if (b.held) { if (b.p.z > LINE + 0.11 && Math.abs(b.p.x) < GOAL.half) this.decide('goal'); else this.decide('save'); } else if (b.wide) this.decide(this.touched ? 'save' : this.post ? 'post' : 'wide'); else if (s > 0.25 && (v.z < -0.4 && b.p.z < 9.6 || v.length() < 0.3 || s > 5 || (v.z < 0.4 && b.p.z < 10 && Math.abs(b.p.x) > 6)) && !b.inside) this.decide(this.touched ? 'save' : this.post ? 'post' : 'wide'); }
    if (this.phase === 'after' && this.t > (this.result.kind === 'goal' ? 2.1 : 1.7)) { this.phase = 'done'; this.t = 0; this.say('done'); }
    snapshot(k, this.pose[0][1]); snapshot(g, this.pose[1][1]); if (this.phase !== 'ready' && this.phase !== 'over') this.tape.record();
  }
  pass(list) { for (const e of list) { if (e.type === 'save' || e.type === 'catch') this.touched = true; if (['save', 'catch', 'land', 'dive'].includes(e.type)) this.say(e.type === 'dive' ? 'leap' : e.type, { part: e.part, e: e.e, x: this.ball.p.x, y: this.ball.p.y, z: this.ball.p.z }); } }
}
// The last few seconds at 60 frames a second.
export class Tape {
  constructor(g) { this.g = g; this.f = []; this.n = 0; }
  clear() { this.f.length = 0; this.n = 0; }
  record() { if (this.n++ % 2 || this.f.length > 780) return; const g = this.g, b = g.ball; this.f.push({ t: g.clock, k: g.pose[0][1].slice(), g: g.pose[1][1].slice(), b: [b.p.x, b.p.y, b.p.z, b.q.x, b.q.y, b.q.z, b.q.w], n: g.net.awake > 0 ? g.net.p.slice() : null }); }
  get start() { return this.f[0]?.t ?? 0; } get end() { return this.f[this.f.length - 1]?.t ?? 0; }
  at(t) { const F = this.f; if (!F.length) return null; let i = clamp(Math.floor((t - F[0].t) * 60), 0, F.length - 1); while (i > 0 && F[i].t > t) i--; while (i < F.length - 2 && F[i + 1].t <= t) i++; const j = Math.min(i + 1, F.length - 1); return { a: F[i], b: F[j], u: j > i ? clamp((t - F[i].t) / (F[j].t - F[i].t), 0, 1) : 0 }; }
}
