// Making an RC your own: paint, tyres, ride height, springs, and what is bolted to its roof. Fetched with the garage, or at
// the start only if a changed RC was saved. Every part is a list of plain shapes, drawn and felt from the same numbers, and
// every setting is worked out afresh from the RC as it came, so changes never pile up.
import { bare, cell, wrap } from './skin.js';
import { solidOf } from './shape.js';
const { PI, abs, cos, hypot, max, min, round, sin, sqrt } = Math, H = PI / 2;

export const TYRES = { std: { grip: 1, slide: 1, top: 1, wall: 0xffffff }, soft: { grip: 1.18, slide: 1.04, top: 0.92, wall: 0xff4a3a }, hard: { grip: 0.76, slide: 0.94, top: 1.07, wall: 0xffc81e } };
export const SPRING = { soft: 0.62, std: 1, firm: 1.7 };
const PAINT = [['Graphite', 0x646b6e], ['Red', 0xb8160f], ['Orange', 0xf0560c], ['Yellow', 0xf5b108], ['Green', 0x1f7a3d], ['Mint', 0x2fae8c], ['Blue', 0x0b3fc4], ['Sky', 0x4f9fd0], ['Violet', 0x4a2a8c], ['White', 0xf2f1ec], ['Black', 0x121316]];

// ---- roof parts. boxes are [x0, x1, y0, y1, z0, z1] on both sides, z0 = 0 running right across
const B = (...a) => [0, ...a];
const lightBar = ({ x, y, w, n, feet }) => ({ stock: false, m: 5, at: [x, y + 0.18], top: y + 0.36, boxes: [B(x - 0.15, x + 0.24, y, y + 0.36, 0, w), ...feet.map(([X, b, z]) => B(X - 0.07, X + 0.07, b, y + 0.1, z - 0.06, z + 0.06))],
  draw(b, m, { rbox, bolt }) {
    b.add(m.gloss, rbox(0.3, 0.36, 2 * w, 0.08, 5), x, y + 0.18, 0); const d = 2 * w / (n + 0.25); for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * d; b.add(m.pod, rbox(0.05, 0.25, d * 0.84, 0.03), x + 0.16, y + 0.18, z).add(m.lens, rbox(0.03, 0.29, d * 0.92, 0.01, 1), x + 0.2, y + 0.18, z); }
    for (const [X, o, z] of feet) b.pair(s => b.add(m.dark, rbox(0.12, y + 0.1 - o, 0.1, 0.03), X, (y + 0.1 + o) / 2, s * z).add(m.steel, bolt(0.035, 0.03).rotateX(s * H), X, y + 0.05, s * (z + 0.05)));
  }, flares: [[x + 0.3, y + 0.18, w * 0.4, 1.7], [x + 0.3, y + 0.18, w * 0.8, 1.7]] });
