// Lantern Quarter: facades, roofscape, stalls, wires, quay, tower.
import * as THREE from '../vendor/three.module.js';
import { Kit, Instances } from './geo.js';
import { FRONTAGES, TERRACE_Y, STEPS, addCollider, rng, WALK } from './layout.js';
import { addLamp, patch, patchWet, makeWater, U } from './gfx.js';

const AMBER = 0xffa24e, GOLD = 0xffc27a, ROSE = 0xff7f4a, PALE = 0xffdfae, TEAL = 0x6fd0c0;
const PLASTER = [0xb99b76, 0xa67e5c, 0xc2ac8a, 0x8f8a78, 0x7c8780, 0xa8664a, 0xb58a5a, 0x92796a, 0x6f7d84, 0xc0a27a];
const WOODS = [0x6e4a33, 0x59402f, 0x7d5a3e, 0x4a3a30, 0x3f4a44];
const CLOTHS = [[0x9c3a26, 0xcdb88e], [0x2d5a5a, 0xc9b48a], [0xb5762c, 0x6e2a1c], [0x54603a, 0xc4ae82], [0x7a2f3a, 0xb58a5a], [0x33465e, 0xb9a786], [0xa8895a, 0x8a6a42]];
const PAINT = [0x35504a, 0x4c3226, 0x5e2a20, 0x2e3d4c, 0x59503a];

