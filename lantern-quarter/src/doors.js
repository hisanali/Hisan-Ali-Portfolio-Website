import * as THREE from '../vendor/three.module.js';
import { Kit, CLEAN } from './geo.js';
import { FRONT, fromShop, indoors, SILL, toShop } from './layout.js';
// The working doors of the shops one can walk into. Each is a leaf on a real hinge with a sprung lever, moved by the hand that
// holds it; it slows for its own weight, never moves into anybody, and lets itself shut once everyone is clear.

const V = THREE.Vector3, Q = THREE.Quaternion, BRASS = 0xb08a48, WIDE = 1.62, HOLD = 0.98, PULL = 0.86, PIVOT = -FRONT + 0.03;
const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp, ease = t => t * t * (3 - 2 * t), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/** How one stands to work a door, in the shop's frame. Every leaf hangs on the left as seen from the street and opens inwards, so
 *  the lever comes to the right hand from both sides: pushed on the way in, pulled on the way out. */
/** Somebody on the floor above has nothing to do with the street door under them. */
const high = (d, y, up = 2.6) => y !== undefined && (y - (d.s.y || 0) > up || !!d.s.home && y - d.s.y < (up > 3 ? 0.3 : -0.9)); // nor somebody on the stairs below
const PITCH = { post: 1, lamps: 0.72 }, BELLS = new Set(['post', 'bakery', 'physic', 'tea', 'candles', 'curio', 'maps', 'books', 'seed', 'stamps', 'quilts', 'umbrellas', 'clocks']);
const stance = s => ({ hinge: -1, out: [s.door + 0.56, 0.30, 0.0], in: [s.door + 1.16, -0.86, -0.12], face: [0.0, 0.10], through: s.door + 0.61, bell: BELLS.has(s.id), pitch: PITCH[s.key] ?? 0.76 + ((s.key.charCodeAt(1) * 3 + s.key.length) % 7) * 0.05 });

/** A door meant to keep people out: planks, straps and studs, and a hatch to be looked at through. */
function planked(box, w, h, t, P, shut) {
  const I = 0x2c2c2d, n = 6, b = w / n, y0 = 1.54, y1 = 1.70, xa = b * 2, xb = b * 4, tone = [0, 0x050302, -0x030201, 0x030201, -0x050302, 0x020100];
  for (let i = 0; i < n; i++) { const x = i * b + (i ? 0.0015 : 0), e = b - (i && i < n - 1 ? 0.003 : 0.0015), cut = !shut && (i === 2 || i === 3), c = P + tone[i], g = { o: 3 + CLEAN[(i * 4 + 1) % 9] }; if (cut) { box('wood', x, 0, -t / 2, e, y0, t * 0.62, c, g); box('wood', x, y1, -t / 2, e, h - y1, t * 0.62, c, g); } else box('wood', x, 0, -t / 2, e, h, t * 0.62, c, g);
    if (i) for (const [a, d] of i === 3 ? [[0, y0], [y1, h - y1]] : [[0, h]]) box('plain', x - 0.006, a, -t / 2 + 0.0008, 0.012, d, t * 0.62 - 0.0016, 0x0b0908); } // the tongue in each joint: no light through it
  for (const [y, d] of [[0.16, 0.17], [0.98, 0.17], [1.86, 0.17]]) box('wood', 0.03, y, t * 0.12, w - 0.06, d, t * 0.38, P - 0x030201, { swap: true, o: 3 + CLEAN[Math.round(y * 5) % 9] }); // the ledges, on the street side, under the straps
  for (const y of [0.245, 1.945]) { box('metal', 0, y - 0.03, t / 2, w * 0.86, 0.06, 0.006, I); box('metal', 0, y - 0.03, -t / 2 - 0.006, w * 0.6, 0.06, 0.006, I); for (let i = 0; i < 6; i++) box('metal', b * (i + 0.5) * 0.86 - 0.009, y - 0.009, t / 2 + 0.006, 0.018, 0.018, 0.006, 0x3a3937); }
  for (let i = 0; i < n; i++) for (const y of [1.02, 1.11]) box('metal', b * (i + 0.5) - 0.007, y - 0.007, t / 2, 0.014, 0.014, 0.004, 0x3a3937);
  if (!shut) { // the hatch: an iron slide in two runners behind a hole cut through the middle planks
  for (const y of [y0 - 0.028, y1 + 0.010]) box('metal', b * 0.4, y, -t / 2 - 0.010, xb - b * 0.4 + 0.02, 0.018, 0.010, I);
  for (const [x, y, a, d] of [[xa - 0.028, y0 - 0.028, xb - xa + 0.056, 0.028], [xa - 0.028, y1, xb - xa + 0.056, 0.028], [xa - 0.028, y0, 0.028, y1 - y0], [xb, y0, 0.028, y1 - y0]]) box('metal', x, y, t * 0.12, a, d, 0.008, I); // a plate round the hole
  } box('metal', w - 0.10, 0.86, t / 2, 0.07, 0.25, 0.006, I); box('metal', w - 0.10, 0.86, -t / 2 - 0.006, 0.07, 0.25, 0.006, I);
}
/** The iron slide of the hatch, on its own runners: `open` 0 to 1 draws it towards the hinges; `knob` is where a finger and thumb take it. */
function slide(leaf, city, w, t, n) { const b = w / 6, y0 = 1.54, y1 = 1.70, xa = b * 2, xb = b * 4, k = new Kit(), g = new THREE.Group(), I = 0x2c2c2d, box = (x, y, z, a, h, d, c) => k.box('metal', n > 0 ? x : -x - a, y, z, a, h, d, c, { fine: 0.1, o: 0.3 }); k.tag = 0;
  box(xa - 0.012, y0 - 0.0085, -t / 2 - 0.0045, xb - xa + 0.024, y1 - y0 + 0.017, 0.004, 0x232324); k.push(n * (xb - 0.045), (y0 + y1) / 2, -t / 2 - 0.0045); k.box('metal', -0.005, -0.005, -0.012, 0.010, 0.010, 0.012, I); k.box('metal', -0.011, -0.011, -0.022, 0.022, 0.022, 0.010, 0x4a4846); k.pop(); k.build(g, city.mats); leaf.add(g);
  return { g, k: 0, knob: new V(n * (xb - 0.045), (y0 + y1) / 2, -t / 2 - 0.017), set(u) { this.k = u; g.position.x = -n * u * b * 1.55; } }; }