// a tray of thin rails on feet, with something strapped into it
const rack = ({ x0, x1, y, w, h = 0.28, feet, m, load }) => { const L = load(y + 0.06); return { stock: false, m, at: [(x0 + x1) / 2, y + 0.45], top: max(...L.boxes.map(b => b[4]), y + h + 0.06),
  boxes: [B(x0, x1, y - 0.06, y + 0.06, 0, w), B(x0 - 0.06, x1 + 0.06, y - 0.06, y + h + 0.06, w - 0.07, w + 0.07), B(x0 - 0.06, x0 + 0.07, y - 0.06, y + h + 0.06, 0, w), B(x1 - 0.07, x1 + 0.06, y - 0.06, y + h + 0.06, 0, w), ...feet.map(([x, b, z]) => B(x - 0.09, x + 0.09, b, y, z - 0.07, z + 0.07)), ...L.boxes],
  draw(b, m, L3, t) {
    const { rbox, rod, tube, bolt } = L3, hoop = (Y, r) => { const c = 0.22, P = [[x1, w - c], [x1, c - w], [x1 - c, -w], [x0 + c, -w], [x0, c - w], [x0, w - c], [x0 + c, w], [x1 - c, w]].map(([x, z]) => [x, Y, z]); b.add(m.black, tube(P, r, 8, 7, true, 0.12)); };
    hoop(y, 0.05); hoop(y + h, 0.055); const n = round((x1 - x0) / 0.42); for (let i = 1; i < n; i++) b.add(m.black, rod([x0 + (x1 - x0) * i / n, y, -w], [x0 + (x1 - x0) * i / n, y, w], 0.04, 8)); for (const z of [-0.5, 0.5]) b.add(m.black, rod([x0, y - 0.02, z * w], [x1, y - 0.02, z * w], 0.035, 8));
    b.pair(s => { for (const x of [x0 + 0.22, (x0 + x1) / 2, x1 - 0.22]) b.add(m.black, rod([x, y, s * w], [x, y + h, s * w], 0.04, 8)); for (const [x, o, z] of feet) b.add(m.black, rbox(0.15, y - o, 0.11, 0.03), x, (y + o) / 2, s * z).add(m.steel, bolt(0.03, 0.03).rotateX(s * H), x, y - 0.1, s * (z + 0.055)); }); for (const x of [x0, x1]) for (const z of [-0.5, 0.5]) b.add(m.black, rod([x, y, z * w], [x, y + h, z * w], 0.04, 8));
    L.draw(b, m, L3, t);
  } }; };
