// The match itself: possession, contact, restarts, laws and the clock. No rendering, so it can be tested on its own.
import { Vector3 as V3 } from '../../evermile/vendor/three.module.js';
import { Ball, R } from '../training/ball.js';
import { Motion } from '../training/motion.js';
import { Footballer } from './footballer.js';
import { pitch, numbers, LEVELS, kits, KEEPER_KITS } from './formats.js';
import { Striker } from './strike.js';
import { Brain, xg } from './brain.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), hyp = Math.hypot;
const t1 = new V3(), t2 = new V3(), t3 = new V3(), IDLE = { x: 0, z: 0 };
export class Match {
  constructor(data, o) {
    this.o = { size: 11, minutes: 3, level: 'medium', human: 0, seed: 1, knockout: false, ...o }; this.P = pitch(this.o.size); let s = this.o.seed * 7919 % 2147483647 || 1; this.rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    this.motion = data instanceof Motion ? data : new Motion(data); const b = this.ball = new Ball(); b.goals = this.P.goals; b.field = this.P.field; this.ghost = new Ball(); this.ghost.goals = this.P.goals; this.ghost.field = this.P.field; this.striker = new Striker(this.P); this.events = []; this.level = LEVELS[this.o.level];
    const K = kits(...this.o.clubs), num = numbers(this.P.n); this.teams = this.o.clubs.map((club, i) => ({ i, club, s: i ? -1 : 1, kit: K[i], keeperKit: KEEPER_KITS[i], score: 0, human: this.o.human === i, stats: { shots: 0, target: 0, passes: 0, done: 0, fouls: 0, corners: 0, saves: 0, time: 0, offside: 0 }, pens: [], skill: this.o.human === i ? 0.35 + club.skill * 0.5 : clamp(club.skill * 0.6 + this.level.skill * 0.5, 0.2, 0.98) }));
    this.all = []; for (const T of this.teams) {
      T.players = []; for (let k = 0; k < this.P.n; k++) { const r = this.rnd(), pl = new Footballer(this.motion, b, { team: T, T: T.i, k, no: num[k], name: T.club.squad[k], keeper: k === 0, slot: k ? { u: this.P.shape[k - 1][0], w: this.P.shape[k - 1][1] } : null, card: 0, goals: 0, skill: clamp(T.skill + (r - 0.5) * 0.16, 0.1, 1), id: Math.floor(this.rnd() * 1e6), stamina: 1, cmd: { x: 0, z: 0 }, fast: 0.95 + this.rnd() * 0.1 }); pl.box = { x: this.P.W + this.P.apron - 0.6, back: -this.P.L - this.P.apron + 0.2, front: this.P.L + this.P.apron - 0.2 }; pl.off0 = k * 0.37; T.players.push(pl); this.all.push(pl); }
    }
    this.brains = this.teams.map(T => new Brain(this, T)); this.fx = new Float32Array(53 * 3); this.half = 0; this.t = 0; this.clock = 0; this.lost = 0; this.added = null; this.once = null; this.noGoal = null; this.adv = null; this.halfLen = this.o.minutes * 60; this.first = this.rnd() < 0.5 ? 0 : 1; this.over = false; this.prev = {}; this.charge = 0; this.sel = null; this.offs = null; this.side = this.first; this.kickOff(this.first);
  }
  emit(type, o = {}) { this.events.push({ type, ...o }); }
  opp(T) { return this.teams[1 - (T.i ?? T)]; }
  goalZ(T) { return T.s * this.P.L; } // the goal this team attacks
  get late() { return this.added !== null && this.clock >= this.halfLen + this.added; } // time and added time are up
  get live() { return this.state === 'play'; }
  // ---------- looking ahead ----------
  forecast(force) {
    if (!force && this.t - this.fT < 0.12 && !this.dirty) return; this.dirty = false; this.fT = this.t; const g = this.ghost, b = this.ball, f = this.fx; g.p.copy(b.p); g.v.copy(b.v); g.w.copy(b.w); g.goal = false; g.caged = b.caged;
    for (let i = 0; i <= 52; i++) { f[i * 3] = g.p.x; f[i * 3 + 1] = g.p.y; f[i * 3 + 2] = g.p.z; if (g.v.lengthSq() > 0.01 || g.p.y > R + 0.01) { g.step(0.025); g.step(0.025); } } g.events.length = 0;
  }
  at(t, out) { const f = this.fx, k = clamp((t + this.t - this.fT) / 0.05, 0, 51.99), i = Math.floor(k), u = k - i, j = i * 3; return out.set(lerp(f[j], f[j + 3], u), lerp(f[j + 1], f[j + 4], u), lerp(f[j + 2], f[j + 5], u)); }
  // Earliest moment this player could meet the ball below height h.
  meet(pl, h = 1.1) {
    const sp = 6.1 * pl.pace, vx = pl.v.x, vz = pl.v.z, held = pl.act ? 0.7 : 0; for (let i = 0; i < 26; i++) { const t = i * 0.1, q = this.at(t, t1); if (q.y > h) continue; const d = hyp(q.x - pl.p.x - vx * 0.25, q.z - pl.p.z - vz * 0.25) - 0.45, need = d <= 0 ? 0 : d < 2.4 ? 0.12 + d / 4.4 : 0.42 + (d - 1.2) / sp; if (need + held <= t + 0.02 || (i === 0 && d < 0.3)) return { t, x: q.x, z: q.z, y: q.y }; }
    const q = this.at(2.6, t1); return { t: 2.6 + hyp(q.x - pl.p.x, q.z - pl.p.z) / sp, x: q.x, z: q.z, y: q.y };
  }
  // ---------- kicks ----------
  // kind: ground, loft, cross, shot, clear. aim {x,z,y}. The leg swing and the exact contact are the player's own business.
  kick(pl, kind, aim, o = {}) {
    const clip = kind === 'ground' ? 'pass' : 'shot'; pl.requestKick(clip, o.power || 0, new V3(aim.x, 0, aim.z)); Object.assign(pl.pend, { kind, mate: o.mate || null, launch: (b, a, k) => { this.launch(pl, k, b, aim, o); this.struck(pl, k, aim); } });
  }
  launch(pl, k, b, aim, o) {
    const n = () => this.rnd() + this.rnd() + this.rnd() - 1.5, rush = pl.rush || 0, e = (1.15 - pl.skill) * (1 + rush * 1.2), dx = aim.x - b.p.x, dz = aim.z - b.p.z, d = Math.max(1, hyp(dx, dz)); let a = Math.atan2(dx, dz);
    if (k.kind === 'ground') { a += n() * 0.045 * e; this.striker.ground(b, a, d, o.arrive ?? clamp(3.6 + d * 0.16, 4, 7.5)); b.v.multiplyScalar(1 + n() * 0.06 * e); }
    else if (k.kind === 'shot') { const s = lerp(17, 30, o.power ?? 0.7); this.striker.shot(b, aim.x + n() * d * 0.055 * e, Math.max(0.15, (aim.y ?? 0.8) + n() * d * 0.038 * e), aim.z, s * (1 + n() * 0.05), o.curl || 0); }
    else { const el = o.el ?? (k.kind === 'clear' ? 0.7 : clamp(0.62 - d * 0.004, 0.4, 0.62)); a += n() * 0.05 * e; this.striker.loft(b, a, Math.max(4, d * (1 + n() * 0.07 * e)), el); }
  }
  struck(pl, k, aim) {
    const T = pl.team; this.last = { T, pl }; this.dirty = true; this.owner = null; pl.own = false; pl.free = pl.t + 0.6; this.lastKick = { T, pl, kind: k.kind, mate: k.mate, t: this.t, x: this.ball.p.x, z: this.ball.p.z, aim: { x: aim.x, z: aim.z }, open: true }; this.receiver = k.mate; if (this.state === 'set') this.begin();
    if (k.kind === 'shot') { T.stats.shots++; this.shotAt = this.t; this.shooter = pl; } else if (k.mate) T.stats.passes++;
    this.emit('kick', { kind: k.kind, pl, v: this.ball.v.length() }); this.snapOffside(pl);
  }
  // ---------- offside: who was beyond the last line at the moment of the pass ----------
  line(T) { const O = this.opp(T), a = O.players.filter(p => !p.gone).map(p => p.p.z * T.s).sort((x, y) => y - x); return Math.max(0, this.ball.p.z * T.s, a[1] ?? 0); }
  snapOffside(pl) { this.offs = null; if (!this.P.offside || this.noOff) { this.noOff = false; return; } const T = pl.team, l = this.line(T) + 0.25; const s = T.players.filter(p => p !== pl && !p.gone && p.p.z * T.s > l); if (s.length) this.offs = { T, s }; }
  touched(pl, kind) { // every contact goes through here
    if (this.state !== 'play') return; if (this.once && pl !== this.once) this.once = this.noGoal = null; const T = pl.team, O = this.offs; if (O) { if (O.T !== T) { if (kind !== 'block') this.offs = null; } else if (O.s.includes(pl)) { this.offs = null; T.stats.offside++; this.emit('offside', { pl }); this.dead('free', this.opp(T), pl.p.x, pl.p.z, 1.3, { indirect: true }); return; } }
    const k = this.lastKick; if (k && k.open && k.pl !== pl) { k.open = false; if (k.mate && k.T === T) T.stats.done++; } this.last = { T, pl }; this.dirty = true;
  }
  // ---------- who has the ball ----------
  possession() {
    const b = this.ball, B = b.p; for (const p of this.all) p.may = false; if (this.holder) { this.owner = null; return; } let o = this.owner;
    if (this.state === 'set') { const k = this.set.taker; k.may = true; this.owner = k.own ? k : null; return; } if (this.state !== 'play') { this.owner = null; return; }
    if (o && !(o.own || o.kick || (o.pend && hyp(B.x - o.p.x, B.z - o.p.z) < 2.2)) || o?.gone) o = null;
    let best = null, bd = 1.3; for (const p of this.all) { if (p.gone || p.act || p.kick || p === this.once || p.t < p.free || B.y > 0.55) continue; const d = hyp(B.x - p.p.x, B.z - p.p.z) - (p === this.receiver ? 0.15 : 0); p.bd = d; if (d < bd) { bd = d; best = p; } }
    if (o) { const od = hyp(B.x - o.p.x, B.z - o.p.z); if (best && best.T !== o.T && bd < 0.55 && od > 0.7 && bd < od - 0.2 && !(o.kick && o.kick.hit) && !(best.team.human && od < 1.3 && this.rnd() > this.level.hold && (best.free = best.t + 0.55))) { o.free = o.t + 0.6; o.own = false; o.pend = null; this.emit('steal', { pl: best }); o = best; } } else o = best;
    if (o) o.may = true; const was = this.owner; this.cand = o; this.owner = o && (o.own || o.kick || o === was) ? o : null; if (this.owner && this.owner !== was) { this.owner.gain = this.t; this.last = { T: this.owner.team, pl: this.owner }; if (this.receiver !== this.owner && this.receiver?.T !== this.owner.T) this.receiver = null; this.side = this.owner.T; }
  }
  trap(p) {
    const b = this.ball, rx = b.p.x - p.p.x, rz = b.p.z - p.p.z, vx = b.v.x - p.v.x, vz = b.v.z - p.v.z, rv = hyp(vx, vz), d = hyp(rx, rz); p.trapF = null; if (rv < 4.2 || p.kick || p.act || b.p.y > 0.6 || d > 2.6) return; const tc = -(rx * vx + rz * vz) / (rv * rv), miss = hyp(rx + vx * tc, rz + vz * tc); if (miss > 0.75) return;
    if (tc > 0 && tc < 0.2) { const sd = (b.p.x + vx * tc - p.p.x) * Math.cos(p.h) - (b.p.z + vz * tc - p.p.z) * Math.sin(p.h); p.trapF = { s: sd > 0 ? 'l' : 'r', w: smooth(0.2, 0.05, tc) }; }
    if (d < 0.66 && (tc < 0.05 || d < 0.45)) { const e = rv * (0.03 + this.rnd() * 0.16 * (1.1 - p.skill)), a = this.rnd() * 6.28, m = hyp(p.cmd.x, p.cmd.z) > 0.2, g = m ? 1.6 : 0.3; t1.set(p.v.x + (m ? p.cmd.x : 0) * g + Math.sin(a) * e, 0, p.v.z + (m ? p.cmd.z : 0) * g + Math.cos(a) * e); b.strike(t1, t2.set(t1.z / R, 0, -t1.x / R)); p.trapF = null; p.shield = p.t + 0.2; this.touched(p, 'trap'); this.emit('trap', { pl: p, v: rv }); }
  }
  // ---------- tackling ----------
  poke(p) { if (p.act || p.kick || p.poking || p.t < (p.pokeAt || 0)) return; p.poking = { t: 0, s: null }; }
  slide(p) {
    if (p.act || p.kick || p.t < (p.slideAt || 0)) return; p.slideAt = p.t + 1.9; p.poking = null; const v0 = clamp(p.speed + 0.8, 5.2, 7); let dx = 0, dz = 0; // go down towards where boot and ball can meet
    for (let u = 0.12; u < 0.7; u += 0.04) { const q = this.at(u, t1); dx = q.x - p.p.x; dz = q.z - p.p.z; if (hyp(dx, dz) < 0.85 + v0 * u * 0.75) break; }
    if (hyp(dx, dz) < 4.5) { const e = wrap(Math.atan2(dx, dz) - p.h); if (Math.abs(e) < 1.5) p.h = wrap(p.h + clamp(e, -0.9, 0.9)); } p.start('slide', { v0 });
  }
  // Is this player stuck behind the dribbler, with the body between them and the ball? Holding J waits for a fair chance; a tap still goes in.
  behind(p) { const o = this.owner, B = this.ball.p; return !!o && o.T !== p.T && Math.cos(wrap(Math.atan2(o.p.x - p.p.x, o.p.z - p.p.z) - o.h)) > 0.3 && hyp(o.p.x - p.p.x, o.p.z - p.p.z) < hyp(B.x - p.p.x, B.z - p.p.z); }
  // How close a point comes to somebody's shins and boots, along the ground.
  shins(q, x, z) { let m = 9; for (const s of 'lr') { const a = q.gp[q.B['calf_' + s]], b = q.gp[q.B['ball_' + s]], ux = b.x - a.x, uz = b.z - a.z, u = clamp(((x - a.x) * ux + (z - a.z) * uz) / (ux * ux + uz * uz + 1e-6), 0, 1); m = Math.min(m, hyp(x - a.x - ux * u, z - a.z - uz * u)); } return m; }
  lose(o, sec) { if (!o) return; o.free = o.t + sec; o.own = false; o.pend = null; o.cut = null; }
  // A standing tackle is a step and a stab at the ball. Boot on ball decides it; a body in the way or a late boot does not win anything.
  lunge(p, dt) {
    const b = this.ball, B = b.p, k = p.poking; k.t += dt; const q = this.at(Math.max(0, 0.2 - k.t), t1), dx = q.x - p.p.x, dz = q.z - p.p.z, d = hyp(dx, dz) || 0.01, o = this.owner, foe = o && o.T !== p.T ? o : null; if (foe) k.foe = foe;
    if (!k.s) k.s = dx * Math.cos(p.h) - dz * Math.sin(p.h) > 0 ? 'l' : 'r'; p.trapF = { s: k.s, w: smooth(0, 0.14, k.t), r: 0.62 }; if (k.t < 0.3) { const v = Math.min(5.8, Math.max(0, d - 0.42) / 0.13), ax = dx / d * v - p.v.x, az = dz / d * v - p.v.z, a = hyp(ax, az) || 1, c = Math.min(1, 30 * dt / a); p.v.x += ax * c; p.v.z += az * c; p.h = wrap(p.h + clamp(wrap(Math.atan2(dx, dz) - p.h), -9 * dt, 9 * dt)); }
    const f = p.foot[k.s].tip, F = k.foe, back = F && Math.cos(wrap(Math.atan2(F.p.x - p.p.x, F.p.z - p.p.z) - F.h)) > 0.45, gone = (n, m) => { p.poking = null; p.trapF = null; p.pokeAt = p.t + n; p.free = Math.max(p.free, p.t + m); };
    if (this.holder || !this.live) return gone(0.5, 0);
    let shut = false; if (foe) { const ex = B.x - p.p.x, ez = B.z - p.p.z, e = hyp(ex, ez) || 0.01, u = ((foe.p.x - p.p.x) * ex + (foe.p.z - p.p.z) * ez) / e; shut = u > 0.1 && u < e && Math.abs((foe.p.x - p.p.x) * ez - (foe.p.z - p.p.z) * ex) / e < 0.24; }
    if (F && !k.leg && k.t > 0.08 && this.shins(F, f.x, f.z) < 0.12 && hyp(B.x - f.x, B.z - f.z) > R + 0.16) { k.leg = true; if (this.rnd() < (back || shut ? 0.62 : 0.16) * (1.25 - p.skill * 0.5)) { gone(1, 0.6); return this.foul(p, F, 0.1 + (back ? 0.15 : 0) + this.rnd() * 0.3); } }
    if (!shut && k.t > 0.05 && B.y < 0.5 && (hyp(B.x - f.x, B.z - f.z) < R + 0.11 || (k.t > 0.12 && hyp(B.x - p.p.x, B.z - p.p.z) < 0.52))) {
      const loose = foe ? Math.min(hyp(B.x - foe.foot.l.tip.x, B.z - foe.foot.l.tip.z), hyp(B.x - foe.foot.r.tip.x, B.z - foe.foot.r.tip.z)) : 9, vs = this.o.human >= 0 && foe, win = foe ? clamp(0.48 + (p.skill - foe.skill) * 0.4 + smooth(0.2, 0.65, loose) * 0.42 + (vs ? (p.team.human ? this.level.hold - 0.62 : this.level.win) : 0), 0.12, 0.97) : 1, luck = this.rnd();
      if (luck < win) { // clean: the ball comes away on the tackler's side
        let ax = foe ? B.x - foe.p.x : p.cmd.x, az = foe ? B.z - foe.p.z : p.cmd.z; const l = hyp(ax, az) || 1; ax /= l; az /= l; const m = hyp(p.cmd.x, p.cmd.z); if (p === this.sel && m > 0.2) { ax = ax * 0.6 + p.cmd.x / m; az = az * 0.6 + p.cmd.z / m; } else az += p.team.s * 0.4; const n = hyp(ax, az) || 1; b.strike(t1.set(ax / n * 2.5 + p.v.x * 0.2, 0.1, az / n * 2.5 + p.v.z * 0.2), t2.set(0, 0, 0)); this.lose(foe, 0.7); if (foe) foe.v.multiplyScalar(0.55); gone(0.6, 0); p.v.multiplyScalar(0.6); this.owner = null; this.touched(p, 'tackle'); this.emit('tackle', { pl: p, on: foe, clean: true });
      } else if (luck < win + (1 - win) * 0.5) { const a = Math.atan2(B.x - p.p.x, B.z - p.p.z) + (this.rnd() - 0.5) * 2.4, v = 2.6 + this.rnd() * 1.6; b.strike(t1.set(Math.sin(a) * v, 0.3, Math.cos(a) * v), t2.set(0, 0, 0)); this.lose(foe, 0.35); gone(0.7, 0.3); this.owner = null; this.touched(p, 'tackle'); this.emit('tackle', { pl: p, on: foe, clean: false }); } // a fifty-fifty: it breaks loose
      else { gone(0.85, 0.45); p.v.multiplyScalar(0.5); this.emit('body', { pl: p, v: 2 }); } return; // ridden
    }
    if (k.t > 0.38) { gone(0.7, 0.3); p.v.multiplyScalar(0.6); }
  }
  tackles(dt) {
    const b = this.ball, B = b.p; for (const p of this.all) {
      if (p.poking) this.lunge(p, dt); const A = p.act; if (A?.type !== 'slide' || A.t < 0.1 || A.t > 0.75 || this.state === 'set') continue; const f = p.foot.r.tip, h = p.gp[0], ux = f.x - h.x, uz = f.z - h.z, l = ux * ux + uz * uz || 1;
      if (!A.ball && !this.holder && B.y < 0.6) { const u = clamp(((B.x - h.x) * ux + (B.z - h.z) * uz) / l, 0, 1.15); if (hyp(B.x - h.x - ux * u, B.z - h.z - uz * u) < 0.3) { A.ball = A.t; const o = this.owner; this.lose(o !== p ? o : null, 0.8); this.owner = null; const s = 3 + this.rnd() * 2.5, a = p.h + (this.rnd() - 0.5) * 0.9; b.strike(t1.set(Math.sin(a) * s, 0.5, Math.cos(a) * s), t2.set(0, 0, 0)); this.touched(p, 'tackle'); this.emit('tackle', { pl: p, on: o, slide: true }); } }
      if (A.man) continue; for (const q of this.opp(p.team).players) { // leg against legs
        if (q.gone || q.act?.type === 'fall' || hyp(q.p.x - h.x, q.p.z - h.z) > 1.7) continue; let c = 9; for (const v of [0.45, 0.75, 1]) c = Math.min(c, this.shins(q, h.x + ux * v, h.z + uz * v)); const fair = A.ball && A.t - A.ball < 0.45; if (c > (fair ? 0.3 : 0.17)) continue; A.man = q; const back = Math.cos(wrap(p.h - q.h)) > 0.5;
        if (fair && !(back && this.rnd() < 0.25)) { q.start('fall', { brief: true }); this.emit('thud', { pl: q }); } else if (this.live) { q.start('fall', { long: true }); this.foul(p, q, 0.28 + (back ? 0.22 : 0) + clamp(A.v0 - 5.2, 0, 1.8) * 0.08 + this.rnd() * 0.32); } break; }
    }
  }
  foul(by, on, sev) {
    if (!this.live) return; const T = on.team; by.team.stats.fouls++; if (!on.act) on.start('fall', { long: sev > 0.5 }); const d = on.p.z * T.s, lone = xg(this, T, on.p.x, on.p.z) > 0.14 && T.players.length && !this.opp(T).players.some(q => !q.keeper && !q.gone && q !== by && q.p.z * T.s > d + 0.5); let card = null; this.adv = null;
    if (sev > 0.92 || (lone && sev > 0.4)) card = 'red'; else if (sev > 0.62 || (sev > 0.4 && this.rnd() < 0.35)) card = by.card ? 'red' : 'yellow'; const P = this.P, box = d > P.L - P.box.d && Math.abs(on.p.x) < P.box.w / 2, x = clamp(on.p.x, -P.W + 0.5, P.W - 0.5), z = clamp(on.p.z, -P.L + 1, P.L - 1);
    if (!box && card !== 'red' && this.ball.p.z * T.s > -P.L * 0.35 && this.favours(T, on)) { this.adv = { T, on, x, z, until: this.t + 1.9 }; if (card) (this.book ||= []).push(by); this.emit('advantage', { by, on, T }); return; }
    if (card === 'yellow') by.card = 1; if (card === 'red') by.sent = true; this.emit('foul', { by, on, card }); if (card) this.emit('card', { pl: by, card }); if (box) this.dead('pen', T, 0, T.s * (P.L - P.spot), 2.2); else this.dead('free', T, x, z, 1.9);
  }
  // Does the side that was fouled still have the better of it?
  favours(T, on) { const o = this.owner, b = this.ball.p; if (o && o !== on) return o.team === T; let a = 9, c = 9; for (const p of this.all) { if (p.gone || p.act || p === on || p.keeper) continue; const d = hyp(p.p.x - b.x, p.p.z - b.z); if (p.team === T) a = Math.min(a, d); else c = Math.min(c, d); } return a < 4 && a < c - 1.2; }
  // ---------- ball against bodies, hands and heads ----------
  bodies() {
    const b = this.ball, B = b.p; if (this.holder) return; const near = this.near; for (const p of near) {
      if (p.own && B.y < 0.5 || p.t < p.free && this.last?.pl === p && this.t - (this.lastKick?.t || -9) < 0.5 || p === this.set?.taker && this.state !== 'play') continue; const G = p.gp, N = p.B, sp = hyp(b.v.x - p.v.x, b.v.z - p.v.z); let hit = 0;
      if (p.trapF && B.y < 0.6 && p.may) continue;
      for (const s of 'lr') hit = Math.max(hit, this.seg(G[N['thigh_' + s]], G[N['calf_' + s]], 0.085, 0.3, p), this.seg(G[N['calf_' + s]], G[N['foot_' + s]], 0.065, 0.35, p)); hit = Math.max(hit, this.seg(G[0], G[N.neck_01], 0.17, 0.12, p), this.seg(G[N.neck_01], G[N.head], 0.11, 0.4, p, 0.1)); if (hit > 0.6) { if (sp > 3) this.emit('body', { pl: p, v: sp }); this.touched(p, sp > 11 ? 'block' : 'touch'); }
    }
  }
  seg(A, C, r, e, p, up = 0) {
    const b = this.ball, B = b.p, ax = C.x - A.x, ay = C.y - A.y + up, az = C.z - A.z, u = clamp(((B.x - A.x) * ax + (B.y - A.y) * ay + (B.z - A.z) * az) / (ax * ax + ay * ay + az * az), 0, 1), dx = B.x - A.x - ax * u, dy = B.y - A.y - ay * u, dz = B.z - A.z - az * u, d = hyp(dx, dy, dz), m = R + r; if (d >= m || d < 1e-5) return 0;
    B.x += dx / d * (m - d); B.y += dy / d * (m - d); B.z += dz / d * (m - d); b.v.x -= p.v.x; b.v.z -= p.v.z; const h = b.hit(dx / d, dy / d, dz / d, e, 0.3); if (h > 0.5) b.v.multiplyScalar(p.team === this.lastKick?.T ? 0.55 : 0.75); b.v.x += p.v.x; b.v.z += p.v.z; return h;
  }
  // Where someone may jump for it.
  aerial(p) {
    if (p.act || p.kick || p.own || p.t < p.free || p.keeper && !p.canHold) return false; for (let t = 0.2; t <= 0.52; t += 0.06) { const q = this.at(t, t1); if (q.y < 1.35 || q.y > 2.5) continue; const dx = q.x - p.p.x, dz = q.z - p.p.z, d = hyp(dx, dz); if (d > 0.35 + t * 4.2) continue; const back = d > 0.12 ? 0.12 / d : 0; p.h = p.h + wrap(Math.atan2(-this.ball.v.x, -this.ball.v.z) - p.h) * 0.25; p.start('jump', { T: t, rise: clamp(q.y - 1.68, 0.04, 0.62), ux: clamp(dx * (1 - back) / t, -5, 5), uz: clamp(dz * (1 - back) / t, -5, 5), keeper: p.keeper }); return true; } return false;
  }
  heads() {
    if (this.holder || !this.live) return; const b = this.ball; for (const p of this.near) { const A = p.act; if (!A || A.type !== 'jump' || A.hit || A.keeper || Math.abs(A.t - A.T) > 0.09) continue; const H = p.gp[p.B.head], d = hyp(H.x - b.p.x, H.y + 0.1 - b.p.y, H.z - b.p.z); if (d > 0.44) continue; A.hit = true; const T = p.team, gz = this.goalZ(T), dg = hyp(p.p.x, gz - p.p.z), e = (1.2 - p.skill); p.free = p.t + 0.4; this.owner = null;
      if (dg < 13 * (this.P.L / 52.5) + 3) { const side = this.rnd() < 0.5 ? -1 : 1, w = this.P.goal.w / 2; this.striker.shot(b, side * w * (0.35 + this.rnd() * 0.55) + (this.rnd() - 0.5) * dg * 0.25 * e, 0.3 + this.rnd() * this.P.goal.h * 0.9, gz, 11 + this.rnd() * 4); this.lastKick = { T, pl: p, kind: 'shot', t: this.t, x: b.p.x, z: b.p.z }; T.stats.shots++; this.shotAt = this.t; this.shooter = p; this.touchedHead(p); }
      else { const mine = p.p.z * T.s < -this.P.L * 0.3, m = mine ? null : this.brains[T.i].bestHeader(p); if (m) this.striker.loft(b, Math.atan2(m.p.x - b.p.x, m.p.z - b.p.z), Math.max(3, hyp(m.p.x - b.p.x, m.p.z - b.p.z)), 0.25, 0); else { const a = Math.atan2(clamp(p.p.x * 0.8, -20, 20), T.s * 18); b.strike(t1.set(Math.sin(a) * 10, 5, Math.cos(a) * 10), t2.set(0, 0, 0)); } this.receiver = m; this.touchedHead(p); this.lastKick = { T, pl: p, kind: 'head', mate: m, t: this.t, x: b.p.x, z: b.p.z, aim: m ? { x: m.p.x, z: m.p.z } : { x: b.p.x, z: b.p.z } }; }
      this.emit('head', { pl: p }); if (this.live) this.snapOffside(p); }
  }
  touchedHead(p) { this.touched(p, 'head'); }
  gloves(dt) {
    const b = this.ball; for (const T of this.teams) { const k = T.players[0]; if (k.gone || this.holder === k || !k.grab || k.canHold === false || k.cool > this.t) continue; const h = k.palms(t1), d = hyp(h.x - b.p.x, h.y - b.p.y, h.z - b.p.z), sp = b.v.length(), rel = t2.copy(b.v).sub(k.v), ap = t3.copy(b.p).sub(h).dot(rel) < 0; if (d > 0.36 + Math.min(0.12, sp * dt)) continue; if (d > 0.22 && ap && k.act) continue;
      const own = Math.abs(b.p.x) < this.P.box.w / 2 && b.p.z * -T.s > this.P.L - this.P.box.d; if (!own || !this.live) continue; k.cool = this.t + 0.5; const hard = smooth(12, 25, sp) * (k.act ? 1.15 : 0.6), saved = this.lastKick?.kind === 'shot' && this.lastKick.T !== T; if (saved) { T.stats.saves++; this.lastKick.T.stats.target++; this.lastKick.kind = 'saved'; }
      if (this.rnd() < 1 - hard * (1.15 - k.skill * 0.35)) { this.hold(k); this.touched(k, 'catch'); this.emit('save', { pl: k, held: true, v: sp }); }
      else { const out = Math.sign(b.p.x || this.rnd() - 0.5), up = b.p.y > this.P.goal.h * 0.62; b.v.set(out * (4 + this.rnd() * 4), up ? 3 + this.rnd() * 2.5 : 1 + this.rnd(), T.s * (up ? -2.5 : 1.5 + this.rnd() * 3)); b.w.set(0, 0, 0); this.touched(k, 'parry'); this.emit('save', { pl: k, held: false, v: sp }); } }
  }
  hold(k) { this.holder = k; k.own = false; k.heldAt = this.t; this.owner = null; this.receiver = null; this.side = k.T; this.offs = null; const b = this.ball; b.v.set(0, 0, 0); b.w.set(0, 0, 0); k.trapF = null; }
  carry() { const k = this.holder, b = this.ball; if (!k) return; k.palms(t1); if (k.oneHand) t1.copy(k.gp[k.B.hand_r]); t2.set(0, -0.02, 0.09).applyQuaternion(k.gq[k.B.spine_03]); b.p.lerp(t1.add(t2), 0.55); b.v.copy(k.v); }
  // Release from the hands towards a point.
  release(k, aim, o = {}) { const b = this.ball, dx = aim.x - b.p.x, dz = aim.z - b.p.z, d = Math.max(1.5, hyp(dx, dz)), a = Math.atan2(dx, dz); this.holder = null; const el = o.el ?? 0.35, g = 9.81, y = b.p.y - 0.5, c = Math.cos(el), den = 2 * c * c * (d * Math.tan(el) + y), s = Math.min(o.max || 16, Math.sqrt(g * d * d / Math.max(0.5, den)) * (1 + d * 0.004)); b.strike(t1.set(Math.sin(a) * c * s, Math.sin(el) * s, Math.cos(a) * c * s), t2.set(0, 0, 0)); k.free = k.t + 0.8; k.grab = null; k.cool = this.t + 0.8; this.last = { T: k.team, pl: k }; this.receiver = o.mate || null; this.lastKick = { T: k.team, pl: k, kind: 'throw', mate: o.mate, t: this.t, x: b.p.x, z: b.p.z, aim, open: true }; this.dirty = true; this.offs = null; this.emit('throw', { pl: k }); }
  // ---------- shoulder to shoulder ----------
  crowd() { const a = this.all, n = a.length; for (let i = 0; i < n; i++) { const p = a[i]; if (p.gone) continue; for (let j = i + 1; j < n; j++) { const q = a[j]; if (q.gone) continue; const dx = q.p.x - p.p.x, dz = q.p.z - p.p.z; if (dx > 0.76 || dx < -0.76 || dz > 0.76 || dz < -0.76) continue; const d = hyp(dx, dz) || 0.01, lie = p.act && p.act.type !== 'jump' || q.act && q.act.type !== 'jump', m = lie ? (p.act?.type === 'slide' || q.act?.type === 'slide' ? 0.55 : 0.42) : p.T !== q.T ? 0.74 : 0.6; if (d >= m) continue; const k = (m - d) * 0.28, nx = dx / d, nz = dz / d, wp = p.foot.l.lock && p.speed < 0.3 ? 0.35 : 0.5; p.p.x -= nx * k * wp * 2; p.p.z -= nz * k * wp * 2; q.p.x += nx * k * (1 - wp) * 2; q.p.z += nz * k * (1 - wp) * 2; const rv = (q.v.x - p.v.x) * nx + (q.v.z - p.v.z) * nz; if (rv < 0) { const u = rv * 0.45; p.v.x += nx * u; p.v.z += nz * u; q.v.x -= nx * u; q.v.z -= nz * u; } } } }
  // ---------- main step ----------
  step(dt, input = {}) { this.events.length = 0; const n = Math.max(1, Math.ceil(dt * 90 - 0.05)); this.controls(dt, input); for (let i = 0; i < n; i++) this.tick(dt / n, input); }
  tick(dt, input) {
    const b = this.ball; this.t += dt; this.n = (this.n || 0) + 1; b.events.length = 0; if (this.state !== 'pre') { const on = this.half < 2 && this.state !== 'half' && !this.shoot; this.clock += on ? dt : 0; if (on && this.state !== 'play') this.lost += dt; if (on && this.added === null && this.clock >= this.halfLen) { const n = clamp(Math.round(this.lost / this.halfLen * 11), 1, 6); this.added = n * this.halfLen / 45; this.emit('added', { n }); } }
    this.forecast(); this.possession(); if (this.owner) this.teams[this.owner.T].stats.time += dt; for (const B of this.brains) B.run(dt); this.steer(input);
    this.near = this.near || []; this.near.length = 0; for (const p of this.all) {
      if (p.gone) { if (p.leaving) this.leave(p, dt); continue; } const d = hyp(p.p.x - b.p.x, p.p.z - b.p.z); if (d < 1.9 && b.p.y < 3) this.near.push(p); if (p.may && this.live && !p.poking) this.trap(p); else if (!p.poking) p.trapF = null;
      p.lagT = (p.lagT || 0) + dt; if (d > 11 && !p.act && !p.kick && !p.pend && (this.n + p.k) % 2) continue; const c = p.cmd; p.stamina = clamp(p.stamina + (p.speed > 5.4 ? -0.011 : 0.006) * p.lagT, 0.35, 1); p.pace = p.fast * (0.86 + 0.14 * p.stamina) * (0.94 + 0.1 * p.skill); p.update(p.lagT, c); p.lagT = 0;
      for (const e of p.events) { if (e.type === 'touch' || e.type === 'trap') { this.touched(p, e.type); this.emit('touch', { pl: p, v: e.v || 2 }); } else if (e.type === 'step') { if (d < 26) this.emit('step', { pl: p, s: e.s }); } else if (e.type === 'miss') { p.pend = null; } }
    }
    this.tackles(dt); this.crowd(); if (this.holder) this.carry(); else { if (this.state === 'set') { b.p.set(this.set.x, R, this.set.z); b.v.set(0, 0, 0); b.w.set(0, 0, 0); } else { const back = this.fetch(dt); b.step(dt); if (!back) { this.gloves(dt); this.heads(); this.bodies(); } } }
    this.referee(dt);
  }
  controls(dt, I) { // buttons of the person playing
    this.lean = I.x || 0; const T = this.teams[this.o.human]; if (!T || !T.human) return; const P = this.sel, pr = this.prev, down = k => I[k] && !pr[k]; this.prev = { pass: I.pass, shoot: I.shoot, loft: I.loft, sprint: I.sprint };
    if (!P || P.gone) return; const m = hyp(I.x, I.z), dir = m > 0.15 ? { x: I.x / m, z: I.z / m } : { x: Math.sin(P.h), z: Math.cos(P.h) }, S = this.state === 'set' ? this.set : null, mine = this.owner === P || this.holder === P || this.receiver === P || (S && S.taker === P && this.t > S.ready);
    if (mine || (this.owner && this.owner.T === T.i)) {
      if (!mine) { this.charge = 0; return; } if (S && (S.type === 'throw')) { if (down('pass') || down('loft') || down('shoot')) this.brains[T.i].throwIn(dir, true); return; }
      if (this.holder === P) { if (down('pass')) this.brains[T.i].distribute(P, dir, 'throw'); else if (down('loft') || down('shoot')) this.brains[T.i].distribute(P, dir, 'kick'); return; }
      if (down('pass')) this.brains[T.i].aimedPass(P, dir, false); if (down('loft')) this.brains[T.i].aimedPass(P, dir, true);
      if (I.shoot) { this.charge = Math.min(1, this.charge + dt / 0.85); this.held = true; } else if (this.held) { this.held = false; this.brains[T.i].shoot(P, { power: this.charge, dir: m > 0.15 ? dir : null }); this.charge = 0; }
    } else { this.charge = 0; this.held = false; if (this.state === 'play') { if (down('loft')) this.brains[T.i].swap(); if (down('shoot')) this.slide(P); if (I.pass && !P.poking) { const d = hyp(this.ball.p.x - P.p.x, this.ball.p.z - P.p.z); if (down('pass') ? d < 2.3 : d < 1.35 && P.t > (P.pokeAt || 0) + 0.15 && !this.behind(P)) this.poke(P); } } }
  }
  steer(I) { // the selected player follows the stick
    const T = this.teams[this.o.human]; if (!T?.human) return; this.brains[T.i].select(); const P = this.sel; if (!P || P.act || P.gone) return; const m = hyp(I.x || 0, I.z || 0), S = this.state === 'set' && this.set.taker === P; if (S || this.state === 'goal' || this.state === 'dead') return; if (this.holder === P) { if (m > 0.15) Object.assign(P.cmd, { x: I.x * 0.6, z: I.z * 0.6, analog: true, sprint: false, face: null }); return; }
    if (this.receiver === P && !P.own && this.ball.v.lengthSq() > 4) { if (m > 0.2) { const c = P.cmd; const d = hyp(this.ball.p.x - P.p.x, this.ball.p.z - P.p.z); if (d < 1.2) { c.x = lerp(c.x, I.x, 0.5); c.z = lerp(c.z, I.z, 0.5); } } return; }
    if (I.pass && !P.own && this.owner && this.owner.T !== T.i && this.live) { const o = this.owner, s = T.s; const gx = -o.p.x, gz = -s * this.P.L - o.p.z, g = hyp(gx, gz) || 1; const v = this.ball.v, far = hyp(this.ball.p.x - P.p.x, this.ball.p.z - P.p.z), ld = clamp(far / 5.5, 0.12, 0.7), tx = this.ball.p.x + v.x * ld + gx / g * 0.4 - P.p.x, tz = this.ball.p.z + v.z * ld + gz / g * 0.4 - P.p.z, l = hyp(tx, tz) || 1; Object.assign(P.cmd, { x: tx / l, z: tz / l, sprint: I.sprint || l > 2.2, analog: false, walk: false, face: null }); return; } // hold to press
    P.cmd.x = I.x || 0; P.cmd.z = I.z || 0; P.cmd.analog = I.analog; P.cmd.sprint = I.sprint; P.cmd.walk = false; P.cmd.face = null;
  }
  // ---------- laws ----------
  referee(dt) {
    const b = this.ball, P = this.P; for (const e of b.events) { if (e.type === 'goal') this.goal(e); else this.emit(e.type, { e: e.e }); }
    if (this.adv && this.state === 'play') { const A = this.adv; if (this.owner && this.owner.team !== A.T || this.holder && this.holder.team !== A.T) { this.adv = null; this.dead('free', A.T, A.x, A.z, 1.6); } else if (this.t > A.until) this.adv = null; }
    if (this.once && this.t - this.onceAt > 9) this.once = this.noGoal = null;
    if (this.state === 'play') {
      const p = b.p, over = this.late && !this.shoot; if (this.t < (this.inAt || 0)) {} else if (Math.abs(p.z) > P.L + R && !b.caged && !b.goal) { const end = Math.sign(p.z), A = this.teams.find(t => t.s === end), D = this.opp(A); if (this.shoot) return this.penDone(false); if (this.last?.T === D) { A.stats.corners++; this.dead('corner', A, Math.sign(p.x || 1) * (P.W - 0.35), end * (P.L - 0.35), 1.5); } else { if (this.lastKick?.kind === 'shot' && this.t - this.lastKick.t < 3) this.emit('wide', { x: p.x, y: p.y }); this.dead('goalkick', D, clamp(p.x, -P.goal.w / 2, P.goal.w / 2), end * (P.L - (P.small?.d ?? Math.min(4, P.box.d * 0.6))), 1.5); } }
      else if (Math.abs(p.x) > P.W + R && !this.shoot) { const T = this.opp(this.last?.T ?? this.teams[0]); this.dead('throw', T, Math.sign(p.x) * P.W, clamp(p.z, -P.L + 1, P.L - 1), 0.8); }
      else if (over && !this.shoot) { const d = P.L - Math.abs(p.z); if (d > P.L * 0.45 || this.clock > this.halfLen + this.added + 5) this.endHalf(); } else if (this.shoot) { const s = this.shoot; if (this.t - s.kicked > 3.2 || (this.t - s.kicked > 0.4 && b.v.length() < 0.7) || this.holder || (this.t - s.kicked > 0.3 && b.v.z * s.T.s < -0.5)) this.penDone(false); }
    } else if (this.state === 'dead' || this.state === 'goal' || this.state === 'half') { if ((this.wait -= dt) <= 0) { const q = this.state === 'dead' && this.restart, k = q && q.at && q.taker; if (k && !k.gone && this.gather(q)) return; const w = this.after; this.after = null; w(); } else if (this.skip && this.state === 'goal') { const w = this.after; this.after = null; w(true); } this.skip = false; }
    else if (this.state === 'set') { this.settle(dt); const s = this.set, away = this.keepOff(s, dt); if (this.t > s.ready && !s.asked && (away || s.taker.team.human || this.t > s.ready + 7)) { const human = s.taker.team.human; if (this.t > s.ready + (human ? 9 : s.think)) { s.asked = this.t; this.brains[s.T.i].restart(s); } } if (s.asked && this.t > s.asked + 2.2 && !s.taker.kick) { s.asked = 0; s.ready = this.t; const a = s.home; s.taker.reset(a.x, a.z, a.h); s.taker.throwing = false; if (s.type === 'throw' && !this.P.kickIn) s.taker.hold('over', 'release', 0, 1.6); } }
  }
  // Still waiting for people to get where the restart needs them? Nobody is moved there by magic unless they are hopelessly late.
  gather(q) {
    const k = q.taker, w = -this.wait, off = k.act || hyp(k.p.x - q.at.x, k.p.z - q.at.z) > 0.48 || k.speed > 1.6, quick = q.type === 'throw' || q.type === 'goalkick'; if (off) return w < (quick || q.type === 'pen' ? 4.5 : 12); if (q.back && w < 4.5) return true; if (quick || !q.spots) return false;
    if (q.type === 'kickoff') return w < 14 && q.spots.some(s => this.astray(s[0], q)); const need = q.type === 'corner' ? q.spots.filter(s => !s[0].keeper) : q.spots.filter(s => q.wall?.includes(s[0])); let n = 0; for (const [p, s] of need) if (p.act || hyp(p.p.x - s.x, p.p.z - s.z) > (q.type === 'corner' ? 3 : 0.8)) n++; return w < 5 && n > need.length * 0.3;
  }
  astray(p, q) { return !p.gone && p !== q.taker && !p.keeper && (p.p.z * p.team.s > 0.2 || p.team !== q.T && hyp(p.p.x, p.p.z) < this.P.circle - 0.1); }
  // The ball is rolled back to where play restarts.
  fetch(dt) {
    const q = this.state === 'dead' && this.restart, b = this.ball; if (!q || !q.at || q.type === 'pen') return false; q.age = (q.age || 0) + dt; q.back = true; if (q.age < 0.7) return false; const dx = q.x - b.p.x, dz = q.z - b.p.z, d = hyp(dx, dz); if (d < 0.12) { q.back = false; b.v.set(0, Math.min(0, b.v.y), 0); b.w.set(0, 0, 0); return true; }
    const v = Math.min(13, Math.sqrt(9 * d), d * 8), f = 1 - Math.exp(-6 * dt); b.v.x += (dx / d * v - b.v.x) * f; b.v.z += (dz / d * v - b.v.z) * f; b.w.set(b.v.z / R, 0, -b.v.x / R); return true;
  }
  // The taker shuffles the last few centimetres into place.
  settle(dt) { const s = this.set, k = s.taker; if (!s.ease || k.kick || k.act || s.asked) return; const f = Math.min(1, dt / s.ease); s.ease = Math.max(0, s.ease - dt); k.p.x += (s.home.x - k.p.x) * f; k.p.z += (s.home.z - k.p.z) * f; k.h += wrap(s.home.h - k.h) * f; }
  // Shown a red card: walk to the nearest touchline and watch from beside the boards.
  sendOff(p) { p.gone = p.leaving = true; p.pend = null; p.may = false; p.spot = null; p.offAt = this.t; const s = Math.sign(p.p.x) || 1; p.exit = { x: s * (this.P.W + this.P.apron - 1.1), z: clamp(p.p.z, -this.P.L * 0.6, this.P.L * 0.6) }; if (this.sel === p) this.sel = null; if (this.owner === p) this.owner = null; if (this.receiver === p) this.receiver = null; if (this.once === p) this.once = this.noGoal = null; }
  leave(p, dt) {
    const c = p.cmd, b = this.ball.p; let dx = p.exit.x - p.p.x, dz = p.exit.z - p.p.z; const d = hyp(dx, dz), el = this.t - p.offAt; c.sprint = c.walk = false; c.analog = true; if (d < (p.left ? 1.2 : 0.35)) { p.left = true; c.x = c.z = 0; c.face = Math.atan2(b.x - p.p.x, b.z - p.p.z); p.hold(null); }
    else { const v = el < 1.2 ? 0 : 0.62; dx *= v / d; dz *= v / d; if (v) for (const q of this.all) { if (q === p || q.gone && !q.leaving) continue; const x = p.p.x - q.p.x, z = p.p.z - q.p.z, e = hyp(x, z) || 0.01; if (e < 1.8) { dx += x / e * (1.8 - e) * 0.5; dz += z / e * (1.8 - e) * 0.5; } } const l = Math.max(1, hyp(dx, dz)); c.x = dx / l; c.z = dz / l; c.face = null; p.hold(el < 3.2 ? 'gutted' : null); }
    p.kick = null; p.update(dt, c);
  }
  // Opponents give the taker the distance the laws ask for.
  distance(s) { const P = this.P; return s.type === 'throw' ? (P.kickIn ? P.wall : 2) : s.type === 'kickoff' ? P.circle : s.type === 'goalkick' ? 0 : P.wall; }
  inBox(p, s, m = 0) { return Math.abs(p.p.x) < this.P.box.w / 2 + m && p.p.z * -s.T.s > this.P.L - this.P.box.d - m; }
  keepOff(s, dt) {
    const P = this.P, min = this.distance(s), goal = s.type === 'free' && P.L - Math.abs(s.z) < P.wall; let ok = true; if (s.type === 'pen') return true; for (const p of this.opp(s.T).players) {
      if (p.gone || p.keeper && s.type !== 'throw') continue; if (s.type === 'goalkick') { if (this.inBox(p, s)) { ok = false; if (!p.act) p.p.z += s.T.s * 3 * dt; } continue; }
      const dx = p.p.x - s.x, dz = p.p.z - s.z, d = hyp(dx, dz) || 0.01; if (d < min) { if (!goal) ok = ok && d > min - 0.15; if (!p.act && !(goal && Math.abs(p.p.z) > P.L - 1)) { let ux = dx / d, uz = dz / d; if (Math.abs(p.p.x) > P.W - 0.3 && ux * p.p.x > 0) { ux = -Math.sign(p.p.x) * 0.5; uz = Math.sign(dz || 1); } p.p.x += ux * 2.2 * dt; p.p.z += uz * 2.2 * dt; } } }
    return ok;
  }
  dead(type, T, x, z, wait = 1.2, o = {}) {
    if (this.state !== 'play') return; if (this.shoot) { this.penDone(false); return; } const A = this.adv; this.adv = null; if (A && A.T !== T) { type = 'free'; T = A.T; x = A.x; z = A.z; o = {}; } this.once = this.noGoal = null; for (const p of this.book || []) { const card = p.card ? 'red' : 'yellow'; if (card === 'red') p.sent = true; else p.card = 1; this.emit('card', { pl: p, card }); } this.book = null; for (const p of this.all) p.poking = p.pend = null; this.state = 'dead'; this.wait = wait; this.offs = null; this.owner = null; this.restart = { type, T, x, z, ...o }; this.emit('whistle', { why: type }); this.emit('dead', { why: type, T }); this.side = T.i;
    for (const p of this.all) if (p.sent && !p.gone) this.sendOff(p); if (this.late && type !== 'pen' && !this.shoot) { this.after = () => { this.state = 'play'; this.endHalf(); }; return; } this.lineUp(type, T, x, z, o); this.after = () => this.place(type, T, x, z, o);
  }
  // Tell everyone where to be, then let them run there.
  lineUp(type, T, x, z, o = {}) { const S = this.brains[T.i].arrange(type, T, x, z), own = S.spots.find(s => s[0] === S.taker); this.restart = { type, T, x, z, ...o, taker: S.taker, at: S.at || own[1], spots: S.spots, wall: S.wall }; for (const p of this.all) p.spot = null; for (const [p, q] of S.spots) if (p !== S.taker) { p.spot = q; q.tight = S.wall?.includes(p); } }
  // After a goal both sides make their way back for the kick-off.
  regroup(i) { this.state = 'dead'; this.wait = 0.4; for (const p of this.all) { p.joy = null; if (!p.gone) p.hold(null); } this.lineUp('kickoff', this.teams[i], 0, 0); this.after = () => this.place('kickoff', this.teams[i], 0, 0); }
  // Hand the ball to the taker. At the start of a half, and for penalties, everyone is put in position first.
  place(type, T, x, z, o = {}) {
    this.holder = null; this.receiver = null; this.owner = null; this.lastKick = null; this.offs = null; const b = this.ball, quick = type === 'throw' || type === 'goalkick'; b.goal = false; b.caged = false; const B = this.brains[T.i], Q = this.restart, ran = type !== 'pen' && this.state === 'dead' && Q?.at && Q.type === type && Q.T === T && !Q.taker.gone, S = ran ? Q : B.arrange(type, T, x, z), taker = S.taker;
    if (!ran && !quick) { for (const [p, q] of S.spots) { p.reset(q.x, q.z, q.h ?? Math.atan2(x - q.x, z - q.z)); p.trapF = null; p.poking = null; p.spot = q; } this.emit('cut', { why: type }); } else if (quick) for (const p of this.all) p.spot = null;
    let ease = 0; if (ran || quick) { if (type === 'kickoff') for (const [p, q] of S.spots) if (this.astray(p, S)) { p.reset(q.x, q.z, Math.atan2(-q.x, -q.z)); this.emit('cut', { why: type }); } const far = hyp(taker.p.x - S.at.x, taker.p.z - S.at.z); taker.pend = null; if (far > 0.8 || taker.act || taker.kick) { taker.reset(S.at.x, S.at.z, S.at.h); if (far > 9) this.emit('cut', { why: type }); } else { taker.kick = null; ease = 0.4; } }
    b.place(x, z); b.v.set(0, 0, 0); this.set = { type, T, taker, x, z, ready: this.t + (type === 'pen' ? 1.6 : ran || quick ? 0.5 : 1), ease, home: ease ? { ...S.at } : { x: taker.p.x, z: taker.p.z, h: taker.h }, think: type === 'throw' ? 0.7 : type === 'corner' ? 1.2 : type === 'pen' ? 1.2 : 0.8, ...o }; this.state = 'set'; this.side = T.i; this.last = { T, pl: taker }; for (const p of this.all) { p.free = 0; p.cmd = { x: 0, z: 0 }; }
    if (type === 'throw' && !this.P.kickIn) { taker.hold('over', 'release', 0, 1.6); this.hold(taker); } this.dirty = true; if (T.human) this.sel = taker; this.emit('ready', { why: type, T, taker });
  }
  begin() { const s = this.set, k = s?.taker; this.state = 'play'; this.noOff = s && (s.type === 'throw' || s.type === 'corner' || s.type === 'goalkick'); if (k) { k.free = k.t + 0.6; if (!this.shoot) { this.once = k; this.onceAt = this.t; this.noGoal = s.type === 'throw' || s.indirect ? s.T : null; } } if (this.shoot) this.shoot.kicked = this.t; this.penAt = s?.type === 'pen' ? this.t : 0; this.set = null; for (const p of this.all) p.spot = null; }
  kickOff(i) { this.state = 'play'; for (const p of this.all) { p.joy = null; } this.place('kickoff', this.teams[i], 0, 0); }
  goal(e) {
    if (this.shoot) return this.penDone(true); if (this.state !== 'play') return; const T = this.teams.find(t => t.s === e.end), P = this.P; this.adv = null;
    if (this.once && this.once.team !== T) { T.stats.corners++; this.dead('corner', T, Math.sign(this.ball.p.x || 1) * (P.W - 0.35), e.end * (P.L - 0.35), 1.8); return; } // straight into your own net from a restart
    if (this.once && this.noGoal === T) { this.emit('nogoal'); this.dead('goalkick', this.opp(T), 0, e.end * (P.L - (P.small?.d ?? Math.min(4, P.box.d * 0.6))), 2); return; } T.score++; const og = this.last && this.last.T !== T && this.t - (this.lastKick?.T === T ? this.lastKick.t : -99) > 3, k = this.lastKick, pl = og ? this.last.pl : this.last?.T === T && !(k?.T === T && k.kind === 'shot' && this.t - k.t < 3) ? this.last.pl : k?.T === T ? k.pl : this.shooter?.team === T ? this.shooter : this.last?.pl; if (k?.T === T && k.kind === 'shot') T.stats.target++; if (pl && !og) pl.goals++; this.scorer = pl; (this.goals ||= []).push({ T: T.i, name: pl?.name, no: pl?.no, og, min: this.minute() });
    this.state = 'goal'; this.wait = 4.2; this.owner = null; this.emit('goal', { T, pl, og, v: e.v }); this.emit('net', { v: e.v }); for (const p of this.all) p.joy = p.T === T.i ? (p === pl && !og ? 'lead' : 'join') : 'gutted'; this.after = cut => { if (this.late) { this.state = 'play'; this.endHalf(); } else if (cut) this.kickOff(1 - T.i); else this.regroup(1 - T.i); };
  }
  minute() { const m = Math.min(this.clock, this.halfLen) / this.halfLen * 45 + (this.half ? 45 : 0); return Math.max(1, Math.ceil(m)); }
  extra() { return this.added !== null && this.clock > this.halfLen ? clamp(Math.ceil((this.clock - this.halfLen) / this.halfLen * 45), 1, Math.round(this.added / this.halfLen * 45) + 2) : 0; }
  endHalf() {
    if (this.state !== 'play') return; this.owner = null; this.holder = null; this.emit('whistle', { why: this.half ? 'full' : 'half', long: true }); this.set = null;
    if (this.half === 0) { this.state = 'half'; this.wait = 1.6; this.emit('half'); this.after = () => { this.half = 1; this.clock = 0; this.lost = 0; this.added = null; for (const T of this.teams) T.s *= -1; for (const p of this.all) p.stamina = Math.min(1, p.stamina + 0.25); this.kickOff(1 - this.first); }; return; }
    if (this.o.knockout && this.teams[0].score === this.teams[1].score) { this.state = 'half'; this.wait = 2; this.emit('level'); this.after = () => this.startPens(); return; } this.finish();
  }
  finish() { this.over = true; this.state = 'end'; const [a, b] = this.teams; this.winner = a.score > b.score ? 0 : b.score > a.score ? 1 : this.pens ? (this.pens[0] > this.pens[1] ? 0 : 1) : -1; this.emit('end', { winner: this.winner }); }
  // ---------- penalty shoot-out ----------
  startPens() { this.half = 2; this.pens = [0, 0]; this.pk = 0; for (const T of this.teams) T.pens = []; this.teams[0].s = 1; this.teams[1].s = -1; this.nextPen(); }
  nextPen() { const T = this.teams[this.pk % 2 ? 1 - this.first : this.first], O = this.opp(T); T.s = 1; O.s = -1; this.shoot = { T, kicked: 1e9 }; this.state = 'play'; this.place('pen', T, 0, this.P.L - this.P.spot, { shootout: true }); }
  penDone(ok) {
    if (this.state !== 'play') return; const T = this.shoot.T; T.pens.push(ok); if (ok) this.pens[T.i]++; this.pk++; this.emit('penalty', { ok, T }); this.state = 'dead'; this.restart = null; this.wait = 1.8; this.holder = null; const [a, b] = this.teams, left = t => Math.max(0, 5 - t.pens.length), A = this.pens[0], B = this.pens[1], even = a.pens.length === b.pens.length, done = (a.pens.length <= 5 && b.pens.length <= 5) ? A > B + left(b) || B > A + left(a) : even && A !== B; this.after = () => { if (done) { this.shoot = null; this.finish(); } else this.nextPen(); };
  }
}
