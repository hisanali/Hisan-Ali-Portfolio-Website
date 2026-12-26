// Who is about in the Drowned Quarter after dark, and what they have to do there: a lamplighter on a round, a candle seller, two at cards, an eel fisher,
// and somebody at a window. And the few things that happen when nobody seems to be doing them.
import { Letter } from './letter.js';
import { Dread } from './dread.js';
import * as THREE from '../vendor/three.module.js';
import { patch, WATER_Y, waveAt } from './gfx.js';
import { hand, tool, ease } from './hands.js';
import { basis } from './doors.js';
import { mesh, rod, lathe, join } from './wares.js';
import { Twine } from './mend.js';
import { rng, onBoards } from './layout.js';
import { ROUND, SELLER, FISHER } from './drowned.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, UP = new V(0, 1, 0), M = new THREE.Matrix4(), a = new V(), b = new V(), c = new V(), q = new Q(), q2 = new Q(), made = {}, once = (k, f) => made[k] ??= f(), wait = (d, o = {}) => ({ d, ...o }), mix = (x, y, t) => x + (y - x) * t, clamp = THREE.MathUtils.clamp;
const mount = (A, k, obj, h, at, r = new Q()) => { const H = q.setFromRotationMatrix(basis(M, a.set(...h.f), b.set(...h.s))).clone().invert(); A[k].held = { obj, q: H.clone().multiply(r), p: new V(at[0] - h.at[0], at[1] - h.at[1], at[2] - h.at[2]).applyQuaternion(H) }; };

// ---------------------------------------------------------------- cards
const CW = 0.060, CH = 0.092, FACES = 10;
/** Ten faces and a back on one sheet; an old pack, gone soft and yellow. */
function pack() {
  const S = 128, H = 196, cv = document.createElement('canvas'); cv.width = S * 6; cv.height = H * 2; const x = cv.getContext('2d'), r = rng(515);
  const pip = (k, X, Y, s) => { x.save(); x.translate(X, Y); x.scale(s, s); x.fillStyle = k < 2 ? '#8e2a20' : '#23201e'; x.beginPath(); if (k === 0) { x.moveTo(0, 9); x.bezierCurveTo(-14, -2, -9, -12, 0, -5); x.bezierCurveTo(9, -12, 14, -2, 0, 9); } else if (k === 1) { x.moveTo(0, -11); x.lineTo(8, 0); x.lineTo(0, 11); x.lineTo(-8, 0); } else if (k === 2) { x.moveTo(0, -11); x.bezierCurveTo(14, 1, 7, 9, 1.5, 4); x.lineTo(4, 11); x.lineTo(-4, 11); x.lineTo(-1.5, 4); x.bezierCurveTo(-7, 9, -14, 1, 0, -11); } else { for (const [u, v] of [[0, -6], [-5.5, 2], [5.5, 2]]) { x.moveTo(u + 5, v); x.arc(u, v, 5, 0, 7); } x.moveTo(0, 0); x.lineTo(4, 11); x.lineTo(-4, 11); } x.fill(); x.restore(); };
  const LAY = { 1: [[0, 0]], 2: [[0, -1], [0, 1]], 3: [[0, -1], [0, 0], [0, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]], 7: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [0, -0.5]], 8: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [0, -0.5], [0, 0.5]] }, CARD = [[1, 2], [7, 0], [8, 3], [5, 1], [3, 2], [6, 0], [4, 3], [2, 1], [7, 2], [6, 1]];
  for (let i = 0; i < 12; i++) { const X = i % 6 * S, Y = (i / 6 | 0) * H; x.save(); x.beginPath(); x.rect(X, Y, S, H); x.clip(); x.fillStyle = i < FACES ? '#d6c9a4' : '#4a2a26'; x.fillRect(X, Y, S, H); if (i < FACES) { const [n, k] = CARD[i]; for (const [u, v] of LAY[n]) pip(k, X + S / 2 + u * 28, Y + H / 2 + v * 58, n === 1 ? 2.8 : 1.45); x.fillStyle = k < 2 ? '#8e2a20' : '#23201e'; x.font = 'bold 24px Georgia, serif'; x.textAlign = 'center'; for (const f of [0, 1]) { x.save(); x.translate(X + S / 2, Y + H / 2); if (f) x.rotate(PI); x.fillText(n === 1 ? 'A' : String(n), -S / 2 + 15, -H / 2 + 28); pip(k, -S / 2 + 15, -H / 2 + 42, 0.7); x.restore(); } } else { x.strokeStyle = '#b09a70'; x.lineWidth = 3; x.strokeRect(X + 9, Y + 9, S - 18, H - 18); x.lineWidth = 1.6; x.beginPath(); for (let d = -H; d < S + H; d += 13) { x.moveTo(X + d, Y + 9); x.lineTo(X + d + H, Y + H - 9); x.moveTo(X + d + H, Y + 9); x.lineTo(X + d, Y + H - 9); } x.save(); x.beginPath(); x.rect(X + 10, Y + 10, S - 20, H - 20); x.clip(); x.beginPath(); for (let d = -H; d < S + H; d += 13) { x.moveTo(X + d, Y); x.lineTo(X + d + H, Y + H); x.moveTo(X + d + H, Y); x.lineTo(X + d, Y + H); } x.stroke(); x.restore(); }
    for (let j = 0; j < 26; j++) { const g = r.range(6, 26), u = X + r() * S, v = Y + r() * H, G = x.createRadialGradient(u, v, 0, u, v, g); G.addColorStop(0, `rgba(80,56,24,${r.range(0.03, 0.11)})`); G.addColorStop(1, 'rgba(80,56,24,0)'); x.fillStyle = G; x.fillRect(X, Y, S, H); } x.strokeStyle = 'rgba(60,40,20,.45)'; x.lineWidth = 3; x.strokeRect(X + 1, Y + 1, S - 2, H - 2); x.restore(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** A card: upright in its own frame, its face to +z. */
const card = i => { const f = 4, g = (cell, s) => { const o = new THREE.PlaneGeometry(CW, CH, f, f), p = o.attributes.position, uv = o.attributes.uv, U = cell % 6, W = cell / 6 | 0; for (let j = 0; j < uv.count; j++) uv.setXY(j, (U + uv.getX(j)) / 6, 1 - (W + 1 - uv.getY(j)) / 2); for (let j = 0; j < p.count; j++) p.setZ(j, 0.00022 - 0.0016 * (p.getX(j) / (CW / 2)) ** 2 * s); if (s < 0) o.rotateY(PI); o.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); o.computeVertexNormals(); return o; }; return mesh(join([g(i, 1), g(10, -1)]), once('cards', () => patch(new THREE.MeshStandardMaterial({ map: pack(), vertexColors: true, roughness: 0.62 }), { key: 'ware', wrap: '0.3' })), true); };

/** The game: whose turn it is, and where every card is. Every card is always on its way to a place, or at it; a place may be a moving hand. */
class Game {
  constructor(table) { this.C = table.C; this.cards = Array.from({ length: 10 }, (_, i) => ({ o: card(i), i, t: 1, d: 1, p0: new V(), q0: new Q(), goal: null, up: 0 })); this.hand = [[], []]; this.pile = [[], []]; this.mid = []; this.lead = 0; this.turn = 0; this.phase = 'play'; this.dealer = 1; this.r = rng(77); this.gp = new V(); this.gq = new Q(); this.trick = 0; }
  /** A place on the table: x across (to the left of player 0), z towards player 1, h up; turned y; face up or down. */
  spot(x, z, h, y, up) { const p = new V(this.C.x + x, this.C.y + 0.0012 + h, this.C.z + z), r = new Q().setFromAxisAngle(UP, y).multiply(new Q().setFromAxisAngle(a.set(1, 0, 0), up ? -PI / 2 : PI / 2)); return (P, R) => { P.copy(p); R.copy(r); }; }
  send(k, goal, d = 0.35, hop = 0) { k.p0.copy(k.o.position); k.q0.copy(k.o.quaternion); k.goal = goal; k.t = 0; k.d = d; k.hop = hop; }
  put(k, goal) { k.goal = goal; k.t = k.d = 1; }
  update(dt) { for (const k of this.cards) { if (!k.goal) continue; k.goal(this.gp, this.gq); if (k.t < k.d) { k.t += dt; const u = ease(k.t / k.d); k.o.position.lerpVectors(k.p0, this.gp, u); k.o.position.y += Math.sin(PI * u) * (k.hop || 0); k.o.quaternion.slerpQuaternions(k.q0, this.gq, u); } else { k.o.position.copy(this.gp); k.o.quaternion.copy(this.gq); } } }
}

// ---------------------------------------------------------------- an eel
class Eel {
  constructor() { this.n = 26; this.m = 9; const N = (this.n + 1) * (this.m + 1), I = [], g = new THREE.BufferGeometry(), C = new Float32Array(N * 3), k = new THREE.Color(); for (let i = 0; i <= this.n; i++) for (let j = 0; j <= this.m; j++) { const v = i * (this.m + 1) + j, w = Math.sin(j / this.m * PI * 2); k.set(0x23261a).lerp(b2.set(0x6e6a4c), clamp(-w * 1.6 - 0.4, 0, 1)); C.set([k.r, k.g, k.b], v * 3); if (i < this.n && j < this.m) I.push(v, v + 1, v + this.m + 1, v + 1, v + this.m + 2, v + this.m + 1); } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(I); this.mesh = mesh(g, 'wet', true); this.mesh.frustumCulled = false; this.P = Array.from({ length: this.n + 1 }, () => new V()); this.t = 0; this.L = 0.52; this.wild = 1; }
  /** Hung by the lip from `at`; what is below `rest` lies in a heap there. */
  fit(dt, at, rest = -99) {
    this.t += dt; at = this.at ??= new V(); at.copy(arguments[1]); const P = this.P, s = this.L / this.n, t = this.t; P[0].copy(at); for (let i = 1; i <= this.n; i++) { const u = i / this.n, w = this.wild * (0.25 + u); a.set(Math.sin(t * 7.3 - u * 6.5) * 0.85 * w, -1, Math.cos(t * 5.1 - u * 5) * 0.55 * w); a.x += this.wild * 0.9 * Math.sin(t * 1.7) * u * u; a.normalize(); P[i].copy(P[i - 1]).addScaledVector(a, s); if (P[i].y < rest) { const k = i * 0.75 + t * 0.4; P[i].set(at.x + Math.cos(k) * 0.075, rest + 0.012 * Math.sin(i), at.z + Math.sin(k) * 0.075); } }
    const g = this.mesh.geometry, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i <= this.n; i++) { const u = i / this.n; a.subVectors(P[Math.min(this.n, i + 1)], P[Math.max(0, i - 1)]).normalize(); b.set(1, 0.05, 0.1).addScaledVector(a, -a.x).normalize(); c.crossVectors(a, b); const R = 0.0165 * Math.min(1, 0.30 + u * 9) * Math.pow(Math.max(0, 1 - Math.pow(u, 3.2)), 0.6) + 0.0004, flat = u > 0.55 ? 1 - (u - 0.55) * 1.3 : 1; for (let j = 0; j <= this.m; j++) { const h = j / this.m * PI * 2, x = Math.cos(h) * flat, y = Math.sin(h), v = i * (this.m + 1) + j; n.setXYZ(v, b.x * x + c.x * y, b.y * x + c.y * y, b.z * x + c.z * y); p.setXYZ(v, P[i].x + (b.x * x + c.x * y) * R, P[i].y + (b.y * x + c.y * y) * R, P[i].z + (b.z * x + c.z * y) * R); } } p.needsUpdate = n.needsUpdate = true;
  }
}
const b2 = new THREE.Color();