/** A house door: two panels below, two above, and what hangs on it: on the street a number, a knocker and a slot for letters, upstairs a card with a name. */
function panelled(box, K, n, w, h, t, P, kind) {
  const st = 0.115, z0 = -t / 2, c = w / 2, X = x => n > 0 ? x : -x, q = (w - st * 2 - 0.09) / 2, B = BRASS; box('wood', 0, 0, z0, st, h, t, P); box('wood', w - st, 0, z0, st, h, t, P); for (const [y, b] of [[0, 0.20], [0.86, 0.15], [h - 0.12, 0.12]]) box('wood', st, y, z0, w - st * 2, b, t, P, { swap: true }); for (const [y, b] of [[0.20, 0.66], [1.01, h - 1.13]]) { box('wood', c - 0.045, y, z0, 0.09, b, t, P); for (const x of [st, c + 0.045]) { box('wood', x, y, -0.011, q, b, 0.022, P); for (const z of [0.011, -0.019]) box('wood', x + 0.045, y + 0.045, z, q - 0.09, b - 0.09, 0.008, P); } }
  for (const z of [t / 2, -t / 2 - 0.006]) box('metal', w - 0.09, 0.86, z, 0.05, 0.25, 0.006, B); const f = t / 2;
  if (kind === 'street') { box('metal', st * 0.6, 0.03, f, w - st * 1.2, 0.13, 0.006, 0x8a6a34); box('metal', c - 0.13, 0.905, f, 0.26, 0.066, 0.005, B); box('metal', c - 0.10, 0.920, f + 0.005, 0.20, 0.036, 0.004, 0x8a6a34); K.push(X(c), 1.60, f, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.030, 0], [0.027, 0.007], [0.012, 0.014], [0.011, 0.024], [0.001, 0.026]], 16, B); K.pop(); const R = []; for (let i = 0; i <= 20; i++) { const a = i * Math.PI / 10; R.push([X(c) + Math.sin(a) * 0.046, 1.555 + Math.cos(a) * 0.050, f + 0.018]); } K.tube('metal', R, 0.0065, 8, B); K.tube('metal', [[X(c) - 0.014, 1.792, f + 0.004], [X(c) + 0.004, 1.772, f + 0.004], [X(c) + 0.016, 1.796, f + 0.004], [X(c) + 0.004, 1.820, f + 0.004], [X(c) - 0.014, 1.800, f + 0.004]].map(p => p), 0.0055, 7, B); K.tube('metal', [[X(c) + 0.016, 1.796, f + 0.004], [X(c) + 0.013, 1.765, f + 0.004], [X(c) - 0.002, 1.740, f + 0.004]], 0.0055, 7, B); }
  else { box('plain', c - 0.055, 1.50, f, 0.11, 0.070, 0.0025, 0xd8ccae); for (const e of [-0.047, 0.047]) { K.push(X(c + e), 1.535, f + 0.0025, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.0035, 0], [0.001, 0.002]], 8, B); K.pop(); } for (const [y, a] of [[1.540, 0.062], [1.522, 0.040]]) box('plain', c - a / 2, y, f + 0.0025, a, 0.006, 0.0004, 0x2a221a); }
}
function hang(scene, room, city) {
  const s = room.walk, how = stance(s), g = new THREE.Group(), leaf = new THREE.Group(), n = -how.hinge, w = s.dw - 0.012, h = 2.2 - SILL - 0.012, t = 0.05, K = new Kit(), P = room.paint, W = room.trim; K.tag = 0;
  g.applyMatrix4(room.frame); leaf.position.set(how.hinge < 0 ? s.door + 0.006 : s.door + s.dw - 0.006, SILL + 0.006, PIVOT); g.add(leaf); scene.add(g);
  { const k = new Kit(), z = PIVOT + t / 2 + 0.004; k.tag = 0; for (const x of [s.door, s.door + s.dw - 0.028]) k.box('wood', x, SILL, z, 0.028, 2.2 - SILL, 0.022, W); k.box('wood', s.door, 2.2 - 0.034, z, s.dw, 0.034, 0.022, W, { swap: true }); k.build(g, city.mats); } // the bead the leaf shuts against
  // the leaf, laid out from the hinge edge; z 0 is the pin, the street side is +z
  const box = (m, x, y, z, a, b, d, c, o) => K.box(m, n > 0 ? x : -x - a, y, z, a, b, d, c, m === 'metal' ? { fine: 0.1, o: 0.3, ...o } : { clean: true, o: 3.105, ...o }), st = 0.115, z0 = -t / 2;
  if (room.opaque) panelled(box, K, n, w, h, t, P, room.tall); else if (room.solid) planked(box, w, h, t, P, room.plain); else {
  box('wood', 0, 0, z0, st, h, t, P); box('wood', w - st, 0, z0, st, h, t, P); for (const [y, b] of [[0, 0.2], [0.83, 0.12], [1.62, 0.045], [h - 0.12, 0.12]]) box('wood', st, y, z0, w - st * 2, b, t, P, { swap: true });
  box('wood', st, 0.2, -0.012, w - st * 2, 0.63, 0.024, P); for (const z of [0.012, -0.022]) box('wood', st + 0.06, 0.27, z, w - st * 2 - 0.12, 0.49, 0.01, P); // raised panel
  for (const z of [t / 2, -t / 2 - 0.006]) { box('metal', st * 0.6, 0.03, z, w - st * 1.2, 0.13, 0.006, 0x8a6a34); box('metal', w - 0.09, 0.86, z, 0.05, 0.25, 0.006, BRASS); } // kick plate and lock plate
  }
  for (const y of [0.24, 1.86]) K.cyl('metal', 0, y, 0, 0.011, 0.1, 8, 0x8a7444);
  K.build(leaf, city.mats); const hatch = room.solid && !room.plain ? slide(leaf, city, w, t, n) : null;
  // glass: the same as the window beside it, so it mirrors the same street
  if (!room.solid && !room.opaque) {
  const pane = new Kit(); pane.tag = 0; const x0 = n > 0 ? st : -w + st, gw = w - st * 2; for (const [y, b] of [[0.95, 0.67], [1.665, h - 0.12 - 1.665]]) pane.quad('plain', [x0, y, 0], [x0 + gw, y, 0], [x0 + gw, y + b, 0], [x0, y + b, 0], [0, 0, gw, b]);
  { const b = [...pane.b.values()][0], e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); e.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); e.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); e.setIndex(b.i);
    const at = new V(s.door, 1.5, 0.2).applyMatrix4(room.frame); let m = null, d = 1e9; for (const p of city.panes) { const k = p.p.pos.distanceTo(at); if (k < d) { d = k; m = p.m; } } const M = new THREE.Mesh(e, m.material); M.name = 'pane'; M.renderOrder = 3; leaf.add(M); room.doorPane = M; }
  }
  // lever on both faces of one spindle, and the bolt it draws
  const spin = new THREE.Group(), lx = w - 0.065, ly = 1.0; spin.position.set(n * lx, ly, 0); leaf.add(spin); const L = new Kit(); L.tag = 0;
  for (const z of [1, -1]) { const f = z * 0.088; L.tube('metal', [[0, 0, z * t / 2], [0, 0, z * 0.07], [-n * 0.008, 0, f], [-n * 0.03, 0.002, f]], 0.0085, 8, BRASS); L.tube('metal', [[-n * 0.02, 0.001, f], [-n * 0.07, 0.004, f], [-n * 0.115, 0, f], [-n * 0.128, -0.008, f]], 0.0095, 8, BRASS); }
  L.build(spin, city.mats); const B = new Kit(); B.tag = 0; B.box('metal', 0, 0, -0.008, 0.03, 0.022, 0.016, BRASS); const bolt = new THREE.Group(); bolt.position.set(n > 0 ? w - 0.016 : -w - 0.014, ly - 0.05, 0); B.build(bolt, city.mats); leaf.add(bolt);
  let bell = null; if (how.bell) { const k = new Kit(), arm = new THREE.Group(); k.tag = 0; bell = new THREE.Group(); arm.position.set(s.door + s.dw * 0.72, 2.44, -FRONT - 0.03); k.tube('metal', [[0, 0.06, 0], [0, 0.07, -0.06], [0, 0.05, -0.12], [0, 0.0, -0.14]], 0.004, 5, 0x6a5228); k.build(arm, city.mats); const b = new Kit(); b.tag = 0; b.lathe('metal', 0, -0.085, 0, [[0.040, 0], [0.036, 0.012], [0.027, 0.03], [0.023, 0.05], [0.014, 0.066], [0.002, 0.072]], 16, 0xc09a50); b.cyl('metal', 0, -0.098, 0, 0.008, 0.03, 8, 0x4a3a20); bell.position.set(0, 0, -0.14); b.build(bell, city.mats); arm.add(bell); g.add(arm); }
  g.traverse(m => { if (m.isMesh && m.name !== 'pane') { m.castShadow = true; m.receiveShadow = true; } });
  return { hatch, s, how, room, g, leaf, spin, bolt, bell, n, w, lx, ly, hx: leaf.position.x, a: 0, v: 0, lever: 0, held: false, state: 'shut', clear: 0, tick: 0, ba: 0, bv: 0, stuck: 0 };
}