const strap = (b, m, { rbox }, x, y0, y1, w, k = 'strap') => { const y = y1 + 0.018; b.add(m[k], rbox(0.13, 0.036, 2 * w + 0.07, 0.012, 1), x, y, 0); b.pair(s => b.add(m[k], rbox(0.13, y1 - y0, 0.036, 0.012, 1), x, (y0 + y1) / 2, s * (w + 0.018))); b.add(m.steel, rbox(0.2, 0.05, 0.2, 0.015), x, y + 0.012, w * 0.35); };
const toolbox = y => ({ boxes: [B(-1.42, -0.14, y, y + 0.78, 0, 1.02)], draw(b, m, K) { const { rbox, rod } = K; b.add(m.tin, rbox(1.2, 0.42, 2.0, 0.05), -0.78, y + 0.21, 0).add(m.tin, rbox(1.24, 0.2, 2.04, 0.07), -0.78, y + 0.52, 0).add(m.black, rbox(1.21, 0.03, 2.01, 0.01, 1), -0.78, y + 0.42, 0); for (const z of [-0.36, 0.36]) b.add(m.steel, rod([-0.78, y + 0.6, z], [-0.78, y + 0.73, z], 0.035, 8)); b.add(m.gloss, rod([-0.78, y + 0.73, -0.42], [-0.78, y + 0.73, 0.42], 0.05, 10)); for (const z of [-0.6, 0.6]) b.add(m.steel, rbox(0.04, 0.2, 0.16, 0.015), -0.17, y + 0.44, z); strap(b, m, K, -1.12, y - 0.06, y + 0.62, 1.02); } });
const crates = y => ({ boxes: [B(-2.72, -0.72, y, y + 1.1, 0.06, 1.52)], draw(b, m, K) { const { rbox, bolt } = K; for (const s of [-1, 1]) { const z = s * 0.79; b.add(m.wood, rbox(1.86, 0.98, 1.32, 0.02, 1), -1.72, y + 0.52, z); for (const Y of [0.13, 0.38, 0.63, 0.88]) for (const q of [-1, 1]) { b.add(m.plank, rbox(2.0, 0.21, 0.05, 0.02, 1), -1.72, y + Y + 0.02, z + q * 0.685).add(m.plank, rbox(0.05, 0.21, 1.36, 0.02, 1), -1.72 + q * 0.955, y + Y + 0.02, z); } for (let i = 0; i < 5; i++) b.add(m.plank, rbox(1.98, 0.05, 0.25, 0.02, 1), -1.72, y + 1.035, z + (i - 2) * 0.275); for (const X of [-2.62, -0.82]) b.add(m.wood, rbox(0.14, 1.04, 0.02, 0.005, 1), X, y + 0.53, z + s * 0.715); for (const X of [-2.62, -0.82]) for (const Y of [0.15, 0.4, 0.65, 0.9]) b.add(m.dark, bolt(0.022, 0.015).rotateX(s * H), X, y + Y, z + s * 0.722); } strap(b, m, K, -2.2, y - 0.06, y + 1.06, 1.5); strap(b, m, K, -1.24, y - 0.06, y + 1.06, 1.5); } });
const wheel = (x, R, W) => y => ({ boxes: [0.98, 0.9, 0.78, 0.63, 0.44, 0.2].map(c => B(x - R * c, x + R * c, y, y + W, 0, R * sqrt(1 - c * c) + 0.02)), draw(b, m, K, t, g) { const { Mesh, Group } = K, s = new Group(), o = new Mesh(t.tyreGeo, t.spareMat ??= K.surface({ name: 'spare tyre', color: 0x202021, roughness: 0.88 }, { world: false, shade: '.8' })); o.castShadow = o.receiveShadow = true; s.add(o, t.rimProto.clone()); s.position.set(x, y + W / 2 - 0.02, 0); s.rotation.set(-H, 0.5, 0, 'ZYX'); t.loading.add(s); for (const z of [-1, 1]) b.add(m.strap, K.rbox(0.14, 0.03, R * 0.62, 0.01, 1), x, y + W - 0.005, z * R * 0.66); b.pair(s => b.add(m.strap, K.rbox(0.14, W + 0.03, 0.03, 0.01, 1), x, y + W / 2, s * (R * 0.98))); } });
const cases = y => ({ boxes: [B(-2.62, -0.52, y, y + 0.62, 0, 1.32), B(-2.2, -0.92, y + 0.6, y + 1.06, 0, 0.96)], draw(b, m, K) { const { rbox, rod } = K, box = (x0, x1, y0, y1, w, k) => { const x = (x0 + x1) / 2, h = y1 - y0; b.add(m[k], rbox(x1 - x0, h, 2 * w, 0.1, 5), x, (y0 + y1) / 2, 0).add(m.dark, rbox(x1 - x0 + 0.02, 0.03, 2 * w + 0.02, 0.01, 1), x, y0 + h * 0.62, 0); for (const X of [x0 + 0.1, x1 - 0.1]) for (const s of [-1, 1]) b.add(m.belly, rbox(0.23, h + 0.02, 0.23, 0.09, 5), X, (y0 + y1) / 2, s * (w - 0.1)); for (const z of [-0.5, 0.5]) b.add(m.gold, rbox(0.03, 0.13, 0.14, 0.01, 1), x1 + 0.008, y0 + h * 0.62, z * w); }; box(-2.6, -0.56, y, y + 0.6, 1.3, 'tan'); box(-2.18, -0.96, y + 0.6, y + 1.04, 0.94, 'olive'); b.add(m.belly, rod([-0.535, y + 0.28, -0.2], [-0.535, y + 0.28, 0.2], 0.03, 8)); strap(b, m, K, -2.0, y - 0.06, y + 1.02, 1.3 - 0.36, 'belly'); strap(b, m, K, -1.15, y - 0.06, y + 1.02, 1.3 - 0.36, 'belly'); } });
const LOADS = { strap: ['strap', 0xc8501a, 0.8], tin: ['tin box', 0xa81c14, 0.35, 0.3], wood: ['crate frame', 0x8a5a2c, 0.8], plank: ['crate board', 0xb98246, 0.75], tan: ['tan leather', 0xa8683a, 0.55], olive: ['green leather', 0x3d4a34, 0.55], belly: ['dark leather', 0x3a2214, 0.6] };