// ---------------------------------------------------------------- things
const ROD = { up: 2.35, back: 0.34 }, fishrod = () => mesh(once('fishrod', () => join([rod([[0, -ROD.back, 0], [0, 0.3, 0], [0, 1.2, 0.012], [0, ROD.up, 0.055]], u => 0.0135 - 0.0112 * u, (u) => (u * 11) % 1 < 0.05 ? 0x4a3416 : [0x9a7a44, 0x7a5a2c, 0.5 + 0.5 * Math.sin(u * 60)], 8, 40), rod([[0, -0.13, 0], [0, 0.13, 0]], 0.0165, 0x3a2a1c, 10, 6), ...[0.75, 1.35, 1.9, ROD.up - 0.004].map(y => rod(Array.from({ length: 9 }, (_, i) => { const t = i / 8 * PI * 2; return [Math.sin(t) * 0.006, y, 0.012 + (y / ROD.up) ** 2 * 0.055 - 0.018 + Math.cos(t) * 0.006]; }), 0.0011, 0x6a6a66, 4, 10))])), 'glaze', true);
const cork = () => mesh(once('cork', () => join([lathe([[0.001, -0.024], [0.008, -0.018], [0.0135, 0], [0.008, 0.018], [0.001, 0.024]], 12, (u) => u > 0.5 ? 0x9a3a26 : 0xc8b48a), rod([[0, 0.02, 0], [0, 0.055, 0]], 0.0018, 0xc8b48a, 5, 2)])), 'matte');
const hook = () => mesh(once('hook', () => join([rod([[0, 0, 0], [0, -0.022, 0], [0.004, -0.030, 0], [0.011, -0.030, 0], [0.013, -0.020, 0]], 0.0010, 0x8a8c8e, 5, 16), rod([[0.013, -0.016, 0], [0.008, -0.031, 0.002], [0.0, -0.028, -0.002], [-0.006, -0.040, 0.004], [0.004, -0.050, 0]], 0.0032, 0x8a4a3a, 7, 18)])), 'wet');
/** The lamplighter's pole: an iron crook, and a wick in a slotted cap that burns the length of the round. The grip is at the origin. */
const POLE = { up: 1.28, down: 1.02 }, pole = () => mesh(once('pole', () => join([rod([[0, -POLE.down, 0], [0, 0, 0], [0, POLE.up - 0.10, 0]], u => 0.0145 - 0.0025 * u, (u) => [0x2c2a27, 0x1e1c1a, 0.5 + 0.5 * Math.sin(u * 47) * Math.sin(u * 13)], 12, 60), rod([[0, -POLE.down - 0.006, 0], [0, -POLE.down + 0.05, 0]], 0.0165, 0x3a3834, 10, 2), lathe([[0.001, POLE.up - 0.14], [0.0165, POLE.up - 0.14], [0.0165, POLE.up - 0.05], [0.0125, POLE.up - 0.045], [0.0125, POLE.up - 0.008], [0.0095, POLE.up - 0.004], [0.001, POLE.up - 0.006]], 12, 0x7a6638), rod([[0, POLE.up - 0.10, -0.012], [0, POLE.up - 0.05, -0.032], [0, POLE.up + 0.005, -0.045], [0, POLE.up + 0.035, -0.030], [0, POLE.up + 0.030, -0.012]], 0.0036, 0x3a3834, 6, 16)])), 'matte', true);
const CANDLE = 0.20, candle = () => { const g = new THREE.Group(), s = mesh(once('candle', () => lathe([[0.001, 0], [0.0128, 0], [0.0132, 0.10], [0.0132, 0.90], [0.0126, 0.975], [0.0090, 0.985], [0.0035, 0.975], [0.001, 0.975]], 14, (u) => [0xdccfa6, 0xc6b684, 0.25 + 0.25 * Math.sin(u * 9)])), 'glaze', true), w = mesh(once('candlewick', () => rod([[0, -0.006, 0], [0.0006, 0.004, 0], [0.002, 0.010, 0]], 0.0010, 0x2a2018, 5, 4)), 'matte'), d = mesh(once('drip', () => join([[0.4, 0.62], [2.1, 0.80], [3.6, 0.5], [5.0, 0.7]].map(([t, L]) => rod([[Math.cos(t) * 0.0112, 0.0, Math.sin(t) * 0.0112], [Math.cos(t) * 0.0136, -0.010, Math.sin(t) * 0.0136], [Math.cos(t) * 0.0138, -0.030 * L, Math.sin(t) * 0.0138], [Math.cos(t) * 0.0132, -0.036 * L, Math.sin(t) * 0.0132]], u => 0.0016 + 0.0012 * u, 0xd8caa0, 5, 8)))), 'glaze'); g.add(s, w, d); g.len = CANDLE; g.burnt = 0; g.fit = () => { s.scale.y = g.len; w.position.y = d.position.y = g.len - 0.003; d.visible = g.burnt > 0.01; const k = Math.min(1, g.burnt / 0.05); d.scale.set(1, Math.min(k, g.len / 0.045), 1); }; g.fit(); return g; };