export class Doors {
  constructor(scene, city, sound) { this.list = [...city.shops.list.filter(r => r.walk), city.bank.loft, city.bank.far.room, city.down.gate, ...city.shops.hall ?? []].map(r => hang(scene, r, city)); this.sound = sound; this.job = null; this.k = 0; this.shop = null; this.open = 0; this.squeeze = 0; this.show = 0; this.pass = 0; this.hand = { k: 0, at: new V(), dir: new V(0, 0, 1), lean: 0, twist: 0, nod: 0 }; }
  reset() { this.job = null; this.show = this.pass = 0; this.hand.k = this.hand.lean = this.hand.twist = this.hand.nod = 0; this.k = 0; this.shop = null; this.squeeze = 0; for (const d of this.list) { d.a = d.v = d.lever = d.clear = d.ba = d.bv = 0; d.held = false; d.state = 'shut'; this.pose(d); } }
  yaw(d, dx, dz) { const a = fromShop(d.s, 0, 0), b = fromShop(d.s, dx, dz); return Math.atan2(b[0] - a[0], b[1] - a[1]); }
  /** Distance from a point in the shop's frame to the leaf at angle `a`, and the nearest point on it. */
  gap(d, x, z, a) { const cx = d.n * Math.cos(a), cz = -Math.sin(a), px = x - d.hx, pz = z - PIVOT, t = clamp(px * cx + pz * cz, 0, d.w); this.nx = px - cx * t; this.nz = pz - cz * t; return Math.hypot(this.nx, this.nz); }
  /** Keep a body out of the leaf. */
  push(p, r) { for (const d of this.list) { if (high(d, p.y)) continue; const [x, z] = toShop(d.s, p.x, p.z); if (Math.abs(x - d.hx) > 1.6 || Math.abs(z - PIVOT) > 1.6) continue; const R = r + 0.025, g = this.gap(d, x, z, d.a); if (g >= R || g < 1e-5) continue; const k = (R - g) / g, q = fromShop(d.s, x + this.nx * k, z + this.nz * k); p.x = q[0]; p.z = q[1]; } }
  /** The leaf also stops the camera. */
  cast(ox, oy, oz, dx, dz, max, pad) {
    for (const d of this.list) { if (high(d, oy, 3.6)) continue; const [x, z] = toShop(d.s, ox, oz), [ex, ez] = toShop(d.s, ox + dx, oz + dz); if (Math.abs(x - d.hx) > 5 || Math.abs(z - PIVOT) > 5) continue; const ux = ex - x, uz = ez - z, cx = d.n * Math.cos(d.a), cz = -Math.sin(d.a), D = ux * cz - uz * cx; if (Math.abs(D) < 1e-6) continue; const px = d.hx - x, pz = PIVOT - z, t = (px * cz - pz * cx) / D, s = (px * uz - pz * ux) / D, slack = pad / Math.max(0.25, Math.abs(D) / (Math.hypot(ux, uz) || 1)); if (t > 0 && t - slack < max && s > -0.08 && s < d.w + 0.08) max = Math.max(0.05, t - slack); } return max;
  }
  /** What E does here, if a door is to hand. */
  near(p, yaw) {
    if (this.job) return null; let best = 1e9; for (const d of this.list) { if (d.a > 0.45 && d.state !== 'closing' || high(d, p.y)) continue; const [x, z] = toShop(d.s, p.x, p.z), mid = d.s.door + d.s.dw / 2, out = z > PIVOT; if (Math.abs(x - mid) > (out ? 0.95 : 1.15) || (out ? z > 1.25 : z < -1.75)) continue;
      const to = this.yaw(d, mid - x, PIVOT - z), far = Math.hypot(x - mid, z - PIVOT); if (far >= best || Math.cos(yaw - to) < -0.2) continue; best = far; this.act ??= { verb: 'Open', text: () => `${this.act.out ? 'Go into' : 'Leave'} ${this.act.d.s.short}`, use: () => this.use(this.act.d, this.act.out) }; this.act.d = d; this.act.out = out; this.act.dist = far; }
    return best < 1e9 ? this.act : null;
  }
  /** How close somebody is to going through a doorway: the camera draws in before it has to. */
  brink(p, deep = 0.2, up = 2.6) { let k = 0; for (const d of this.list) { if (high(d, p.y, up)) continue; const [x, z] = toShop(d.s, p.x, p.z); if (z > PIVOT - deep) k = Math.max(k, Math.min(1, d.a / 0.5) * clamp(1.6 - Math.hypot(x - d.s.door - d.s.dw / 2, z) , 0, 1)); } return k; }
  /** Walking at an open doorway a little off centre carries one through it instead of into the jamb. */
  funnel(p, v) { if (this.job) return; for (const d of this.list) { if (d.a < 0.6 || high(d, p.y)) continue; const [x, z] = toShop(d.s, p.x, p.z), o = fromShop(d.s, 0, 0), t = toShop(d.s, o[0] + v.x, o[1] + v.z), off = d.how.through - x, to = (PIVOT + 0.15 - z) > 0 ? 1 : -1; if (Math.abs(off) > 0.95 || Math.abs(z - PIVOT) > 1.2 || t[1] * to < 0.3 || Math.abs(t[0]) > Math.abs(t[1]) * 1.3) continue;
    const s = clamp(off * 5, -1.5, 1.5) * Math.min(1, Math.abs(t[1]) / 1.5), a = fromShop(d.s, s, 0); v.x += a[0] - o[0]; v.z += a[1] - o[1]; } }
  /** The heading square through an open doorway, for a body walking through it. */
  line(m) { const p = m.pos; for (const d of this.list) { if (d.a < 0.6 || high(d, p.y)) continue; const [x, z] = toShop(d.s, p.x, p.z); if (Math.abs(x - d.how.through) > 0.5 || Math.abs(z - PIVOT) > 1.5) continue; const o = fromShop(d.s, 0, 0), t = toShop(d.s, o[0] + m.vel.x, o[1] + m.vel.z); if (Math.abs(t[1]) > Math.abs(t[0])) return this.yaw(d, 0, Math.sign(t[1])); } return null; }
  use(d, out) { this.job = { d, out, at: out ? d.how.out : d.how.in, phase: 'walk', t: 0, away: 0 }; }
  /** Steers the player through the few steps a door takes. Returns null when they have the reins. */
  drive(dt, pl, m, yaw) {
    const j = this.job; if (!j) return null; const { d, out } = j, [x, z] = toShop(d.s, pl.pos.x, pl.pos.z); j.t += dt; let tx = j.at[0], tz = j.at[1], turn = this.yaw(d, j.at[2] * 1.0, out ? -1 : 1), top = 1.5;
    if (m.mag > 0.4) { const to = this.yaw(d, d.s.door + d.s.dw / 2 - x, (out ? -0.6 : 0.6) - z), go = Math.atan2(-m.y * Math.sin(yaw) - m.x * Math.cos(yaw), -m.y * Math.cos(yaw) + m.x * Math.sin(yaw)); j.away = Math.cos(go - to) < -0.3 ? j.away + dt : 0; } else j.away = 0;
    if (j.away > 0.12) { this.let(j); return null; } // walking off lets go
    if (j.phase === 'walk') { const e = Math.hypot(tx - x, tz - z), w = Math.abs(wrap(turn - pl.yaw)); j.arm = e < 0.6 && w < 0.8; // the hand goes out over the last step
      if (e < 0.09 && w < 0.35 && this.hand.k > 0.55) { j.phase = 'reach'; j.t = 0; } else if (j.t > 2) { if (e < 0.24) { j.phase = 'reach'; j.t = 0; } else { this.let(j); return null; } } }
    else if (j.phase === 'reach') { if (this.hand.k >= 1 && !(out && d.keeper?.() && j.t < 4)) { j.phase = 'turn'; j.t = 0; this.sound.latch(0, d.how.pitch); } }
    else if (j.phase === 'turn') { d.lever = ease(Math.min(1, j.t / 0.14)); if (j.t > 0.15) { j.phase = 'swing'; j.t = 0; d.held = true; d.state = 'opening'; d.stuck = 0; } }
    else if (j.phase === 'swing') {
      if (out) { const u = ease(clamp((d.a - 0.10) / 0.6, 0, 1)); tx += (d.how.through - tx) * u; tz -= d.lx * Math.sin(Math.min(d.a + d.v * 0.12, HOLD)) * 0.97; top = 1.6; turn = this.yaw(d, d.how.face[0] * (1 - u) + d.how.face[1] * u, -1); }
      else { const u = ease(clamp((d.a - 0.2) / 0.6, 0, 1)); tx += 0.05 * u; tz -= 0.07 * Math.sin(Math.min(1, d.a / PULL) * Math.PI); const hx = d.hx + d.n * d.lx * Math.cos(d.a), hz = PIVOT - d.lx * Math.sin(d.a); turn = this.yaw(d, j.at[2] * (1 - u) + (hx - x) * u * 0.8, 1 - u + Math.max(0.3, hz - z + 0.45) * u); } // drawn past one's side, leaning back a little
      if (d.a > (out ? HOLD : PULL)) { d.held = false; d.state = 'open'; j.phase = 'pass'; j.t = 0; } else if (d.stuck > 0.9 || j.t > 3) { this.let(j); return null; }
    }
    if (j.phase === 'pass') { // and on through, unless the player would rather steer
      const end = out ? -1.25 : 0.95; tx = d.how.through; tz = out ? end - 0.4 : z < -0.52 && Math.abs(x - tx) > 0.10 ? -0.50 : end + 0.4; top = 1.45; turn = this.yaw(d, clamp(tx - x, -0.7, 0.7), clamp(tz - z, -1, 1) || (out ? -1 : 1)); if (m.mag > 0.4 && (out ? z < -0.42 : z > -0.18) || (out ? z < end : z > end) || j.t > 2.4 || d.stuck > 0.9) { this.let(j); return null; }
    }
    const ex = tx - x, ez = tz - z, e = Math.hypot(ex, ez), v = Math.min(top, e * (j.phase === 'swing' ? 9 : 4.5)) / (e || 1), a = fromShop(d.s, 0, 0), b = fromShop(d.s, ex * v, ez * v); return { vx: b[0] - a[0], vz: b[1] - a[1], yaw: j.phase === 'walk' && e > 0.45 ? Math.atan2(b[0] - a[0], b[1] - a[1]) : turn };
  }
  /** Handles, bolts and bells are not worth drawing from across the square, nor a leaf from behind its own wall. */
  trim(d, cam) { const [x, z] = toShop(d.s, cam.x, cam.z), far = Math.hypot(x - d.hx, z), fine = far < 13; d.leaf.visible = d.room.shown ?? (d.room.inside || z > PIVOT - 0.1); if (d.room.shown !== undefined) d.g.visible = d.room.shown; d.spin.visible = d.bolt.visible = fine; if (d.bell) d.bell.parent.visible = fine && (d.room.inside || z > 0); if (d.soft !== fine) { d.soft = fine; d.leaf.traverse(m => { if (m.isMesh && m.name !== 'pane') m.castShadow = fine; }); } }
  let(j) { j.d.held = false; if (j.d.state === 'opening') j.d.state = 'open'; this.job = null; }
  update(dt, pl, crowd, cam) {
    const inside = indoors(pl.pos.x, pl.pos.z, pl.pos.y); this.shop = inside; this.k = damp(this.k, inside ? 1 : 0, 2.6, dt); this.open = 0; this.squeeze = damp(this.squeeze, 0, this.list.some(d => d.state === 'closing') ? 0.4 : 2.4, dt);
    for (const d of this.list) { const [x, z0] = toShop(d.s, pl.pos.x, pl.pos.z), z = high(d, pl.pos.y) ? 7 : z0, near = Math.abs(x - d.hx) < 9; this.trim(d, cam); if (!(near && Math.abs(z) < 12) && d.state === 'shut') continue; this.move(d, dt, x, z, crowd, cam); if (inside === d.s || (Math.abs(x - d.hx) < 3 && Math.abs(z) < 3)) this.open = Math.max(this.open, Math.min(1, d.a / 1.2)); }
    this.fingers(dt, pl);
  }
  move(d, dt, x, z, crowd, cam) {
    const S = this.sound, was = d.a, bodies = [[x, z, 0.26]]; for (const p of crowd.list) { if (p.off || !p.pos || high(d, p.pos.y)) continue; const q = toShop(d.s, p.pos.x, p.pos.z); if (Math.abs(q[0] - d.hx) < 2 && q[1] > -2 && q[1] < 1) bodies.push([q[0], q[1], 0.25]); }
    if (!d.held) d.lever = damp(d.lever, d.state === 'closing' && d.a < 0.05 && d.a > 0.004 ? 0.35 : 0, 14, dt);
    if (d.state === 'opening' || d.state === 'open') { if (d.held) d.v = damp(d.v, Math.min(1.6, 0.62 + d.a * 3.2), 6, dt); else d.v = d.a < 0.5 ? damp(d.v, 0, 1.2, dt) : Math.min(damp(d.v, 0, 0.35, dt), (WIDE - d.a) * 2.8); } // slow to start: it is an oak door
    else if (d.state === 'closing') d.v = damp(d.v, -clamp(0.10 + d.a * 0.62, 0.12, 0.8), 2.4, dt); else d.v = 0;
    let a = clamp(d.a + d.v * dt, 0, WIDE); d.stuck = Math.max(0, d.stuck - dt * 0.5); for (const [bx, bz, r] of bodies) { const g = this.gap(d, bx, bz, a); if (g < r + 0.035 && g < this.gap(d, bx, bz, d.a) - 1e-6) { a = d.a; d.v = 0; d.stuck += dt * 1.5; if (d.state === 'closing') { d.state = 'open'; d.clear = 0; } } } d.a = a;
    // shut itself once nobody is in the doorway or the sweep of the leaf, and the camera has come through too
    if (d.state === 'open') { const lo = Math.min(d.hx, d.hx + d.n * d.w), busy = (px, pz, r, far = 0.15, room = 0.12) => (px > lo - r && px < lo + d.w + r && pz > -FRONT - 0.1 && pz < far + r) || (Math.hypot(px - d.hx, pz - PIVOT) < d.w + r + room && pz < Math.min(0.1, far + r) && (px - d.hx) * d.n > -0.25 - r), c = toShop(d.s, cam.x, cam.z), split = (c[1] > PIVOT) !== (z > PIVOT) && Math.abs(c[0] - d.hx) < 4 && Math.abs(c[1]) < 4;
      if (bodies.some(b => busy(...b))) d.clear = 0; else if (split || busy(c[0], c[1], 0.08, PIVOT, 0.02)) { d.wait = (d.wait || 0) + dt; if (d.wait > 0.5) this.squeeze = Math.min(1, this.squeeze + dt * 5); } else { d.clear += dt; d.wait = 0; } if (d.clear > 1.1 && !(this.job && this.job.d === d)) { d.state = 'closing'; d.v = 0; } }
    if (d.state === 'closing' && d.a <= 0.0015) { d.a = 0; d.v = 0; d.state = 'shut'; d.lever = 0; S.thud(d.how.pitch); }
    const da = Math.abs(d.a - was); d.tick += da; if (d.tick > 0.045 / d.how.pitch) { d.tick = 0; S.creak(d.how.pitch, Math.min(1, da / Math.max(dt, 1e-3) / 1.1)); }
    if (d.bell) { const hit = q => (was < q && d.a >= q) || (was > q && d.a <= q); if (hit(0.16)) { d.bv += d.a > was ? 7 : -4; S.shopBell(d.a > was ? 1 : 0.5); } d.bv += (-d.ba * 90 - d.bv * 1.5) * dt; d.ba = clamp(d.ba + d.bv * dt, -0.7, 0.7); }
    this.pose(d);
  }
  pose(d) { d.room.a = d.a; d.leaf.rotation.y = d.n * d.a; d.spin.rotation.z = d.n * d.lever * 0.62; d.bolt.position.x = (d.n > 0 ? d.w - 0.016 : -d.w - 0.014) - d.n * 0.012 * d.lever; if (d.bell) d.bell.rotation.x = d.ba; }
  /** Where the working hand should be: over the lever, wherever the door has got to. */
  fingers(dt, pl) {
    const h = this.hand, j = this.job, on = j && (j.phase === 'walk' ? j.arm : j.phase === 'swing' ? j.out || j.d.a < 0.62 : j.phase !== 'pass'); h.k = on ? Math.min(1, h.k + dt / 0.32) : Math.max(0, h.k - dt / 0.42);
    { const sw = j && j.phase === 'swing' ? 1 : 0, o = !j || j.out ? 1 : -1; h.lean = damp(h.lean, on ? (o > 0 ? 0.075 + 0.05 * sw : 0.05 - 0.09 * sw) : 0, 7, dt); h.twist = damp(h.twist, on ? (o > 0 ? 0.16 + 0.14 * sw : 0.20 - 0.34 * sw) : 0, 6, dt); h.nod = damp(h.nod, j && (j.phase === 'walk' || j.phase === 'reach' || j.phase === 'turn') ? 0.26 : 0, 5, dt); }
    this.show = damp(this.show, j && j.phase !== 'pass' && !(j.phase === 'swing' && j.d.a > 0.12) ? 1 : 0, 4, dt); this.pass = damp(this.pass, j && (j.phase === 'pass' || (j.phase === 'swing' && j.d.a > 0.3)) ? 1 : 0, 4, dt); if (on) h.j = j; if (h.k <= 0 || !h.j) return; const { d, out } = h.j, side = out ? 1 : -1; d.g.updateMatrixWorld();
    h.at.set(-d.n * 0.068, 0.004, side * 0.088).applyMatrix4(d.spin.matrixWorld); h.dir.set(0, 0, -side).transformDirection(d.leaf.matrixWorld); }
}