// Each RC: how it sits at rest, how far its ride can go, its paint, and its roof
const CARS = {
  crawler: { rest: [3.22, 3.26], ride: [-0.4, 0.5], paint: ['paint'], trim: ['orange'], first: 'Orange', bar: { stock: true, m: 4, at: [1.42, 9.66], top: 9.9 }, rack: { stock: true, m: 11, at: [-0.4, 9.75], top: 10.05 } },
  buggy: { rest: [3.43, 3.42], ride: [-0.18, 0.42], paint: ['shell'], first: 'Yellow', bar: { stock: true, m: 6, at: [0.65, 7], top: 7.2, boxes: [B(0.45, 0.85, 6.78, 7.2, 0, 1.55)], nose: [9.05, 3.72, 0.75] }, rack: rack({ x0: -1.85, x1: 0.24, y: 7.02, w: 1.42, m: 20, feet: [[-1.55, 6.76, 1.15], [-0.05, 6.76, 1.15]], load: toolbox }) },
  monster: { rest: [4.24, 4.27], ride: [-0.45, 0.5], paint: ['shell', 'cabin'], first: 'Blue', bar: { stock: true, m: 8, at: [0, 11.7], top: 11.95, boxes: [B(-0.25, 0.25, 11.42, 11.95, 0, 1.7)], hide: 2 }, rack: rack({ x0: -2.98, x1: -0.44, y: 11.74, w: 1.7, m: 34, feet: [[-0.85, 11.36, 1.3], [-2.9, 11.1, 1.45]], load: crates }) },
  rally: { rest: [2.28, 2.3], ride: [-0.15, 0.25], paint: ['shell', 'cabin'], first: 'White', bar: lightBar({ x: 0.86, y: 6.34, w: 1.7, n: 7, feet: [[0.82, 6.0, 1.2]] }), rack: rack({ x0: -4.35, x1: -0.95, y: 6.68, w: 1.88, m: 24, feet: [[-1.3, 6.25, 1.45], [-4.0, 6.15, 1.45]], load: wheel(-2.65, 1.62, 1.14) }), aerial: true },
  drift: { rest: [2.26, 2.27], ride: [-0.12, 0.22], paint: ['shell', 'coat', 'cabin'], first: 'Graphite', bar: lightBar({ x: 0.34, y: 5.72, w: 1.5, n: 6, feet: [[0.3, 5.3, 1.05]] }), rack: rack({ x0: -2.82, x1: -0.32, y: 5.95, w: 1.55, m: 20, feet: [[-0.6, 5.5, 1.25], [-2.5, 5.33, 1.2]], load: cases }) },
  baja: { rest: [3.22, 3.26], ride: [-0.4, 0.5], paint: ['shell', 'cabin', 'panel'], trim: ['ring'], first: 'Red', bar: lightBar({ x: 1.0, y: 9.72, w: 1.9, n: 8, feet: [[0.95, 9.42, 1.4]] }), rack: rack({ x0: -3.15, x1: -0.3, y: 9.92, w: 1.8, m: 24, feet: [[-0.6, 9.5, 1.95], [-2.95, 9.5, 1.95]].map(([x, b, z]) => [x, b, z - 0.15]), load: crates }) },
};
export const stock = id => ({ paint: CARS[id].first, tyre: 'std', ride: 0, spring: 'std', bar: CARS[id].bar.stock, rack: CARS[id].rack.stock });
export const colours = id => [...PAINT].sort((a, b) => (b[0] === CARS[id].first) - (a[0] === CARS[id].first));
export const plain = (id, s) => { const o = stock(id); return Object.keys(o).every(k => s[k] === o[k]); };
// a saved setup is only trusted as far as it makes sense
export const tidy = (id, s) => { const o = stock(id); return s && typeof s === 'object' ? { paint: PAINT.some(p => p[0] === s.paint) ? s.paint : o.paint, tyre: TYRES[s.tyre] ? s.tyre : o.tyre, ride: [-1, 0, 1].includes(s.ride) ? s.ride : 0, spring: SPRING[s.spring] ? s.spring : 'std', bar: typeof s.bar === 'boolean' ? s.bar : o.bar, rack: typeof s.rack === 'boolean' ? s.rack : o.rack } : o; };