// ---------------------------------------------------------------- the people
const LOOK = {
  lighter: { who: 'otto', coat: 0x33363c, tint: 0xb8b0a8, height: 1.02, girth: 0.99, pace: 0.95, hat: 'felt', hatColor: 0x24211f }, seller: { who: 'vera', coat: 0, apron: 0x6a5a48, tint: 0xa89c94, height: 0.97, girth: 1.03, pace: 0.9 },
  cardA: { who: 'hugo', coat: 0, tint: 0xa8988a, height: 1.0, girth: 1.04, pace: 1 }, cardB: { who: 'emil', coat: 0x4a3c30, tint: 0xb0a8a0, height: 0.98, girth: 1.0, pace: 1, hat: 'cap', hatColor: 0x3a3630 },
  fisher: { who: 'bram', coat: 0x3c4238, tint: 0xa89c90, height: 1.0, girth: 1.03, pace: 1, hat: 'cap', hatColor: 0x2c2a28 }, watcher: { who: 'iris', coat: 0x5a5c60, tint: 0x9aa0a8, height: 0.99, girth: 0.96, pace: 1 },
};

export class Night {
  constructor(scene, city, crowd, sound, hero) {
    this.scene = scene; this.crowd = crowd; this.H = crowd.habits; this.sound = sound; this.D = city.drowned; this.F = this.D.flames; this.r = rng(4417); this.t = 0; this.cam = new V(); this.fr = new THREE.Frustum(); this.sph = new THREE.Sphere(new V(), 0.5);
    const add = (o, x, z, yaw, y) => { const p = crowd.add({ act: 'listen', ...o }, x, z, yaw); p.fixed = true; p.solid = true; if (y !== undefined) { p.pos.y = y; p.mesh.position.y = y; } return p; };
    const T = this.D.table; this.game = new Game(T); this.a = add({ ...LOOK.cardA, act: 'sit' }, T.a.x, T.a.z, 0, T.a.y); this.b = add({ ...LOOK.cardB, act: 'sit' }, T.b.x, T.b.z, PI, T.b.y); for (const k of this.game.cards) { scene.add(k.o); k.o.visible = false; }
    // a third hand, dealt to the empty chair and never picked up
    this.third = Array.from({ length: 5 }, (_, i) => { const o = card(i); this.game.spot(-0.18 - 0.004 * i, 0.012 * (i - 2), 0.0009 * i, PI / 2 + 0.13 * (i - 2), false)(o.position, o.quaternion); scene.add(o); return o; });
    this.H.give(this.a, S => this.cards(S, 0)); this.H.give(this.b, S => this.cards(S, 1)); this.start();
    this.seller = add(LOOK.seller, SELLER.x, SELLER.z, SELLER.yaw); this.H.give(this.seller, S => this.candles(S));
    this.fisher = add({ ...LOOK.fisher, act: 'sit' }, FISHER.x, FISHER.z, FISHER.yaw); this.H.give(this.fisher, S => this.eels(S));
    this.lighter = add(LOOK.lighter, -67.5, -108.2, PI); this.H.give(this.lighter, S => this.lamps(S));
    { const s = this.D.seat; this.ghost = add(LOOK.watcher, s.x, s.z, PI / 2, s.y); this.ghost.solid = false; this.gone = 0; this.seen = 0; }
    this.leaf = city.statics.filter(m => m.userData.tag === 'drleaf'); this.door = { k: 0, want: 0, t: 20 }; this.swing(0); this.stray = { t: 0, out: false }; this.steps = { t: 25, n: 0, d: 0, last: new V() }; this.you = new V();
    this.letter = new Letter(city, sound, hero, crowd); this.dread = new Dread(scene, crowd, sound, hero, (p, r) => this.shown(p, r));
  }
  /** Is it in the picture? */
  shown(p, r = 0.6) { this.sph.center.copy(p); this.sph.radius = r; return this.fr.intersectsSphere(this.sph); }