export function buildCity(scene, T) {
  const K = new Kit(), r = rng(4242);
  const std = (t, o = {}) => new THREE.MeshStandardMaterial({ ...(T[t] || T.plain), vertexColors: true, ...o });
  const mats = {
    sett: patchWet(std('sett', { normalScale: new THREE.Vector2(1.2, 1.2) })),
    plaster: patch(std('plaster')), brick: patch(std('brick')), stone: patch(std('stone', { normalScale: new THREE.Vector2(0.7, 0.7) })), wood: patch(std('wood')),
    iron: patch(std('iron', { metalness: 0.25 })), tile: patch(std('tile')),
    cloth: patch(std('cloth', { side: THREE.DoubleSide }), { key: 'cloth', wind: true, wrap: '0.75' }),
    plain: patch(std('plain')), metal: patch(std('plain', { metalness: 0.65, roughness: 0.75 })),
    sign: patch(new THREE.MeshStandardMaterial({ map: T.sign, vertexColors: true, roughness: 0.6, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: T.sign, emissiveIntensity: 0.10 })),
    window: patch(new THREE.MeshStandardMaterial({ map: T.window, color: 0x5a5a5a, vertexColors: true, roughness: 0.16, emissive: 0xffffff, emissiveMap: T.windowE, emissiveIntensity: 0.8 })),
  };
  const sphLo = new THREE.IcosahedronGeometry(1, 1);
  const glow = patch(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const bulbs = new Instances(sphLo, glow);
  const fruit = new Instances(sphLo, patch(new THREE.MeshStandardMaterial({ roughness: 0.55 })));
  // paper lantern: ribbed body, vertex-graded glow, dark caps
  const lanternGeo = (() => {
    const k = new Kit(), prof = [], n = 10;
    prof.push([0.28, -0.98, 0.05], [0.30, -0.86, 0.05]);
    for (let i = 0; i <= n; i++) { const t = i / n, a = (t - 0.5) * Math.PI; prof.push([0.34 + 0.66 * Math.pow(Math.cos(a), 0.6) * (i % 2 ? 0.965 : 1), -0.84 + t * 1.68, (0.55 + 0.65 * Math.cos(a - 0.35)) * (i % 2 ? 0.75 : 1)]); }
    prof.push([0.30, 0.86, 0.05], [0.28, 0.98, 0.05]);
    k.lathe('plain', 0, 0, 0, prof, 14, 0xffffff); const b = [...k.b.values()][0], g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); return g;
  })();
  const paper = new Instances(lanternGeo, patch(new THREE.MeshBasicMaterial({ vertexColors: true }), { key: 'paper' }));
  const smoke = [], E = Math.PI / 2, W = -Math.PI / 2; // E, W: yaw facing +x, -x

  const bulb = (p, s = 0.05, c = AMBER, b = 5) => bulbs.add(p, s, s, s, c, 0, b);
  /** A lit fitting in the current frame. */
  const lamp = (x, y, z, c = AMBER, pow = 1, rad = 8, halo = 1) => { const p = K.world(x, y, z); addLamp(p.x, p.y, p.z, c, pow, rad, halo); return p; };
  const lantern = (x, y, z, s = 0.2, c = AMBER, light = 0.6, sy = 1.15) => { const p = K.world(x, y, z); paper.add(p, s, s * sy, s, c, r() * 6, 1.55); if (light) addLamp(p.x, p.y, p.z, c, light, 6.5, 0.7 + s); return p; };

  // ---------------------------------------------------------------- windows
  function glass(x, y, w, h, z, lit) {
    const i = lit ? r.int(0, 4) : r.int(5, 7), u = i / 8, e = 0.004;
    K.quad('window', [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [u + e, 0.5 + e, u + 0.125 - e, 1 - e], lit ? new THREE.Color().setScalar(r.range(0.55, 1)) : 0xffffff);
  }
  /** Wall band with true openings: piers, spandrels, reveals. */
  function band(mat, w, y0, y1, z, color, holes, uo, ao = 1) {
    holes.sort((a, b) => a.x - b.x); let x = 0; const deep = 0.24, rc = new THREE.Color(color).multiplyScalar(0.62);
    for (const h of holes) {
      if (h.x > x) K.wall(mat, x, y0, h.x, y1, z, color, uo, ao);
      if (h.y > y0) K.wall(mat, h.x, y0, h.x + h.w, h.y, z, color, uo, ao);
      if (h.y + h.h < y1) K.wall(mat, h.x, h.y + h.h, h.x + h.w, y1, z, color, uo);
      const X = h.x + h.w, Y = h.y + h.h, d = z - (h.deep || deep), u = [0, 0, 0.05, h.h / 6];
      K.quad(mat, [h.x, h.y, z], [h.x, h.y, d], [h.x, Y, d], [h.x, Y, z], u, rc); K.quad(mat, [X, h.y, d], [X, h.y, z], [X, Y, z], [X, Y, d], u, rc);
      K.quad(mat, [h.x, Y, d], [X, Y, d], [X, Y, z], [h.x, Y, z], u, rc); K.quad(mat, [h.x, h.y, z], [X, h.y, z], [X, h.y, d], [h.x, h.y, d], u, rc);
      x = X;
    }
    if (x < w) K.wall(mat, x, y0, w, y1, z, color, uo, ao);
  }
  function windowDress(x, y, w, h, z, wood, S) {
    K.box('wood', x - 0.09, y - 0.09, z, w + 0.18, 0.09, 0.14, wood, { swap: true });
    K.box('wood', x - 0.09, y + h, z, w + 0.18, 0.12, 0.09, wood, { swap: true });
    for (const X of [x - 0.09, x + w]) K.box('wood', X, y, z, 0.09, h, 0.06, wood);
    const t = r();
    if (t < 0.42) for (const s of [-1, 1]) { // shutters ajar
      const sw = w * 0.5, a = r.range(0.12, 0.7);
      K.push(s < 0 ? x - 0.05 : x + w + 0.05, y, z + 0.06, s < 0 ? -a : a);
      K.box('wood', s < 0 ? -sw : 0, 0, 0, sw, h, 0.035, S.paint);
      for (let q = 0; q < 6; q++) K.box('wood', (s < 0 ? -sw : 0) + 0.05, 0.08 + q * h / 6, 0.035, sw - 0.1, h / 6 - 0.08, 0.018, S.paint, { swap: true });
      K.pop();
    } else if (t < 0.6) { // plant box
      K.box('wood', x, y - 0.28, z + 0.05, w, 0.2, 0.22, wood, { swap: true }); plants(x + 0.05, y - 0.1, z + 0.16, w - 0.1, 9);
    } else if (t < 0.75) { // little tin hood
      K.quad('iron', [x - 0.2, y + h + 0.05, z + 0.55], [x + w + 0.2, y + h + 0.05, z + 0.55], [x + w + 0.2, y + h + 0.4, z], [x - 0.2, y + h + 0.4, z], [0, 0, w / 2, 0.3], 0x9a8a78);
      K.quad('iron', [x - 0.2, y + h + 0.39, z], [x + w + 0.2, y + h + 0.39, z], [x + w + 0.2, y + h + 0.04, z + 0.55], [x - 0.2, y + h + 0.04, z + 0.55], [0, 0, w / 2, 0.3], 0x4a4038);
    }
  }
  function plants(x, y, z, w, n) {
    for (let i = 0; i < n; i++) {
      const px = x + r() * w, c = r.pick([0x3d5230, 0x4a6238, 0x2f4429, 0x5b6a3a]), l = r.range(0.2, 0.42), a = r() * 6.3, dx = Math.cos(a) * 0.16, dz = Math.sin(a) * 0.12 + 0.05;
      K.quad('cloth', [px - 0.05, y, z], [px + 0.05, y, z], [px + dx + 0.01, y + l, z + dz], [px + dx - 0.05, y + l * 0.9, z + dz], [0, 0, 0.2, 0.6], c, 0.5);
      K.quad('cloth', [px, y, z - 0.05], [px, y, z + 0.05], [px - dx, y + l * 0.8, z + dz + 0.06], [px - dx * 0.8, y + l * 0.7, z + dz - 0.04], [0, 0, 0.2, 0.6], c, 0.5);
    }
  }
  function railing(x0, x1, y, z, h = 0.95, c = 0x2b2a2a) {
    const n = Math.max(2, Math.round((x1 - x0) / 0.16));
    K.box('metal', x0, y + h, z - 0.025, x1 - x0, 0.045, 0.05, c); K.box('metal', x0, y + 0.08, z - 0.015, x1 - x0, 0.03, 0.03, c);
    for (let i = 0; i <= n; i++) K.box('metal', x0 + (x1 - x0) * i / n - 0.008, y, z - 0.008, 0.016, h, 0.016, c, { skip: 'tb' });
  }
  function awning(x, y, z, w, d, drop, pal, cam = true) {
    const st = Math.max(4, Math.round(w / 0.42)), dirt = r.range(0.7, 1);
    const f = (u, v) => [x + u * w, y - v * drop - Math.sin(v * Math.PI) * 0.06 - Math.sin(u * Math.PI * st / 2) ** 2 * 0.025 * v, z + v * d];
    K.sheet('cloth', st * 2, 5, (u, v) => f(1 - u, v), (u) => new THREE.Color(pal[Math.floor(u * st * 0.9999) & 1]).multiplyScalar(dirt), (u, v) => v * 0.5, w, d);
    K.sheet('cloth', st * 4, 1, (u, v) => { const p = f(1 - u, 1), s = Math.abs(Math.sin(u * Math.PI * st)); return [p[0], p[1] - v * (0.13 + s * 0.12), p[2] + v * 0.02]; }, u => new THREE.Color(pal[Math.floor(u * st * 0.9999) & 1]).multiplyScalar(dirt * 0.85), (u, v) => 0.5 + v * 0.5, w, 0.3);
    K.tube('metal', [[x, y - drop + 0.01, z + d], [x + w, y - drop + 0.01, z + d]], 0.018, 5, 0x2a2622);
    for (const X of [x + 0.05, x + w - 0.05]) K.tube('metal', [[X, y - drop, z + d], [X, y - drop - 0.35, z]], 0.014, 4, 0x2a2622);
    if (cam) camBox(x, y - drop - 0.15, z, w, drop + 0.2, d);
  }
  function camBox(x, y, z, w, h, d) { const a = K.world(x, y, z), b = K.world(x + w, y + h, z + d); addCollider({ x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z), y0: a.y, y1: b.y, body: false }); }
  function solid(x, z, w, d, h, cam = false) { const a = K.world(x, 0, z), b = K.world(x + w, h, z + d); addCollider({ x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z), y0: a.y, y1: b.y, cam }); }
  function board(i, x, y, z, w) { const h = w / 4, u = (i & 1) / 2, v = 1 - ((i >> 1) + 1) / 8; K.quad('sign', [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [u, v, u + 0.5, v + 0.125]); K.box('wood', x - 0.04, y - 0.04, z - 0.07, w + 0.08, h + 0.08, 0.06, 0x3a2a20, { swap: true }); }
  function banner(i, x, y, z, h = 1.9) { // hung perpendicular to the wall
    const w = h / 4, u = i / 8; K.tube('metal', [[x, y + h + 0.08, z], [x, y + h + 0.08, z + w + 0.3]], 0.02, 5, 0x222222);
    K.box('wood', x - 0.03, y - 0.03, z + 0.17, 0.05, h + 0.06, w + 0.06, 0x31241c, { skip: 'lr' });
    K.quad('sign', [x + 0.022, y, z + 0.2 + w], [x + 0.022, y, z + 0.2], [x + 0.022, y + h, z + 0.2], [x + 0.022, y + h, z + 0.2 + w], [u, 0, u + 0.125, 0.5]);
    K.quad('sign', [x - 0.032, y, z + 0.2], [x - 0.032, y, z + 0.2 + w], [x - 0.032, y + h, z + 0.2 + w], [x - 0.032, y + h, z + 0.2], [u, 0, u + 0.125, 0.5]);
  }
  function wallLamp(x, y, z, pow = 1) {
    K.tube('metal', [[x, y, z], [x, y + 0.22, z + 0.12], [x, y + 0.24, z + 0.4], [x, y + 0.12, z + 0.44]], 0.017, 5, 0x1f1d1c);
    K.lathe('metal', x, y - 0.24, z + 0.44, [[0.02, 0.36], [0.05, 0.33], [0.17, 0.27], [0.15, 0.26], [0.10, 0.25]].reverse(), 8, 0x26221f);
    K.lathe('metal', x, y - 0.32, z + 0.44, [[0.02, 0], [0.09, 0.02], [0.09, 0.05]], 8, 0x26221f);
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78; K.tube('metal', [[x + Math.cos(a) * 0.085, y - 0.28, z + 0.44 + Math.sin(a) * 0.085], [x + Math.cos(a) * 0.11, y, z + 0.44 + Math.sin(a) * 0.11]], 0.007, 3, 0x26221f); }
    const p = K.world(x, y - 0.13, z + 0.44); bulbs.add(p, 0.065, 0.1, 0.065, 0xffb060, 0, 5); addLamp(p.x, p.y, p.z, AMBER, pow, 8, 1);
  }

  // ---------------------------------------------------------------- one building
  function building(w, floors, kind, yaw) {
    const S = { mat: r.pick(['plaster', 'plaster', 'plaster', 'brick', 'plaster', 'wood']), col: r.pick(PLASTER), wood: r.pick(WOODS), paint: r.pick(PAINT) };
    if (S.mat === 'brick') S.col = r.pick([0xb8a090, 0xa88c80, 0xc4a890]); if (S.mat === 'wood') S.col = r.pick([0x8a6a50, 0x6f6458, 0x7a5540]);
    const GH = 3.35 + r() * 0.3, FH = 2.85, uo = r() * 6, top = GH + (floors - 1) * FH;
    const jet = kind === 'terr' ? 0.1 : r.pick(kind === 'lane' ? [0.15, 0.4, 0.55] : [0, 0.3, 0.5, 0.7]);
    const trader = kind === 'market' || kind === 'court' || kind === 'quay';
    // ---- ground floor
    const shop = r.chance(trader ? 0.8 : 0.3) && w > 3.6, holes = [], gm = S.mat === 'wood' ? 'brick' : r.chance(0.3) ? 'stone' : S.mat, gc = gm === S.mat ? S.col : 0xa89a88;
    if (shop) {
      const sw = Math.min(w - 1.0, r.range(2.8, 4.4)), sx = r.range(0.4, w - sw - 0.4), i = r.int(0, 3), sh = 2.3;
      holes.push({ x: sx, w: sw, y: 0.45, h: sh, deep: 0.5 });
      const cells = Math.max(1, Math.round(sw / 2.2));
      for (let c = 0; c < cells; c++) { const u = ((i + c) % 4) / 4; K.quad('window', [sx + c * sw / cells, 0.45, -0.45], [sx + (c + 1) * sw / cells, 0.45, -0.45], [sx + (c + 1) * sw / cells, 0.45 + sh, -0.45], [sx + c * sw / cells, 0.45 + sh, -0.45], [u + 0.003, 0.003, u + 0.247, 0.497]); }
      K.box('wood', sx - 0.12, 0, 0, sw + 0.24, 0.45, 0.10, S.paint, { ao: 0.5 }); K.box('wood', sx - 0.14, 0.42, -0.3, sw + 0.28, 0.07, 0.52, S.wood, { swap: true });
      for (const X of [sx - 0.14, sx + sw]) K.box('wood', X, 0, 0, 0.14, 0.45 + sh + 0.1, 0.12, S.paint, { ao: 0.5 });
      K.box('wood', sx - 0.2, 0.45 + sh, 0, sw + 0.4, 0.16, 0.16, S.paint, { swap: true });
      lamp(sx + sw / 2, 1.9, 0.5, 0xffa65a, 0.75, 6.5, 0);
      if (r.chance(0.75)) board(r.int(2, 7), sx + sw / 2 - 1.05, 0.45 + sh + 0.2, 0.18, 2.1);
      if (r.chance(kind === 'lane' ? 0.4 : 0.55)) awning(sx - 0.15, GH + 0.1, 0.02, sw + 0.3, r.range(0.9, 1.35), 0.55, r.pick(CLOTHS));
      const dx = sx > 1.5 ? sx - 1.25 : sx + sw + 0.35; if (dx > 0.15 && dx + 0.95 < w) door(dx);
    } else {
      const dx = r.range(0.4, Math.max(0.5, w - 1.6)); door(dx);
      let x = dx + 1.7; while (x + 1.1 < w) { const lit = r.chance(0.5); holes.push({ x, w: 1.0, y: 1.0, h: 1.45 }); glass(x, 1.0, 1.0, 1.45, -0.2, lit); windowDress(x, 1.0, 1.0, 1.45, 0, S.wood, S); if (lit) lamp(x + 0.5, 1.8, 0.7, 0xffa050, 0.3, 4.5, 0); x += r.range(1.8, 2.6); }
      if (dx > 2.0) { holes.push({ x: dx - 1.5, w: 0.9, y: 1.1, h: 1.3 }); glass(dx - 1.5, 1.1, 0.9, 1.3, -0.2, false); }
    }
    function door(x) {
      holes.push({ x, w: 0.95, y: 0, h: 2.2 }); K.box('wood', x, 0, -0.22, 0.95, 2.2, 0.06, S.paint, { ao: 0.45 });
      for (const [a, b] of [[0.2, 0.75], [1.15, 0.85]]) K.box('wood', x + 0.12, a, -0.16, 0.71, b, 0.025, S.paint);
      K.cyl('metal', x + 0.82, 1.02, -0.13, 0.025, 0.04, 6, 0xb08a4a); K.box('stone', x - 0.1, 0, 0, 1.15, 0.12, 0.35, 0x8a8276);
      K.box('wood', x - 0.1, 2.2, 0, 1.15, 0.14, 0.1, S.wood, { swap: true });
    }
    band(gm, w, 0, GH, 0, gc, holes, uo, 0.42);
    if (r.chance(kind === 'lane' ? 0.75 : 0.45)) wallLamp(r.chance(0.5) ? 0.25 : w - 0.25, 2.75, 0.02, 1.1);
    // ---- jetty beam and brackets
    if (jet) {
      K.box('wood', 0, GH - 0.16, -0.05, w, 0.22, jet + 0.09, S.wood, { swap: true });
      for (let x = 0.15; x < w; x += 0.95) K.box('wood', x, GH - 0.34, -0.02, 0.13, 0.18, jet + 0.02, S.wood);
      camBox(0, GH - 0.3, 0, w, 14, jet);
    } else K.box('stone', 0, GH - 0.08, 0, w, 0.16, 0.09, 0xa39a8a);
    // ---- upper floors
    const timber = S.mat === 'plaster' && r.chance(0.45), bays = Math.max(1, Math.round(w / 2.15)), bw = w / bays;
    for (let f = 1; f < floors; f++) {
      const y = GH + (f - 1) * FH, H = [], z = jet;
      for (let b = 0; b < bays; b++) {
        if (r.chance(0.1)) continue; const ww = r.range(0.85, 1.1), hh = r.range(1.35, 1.7), x = b * bw + (bw - ww) / 2, lit = r.chance(0.46);
        H.push({ x, w: ww, y: y + 0.85, h: hh }); glass(x, y + 0.85, ww, hh, z - 0.2, lit); windowDress(x, y + 0.85, ww, hh, z, S.wood, S);
      }
      band(S.mat, w, y, y + FH, z, S.col, H, uo, 0.82);
      if (timber) {
        K.box('wood', 0, y + FH - 0.12, z, w, 0.16, 0.05, S.wood, { swap: true });
        for (let b = 0; b <= bays; b++) K.box('wood', Math.min(w - 0.14, b * bw), y, z, 0.14, FH, 0.045, S.wood);
      } else if (r.chance(0.6)) K.box(S.mat === 'wood' ? 'wood' : 'stone', 0, y + FH - 0.06, z, w, 0.12, 0.08, 0x9a9082);
      // add-ons: balcony or a tin-clad room on struts
      const t = r(), roomy = kind !== 'lane';
      if (t < 0.24 && w > 3) {
        const bx = r.range(0.1, Math.max(0.2, w - 3)), bl = Math.min(w - 0.2, 2.8), bd = roomy ? 0.95 : 0.6;
        K.box('wood', bx, y + 0.02, z, bl, 0.09, bd, S.wood, { swap: true }); for (const X of [bx + 0.1, bx + bl - 0.2]) K.tube('wood', [[X, y - 0.6, z], [X, y, z + bd - 0.1]], 0.045, 4, S.wood);
        railing(bx, bx + bl, y + 0.1, z + bd - 0.04); camBox(bx, y - 0.2, z, bl, 1.3, bd);
        plants(bx + 0.1, y + 0.12, z + bd - 0.2, bl - 0.3, 16); if (r.chance(0.6)) lantern(bx + bl / 2, y + 2.1, z + bd - 0.2, 0.17, r.pick([AMBER, ROSE, GOLD]), 0.55);
        if (r.chance(0.6)) laundry([bx, y + 1.75, z + bd], [bx + bl, y + 1.75, z + bd], 4);
      } else if (t < 0.46 && w > 3.2) {
        const bl = r.range(1.8, 2.6), bx = r.range(0.1, w - bl - 0.1), bd = roomy ? r.range(0.8, 1.2) : 0.55, hh = FH - 0.35;
        const c = r.pick([0xb0a090, 0x8c9a98, 0xa88870]), wy = y + 1.05;
        K.wall('iron', bx, y + 0.1, bx + bl, wy, z + bd, c, uo); K.wall('iron', bx, wy + 1.0, bx + bl, y + hh, z + bd, c, uo); K.wall('iron', bx, wy, bx + 0.35, wy + 1.0, z + bd, c, uo); K.wall('iron', bx + bl - 0.35, wy, bx + bl, wy + 1.0, z + bd, c, uo);
        const lit = r.chance(0.7); for (let q = 0, n = 2, gw = (bl - 0.7) / n; q < n; q++) glass(bx + 0.35 + q * gw, wy, gw, 1.0, z + bd - 0.05, lit);
        K.box('iron', bx, y + 0.1, z, bl, hh - 0.1, bd, c, { skip: 'fd' });
        K.quad('iron', [bx - 0.12, y + hh - 0.06, z + bd + 0.22], [bx + bl + 0.12, y + hh - 0.06, z + bd + 0.22], [bx + bl + 0.12, y + hh + 0.32, z], [bx - 0.12, y + hh + 0.32, z], [0, 0, bl / 2, 0.5], 0xa09080);
        for (const X of [bx + 0.1, bx + bl - 0.15]) K.tube('wood', [[X, y - 0.65, z], [X, y + 0.1, z + bd - 0.08]], 0.05, 4, S.wood); camBox(bx, y - 0.1, z, bl, hh, bd);
      }
    }
    // ---- sides, roof
    const D = 7, sideC = new THREE.Color(S.col).multiplyScalar(0.72);
    if (floors > 1) { K.quad(S.mat, [0, GH, -D], [0, GH, jet], [0, top, jet], [0, top, -D], [0, 0, 1.2, 1.4], sideC); K.quad(S.mat, [w, GH, jet], [w, GH, -D], [w, top, -D], [w, top, jet], [0, 0, 1.2, 1.4], sideC); }
    const rt = r(), rc = r.pick([0xd8c4b4, 0xb8a89c, 0xc8a898]), ov = 0.45;
    if (rt < 0.45) { // pitched, eaves to the street
      const ph = r.range(1.4, 2.3), mz = -D / 2;
      const rows = 1; K.quad('tile', [-0.1, top - 0.12, jet + ov], [w + 0.1, top - 0.12, jet + ov], [w + 0.1, top + ph, mz], [-0.1, top + ph, mz], [0, 0, w / 2, 2.2], rc);
      K.quad('tile', [w + 0.1, top, -D], [-0.1, top, -D], [-0.1, top + ph, mz], [w + 0.1, top + ph, mz], [0, 0, w / 2, 2.2], rc);
      K.quad('wood', [-0.1, top - 0.16, jet], [w + 0.1, top - 0.16, jet], [w + 0.1, top - 0.14, jet + ov], [-0.1, top - 0.14, jet + ov], [0, 0, w / 2, 0.2], 0x4a382c);
      K.box('metal', -0.1, top - 0.2, jet + ov - 0.02, w + 0.2, 0.1, 0.1, 0x3a3532);
      for (const X of [0, w]) K.quad(S.mat, X ? [w, top, jet] : [0, top, -D], X ? [w, top, -D] : [0, top, jet], [X, top + ph, mz], [X, top + ph, mz], [0, 0, 1, 0.4], sideC);
    } else if (rt < 0.68) { // gable to the street
      const ph = r.range(1.6, 2.6), m = w / 2, z = jet;
      K.quad(S.mat, [0, top, z], [w, top, z], [m, top + ph, z], [m, top + ph, z], [uo, top / 6, uo + w / 6, (top + ph) / 6], S.col);
      if (w > 4) { K.box('wood', m - 0.45, top + 0.3, z - 0.02, 0.9, 0.95, 0.04, S.wood); glass(m - 0.38, top + 0.36, 0.76, 0.82, z + 0.03, r.chance(0.6)); }
      const s = 0.3, e = 0.25, k = ph / m;
      K.quad('tile', [-e, top - e * k, z + s], [m, top + ph, z + s], [m, top + ph, -D], [-e, top - e * k, -D], [0, 0, 1.6, 3.4], rc); K.quad('tile', [m, top + ph, z + s], [w + e, top - e * k, z + s], [w + e, top - e * k, -D], [m, top + ph, -D], [0, 0, 1.6, 3.4], rc);
      for (const q of [-1, 1]) K.tube('wood', [[q < 0 ? -e : w + e, top - e * k - 0.05, z + s - 0.03], [m, top + ph - 0.05, z + s - 0.03]], 0.07, 4, S.wood);
    } else { // flat with parapet and a shack
      K.box(S.mat === 'wood' ? 'brick' : S.mat, 0, top, jet - 0.2, w, 0.7, 0.2, S.col, { o: uo }); K.box('stone', -0.05, top + 0.7, jet - 0.26, w + 0.1, 0.1, 0.34, 0x9a9184); K.wall('plain', 0, top, 0.1, top + 0.1, -1, 0x333333);
      K.quad('plain', [0, top + 0.02, jet], [w, top + 0.02, jet], [w, top + 0.02, -D], [0, top + 0.02, -D], [0, 0, 4, 4], 0x4a4540);
      if (w > 3.4) { const sw = r.range(2, w - 1), sx = r.range(0.2, w - sw - 0.2); K.box('iron', sx, top, -4.2, sw, 2.2, 2.8, 0xa09488); glass(sx + 0.3, top + 0.9, 0.9, 0.9, -1.38, r.chance(0.7)); K.quad('iron', [sx - 0.2, top + 2.15, -1.1], [sx + sw + 0.2, top + 2.15, -1.1], [sx + sw + 0.2, top + 2.6, -4.4], [sx - 0.2, top + 2.6, -4.4], [0, 0, sw / 2, 1.6], 0x8c7a6a); }
      if (r.chance(0.6)) laundry([0.2, top + 1.9, -0.6], [w - 0.2, top + 2.0, -0.5], 6);
    }
    const cx = r.range(0.5, w - 0.9), cz = -r.range(2.2, 4.5), ch = r.range(2.2, 3.6);
    K.box('brick', cx, top, cz, 0.62, ch, 0.62, 0x9c8478); K.box('brick', cx - 0.06, top + ch, cz - 0.06, 0.74, 0.14, 0.74, 0x8a7468);
    for (const q of [0.16, 0.46]) K.cyl('plain', cx + q, top + ch + 0.1, cz + 0.31, 0.09, 0.4, 7, 0x8a4a34, 0.07);
    if (r.chance(0.4)) smoke.push({ p: K.world(cx + 0.3, top + ch + 0.6, cz + 0.3), k: 1 });
    if (r.chance(0.3)) { const tx = r.range(0.8, w - 0.8); for (const [a, b] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) K.tube('wood', [[tx + a, top, -2 + b], [tx + a * 0.8, top + 2.6, -2 + b * 0.8]], 0.05, 4, 0x4a3a2e); K.cyl('wood', tx, top + 2.6, -2, 0.75, 1.5, 12, 0x7a6450); K.lathe('iron', tx, top + 4.1, -2, [[0.85, 0], [0.02, 0.55]], 12, 0x8a7a6c); }
    // ---- pipes, cables, blade signs
    for (let n = r.int(1, 3); n--;) { const px = r.pick([0.09, w - 0.09, r.range(0.2, w - 0.2)]); if (Math.min(px, w - px) < 0.12) K.tube('metal', [[px, GH + 0.05, jet + 0.08], [px, top - 0.15, jet + 0.08]], 0.05, 6, 0x4a3c32); }
    if (jet) K.tube('metal', [[0.09, GH + 0.05, jet + 0.08], [0.09, GH - 0.35, 0.09], [0.09, 0.1, 0.09]], 0.05, 6, 0x4a3c32);
    if (r.chance(trader ? 0.6 : 0.45)) { const sy = GH + r.range(0.3, 0.9); banner(r.int(0, 7), r.chance(0.5) ? 0.3 : w - 0.3, sy, jet, kind === 'lane' ? 1.4 : 2); }
    { const y = GH + r.range(0, 0.4), pts = []; for (let i = 0; i <= 8; i++) pts.push([w * i / 8, y + 0.22 - Math.sin(i / 8 * Math.PI) * 0.16, jet + 0.07]); K.tube('metal', pts, 0.014, 3, 0x141414); K.box('metal', w * 0.7, y - 0.05, jet, 0.28, 0.4, 0.14, 0x3c4442); }
    return top;
  }
  function laundry(a, b, n) {
    const pts = [], sag = 0.12, P = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t];
    for (let i = 0; i <= 8; i++) pts.push(P(i / 8)); K.tube('cloth', pts, 0.008, 3, 0x2a2a2a);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.15) / n, t1 = (i + 0.55 + r() * 0.35) / n, h = r.range(0.45, 0.95), c = r.pick([0xb8ab96, 0x8a5a44, 0x5a6a72, 0xa89468, 0x7a3c34, 0x9a9a92]), f = r() * 5;
      K.sheet('cloth', 4, 4, (u, v) => { const p = P(t0 + (t1 - t0) * u); return [p[0], p[1] - v * h, p[2] + Math.sin(u * 7 + f) * 0.03 * v]; }, c, (u, v) => v * 0.9, 0.5, h);
    }
  }

  // ---------------------------------------------------------------- frontages
  for (const f of FRONTAGES) {
    const len = Math.hypot(f.bx - f.ax, f.bz - f.az), rx = (f.bx - f.ax) / len, rz = (f.bz - f.az) / len, yaw = Math.atan2(-rz, rx);
    if (f.kind === 'gate') { gate(f, yaw); continue; }
    let x = 0;
    while (x < len - 0.01) {
      const min = f.kind === 'lane' ? 3.4 : 4.2, max = f.kind === 'lane' ? 5.6 : 7.2; let w = Math.min(len - x, r.range(min, max)); if (len - x - w < min * 0.8) w = Math.min(len - x, 8.5) > max * 1.25 ? (len - x) / 2 : len - x;
      K.frame(f.ax + rx * x, f.y, f.az + rz * x, yaw);
      const fl = f.kind === 'lane' ? r.int(3, 4) : f.kind === 'terr' ? r.int(2, 3) : f.kind === 'quay' ? r.int(2, 4) : r.int(3, 4);
      building(w, fl, f.kind, yaw); x += w;
    }
  }
  function gate(f, yaw) { // Saltgate: the way in, barred for the night
    K.frame(f.ax, 0, f.az, yaw); const w = 12;
    for (const [x, W] of [[0, 3.4], [8.6, 3.4]]) K.box('stone', x, 0, -4, W, 9, 4, 0xb0a494, { ao: 0.5, skip: 'db' });
    K.box('stone', 3.4, 5.6, -4, 5.2, 3.4, 4, 0xb0a494, { skip: 'd' }); K.box('stone', -0.1, 9, -4.1, w + 0.2, 0.5, 4.4, 0x9a9082);
    for (let i = 0; i < 8; i++) K.box('stone', 0.2 + i * 1.55, 9.5, -0.4, 0.8, 0.8, 0.6, 0xa89c8c);
    for (let i = 0; i < 10; i++) { const a = Math.PI * i / 9; K.push(6 + Math.cos(a) * 2.6, 3.0 + Math.sin(a) * 2.6, 0.05, 0, 0, a); K.box('stone', -0.1, -0.42, -0.2, 0.6, 0.84, 0.32, 0xc0b4a2); K.pop(); }
    K.box('wood', 3.4, 0, -1.4, 5.2, 5.6, 0.25, 0x5a4232, { ao: 0.5 }); for (let y = 0.6; y < 5; y += 1.3) K.box('metal', 3.4, y, -1.15, 5.2, 0.16, 0.05, 0x2c2a28);
    wallLamp(2.6, 3.4, 0.02, 1.5); wallLamp(9.4, 3.4, 0.02, 1.5); for (const x of [0.6, 11.4]) wallLamp(x, 5.4, 0.02, 0.9); K.tube('metal', [[6, 5.5, -0.5], [6, 4.6, -0.5]], 0.012, 4, 0x111111); lantern(6, 4.2, -0.5, 0.34, AMBER, 1.6, 1.2); board(3, 4.4, 6.2, 0.06, 3.2);
  }
  // ---------------------------------------------------------------- background massing
  const back = (x, z, w, d, h, y = 0) => {
    K.frame(x, y, z); const c = new THREE.Color(r.pick(PLASTER)).multiplyScalar(0.6), m = r.pick(['plaster', 'brick', 'plaster']); K.box(m, -w / 2, 0, -d / 2, w, h, d, c, { skip: 'b' });
    for (let s = 0; s < 4; s++) {
      K.push(0, 0, 0, s * Math.PI / 2); const W = s & 1 ? d : w, D = s & 1 ? w : d;
      for (let yy = h - 2.6; yy > 7; yy -= 2.9) for (let q = -W / 2 + 0.8; q < W / 2 - 1; q += 1.9) if (r.chance(0.55)) { K.box('wood', q - 0.07, yy - 0.07, D / 2, 1.04, 1.54, 0.05, 0x4a3a30, { skip: 'd' }); glass(q, yy, 0.9, 1.4, D / 2 + 0.06, r.chance(0.42)); }
      K.pop();
    }
    if (r.chance(0.6)) { const p = r.range(1.6, 3); K.lathe('tile', 0, h, 0, [[Math.hypot(w, d) / 2 * 1.04, -0.05], [0.05, p]], 4, 0xb09a8c, Math.PI / 4, Math.PI * 2.25, d / w); }
    else { K.box('iron', -w / 4, h, -d / 4, w / 2, 2.2, d / 2, 0x8c8278); K.tube('metal', [[w / 4, h, 0], [w / 4, h + 4, 0]], 0.04, 4, 0x222222); }
  };
  for (const [x, z, w, d, h] of [[-19, 20, 9, 9, 15], [-18, 33, 8, 11, 18], [-19, 47, 9, 10, 14], [-28, 14, 8, 8, 13], [19, 40, 10, 9, 17], [21, 52, 9, 9, 14], [16, 6 + 11, 7, 6, 15], [24, 12, 7, 9, 18], [45, 0, 8, 12, 16], [46, 16, 8, 12, 19], [45, 32, 9, 10, 15], [22, -16, 9, 9, 17], [34, -17, 10, 9, 14], [-23, -24, 9, 8, 14], [-14, -23, 6, 4, 11], [14, -23, 6, 4, 12], [-22, -37, 8, 11, 18], [23, -34, 9, 12, 19], [-14, -54, 9, 9, 17], [14, -55, 9, 9, 15], [-7, 67, 10, 7, 15], [8, 68, 9, 8, 19], [-26, 62, 12, 10, 17], [26, 66, 12, 10, 16]]) back(x, z, w, d, h);

  // ---------------------------------------------------------------- ground
  const pave = (x0, z0, x1, z1, y, c = 0xffffff) => {
    const nx = Math.ceil((x1 - x0) / 13), nz = Math.ceil((z1 - z0) / 13);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, e = z0 + (z1 - z0) * j / nz, f = z0 + (z1 - z0) * (j + 1) / nz; K.frame((a + b) / 2, y, (e + f) / 2); const hx = (b - a) / 2, hz = (f - e) / 2; K.quad('sett', [-hx, 0, hz], [hx, 0, hz], [hx, 0, -hz], [-hx, 0, -hz], [a / 4, -f / 4, b / 4, -e / 4], c); }
  };
  for (const w of WALK) if (w.id !== 'stair' && !(w.id === 'laneE')) pave(w.x0, w.z0, w.x1, w.z1, w.id === 'terr' ? TERRACE_Y : 0);
  pave(31.5, -1.5, 36, 25.5, 0); pave(-3, 56, 3, 57.5, 0);
  // kerbs and gutters down Tallow Row
  // ---- Bellstair
  K.frame(0, 0, -18);
  for (let i = 0; i < STEPS; i++) { const h = TERRACE_Y / STEPS, d = 8 / STEPS; K.box('stone', -5, i * h, -(i + 1) * d, 10, h, d, 0xc4b8a6, { skip: 'dblr', o: (i * 0.37) % 1 }); }
  for (const s of [-1, 1]) {
    K.quad('stone', ...(s < 0 ? [[-5, 0, 0], [-5, 0, -8], [-5, 9, -8], [-5, 9, 0]] : [[5, 0, -8], [5, 0, 0], [5, 9, 0], [5, 9, -8]]), [0, 0, 2.67, 3], 0xb0a696, 0.55);
    for (let i = 0; i < 3; i++) { const z = -0.7 - i * 3.3, y = Math.max(0, -z / 8 * 3); K.box('stone', s * 4.55 - 0.3, y - 0.4, z - 0.3, 0.6, 1.5, 0.6, 0xc8bcaa); K.box('stone', s * 4.55 - 0.37, y + 1.1, z - 0.37, 0.74, 0.12, 0.74, 0xb8ac9a); lantern(s * 4.55, y + 1.5, z, 0.24, AMBER, 1.1, 1.3); solid(s * 4.55 - 0.3, z - 0.3, 0.6, 0.6, 2); }
    for (const [z, y] of [[-2.2, 3.4], [-5.6, 4.7]]) { K.push(s * 4.98, 0, z, s < 0 ? E : W); wallLamp(0, y, 0, 0.8); banner(r.int(0, 7), 1.0, y - 0.4, 0, 2); K.pop(); }
    K.tube('metal', [[s * 4.25, 0.95, -0.4], [s * 4.25, 3.9, -7.9]], 0.03, 6, 0x6a5230);
  }

  // ---------------------------------------------------------------- the bell tower
  K.frame(0, TERRACE_Y, -44);
  K.box('stone', -4.5, 0, -8, 9, 15, 8, 0xb8ab98, { ao: 0.5, skip: 'bd' }); K.box('stone', -4.9, 15, -8.4, 9.8, 0.7, 8.8, 0xa89c8a);
  K.box('stone', -4.9, 0, 0, 9.8, 0.9, 0.35, 0xa89c8a, { ao: 0.5 });
  for (const x of [-4.5, 3.7]) for (let y = 1; y < 15; y += 1.1) K.box('stone', x - 0.06, y, 0, 0.92, 0.72, 0.09, 0xc4b8a4);
  for (const y of [5.6, 10.6]) K.box('stone', -4.7, y, 0, 9.4, 0.35, 0.22, 0xb0a492);
  K.box('wood', -1.2, 0, 0.02, 2.4, 3.4, 0.12, 0x4a3226, { ao: 0.6 }); for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; K.push(Math.cos(a) * 1.45, 3.1 + Math.sin(a) * 1.45, 0.1, 0, 0, a); K.box('stone', -0.2, -0.3, -0.1, 0.5, 0.6, 0.35, 0xcabda8); K.pop(); }
  for (const x of [-1.72, 1.3]) K.box('stone', x, 0, 0, 0.42, 3.1, 0.3, 0xcabda8);
  for (const y of [7.0]) for (const x of [-2.6, 0, 2.6]) { K.box('stone', x - 0.55, y - 0.1, 0, 1.1, 2.4, 0.12, 0xcabda8); glass(x - 0.4, y, 0.8, 2.1, 0.14, x === 0); }
  // clock
  const dial = new THREE.Group(); dial.position.set(0, TERRACE_Y + 12.85, -43.82); scene.add(dial);
  { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); const gr = g.createRadialGradient(256, 256, 20, 256, 256, 256); gr.addColorStop(0, '#fff0c8'); gr.addColorStop(0.7, '#ffcf86'); gr.addColorStop(1, '#a0622c'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); g.translate(256, 256); g.strokeStyle = g.fillStyle = '#2a170c'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 236, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 168, 0, 7); g.stroke(); for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * Math.PI / 6); g.fillRect(-8, -226, 16, i % 3 ? 34 : 54); g.restore(); }
    g.save(); g.rotate(-0.42); g.beginPath(); g.moveTo(-9, 20); g.lineTo(0, -205); g.lineTo(9, 20); g.fill(); g.restore(); g.save(); g.rotate(-2.55); g.beginPath(); g.moveTo(-13, 20); g.lineTo(0, -135); g.lineTo(13, 20); g.fill(); g.restore();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CircleGeometry(1.55, 40), patch(new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1.5, 1.35, 1.1) }), { key: 'dial' })); dial.add(m); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.14, 8, 40), mats.stone.clone()); ring.material = patch(new THREE.MeshStandardMaterial({ color: 0x6a6052, roughness: 0.8 })); dial.add(ring); }
  addLamp(0, TERRACE_Y + 12.85, -42.6, GOLD, 1.6, 9, 3);
  // belfry: four piers around the great lamp
  for (const [x, z] of [[-4.1, -0.9], [3.2, -0.9], [-4.1, -7.9], [3.2, -7.9]]) K.box('stone', x, 15.7, z, 0.9, 5, 0.9, 0xb8ab98);
  K.box('stone', -4.7, 20.7, -8.2, 9.4, 0.6, 8.4, 0xa89c8a); railingAt(-3.2, 3.2, 15.7, -0.3);
  function railingAt(a, b, y, z) { railing(a, b, y, z, 1.0, 0x4a3a26); }
  K.lathe('metal', 0, 21.3, -4, [[4.5, 0], [4.35, 0.9], [3.6, 2.2], [2.2, 3.3], [0.9, 4.1], [0.55, 4.6], [0.5, 5.6], [0.7, 5.7], [0.04, 7.4]], 16, 0x5c8a7a);
  K.lathe('metal', 0, 16.6, -4, [[1.25, 0], [1.15, 0.25], [0.8, 1.2], [0.6, 1.7], [0.2, 1.95]], 16, 0xa8803a); K.cyl('wood', 0, 18.5, -4, 0.12, 2.3, 6, 0x4a3a2c);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 16), glow.clone()); patch(beacon.material); beacon.material.color.setRGB(0.12, 0.08, 0.05); beacon.position.set(0, TERRACE_Y + 19.6, -46.4); scene.add(beacon);

  // ---------------------------------------------------------------- the Lantern Tree in Lamp Court
  K.frame(-5.5, 0, -4);
  K.lathe('stone', 0, 0, 0, [[1.75, 0], [1.75, 0.42], [1.6, 0.46], [1.55, 0.46], [1.5, 0.3], [0.8, 0.3], [0.6, 0.9], [0.42, 1.1], [0.3, 1.15]], 20, 0xb4a896); solid(-1.65, -1.65, 3.3, 3.3, 0.5);
  { const twist = a => { const p = []; for (let i = 0; i <= 14; i++) { const t = i / 14, q = a + t * 2.6; p.push([Math.cos(q) * 0.15 * (1 - t * 0.5), 1.0 + t * 5.4, Math.sin(q) * 0.15 * (1 - t * 0.5)]); } return p; }; for (let i = 0; i < 5; i++) K.tube('metal', twist(i * 1.257), 0.085, 6, 0x4a4038);
    for (let i = 0; i < 11; i++) { const a = i * 2.4, h = 3.5 + i * 0.27, L = 2.3 - i * 0.1, p = []; for (let j = 0; j <= 7; j++) { const t = j / 7; p.push([Math.cos(a + t * 0.5) * L * t, h + Math.sin(t * 2.2) * 0.8, Math.sin(a + t * 0.5) * L * t]); } K.tube('metal', p, 0.035, 5, 0x4a4038); const e = p[7], m = p[4], c = r.pick([AMBER, AMBER, GOLD, ROSE]); K.tube('metal', [e, [e[0], e[1] - 0.35, e[2]]], 0.006, 3, 0x111111); lantern(e[0], e[1] - 0.62, e[2], 0.25, c, i % 2 ? 1.0 : 0, 1.2); K.tube('metal', [m, [m[0], m[1] - 0.25, m[2]]], 0.006, 3, 0x111111); lantern(m[0], m[1] - 0.45, m[2], 0.15, c, 0); } }
  lamp(0, 3.4, 0, AMBER, 1.6, 10, 0);

  // ---------------------------------------------------------------- stalls
  const place = (x, z, yaw, f, y = 0) => { K.frame(x, y, z, yaw); f(); };
  const vendors = [], browsers = [];
  function stall(type, w = 3, d = 1.5) {
    const pal = r.pick(CLOTHS), wood = r.pick(WOODS), hB = 2.75, hF = 2.35;
    for (const [x, z, h] of [[-w / 2, -d / 2, hB], [w / 2, -d / 2, hB], [-w / 2, d / 2, hF], [w / 2, d / 2, hF]]) K.box('wood', x - 0.04, 0, z - 0.04, 0.08, h, 0.08, wood, { ao: 0.5 });
    awning(-w / 2 - 0.25, hB + 0.12, -d / 2 - 0.25, w + 0.5, d + 0.75, 0.5, pal);
    // counter, stepped display
    K.box('wood', -w / 2, 0.12, -0.05, w, 0.74, 0.75, wood, { ao: 0.5 }); K.box('wood', -w / 2 - 0.05, 0.86, -0.1, w + 0.1, 0.05, 0.88, wood, { swap: true });
    if (r.chance(0.6)) { const c = r.pick(CLOTHS)[0]; K.sheet('cloth', 16, 3, (u, v) => [-w / 2 + (u) * w, 0.9 - v * 0.62, 0.79 + Math.sin(u * 40) * 0.018 * v], c, (u, v) => v * 0.15, w, 0.6); }
    K.tube('metal', [[-w / 2, hF - 0.12, d / 2], [w / 2, hF - 0.12, d / 2]], 0.012, 4, 0x1c1a18);
    const nl = Math.round(w / 1.1); for (let i = 0; i < nl; i++) { const x = -w / 2 + (i + 0.5) * w / nl; K.tube('metal', [[x, hF - 0.12, d / 2], [x, hF - 0.36, d / 2]], 0.006, 3, 0x111111); K.lathe('metal', x, hF - 0.42, d / 2, [[0.13, -0.02], [0.05, 0.05], [0.02, 0.08]], 8, 0x2c2622); bulb(K.world(x, hF - 0.45, d / 2), 0.05); }
    lamp(0, hF - 0.45, d / 2 + 0.1, 0xffab5c, 1.25, 7.5, 1.1); lamp(0, 1.7, 0.1, 0xffa858, 0.7, 3.5, 0);
    solid(-w / 2 - 0.05, -0.15, w + 0.1, 0.98, 1.2); vendors.push({ p: K.world(r.range(-0.5, 0.5), 0, -0.55), type }); browsers.push(K.world(r.range(-0.7, 0.7), 0, 1.35));
    const top = 0.91, heap = (x, z, rad, c, s = 0.05, layers = 3) => { for (let l = 0; l < layers; l++) { const n = Math.max(1, Math.round((rad - l * s * 0.9) * 2 / (s * 1.75))); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const px = x + (i - (n - 1) / 2) * s * 1.85 + r.range(-0.008, 0.008), pz = z + (j - (n - 1) / 2) * s * 1.85, q = s * r.range(0.88, 1.06); fruit.add(K.world(px, top + 0.07 + s + l * s * 1.4, pz), q, q * 0.94, q, new THREE.Color(c).offsetHSL(r.range(-0.012, 0.012), 0, r.range(-0.05, 0.05)), r() * 6); } } };
    const crate = (x, z, cw, cd) => { for (const [a, b, e, f] of [[x - cw / 2, z - cd / 2, cw, 0.02], [x - cw / 2, z + cd / 2, cw, 0.02], [x - cw / 2, z - cd / 2, 0.02, cd], [x + cw / 2, z - cd / 2, 0.02, cd]]) K.box('wood', a, top, b, e, 0.12, f, 0x9a7650, { swap: true }); };
    if (type === 'fruit') { const cs = [0xc8641c, 0x9c2a1c, 0xc79a2a, 0x5f7a2c, 0x6a2c4a, 0xb8863a], n = Math.floor(w / 0.6); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; for (const z of [0.12, 0.54]) { crate(x, z, 0.5, 0.36); heap(x, z, 0.19, r.pick(cs), r.range(0.042, 0.06), 2); } } }
    else if (type === 'spice') { const n = Math.floor(w / 0.42); for (let i = 0; i < n; i++) for (const z of [0.1, 0.5]) { const x = -w / 2 + (i + 0.5) * w / n; K.lathe('metal', x, top, z, [[0.1, 0], [0.17, 0.1], [0.18, 0.11]], 12, 0x9a7440); K.lathe('plain', x, top + 0.09, z, [[0.165, 0], [0.1, 0.07], [0.01, 0.16]], 12, r.pick([0xb8621c, 0x9c2a14, 0xc79a2c, 0x6a4a2a, 0x7a8a3a, 0xa8402c, 0xd0b070])); } }
    else if (type === 'cook') {
      for (const x of [-w / 4, w / 4]) { K.lathe('metal', x, top, 0.32, [[0.26, 0], [0.3, 0.05], [0.3, 0.3], [0.33, 0.32], [0.33, 0.34], [0.29, 0.34], [0.28, 0.28], [0.01, 0.28]], 16, 0x6a6660); smoke.push({ p: K.world(x, top + 0.45, 0.32), k: 0 }); }
      for (let i = 0; i < 5; i++) K.lathe('plain', -0.35 + (i % 3) * 0.2, top + (i > 2 ? 0.06 : 0), 0.55, [[0.05, 0], [0.09, 0.06], [0.085, 0.06], [0.03, 0.015]], 10, 0xc4b49a);
      for (let i = 0; i < 6; i++) K.tube('plain', [[-w / 2 + 0.25 + i * 0.13, hF - 0.14, d / 2 - 0.2], [-w / 2 + 0.26 + i * 0.13, hF - 0.6, d / 2 - 0.2]], 0.035, 6, 0x7a2e18);
      K.sheet('plain', 1, 1, (u, v) => [w / 4 - 0.2 + u * 0.4, 0.3 + v * 0.35, 0.72], 0x1a0f0a); lamp(w / 4, 0.75, 0.95, 0xff6a24, 0.7, 4, 0);
    } else if (type === 'lamps') {
      for (let i = 0; i < 13; i++) { const x = r.range(-w / 2 + 0.2, w / 2 - 0.2), z = r.range(-0.2, d / 2 + 0.3), y = r.range(1.55, 2.2), s = r.range(0.1, 0.19); K.tube('metal', [[x, y + s, z], [x, hF + 0.1, z]], 0.005, 3, 0x111111); lantern(x, y, z, s, r.pick([AMBER, ROSE, GOLD, PALE, TEAL]), i % 5 ? 0 : 0.7, r.range(0.9, 1.5)); }
      for (let i = 0; i < 6; i++) lantern(-w / 2 + 0.25 + i * (w - 0.5) / 5, top + 0.16, 0.35, 0.13, r.pick([AMBER, ROSE, GOLD]), 0, 1.2);
    } else if (type === 'cloth') {
      for (let i = 0; i < 9; i++) { const y = top + 0.07 + (i / 5 | 0) * 0.13, z = 0.02 + (i % 5) * 0.15; K.push(-w / 2 + 0.3, y, z, 0, 0, -Math.PI / 2); K.cyl('cloth', 0, 0, 0, 0.07, w * r.range(0.35, 0.8), 9, r.pick([0x8a2e2a, 0x2c5a62, 0xb07a30, 0x5a3a62, 0x54683c, 0xb8a47c])); K.pop(); }
      for (let i = 0; i < 4; i++) { const x = -w / 2 + 0.2 + i * (w - 0.4) / 4, c = r.pick([0x8a2e2a, 0x2c5a62, 0xb07a30, 0x5a3a62]); K.sheet('cloth', 6, 5, (u, v) => [x + u * 0.55, hB - 0.1 - v * 1.25, -d / 2 + 0.06 + Math.sin(u * 14) * 0.03], c, (u, v) => v * 0.25, 0.5, 1.2); }
    } else if (type === 'pots') { for (let i = 0; i < 15; i++) { const x = -w / 2 + 0.2 + (i % 8) * (w - 0.4) / 7, z = i < 8 ? 0.1 : 0.5, s = r.range(0.7, 1.25); K.lathe('plain', x, top, z, [[0.06 * s, 0], [0.11 * s, 0.09 * s], [0.10 * s, 0.17 * s], [0.045 * s, 0.23 * s], [0.06 * s, 0.27 * s], [0.05 * s, 0.27 * s], [0.03 * s, 0.2 * s]], 12, r.pick([0x8a4a30, 0x3c5a5c, 0xb09a78, 0x5a3a2a, 0x9a7a3a])); } }
    else { for (let i = 0; i < 26; i++) { const h = r.range(0.14, 0.26), x = -w / 2 + 0.15 + (i % 13) * (w - 0.3) / 12.5, z = i < 13 ? 0.08 : 0.44; if (r.chance(0.75)) K.box('plain', x, top, z, 0.05 + r() * 0.06, h, 0.2, r.pick([0x5a2a20, 0x2c4038, 0x6a5430, 0x2c3448, 0x8a7654]), {}); else K.box('metal', x, top, z, 0.12, 0.1, 0.12, 0xa07c3c); } }
    // clutter beside and beneath
    for (let i = r.int(1, 2); i--;) { const x = r.pick([-w / 2 - 0.42, w / 2 + 0.42]); box(x, -0.1 + r() * 0.3, r.range(0.42, 0.55)); }
  }
  function box(x, z, s) { K.push(x, 0, z, r.range(-0.3, 0.3)); K.box('wood', -s / 2, 0, -s / 2, s, s * 0.8, s, 0x8a6848, { ao: 0.5 }); for (const y of [0.03, s * 0.8 - 0.1]) { K.box('wood', -s / 2 - 0.015, y, -s / 2 - 0.015, s + 0.03, 0.07, s + 0.03, 0x74563c, { swap: true }); } K.pop(); solid(x - s / 2, z - s / 2, s, s, s * 0.8); }
  function barrel(x, z, s = 1) { K.lathe('wood', x, 0, z, [[0.25 * s, 0, 0.5], [0.31 * s, 0.2 * s], [0.33 * s, 0.42 * s], [0.31 * s, 0.65 * s], [0.26 * s, 0.85 * s], [0.24 * s, 0.85 * s], [0.23 * s, 0.8 * s], [0.01, 0.8 * s]], 14, 0x7a5a3e); for (const y of [0.13, 0.3, 0.56, 0.72]) K.lathe('metal', x, y * s, z, [[(0.297 + (y > 0.2 && y < 0.6 ? 0.03 : 0)) * s, 0], [(0.302 + (y > 0.2 && y < 0.6 ? 0.03 : 0)) * s, 0.045 * s]], 14, 0x35302c); solid(x - 0.3 * s, z - 0.3 * s, 0.6 * s, 0.6 * s, 0.85); }
  function sacks(x, z, n) { for (let i = 0; i < n; i++) { const a = x + (i % 2) * 0.42, b = z + (i >> 1) * 0.35; K.lathe('cloth', a, 0, b, [[0.16, 0, 0.5], [0.23, 0.12], [0.24, 0.3], [0.19, 0.48], [0.1, 0.56], [0.15, 0.64]], 10, r.pick([0x9a8464, 0x8a7454, 0xa89070])); } solid(x - 0.22, z - 0.22, 0.85, 0.3 + (n >> 1) * 0.3, 0.6); }
  function cart(x, z, yaw) {
    K.push(x, 0, z, yaw); K.box('wood', -0.55, 0.55, -1, 1.1, 0.08, 2, 0x7a5a40); for (const s of [-1, 1]) { K.box('wood', s * 0.55 - 0.03, 0.6, -1, 0.06, 0.32, 2, 0x6a4a34); K.tube('wood', [[s * 0.45, 0.6, 1], [s * 0.4, 0.75, 1.9]], 0.03, 5, 0x6a4a34);
      const p = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.2832; p.push([s * 0.66, 0.46 + Math.sin(a) * 0.46, Math.cos(a) * 0.46 - 0.2]); } K.tube('wood', p, 0.035, 5, 0x4a3426); for (let i = 0; i < 8; i++) { const a = i * 0.785; K.tube('wood', [[s * 0.66, 0.46, -0.2], [s * 0.66, 0.46 + Math.sin(a) * 0.45, -0.2 + Math.cos(a) * 0.45]], 0.016, 4, 0x4a3426); } }
    for (let i = 0; i < 5; i++) K.lathe('cloth', r.range(-0.25, 0.25), 0.63, -0.75 + i * 0.36, [[0.17, 0, 0.6], [0.24, 0.12], [0.22, 0.32], [0.1, 0.42]], 9, r.pick([0x9a8464, 0x7a6448]));
    K.pop(); const c = K.world(x, 0, z), s = Math.abs(Math.sin(yaw)) > 0.7; const a = s ? 1.1 : 0.75, b = s ? 0.75 : 1.1; addCollider({ x0: c.x - a, x1: c.x + a, z0: c.z - b, z1: c.z + b, y0: c.y, y1: c.y + 1, cam: false });
  }
  const types = ['fruit', 'lamps', 'cook', 'cloth', 'spice', 'pots', 'fruit', 'books', 'cook', 'lamps', 'cloth', 'fruit'];
  let ti = 0;
  for (const z of [51.5, 45.4, 33.4, 27.6, 21.2, 15.2]) { place(-4.55, z, E, () => stall(types[ti++ % 12], 3.1, 1.4)); }
  for (const z of [49.8, 43.6, 36.8, 21.4, 14.6]) { place(4.55, z, W, () => stall(types[ti++ % 12], 3.1, 1.4)); }
  place(-12.8, 2.5, E, () => stall('cook', 3, 1.4)); place(-10, -15.6, 0, () => stall('fruit', 3.4, 1.4)); place(10.5, -15.6, 0, () => stall('lamps', 3.4, 1.4)); place(10.6, 7.6, Math.PI, () => stall('spice', 3.2, 1.4)); place(-10.8, 7.7, Math.PI, () => stall('books', 3.2, 1.4));
  place(6.5, -5.5, W, () => stall('cloth', 3, 1.5)); place(9.8, -5.5, E, () => stall('pots', 3, 1.5)); place(-20, 4.1, Math.PI, () => stall('fruit', 3, 1.3)); place(-9.4, -31, E, () => stall('books', 2.8, 1.3), 3); place(9.4, -33, W, () => stall('lamps', 2.8, 1.3), 3);

  // Marrow's post office counter (mission start) and Ilya's lamp shop (mission stop)
  K.frame(-6, 0, 40, E);
  K.box('wood', -1.7, 0, 0.02, 3.4, 1.0, 0.75, 0x35504a, { ao: 0.5 }); K.box('wood', -1.8, 1.0, 0, 3.6, 0.07, 0.95, 0x6a4a34, { swap: true });
  for (const x of [-1.75, 1.65]) K.box('wood', x, 0, 0.6, 0.1, 2.75, 0.1, 0x35504a); K.box('wood', -1.8, 2.75, 0, 3.6, 0.12, 0.9, 0x35504a, { swap: true }); board(0, -1.6, 2.9, 0.72, 3.2);
  for (let i = 0; i < 7; i++) { const s = r.range(0.2, 0.36); K.box('cloth', -1.5 + i * 0.32, 1.07, 0.1, s, s * r.range(0.5, 0.9), s, r.pick([0x9a7a52, 0x8a6a44, 0xb09468])); } bulb(K.world(0.9, 2.3, 0.7), 0.06); lantern(-1.2, 2.25, 0.85, 0.19, AMBER, 1.3); lamp(0.9, 2.3, 0.8, AMBER, 1, 6); solid(-1.8, 0, 3.6, 0.95, 1.1);
  K.frame(36, 0, 14, W);
  K.box('wood', -1.6, 0, 0.02, 3.2, 0.95, 0.6, 0x5e2a20, { ao: 0.5 }); K.box('wood', -1.7, 0.95, 0, 3.4, 0.06, 0.75, 0x6a4a34, { swap: true }); board(1, -1.3, 2.75, 0.62, 2.6);
  for (const x of [-1.6, 1.5]) K.box('wood', x, 0, 0.5, 0.1, 2.7, 0.1, 0x5e2a20); K.box('wood', -1.7, 2.62, 0, 3.4, 0.1, 0.75, 0x5e2a20, { swap: true });
  for (let i = 0; i < 12; i++) lantern(-1.4 + (i % 6) * 0.56, i < 6 ? 2.25 : 1.17, i < 6 ? 0.45 : 0.3, r.range(0.12, 0.18), r.pick([AMBER, GOLD, PALE, ROSE, TEAL]), i % 4 ? 0 : 0.9, r.range(0.9, 1.4)); solid(-1.7, 0, 3.4, 0.75, 1.1);

  // ---------------------------------------------------------------- loose props
  K.frame(0, 0, 0);
  for (const [x, z] of [[-5.5, 48.4], [5.5, 46.8], [5.4, 40.2], [-5.4, 24.4], [15.4, 9.4], [15.3, 8.7], [-15.4, 9.3], [-15.3, -16.8], [35.4, -5.4], [34.8, -5.5], [32, 20.6], [32, 21.3], [35.5, 29.4], [20, -5.5], [26.4, -2.1], [16, 26], [23, 29.5], [-29.2, -13.2], [-28.5, -13.4], [-17, -13.4], [7.4, 29.4]]) barrel(x, z, r.range(0.9, 1.12));
  for (const [x, z, n] of [[-5.5, 30.4, 3], [5.2, 33.7, 2], [14.6, -17.4, 4], [-15.2, 8.3, 2], [32, 8.4, 3], [28.5, -5.4, 2], [12, 29.4, 2], [-24, 5.2, 4]]) sacks(x, z, n);
  for (const [x, z, s] of [[-5.4, 18.2, 0.55], [5.4, 18.3, 0.6], [15.4, 1, 0.6], [15.3, 1.8, 0.5], [35.5, 4, 0.6], [35.4, 24, 0.55], [21, 26, 0.5], [-21, -13.4, 0.6], [-20.2, -13.5, 0.5], [-25.6, -13.4, 0.6], [11.4, -27, 0.6]]) box(x, z, s);
  cart(13.6, 5, 0.1); cart(-23.5, -12.4, E); cart(27.5, 26.3, E);
  // benches round the court
  for (const [x, z, yaw] of [[-1.2, -8, 0.0], [3, 6.8, Math.PI], [-11, -3, E]]) { K.push(x, 0, z, yaw); for (let i = 0; i < 4; i++) K.box('wood', -0.8, 0.44, -0.2 + i * 0.12, 1.6, 0.04, 0.1, 0x7a5a40, { swap: true }); for (const s of [-0.65, 0.6]) K.box('metal', s, 0, -0.18, 0.05, 0.44, 0.42, 0x2a2826); K.pop(); const w = Math.abs(Math.cos(yaw)) > 0.5; addCollider({ x0: x - (w ? 0.8 : 0.25), x1: x + (w ? 0.8 : 0.25), z0: z - (w ? 0.25 : 0.8), z1: z + (w ? 0.25 : 0.8), y0: 0, y1: 0.5, cam: false }); }
  // street lamps
  const post = (x, z, y = 0) => { K.frame(x, y, z); K.lathe('metal', 0, 0, 0, [[0.2, 0], [0.18, 0.25], [0.08, 0.4], [0.06, 1.2], [0.075, 1.25], [0.05, 1.3], [0.04, 3.3]], 10, 0x2c2e2c); K.tube('metal', [[-0.5, 3.1, 0], [-0.25, 3.35, 0], [0, 3.25, 0], [0.25, 3.35, 0], [0.5, 3.1, 0]], 0.02, 5, 0x2c2e2c); for (const s of [-0.5, 0.5]) lantern(s, 2.8, 0, 0.17, GOLD, 0.8, 1.35); solid(-0.12, -0.12, 0.24, 0.24, 3); };
  post(5.2, 3); post(-13.5, -10.5); post(12.8, -10.5); post(-2, -13.5); post(-27.8, -9); post(-27.8, 1.5); post(-6.5, -29.5, 3); post(6.5, -40, 3); post(-7.5, -40, 3);

  // ---------------------------------------------------------------- quay and water
  K.frame(-30, 0, -4);
  K.box('stone', -0.35, -2.2, -10, 0.6, 2.28, 20, 0xa89c8a, { skip: 'b' });
  for (let z = -9; z <= 9.1; z += 2.25) { K.cyl('metal', 0.15, 0.08, z, 0.09, 0.62, 8, 0x262626, 0.07); K.lathe('metal', 0.15, 0.7, z, [[0.1, 0], [0.12, 0.05], [0.02, 0.12]], 8, 0x262626); if (z < 9) { const p = []; for (let i = 0; i <= 8; i++) p.push([0.15, 0.62 - Math.sin(i / 8 * Math.PI) * 0.22, z + 2.25 * i / 8]); K.tube('metal', p, 0.018, 4, 0x1e1e1e); } }
  // moored boats
  const boat = (x, z, yaw, L, c, canopy) => {
    K.frame(x, -0.85, z, yaw); if (L > 5.5) { const mh = 6.2 + r(); K.lathe('wood', 0, 0.3, -L * 0.12, [[0.075, 0], [0.035, mh]], 7, 0x5a4434); K.push(0, mh * 0.62, -L * 0.12, 0, 0.5); K.tube('wood', [[0, 0, -1.9], [0, 0, 2.3]], 0.045, 5, 0x5a4434); K.sheet('cloth', 10, 3, (u, v) => [Math.sin(v * 3.14) * 0.16, -0.05 - v * (0.26 + 0.05 * Math.sin(u * 30)), -1.8 + u * 4], 0x8a7a60, null, 3, 0.4); K.pop(); K.tube('metal', [[0, mh, -L * 0.12], [0, 0.9, L * 0.48]], 0.011, 3, 0x141414); K.tube('metal', [[0, mh, -L * 0.12], [0, 0.9, -L * 0.48]], 0.011, 3, 0x141414); lantern(0, mh * 0.8, -L * 0.12 + 0.24, 0.15, AMBER, 0.8); } const hull = (u, v) => { const t = u * 2 - 1, wd = (1 - Math.pow(Math.abs(t), 2.6)) * 0.95, a = (v - 0.5) * Math.PI; return [Math.sin(a) * wd, 0.15 - Math.cos(a) * 0.6 + Math.pow(Math.abs(t), 3) * 0.55 + 0.5, t * L / 2]; };
    K.sheet('cloth', 18, 10, hull, (u, v) => Math.abs(v - 0.5) > 0.38 ? 0xb09a72 : c, null, 3, 1);
    for (const t of [-0.45, 0, 0.45]) K.box('wood', -0.8, 0.42, t * L / 2, 1.6, 0.06, 0.3, 0x7a5a40, { swap: true });
    if (canopy) { K.sheet('cloth', 10, 8, (u, v) => [Math.cos(v * Math.PI) * -0.95, 0.6 + Math.sin(v * Math.PI) * 1.15, (u - 0.5) * L * 0.42], u => (u * 5 | 0) & 1 ? 0x8a6a42 : 0x7a4a34, null, 2, 2); lantern(0, 1.45, L * 0.26, 0.16, AMBER, 1.0); lantern(0, 1.35, -L * 0.28, 0.14, ROSE, 0.5); } else lantern(0, 1.3, L * 0.4, 0.13, GOLD, 0.6);
  };
  boat(-32.3, -9, 0.06, 6.5, 0x2c4a48, true); boat(-32.1, -1.4, -0.05, 5, 0x5a2a20, false); boat(-34.6, 1.8, 0.4, 6, 0x3a3428, true); boat(-41, -6, 1.2, 7, 0x2c3a44, true); boat(-52, 5, 0.5, 7, 0x44302a, true);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(200, 260), makeWater()); water.rotation.x = -Math.PI / 2; water.position.set(-130, -0.75, -10); scene.add(water);
  // far shore silhouettes with lights
  for (let L = 0; L < 2; L++) for (let i = 0; i < 40; i++) { // two ranks of roofs, stepped back
    const th = -1.62 + i * 0.081 + r() * 0.03, R = (L ? 112 : 86) + r() * 9, h = r.range(3, 8) * (L ? 1.7 : 1) * (r.chance(0.15) ? 1.6 : 1), w = r.range(5, 10); K.frame(-20 - Math.cos(th) * R, -1.2, -4 + Math.sin(th) * R, Math.PI / 2 + th);
    K.box('plain', -w / 2, 0, -4, w, h, 8, 0x2a2622, { skip: 'bd' }); const t = r();
    if (t < 0.55) K.lathe('plain', 0, h, 0, [[w * 0.68, 0], [0.1, r.range(1.2, 3)]], 4, 0x24201e, Math.PI / 4, Math.PI * 2.25);
    else if (t < 0.68) { K.lathe('plain', 0, h, 0, [[w * 0.34, 0], [w * 0.34, 2], [w * 0.36, 2.2], [w * 0.28, 3.6], [w * 0.1, 4.8], [0.12, 5.4], [0.05, 8]], 10, 0x24201e); }
    else if (t < 0.8) K.lathe('plain', 0, 0, 0, [[0.7, 0], [0.45, h + r.range(5, 9)], [0.55, h + 9]], 8, 0x24201e);
    else K.box('plain', -w / 4, h, -1.5, w / 2.4, r.range(1, 3), 3, 0x24201e, { skip: 'b' });
    for (let q = 0; q < 6; q++) if (r.chance(0.6)) bulb(K.world(r.range(-w / 2 + 0.5, w / 2 - 0.5), r.range(0.8, h - 0.6), 4.1), L ? 0.12 : 0.13, r.pick([AMBER, GOLD]), 2.6);
  }

  // ---------------------------------------------------------------- overhead: wires, strings, lanterns
  K.frame(0, 0, 0);
  const cat = (a, b, sag, n = 14) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t), a[2] + (b[2] - a[2]) * t]); } return p; };
  const at = (p, t) => { const x = t * (p.length - 1), i = Math.min(p.length - 2, x | 0), f = x - i; return [0, 1, 2].map(k => p[i][k] + (p[i + 1][k] - p[i][k]) * f); };
  function string(a, b, sag, mode, y0 = 0) {
    K.frame((a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2); const o = [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2], A = a.map((v, i) => v - o[i]), B = b.map((v, i) => v - o[i]), p = cat(A, B, sag); K.tube('metal', p, mode === 'wire' ? 0.012 : 0.010, 3, 0x0d0d0e);
    const len = Math.hypot(...A.map((v, i) => v - B[i]));
    if (mode === 'bulbs') { const n = Math.round(len / 0.75); for (let i = 1; i < n; i++) { const q = at(p, i / n); bulb(K.world(q[0], q[1] - 0.07, q[2]), 0.042, 0xffb468, 4.2); if (i % 5 === 2) lamp(q[0], q[1] - 0.1, q[2], AMBER, 0.55, 7, 0.35); } }
    if (mode === 'paper') { const n = Math.max(2, Math.round(len / 1.9)); for (let i = 1; i < n; i++) { const q = at(p, i / n), s = r.range(0.17, 0.3); K.tube('metal', [q, [q[0], q[1] - 0.18, q[2]]], 0.006, 3, 0x111111); lantern(q[0], q[1] - 0.18 - s * 1.15, q[2], s, r.pick([AMBER, AMBER, ROSE, GOLD, PALE]), i % 2 ? 0.9 : 0.35); } }
    if (mode === 'flags') { const n = Math.round(len / 0.5); for (let i = 0; i < n; i++) { const q = at(p, (i + 0.5) / n), c = r.pick([0x8a3a28, 0xb08a4a, 0x2f5a58, 0xb8a888]); K.sheet('cloth', 1, 2, (u, v) => [q[0] + (B[0] - A[0]) / len * (u - 0.5) * 0.32 * (1 - v * 0.95), q[1] - v * 0.38, q[2] + (B[2] - A[2]) / len * (u - 0.5) * 0.32 * (1 - v * 0.95)], c, (u, v) => v); } }
    if (mode === 'laundry') laundry(A, B, Math.round(len / 0.9));
  }
  let k = 0; for (let z = 12; z < 55; z += 2.7) { const m = ['paper', 'wire', 'bulbs', 'flags', 'wire', 'bulbs'][k++ % 6]; string([-6, r.range(4.6, 6.6), z + r.range(-1, 1)], [6, r.range(4.6, 6.6), z + r.range(-1.5, 1.5)], r.range(0.4, 0.9), m); string([-6, r.range(6.5, 9.5), z + r.range(-2, 2)], [6, r.range(6.5, 9.5), z + r.range(-3, 3)], r.range(0.2, 0.7), 'wire'); }
  for (let i = 0; i < 5; i++) string([-5.6 + i * 2.6, r.range(7.5, 9), 54], [-5 + i * 2.4, r.range(7, 9), 14], 1.2, 'wire');
  for (const [x, y, z] of [[-16, 6.2, 8], [-6, 6.4, 10], [4, 6.6, 10], [16, 6.4, 6], [16, 6.6, -3 - 6], [6, 6.6, -18], [-7, 6.6, -18], [-16, 6.4, -15]]) string([-5.5, 6.4, -4], [x, y, z], 1.0, r.pick(['bulbs', 'paper', 'bulbs']));
  for (let i = 0; i < 9; i++) string([-16, r.range(7, 10), r.range(-17, 9)], [16, r.range(7, 10), r.range(-17, 9)], r.range(0.8, 1.6), 'wire');
  for (let x = 17.5, j = 0; x < 35; x += 2.1) { string([x, r.range(4.2, 6), -6], [x + r.range(-1, 1), r.range(4.2, 6), -1.5], 0.3, ['laundry', 'paper', 'wire', 'flags'][j++ % 4]); string([x, r.range(6, 9), -6], [x + r.range(-2, 2), r.range(6, 9), -1.5], 0.2, 'wire'); }
  for (let z = 0, j = 0; z < 25; z += 2.2) { string([31.5, r.range(4.2, 6), z], [36, r.range(4.2, 6), z + r.range(-1, 1)], 0.3, ['paper', 'laundry', 'bulbs', 'wire'][j++ % 4]); string([31.5, r.range(6, 9), z], [36, r.range(6, 9), z + r.range(-2, 2)], 0.2, 'wire'); }
  for (let x = 8, j = 0; x < 31; x += 2.3) { string([x, r.range(4.2, 6), 25.5], [x + r.range(-1, 1), r.range(4.2, 6), 30], 0.3, ['bulbs', 'laundry', 'paper', 'flags'][j++ % 4]); string([x, r.range(6, 9), 25.5], [x + r.range(-2, 2), r.range(6, 9), 30], 0.2, 'wire'); }
  for (const z of [-28, -32, -36, -40]) string([-12, r.range(7.6, 8.6), z], [12, r.range(7.6, 8.6), z + r.range(-2, 2)], 1.0, z % 8 ? 'bulbs' : 'paper');
  for (const z of [-19.5, -23.5]) string([-5, 7.4, z], [5, 7.4, z], 0.6, 'paper');
  string([-30, 4, -12], [-16, 6, -13], 0.6, 'bulbs'); string([-16, 5.6, 5.5], [-29, 5, 5.4], 0.6, 'paper');

  const statics = K.build(scene, mats, ['cloth']);
  mats.window.name = 'window';
  const parts = [bulbs.build(scene), paper.build(scene), fruit.build(scene, true)];
  return { statics, parts, water, beacon, dial, mats, smoke, vendors, browsers, glow, tris: K.tris };
}