const KEEP = new WeakMap();
// ---------------------------------------------------------------- how it drives: k is the RC's own set of bodies, V its description
export function tune(k, set) {
  const V = k.V, C = CARS[V.id], G = V.G; let S = KEEP.get(V); if (!S) KEEP.set(V, S = { ...V, cg: [...G.cg], skins: {} });
  let P = S.at?.get(k); if (!P) (S.at ??= new WeakMap()).set(k, P = [...k.links.map(l => l.c), ...k.shocks.flatMap(s => s.i ? [s.c, s.i] : [s.c])].map(a => [a, a[0], a[1]]));
  const T = TYRES[set.tyre], q = SPRING[set.spring], d = set.ride < 0 ? C.ride[0] : set.ride > 0 ? C.ride[1] : 0, gear = g => ({ ...g, top: g.top * T.top });
  V.grip = S.grip * T.grip; V.slide = S.slide * T.slide; V.gears = T.top === 1 ? S.gears : { low: gear(S.gears.low), high: gear(S.gears.high) };
  // a stiffer spring is wound down less, so the ride height stays as set; collars on the shock raise or lower it
  V.ks = S.ks.map(v => v * q); V.free = S.free.map((v, i) => q === 1 ? v + d : C.rest[i] + (v - C.rest[i]) / q + d); V.top = S.top.map((v, i) => d > 0 && !V.hubs ? /* arms at each corner would fold past straight if they hung any lower */ max(v, C.rest[i] + d + 0.18) : v); V.cb = S.cb * max(1, sqrt(q)); V.cr = S.cr * sqrt(q); if (S.roll) V.roll = S.roll.map(v => v * q);
  V.bump = S.bump + (q < 1 ? 0.1 : 0) + (d < 0 ? 0.04 : 0) + (set.rack && !C.rack.stock ? 0.06 : 0); // a soft or loaded RC meets its bump stops sooner, so no wheel is ever pushed up into the car
  // what is on the roof: its weight up there, and its shape
  const parts = ['bar', 'rack'].filter(n => set[n]), M = [S.ch[0], ...S.cg], add = []; for (const n of ['bar', 'rack']) if (set[n] !== C[n].stock) add.push([set[n] ? C[n].m : -C[n].m, ...C[n].at]);
  const m = add.reduce((a, [w]) => a + w, M[0]), cg = [1, 2].map(i => (M[0] * M[i] + add.reduce((a, p) => a + p[0] * p[i], 0)) / m), I = [...S.ch[1]]; for (const [w, x, y] of [M, ...add]) { const X = (x - cg[0]) ** 2, Y = (y - cg[1]) ** 2; I[0] += w * Y; I[1] += w * X; I[2] += w * (X + Y); } I.forEach((v, i) => { I[i] = max(v, S.ch[1][i] * 0.7); });
  V.ch = add.length ? [m, I] : S.ch; Object.assign(k.ch, { m, im: 1 / m }); for (let i = 0; i < 3; i++) k.ch.I[i] = V.ch[1][i]; const sx = add.length ? cg[0] - S.cg[0] : 0, sy = add.length ? cg[1] - S.cg[1] : 0; G.cg[0] = S.cg[0] + sx; G.cg[1] = S.cg[1] + sy; for (const [a, x, y] of P) { a[0] = x - sx; a[1] = y - sy; } k.ch.update();
  const key = parts.join(); if (!add.length) { for (const n of ['shell', 'points', 'corners', 'box', 'reach', 'tall', 'hull', 'skin']) if (n in S) V[n] = S[n]; } else {
    const top = max(...parts.map(n => C[n].top), 0) - G.cg[1], more = parts.flatMap(n => C[n].boxes ?? []); let f; if (V.form) f = solidOf({ ...V.form, more: [...V.form.more ?? [], ...more] }); else { const o = bare(set.bar, set.rack), c = o.cg; f = { shell: (s, x, y, z) => o.shell(s, x + G.cg[0] - c[0], y + G.cg[1] - c[1], z), corners: () => o.corners().map(q => cell(q.pts.map(([x, y, z]) => [x + c[0] - G.cg[0], y + c[1] - G.cg[1], z]))) }; }
    Object.assign(V, f); V.box = S.box.map((v, i) => v - (i < 2 ? sx : i < 4 ? sy : 0)); V.box[3] = max(V.box[3], top + 0.1); const far = max(S.reach[1] + hypot(sx, sy), ...more.flatMap(([, a, b, , y, , z]) => [a, b].map(x => hypot(x - G.cg[0], y - G.cg[1], z) + 0.2))); V.reach = [far + 0.4, far, max(S.reach[2] + abs(sy), top + 0.4), ...S.reach.slice(3)]; V.tall = max(S.tall - sy, top);
    V.hull = S.hull.filter(([b, x, y]) => b || y < 9.7 || (x > 1 ? set.bar : set.rack)); V.skin = [S.skins[key] ??= wrap((x, y, z) => V.shell(0, x, y, z), V.box, 0.36, 1).concat(V.points ? V.points().map(p => cell(p)) : V.corners()), ...S.skin.slice(1)];
  }
  k.clad(); for (const l of k.felt) l.length = 0; return { sx, sy };
}