  // ---- cards
  start() { const G = this.game; for (let i = 0; i < 10; i++) { const k = G.cards[i], s = i % 2; G.hand[s].push(k); } }
  *cards(S, me) {
    const A = S.A, H = this.H, G = this.game, r = S.r, p = S.p, you = 1 - me, T = G.C.y - p.pos.y, sg = me ? -1 : 1, fan = H.thing(S, new THREE.Group()), him = [0, 1.18, 1.38], empty = [me ? 0.72 : -0.72, 1.0, 0.72], N = new V(0, 0.42, -0.91).normalize(), tip = new V();
    const FAN = [0.055, 1.00, 0.335], fq = new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V(-1, 0, 0), new V(0, 0.91, 0.42).normalize(), N)), HOLD = hand([FAN[0] + 0.052, FAN[1] - 0.012, FAN[2] + 0.022], [-0.90, 0.34, 0.26], [0.32, 0.86, 0.39], 0.34, 0), REST = hand([-0.20, T + 0.022, 0.36], [0.45, -0.06, 0.89], [0.89, 0.04, -0.45], 0.22, 0); mount(A, 'L', fan, HOLD, FAN, fq);
    // where the thumb and the first finger meet
    const pinch = o => { const W = p.W, i = p.rig.at; o.copy(W[i.RFinger12].p).add(W[i.RFinger02].p).multiplyScalar(0.5); a.copy(W[i.RFinger12].p).sub(W[i.RFinger11].p).normalize(); o.addScaledVector(a, 0.016); return o.multiply(p.mesh.scale).applyQuaternion(p.mesh.quaternion).add(p.mesh.position); };
    const infan = k => (P, R) => { const h = G.hand[me], n = h.length, i = h.indexOf(k), t = (i - (n - 1) / 2) * 0.21; q.setFromAxisAngle(a.set(0, 0, 1), -t); P.set(0, 0.095, 0).applyQuaternion(q); P.y -= 0.050; P.z += 0.0011 * i - 0.002; P.applyQuaternion(fan.quaternion).add(fan.position); R.copy(fan.quaternion).multiply(q); };
    const held = (k, turn) => (P, R) => { R.copy(p.mesh.quaternion).multiply(turn); pinch(tip); P.set(0, CH / 2 - 0.010, 0).applyQuaternion(R).negate().add(tip); };
    const flat = new Q().setFromAxisAngle(new V(1, 0, 0), -PI / 2 + 0.22), flatDown = new Q().setFromAxisAngle(new V(0, 1, 0), PI).multiply(new Q().setFromAxisAngle(new V(1, 0, 0), PI / 2 - 0.22)), over = (x, z, h = 0.03) => hand([x - 0.02, T + h + 0.055, z - 0.085], [0.12, -0.52, 0.84], [0.95, 0.25, 0.10], 0.52, 0), palm = (x, z, h = 0.012) => hand([x, T + h + 0.012, z - 0.02], [0.16, -0.10, 0.98], [0.98, 0.05, -0.16], 0.12, 0);
    const own = (x, z) => [sg * x, sg * (z - 0.70)], pile = me ? G.pile[1] : G.pile[0]; S.G = G; for (const k of G.hand[me]) G.put(k, infan(k)); A.after = () => { fan.updateMatrixWorld(); }; yield { d: 0.8, L: HOLD, R: REST, lean: 0.10, look: FAN };
    const lay = function* () { const h = G.hand[me], i = r.int(0, h.length - 1), k = h[i], t = (i - (h.length - 1) / 2) * 0.21, top = [FAN[0] - Math.sin(t) * 0.11, FAN[1] + 0.085, FAN[2] + 0.03], M0 = [r.range(-0.03, 0.03) + (me ? 0.035 : -0.035), 0.70 - 0.035]; yield { d: r.range(0.5, 1.6), look: FAN, nod: 0.04 }; yield { d: 0.6, R: hand([top[0] - 0.045, top[1] + 0.052, top[2] - 0.075], [0.42, -0.52, 0.74], [0.86, 0.44, -0.18], 0.55, 0), look: FAN };
      h.splice(i, 1); G.send(k, held(k, flat), 0.42); for (const o of h) G.send(o, infan(o), 0.45); const [cx, cz] = own(M0[0], M0[1]); yield { d: 0.75, R: over(M0[0], M0[1] - 0.045, 0.02), look: [M0[0], T, M0[1]], lean: 0.17, arc: 0.16 }; G.mid.push(k); G.send(k, G.spot(cx, cz, 0.0011 * G.mid.length, (me ? PI : 0) + PI + r.range(-0.3, 0.3), true), 0.10); H.noise(S, 'page', 0.16, 1.7); yield { d: 0.18, arc: 0 }; yield { d: 0.6, R: REST, lean: 0.09, nod: 0, look: him }; };
    let low = false; const LREST = hand([0.205, T + 0.022, 0.37], [-0.45, -0.06, 0.89], [-0.89, 0.04, -0.45], 0.22, 0);
    for (;;) {
      if (!G.hand[me].length && !low && G.phase !== 'gather') { low = true; A.drop('L'); yield { d: 0.7, L: LREST }; }
      if (G.phase === 'play' && G.turn === me) {
        yield* lay(); if (G.mid.length === 2) { G.phase = 'look'; } else G.turn = you;
      } else if (G.phase === 'look' && G.turn === me) { // both cards are down: whose is it?
        yield wait(0.7, { look: [0, T, 0.70] }); if (G.trick % 4 === 2) { yield wait(1.6, { look: empty, lean: 0.06 }); G.nod = true; yield wait(0.9); G.nod = false; } G.win = r.int(0, 1); G.phase = 'take';
      } else if (G.phase === 'take' && G.win === me) {
        yield { d: 0.6, R: palm(0, 0.70, 0.012), lean: 0.20, look: [0, T, 0.70] }; const two = G.mid.splice(0); two.forEach((k, i) => { const n = pile.length; pile.push(k); const [x, z] = own(-0.20, 0.50); G.send(k, G.spot(x, z, 0.0011 * n, r.range(-0.08, 0.08), false), 0.62, 0.012 + 0.02 * i); }); H.noise(S, 'page', 0.20, 1.3); yield { d: 0.62, R: palm(-0.20, 0.51, 0.02), arc: 0, lean: 0.10 }; yield { d: 0.5, R: REST, look: him }; G.trick++; if (!G.hand[0].length) { G.phase = 'push'; G.dealer = 1 - G.dealer; } else { G.lead = me; G.phase = 'play'; G.turn = me; }
      } else if (G.phase === 'push' && G.dealer !== me) { // his cards go back to the middle
        if (pile.length) { yield { d: 0.6, R: palm(-0.20, 0.51, 0.02), look: [-0.2, T, 0.5] }; pile.splice(0).forEach(k => { const [x, z] = own(0, 0.72), n = G.mid.length; G.mid.push(k); G.send(k, G.spot(x, z, 0.0011 * n, r.range(-0.1, 0.1), false), 0.6); }); H.noise(S, 'page', 0.2, 1.2); yield { d: 0.6, R: palm(0, 0.68, 0.02), arc: 0, lean: 0.18 }; yield { d: 0.6, R: REST, lean: 0.08, look: him }; } G.phase = 'gather';
      } else if (G.phase === 'gather' && G.dealer === me) {
        if (pile.length) { yield { d: 0.6, R: palm(-0.20, 0.51, 0.02), look: [-0.2, T, 0.5] }; pile.splice(0).forEach(k => { const [x, z] = own(0, 0.72), n = G.mid.length; G.mid.push(k); G.send(k, G.spot(x, z, 0.0011 * n, r.range(-0.1, 0.1), false), 0.6); }); yield { d: 0.6, R: palm(0, 0.68, 0.02), arc: 0, lean: 0.18 }; } else yield { d: 0.6, R: palm(0, 0.68, 0.02), lean: 0.18 };
        { const D = [0.03, 0.44]; G.mid.forEach((k, i) => { const [x, z] = own(D[0], D[1]); G.send(k, G.spot(x, z, 0.0011 * i, 0.06, false), 0.55); }); yield { d: 0.55, R: palm(D[0] - 0.01, D[1] - 0.02, 0.02), arc: 0, lean: 0.10, look: [D[0], T, D[1]] };
          // squared up, lifted, and shuffled over from hand to hand
          const deck = () => G.mid, DK = [0.075, T + 0.125, 0.33], dq = new Q().setFromEuler(new THREE.Euler(PI / 2 + 0.25, 0, 0.25, 'YXZ')), LD = hand([DK[0] + 0.012, DK[1] - 0.020, DK[2] - 0.018], [-0.42, 0.10, 0.90], [-0.88, 0.16, -0.43].map(v => -v), 0.62, 0.006); const pack = H.thing(S, new THREE.Group()), ind = k => (P, R) => { const i = G.mid.indexOf(k); P.set(0, 0, -0.0009 * i).applyQuaternion(pack.quaternion).add(pack.position); R.copy(pack.quaternion); };
          yield { d: 0.5, L: hand([D[0] + 0.075, T + 0.030, D[1] - 0.02], [-0.55, -0.20, 0.80], [0.80, 0.25, 0.55], 0.45, 0) }; A.drop('L'); mount(A, 'L', pack, LD, DK, dq); deck().forEach(k => G.send(k, ind(k), 0.5)); yield { d: 0.55, L: LD, R: hand([DK[0] - 0.075, DK[1] + 0.035, DK[2]], [0.60, -0.28, 0.74], [0.60, 0.78, -0.18], 0.55, 0), look: DK };
          for (let s = 0; s < 4; s++) { const up = hand([DK[0] - 0.080, DK[1] + 0.105, DK[2] + 0.015], [0.60, -0.28, 0.74], [0.60, 0.78, -0.18], 0.55, 0), dn = hand([DK[0] - 0.075, DK[1] + 0.035, DK[2]], [0.60, -0.28, 0.74], [0.60, 0.78, -0.18], 0.55, 0), n = r.int(3, 5), cut = G.mid.slice(0, n), off = new V(0, 0, 0); for (const k of cut) G.send(k, held(k, new Q().setFromEuler(new THREE.Euler(PI / 2 - 0.35, 0, 0, 'YXZ'))), 0.12); yield { d: 0.24, R: up, arc: 0 }; void off; G.mid.splice(0, n); G.mid.push(...cut); for (const k of G.mid) G.send(k, ind(k), 0.18); H.noise(S, 'page', 0.18, 1.9); yield { d: 0.24, R: dn, arc: 0 }; }
          for (let i = 0; i < 10; i++) { const to = i % 2 ? me : you, k = G.mid.at(-1), mine = to === me, Z = mine ? 0.40 : 0.98, X = mine ? -0.10 : 0.10; yield { d: 0.20, R: hand([DK[0] - 0.070, DK[1] + 0.040, DK[2] + 0.01], [0.60, -0.30, 0.74], [0.62, 0.76, -0.18], 0.5, 0), arc: 0, look: mine ? [X, T, Z] : [0, T, 0.8] }; G.mid.pop(); G.send(k, held(k, flatDown), 0.10); yield { d: 0.24, R: over(mine ? -0.13 : -0.02, mine ? 0.42 : 0.62, 0.035), arc: 0.04 }; const [x, z] = own(X + r.range(-0.012, 0.012), Z + r.range(-0.012, 0.012)); G.hand[to].push(k); G.send(k, G.spot(x, z, 0.0011 * (G.hand[to].length - 1), r.range(-0.2, 0.2), false), mine ? 0.14 : 0.26, 0.01); H.noise(S, 'page', 0.14, 2.1); }
          A.drop('L'); low = true; yield { d: 0.5, L: LREST, R: REST, look: [-0.1, T, 0.4] }; } G.ready = [false, false]; G.phase = 'pick';
      } else if (G.phase === 'pick' && !G.ready[me]) { // taken up, and spread
        const at = [-0.10, 0.40]; low = false; A.drop('L'); yield { d: 0.6 + me * 0.25, R: palm(at[0] + 0.005, at[1] - 0.01, 0.012), L: hand([at[0] + 0.115, T + 0.028, at[1] - 0.03], [-0.86, -0.18, 0.46], [0.42, 0.42, 0.80], 0.30, 0), look: [at[0], T, at[1]], lean: 0.12 }; mount(A, 'L', fan, HOLD, FAN, fq); G.hand[me].forEach((k, i) => G.send(k, infan(k), 0.7 + 0.04 * i, 0.02)); yield { d: 0.75, L: HOLD, R: hand([FAN[0] - 0.09, FAN[1] + 0.05, FAN[2] - 0.05], [0.60, -0.20, 0.77], [0.70, 0.60, -0.38], 0.4, 0), look: FAN, arc: 0.05 }; yield { d: 0.6, R: REST, lean: 0.09 }; G.ready[me] = true; if (G.ready[you]) { G.phase = 'play'; G.turn = 1 - G.dealer; }
      } else { const n = r(); yield wait(0.35, { look: G.nod ? empty : n < 0.5 ? FAN : n < 0.85 ? him : undefined }); }
    }
  }

  // ---- candles
  *candles(S) {
    const A = S.A, H = this.H, r = S.r, T = SELLER.T, BASE = T + 0.010, C = [], R0 = 0.0125, up = (x, y, z, e = [0.30, 0, 0.95]) => tool([x, y, z], [0, 1, 0], e, 0.30, 1.18, R0), can = i => { const t = i * 2.4 + 0.4, d = 0.012 + 0.026 * Math.sqrt(i / 6); return [SELLER.can[0] + Math.cos(t) * d, T + 0.007, SELLER.can[1] + Math.sin(t) * d]; };
    // five burning, at five heights, and six in the can
    const lit = SELLER.sticks.map((x, i) => { const g = H.thing(S, candle()); g.len = [0.115, 0.062, 0.165, 0.090, 0.140][i]; g.burnt = CANDLE - g.len; g.at = [x, BASE, SELLER.row]; H.lay(S, g, g.at); g.fire = i === 2 ? this.D.sale.flame : this.F.add({ x: 0, y: 0, z: 0, halo: 0, level: 1 }, 0.56, false); return g; }), spare = Array.from({ length: 6 }, (_, i) => { const g = H.thing(S, candle()); H.lay(S, g, can(i), q.setFromAxisAngle(a.set(Math.sin(i * 2), 0, Math.cos(i * 2)), 0.05).clone()); return g; });
    const top = (g, o) => o.set(0, g.len + 0.003, 0).applyQuaternion(g.quaternion).add(g.position); let warm = 0;
    A.after = dt => { for (const g of lit) { if (g.burning !== false && g.len > 0.034) { const d = dt * 0.00085; g.len -= d; g.burnt += d; g.fit(); } if (g.fire) top(g, g.fire.g.position); } void warm; };
    const wickAt = g => [g.at[0], BASE + g.len + 0.012, g.at[2]], S0 = { L: hand([0.075, 0.985, 0.262], [-0.70, -0.14, 0.70], [0.02, 0.98, 0.21], 0.34, 0), R: hand([-0.045, 0.975, 0.292], [0.68, -0.14, 0.72], [-0.02, 0.98, 0.21], 0.34, 0) }, LT = hand([0.24, T + 0.024, 0.365], [-0.22, -0.16, 0.96], [-0.97, 0.05, -0.21], 0.20, 0); // her hands folded in front of her
    yield { d: 0.8, ...S0, look: null, lean: 0.02 };
    for (;;) {
      const old = lit.reduce((m, g) => g.len < m.len ? g : m), next = spare.at(-1);
      if (old.len < 0.052 && next) {
        const [x, y, z] = wickAt(old), G = 0.135, jar = [next.position, 0]; void jar; const inv = A.m.clone().invert(), n = a.copy(next.position).applyMatrix4(inv).toArray(), tool0 = up(n[0], n[1] + G, n[2]);
        yield { d: 0.8, R: up(n[0], n[1] + G + 0.05, n[2] - 0.01), look: [n[0], T, n[2]], lean: 0.10, L: LT }; yield { d: 0.35, R: tool0, arc: 0 }; A.wield('R', next, 0.30, [0, -G, 0]); H.noise(S, 'knock', 0.10, 2.2); yield { d: 0.6, R: up(n[0] + 0.02, n[1] + G + 0.20, n[2] + 0.02), arc: 0 };
        // its wick to the old one's flame
        const s = x > 0.05 ? -1 : -1, dir = new V(-s * 0.62, -0.38, 0.05).normalize(), grip = t => { const w = [x + s * 0.006, y + 0.034 + t * 0.05, z]; return tool([w[0] - dir.x * (CANDLE - G), w[1] - dir.y * (CANDLE - G), w[2] - dir.z * (CANDLE - G)], dir.toArray(), [0.25, 0.35, 0.9], 0.30, 1.18, R0); };
        yield { d: 0.9, R: grip(1), look: [x, y, z], lean: 0.14 }; yield { d: 0.4, R: grip(0), arc: 0 }; yield wait(0.9); next.fire = this.F.add({ x: 0, y: 0, z: 0, halo: 0, level: 0 }, 0.56, false); next.at = old.at; next.burning = true; lit.push(next); spare.pop(); this.F.show(next.fire, 0.02); next.fire.want = 1; yield wait(0.7); const aside = up(x - 0.17, BASE + G + 0.11, z - 0.10, [0.4, 0, 0.9]); yield { d: 0.7, R: aside, arc: 0.02 };
        // the old one pinched out, drawn, and dropped with the other ends
        const over = (h, cu) => hand([x + 0.020, y + h + 0.026, z - 0.034], [-0.22, -0.72, 0.66], [-0.95, 0.05, -0.28], cu, 0.004); yield { d: 0.7, L: over(0.02, 0.45), look: [x, y, z] }; yield { d: 0.22, L: over(-0.006, 0.78), arc: 0 }; old.burning = false; const f = old.fire; f.want = 0; this.F.show(f, 0); top(old, b); for (let i = 0; i < 5; i++) { H.sp.set(r.range(-0.03, 0.03), 0.12 + i * 0.03, r.range(-0.03, 0.03)); H.puffs.add(b, H.sp, 1.8 + i * 0.2, 0.010, 0.10, 0.14); }
        yield { d: 0.35, L: over(-0.030, 0.86), arc: 0 }; A.grab('L', old); yield { d: 0.45, L: over(0.10, 0.86), arc: 0 }; const tx = SELLER.tin[0], tz = SELLER.tin[1]; yield { d: 0.75, L: hand([tx + 0.02, T + 0.175, tz - 0.05], [-0.10, -0.78, 0.62], [-0.98, 0.0, -0.18], 0.86, 0.004), look: [tx, T, tz] }; A.drop('L'); { const o = old, y1 = this.H.at.set(tx, T + 0.03, tz).applyMatrix4(A.m).y; yield { d: 0.22, run: (t, dt, u) => { o.position.y = mix(o.position.y, y1, u * u); } }; o.gone = true; o.visible = false; } H.noise(S, 'knock', 0.14, 1.9); lit.splice(lit.indexOf(old), 1); f.gone = true;
        // the new one takes its place
        const g0 = old.at; yield { d: 0.7, L: LT, R: up(g0[0], BASE + G + 0.05, g0[2], [0.35, 0, 0.94]), look: g0, lean: 0.12 }; yield { d: 0.4, R: up(g0[0], BASE + G, g0[2], [0.35, 0, 0.94]), arc: 0 }; A.drop('R'); H.lay(S, next, g0); H.noise(S, 'knock', 0.08, 1.6); yield { d: 0.35, R: up(g0[0] - 0.05, BASE + G + 0.02, g0[2] - 0.07, [0.45, 0, 0.9]), arc: 0 }; yield { d: 0.8, ...S0, lean: 0.02, look: null };
      } else {
        const k = r(); if (k < 0.40) { // it is cold, and there are flames to hand
          const w = (s, t = 0) => hand([s * 0.135, T + 0.325 + 0.012 * Math.sin(t * 1.3 + s), 0.535 + 0.010 * Math.sin(t * 1.7 + s * 2)], [s * -0.10, -0.34, 0.935], [s * -0.99, -0.02, -0.11], 0.10, 0); yield { d: 1.0, L: t => w(1, t), R: t => w(-1, t), ramp: 0.9, look: [0, T + 0.1, 0.6], lean: 0.10 }; yield { d: r.range(3, 6), look: r.pick([[0, T + 0.1, 0.6], [0.4, 1.3, 3], [-1.2, 1.3, 3]]) }; const rub = (s, t) => hand([s * 0.021, 1.03 + s * 0.030 * Math.sin(t * 9), 0.30 + s * 0.012 * Math.sin(t * 9)], [s * -0.18, 0.80, 0.57], [s * -0.05, 0.57, -0.80], 0.10, 0); yield { d: 0.6, L: t => rub(1, t), R: t => rub(-1, t), ramp: 0.55, lean: 0.03 }; yield wait(1.6); yield { d: 0.7, ...S0, look: null, lean: 0.02 };
        } else if (k < 0.65) { const s = SELLER.sticks[r.int(0, 4)], g = lit.find(o => o.at[0] === s) || lit[0], y = BASE + 0.03; yield { d: 0.8, R: hand([g.at[0] - 0.075, y + 0.05, g.at[2] - 0.075], [0.55, -0.42, 0.72], [0.72, 0.62, -0.30], 0.5, 0), L: LT, look: g.at, lean: 0.10 }; yield { d: 0.5, R: hand([g.at[0] - 0.060, y + 0.04, g.at[2] - 0.060], [0.50, -0.45, 0.74], [0.75, 0.60, -0.28], 0.55, 0), arc: 0 }; yield { d: 0.6, ...S0, lean: 0.02, look: null }; } // a drip of wax scraped from the stick
        else yield wait(r.range(2.5, 5), { look: r.pick([null, null, [2, 1.3, 3], [-2.5, 1.3, 3], [0, 1.0, 2]]), tilt: r.range(-0.03, 0.03) });
      }
      if (!spare.length && (!S.p.mesh.visible || S.p.d > 14)) for (let i = 0; i < 6; i++) { const g = H.thing(S, candle()); H.lay(S, g, can(i)); spare.push(g); }
    }
  }

  // ---- eels
  *eels(S) {
    const A = S.A, H = this.H, r = S.r, p = S.p, D = new V(0.10, 0.44, 0.89).normalize(), want = D.clone(), G = [-0.205, 0.665, 0.255], P = H.thing(S, fishrod()), K = H.thing(S, cork()), B = H.thing(S, hook()), tw = new Twine(16, 0.0011), tw2 = new Twine(9, 0.0009), eel = new Eel(); H.thing(S, tw.mesh); H.thing(S, tw2.mesh); H.thing(S, eel.mesh); eel.mesh.gone = true; for (const o of [P, K, B, tw.mesh, tw2.mesh, eel.mesh]) o.far = 34; tw.mesh.frustumCulled = tw2.mesh.frustumCulled = false; tw2.mesh.material = tw.mesh.material = once('line', () => { const m = tw.mesh.material.clone(); return m; });
    A.wield('R', P, 0.62, [0, 0, 0]); const grip = () => tool(G, D.toArray(), [0.22, -0.95, 0.30], 0.62, 1.12, 0.0150), LEN = { v: 2.42 }, LOW = 0.34, tip = new V(), ck = new V(), cv = new V(), hk = new V(), hv = new V(), nib = { t: 0 }; let start = true, catching = null, inhand = null, u0 = 0; const pin = new V();
    A.after = dt => {
      D.lerp(want, 1 - Math.exp(-2.6 * dt)).normalize(); tip.set(0, ROD.up, 0.055).applyQuaternion(P.quaternion).add(P.position); if (start) { start = false; ck.copy(tip); ck.y = WATER_Y; ck.x += 0.25; hk.copy(ck); hk.y -= LOW; }
      const n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n, w = WATER_Y + waveAt(ck.x, ck.z, p.t); for (let i = 0; i < n && dt > 0; i++) { cv.y -= 9.8 * h; hv.y -= 9.8 * h; if (ck.y < w + 0.01) { cv.y += (w + 0.006 - ck.y) * 260 * h; cv.multiplyScalar(Math.exp(-7 * h)); } else cv.multiplyScalar(Math.exp(-0.9 * h)); hv.multiplyScalar(Math.exp((hk.y < w ? -8 : -1.3) * h)); if (nib.t > 0) { nib.t -= h; cv.y -= 5 * Math.max(0, Math.sin(nib.t * 17)) * h * 10; }
        a.copy(ck); b.copy(hk); ck.addScaledVector(cv, h); hk.addScaledVector(hv, h); if (inhand) { hk.copy(inhand()); } for (let j = 0; j < 4; j++) { c.subVectors(hk, ck); let l = c.length() || 1e-6; if (l > LOW) { c.multiplyScalar((l - LOW) / l); if (inhand) ck.add(c); else { ck.addScaledVector(c, 0.75); hk.addScaledVector(c, -0.25); } } c.subVectors(ck, tip); l = c.length() || 1e-6; if (l > LEN.v) ck.copy(tip).addScaledVector(c, LEN.v / l); } cv.subVectors(ck, a).divideScalar(h); hv.subVectors(hk, b).divideScalar(h); if (cv.length() > 6) cv.setLength(6); if (hv.length() > 6) hv.setLength(6); }
      K.position.copy(ck); c.subVectors(ck, hk).normalize(); K.quaternion.setFromUnitVectors(UP, c.y < 0.2 ? UP : c); B.position.copy(hk); const slack = Math.max(0, LEN.v - tip.distanceTo(ck)); for (let i = 0; i < tw.n; i++) { const u = i / (tw.n - 1); tw.at[i].lerpVectors(tip, ck, u); tw.at[i].y -= Math.sin(PI * u) * Math.sqrt(slack) * 0.30; if (i === tw.n - 1) tw.at[i].y += 0.05; } tw.fit(); for (let i = 0; i < tw2.n; i++) { const u = i / (tw2.n - 1); if (inhand && u0 > 0.98) u < 0.5 ? tw2.at[i].lerpVectors(ck, pin, u * 2) : tw2.at[i].lerpVectors(pin, hk, u * 2 - 1); else tw2.at[i].lerpVectors(ck, hk, u); } tw2.fit();
      if (catching) { eel.fit(dt, a.copy(hk).setY(hk.y - 0.018), catching.rest ?? -99); }
    };
    const KNEE = hand([0.19, 0.555, 0.36], [-0.12, -0.22, 0.97], [-0.98, 0.02, -0.14], 0.26, 0), sea = [[0.2, -0.6, 3], [0.2, -0.6, 3], [-2.5, 0.8, 5], [3, 1, 6]], pail = [FISHER.pail[0], 0, FISHER.pail[1]]; yield { d: 0.7, R: grip, L: KNEE, lean: 0.14, look: sea[0] };
    for (;;) {
      want.set(0.10, 0.40, 0.90).normalize(); for (let i = r.int(3, 6); i > 0; i--) { yield wait(r.range(2.5, 5), { look: r.pick(sea), lean: r.range(0.10, 0.17) }); if (r.chance(0.3)) want.set(0.10 + r.range(-0.05, 0.05), 0.40 + r.range(-0.03, 0.05), 0.90).normalize(); if (r.chance(0.25)) p.speak = false; }
      yield wait(0.8, { look: sea[0] }); nib.t = 0.7; yield wait(1.1, { lean: 0.18 }); nib.t = 1.1; yield wait(0.9); // it dips, and dips again
      const got = r.chance(0.6); want.set(0.12, 0.86, 0.50).normalize(); if (got) { catching = {}; eel.mesh.gone = false; eel.wild = 1; } H.noise(S, 'splash', 0.35, 1.3); yield wait(0.9, { lean: 0.02, look: () => A.p && hk.clone().applyMatrix4(M.copy(A.m).invert()).toArray() }); want.set(0.17, 0.975, 0.155).normalize(); yield wait(1.5);
      // the line comes to the left hand, just above the hook
      const inv = () => M.copy(A.m).invert(), near = () => { c.copy(hk).applyMatrix4(inv()); return [clamp(c.x, -0.05, 0.45), clamp(c.y + 0.10, 0.50, 1.15), clamp(c.z, 0.20, 0.62)]; }, catchIt = at => hand([at[0] + 0.035, at[1] + 0.02, at[2] - 0.055], [-0.42, 0.10, 0.90], [-0.05, 0.98, -0.10], 0.95, 0.003); yield { d: 0.9, L: () => catchIt(near()), ramp: 0.8 }; u0 = 0; const palm = () => { pin.copy(A.L.at); return pin.clone().setY(pin.y - 0.075); }; const from = hk.clone(); inhand = () => { u0 = Math.min(1, u0 + 0.02); return from.clone().lerp(palm(), ease(u0)); };
      if (got) { yield { d: 1.0, L: catchIt([pail[0] - 0.02, 0.98, pail[2] + 0.02]), look: [pail[0], 0.6, pail[2]], twist: 0.18, lean: 0.10 }; catching.rest = p.pos.y + 0.215; yield { d: 0.8, L: catchIt([pail[0] - 0.02, 0.60, pail[2] + 0.02]), arc: 0, lean: 0.26, twist: 0.22 }; yield { d: 0.7, run: (t, dt, u) => { eel.wild = 1 - u * 0.6; } }; catching = null; eel.mesh.gone = true; H.noise(S, 'splash', 0.30, 1.6); yield { d: 0.6, L: catchIt([0.20, 0.86, 0.36]), lean: 0.12, twist: 0, look: [0.1, 0.8, 0.4] }; }
      else yield { d: 1.2, L: catchIt([0.08, 0.92, 0.36]), look: [0.05, 0.85, 0.36], lean: 0.12 };
      yield wait(1.4, { look: () => { const o = hk.clone().applyMatrix4(inv()); return o.toArray(); } }); // the bait is still on it
      want.set(0.12, 0.80, 0.58).normalize(); yield { d: 0.5, L: catchIt([0.08, 0.90, 0.48]), arc: 0 }; inhand = null; hv.set(0, 0.2, 0).add(c.set(0, 0, 1.6).applyQuaternion(A.mq)); want.set(0.10, 0.40, 0.90).normalize(); yield { d: 0.8, L: KNEE, look: sea[0], lean: 0.14 }; H.noise(S, 'drip', 0.4, 0.8);
    }
  }

  // ---- lamps
  *lamps(S) {
    const A = S.A, H = this.H, r = S.r, p = S.p, O = H.thing(S, pole()), fire = this.F.add({ x: 0, y: 0, z: 0, halo: 0, level: 1 }, 0.42, false), CARRY = tool([-0.215, 1.06 * p.h, 0.205], [0.02, 1, 0.10], [0.35, 0, 0.94], 0.32, 1.15, 0.0140); O.far = 40; A.wield('R', O, 0.32, [0, 0, 0]);
    A.after = () => { fire.g.position.set(0, POLE.up - 0.004, 0).applyQuaternion(O.quaternion).add(O.position); };
    const L = ROUND.map(l => l), AT = [{ x: L[0].x - 0.80, z: L[0].z, yaw: PI / 2 }, { x: L[1].x + 0.42, z: L[1].z + 0.74, yaw: 0 }, { x: L[2].x, z: L[2].z + 0.84, yaw: PI }]; { const s = AT[1]; s.yaw = Math.atan2(L[1].x - s.x, L[1].z - s.z); }
    const walk = function* (path, o) { for (let i = 0; i < path.length; i++) { const [x, z, yaw] = path[i], n = path[i + 1]; H.go(S, x, z, yaw ?? (n ? Math.atan2(n[0] - x, n[1] - z) : p.yaw), 1.02); yield* H.gone(S, o); } }, self = this;
    const light = function* (i) { const l = L[i], f = l.flame; if (f.want > 0.5 && p.mesh.visible) { yield wait(0.6, { look: () => [0, l.y - p.pos.y, 0.8] }); self.F.set(l, 0); H.noise(S, 'drip', 0.15, 2); } yield wait(0.9, { look: () => [0, l.y - p.pos.y, 0.8], nod: -0.06 });
      const inv = M.copy(A.m).invert(), t = new V(l.x, l.y - 0.02, l.z).applyMatrix4(inv), foot = new V(-0.05, 0, 0.30), d = new V(), hi = u => { const y = mix(1.0, t.y - POLE.up + 0.06, u), g = c.set(mix(-0.20, -0.03, u), y, mix(0.22, 0.30, u)); d.set(t.x + 0.02, t.y - 0.055, t.z - 0.03).sub(g).normalize(); if (u < 1) d.lerp(b.set(0.02, 1, 0.12), 1 - u).normalize(); return [g.toArray(), d.toArray()]; }; void foot; let u = 0;
      const Rg = () => { const [g, e] = hi(u); return tool(g, e, [0.35, 0, 0.94], 0.32, 1.15, 0.0140); }, Lg = () => { const [g, e] = hi(u), k = 0.30; return tool([g[0] + e[0] * k, g[1] + e[1] * k, g[2] + e[2] * k], e, [-0.45, 0, 0.90], 0.32, 1.15, 0.0140); };
      yield { d: 0.8, R: Rg, L: Lg, ramp: 0.7 }; yield { d: 1.3, run: (t, dt, k) => { u = ease(k); }, lean: -0.03 }; yield wait(0.9); self.F.set(l, 1); H.noise(S, 'shut', 0.10, 2.4); yield wait(1.0); yield { d: 1.1, run: (t, dt, k) => { u = 1 - ease(k); }, lean: 0, nod: 0 }; yield { d: 0.7, R: CARRY, L: null, look: null }; };
    yield { d: 0.6, R: CARRY, L: null };
    for (;;) {
      yield* walk([[AT[0].x, AT[0].z, AT[0].yaw]]); yield* light(0); yield* walk([[-67.35, -115.6], [-68.6, -117.9], [AT[1].x + 0.3, AT[1].z + 0.05], [AT[1].x, AT[1].z, AT[1].yaw]]); yield* light(1);
      yield* walk([[-70.55, -119.9], [-70.6, -129.2], [-70.45, -133.4], [AT[2].x, AT[2].z, AT[2].yaw]]); yield* light(2);
      // the way down to the slip. He holds the flame out to it, and that is as far as he goes
      yield* walk([[-69.1, -135.75, PI]], { look: [0, 1.2, 3] }); yield wait(1.2, { look: [0, 1.0, 5], lean: 0.05 }); const out = tool([-0.17, 1.12, 0.40], [0.02, 0.62, 0.78], [0.35, -0.3, 0.85], 0.32, 1.15, 0.0140); yield { d: 1.0, R: out, L: hand([0.10, 1.05, 0.33], [-0.55, 0.60, 0.58], [0.10, 0.70, -0.70], 0.4, 0), look: [0, 0.8, 6] }; yield wait(r.range(2.5, 4), { look: [0.3, 0.6, 7] }); H.noise(S, 'drip', 0.5, 0.7); yield wait(0.5, { lean: -0.05 }); yield { d: 0.8, R: CARRY, L: null, look: [0, 1.2, 4], lean: 0 };
      yield* walk([[-69.6, -133.6], [-70.6, -129.2], [-70.55, -119.9], [-68.6, -117.9], [-67.35, -115.6], [-67.35, -112.0]]); if (r.chance(0.5)) yield wait(r.range(2, 4), { look: [2.2, 1.2, 1.2] }); // a glance in at the cards
    }
  }

  // ---- what nobody is seen to do
  swing(k) { for (const m of this.leaf) { M.makeRotationY(1.25 * k); m.matrix.copy(this.D.leaf).multiply(M); m.matrixWorld.copy(m.matrix); m.matrixWorldNeedsUpdate = false; } }
  update(dt, pl, camera, moving, on, player) {
    const vis = this.a.mesh.visible && this.a.d < 26; for (const k of this.game.cards) k.o.visible = vis; for (const o of this.third) o.visible = vis; if (vis) this.game.update(dt);
    for (const S of this.H.l) if (S.p === this.seller) { /* flames only where there is something to burn */ } if (!on || !dt) return;
    this.t += dt; this.fr.setFromProjectionMatrix(M.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); this.cam.setFromMatrixPosition(camera.matrixWorld); const g = this.ghost;
    this.letter.update(dt, player, camera, (p, r) => this.shown(p, r), on); this.dread.update(dt, pl, camera, moving, on, player, !!this.letter.act || !!player?.pin);
    // the one at the window: there while she is looked at from below, and then not
    { const at = a.copy(g.pos); at.y += 1.2; const s = this.shown(at, 0.35), d = Math.hypot(pl.x - g.pos.x, pl.z - g.pos.z); if (!g.off) { if (s && d < 20) this.seen += dt; g.yaw = PI / 2 + clamp(Math.atan2(pl.x - g.pos.x, pl.z - g.pos.z) - PI / 2, -0.5, 0.5) * 0.7; g.mesh.rotation.y = g.yaw; if (!s && this.seen > 1.2) { g.off = true; g.mesh.visible = false; this.gone = 100; this.seen = 0; } } else if ((this.gone -= dt) < 0 && !s && d > 12) g.off = false; }
    // the lamp in the lane goes out once one's back is to it
    { const l = this.D.stray, s = this.stray; b.set(l.x, l.y, l.z); const v = this.shown(b, 0.4); if (!s.out) { if (pl.x < l.x - 2.6 && pl.x > l.x - 9 && pl.x > -96 && pl.z < -131 && !v) { s.out = true; s.t = 0; this.F.set(l, 0); this.sound?.play('drip', 0.3, { pos: [l.x, l.z], rate: 0.6 }); } } else if ((s.t += dt) > 45 && !v && Math.hypot(pl.x - l.x, pl.z - l.z) > 9) { s.out = false; this.F.set(l, 1); } }
    // a door that was shut
    { const D = this.door, m = this.D.leaf.elements; b.set(m[12] - 0.4, 1.1, m[14]); const v = this.shown(b, 0.9), d = Math.hypot(pl.x - b.x, pl.z - b.z); if (D.want === 0 && !v && d > 3 && d < 14 && pl.x < b.x - 1 && (D.t -= dt) < 0) { D.want = 1; this.sound?.play('creak', 1.6, { pos: [b.x, b.z], rate: 0.55 }); } else if (D.want === 1 && !v && d > 22) { D.want = 0; D.t = 20; } if (D.k !== D.want) { D.k = D.want > D.k ? Math.min(1, D.k + dt * 0.7) : 0; this.swing(ease(D.k)); } }
    // steps behind, that stop a little after one's own
    { const s = this.steps, x = pl.x - s.last.x, z = pl.z - s.last.z; if (moving > 0.6) { s.dx = x; s.dz = z; } s.last.set(pl.x, 0, pl.z); if (s.n <= 0) { if (moving > 0.6 && pl.z < -98 && (s.t -= dt) < 0) { s.n = 9 + this.r.int(0, 6); s.d = 0.3; s.still = 0; } } else { const l = Math.hypot(s.dx, s.dz) || 1; if (moving < 0.3) { s.still += dt; if (s.still > 0.62) { s.n = 0; s.t = this.r.range(28, 55); } } if ((s.d -= dt) < 0 && s.n > 0) { s.d = 0.60 + this.r() * 0.05; s.n--; if (!s.n) s.t = this.r.range(28, 55); const X = pl.x - s.dx / l * 4.6, Z = pl.z - s.dz / l * 4.6; this.sound?.take(onBoards(X, Z) ? 'floor' : 'stone', onBoards(X, Z) ? 8 : 10, 1.7, { pos: [X, Z], rate: 0.76, bus: this.sound.street, wet: 1.8 }); } } }
  }
}

