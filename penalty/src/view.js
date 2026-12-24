// What is on screen: the two players, the ball, the cameras and the slow-motion replay.
import * as T from 'three';
import { makeFigures, lettering, POSE } from './figures.js';
import { buildStadium, crowd, makeBall, LIVE } from './stadium.js';
import { Kicker } from './kicker.js';
import { solveShot, R, GOAL, LINE, Ball } from './physics.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, V = (x, y, z) => new T.Vector3(x, y, z);
const HAR = { pattern: 0, shirt: '#06686f', second: '#045057', trim: '#f05c46', shorts: '#eceeec', socks: '#06686f', num: '#f4f6f2' }, CED = { pattern: 1, shirt: '#a3182b', second: '#f1efe9', trim: '#1d1d22', shorts: '#1d1d22', socks: '#a3182b', num: '#16161a' };
export const PEOPLE = {
  taker: [{ name: 'Marsh', number: 10, face: 1, hair: 'crop', skin: 1, hairColor: '#2a1b13', scalp: 0.85, beard: 0.5, boots: ['#f0f3f2', '#f05c46'], girth: 0.004, eye: '#4a3020', kit: HAR }, { name: 'Okoro', number: 9, face: 3, hair: 'curl', skin: 4, hairColor: '#0f0b09', scalp: 0.9, beard: 0.25, boots: ['#1a1c22', '#e7e9e6'], girth: 0.005, eye: '#2c1a10', kit: CED }],
  keeper: [{ name: 'Voss', number: 1, face: 2, hair: 'side', skin: 0, hairColor: '#5a3c22', scalp: 0.7, beard: 0.35, boots: ['#16181d', '#e8743b'], girth: 0.004, eye: '#4d6470', glove: '#f4f5f2', keeper: true, kit: { pattern: 0, shirt: '#e8743b', second: '#c95c28', trim: '#1c2127', shorts: '#1c2127', socks: '#e8743b', num: '#1c2127' } }, { name: 'Lindqvist', number: 13, face: 0, hair: 'side', skin: 2, hairColor: '#1a120d', scalp: 0.8, beard: 0.1, boots: ['#f0f3f2', '#1c2127'], girth: 0.003, eye: '#3a2618', glove: '#f1f3ef', keeper: true, kit: { pattern: 0, shirt: '#c9dc2f', second: '#a8bc1e', trim: '#1c2127', shorts: '#1c2127', socks: '#c9dc2f', num: '#1c2127' } }],
};
export class View {
  constructor(canvas, low) {
    this.low = low; const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; this.cam = new T.PerspectiveCamera(36, 1, 0.08, 420); this.eye = V(0, 0, 0); this.aim = V(0, 0, 0); this.want = { p: V(0, 1.7, -7), a: V(0, 1, 11), hf: 30, vf: 34 }; this.shake = 0; this.ratio = Math.min(devicePixelRatio || 1, low ? 1.6 : 2); this.mode = 'menu'; this.t = 0; this.cut = true; this.calm = false;
  }
  async build(game, pack, tex, tick = () => 0) {
    const S = this.st = buildStadium(this.r, game, this.low); this.game = game; this.S = S.S; await tick(); this.F = makeFigures(pack, tex, this.r); const fig = l => { const f = this.F.make({ ...l, dig: lettering(l.name) }, !this.low); this.S.add(f.g); f.g.visible = false; return f; }; this.taker = PEOPLE.taker.map(fig); await tick(); this.keeper = PEOPLE.keeper.map(fig); this.map = this.F.mapFor(game.kicker.names); this.ball = makeBall(); this.S.add(this.ball); await tick();
    this.crowd = crowd(this.S, this.r, this.F, new Kicker(game.kicker.m, new Ball()), this.low); await tick(); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(3 * 40), 3)); this.guide = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', size: 5, sizeAttenuation: false, transparent: true, opacity: 0.75, depthWrite: false, fog: false })); this.guide.frustumCulled = false; this.guide.visible = false; this.guide.renderOrder = 6; this.S.add(this.guide); this.k = new Float32Array(POSE); this.g = new Float32Array(POSE);
    this.mix(game.pose[0][0], game.pose[0][1], 1, this.k); this.mix(game.pose[1][0], game.pose[1][1], 1, this.g); this.dress(); this.size(); if (this.r.compileAsync) await this.r.compileAsync(this.S, this.cam); 
  }
  dress() { this.taker.forEach((f, i) => { f.g.visible = i === this.game.side; }); this.keeper.forEach((f, i) => { f.g.visible = i !== this.game.side; }); }
  size() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.ratio); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cut = true; }
  mix(a, b, u, o) { for (let i = 0; i < POSE; i += 7) { for (let c = 0; c < 3; c++) o[i + c] = a[i + c] + (b[i + c] - a[i + c]) * u; const s = a[i + 3] * b[i + 3] + a[i + 4] * b[i + 4] + a[i + 5] * b[i + 5] + a[i + 6] * b[i + 6] < 0 ? -1 : 1; let l = 0; for (let c = 3; c < 7; c++) { o[i + c] = a[i + c] + (b[i + c] * s - a[i + c]) * u; l += o[i + c] * o[i + c]; } l = 1 / Math.sqrt(l); for (let c = 3; c < 7; c++) o[i + c] *= l; } }
  // Screen position of a point on the goal's plane, and back.
  project(x, y, z = LINE) { const v = this.pv ||= V(0, 0, 0); v.set(x, y, z).project(this.cam); return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }; }
  pick(px, py, z = LINE) { const v = this.pv ||= V(0, 0, 0); v.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, 0.5).unproject(this.cam).sub(this.cam.position); const t = (z - this.cam.position.z) / v.z; return { x: this.cam.position.x + v.x * t, y: this.cam.position.y + v.y * t, ok: t > 0 }; }
  line(s) { this.guide.visible = !!s; if (!s) return; const q = solveShot(s.x, Math.max(0.11, s.y), 13.5 + 15.5 * s.power, s.curl, s.chip), b = this.gb ||= new Ball(), p = this.guide.geometry.attributes.position; b.reset(); b.strike(q.v, q.w); b.goal = b.wide = true; let n = 0; const every = q.t * 0.72 / 26; for (let i = 0; i < 26; i++) { const k = Math.ceil(every * 120); for (let j = 0; j < k; j++) b.sub(every / k); if (b.p.z > LINE - 0.6) break; p.setXYZ(n++, b.p.x, b.p.y, b.p.z); } p.needsUpdate = true; this.guide.geometry.setDrawRange(0, n); }
  // ---- cameras: each returns where to stand, what to look at, and the least width of view it needs
  shot(name, d) {
    const w = this.want, wide = this.cam.aspect > 1; const set = (px, py, pz, ax, ay, az, vf, hf) => { w.p.set(px, py, pz); w.a.set(ax, ay, az); w.vf = vf; w.hf = hf; };
    if (name === 'menu') { const a = this.t * 0.05; set(2.75 + Math.sin(a) * 0.5, 1.1, -6.9 + Math.cos(a) * 0.3, wide ? 3.0 : 0.95, wide ? 1.22 : 1.0, 4, 36, 30); }
    else if (name === 'shoot') wide ? set(-0.55, 1.72, -9.3, 0.1, 1.12, 11, 25, 30) : set(0.42, 2.0, -13.2, 0.16, 0.6, 11, 34, 23);
    else if (name === 'keep') wide ? set(0, 4.15, 17.3, 0, 0.95, 6.4, 40, 62) : set(0, 5.1, 18.7, 0, -0.35, 7.4, 50, 47);
    else if (name === 'joy') set(d.kx - 1.5, 1.35, d.kz + 4.3, d.kx, 1.2, d.kz, 34, 24);
    else if (name === 'hero') set(d.gx + 1.3, 1.3, d.gz - 4.4, d.gx, 1.1, d.gz, 34, 24);
    return w;
  }
  place(dt, rate = 5) { const w = this.want, c = this.cam, k = this.cut ? 1 : 1 - Math.exp(-rate * dt); this.eye.lerp(w.p, k); this.aim.lerp(w.a, k); const need = 2 * Math.atan(Math.tan(w.hf * Math.PI / 360) / c.aspect) * 180 / Math.PI, f = Math.max(w.vf, need); this.f = this.cut || !this.f ? f : lerp(this.f, f, k); c.position.copy(this.eye); if (this.shake > 0.001 && !this.calm) { this.shake *= Math.exp(-7 * dt); c.position.x += Math.sin(this.t * 71) * this.shake * 0.03; c.position.y += Math.sin(this.t * 53) * this.shake * 0.03; } c.fov = clamp(this.f, 8, 88); c.updateProjectionMatrix(); c.lookAt(this.aim); c.updateMatrixWorld(); this.cut = false; }
  to(mode) { if (this.mode !== mode) { this.mode = mode; this.cut = true; } }
  // ---- replay: the kick from beside the ball, then the finish from beside or behind the goal
  replay() {
    const g = this.game, r = g.result, c = g.contact; let end = Math.min(g.tape.end, r.at + (r.kind === 'goal' ? 0.75 : 0.65)); const flight = r.at - c, big = r.kind === 'goal', sx = Math.sign(r.x) || 1; const A = { from: Math.max(g.tape.start, c - 0.62), to: c + Math.min(0.16, flight * 0.4), kind: 'boot' }, B = { from: Math.max(c - 0.05, r.at - 0.8), to: end, kind: big && Math.abs(r.x) < 3 ? 'net' : 'side', sx }; this.re = { cuts: [A, B], i: 0, t: A.from, done: false }; this.cut = true; return this.re;
  }
  replayStep(dt) {
    const R0 = this.re, g = this.game; if (!R0 || R0.done) return false; const c = R0.cuts[R0.i], hot = R0.i === 0 ? Math.abs(R0.t - g.contact) : Math.abs(R0.t - (g.result.kind === 'goal' ? g.result.at : g.result.at - 0.12)); const rate = R0.i === 0 ? lerp(0.12, 0.42, smooth(0.03, 0.26, hot)) : lerp(0.2, 0.5, smooth(0.08, 0.4, hot)); R0.t += dt * rate; if (R0.t >= c.to) { R0.i++; if (R0.i >= R0.cuts.length) { R0.done = true; return false; } R0.t = R0.cuts[R0.i].from; this.cut = true; }
    const cc = R0.cuts[R0.i], f = g.tape.at(R0.t), u = f.u, a = f.a.b, b = f.b.b, w = this.want; this.mix(f.a.k, f.b.k, u, this.k); this.mix(f.a.g, f.b.g, u, this.g); this.ball.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)); this.ball.quaternion.set(a[3], a[4], a[5], a[6]).slerp(this.tq ||= new T.Quaternion(), 0).slerp(this.tq.set(b[3], b[4], b[5], b[6]), u); const n = f.a.n; this.st.net.sync(n || g.net.rest, !!n); if (!n) this.st.net.still();
    const B = this.ball.position, p = (R0.t - cc.from) / (cc.to - cc.from), tall = this.cam.aspect < 1; if (cc.kind === 'boot') { w.p.set(-2.95 + p * 0.3, 0.46, -0.3 - p * 0.2); w.a.set(lerp(0.32, 0.12, smooth(0.1, 0.7, p)), lerp(0.84, 0.62, smooth(0.1, 0.75, p)), lerp(-0.75, 0.05, smooth(0.1, 0.8, p))); w.vf = 38; w.hf = tall ? 46 : 42; if (tall) w.p.x -= 0.7; } else if (cc.kind === 'net') { w.p.set(clamp(B.x * 0.2, -1, 1), 1.3, 17); w.a.set(clamp(B.x, -3.4, 3.4) * 0.45, clamp(B.y, 0.4, 2.1) * 0.35 + 0.65, 9.5); w.vf = 36; w.hf = tall ? 44 : 56; } else { w.p.set(cc.sx * 6.6, 1.5, 7.1); const hx = this.g[0]; w.a.set(lerp(hx, clamp(B.x, -5, 5), 0.4), 0.95, 10.4); w.vf = 34; w.hf = tall ? 34 : 44; } this.place(dt, 7); return true;
  }
  // ---- one picture
  draw(dt, alpha) {
    const g = this.game; this.t += dt; LIVE.time.value = this.t; const re = this.mode === 'replay' && this.replayStep(dt); if (!re) {
      this.mix(g.pose[0][0], g.pose[0][1], alpha, this.k); this.mix(g.pose[1][0], g.pose[1][1], alpha, this.g); this.ball.position.copy(g.b0).lerp(g.ball.p, alpha); this.ball.quaternion.copy(g.q0).slerp(g.ball.q, alpha); this.st.net.sync(g.net.p, g.net.awake > 0);
      const m = this.mode, w = this.shot(m === 'replay' ? 'shoot' : m, { kx: this.k[0], kz: this.k[2], gx: this.g[0], gz: this.g[2] }); if (m === 'shoot' && g.phase !== 'ready') { const s = smooth(0.1, 1.2, g.contact !== null ? 9 : g.clock); w.p.x -= s * (this.cam.aspect > 1 ? 1.15 : 2.3); w.p.y += s * 0.35; } // step aside so the taker never hides the goal
      if (m === 'shoot' && g.contact !== null) { const s = smooth(0, 0.6, g.clock - g.contact); w.a.x += clamp(this.ball.position.x, -5, 5) * 0.16 * s; w.p.z += s * 0.7; } if (m === 'keep' && g.contact !== null) w.a.x += clamp(this.ball.position.x, -4, 4) * 0.1; this.place(dt, m === 'menu' ? 9 : 4);
    }
    const B = this.ball.position, T0 = this.taker[g.side], K = this.keeper[1 - g.side]; T0.pose(this.k, this.map); K.pose(this.g, this.map); for (const [f, who, holds] of [[T0, g.kicker, false], [K, g.keeper, g.ball.held]]) !re && who.act?.type === 'cheer' && who.act.t > 0.25 ? f.fist() : f.grip(holds && !re);
    const F = LIVE.feet.value, ix = this.ix ||= ['ball_l', 'ball_r'].map(n => g.kicker.names.indexOf(n) * 7), J = this.k, G = this.g; ix.forEach((i, s) => { F[s].set(J[i], J[i + 1], J[i + 2] - 0.02, 0); F[s + 2].set(G[i], G[i + 1], G[i + 2], 0); }); LIVE.ballS.value.set(B.x, B.y, B.z, 0); const down = G[1] < 0.55; LIVE.bodyS.value.set(G[0], down ? G[1] : 9, G[2], 0);
    const near = this.cam.position.z > 13; this.crowd.end.visible = !(near && this.mode !== 'shoot'); this.st.boards.end.visible = this.cam.position.z < 17.4; this.st.net.fade.value = near ? 0.26 : 1; LIVE.focus.value.set(this.mode === 'keep' ? 0 : clamp(this.aim.x * 0.3, -1, 1), this.cam.position.z > 5 ? (re ? 9.8 : 9.4) : -0.6); 
    const goalEnd = this.mode === 'keep' || (re && this.re.i > 0), cx = goalEnd ? 0 : 0.6, cz = goalEnd ? 9.6 : this.mode === 'shoot' ? 3.6 : -0.8; this.st.frame(cx, cz, this.mode === 'shoot' && !re ? 9 : goalEnd ? 5.6 : 4.6); this.r.render(this.S, this.cam);
  }
}