const a = new V(), b = new V(), c = new V(), F = new V(), L = new V(), U = new V(), T = new V(), E = new V(), pole = new V(), q = new Q(), q2 = new Q(), inv = new Q(), M = new THREE.Matrix4(), N = new THREE.Matrix4(), UP = new V(0, 1, 0);
/** Two-bone reach of the right arm onto a handle, hand laid over it palm down and the fingers closed round it. Works on `p.W` after the feet. */
export function holdHandle(p, h) {
  const W = p.W, A = p.rig.at, bn = p.bones, par = p.rig.par; brace(p, h); const k = ease(clamp(h.k, 0, 1)); if (k <= 0) return; const iU = A.RUpperArm, iF = A.RForearm, iH = A.RHand, S = W[iU].p, m = p.mesh; m.updateMatrixWorld(); inv.copy(m.quaternion).invert();
  F.copy(h.dir).applyQuaternion(inv).normalize(); T.copy(h.at).sub(m.position).applyQuaternion(inv).divide(m.scale);
  const lift = Math.sin(Math.PI * Math.min(1, h.k)) * 0.05; T.addScaledVector(F, -0.088 - lift).addScaledVector(UP, 0.030 + lift * 0.5); a.copy(W[iH].p); T.lerpVectors(a, T, k); // wrist, coming in from above and behind the lever
  { const iC = A.RClavicle, C = W[iC].p; a.subVectors(T, S).normalize(); const up = clamp(Math.acos(clamp(-a.y, -1, 1)) - 1.0, 0, 1.6) * 0.34 * k; if (up > 1e-3) { q.setFromAxisAngle(c.set(0, 0, 1), -up); bn[iC].quaternion.copy(inv.copy(W[par[iC]].q).invert()).multiply(q.multiply(W[iC].q)); p.fk(); } } // a lifted arm takes the shoulder up with it
  { const iC = A.RClavicle, C = W[iC].p, l = S.distanceTo(W[iF].p) + W[iF].p.distanceTo(W[iH].p), far = clamp(T.distanceTo(S) - l * 0.93, 0, 0.07) * k; if (far > 1e-4) { a.subVectors(S, C).normalize(); b.subVectors(T, S).setLength(far).add(S).sub(C).normalize(); q.setFromUnitVectors(a, b); bn[iC].quaternion.copy(inv.copy(W[par[iC]].q).invert()).multiply(q.multiply(W[iC].q)); p.fk(); } } // the shoulder goes forward for the last few centimetres
  const l1 = S.distanceTo(W[iF].p), l2 = W[iF].p.distanceTo(W[iH].p); c.subVectors(T, S); let D = c.length(); h.short = Math.max(0, D - (l1 + l2) * 0.995); D = Math.min(D, (l1 + l2) * 0.995); c.normalize(); T.copy(S).addScaledVector(c, D);
  const u = (l1 * l1 - l2 * l2 + D * D) / (2 * D), r = Math.sqrt(Math.max(0, l1 * l1 - u * u)); pole.set(-0.55, -1, h.brim ? 0.55 : -0.35).normalize(); b.subVectors(W[iF].p, S).normalize(); pole.lerp(b, 1 - k); pole.addScaledVector(c, -pole.dot(c)).normalize(); E.copy(S).addScaledVector(c, u).addScaledVector(pole, r);
  q.setFromUnitVectors(a.subVectors(W[iF].p, S).normalize(), b.subVectors(E, S).normalize()); a.subVectors(W[iH].p, W[iF].p).normalize(); W[iU].q.premultiply(q); q2.setFromUnitVectors(a.applyQuaternion(q), b.subVectors(T, E).normalize()); W[iF].q.premultiply(q).premultiply(q2);
  // the hand: fingers over the bar, index towards the player's left
  { const cur = basis(M, a.subVectors(W[A.RFinger2].p, W[iH].p), b.subVectors(W[A.RFinger1].p, W[A.RFinger4].p)); q.setFromRotationMatrix(cur).invert(); F.addScaledVector(UP, -0.35).addScaledVector(b.subVectors(T, E).normalize(), 0.75).normalize(); L.crossVectors(UP, F); q2.setFromRotationMatrix(basis(N, F, L)).multiply(q); q2.multiply(W[iH].q); a.subVectors(T, E).normalize(); q.copy(q2).multiply(inv.copy(W[iH].q).invert()); let tw = 2 * Math.atan2(q.x * a.x + q.y * a.y + q.z * a.z, q.w); tw = Math.atan2(Math.sin(tw), Math.cos(tw)); W[iH].q.slerp(q2, k); W[iF].q.premultiply(q.setFromAxisAngle(a, clamp(tw, -1.6, 1.6) * 0.55 * k)); /* palm down comes from the forearm, not from wringing the wrist */ }
  const set = (i, w) => { bn[i].quaternion.copy(inv.copy(W[par[i]].q).invert()).multiply(w); }; set(iU, W[iU].q); set(iF, W[iF].q); set(iH, W[iH].q);
  const grip = ease(clamp((h.k - 0.45) / 0.55, 0, 1)), amt = h.brim ? [0.42, 0.50, 0.30] : [0.55, 0.95, 0.6]; p.fk(); a.subVectors(W[A.RFinger2].p, W[iH].p).normalize(); b.subVectors(W[A.RFinger1].p, W[A.RFinger4].p); b.addScaledVector(a, -b.dot(a)).normalize(); U.crossVectors(b, a); c.crossVectors(a, U).normalize();
  for (let jn = 0; jn < 3; jn++) { q2.setFromAxisAngle(c, amt[jn] * grip); for (const f of [1, 2, 3, 4]) { const i = A['RFinger' + f + ['', '1', '2'][jn]]; if (i === undefined) continue; q.copy(W[i].q).premultiply(q2); set(i, q); } p.fk(); }
}
const LEG = [0, 1].map(() => ({ p: new V(), q: new Q() }));
/** The back and shoulders go with the arm: into a push, away from a pull, eyes down to the lever. */
export function brace(p, h) {
  if (Math.abs(h.lean) + Math.abs(h.twist) + Math.abs(h.nod) < 2e-3) return; const W = p.W, A = p.rig.at, par = p.rig.par, bn = p.bones, turn = (i, x, y) => { q.setFromAxisAngle(X, x); q2.setFromAxisAngle(UP, y).multiply(q).multiply(W[i].q); bn[i].quaternion.copy(inv.copy(W[par[i]].q).invert()).multiply(q2); p.fk(); };
  // a deeper bend is made at the hips, about the line through both joints, so belt and skirt go down together; the legs stay just as they stood
  const hip = Math.sign(h.lean) * Math.max(0, Math.abs(h.lean) - 0.12), back = h.lean - hip, low = Math.max(0, 1 - Math.abs(hip) / 0.12) / 3 /* the belt sits on the lowest joint */, P = A.Pelvis; for (const [o, i] of [[LEG[0], A.LThigh], [LEG[1], A.RThigh]]) { o.p.copy(W[i].p); o.q.copy(W[i].q); }
  if (Math.abs(hip) > 1e-4 && par[P] < 0) { a.addVectors(LEG[0].p, LEG[1].p).multiplyScalar(0.5); q.setFromAxisAngle(X, hip); bn[P].quaternion.copy(W[P].q).premultiply(q); bn[P].position.copy(W[P].p).sub(a).applyQuaternion(q).add(a); p.fk(); }
  for (const n of ['Spine', 'Spine1', 'Spine2']) if (A[n] !== undefined) turn(A[n], back * (n === 'Spine' ? low : (1 - low) / 2), h.twist / 3);
  for (const [o, i] of [[LEG[0], A.LThigh], [LEG[1], A.RThigh]]) { const u = W[par[i]]; inv.copy(u.q).invert(); bn[i].position.copy(o.p).sub(u.p).applyQuaternion(inv); bn[i].quaternion.copy(inv).multiply(o.q); } p.fk();
  turn(A.Head, h.nod - h.lean * 0.6, -h.twist * 0.8 - h.nod * 0.5);
}
const X = new V(1, 0, 0);
export function basis(M, f, l) { f.normalize(); l.addScaledVector(f, -l.dot(f)).normalize(); return M.makeBasis(f, l, U.crossVectors(f, l)); }