// ---------------------------------------------------------------- how it looks
// Tread blocks, set to the same rolling size the contact points use: big and open for the soft tyre, a smooth fine pattern for the hard one
const tread = (kind, V) => (block, R, W) => {
  const rc = V.rows[1][1], rs = V.rows[0][1], u = rc / 2.6, soft = kind === 'soft', n = round(2 * PI * rc / ((soft ? 0.86 : 0.5) * u)), o = PI / n;
  for (let i = 0; i < n; i++) { const a = i / n * PI * 2; for (const s of [-1, 1]) { const b = a + (s > 0 ? 0 : o); if (soft) { block(0.5 * u, 0.3 * u, W * 0.4, rc - 0.15 * u, s * W * 0.25, b, s * 0.5, 0, 0.04 * u); block(0.52 * u, 0.34 * u, W * (i % 2 ? 0.42 : 0.34), rs - 0.08 * u, s * W * 0.76, b + o * 0.9, -s * 0.12, s * 0.3, 0.04 * u); } else { block(0.45 * u, 0.12 * u, W * 0.43, rc - 0.065 * u, s * W * 0.24, a, s * 0.22, 0, 0.02 * u); block(0.45 * u, 0.12 * u, W * 0.3, rs + 0.02 * u, s * W * 0.68, a + o, s * 0.12, s * 0.2, 0.02 * u); } } }
};
function tyre(t, V, kind, L) {
  const all = t.tyres ??= { std: t.tyreGeo }; if (all[kind]) return all[kind];
  if (t.look) { let g; t.look.wheel(t.m, Object.assign(Object.create(t.kit), { wheel: (m, o) => { const r = t.kit.wheel(m, { ...o, tread: tread(kind, V), groove: kind === 'soft' ? max(o.groove || 0, 0.07 * V.G.R / 2.6) : 0.02 }); g = r.tyre; return r; } })); return all[kind] = g; }
  const { lathe, rbox, merge, TorusGeometry } = L, up = kind === 'hard' ? 0.05 : -0.02, prof = [[1.42, 0.8], [1.5, 0.93], [1.78, 1.0], [2.12, 0.985], [2.32, 0.93], [2.43 + up, 0.78], [2.47 + up, 0.42], [2.475 + up, 0]], parts = [lathe([...prof.map(([r, z]) => [r, -z]), ...prof.slice(0, -1).reverse()], 84).rotateX(H)];
  tread(kind, V)((w, h, d, q, z, a, twist = 0, lean = 0, e = 0.03) => { const g = rbox(w, h, d, e); g.rotateY(twist); g.rotateX(lean); g.translate(0, q, z); g.rotateZ(a); parts.push(g); }, 2.47, 1); for (const s of [-1, 1]) parts.push(new TorusGeometry(1.74, 0.025, 6, 60).translate(0, 0, s)); return all[kind] = merge(parts);
}
export function dress(t, V, set, move, L) {
  const C = CARS[V.id], m = t.m, hex = PAINT.find(p => p[0] === set.paint)[1], S = KEEP.get(V), was = t.was ??= Object.fromEntries([...C.paint, ...C.trim ?? []].map(k => [k, m[k].color.clone()])), first = set.paint === C.first;
  for (const k of C.paint) first ? m[k].color.copy(was[k]) : m[k].color.set(hex); for (const k of C.trim ?? []) first ? m[k].color.copy(was[k]) : m[k].color.set(hex);
  const g = tyre(t, V, set.tyre, L); for (const w of t.wheels) w.t.geometry = g; for (const o of t.spares ?? [t.spare]) if (o) o.children[0].geometry = g; t.side?.color.set(TYRES[set.tyre].wall);
  // roof parts, each made the first time it is wanted
  for (const n of ['bar', 'rack']) { let o = t.extra[n]; const c = C[n]; if (!o && set[n] && c.draw) { for (const [k, a] of Object.entries(LOADS)) m[k] ??= L.surface({ name: a[0], color: a[1], roughness: a[2], metalness: a[3] ?? 0 }, { world: false, shade: '.85' }); o = t.extra[n] = t.loading = new L.Group(); const b = new L.Bin(); c.draw(b, m, L, t); b.build(o); for (const [x, y, z, s] of c.flares ?? []) for (const e of [-1, 1]) { const f = new L.Mesh(new L.PlaneGeometry(s, s).rotateY(H), t.flare); f.position.set(x, y, z * e); f.renderOrder = 4; o.add(f); } t.body.add(o); } if (o) o.visible = set[n]; }
  if (t.extra.aerial) t.extra.aerial.visible = !set.rack; // it stands where the rack goes
  // without its bar an RC has only its own headlamps, and with one it lights the way further
  const c = C.bar; t.beam = set.bar === c.stock ? 210 : set.bar ? 300 : 130; const at = t.lampsAt ??= [t.flares.map(f => f.position.clone()), t.beams.map(l => l.position.clone())], off = c.stock && !set.bar; t.flares.forEach((f, i) => { f.position.copy(at[0][i]); f.visible = !(off && c.hide && i >= c.hide); if (off && c.nose) f.position.set(c.nose[0], c.nose[1], (i % 2 ? -1 : 1) * c.nose[2]); }); t.beams.forEach((l, i) => { l.position.copy(at[1][i]); if (off && c.nose) l.position.set(c.nose[0], c.nose[1], (i ? 1 : -1) * c.nose[2]); });
  // the drawn chassis hangs from its middle of mass, which the roof load has moved
  const G = V.G; t.body.position.set(-G.cg[0], -G.cg[1], -G.cg[2]); const P = t.hung ??= [...(t.half ?? []).map(h => [h.c, h.c[0], h.c[1]]), ...(t.shafts ?? []).map(s => [s.a, s.a.x, s.a.y])]; for (const [a, x, y] of P) if (a.isVector3) { a.x = x - move.sx; a.y = y - move.sy; } else { a[0] = x - move.sx; a[1] = y - move.sy; }
}
