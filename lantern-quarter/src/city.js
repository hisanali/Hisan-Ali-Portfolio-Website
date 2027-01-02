// Lantern Quarter: facades, roofscape, stalls, wires, quay, tower.
import { tickets } from './textures.js';
import * as THREE from '../vendor/three.module.js';
import { Kit, Instances, chop, flow } from './geo.js';
import { addCollider, FRONT, FRONTAGES, HOUSE as NINE, WICK, rng, shopCollider, SHOPS, SILL, STEPS, TERRACE_Y, WALK } from './layout.js';
import { produce } from './produce.js';
import { seafood, catchMap } from './catch.js';
import { addLamp, lamps, patch, patchWet, makeWater, U, shadeBox, shadeSheet } from './gfx.js';
import { produceGoods } from './stock.js';
import { upstairs } from './upstairs.js';
import { lanternHouse, PANE, ROOF_SOLID, roofTop, threshold, wickDoors, wickView } from './lanternhouse.js';
import { houseDoors, houseView, tenement } from './tenement.js';
import { furnish, makeGlass, makeShops, ORDER, stockShops, TRADES } from './shops.js';
import { Boats } from './boats.js';
import { buildBank, tieUp } from './bank.js';
import { HOUSE } from './windows.js';
import { buildDrowned } from './drowned.js';
import { buildDownmarket } from './downmarket.js';
import { buildLong } from './bridge.js';
import { buildSquare } from './square.js';
import { buildHarbour } from './harbour.js';
import { Rig } from './rig.js';
import { buildPlaces, leafAtlas, turf } from './places.js';

const AMBER = 0xffb36c, GOLD = 0xffcd94, ROSE = 0xff946a, PALE = 0xffe6c4, TEAL = 0x6fd0c0;
const PLASTER = [0xb99b76, 0xa67e5c, 0xc2ac8a, 0x8f8a78, 0x7c8780, 0xa8664a, 0xb58a5a, 0x92796a, 0x6f7d84, 0xc0a27a];
const WOODS = [0x6e4a33, 0x59402f, 0x7d5a3e, 0x4a3a30, 0x3f4a44];
const CLOTHS = [[0x9c3a26, 0xcdb88e], [0x2d5a5a, 0xc9b48a], [0xb5762c, 0x6e2a1c], [0x54603a, 0xc4ae82], [0x7a2f3a, 0xb58a5a], [0x33465e, 0xb9a786], [0xa8895a, 0x8a6a42]];
const PAINT = [0x35504a, 0x4c3226, 0x5e2a20, 0x2e3d4c, 0x59503a];

export function buildCity(scene, T) {
  const K = new Kit(); let r = rng(4242), d2 = rng(1861); // d2 dresses the street without disturbing the architecture
  const std = (t, o = {}) => new THREE.MeshStandardMaterial({ ...(T[t] || T.plain), vertexColors: true, ...o });
  const WHOM = { who: true }; // these take the shadows that people throw by lamplight
  const mats = {
    sett: patchWet(std('sett', { normalScale: new THREE.Vector2(1.2, 1.2) })),
    plaster: patch(std('plaster'), WHOM), brick: patch(std('brick'), WHOM), stone: patch(std('stone', { normalScale: new THREE.Vector2(0.7, 0.7) }), WHOM), wood: patch(std('wood'), WHOM),
    iron: patch(std('iron', { metalness: 0.25, side: THREE.DoubleSide })), tile: patch(std('tile', { side: THREE.DoubleSide })),
    cloth: patch(std('cloth', { side: THREE.DoubleSide }), { key: 'cloth', wind: true, wrap: '0.75' }),
    meat: patch(std('plain', { roughness: 0.36 })), plain: patch(std('plain'), WHOM), metal: patch(std('plain', { metalness: 0.65, roughness: 0.75, side: THREE.DoubleSide })),
    ticket: patch(new THREE.MeshStandardMaterial({ map: tickets(), vertexColors: true, roughness: 0.75, side: THREE.DoubleSide })),
    sign: patch(new THREE.MeshStandardMaterial({ map: T.sign, vertexColors: true, roughness: 0.6, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: T.sign, emissiveIntensity: 0.10 })),
    glass: patch(std('plain', { roughness: 0.32 }), { key: 'glaze' }),
    window: patch(std('plain', { roughness: 0.12 }), HOUSE),
    leaf: patch(new THREE.MeshStandardMaterial({ map: leafAtlas(), vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.62 }), { key: 'leaf', wind: true, amp: '4.0', wrap: '0.8', color: `if (fract(dot(floor(gl_FragCoord.xy), vec2(0.7548777, 0.5698403))) > smoothstep(0.7, 1.7, distance(cameraPosition, vWP))) discard; // thin out leaves at the lens` }),
    turf: patch(new THREE.MeshStandardMaterial({ map: turf(), vertexColors: true, roughness: 0.95 }), { key: 'turf' }),
    roof: patch(std('plain', { roughness: 0.18, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide }), { key: 'roof' }),
  };
  const sphLo = new THREE.IcosahedronGeometry(1, 1);
  const glow = patch(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  // Paper and glass with a flame behind them: hottest straight before the flame, deeper in colour and dimmer where the eye looks along the shell.
  const lit = (key, k) => patch(new THREE.MeshBasicMaterial({ vertexColors: key === 'paper' }), { key, vpars: 'varying vec3 vLN;', pars: 'varying vec3 vLN;', vmain: `{ vec3 n = normal;
        #ifdef USE_INSTANCING
          n = mat3(instanceMatrix)*n;
        #endif
          vLN = mat3(modelMatrix)*n; }`, end: `{ float f = clamp(abs(dot(normalize(vLN), normalize(cameraPosition-vWP))),0.0,1.0), m = max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)); outgoingLight = pow(outgoingLight/max(m,1e-4), vec3(1.0+${k[3]}*(1.0-f*f)))*m*(${k[0]}+${k[1]}*f*f+${k[2]}*pow(f,9.0)); }` });
  const bulbs = new Instances(sphLo, lit('bulb', ['0.20', '0.45', '1.30', '1.20']));
  const crop = {}; { const { geos, rough } = produce(), sea = seafood(); stockShops(produceGoods, { ...geos, ...sea }); for (const k in geos) crop[k] = new Instances(geos[k], patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough[k] ?? 0.7 }), { key: 'crop', wrap: '0.3' })); const wet = patch(new THREE.MeshStandardMaterial({ map: catchMap(), vertexColors: true, roughness: 0.3, side: THREE.DoubleSide }), { key: 'catch', wrap: '0.3' }); for (const k in sea) crop[k] = new Instances(sea[k], wet); }
  const HSL = new THREE.Color(); const tone = (c, a = 0.05, h = 0.014) => HSL.clone().set(c).offsetHSL(d2.range(-h, h), d2.range(-0.06, 0.04), d2.range(-a, a));
  /** A bucket for cut flowers, water in it and its handle let down, and what stands in it. */
  const pail = (x, y, z, s, c) => { K.push(x, y, z); K.lathe('metal', 0, 0, 0, [[0.001, 0.006], [0.066, 0.006], [0.067, 0], [0.071, 0.001], [0.072, 0.012], [0.082, 0.085], [0.0835, 0.088], [0.0835, 0.093], [0.0825, 0.096], [0.0935, 0.182], [0.0975, 0.185], [0.0985, 0.190], [0.0965, 0.194], [0.0915, 0.191], [0.080, 0.095], [0.070, 0.012], [0.001, 0.010]].map(([r, h]) => [r * s, h * s]), 26, c); K.disc('glass', 0, 0.135 * s, 0, 0.0855 * s, 0.001, 0x26332e); const e = [], a = 0.6 + x * 5; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI, v = Math.sin(t), r = Math.cos(t) * 0.099, w = 0.004 + 0.094 * v; e.push([(r * Math.cos(a) + w * Math.sin(a)) * s, (0.172 - 0.020 * Math.pow(v, 0.7)) * s, (-r * Math.sin(a) + w * Math.cos(a)) * s]); } K.tube('metal', e, 0.0022 * s, 6, 0x5a5650); K.pop(); };
  const bucketful = (x, y, z, s, c, yaw) => { if (K.mute) return; for (const [k, dye] of [['posies', c], ['stalks', new THREE.Color(0xffffff)]]) crop[k].add(K.world(x, y, z), s, s, s, dye, [0, yaw + Math.atan2(K.m.elements[8], K.m.elements[0]), 0]); };
  /** One item of produce in the current frame; rot is [pitch, yaw, roll]. */
  const put = (k, x, y, z, s, c = 0xffffff, rot = [d2() * 0.5, d2() * 6.3, d2() * 0.5]) => K.mute ? tone(c) : (K.loose ? { add: (pos, x, y, z, c, ry) => K.loose.push({ k, pos, s: x, c, ry }) } : crop[k]).add(K.world(x, y, z), s, s, s, tone(c), [rot[0], rot[1] + Math.atan2(K.m.elements[8], K.m.elements[0]), rot[2] ?? 0]);
  // paper lantern: ribbed body, vertex-graded glow, dark caps
  const lanternGeo = (() => {
    const k = new Kit(), prof = [], n = 14;
    prof.push([0.001, -1.34, 0.25], [0.055, -1.32, 0.3], [0.03, -1.06, 0.3], [0.05, -1.0, 0.05], [0.28, -0.98, 0.05], [0.30, -0.86, 0.05]);
    for (let i = 0; i <= n; i++) { const t = i / n, a = (t - 0.5) * Math.PI; prof.push([0.34 + 0.66 * Math.pow(Math.cos(a), 0.6) * (i % 2 ? 0.965 : 1), -0.84 + t * 1.68, (0.55 + 0.65 * Math.cos(a - 0.35)) * (i % 2 ? 0.75 : 1)]); }
    prof.push([0.30, 0.86, 0.05], [0.28, 0.98, 0.05], [0.05, 1.01, 0.05], [0.035, 1.12, 0.05], [0.001, 1.13, 0.05]);
    k.lathe('plain', 0, 0, 0, prof, 26, 0xffffff); const b = [...k.b.values()][0], g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); return g;
  })();
  const paper = new Instances(lanternGeo, lit('paper', ['0.26', '0.44', '0.62', '1.15']));
  const rig = new Rig(K); let quiet = false; // quiet: a line that found no wall is left out, but its draws are still made
  const TAU = Math.PI * 2, smoke = [], E = Math.PI / 2, W = -Math.PI / 2; // E, W: yaw facing +x, -x

  const bulb = (p, s = 0.05, c = AMBER, b = 5) => { if (!quiet) bulbs.add(p, s, s * 1.18, s, c, 0, b); };
  /** The cord a lantern of this size hangs by, from its top up to y1. */
  const cord = (x, y, z, s, y1, sy = 1.15) => K.tube('metal', [[x, y + s * sy * 1.06, z], [x, y1, z]], 0.006, 4, 0x15120f);
  /** A lit fitting in the current frame. */
  const lamp = (x, y, z, c = AMBER, pow = 1, rad = 8, halo = 1) => { const p = K.world(x, y, z); if (!quiet) addLamp(p.x, p.y, p.z, c, pow, rad, halo); return p; };
  const lantern = (x, y, z, s = 0.2, c = AMBER, light = 0.6, sy = 1.15) => { const p = K.world(x, y, z), turn = r() * 6; if (quiet) return p; if (p.y > 2.8) rig.lump(p.x, p.y, p.z, s * 1.05, s * sy * 1.3); paper.add(p, s, s * sy, s, c, turn, 1.55); if (light) addLamp(p.x, p.y, p.z, c, light, 6.5 + Math.min(4.5, Math.max(0, light - 0.6) * 6), 0.7 + s); return p; };

  // ---------------------------------------------------------------- windows
  function glass(x, y, w, h, z, lit) {
    if (lit && !K.mute && !quiet) { const p = K.world(x + w / 2, y + h * 0.45, z + 0.62); if (p.y < 9) addLamp(p.x, p.y, p.z, GOLD, Math.min(0.34, w * h * 0.20), 4.2, 0); } // what falls out of a lit window on the sill, the wall and the stones
    const i = lit ? r.int(0, 4) : r.int(5, 7), k = lit ? r.range(0.55, 1) : 0, seed = (i * 0.137 + x * 0.317 + y * 0.533 + K.m.elements[12] * 0.0713 + K.m.elements[14] * 0.0917) % 1, o = Math.round(h * 20) * 8; // the shader furnishes a room behind each pane
    K.quad('window', [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [o, 0, o + w, h], new THREE.Color().setRGB(Math.abs(seed), k, w / 4, THREE.LinearSRGBColorSpace));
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
  /** A window one can see through, from either side: frame, mullion and glazing bars round real panes. */
  function casement(x, y, w, h, z, wood) {
    const c = new THREE.Color(wood).multiplyScalar(1.15), a = z - 0.215, d = 0.055, f = 0.05; for (const [X, Y, u, v] of [[x, y, w, f], [x, y + h - f, w, f], [x, y + f, f, h - 2 * f], [x + w - f, y + f, f, h - 2 * f], [x + w / 2 - 0.03, y + f, 0.06, h - 2 * f]]) K.box('wood', X, Y, a, u, v, d, c, { swap: u > v });
    for (const s of [0, 1]) { const X = x + f + s * (w / 2 - f + 0.03), u = w / 2 - f - 0.03; for (const k of [1 / 3, 2 / 3]) K.box('wood', X, y + h * k - 0.011, a + 0.012, u, 0.022, 0.030, c, { swap: true }); panes.push({ frame: K.m.clone(), x: X, y: y + f, z: z - 0.185, w: u, h: h - 2 * f }); }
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
  const tuft = new THREE.Color(), LEAF = new THREE.Color(0xe6ecd0);
  function plants(x, y, z, w, n) {
    for (let i = 0; i < n; i++) {
      const px = x + r() * w, c = r.pick([0x3d5230, 0x4a6238, 0x2f4429, 0x5b6a3a]), l = r.range(0.2, 0.42), a = r() * 6.3, dx = Math.cos(a) * 0.16, dz = Math.sin(a) * 0.12 + 0.05;
      // a tuft cut from the leaf sheet: grasses with flowers, or a trailing leafy clump, tinted by the draw
      const cell = i % 3 ? 3 : 2, W = l * 1.15, h = l * (cell === 3 ? 1.25 : 0.9), cy = Math.cos(a), sy = Math.sin(a) * 0.55, B = K.buf('leaf'), s = B.p.length / 3, u = (cell & 1) * 0.5 + 0.004, v = (cell >> 1) * 0.5 + 0.004, k = 0.492; tuft.set(c).lerp(LEAF, 0.72);
      for (const [q, b, U0, V0] of [[-0.5, 0, u, v + k], [0.5, 0, u + k, v + k], [0.5, 1, u + k, v], [-0.5, 1, u, v]]) K.vert(B, px + q * W * cy + b * dx * 0.7, y - 0.03 + b * h, z + q * W * sy + b * dz * 0.9, sy * 0.4, 0.75, 0.6, U0, V0, tuft.r * (0.5 + b * 0.5), tuft.g * (0.5 + b * 0.5), tuft.b * (0.5 + b * 0.5), b * 0.6);
      B.i.push(s, s + 1, s + 2, s, s + 2, s + 3); K.tris += 2;
    }
  }
  function railing(x0, x1, y, z, h = 0.95, c = 0x2b2a2a) {
    const n = Math.max(2, Math.round((x1 - x0) / 0.16));
    K.box('metal', x0, y + h, z - 0.025, x1 - x0, 0.045, 0.05, c); K.box('metal', x0, y + 0.08, z - 0.015, x1 - x0, 0.03, 0.03, c);
    for (let i = 0; i <= n; i++) K.box('metal', x0 + (x1 - x0) * i / n - 0.008, y, z - 0.008, 0.016, h, 0.016, c, { skip: 'tb' });
  }
  /** style: stripe, plain, patch (mended sailcloth), tin, slat. Weather streaks and fade are in the vertex colours. */
  function awning(x, y, z, w, d, drop, pal, cam = true, style = d2.pick(['stripe', 'stripe', 'wide', 'plain', 'patch', 'patch', 'tin']), post = null) {
    if (!K.mute) { const o = K.world(x, y, z); shadeSheet(o, K.world(x + w, y, z).sub(o), K.world(x, y - drop, z + d).sub(o), style === 'tin' || style === 'slat' ? 0 : 0.16); }
    const dirt = r.range(0.7, 1), sag = d2.range(0.05, 0.14), ph = d2() * 9, n = Math.max(3, Math.round(w / 0.55)), edge = d2.int(0, 2), skew = d2.range(-0.05, 0.05), c = new THREE.Color();
    const f = (u, v) => [x + u * w, y - v * (drop + skew * (u - 0.5)) - Math.sin(v * Math.PI) * sag * (0.6 + 0.4 * Math.sin(u * n * 3.1416) ** 2) - Math.sin(u * 3.1416 * n) ** 2 * 0.045 * v, z + v * d];
    const age = (u, v) => { const k = Math.sin(u * w * 7 + ph) * Math.sin(u * w * 17 + ph * 2); return dirt * (1.02 - 0.34 * Math.max(0, k) * v - 0.22 * v * v - 0.12 * Math.sin(u * 5 + v * 9 + ph) ** 2); };
    if (style === 'tin' || style === 'slat') {
      const m = style === 'tin' ? 'iron' : 'wood', tc = d2.pick([0x9a8c80, 0x7d8a88, 0xa8826a]), e = d2.range(0, 0.12), k = 1 / 2;
      for (const [s0, s1, lift] of [[0, 0.56, 0], [0.5, 1, 0.025]]) for (const q of [1, 0]) { const h = lift - (q ? 0 : 0.007), A = [x - e + (w + e * 2) * s0, y - drop + h, z + d], B = [x - e + (w + e * 2) * s1, y - drop + h, z + d], P = [B[0], y + h, z], Q = [A[0], y + h, z], uv = [s0 * w * k, 0, s1 * w * k, d * k]; q ? K.quad(m, A, B, P, Q, uv, tc, 0.85) : K.quad(m, B, A, Q, P, uv, 0x4a4440); }
      for (let i = 0; i <= 3; i++) { const X = x + 0.06 + i * (w - 0.12) / 3; K.tube('wood', [[X, y - 0.04, z], [X, y - drop - 0.03, z + d]], 0.022, 4, 0x4a3828); }
      K.tube('metal', [[x - e, y - drop + 0.005, z + d], [x + w + e, y - drop + 0.03, z + d]], 0.022, 5, 0x3a322c);
    } else {
      const st = style === 'stripe' ? Math.max(5, Math.round(w / 0.24)) : style === 'wide' ? Math.max(3, Math.round(w / 0.62)) : style === 'patch' ? Math.max(3, Math.round(w / 0.8)) : 1, cols = Math.max(1, Math.round(n * 4 / st));
      const flat = style === 'plain' ? pal[d2.int(0, 1)] : 0, cells = Array.from({ length: st }, (_, i) => style === 'plain' ? flat : style === 'patch' ? (d2.chance(0.6) ? pal[1] : d2.pick([pal[0], 0x8a8270, 0x6f6a5c, 0x7c6a50])) : pal[i & 1]);
      const val = u => edge === 0 ? 0.15 + Math.abs(Math.sin(u * 3.1416 * Math.round(w / 0.36))) * 0.1 : edge === 1 ? 0.2 : 0.09 + 0.05 * Math.sin(u * 40 + ph);
      for (let i = 0; i < st; i++) {
        const a = i / st, b = 1 / st, col = v0 => (u, v) => c.set(cells[i]).multiplyScalar(age(a + (1 - u) * b, v0 + v * (1 - v0))).clone();
        K.sheet('cloth', cols, 6, (u, v) => f(a + (1 - u) * b, v), col(0), (u, v) => v * 0.4, w * b, d);
        K.sheet('cloth', Math.max(2, cols), 2, (u, v) => { const U0 = a + (1 - u) * b, p = f(U0, 1); return [p[0], p[1] - v * val(U0), p[2] + Math.sin(v * 2 + U0 * 30) * 0.018]; }, (u, v) => c.set(cells[i]).multiplyScalar(age(a + (1 - u) * b, 1) * 0.82).clone(), (u, v) => 0.4 + v * 0.6, w * b, 0.3);
      }
      K.tube('metal', [[x, y - drop - 0.02, z + d], [x + w, y - drop - 0.02, z + d]], 0.018, 5, 0x2a2622);
    }
    for (const s of [-1, 1]) { const X = x + w / 2 + s * (w / 2 - 0.05); K.tube('metal', [[X, y - drop, z + d], post ? [s * post[0], y - drop - 0.42, post[1]] : [X, y - drop - 0.35, z - 0.03]], 0.014, 4, 0x2a2622); }
    if (cam) camBox(x, y - drop - 0.15, z, w, drop + 0.2, d);
    return (X, Z) => { const u = (X - x) / w, v = (Z - z) / d; return style === 'tin' || style === 'slat' ? y - drop * v : f(u, v)[1]; }; // how high the roof stands over a point
  }
  function camBox(x, y, z, w, h, d) { const a = K.world(x, y, z), b = K.world(x + w, y + h, z + d); addCollider({ x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z), y0: a.y, y1: b.y, body: false }); }
  function solid(x, z, w, d, h, cam = false, pc = false) { const a = K.world(x, 0, z), b = K.world(x + w, h, z + d); addCollider({ pc, x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z), y0: a.y, y1: b.y, cam }); }
  let nb = 0, nv = 0, ns = 0; const rooms = [], panes = [], plots = [], homes = []; let nine = null, wick = null;
  function board(i, x, y, z, w, own = false) { if (i > 1 && !own) i = 2 + (nb++ * 7) % 30; const h = w / 4, u = (i & 3) / 4, v = 1 - ((i >> 2) + 1) / 16; K.quad('sign', [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [u, v, u + 0.25, v + 0.0625]); K.box('wood', x - 0.04, y - 0.04, z - 0.07, w + 0.08, h + 0.08, 0.06, 0x3a2a20, { swap: true }); }
  function banner(i, x, y, z, h = 1.9) { // hung perpendicular to the wall
    i = (nv++ * 5) % 16; const w = h / 4, u = i / 16; K.tube('metal', [[x, y + h + 0.08, z], [x, y + h + 0.08, z + w + 0.3]], 0.02, 5, 0x222222); K.box('metal', x - 0.04, y + h + 0.01, z - 0.005, 0.08, 0.14, 0.02, 0x222222); for (const Z of [z + 0.28, z + w + 0.12]) K.tube('metal', [[x, y + h + 0.08, Z], [x, y + h + 0.01, Z]], 0.009, 4, 0x222222);
    K.box('wood', x - 0.03, y - 0.03, z + 0.17, 0.05, h + 0.06, w + 0.06, 0x31241c);
    K.quad('sign', [x + 0.021, y, z + 0.2 + w], [x + 0.021, y, z + 0.2], [x + 0.021, y + h, z + 0.2], [x + 0.021, y + h, z + 0.2 + w], [u, 0.25, u + 0.0625, 0.5]);
    K.quad('sign', [x - 0.032, y, z + 0.2], [x - 0.032, y, z + 0.2 + w], [x - 0.032, y + h, z + 0.2 + w], [x - 0.032, y + h, z + 0.2], [u, 0.25, u + 0.0625, 0.5]);
  }
  function wallLamp(x, y, z, pow = 1) {
    K.tube('metal', [[x, y, z], [x, y + 0.22, z + 0.12], [x, y + 0.24, z + 0.4], [x, y + 0.12, z + 0.44]], 0.017, 5, 0x1f1d1c);
    K.box('metal', x - 0.045, y - 0.07, z - 0.025, 0.09, 0.16, 0.035, 0x26221f); K.lathe('metal', x, y - 0.07, z + 0.44, [[0.001, 0], [0.024, 0], [0.03, 0.04], [0.022, 0.09], [0.018, 0.17]], 8, 0x3a3228);
    K.lathe('metal', x, y - 0.24, z + 0.44, [[0.02, 0.36], [0.05, 0.33], [0.17, 0.27], [0.15, 0.26], [0.10, 0.25]].reverse(), 8, 0x26221f);
    K.lathe('metal', x, y - 0.32, z + 0.44, [[0.02, 0], [0.09, 0.02], [0.09, 0.05]], 8, 0x26221f);
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78; K.tube('metal', [[x + Math.cos(a) * 0.085, y - 0.28, z + 0.44 + Math.sin(a) * 0.085], [x + Math.cos(a) * 0.11, y + 0.025, z + 0.44 + Math.sin(a) * 0.11]], 0.007, 3, 0x26221f); }
    const p = K.world(x, y - 0.13, z + 0.44); bulbs.add(p, 0.065, 0.1, 0.065, 0xffb060, 0, 5); addLamp(p.x, p.y, p.z, AMBER, pow, 8, 1);
  }

  // ---------------------------------------------------------------- one building
  function building(w, floors, kind, yaw, { pass = null, D = 7, noShop = false, tuck = 0, flats = false, bare = [0, 0] } = {}) {
    const S = { mat: r.pick(['plaster', 'plaster', 'plaster', 'brick', 'plaster', 'wood']), col: r.pick(PLASTER), wood: r.pick(WOODS), paint: r.pick(PAINT) };
    if (S.mat === 'brick') S.col = r.pick([0xb8a090, 0xa88c80, 0xc4a890]); if (S.mat === 'wood') S.col = r.pick([0x8a6a50, 0x6f6458, 0x7a5540]);
    const GH = 3.35 + r() * 0.3, FH = 2.85, uo = r() * 6, top = GH + (floors - 1) * FH;
    const jet = kind === 'terr' ? 0.1 : r.pick(kind === 'lane' ? [0.15, 0.4, 0.55] : [0, 0.3, 0.5, 0.7]);
    const trader = kind === 'market' || kind === 'court' || kind === 'quay';
    // ---- ground floor
    const tall = flats ? { frame: K.m.clone(), GH, jet, wins: [[], []], wood: S.wood, paint: S.paint } : null, roofed = flats === WICK, N = flats || NINE; if (roofed) wick = tall; else if (tall) nine = tall; const real = f => home ? f === 1 : tall ? f < 3 : false; /* floors whose windows look into real rooms */
    let name = null, out = null, home = null; /* the shop's board, whatever juts out over it, and the rooms upstairs if one can go up */ const shop = r.chance(trader ? 0.8 : 0.3) && w > 3.6 && !noShop, holes = [], gm = S.mat === 'wood' ? 'brick' : r.chance(0.3) ? 'stone' : S.mat, gc = gm === S.mat ? S.col : 0xa89a88;
    if (shop) {
      let sw = Math.min(w - 1.0, r.range(2.8, 4.4)), sx = r.range(0.4, w - sw - 0.4); const i = r.int(0, 3), sh = 2.3, plot = K.world(0, 0, 0), walk = SHOPS.find(s => Math.hypot(plot.x - s.ox, plot.z - s.oz) < 0.3) || null;
      const cells = Math.max(1, Math.round(sw / 2.2)), at = K.world(0, 0, 0), own = walk && (walk.key === 'post' || walk.key === 'lamps') ? null : ORDER[ns++ % ORDER.length], id = walk ? walk.id : own;
      { // the street dressing after this point was laid out from these draws; keep them in step
        const skip = n => { while (n--) d2(); }; skip(cells + 1); for (let x = sx + 0.18; x < sx + sw - 0.12; x += d2.range(0.17, 0.4)) if (d2.chance(0.8)) skip(8); skip(cells * 2); for (let q = 0; q < cells; q++) r(); }
      if (walk) [sx, sw] = walk.win; holes.push({ x: sx, w: sw, y: 0.45, h: sh, deep: walk ? FRONT : 0.5 });
      const dx = walk ? walk.door : sx > 1.5 ? sx - 1.25 : sx + sw + 0.35, hasDoor = dx > 0.15 && dx + 0.95 < w, win = { x: sx, y: 0.45, w: sw, h: sh }, q = rng(911 + rooms.length * 37), bar = new THREE.Color(S.paint).multiplyScalar(1.3), nb = Math.max(2, Math.round(sw / 1.15));
      const room = furnish(id, w, GH, win, hasDoor ? dx : null, q, walk); room.frame = K.m.clone(); room.plan = [sx, sw, dx, hasDoor]; if (walk) { room.walk = walk; room.paint = S.paint; room.trim = S.wood; if (walk.up) home = { s: walk, frame: K.m.clone(), GH, jet, FH, wins: [], wood: S.wood, paint: S.paint }; } rooms.push(room); if (room.steam) smoke.push({ p: room.steam.clone().applyMatrix4(K.m), k: 0 });
      for (let q = 1; q < nb; q++) K.box('wood', sx + q * sw / nb - 0.017, 0.45, -0.2, 0.034, sh, 0.05, bar); K.box('wood', sx, 0.45 + sh * 0.79, -0.195, sw, 0.034, 0.045, bar, { swap: true });
      for (const [x, y, u, v] of [[sx, 0.45, sw, 0.05], [sx, 0.45 + sh - 0.05, sw, 0.05], [sx, 0.45, 0.05, sh], [sx + sw - 0.05, 0.45, 0.05, sh]]) K.box('wood', x, y, -0.21, u, v, 0.07, bar, { swap: u > v });
      panes.push({ frame: K.m.clone(), x: sx + 0.04, y: 0.49, z: -0.185, w: sw - 0.08, h: sh - 0.08 });
      K.box('wood', sx - 0.12, 0, 0, sw + 0.24, 0.45, 0.10, S.paint, { ao: 0.5 }); K.box('wood', sx - 0.14, 0.42, -0.3, sw + 0.28, 0.07, 0.52, S.wood, { swap: true });
      for (const X of [sx - 0.14, sx + sw]) K.box('wood', X, 0, 0, 0.14, 0.45 + sh + 0.1, 0.12, S.paint, { ao: 0.5 });
      K.box('wood', sx - 0.2, 0.45 + sh, 0, sw + 0.4, 0.16, 0.16, S.paint, { swap: true });
      lamp(sx + sw / 2, 1.9, 0.5, 0xffa65a, 0.75, 6.5, 0);
      if (r.chance(0.75)) r.int(2, 7); name = { i: walk?.sign ?? TRADES[id].sign, x: sx + sw / 2, y: 0.45 + sh + 0.2, shade: false };
      if (r.chance(kind === 'lane' ? 0.4 : 0.55)) name.shade = true, awning(sx - 0.15, GH + (home && jet ? -0.36 : 0.1), 0.02, sw + 0.3, r.range(0.9, 1.35), home && jet ? 0.38 : 0.55, r.pick(CLOTHS));
      if (walk) { holes.push({ x: dx, w: walk.dw, y: 0, h: 2.2, deep: FRONT }); K.box('stone', dx, -0.02, -FRONT - 0.02, walk.dw, 0.02 + SILL, FRONT + 0.05, 0x8a8276); K.box('wood', dx - 0.1, 2.2, 0, 1.15, 0.14, 0.1, S.wood, { swap: true }); for (const X of [dx - 0.1, dx + walk.dw]) K.box('wood', X, 0, 0, 0.1, 2.2, 0.06, S.paint, { ao: 0.5 }); } // its leaf is hung by doors.js
      else if (hasDoor) door(dx, true);
    } else {
      const kept = lamps.length; if (pass || tall) K.mute = true; // the old ground floor is rehearsed so later draws stay the same
      const dx = r.range(0.4, Math.max(0.5, w - 1.6)); door(dx); 
      let x = dx + 1.7; while (x + 1.1 < w) { const lit = r.chance(0.5); holes.push({ x, w: 1.0, y: 1.0, h: 1.45 }); glass(x, 1.0, 1.0, 1.45, -0.2, lit); windowDress(x, 1.0, 1.0, 1.45, 0, S.wood, S); if (lit) lamp(x + 0.5, 1.8, 0.7, 0xffa050, 0.3, 4.5, 0); x += r.range(1.8, 2.6); }
      if (dx > 2.0) { holes.push({ x: dx - 1.5, w: 0.9, y: 1.1, h: 1.3 }); glass(dx - 1.5, 1.1, 0.9, 1.3, -0.2, false); }
      if (tall) { K.mute = false; lamps.length = kept; holes.length = 0; holes.push({ x: N.door, w: N.dw, y: 0, h: 2.2, deep: FRONT }); const dx = N.door, e = N.dw; K.box('stone', dx, -0.02, -FRONT - 0.02, e, 0.02 + SILL, FRONT + 0.05, 0x8a8276); K.box('wood', dx - 0.1, 2.2, 0, e + 0.2, 0.14, 0.1, S.wood, { swap: true }); for (const X of [dx - 0.1, dx + e]) K.box('wood', X, 0, 0, 0.1, 2.2, 0.06, S.paint, { ao: 0.5 });
        if (roofed) { // the kitchen window, with its own stone sill and frame
          const { x, y, w: W, h: H } = PANE; wallLamp(1.60, 2.74, 0.02, 1.2); holes.push({ x, w: W, y, h: H, deep: 0.2 }); casement(x, y, W, H, 0, S.wood); K.box('stone', x - 0.09, y - 0.10, -0.12, W + 0.18, 0.10, 0.22, 0x8a8276); K.box('wood', x - 0.10, y + H, -0.02, W + 0.20, 0.13, 0.09, S.wood, { swap: true }); for (const X of [x - 0.10, x + W]) K.box('wood', X, y, 0, 0.10, H, 0.045, S.wood);
        } else wallLamp(1.92, 2.72, 0.02, 1.3); for (const x of roofed ? [] : [2.62, 4.74]) { // the ground-floor rooms are shut up for the night: louvred shutters, barred
          const b = 1.02, W = 1.0, H = 1.46, p = new THREE.Color(S.paint).multiplyScalar(1.25); holes.push({ x, w: W, y: b, h: H }); K.box('plain', x, b, -0.16, W, H, 0.01, 0x0a0806); K.box('stone', x - 0.09, b - 0.10, -0.12, W + 0.18, 0.10, 0.22, 0x8a8276); K.box('wood', x - 0.10, b + H, -0.02, W + 0.20, 0.13, 0.09, S.wood, { swap: true });
          for (const s of [0, 1]) { const X = x + 0.006 + s * W / 2, w = W / 2 - 0.012; for (const e of [0, w - 0.06]) K.box('wood', X + e, b + 0.006, -0.085, 0.06, H - 0.012, 0.035, p, { clean: true }); for (const [y, h] of [[0.006, 0.08], [H / 2 - 0.035, 0.07], [H - 0.086, 0.08]]) K.box('wood', X + 0.06, b + y, -0.085, w - 0.12, h, 0.035, p, { swap: true }); for (const [y0, y1] of [[0.10, H / 2 - 0.045], [H / 2 + 0.05, H - 0.095]]) for (let y = y0; y < y1 - 0.02; y += 0.044) { K.push(X + 0.06, b + y, -0.080, 0, 0.62); K.box('wood', 0, 0, -0.004, w - 0.12, 0.048, 0.008, p, { swap: true }); K.pop(); }
            const hx = s ? x + W - 0.012 : x + 0.012; for (const y of [0.16, H - 0.20]) { K.box('metal', s ? hx - 0.20 : hx, b + y, -0.050, 0.20, 0.034, 0.005, 0x4a4641); K.lathe('metal', hx, b + y - 0.012, -0.046, [[0.001, 0], [0.008, 0.001], [0.008, 0.058], [0.001, 0.059]], 8, 0x4a4641); } }
          K.box('metal', x + 0.16, b + H / 2 - 0.018, -0.042, W - 0.32, 0.036, 0.010, 0x4a4641); for (const e of [0.24, W - 0.24]) K.tube('metal', [[x + e, b + H / 2 - 0.026, -0.050], [x + e, b + H / 2 - 0.024, -0.026], [x + e, b + H / 2 + 0.024, -0.026], [x + e, b + H / 2 + 0.026, -0.050]], 0.005, 6, 0x4a4641); } }
      if (pass) { K.mute = false; lamps.length = kept; holes.length = 0; holes.push({ x: pass[0], w: pass[1] - pass[0], y: 0, h: 2.95 }); }
    }
    /** A house door that is locked, and looks it: a knob over its keyhole, strap hinges, and by turns a padlocked bolt, a knocker, a card on a nail. */
    function shut(x) {
      const q = rng(8837 + Math.round(Math.abs(K.m.elements[12] * 7919 + K.m.elements[14] * 104729 + x * 977))), Z = -0.16, P = -0.135, iron = 0x625d55, brass = 0xa8823e, kx = x + 0.885, n = q.int(0, 3);
      K.push(kx, 1.02, Z, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.030, 0], [0.029, 0.004], [0.011, 0.007], [0.010, 0.028], [0.022, 0.034], [0.028, 0.045], [0.024, 0.056], [0.001, 0.060]], 16, brass); K.pop();
      K.rbox('metal', kx, 0.875, Z + 0.002, 0.034, 0.075, 0.006, 0.002, brass); K.push(kx, 0.915, Z + 0.0052, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.0062, 0], [0.001, 0.0004]], 10, 0x0c0b0a); K.pop(); K.box('metal', kx - 0.0026, 0.893, Z + 0.005, 0.0052, 0.020, 0.0006, 0x0c0b0a);
      for (const y of [0.095, 2.085]) { K.loft('metal', [[x + 0.006, y, Z + 0.003], [x + 0.34, y, Z + 0.003], [x + 0.46, y, Z + 0.003], [x + 0.50, y, Z + 0.003]], [[0.024, 0.0035], [0.015, 0.0035], [0.017, 0.0035], [0.003, 0.002]], 8, iron); K.lathe('metal', x + 0.010, y - 0.035, Z + 0.006, [[0.001, 0], [0.008, 0.001], [0.008, 0.069], [0.001, 0.070]], 10, iron); for (const e of [0.07, 0.19, 0.31, 0.45]) { K.push(x + e, y, Z + 0.006, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.006, 0], [0.005, 0.002], [0.001, 0.003]], 8, iron); K.pop(); } }
      if (n === 1 || n === 3) { // a bolt shot into the jamb, its padlock hanging from the staple
        const y = 1.30; K.rbox('metal', x + 0.845, y - 0.040, Z + 0.003, 0.17, 0.080, 0.006, 0.002, iron); K.push(x + 0.775, y, Z + 0.016, 0, 0, -Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.001, 0], [0.008, 0.001], [0.008, 0.188], [0.001, 0.189]], 12, 0x5c5852); K.pop(); for (const e of [0.800, 0.905]) K.tube('metal', [[x + e, y - 0.017, Z + 0.004], [x + e, y - 0.012, Z + 0.024], [x + e, y, Z + 0.029], [x + e, y + 0.012, Z + 0.024], [x + e, y + 0.017, Z + 0.004]], 0.0045, 7, iron); K.box('metal', x + 0.944, y - 0.030, Z + 0.001, 0.0055, 0.060, 0.034, iron);
        const px = x + 0.855, py = y - 0.064; K.tube('metal', [[px, y, Z + 0.006], [px, y - 0.004, Z + 0.024], [px, y - 0.014, Z + 0.028]], 0.004, 7, iron); K.tube('metal', [[px - 0.015, py, Z + 0.026], [px - 0.015, py + 0.032, Z + 0.026], [px - 0.009, py + 0.045, Z + 0.026], [px, py + 0.050, Z + 0.026], [px + 0.009, py + 0.045, Z + 0.026], [px + 0.015, py + 0.032, Z + 0.026], [px + 0.015, py, Z + 0.026]], 0.0036, 8, 0x8a867c); K.rbox('metal', px, py - 0.046, Z + 0.026, 0.050, 0.048, 0.018, 0.005, brass); K.box('metal', px - 0.002, py - 0.032, Z + 0.0352, 0.004, 0.013, 0.0006, 0x14100c); }
      if (n === 2 || n === 3) { const X = x + 0.475, y = 1.62; K.push(X, y, P, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.026, 0], [0.024, 0.006], [0.010, 0.012], [0.009, 0.020], [0.001, 0.022]], 14, iron); K.pop(); const R = []; for (let i = 0; i <= 20; i++) { const a = i * Math.PI / 10; R.push([X + Math.sin(a) * 0.042, y - 0.040 + Math.cos(a) * 0.045, P + 0.015]); } K.tube('metal', R, 0.0058, 8, iron); K.push(X, y - 0.086, P, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.012, 0], [0.010, 0.006], [0.001, 0.008]], 10, iron); K.pop(); K.rbox('metal', X, 1.032, Z + 0.003, 0.24, 0.062, 0.006, 0.002, brass); K.rbox('metal', X, 1.044, Z + 0.007, 0.19, 0.036, 0.005, 0.002, 0x8a6a32); }
      if (n === 0 || n === 1) { const X = x + 0.475, y = 1.50, s = 0.30, t = q.range(-0.05, 0.05), c = q.chance(0.5) ? 18 : 19, u = (c % 4) / 4 + 0.004, v = 1 - ((c >> 2) + 1) / 5 + 0.006; K.push(X, y + 0.26, P, 0, Math.PI / 2); K.lathe('metal', 0, 0, 0, [[0.003, 0], [0.003, 0.014], [0.006, 0.015], [0.001, 0.017]], 8, iron); K.pop(); K.push(X, y + 0.26, P + 0.010, 0, 0, t); K.tube('wood', [[-s * 0.40, -0.118, 0], [0, 0.003, 0.001], [s * 0.40, -0.118, 0]], 0.0013, 5, 0x8a7454); K.box('plain', -s / 2, -0.118 - s / 2 + 0.008, -0.008, s, s / 2, 0.004, 0xa8977a); K.quad('ticket', [-s / 2, -0.110 - s / 2, -0.0035], [s / 2, -0.110 - s / 2, -0.0035], [s / 2, -0.110, -0.0035], [-s / 2, -0.110, -0.0035], [u, v, u + 0.242, v + 0.188]); K.pop(); }
    }
    function door(x, glazed) {
      if (glazed) { // shop doors: panel below, a real pane above
        const c = new THREE.Color(S.paint).multiplyScalar(1.15); holes.push({ x, w: 0.95, y: 0, h: 2.2 }); K.box('wood', x, 0, -0.22, 0.95, 0.95, 0.055, c, { ao: 0.45 }); K.box('wood', x, 2.08, -0.22, 0.95, 0.12, 0.055, c); for (const X of [x, x + 0.83]) K.box('wood', X, 0.95, -0.22, 0.12, 1.13, 0.055, c); K.box('wood', x + 0.12, 1.66, -0.215, 0.71, 0.03, 0.045, c); K.box('wood', x + 0.14, 0.2, -0.165, 0.67, 0.6, 0.02, c);
        if (!quiet) panes.push({ frame: K.m.clone(), x: x + 0.12, y: 0.95, z: -0.19, w: 0.71, h: 1.13 }); K.lathe('metal', x + 0.88, 1.02, -0.13, [[0.001, -0.03], [0.026, -0.018], [0.03, 0], [0.026, 0.018], [0.001, 0.03]], 10, 0xb08a4a); K.box('stone', x - 0.1, 0, 0, 1.15, 0.12, 0.35, 0x8a8276); K.box('wood', x - 0.1, 2.2, 0, 1.15, 0.14, 0.1, S.wood, { swap: true }); return;
      }
      holes.push({ x, w: 0.95, y: 0, h: 2.2 }); K.box('wood', x, 0, -0.22, 0.95, 2.2, 0.06, S.paint, { ao: 0.45 });
      for (const [a, b] of [[0.2, 0.75], [1.15, 0.85]]) K.rbox('wood', x + 0.475, a, -0.1575, 0.71, b, 0.045, 0.014, S.paint);
      shut(x); K.box('stone', x - 0.1, 0, 0, 1.15, 0.12, 0.35, 0x8a8276);
      K.box('wood', x - 0.1, 2.2, 0, 1.15, 0.14, 0.1, S.wood, { swap: true });
    }
    band(gm, w, 0, GH, 0, gc, holes, uo, 0.42);
    if (r.chance(kind === 'lane' ? 0.75 : 0.45)) wallLamp(r.chance(0.5) ? 0.25 : w - 0.25, 2.75, 0.02, 1.1);
    // ---- jetty beam and brackets
    if (jet) {
      if (home || tall) { K.box('wood', 0, GH - 0.16, -0.05, w, 0.15, jet + 0.09, S.wood, { swap: true }); K.box('wood', 0, GH - 0.01, jet - 0.23, w, 0.07, 0.27, S.wood, { swap: true }); } /* nothing of it comes up through the boards */ else K.box('wood', 0, GH - 0.16, -0.05, w, 0.22, jet + 0.09, S.wood, { swap: true });
      for (let x = 0.15; x < w; x += 0.95) K.box('wood', x, GH - 0.34, -0.02, 0.13, 0.18, jet + 0.02, S.wood);
      if (home || tall) { camBox(0, GH - 0.3, 0, w, 0.3, jet); if (!roofed) camBox(0, GH + (tall ? 2 : 1) * FH - 0.1, 0, w, 14, jet); } else camBox(0, GH - 0.3, 0, w, 14, jet);
    } else K.box('stone', 0, GH - 0.08, 0, w, 0.16, 0.09, 0xa39a8a);
    // ---- upper floors
    const timber = S.mat === 'plaster' && r.chance(0.45), bays = Math.max(1, Math.round(w / 2.15)), bw = w / bays;
    for (let f = 1; f < floors; f++) {
      const y = GH + (f - 1) * FH, H = [], z = jet;
      for (let b = 0; b < bays; b++) {
        if (r.chance(0.1)) continue; const ww = r.range(0.85, 1.1), hh = r.range(1.35, 1.7), x = b * bw + (bw - ww) / 2, lit = r.chance(0.46);
        H.push({ x, w: ww, y: y + 0.85, h: hh }); if (real(f)) { K.mute = true; glass(x, y + 0.85, ww, hh, z - 0.2, lit); K.mute = false; casement(x, y + 0.85, ww, hh, z, S.wood); (home ? home.wins : tall.wins[f - 1]).push({ x, y: 0.85, w: ww, h: hh }); } else glass(x, y + 0.85, ww, hh, z - 0.2, lit); windowDress(x, y + 0.85, ww, hh, z, S.wood, S);
      }
      band(S.mat, w, y, y + FH, z, S.col, H, uo, 0.82);
      if (timber) {
        K.box('wood', 0, y + FH - 0.12, z, w, 0.16, 0.05, S.wood, { swap: true });
        for (let b = 0; b <= bays; b++) K.box('wood', Math.min(w - 0.14, b * bw), y, z, 0.14, FH, 0.045, S.wood);
      } else if (r.chance(0.6)) K.box(S.mat === 'wood' ? 'wood' : 'stone', 0, y + FH - 0.06, z, w, 0.12, 0.08, 0x9a9082);
      // add-ons: balcony or a tin-clad room on struts
      const t = r(); if (home && f === 1) home.t = t; const roomy = kind !== 'lane';
      if (t < 0.24 && w > 3) {
        const bx = r.range(0.1, Math.max(0.2, w - 3)), bl = Math.min(w - 0.2, 2.8), bd = roomy ? 0.95 : 0.6; if (f === 1) out = [bx, bl, bd, 0.3];
        K.box('wood', bx, y + 0.02, z, bl, 0.09, bd, S.wood, { swap: true }); for (const X of [bx + 0.1, bx + bl - 0.2]) { if (pass && f === 1 && X > pass[0] && X < pass[1]) { /* hung from above, so no strut stands before the passage's name */ K.tube('metal', [[X, y + 2.52, z - 0.02], [X, y + 0.1, z + bd - 0.08]], 0.014, 5, 0x1f1d1c); K.box('metal', X - 0.035, y + 2.45, z - 0.005, 0.07, 0.14, 0.02, 0x1f1d1c); } else K.tube('wood', [[X, y - 0.6, f === 1 ? -0.02 : z - 0.02], [X, y + 0.04, z + bd - 0.1]], 0.045, 4, S.wood); }
        railing(bx, bx + bl, y + 0.1, z + bd - 0.04); camBox(bx, y - 0.2, z, bl, 1.3, bd);
        plants(bx + 0.1, y + 0.12, z + bd - 0.2, bl - 0.3, 16); if (r.chance(0.6)) { const X = bx + bl / 2, Z = z + bd - 0.2; lantern(X, y + 2.1, Z, 0.17, r.pick([AMBER, ROSE, GOLD]), 0.55); K.tube('metal', [[X, y + 2.68, z - 0.02], [X, y + 2.72, Z - 0.12], [X, y + 2.66, Z], [X, y + 2.3, Z]], 0.009, 4, 0x1f1d1c); K.box('metal', X - 0.03, y + 2.62, z - 0.005, 0.06, 0.12, 0.05, 0x1f1d1c); }
        if (r.chance(0.6)) { laundry([bx, y + 1.75, z + bd - 0.03], [bx + bl, y + 1.75, z + bd - 0.03], 4); for (const X of [bx, bx + bl]) K.box('metal', X - 0.014, y + 0.08, z + bd - 0.044, 0.028, 1.7, 0.028, 0x2b2a2a); }
      } else if (t < 0.46 && w > 3.2) {
        const bl = r.range(1.8, 2.6), bx = r.range(0.1, w - bl - 0.1), bd = roomy ? r.range(0.8, 1.2) : 0.55, hh = FH - 0.35; if (real(f)) K.mute = true; /* real windows here, so no tin room before them */ else if (f === 1) out = [bx, bl, bd, 0.22];
        const c = r.pick([0xb0a090, 0x8c9a98, 0xa88870]), wy = y + 1.05;
        K.wall('iron', bx, y + 0.1, bx + bl, wy, z + bd, c, uo); K.wall('iron', bx, wy + 1.0, bx + bl, y + hh, z + bd, c, uo); K.wall('iron', bx, wy, bx + 0.35, wy + 1.0, z + bd, c, uo); K.wall('iron', bx + bl - 0.35, wy, bx + bl, wy + 1.0, z + bd, c, uo);
        const lit = r.chance(0.7); for (let q = 0, n = 2, gw = (bl - 0.7) / n; q < n; q++) glass(bx + 0.35 + q * gw, wy, gw, 1.0, z + bd - 0.05, lit); for (const [X, Y, u, v] of [[bx + 0.33, wy - 0.03, bl - 0.66, 0.05], [bx + 0.33, wy + 0.98, bl - 0.66, 0.05], [bx + 0.33, wy, 0.05, 1], [bx + bl / 2 - 0.025, wy, 0.05, 1], [bx + bl - 0.38, wy, 0.05, 1]]) K.box('wood', X, Y, z + bd - 0.055, u, v, 0.085, S.wood, { swap: u > v });
        K.box('iron', bx, y + 0.1, z, bl, hh - 0.1, bd, c, { skip: 'fd' });
        K.quad('iron', [bx - 0.12, y + hh - 0.06, z + bd + 0.22], [bx + bl + 0.12, y + hh - 0.06, z + bd + 0.22], [bx + bl + 0.12, y + hh + 0.32, z], [bx - 0.12, y + hh + 0.32, z], [0, 0, bl / 2, 0.5], 0xa09080);
        for (const X of [bx + 0.1, bx + bl - 0.15]) K.tube('wood', [[X, y - 0.65, f === 1 ? -0.02 : z - 0.02], [X, y + 0.13, z + bd - 0.08]], 0.05, 4, S.wood); if (!K.mute) camBox(bx, y - 0.1, z, bl, hh, bd); K.mute = false;
      }
    }
    if (name) { // where the lettering can be read: on the balcony or tin room above, over the awning, or on the bracket ends, never behind any of them
      const over = out && (name.shade || (name.x + 1.05 > out[0] && name.x - 1.05 < out[0] + out[1])), W = over ? Math.min(2.1, out[1] - 0.12) : 2.1;
      const bx = (over ? Math.min(Math.max(name.x, out[0] + W / 2 + 0.06), out[0] + out[1] - W / 2 - 0.06) : name.x) - W / 2; name.at = [bx - 0.4, bx + W + 0.12]; board(name.i, bx, over ? GH + out[3] : name.shade ? GH + 0.2 : name.y, over ? jet + out[2] + 0.075 : name.shade ? jet + 0.075 : jet ? jet + 0.09 : 0.18, W, true);
    }
    if (home) homes.push(home);
    // ---- sides, roof
    const e0 = tuck > 0.1 ? tuck : 0, el = e0 || -0.1; /* where the lantern-maker's house begins behind this one */ const sideC = new THREE.Color(S.col).multiplyScalar(0.72);
    if (floors > 1) { K.quad(S.mat, [w, GH, 0.03 - D], [e0, GH, 0.03 - D], [e0, top, 0.03 - D], [w, top, 0.03 - D], [0, GH / 3, w / 3, top / 3], sideC); if (bare[0] < top) K.quad(S.mat, [tuck, Math.max(GH, bare[0]), -D], [tuck, Math.max(GH, bare[0]), jet], [tuck, top, jet], [tuck, top, -D], [0, 0, 1.2, 1.4], sideC); if (bare[1] < top) K.quad(S.mat, [w - tuck, Math.max(GH, bare[1]), jet], [w - tuck, Math.max(GH, bare[1]), -D], [w - tuck, top, -D], [w - tuck, top, jet], [0, 0, 1.2, 1.4], sideC); }
    for (const s of [0, 1]) if (bare[s] && jet > 0) { const a = s ? w - tuck : tuck, b = Math.min(top, bare[s]), z = s ? [jet, 0] : [0, jet]; K.quad(S.mat, [a, GH, z[0]], [a, GH, z[1]], [a, b, z[1]], [a, b, z[0]], [0, 0, jet / 3, 1.4], sideC); } // only what juts past the front of the house next to it
    const rt = r(), rc = r.pick([0xd8c4b4, 0xb8a89c, 0xc8a898]), ov = 0.45;
    if (rt < 0.45) { // pitched, eaves to the street
      const ph = r.range(1.4, 2.3), mz = -D / 2;
      const rows = 1; K.quad('tile', [el, top - 0.12, jet + ov], [w + 0.1, top - 0.12, jet + ov], [w + 0.1, top + ph, mz], [el, top + ph, mz], [0, 0, w / 2, 2.2], rc);
      K.quad('tile', [w + 0.1, top, -D], [el, top, -D], [el, top + ph, mz], [w + 0.1, top + ph, mz], [0, 0, w / 2, 2.2], rc);
      K.quad('wood', [-0.1, top - 0.16, jet], [w + 0.1, top - 0.16, jet], [w + 0.1, top - 0.14, jet + ov], [-0.1, top - 0.14, jet + ov], [0, 0, w / 2, 0.2], 0x4a382c);
      K.box('metal', -0.1, top - 0.2, jet + ov - 0.02, w + 0.2, 0.1, 0.1, 0x3a3532);
      for (const X of [0, w]) K.quad(S.mat, X ? [w, top, jet] : [e0, top, -D], X ? [w, top, -D] : [e0, top, jet], [X || e0, top + ph, mz], [X || e0, top + ph, mz], [0, 0, 1, 0.4], sideC);
    } else if (rt < 0.68) { // gable to the street
      const ph = r.range(1.6, 2.6), m = w / 2, z = jet;
      S.gable = ph; K.quad(S.mat, [w, top, 0.03 - D], [0, top, 0.03 - D], [m, top + ph, 0.03 - D], [m, top + ph, 0.03 - D], [0, top / 3, w / 3, (top + ph) / 3], sideC); K.quad(S.mat, [0, top, z], [w, top, z], [m, top + ph, z], [m, top + ph, z], [uo, top / 6, uo + w / 6, (top + ph) / 6], S.col);
      if (w > 4) { K.box('wood', m - 0.45, top + 0.3, z - 0.02, 0.9, 0.95, 0.04, S.wood); glass(m - 0.38, top + 0.36, 0.76, 0.82, z + 0.03, r.chance(0.6)); }
      const s = 0.3, e = 0.25, k = ph / m;
      K.quad('tile', [-e, top - e * k, z + s], [m, top + ph, z + s], [m, top + ph, -D], [-e, top - e * k, -D], [0, 0, 1.6, 3.4], rc); K.quad('tile', [m, top + ph, z + s], [w + e, top - e * k, z + s], [w + e, top - e * k, -D], [m, top + ph, -D], [0, 0, 1.6, 3.4], rc);
      for (const q of [-1, 1]) K.tube('wood', [[q < 0 ? -e : w + e, top - e * k - 0.05, z + s - 0.03], [m, top + ph - 0.05, z + s - 0.03]], 0.07, 4, S.wood);
    } else { // flat with parapet and a shack
      const kept = lamps.length;
      K.box(S.mat === 'wood' ? 'brick' : S.mat, 0, top, jet - 0.2, w, 0.7, 0.2, S.col, { o: uo }); K.box('stone', -0.05, top + 0.7, jet - 0.26, w + 0.1, 0.1, 0.34, 0x9a9184); if (roofed) K.mute = true; /* a roof to walk on is made below; the old one is only rehearsed */ K.wall('plain', 0, top, 0.1, top + 0.1, -1, 0x333333);
      K.quad('plain', [0, top + 0.02, jet], [w, top + 0.02, jet], [w, top + 0.02, -D], [0, top + 0.02, -D], [0, 0, 4, 4], 0x4a4540);
      if (w > 3.4) { const sw = r.range(2, w - 1), sx = r.range(0.2, w - sw - 0.2); K.box('iron', sx, top, -4.2, sw, 2.2, 2.8, 0xa09488); glass(sx + 0.3, top + 0.9, 0.9, 0.9, -1.38, r.chance(0.7)); for (const [X, Y, u, v] of [[0.26, 0.86, 0.98, 0.05], [0.26, 1.79, 0.98, 0.05], [0.26, 0.86, 0.05, 0.98], [1.19, 0.86, 0.05, 0.98], [0.73, 0.86, 0.04, 0.98]]) K.box('wood', sx + X, top + Y, -1.42, u, v, 0.07, S.wood, { swap: u > v }); K.quad('iron', [sx - 0.2, top + 2.15, -1.1], [sx + sw + 0.2, top + 2.15, -1.1], [sx + sw + 0.2, top + 2.6, -4.4], [sx - 0.2, top + 2.6, -4.4], [0, 0, sw / 2, 1.6], 0x8c7a6a); }
      if (r.chance(0.6)) { laundry([0.2, top + 1.9, -0.6], [w - 0.2, top + 2.0, -0.5], 6); for (const [X, Z] of [[0.2, -0.6], [w - 0.2, -0.5]]) K.box('wood', X - 0.03, top, Z - 0.03, 0.06, 2.06, 0.06, 0x4a3a2e); }
      if (roofed) lamps.length = kept;
    }
    const puffs = smoke.length, cx = r.range(0.5, w - 0.9), cz = -r.range(2.2, 4.5), ch = r.range(2.2, 3.6);
    K.box('brick', cx, top, cz, 0.62, ch, 0.62, 0x9c8478); K.box('brick', cx - 0.06, top + ch, cz - 0.06, 0.74, 0.14, 0.74, 0x8a7468);
    for (const q of [0.16, 0.46]) K.cyl('plain', cx + q, top + ch + 0.1, cz + 0.31, 0.09, 0.4, 7, 0x8a4a34, 0.07);
    if (r.chance(0.4) && !quiet) smoke.push({ p: K.world(cx + 0.3, top + ch + 0.6, cz + 0.3), k: 1 });
    if (r.chance(0.3)) { const tx = r.range(0.8, w - 0.8); for (const [a, b] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) K.tube('wood', [[tx + a, top - 0.05, -2 + b], [tx + a * 0.8, top + 2.55, -2 + b * 0.8]], 0.05, 4, 0x4a3a2e); for (const q of [-0.5, 0, 0.5]) K.box('wood', tx - 0.8, top + 2.5, -2.06 + q, 1.6, 0.11, 0.12, 0x4a3a2e, { swap: true }); for (const y of [0.35, 1.05]) K.lathe('metal', tx, top + 2.6 + y, -2, [[0.74, 0], [0.762, 0], [0.762, 0.05], [0.74, 0.05]], 12, 0x35302c); K.cyl('wood', tx, top + 2.6, -2, 0.75, 1.5, 12, 0x7a6450); K.lathe('iron', tx, top + 4.1, -2, [[0.74, -0.02], [0.85, -0.04], [0.02, 0.55]], 12, 0x8a7a6c); }
    if (roofed) { K.mute = false; smoke.length = puffs; const a = r, b = d2; r = rng(8077); d2 = rng(8078); const hang = (x, y, z, s, c, y1) => { const p = K.world(x, y, z); paper.add(p, s, s * 1.15, s, c, x * 9 + z, 1.55); addLamp(p.x, p.y, p.z, c, 0.45, 5.5, 0.6 + s); cord(x, y, z, s, y1); }; hang.bulb = (x, y, z) => bulb(K.world(x, y, z), 0.045); threshold({ K, solid }); roofTop({ K, hang, plants, lamp, smoke, band, W: w, jet, mat: S.mat, col: S.col, wood: S.wood }); r = a; d2 = b; }
    // ---- pipes, cables, blade signs
    for (let n = r.int(1, 3); n--;) { const px = r.pick([0.09, w - 0.09, r.range(0.2, w - 0.2)]); if (Math.min(px, w - px) >= 0.12) continue; K.tube('metal', [[px, GH + 0.05, jet + 0.08], [px, top - 0.4, jet + 0.08], ...(rt < 0.45 ? [[px, top - 0.16, jet + ov + 0.03]] : [[px, top - 0.05, jet + 0.08], [px, top + 0.03, jet - 0.04]])], 0.05, 6, 0x4a3c32); for (let y = GH + 0.6; y < top - 0.5; y += 1.4) K.box('metal', px - 0.07, y, jet - 0.005, 0.14, 0.04, 0.1, 0x35302c); }
    if (jet) K.tube('metal', [[0.09, GH + 0.05, jet + 0.08], [0.09, GH - 0.35, 0.09], [0.09, 0.16, 0.09], [0.09, 0.05, 0.17]], 0.05, 6, 0x4a3c32); if (jet) for (const y of [0.7, 2.2]) K.box('metal', 0.02, y, -0.005, 0.14, 0.04, 0.11, 0x35302c);
    if (r.chance(trader ? 0.6 : 0.45)) { const sy = GH + r.range(0.3, 0.9); banner(r.int(0, 7), r.chance(0.5) ? 0.3 : w - 0.3, sy, jet, kind === 'lane' ? 1.4 : 2); }
    { const y = GH + r.range(0, 0.4), z = jet + (timber ? 0.06 : 0.018), n = Math.max(3, Math.round(w / 1.1)); // three house cables clipped to the wall, through the meter box
      for (let k = 0; k < 3; k++) { const pts = [[0.05, y + 0.2 + k * 0.035, jet - 0.02]]; for (let i = 0; i <= n * 4; i++) pts.push([0.08 + (w - 0.16) * i / n / 4, y + 0.2 + k * 0.035 - Math.abs(Math.sin(i / 4 * Math.PI)) * (0.035 + k * 0.012), z]); pts.push([w - 0.05, y + 0.2 + k * 0.035, jet - 0.02]); K.tube('metal', pts, 0.011, 4, 0x141414); }
      for (let i = 0; i <= n; i++) K.box('metal', 0.065 + (w - 0.16) * i / n, y + 0.18, jet - 0.002, 0.03, 0.115, z - jet + 0.018, 0x4a4844); let mx = w * 0.7; if (name && mx > name.at[0] && mx < name.at[1]) mx = w - name.at[1] > 0.5 ? name.at[1] : Math.max(0.2, name.at[0]); K.box('metal', mx, y - 0.05, jet, 0.28, 0.4, 0.14, 0x3c4442); K.box('metal', mx + 0.03, y + 0.0, jet + 0.14, 0.22, 0.3, 0.008, 0x4a5450); }
    return { top, jet, GH, mat: S.mat, col: S.col, wood: S.wood, gable: S.gable || 0, D };
  }
  function laundry(a, b, n, line = null) {
    const pts = [], sag = 0.12, P = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t], Q = line ? t => at(line, t) : t => at(pts, t);
    if (line) pts.push(...line); else for (let i = 0; i <= 8; i++) pts.push(P(i / 8)); K.tube('cloth', pts, 0.008, 4, 0x2a2a2a);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.15) / n, t1 = (i + 0.55 + r() * 0.35) / n, h = r.range(0.45, 0.95), c = r.pick([0xb8ab96, 0x8a5a44, 0x5a6a72, 0xa89468, 0x7a3c34, 0x9a9a92]), f = r() * 5;
      K.sheet('cloth', 4, 4, (u, v) => { const p = Q(t0 + (t1 - t0) * Math.min(1, u)); return [p[0], p[1] + 0.006 - v * h, p[2] + Math.sin(u * 7 + f) * 0.03 * v]; }, c, (u, v) => v * 0.9, 0.5, h);
    }
  }

  // houses whose ground floor is a covered way through to the new places: plot number -> opening along the front
  const PASS = { 6: [1.58, 4.58], 11: [1.5, 4.5], 35: [0.4, 2.9], 65: [0.8, 3.3] }; const BARE = { 41: [0, 99], 42: [9, 99] }; /* walls that would stand in the rooms of the house on Lamp Court */
  // ---------------------------------------------------------------- frontages
  for (const f of FRONTAGES) {
    const len = Math.hypot(f.bx - f.ax, f.bz - f.az), rx = (f.bx - f.ax) / len, rz = (f.bz - f.az) / len, yaw = Math.atan2(-rz, rx);
    if (f.kind === 'gate') { gate(f, yaw); continue; }
    let x = 0;
    while (x < len - 0.01) {
      const min = f.kind === 'lane' ? 3.4 : 4.2, max = f.kind === 'lane' ? 5.6 : 7.2; let w = Math.min(len - x, r.range(min, max)); if (len - x - w < min * 0.8) w = Math.min(len - x, 8.5) > max * 1.25 ? (len - x) / 2 : len - x;
      K.frame(f.ax + rx * x, f.y, f.az + rz * x, yaw);
      const fl = f.kind === 'lane' ? r.int(3, 4) : f.kind === 'terr' ? r.int(2, 3) : f.kind === 'quay' ? r.int(2, 4) : r.int(3, 4);
      const plot = { x: f.ax + rx * x, z: f.az + rz * x, yaw, w, kind: f.kind, floors: fl, n: plots.length }; plots.push(plot);
      Object.assign(plot, building(w, fl, f.kind, yaw, { pass: PASS[plot.n], D: f.ax === 6 && f.az === 30 ? 6 : 7, tuck: plot.n === 76 ? 0.3 : f.az === -26 && f.bz === -26 ? 0.05 : 0, flats: { 22: NINE, 27: WICK }[plot.n], bare: BARE[plot.n] })); x += w;
    }
  }
  /** A round stone arch standing on y0: wedge stones cut to fit, and, for an open one, the curved underside and the wall that fills its corners. */
  function arch(x, y0, R, wide, n, z1, z0, open = false) {
    const P = (a, q, z) => [x + Math.cos(a) * q, y0 + Math.sin(a) * q, z], TS = [0xc8bca8, 0xb8ac98, 0xc0b4a2, 0xb0a490], g = 0.006 / R;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n + (i ? g : 0), b = Math.PI * (i + 1) / n - (i < n - 1 ? g : 0), key = i === n >> 1, O = R + wide * (key ? 1.3 : i & 1 ? 1.12 : 1), Z = z1 + (key ? 0.05 : 0), c = TS[i * 7 % 4], back = Math.min(-0.05, z1 - 0.15);
      K.quad('stone', P(a, R, Z), P(a, O, Z), P(b, O, Z), P(b, R, Z), [0.1 * i, 0, 0.1 * i + wide / 3, (b - a) * R / 3], c);
      K.quad('stone', P(a, O, Z), P(a, O, back), P(b, O, back), P(b, O, Z), [0, 0, 0.05, (b - a) * O / 3], c);
      K.quad('stone', P(a, R, back), P(a, O, back), P(a, O, Z), P(a, R, Z), [0, 0, wide / 3, 0.05], c, 0.7); K.quad('stone', P(b, O, back), P(b, R, back), P(b, R, Z), P(b, O, Z), [0, 0, wide / 3, 0.05], c, 0.7);
      K.quad('stone', P(a, R, open ? z0 : back), P(a, R, Z), P(b, R, Z), P(b, R, open ? z0 : back), [0, 0, (Z - z0) / 3, (b - a) * R / 3], c, 0.8);
    }
    if (open) for (let i = 0; i < 24; i++) { const S = a => { const c = Math.cos(a), s = Math.sin(a), m = R / Math.max(Math.abs(c), s); return [x + c * m, y0 + s * m, 0]; }, a = Math.PI * i / 24, b = Math.PI * (i + 1) / 24, B = K.buf('stone'), s = B.p.length / 3; tuft.set(0xb0a494); for (const p of [P(a, R + 0.02, 0), S(a), S(b), P(b, R + 0.02, 0)]) K.vert(B, ...p, 0, 0, 1, p[0] / 3, p[1] / 3, tuft.r, tuft.g, tuft.b); B.i.push(s, s + 1, s + 2, s, s + 2, s + 3); K.tris += 2; }
  }
  function gate(f, yaw) { // Saltgate: an archway through a thick wall; its doors are hung by saltgate.js
    K.frame(f.ax, 0, f.az, yaw); const w = 12;
    for (const [x, W] of [[0, 3.4], [8.6, 3.4]]) K.box('stone', x, 0, -4, W, 9, 4, 0xb0a494, { ao: 0.5, skip: 'b' });
    K.box('stone', 3.4, 5.6, -4, 5.2, 3.4, 4, 0xb0a494); K.box('stone', -0.1, 9, -4.1, w + 0.2, 0.5, 4.4, 0x9a9082);
    for (let i = 0; i < 8; i++) K.box('stone', 0.2 + i * 1.55, 9.5, -0.4, 0.8, 0.8, 0.6, 0xa89c8c);
    arch(6, 3.0, 2.6, 0.5, 19, 0.1, -1.2, true); for (const x of [2.9, 8.6]) K.box('stone', x, 0, -0.05, 0.5, 3.0, 0.15, 0xc0b4a2, { ao: 0.6 });
    for (const x of [3.4, 8.42]) K.box('stone', x, 0, -1.32, 0.18, 5.6, 0.14, 0xa89c8c, { ao: 0.6 }); K.box('stone', 3.4, 5.43, -1.32, 5.2, 0.17, 0.14, 0xa89c8c); // the stop the leaves shut against
    K.push(6, 0, -4, Math.PI); arch(0, 3.0, 2.6, 0.44, 19, 0.28, 0, true); for (const x of [-3.06, 2.6]) { K.box('stone', x, 0, 0, 0.46, 3.0, 0.24, 0xc0b4a2, { ao: 0.6, skip: 'k' }); K.box('stone', x - 0.04, 2.86, 0, 0.54, 0.14, 0.31, 0xb8ac98, { skip: 'k' }); } K.pop(); arch(6, 3.0, 2.6, 0.3, 19, -3.86, -4, true); // and the arch on the side towards the square, with its inner face
    wallLamp(2.6, 3.4, 0.02, 1.5); wallLamp(9.4, 3.4, 0.02, 1.5); for (const x of [0.6, 11.4]) wallLamp(x, 5.4, 0.02, 0.9); for (const s of [-1, 1]) { K.push(6 + s * 2.6, 2.75, -0.62, -s * Math.PI / 2); wallLamp(0, 0, 0.0, 1.1); K.pop(); } K.tube('metal', [[6, 5.65, -0.5], [6, 4.62, -0.5]], 0.012, 5, 0x111111); lantern(6, 4.2, -0.5, 0.34, AMBER, 1.6, 1.2); nb++; /* the name over the gate is painted with the other place names, see places.js */
  }
  // ---------------------------------------------------------------- background massing
  const back = (x, z, w, d, h, y = 0) => {
    K.frame(x, y, z); const c = new THREE.Color(r.pick(PLASTER)).multiplyScalar(0.6), m = r.pick(['plaster', 'brick', 'plaster']), lift = SHOPS.some(({ box: b }) => b[0] < x + w / 2 && b[2] > x - w / 2 && b[1] < z + d / 2 && b[3] > z - d / 2) ? 4 : 0; K.box(m, -w / 2, lift, -d / 2, w, h - lift, d, c, { skip: 'b' }); // clear of any shop that runs back underneath
    for (let s = 0; s < 4; s++) {
      K.push(0, 0, 0, s * Math.PI / 2); const W = s & 1 ? d : w, D = s & 1 ? w : d;
      for (let yy = h - 2.6; yy > 7; yy -= 2.9) for (let q = -W / 2 + 0.8; q < W / 2 - 1; q += 1.9) if (r.chance(0.55)) { K.box('wood', q - 0.07, yy - 0.07, D / 2, 1.04, 1.54, 0.05, 0x4a3a30, { skip: 'd' }); glass(q, yy, 0.9, 1.4, D / 2 + 0.06, r.chance(0.42)); }
      K.pop();
    }
    if (r.chance(0.6)) { const p = r.range(1.6, 3); K.lathe('tile', 0, h, 0, [[Math.hypot(w, d) / 2 * 1.04, -0.05], [0.05, p]], 4, 0xb09a8c, Math.PI / 4, Math.PI * 2.25, d / w); }
    else { K.box('iron', -w / 4, h, -d / 4, w / 2, 2.2, d / 2, 0x8c8278); K.tube('metal', [[w / 4, h, 0], [w / 4, h + 4, 0]], 0.04, 4, 0x222222); }
  };
  for (const [x, z, w, d, h] of [[-19, 20, 9, 9, 15], [-18, 33, 8, 11, 18], [-19, 47, 9, 10, 14], [-28, 14, 8, 8, 13], [19, 40, 10, 9, 17], [21, 52, 9, 9, 14], [16, 6 + 11, 7, 6, 15], [24, 12, 7, 9, 18], [45, 0, 8, 12, 16], [46, 16, 8, 12, 19], [45, 32, 9, 10, 15], [22, -16, 9, 9, 17], [34, -17, 10, 9, 14], [-18.4, -24, 9, 8, 14], [-14, -23, 6, 4, 11], [14, -25.5, 6, 0.9, 12], [-17.4, -37, 8, 11, 18], [23, -34, 9, 12, 19], [-14, -54, 9, 9, 17], [14, -55, 9, 9, 15], [-7, 67, 10, 7, 15], [8, 68, 9, 8, 19], [-16.5, 62, 12, 10, 17], [26, 66, 12, 10, 16]]) { K.mute = (x === -19 && z === 20) || (x === -18 && z === 33) || (x === -28 && z === 14) || (x === 19 && z === 40) || (x === 21 && z === 52) || z > 60; back(x, z, w, d, h); K.mute = false; }
  { // what you look down on from the roof over Lamp Court: the long outbuilding the backs share, and a gable across its far end
    const x0 = 16.05, x1 = 31.2, zm = -24.3, top = 8.3, k = 0.42, fall = (z, l) => top - Math.abs(z - zm) * k, rc = 0x8f8078, a = -18, b = -28.4; K.frame(0, 0, 0, 0);
    K.quad('tile', [x0, fall(a), a], [x1, fall(a), a], [x1, top, zm], [x0, top, zm], [0, 0, 5, 2.3], rc); K.quad('tile', [x1, fall(b), b], [x0, fall(b), b], [x0, top, zm], [x1, top, zm], [0, 0, 5, 1.5], rc);
    for (let x = x0; x < x1; x += 0.42) K.tube('tile', [[x, top + 0.02, zm], [Math.min(x1, x + 0.44), top + 0.035, zm]], 0.10, 6, rc);
    for (const [x, z, h, n] of [[20.6, -24.3, 1.5, 3], [26.8, -23.3, 1.7, 2]]) { const w = 0.34 * n + 0.14, y = top - 0.9; K.box('brick', x - 0.28, y, z - w / 2, 0.56, 0.9 + h, w, 0x9a7468); K.box('stone', x - 0.34, y + 0.9 + h, z - w / 2 - 0.06, 0.68, 0.09, w + 0.12, 0x8a8480); for (let i = 0; i < n; i++) K.lathe('tile', x, y + 0.99 + h, z + (i - (n - 1) / 2) * 0.34, [[0.115, 0], [0.095, 0.05], [0.085, 0.34], [0.105, 0.36], [0.105, 0.41], [0.07, 0.41], [0.065, 0.1]], 10, 0xb08470); }
    { const z = -22.3, y = fall(z); K.push(18.9, y, z, 0, Math.atan(k)); K.box('wood', -0.42, -0.04, -0.5, 0.84, 0.13, 1.0, 0x5a5450); K.box('metal', -0.35, 0.09, -0.43, 0.7, 0.012, 0.86, 0x2a323a); for (let i = -1; i < 2; i++) K.box('wood', i * 0.17 - 0.012, 0.10, -0.43, 0.024, 0.02, 0.86, 0x6a625a); K.pop(); } // a skylight, nobody under it
    K.frame(x1, 0, -25, -Math.PI / 2); const W = 5.2, H = 10.4, P = 2.6, m = [0x8d8078, 0x8d8078]; K.wall('plaster', -W, 4, W, H, 0, m[0], 0.3, 0); K.quad('plaster', [-W, H, 0], [W, H, 0], [0, H + P, 0], [0, H + P, 0], [0, H / 3, W * 2 / 3, (H + P) / 3], m[0]);
    for (const q of [-1, 1]) { const e = [q * (W + 0.3), H - 0.15, 0.32], t = [0, H + P, 0.32], e1 = [e[0], e[1], -7], t1 = [0, t[1], -7]; if (q < 0) K.quad('tile', e, t, t1, e1, [0, 0, 1.9, 2.4], rc); else K.quad('tile', t, e, e1, t1, [0, 0, 1.9, 2.4], rc); K.tube('wood', [[e[0], e[1] - 0.06, 0.29], [0, t[1] - 0.06, 0.29]], 0.07, 4, 0x4a3a30); }
    const was = r; r = rng(8079); for (const [x, lit] of [[-2.2, false], [1.3, true]]) { K.box('wood', x - 0.07, 9.23, -0.02, 0.94, 1.24, 0.05, 0x6a5a4c); K.box('stone', x - 0.13, 9.15, 0, 1.06, 0.08, 0.12, 0x8a8480); glass(x, 9.3, 0.8, 1.1, 0.04, lit); } r = was; K.frame(0, 0, 0, 0);
  }

  // ---------------------------------------------------------------- ground
  const pave = (x0, z0, x1, z1, y, c = 0xffffff) => {
    const nx = Math.ceil((x1 - x0) / 13), nz = Math.ceil((z1 - z0) / 13);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, e = z0 + (z1 - z0) * j / nz, f = z0 + (z1 - z0) * (j + 1) / nz; K.frame((a + b) / 2, y, (e + f) / 2); const hx = (b - a) / 2, hz = (f - e) / 2; K.quad('sett', [-hx, 0, hz], [hx, 0, hz], [hx, 0, -hz], [-hx, 0, -hz], [a / 4, -f / 4, b / 4, -e / 4], c); }
  };
  for (const w of WALK) if (w.id !== 'stair' && w.id !== 'laneE' && !w.own) pave(w.x0, w.z0, w.x1, w.z1, w.id === 'terr' ? TERRACE_Y : 0);
  pave(31.5, -1.5, 36, 25.5, 0);
  // kerbs and gutters down Tallow Row
  // ---- Bellstair
  K.frame(0, 0, -18);
  for (let i = 0; i < STEPS; i++) { const h = TERRACE_Y / STEPS, d = 8 / STEPS; K.box('stone', -5, i * h, -(i + 1) * d, 10, h, d, 0xc4b8a6, { skip: 'dblr', o: (i * 0.37) % 1 }); }
  for (const s of [-1, 1]) {
    K.quad('stone', ...(s < 0 ? [[-4.985, 0, 0], [-4.985, 0, -8], [-4.985, 9, -8], [-4.985, 9, 0]] : [[4.985, 0, -8], [4.985, 0, 0], [4.985, 9, 0], [4.985, 9, -8]]), [0, 0, 2.67, 3], 0xb0a696, 0.55);
    for (let i = 0; i < 3; i++) { const z = -0.7 - i * 3.3, y = Math.max(0, -z / 8 * 3); K.box('stone', s * 4.55 - 0.3, y - 0.4, z - 0.3, 0.6, 1.5, 0.6, 0xc8bcaa); K.box('stone', s * 4.55 - 0.37, y + 1.1, z - 0.37, 0.74, 0.12, 0.74, 0xb8ac9a); lantern(s * 4.55, y + 1.5, z, 0.24, AMBER, 1.1, 1.3); solid(s * 4.55 - 0.3, z - 0.3, 0.6, 0.6, 2); }
    for (const [z, y] of [[-2.2, 3.4], [-5.6, 4.7]]) { K.push(s * 4.98, 0, z, s < 0 ? E : W); wallLamp(0, y, 0, 0.8); banner(r.int(0, 7), 1.0, y - 0.4, 0, 2); K.pop(); }
    K.tube('metal', [[s * 4.25, 0.95, -0.4], [s * 4.25, 3.9, -7.9]], 0.03, 6, 0x6a5230);
  }

  // ---------------------------------------------------------------- the bell tower
  K.frame(0, TERRACE_Y, -44);
  K.box('stone', -4.5, 0, -8, 9, 15, 8, 0xb8ab98, { ao: 0.5, skip: 'bd' }); K.box('stone', -4.9, 15, -8.4, 9.8, 0.7, 8.8, 0xa89c8a);
  for (const x of [-4.9, 1.72]) K.box('stone', x, 0, 0, 3.18, 0.9, 0.35, 0xa89c8a, { ao: 0.5 });
  for (const x of [-4.5, 3.7]) for (let y = 1; y < 15; y += 1.1) K.box('stone', x - 0.06, y, 0, 0.92, 0.72, 0.09, 0xc4b8a4);
  for (const y of [5.6, 10.6]) K.box('stone', -4.7, y, 0, 9.4, 0.35, 0.22, 0xb0a492);
  arch(0, 3.1, 1.3, 0.42, 13, 0.32, 0); { // a round-headed pair of plank doors on strap hinges
    K.box('wood', -1.3, 0, 0.02, 2.6, 3.1, 0.12, 0x9a7654, { ao: 0.75 }); const B = K.buf('wood'), s = B.p.length / 3; tuft.set(0x8a6848); K.vert(B, 0, 3.1, 0.14, 0, 0, 1, 0, 1.55, tuft.r, tuft.g, tuft.b); for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20, X = Math.cos(a) * 1.31, Y = Math.sin(a) * 1.31; K.vert(B, X, 3.1 + Y, 0.14, 0, 0, 1, X / 2, (3.1 + Y) / 2, tuft.r, tuft.g, tuft.b); if (i) B.i.push(s, s + i, s + i + 1); } K.tris += 20;
    K.box('wood', -1.3, 3.02, 0.13, 2.6, 0.16, 0.06, 0x7d5a3e, { swap: true }); K.box('wood', -0.05, 0, 0.13, 0.1, 3.02, 0.045, 0x7d5a3e);
    for (const q of [-1, 1]) { for (const y of [0.5, 2.5]) { K.box('metal', q < 0 ? -1.28 : 0.34, y, 0.135, 0.94, 0.075, 0.02, 0x3a3632); for (let i = 0; i < 4; i++) K.box('metal', q * (0.45 + i * 0.24) - 0.018, y + 0.02, 0.15, 0.036, 0.036, 0.015, 0x5a544c); } const ring = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2; ring.push([q * 0.2 + Math.sin(a) * 0.075, 1.32 + Math.cos(a) * 0.075, 0.185]); } K.tube('metal', ring, 0.011, 6, 0x8a7440); K.box('metal', q * 0.2 - 0.03, 1.36, 0.135, 0.06, 0.08, 0.05, 0x6a5a38); }
    for (const x of [-2.35, 2.35]) wallLamp(x, 3.0, 0.02, 1.2);
  }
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
  K.lathe('metal', 0, 16.6, -4, [[1.25, 0], [1.15, 0.25], [0.8, 1.2], [0.6, 1.7], [0.2, 1.95], [0.001, 1.97]], 16, 0xa8803a); K.cyl('wood', 0, 18.5, -4, 0.12, 2.3, 6, 0x4a3a2c);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 16), glow.clone()); patch(beacon.material); beacon.material.color.setRGB(0.12, 0.08, 0.05); beacon.position.set(0, TERRACE_Y + 19.6, -46.4); scene.add(beacon);

  // ---------------------------------------------------------------- the Lantern Tree in Lamp Court
  K.frame(-5.5, 0, -4);
  K.lathe('stone', 0, 0, 0, [[1.75, 0], [1.75, 0.42], [1.6, 0.46], [1.55, 0.46], [1.5, 0.3], [0.8, 0.3], [0.6, 0.9], [0.42, 1.1], [0.3, 1.15]], 20, 0xb4a896); solid(-1.65, -1.65, 3.3, 3.3, 0.5);
  { const twist = a => { const p = []; for (let i = 0; i <= 14; i++) { const t = i / 14, q = a + t * 2.6; p.push([Math.cos(q) * 0.15 * (1 - t * 0.5), 1.0 + t * 5.4, Math.sin(q) * 0.15 * (1 - t * 0.5)]); } return p; }; for (let i = 0; i < 5; i++) K.tube('metal', twist(i * 1.257), 0.085, 6, 0x4a4038);
    for (let i = 0; i < 11; i++) { const a = i * 2.4, h = 3.5 + i * 0.27, L = 2.3 - i * 0.1, p = []; for (let j = 0; j <= 7; j++) { const t = j / 7; p.push([Math.cos(a + t * 0.5) * L * t, h + Math.sin(t * 2.2) * 0.8, Math.sin(a + t * 0.5) * L * t]); } K.tube('metal', p, 0.035, 5, 0x4a4038); const e = p[7], m = p[4], c = r.pick([AMBER, AMBER, GOLD, ROSE]); K.tube('metal', [e, [e[0], e[1] - 0.34, e[2]]], 0.007, 4, 0x111111); lantern(e[0], e[1] - 0.62, e[2], 0.25, c, i % 2 ? 1.0 : 0, 1.2); K.tube('metal', [m, [m[0], m[1] - 0.29, m[2]]], 0.007, 4, 0x111111); lantern(m[0], m[1] - 0.45, m[2], 0.15, c, 0); } }
  for (const [y, R] of [[6.28, 0.12], [6.36, 0.15], [6.44, 0.1]]) K.lathe('metal', 0, y, 0, [[0.001, 0], [R, 0.01], [R, 0.05], [0.001, 0.08]], 12, 0x4a4038); // the collar every string of the court is tied to
  lamp(0, 3.4, 0, AMBER, 1.6, 10, 0);

  // ---------------------------------------------------------------- stalls
  const place = (x, z, yaw, f, y = 0) => { K.frame(x, y, z, yaw); f(); };
  const vendors = [], browsers = [];
  const tag = (x, y, z, i = d2.int(0, 15), ware = -1, s = ware < 0 ? 0.17 : 0.19) => { let u = 0.625 + (i & 1) / 16, v = 0.25 - ((i >> 1) + 1) / 32, U = u + 0.0625, W = v + 1 / 32; if (ware >= 0) { u = (ware % 4) / 4 + 0.004; v = 1 - ((ware >> 2) + 1) / 5 + 0.006; U = u + 0.242; W = v + 0.188; } K.tube('wood', [[x, y - 0.26, z - 0.006], [x, y + 0.03, z - 0.017]], 0.005, 4, 0x8a7454); /* the stake is behind the card */
    K.quad(ware < 0 ? 'sign' : 'ticket', [x - s / 2, y, z], [x + s / 2, y, z], [x + s / 2, y + s / 2, z - 0.02], [x - s / 2, y + s / 2, z - 0.02], [u, v, U, W]); K.quad('plain', [x + s / 2, y, z - 0.003], [x - s / 2, y, z - 0.003], [x - s / 2, y + s / 2, z - 0.023], [x + s / 2, y + s / 2, z - 0.023], [0, 0, 0.17, 0.09], 0xa8977a); /* and nothing is written on its back */ };
  const slate = (x, y, z, i, s = 0.42) => { const u = 0.75 + i * 0.125; K.push(x, y, z, 0, -0.06); K.quad('sign', [-s / 2, 0, 0.004], [s / 2, 0, 0.004], [s / 2, s * 2, 0.004], [-s / 2, s * 2, 0.004], [u, 0, u + 0.125, 0.25]); K.box('wood', -s / 2 - 0.03, -0.03, -0.03, s + 0.06, s * 2 + 0.06, 0.032, 0x4a3626); K.pop(); };
  // what goes in a crate: [shape, size, colours, layers]
  const GROW = [['apple', 0.043, [0xa8281c, 0xb8451e, 0x9aa03a], 3], ['orange', 0.046, [0xd8741c, 0xcf6418], 3], ['lemon', 0.04, [0xd8b43a], 3], ['cabbage', 0.105, [0xdfe8c0, 0x86486e], 1], ['aubergine', 0.075, [0x3a1c38, 0x44203c], 2], ['pepper', 0.052, [0xb0281a, 0x4f7a2c, 0xd09024], 2], ['root', 0.05, [0xa8855c, 0x8f6a48], 3], ['onion', 0.047, [0xb06c34, 0x8a3048, 0xd8c8a0], 3], ['apple', 0.03, [0x6a2440, 0x8a1c24], 4], ['pumpkin', 0.115, [0xc86a24, 0xa8803c, 0x6f7a4c], 1], ['carrot', 0.105, [0xffffff], 2], ['leek', 0.11, [0xffffff], 2]];
  let gi = 0;
  /** A slatted crate tipped to the street and filled to the brim. */
  function crop1(x, y, z, cw, cd, tilt = 0.32, g = GROW[(gi++ * 5) % 12], keep) {
    K.push(x, y, z, d2.range(-0.03, 0.03), tilt); const wc = d2.pick([0x9a7650, 0x8a6a4a, 0xa88860, 0x6f5a48]), [k, s, cs, layers] = g, c = d2.pick(cs);
    K.box('wood', -cw / 2, 0, -cd / 2, cw, 0.015, cd, 0x5a4430, { swap: true });
    for (const [a, b, e, f] of [[-cw / 2, -cd / 2, cw, 0.014], [-cw / 2, cd / 2 - 0.014, cw, 0.014], [-cw / 2, -cd / 2, 0.014, cd], [cw / 2 - 0.014, -cd / 2, 0.014, cd]]) for (const h of [0.01, 0.075]) K.box('wood', a, h, b, e, 0.052, f, wc, { swap: true });
    for (const a of [-1, 1]) for (const e of [-1, 1]) K.box('wood', a * (cw / 2 - 0.024) - 0.011, 0, e * (cd / 2 - 0.024) - 0.011, 0.022, 0.13, 0.022, 0x5a4430, { skip: 'b' });
    if (k === 'carrot' || k === 'leek') { for (let l = 0; l < layers; l++) for (let X = -cw / 2 + 0.07; X < cw / 2 - 0.04; X += s * 0.95) put(k, X + d2.range(-0.01, 0.01), 0.07 + l * s * 0.6, 0.02, s * d2.range(0.9, 1.05), c, [Math.PI / 2 + Math.PI, d2.range(-0.12, 0.12) + (l ? 0.1 : 0), 0]); }
    else { const px = s * (k === 'aubergine' ? 2.5 : k === 'root' ? 2.1 : 1.86), pz = s * (k === 'aubergine' ? 1.35 : 1.8), nx = Math.max(1, Math.floor((cw - 0.05) / px)), nz = Math.max(1, Math.floor((cd - 0.05) / pz));
      for (let l = 0; l < layers; l++) { const a = nx - (l > 1 ? 1 : 0), b = nz - (l > 1 ? 1 : 0), y0 = 0.02 + s * 0.8 + l * s * 1.35 + (layers < 3 ? 0.03 : 0); if (y0 < 0.06 && layers > 2) continue; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { if (l === layers - 1 && l > 1 && d2.chance(0.25)) continue; K.loose = keep && l === layers - 1 && keep.list.length < keep.n && (!keep.near || j >= b - 2) ? keep.list : null; put(k, (i - (a - 1) / 2) * (cw - 0.05) / nx + d2.range(-0.006, 0.006) + (l & 1) * s * 0.3, y0 + d2.range(-0.006, 0.008), (j - (b - 1) / 2) * (cd - 0.05) / nz, s * d2.range(0.92, 1.07), c, k === 'aubergine' ? [d2.range(-0.2, 0.2), d2.range(-0.25, 0.25), 0] : k === 'cabbage' || k === 'pumpkin' ? [d2.range(-0.2, 0.3), d2() * 6, 0] : undefined); K.loose = null; } } }
    const was = K.mute; if (!layers) K.mute = true; /* nothing in it, nothing to price */ tag(d2.range(-cw / 4, cw / 4), 0.24 + (layers > 2 ? 0.02 : 0.05) + (s > 0.1 && layers === 1 ? 0.03 : 0), cd / 2 - (s > 0.1 && layers === 1 ? -0.024 : 0.05), undefined, 6 + GROW.indexOf(g)); K.mute = was; K.pop();
  }
  const strung = (k, x, y, z, n, s, c) => { K.tube('cloth', [[x, y, z], [x, y - n * s * 1.1, z]], 0.006, 3, 0x9a8a64); for (let i = 0; i < n; i++) { const a = i * 2.3; put(k, x + Math.cos(a) * s * 0.8, y - 0.06 - i * s * 1.05, z + Math.sin(a) * s * 0.8, s * d2.range(0.9, 1.1), c, [2.6 + d2() * 0.6, a, 0]); } };
  let si = 0;
  function stall(type, w = 3, d = 1.5) {
    const pal = r.pick(CLOTHS), wood = r.pick(WOODS), n0 = si++, hB = d2.range(2.68, 3.0), hF = hB - d2.range(0.32, 0.5), style = ['stripe', 'patch', 'plain', 'wide', 'tin', 'patch', 'stripe', 'slat', 'plain', 'patch', 'wide'][n0 % 11];
    const over = awning(-w / 2 - 0.25, hB + 0.12, -d / 2 - 0.25, w + 0.5, d + 0.75, 0.5, pal, true, style, [w / 2, d / 2]);
    for (const s of [-1, 1]) { for (const z of [-d / 2, d / 2]) K.box('wood', s * w / 2 - 0.04, 0, z - 0.04, 0.08, over(s * w / 2, z + 0.04) + 0.004, 0.08, wood, { ao: 0.5 }); K.tube('wood', [[s * w / 2, hF - 0.02, -d / 2], [s * w / 2, hF - 0.02, d / 2]], 0.022, 4, wood); } // posts reach the roof; side rails carry the hanging rails
    const step = (h, z1, z0 = -0.1) => K.box('wood', -w / 2 + 0.04, 0.905, z0, w - 0.08, h + 0.005, z1 - z0, wood, { swap: true });
    // counter
    const hue = d2.pick([wood, wood, 0x35504a, 0x5e2a20, 0x2e3d4c]); K.box('wood', -w / 2, 0.12, -0.05, w, 0.74, 0.75, hue, { ao: 0.5 }); K.box('wood', -w / 2 - 0.05, 0.86, -0.1, w + 0.1, 0.05, 0.88, wood, { swap: true });
    for (let i = 0; i <= 3; i++) K.box('wood', -w / 2 + i * (w - 0.07) / 3, 0.12, 0.7, 0.07, 0.74, 0.025, wood);
    if (r.chance(0.6) && type !== 'fruit' && type !== 'veg') { const c = r.pick(CLOTHS)[0]; K.sheet('cloth', 28, 4, (u, v) => [-w / 2 + (u) * w, 0.9 - v * (0.56 + Math.sin(u * 9 + n0) * 0.04), 0.8 + Math.sin(u * 40) * 0.022 * v + Math.sin(u * 13 + n0) * 0.012], (u, v) => new THREE.Color(c).multiplyScalar(0.9 + Math.sin(u * 40 + 1) * 0.16 * v - v * v * 0.25), (u, v) => v * 0.15, w, 0.6); }
    if (d2.chance(0.7)) { const side = d2.pick([-1, 1]), c = d2.pick(CLOTHS)[d2.int(0, 1)], X = side * (w / 2 + 0.066), l = d2.range(0.9, 1.7); K.sheet('cloth', 8, 6, (u, v) => [X + Math.sin(u * 16 + v * 2) * 0.022, hB - 0.08 - (hB - hF) * u * 0.9 - v * l, -d / 2 + u * (d - 0.35)], (u, v) => new THREE.Color(c).multiplyScalar(0.82 + Math.sin(u * 16) * 0.12 - v * 0.2), (u, v) => v * 0.45, 1, l); }
    K.tube('metal', [[-w / 2, hF - 0.12, d / 2], [w / 2, hF - 0.12, d / 2]], 0.012, 4, 0x1c1a18); K.tube('wood', [[-w / 2, hF + 0.02, 0.1], [w / 2, hF + 0.02, 0.1]], 0.022, 4, wood);
    const nl = [3, 2, 4, 1][n0 % 4]; for (let i = 0; i < nl; i++) { const x = -w / 2 + (i + 0.5) * w / nl + d2.range(-0.15, 0.15), dl = d2.range(0, 0.16);
      K.tube('metal', [[x, hF - 0.12, d / 2], [x, hF - (n0 % 3 ? 0.36 : 0.41) - dl, d / 2]], 0.006, 4, 0x111111); if (n0 % 3 === 1) { bulb(K.world(x, hF - 0.42 - dl, d / 2), 0.045, GOLD); K.cyl('metal', x, hF - 0.39 - dl, d / 2, 0.022, 0.05, 6, 0x3a3228); } else if (n0 % 3 === 2) lantern(x, hF - 0.42 - dl, d / 2, 0.12, d2.pick([AMBER, GOLD, PALE]), 0, 1.2); else { K.lathe('metal', x, hF - 0.42 - dl, d / 2, [[0.13, -0.02], [0.05, 0.05], [0.02, 0.08], [0.001, 0.085]], 10, d2.pick([0x2c2622, 0x2f4a44, 0x5a2a22])); bulb(K.world(x, hF - 0.45 - dl, d / 2), 0.05); } }
    lamp(0, hF - 0.45, d / 2 + 0.1, 0xffbe84, 1.15, 7.5, 0.8); lamp(0, 1.7, 0.1, 0xffbc80, 0.8, 3.5, 0);
    const green = type === 'fruit' || type === 'veg', deep = green ? 1.38 : 0.98; if (!K.mute) shadeBox(K.world(-w / 2, 0, -0.1), K.world(w / 2, 0.82, (green ? 0.95 : deep) - 0.2)); solid(-w / 2 - 0.05, -0.15, w + 0.1, green ? 0.95 : deep, 1.2); solid(-w / 2 - 0.17, -1.12, w + 0.34, 1.42, 2.4, false, true); /* the seller's side, and the cloths hung at the ends: not a way through */ const keeper = { p: K.world(r.range(-0.5, 0.5), 0, -0.55), type, m: K.m.clone(), w }; vendors.push(keeper); browsers.push(K.world(r.range(-0.7, 0.7), 0, deep + 0.42));
    const top = 0.91;
    if (green) {
      const n = Math.floor(w / 0.5), cw = (w - 0.06) / n; if (type === 'veg') gi += 3;
      step(0.07, 0.235); step(0.185, -0.062); step(0.085, 0.31, 0.27); step(0.14, 0.255, 0.225);
      const col = i => -w / 2 + 0.03 + (i + 0.5) * cw, small = i => GROW[((gi + i * 2) * 5) % 12][1] < 0.055 && GROW[((gi + i * 2) * 5) % 12][0] !== 'root', pick = [2, 1, 3, 0, 4].find(i => i < n - 1 && small(i)) ?? 2, kind = GROW[((gi + pick * 2) * 5) % 12]; Object.assign(keeper, { from: col(pick), bench: col(pick + 1), cw, kind }); K.box('wood', col(pick + 1) - cw / 2 + 0.01, top, -0.1, cw - 0.02, 0.2, 0.36, wood, { swap: true });
      for (let i = 0; i < n; i++) { const x = -w / 2 + 0.03 + (i + 0.5) * cw; K.mute = i === pick + 1; crop1(x, top + 0.14, 0.08, cw - 0.03, 0.34, 0.42, undefined, i === pick ? { n: 6, list: keeper.loose = [] } : null); K.mute = false; crop1(x, top + 0.052, 0.46, cw - 0.03, 0.34, 0.3, undefined, i === pick + 1 ? { n: 2, near: true, list: keeper.show = [] } : null); }
      const m = Math.floor(w / 0.62), mw = w / m; for (let i = 0; i < m; i++) { const x = -w / 2 + (i + 0.5) * mw; K.mute = Math.abs(col(pick + 1) - x) < mw / 2; /* one gap in the front row, to stand in and be served */ K.box('wood', x - mw / 2 + 0.03, 0, 0.8, mw - 0.06, 0.46, 0.34, 0x5a4634, { ao: 0.5 }); K.box('wood', x - mw / 2 + 0.03, 0.4, 0.79, mw - 0.06, 0.2, 0.03, 0x5a4634); crop1(x, 0.53, 0.97, mw - 0.05, 0.4, 0.42, GROW[[3, 9, 6, 11, 7, 10][(gi++ + i) % 6]]); if (!K.mute) solid(x - mw / 2, 0.75, mw, deep - 0.75, 1.2); K.mute = false; }
      for (let i = 0; i < 6; i++) { const x = -w / 2 + 0.25 + i * (w - 0.5) / 5; if (i % 3 !== 1) K.tube('cloth', [[x, hF + 0.02, 0.1], [x, hF - 0.13, 0.1]], 0.005, 4, 0x9a8a64); if (i % 3 === 0) put('banana', x, hF - 0.06, 0.1, 0.13, 0xffffff, [0, d2.range(-0.5, 0.5), 0]); else if (i % 3 === 1) strung(d2.pick(['onion', 'pepper']), x, hF, 0.1, 8, 0.034, d2.pick([0xd8cdb0, 0xa8241a])); else put('grape', x, hF - 0.14, 0.1, 0.1, d2.pick([0x4a2448, 0x8a9a4a]), [0, d2() * 6, 0]); }
    } else if (type === 'bread') {
      step(0.14, 0.31);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = -w / 2 + (i + 0.5) * w / 3, z = 0.12 + j * 0.4, y = top + (1 - j) * 0.14; K.lathe('cloth', x, y, z, [[0.001, 0.001], [0.168, 0.001], [0.176, 0.006], [0.240, 0.096], [0.243, 0.101], [0.239, 0.106], [0.232, 0.101], [0.166, 0.014], [0.001, 0.012]], 28, 0x9a7a4c, 0, TAU, 0.72);
        for (let q = 0; q < 54; q++) d2(); /* the stalls further on keep the dice they always had */
        const d3 = rng(77 + i * 7 + j * 31 + Math.round(w * 100)), lay = []; for (let q = 0, n = j ? 17 : 10; q < n; q++) { const s = j ? d3.range(0.037, 0.043) : d3.range(0.050, 0.058); let b = null; /* each loaf lies where it comes to rest lowest, on the basket or on the loaves below */ for (let t = 0; t < 90; t++) { const a = d3() * TAU, k = Math.sqrt(d3()) * 0.17, X = Math.cos(a) * k, Z = Math.sin(a) * k * 0.72, W = d3() * TAU, c = Math.cos(W), S = -Math.sin(W); let Y = 0.013 + s * 0.45, far = 0; for (const [u, v] of [[1.55, 0], [-1.55, 0], [1, 0.6], [1, -0.6], [-1, 0.6], [-1, -0.6]]) far = Math.max(far, Math.hypot(X + (c * u + S * v) * s, (Z + (S * u - c * v) * s) / 0.72)); if (far > 0.262) continue; Y = Math.max(Y, far > 0.226 ? 0.106 + s * 0.42 : 0.013 + (far - 0.160) * 1.45 + s * 0.45); for (const o of lay) { const dx = X - o.X, dz = Z - o.Z, l = Math.hypot(dx, dz) || 1e-3, reach = (C, N, z) => { const p = (dx * C + dz * N) / l, r = (dx * N - dz * C) / l; return z / Math.hypot(p / 1.7, r / 0.8); }, g = (reach(c, S, s) + reach(o.c, o.S, o.s)) * 0.93; if (l < g) Y = Math.max(Y, o.Y + (o.s * 0.70 + s * 0.45) * 0.96 * Math.sqrt(1 - l * l / g / g)); } if (!b || Y < b.Y) b = { X, Y, Z, W, c, S, s }; } if (!b || b.Y > 0.20) break; lay.push(b); put('loaf', x + b.X, y + b.Y, z + b.Z, s, d3.pick([0xffffff, 0xe0b888, 0xc89868]), [0, b.W, 0]); } tag(x, y + 0.24, z + 0.19); }
      for (let i = 0; i < 5; i++) strung('loaf', -w / 2 + 0.4 + i * (w - 0.8) / 4, hF, 0.1, 3, 0.055, 0xd8a878);
    } else if (type === 'fish') {
      { let n = 180 + 7 * 4 + 4 * 7; for (let j = 0; j < 3; j++) for (let x = -w / 2 + 0.2; x < w / 2 - 0.12; x += 0.13 + j * 0.02) n += 5; while (n--) d2(); } // the town after this stall was laid out with these draws taken
      const f = rng(4100 + Math.round(K.m.elements[14] * 10)), z0 = 0.22, z1 = 0.86, bed = (x, z) => top + 0.19 - (z - z0) * 0.17 + 0.012 * Math.sin(x * 23 + z * 9) * Math.sin(z * 31 - x * 7), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), slope = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.atan(0.17)), ax = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)], eu = new THREE.Euler();
      /* laid down on the slope: turned, then rolled about its own length, then tipped nose up or down */
      const lie = (k, x, z, len, yaw, up = 0, roll = 0, tip = 0, c = 0xffffff) => { Q.copy(slope).multiply(Q2.setFromAxisAngle(ax[1], yaw)).multiply(Q2.setFromAxisAngle(ax[2], tip)).multiply(Q2.setFromAxisAngle(ax[0], roll)); eu.setFromQuaternion(Q, 'YXZ'); const v = K.world(x, bed(x, z) + up, z), g = 0.93 + f() * 0.12; (K.loose ? { add: (pos, x, y, z, c, ry) => K.loose.push({ k, pos, s: x, c, ry }) } : crop[k]).add(v, len, len, len, C.set(c).multiplyScalar(g).getHex(), [eu.x, eu.y + Math.atan2(K.m.elements[8], K.m.elements[0]), eu.z]); }, C = new THREE.Color(), H = Math.PI / 2;
      K.box('metal', -w / 2 + 0.04, top, z0 - 0.02, w - 0.08, 0.06, z1 - z0 + 0.04, 0x8a9294); for (const x of [-w / 2 + 0.04, w / 2 - 0.05]) K.quad('metal', [x, top, z1 + 0.02], [x, top, z0 - 0.02], [x, top + 0.215, z0 - 0.02], [x, top + 0.105, z1 + 0.02], [0, 0, 1, 1], 0x8a9294); K.box('metal', -w / 2 + 0.04, top, z1 + 0.01, w - 0.08, 0.105, 0.012, 0x9aa2a4); K.box('metal', -w / 2 + 0.04, top, z0 - 0.032, w - 0.08, 0.215, 0.012, 0x9aa2a4);
      { const NX = 130, NZ = 30, lump = new Float32Array((NX + 2) * (NZ + 2)).map(() => f()), L = (u, v) => lump[Math.round(v * NZ) * (NX + 1) + Math.round(u * NX)]; /* crushed ice: every corner its own height and shade */ K.sheet('glass', NX, NZ, (u, v) => { const x = -w / 2 + 0.05 + u * (w - 0.1), z = z1 + 0.01 - v * (z1 - z0 + 0.02); return [x, bed(x, z) + (L(u, v) - 0.5) * 0.02, z]; }, (u, v) => { const q = L(v, u) * 0.6 + L(u, v) * 0.4; return q > 0.62 ? 0xf2fafc : q > 0.4 ? 0xb8ced6 : 0x7f9aa6; }); }
      for (let i = 0; i < 420; i++) { const x = f.range(-w / 2 + 0.07, w / 2 - 0.07), z = f.range(z0, z1); crop.ice.add(K.world(x, bed(x, z) + 0.004, z), f.range(0.014, 0.036), f.range(0.012, 0.026), f.range(0.014, 0.034), 0xffffff, [f() * 6, f() * 6, f() * 6]); }
      step(0.19, 0.185); K.rbox('wood', 0.26, top + 0.19, 0.045, 0.62, 0.03, 0.27, 0.006, 0xb08c60);
      const L = -w / 2 + 0.06; /* from the left: salmon, cut salmon, mackerel, bream, flatfish, then squid, crab and prawns */
      for (let i = 0; i < 4; i++) lie('salmon', L + 0.36 + f.range(-0.03, 0.03), z0 + 0.09 + i * 0.148, f.range(0.60, 0.71), Math.PI + f.range(-0.06, 0.06), 0.034 + (i & 1) * 0.004, 0.16, f.range(-0.02, 0.02));
      for (let i = 0; i < 6; i++) lie('steak', L + 0.80 + (i % 2) * 0.015, z0 + 0.13 + i * 0.088, 0.60, f.range(-0.3, 0.3), 0.028, 0, 0.0 + (i ? -0.0 : 0)); for (let i = 0; i < 2; i++) lie('fillet', L + 0.945 + i * 0.075, z0 + 0.33 + i * 0.02, 0.52, -H + f.range(-0.07, 0.07), 0.004 + i * 0.012, i * 0.2);
      for (const [r0, n, z] of [[0, 9, 0.17], [1, 8, 0.41]]) for (let i = 0; i < n; i++) lie('mackerel', L + 1.13 + i * 0.047 + r0 * 0.02, z0 + z + f.range(-0.022, 0.022), f.range(0.28, 0.335), -H + f.range(-0.09, 0.09), 0.026 + r0 * 0.012 + f() * 0.004, 0.45 + f() * 0.12, 0.03);
      keeper.loose = []; for (const [r0, n, z] of [[0, 5, 0.17], [1, 5, 0.43]]) for (let i = 0; i < n; i++) K.loose = !r0 && (i === 1 || i === 3) ? keeper.loose : null, lie('bream', L + 1.64 + i * 0.072 + r0 * 0.02, z0 + z + f.range(-0.015, 0.015), f.range(0.25, 0.315), -H + f.range(-0.1, 0.1), 0.028 + r0 * 0.01, 0.42 + f() * 0.1, 0.03);
      K.loose = null;
      for (let i = 0; i < 4; i++) lie('plaice', L + 2.13 + (i & 1) * 0.05, z0 + 0.15 + i * 0.072, f.range(0.29, 0.35), -H + f.range(-0.3, 0.3), 0.012 + i * 0.010, 0, 0.05);
      for (let i = 0; i < 12; i++) lie('sardine', L + 2.33 + i * 0.026, z0 + 0.10 + f.range(-0.01, 0.01), f.range(0.145, 0.18), -H + f.range(-0.14, 0.14), 0.014, 0.4, 0.03); for (let i = 0; i < 4; i++) lie('squid', L + 2.40 + i * 0.068, z0 + 0.275 + (i & 1) * 0.02, f.range(0.23, 0.3), H + f.range(-0.35, 0.35), 0.012 + (i & 1) * 0.012, 0);
      for (let i = 0; i < 2; i++) lie('crab', L + 2.41 + i * 0.205, z0 + 0.475 + i * 0.012, f.range(0.13, 0.155), f.range(-0.5, 0.5), 0.0, 0); for (let i = 0; i < 26; i++) { const a = f() * 6.3, q = Math.sqrt(f()), x = L + 1.63 + 0.0 + Math.cos(a) * q * 0.0; lie('prawn', L + 2.225 + Math.cos(a) * q * 0.085, z0 + 0.565 + Math.sin(a) * q * 0.04 - 0.0, f.range(0.075, 0.095), f() * 6.3, 0.012 + (1 - q) * 0.035, f.range(-0.3, 0.3), f.range(-0.3, 0.3)); }
      for (const [x, z] of [[0.77, 0.03], [1.08, 0.6], [1.6, 0.6], [2.05, 0.02], [2.27, 0.40]]) crop.parsley.add(K.world(L + x, bed(L + x, z0 + z) + 0.02, z0 + z), 0.085, 0.085, 0.085, 0xffffff, [0.2, f() * 6, 0]); for (const [x, z] of [[0.75, 0.6], [1.12, 0.04], [1.62, 0.03], [2.32, 0.6]]) crop.lemon.add(K.world(L + x, bed(L + x, z0 + z) + 0.026, z0 + z), 0.032, 0.032, 0.032, 0xd8b43a, [0, f() * 6, 0.2]);
      [0.36, 0.85, 1.33, 1.8, 2.055, 2.76].forEach((x, i) => tag(L + x, top + 0.24, z1 - 0.0, (i * 5 + 3) % 16, i));
      for (let i = 0; i < 6; i++) { const x = -w / 2 + 0.3 + i * (w - 0.6) / 5, k = ['eel', 'bream', 'mackerel', 'mackerel', 'mackerel', 'bream'][i], l = [0.6, 0.31, 0.31, 0.29, 0.35, 0.28][i]; K.tube('cloth', [[x, hF + 0.02, 0.1], [x, hF - 0.11, 0.1]], 0.003, 4, 0x9a8a64); crop[k].add(K.world(x, hF - 0.10 - l / 2, 0.1), l, l, l, k === 'eel' ? 0xffffff : 0xd8a468, [0, f() * 6.3 + 0.4, -H]); }
    } else if (type === 'flowers') {
      step(0.12, 0.26);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = -w / 2 + 0.28 + i * (w - 0.56) / 5, z = j < 2 ? 0.12 + j * 0.42 : 0.86, y = j === 0 ? top + 0.12 : j === 1 ? top : 0, s = j === 2 ? 1.5 : 1; if (j === 2 && i % 2) continue; pail(x, y, z, s, d2.pick([0x7a8486, 0x4a6a60, 0x8a5a3a])); const c = d2.pick([0xb83a34, 0xe0b040, 0xd8d0c0, 0x8a4a8a, 0xd87a8a, 0xc8642c]); (keeper.hues ??= []).push([x, y, z, c]); let dye, yaw; for (let q = 0; q < 4; q++) { d2(); yaw = d2() * 6; const e = tone(c); dye ??= e; tone(0xffffff); } bucketful(x, y, z, s, dye, yaw); }
    } else if (type === 'spice') {
      step(0.11, 0.3);
      const n = Math.floor(w / 0.34); for (let i = 0; i < n; i++) for (const j of [0, 1]) { const x = -w / 2 + (i + 0.5) * w / n, z = 0.12 + j * 0.4, y = top + (1 - j) * 0.13, c = d2.pick([0xb8621c, 0x8c2a14, 0xc09028, 0x5a4028, 0x74803a, 0xa8402c, 0xc8a868]); K.lathe('cloth', x, y - 0.02, z, [[0.12, 0], [0.155, 0.06], [0.15, 0.17], [0.165, 0.19], [0.14, 0.18]], 11, d2.pick([0x9a8464, 0x8a7454])); K.lathe('plain', x, y + 0.14, z, [[0.145, 0, 0.8], [0.1, 0.05], [0.04, 0.11], [0.01, 0.13]], 12, c); if ((i + j) & 1) tag(x, y + 0.3, z + 0.02); }
      for (let i = 0; i < 9; i++) { const x = -w / 2 + 0.2 + i * (w - 0.4) / 8; i % 2 ? strung('pepper', x, hF, 0.1, 12, 0.026, 0x9c2016) : strung('onion', x, hF, 0.1, 7, 0.036, 0xd8cdb0); }
      for (let i = 0; i < 12; i++) put('jar', -w / 2 + 0.15 + i * (w - 0.3) / 11, top + 0.16, -0.05, 0.075, d2.pick([0xa86a30, 0x7a3a20, 0xb89a50, 0x5a6a3a]), [0, d2() * 6, 0]);
    } else if (type === 'cook') {
      for (const x of [-w / 4, w / 4]) { K.lathe('metal', x, top - 0.22, 0.26, [[0.26, 0], [0.3, 0.05], [0.3, 0.3], [0.33, 0.32], [0.33, 0.34], [0.29, 0.34], [0.28, 0.28], [0.01, 0.28]], 18, 0x6a6660); K.lathe('plain', x, top + 0.066, 0.26, [[0.285, 0], [0.01, 0.002]], 24, x < 0 ? 0x8a3c12 : 0xb07a24); smoke.push({ p: K.world(x, top + 0.24, 0.26), k: 0 }); }
      for (let i = 0; i < 8; i++) K.lathe('plain', 0.02 + (i % 2) * 0.21, top + (i >> 1) * 0.03, 0.16, [[0.047, 0], [0.05, 0.01], [0.074, 0.032], [0.088, 0.062], [0.0855, 0.0635], [0.071, 0.034], [0.046, 0.014], [0.001, 0.012]], 24, [0xc4b49a, 0x6a8088, 0xb0a08a][i % 3]);
      for (let i = 0; i < 9; i++) put('bottle', 0.10 + (i % 5) * 0.075, top + 0.11, 0.68 - (i > 4 ? 0.1 : 0), 0.09, d2.pick([0x4a2416, 0x7a2a18, 0x5a6a34]), [0, 0, 0]);
      for (let i = 0; i < 11; i++) { const c = tone(0x8a3a20), X = -w / 2 + 0.18 + i * 0.13; if (i % 2) continue; /* links on a string, each with its own bend, pinched and tied between */ const n = 4 + (i >> 1) % 2, x = X + 0.05; K.tube('cloth', [[x, hF + 0.02, 0.1], [x, hF - 0.05, 0.1]], 0.003, 4, 0xb8a888); for (let j = 0; j < n; j++) { const y = hF - 0.05 - j * 0.112, s = (j + (i >> 1)) & 1 ? 1 : -1, pts = [], rad = []; for (let q = 0; q <= 8; q++) { const t = q / 8, R = 0.0205 * Math.pow(Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, t))), 0.42); pts.push([x + s * 0.016 * Math.sin(Math.PI * t), y - t * 0.11, 0.1 + s * 0.006 * Math.sin(Math.PI * t)]); rad.push([R, R]); } K.loft('meat', pts, rad, 10, c); } } for (let i = 0; i < 4; i++) strung('onion', w / 2 - 0.25 - i * 0.25, hF, 0.1, 8, 0.034, 0xd8cdb0);
      slate(-w / 2 - 0.02, 0.05, 1.0, n0 & 1, 0.36);
      K.sheet('plain', 1, 1, (u, v) => [w / 4 - 0.2 + u * 0.4, 0.3 + v * 0.35, 0.704], 0x1a0f0a); lamp(w / 4, 0.75, 0.95, 0xff7a34, 0.6, 4, 0);
    } else if (type === 'lamps') {
      const rails = [[-0.2, hF + 0.02], [0.1, hF + 0.02], [0.42, hF + 0.02], [d / 2, hF - 0.12]], hung = []; for (const i of [0, 2]) K.tube('wood', [[-w / 2, hF + 0.02, rails[i][0]], [w / 2, hF + 0.02, rails[i][0]]], 0.022, 4, wood);
      for (let i = 0; i < 13; i++) { const x0 = r.range(-w / 2 + 0.2, w / 2 - 0.2), z0 = r.range(-0.2, d / 2 + 0.3), y0 = r.range(1.55, 2.2), s = r.range(0.1, 0.19), y = Math.min(y0, hF - 0.16 - s * 1.7);
        let [x, z, top1, far] = [x0, 0, 0, -9]; for (const [a, b] of rails) for (let q = -12; q <= 12; q++) { const X = x0 + q * 0.11; if (Math.abs(X) > w / 2 - 0.22) continue; const gap = Math.min(0.03, ...hung.map(h => Math.max(Math.hypot(h[0] - X, h[1] - a) - h[3] - s, Math.abs(h[2] - y) - (h[3] + s) * 1.75))), v = gap * 60 - Math.abs(q) * 0.11 - Math.abs(a - z0); if (v > far) [x, z, top1, far] = [X, a, b, v]; } // each on a rail of its own, clear of its neighbours
        hung.push([x, z, y, s]); K.tube('metal', [[x, y + s, z], [x, top1, z]], 0.005, 4, 0x111111); lantern(x, y, z, s, r.pick([AMBER, ROSE, GOLD, PALE, TEAL]), i % 5 ? 0 : 0.7, r.range(0.7, 1.7)); }
      for (let i = 0; i < 5; i++) { const x = -w / 2 + 0.3 + i * (w - 0.6) / 4; K.lathe('metal', x, top, 0.3, [[0.1, 0], [0.1, 0.03], [0.03, 0.05], [0.09, 0.12], [0.02, 0.2]], 10, d2.pick([0x9a7440, 0x5c6a62])); lantern(x, top + 0.3, 0.3, 0.085, d2.pick([PALE, GOLD, ROSE]), 0, 1.3); put('bottle', x + 0.28, top + 0.09, 0.5, 0.08, 0x7a5a28, [0, 0, 0]); tag(x + 0.12, top + 0.14, 0.62); }
    } else if (type === 'cloth') {
      K.tube('wood', [[-w / 2, hB - 0.1, -d / 2 + 0.06], [w / 2, hB - 0.1, -d / 2 + 0.06]], 0.02, 5, wood);
      for (let i = 0; i < 9; i++) { const y = top + 0.07 + (i / 5 | 0) * 0.13, z = 0.02 + (i % 5) * 0.15; K.push(-w / 2 + 0.3, y, z, 0, 0, -Math.PI / 2); K.cyl('cloth', 0, 0, 0, 0.07, w * r.range(0.35, 0.8), 12, r.pick([0x8a2e2a, 0x2c5a62, 0xb07a30, 0x5a3a62, 0x54683c, 0xb8a47c])); K.pop(); }
      for (let i = 0; i < 6; i++) { const x = -w / 2 + 0.05 + i * (w - 0.1) / 6, c = r.pick([0x8a2e2a, 0x2c5a62, 0xb07a30, 0x5a3a62]), l = d2.range(0.7, 1.35), zz = i % 2 ? 0.1 : -d / 2 + 0.06, b = d2.range(2, 6); K.sheet('cloth', 14, 8, (u, v) => [x + u * 0.46, (i % 2 ? hF + 0.03 : hB - 0.085) - v * (i % 2 ? l * 0.6 : l), zz + Math.sin(u * 22) * 0.028 * (0.4 + v)], (u, v) => new THREE.Color(c).multiplyScalar((v * b % 1 < 0.13 ? 1.7 : 1) * (0.85 + Math.sin(u * 22 + 1.2) * 0.2)), (u, v) => v * 0.25, 0.5, 1.2); }
    } else if (type === 'pots') { step(0.18, 0.17); step(0.09, 0.47); for (let i = 0; i < 26; i++) { const x = -w / 2 + 0.16 + (i % 9) * (w - 0.32) / 8, j = i / 9 | 0, z = [0.02, 0.32, 0.6][j], s = r.range(0.7, 1.25), t = i % 4, P = t === 0 ? [[0.06, 0], [0.11, 0.09], [0.10, 0.17], [0.045, 0.23], [0.06, 0.27], [0.05, 0.27], [0.03, 0.2]] : t === 1 ? [[0.05, 0], [0.13, 0.08], [0.135, 0.1], [0.05, 0.02]] : t === 2 ? [[0.07, 0], [0.085, 0.16], [0.08, 0.17], [0.065, 0.02]] : [[0.05, 0], [0.12, 0.07], [0.12, 0.12], [0.06, 0.17], [0.02, 0.2], [0.03, 0.22], [0.01, 0.24]]; K.turned('glass', x, top + (2 - j) * 0.09, z, P.map(([a, b], q) => [a * s, b * s, q ? 0.8 + 0.2 * Math.min(1, q / 2) : 0.6]), 24, r.pick([0x8a4a30, 0x3c5a5c, 0xb09a78, 0x5a3a2a, 0x9a7a3a, 0x48586a])); } }
    else { for (let i = 0; i < 26; i++) { const h = r.range(0.14, 0.26), x = -w / 2 + 0.15 + (i % 13) * (w - 0.3) / 12.5, z = i < 13 ? 0.08 : 0.44; if (r.chance(0.75)) { const bw = 0.05 + r() * 0.06, c = r.pick([0x5a2a20, 0x2c4038, 0x6a5430, 0x2c3448, 0x8a7654]); K.box('plain', x, top, z, bw, h, 0.2, c, {}); for (const q of [0.18, 0.72]) K.box('metal', x - 0.001, top + h * q, z + 0.001, bw + 0.002, 0.007, 0.2, 0xa88848, { skip: 'dtb' }); } else { K.lathe('metal', x + 0.06, top, z + 0.08, [[0.05, 0], [0.05, 0.02], [0.015, 0.04], [0.04, 0.12], [0.055, 0.18], [0.01, 0.2]], 9, 0xa07c3c); } }
      for (let i = 0; i < 8; i++) { const y = top + 0.02 * (i % 4); K.push(-w / 2 + 0.3 + (i >> 2) * 1.6, y, 0.66, d2.range(-0.4, 0.4)); K.box('plain', -0.09, 0, -0.06, 0.18, 0.02, 0.13, d2.pick([0x5a2a20, 0x2c4038, 0x6a5430])); K.pop(); } }
    // clutter beside and beneath
    for (let i = r.int(1, 2); i--;) { const x = r.pick([-w / 2 - 0.42, w / 2 + 0.42]); box(x, -0.1 + r() * 0.3, r.range(0.42, 0.55)); }
  }
  function box(x, z, s) { K.push(x, 0, z, r.range(-0.3, 0.3)); K.box('wood', -s / 2, 0, -s / 2, s, s * 0.8, s, 0x8a6848, { ao: 0.5 }); for (const y of [0.03, s * 0.8 - 0.1]) { K.box('wood', -s / 2 - 0.015, y, -s / 2 - 0.015, s + 0.03, 0.07, s + 0.03, 0x74563c, { swap: true }); } K.pop(); solid(x - s / 2, z - s / 2, s, s, s * 0.8); }
  function barrel(x, z, s = 1) { K.lathe('wood', x, 0, z, [[0.25 * s, 0, 0.5], [0.31 * s, 0.2 * s], [0.33 * s, 0.42 * s], [0.31 * s, 0.65 * s], [0.26 * s, 0.85 * s], [0.24 * s, 0.85 * s], [0.23 * s, 0.8 * s], [0.01, 0.8 * s]], 14, 0x7a5a3e); for (const y of [0.13, 0.3, 0.56, 0.72]) K.lathe('metal', x, y * s, z, [[(0.297 + (y > 0.2 && y < 0.6 ? 0.03 : 0)) * s, 0], [(0.302 + (y > 0.2 && y < 0.6 ? 0.03 : 0)) * s, 0.045 * s]], 14, 0x35302c); solid(x - 0.3 * s, z - 0.3 * s, 0.6 * s, 0.6 * s, 0.85); }
  /** Filled sacks standing on their corners, each with its own lean and lumps, the neck drawn in and tied. */
  function sacks(x, z, n) {
    for (let i = 0; i < n; i++) {
      const a = x + (i % 2) * 0.43, b = z + (i >> 1) * 0.36, c = r.pick([0x9a8464, 0x8a7454, 0xa89070]), h = k => { const s = Math.sin(a * 91.7 + b * 47.3 + k * 12.9) * 43758.5; return s - Math.floor(s); }, H = 0.47 + 0.05 * h(1), lx = (h(2) - 0.5) * 0.10, lz = (h(3) - 0.5) * 0.08, turn = h(4) * 0.5 - 0.25, dark = new THREE.Color(c).multiplyScalar(0.62), col = new THREE.Color(c), tmp = new THREE.Color();
      const at = (u, v) => { const q = (u - 0.5) * Math.PI * 2, C = Math.cos(q), S = -Math.sin(q); let y, k, fold = 0; if (v < 0.74) { const t = v / 0.74; y = H * (1 - Math.pow(1 - t, 1.25)); k = t < 0.10 ? 0.155 + 0.030 * Math.sin(t * 15.7) : t < 0.62 ? 0.185 + 0.014 * Math.sin((t - 0.10) * 6.0) : 0.1875 - 0.147 * Math.pow((t - 0.62) / 0.38, 1.5); fold = Math.max(0, t - 0.55) * 0.030; } else { const t = (v - 0.74) / 0.26; y = H + t * 0.095; k = 0.0405 + 0.048 * Math.pow(t, 0.8); fold = 0.012 * t; } const sq = 1 + 0.13 * Math.pow(Math.sin(2 * q), 2) * Math.max(0, 1 - y / (H * 0.8)), lump = 0.008 * Math.sin(q * 3 + h(5) * 6 + y * 11) * (v < 0.6 ? 1 : 0) + 0.005 * Math.sin(q * 5 - y * 23 + h(6) * 6) * (v < 0.6 ? 1 : 0), R = k * sq + lump + fold * Math.sin(q * 11 + h(7) * 6); const t = y / H; return [C * R * 1.06 + lx * t * t, y, S * R * 0.90 + lz * t * t]; };
      K.push(a, 0, b, turn); K.sheet('cloth', 46, 40, at, (u, v) => tmp.copy(col).lerp(dark, Math.min(1, Math.max(0, 0.45 - v * 4) + (v > 0.60 ? 0.35 * (0.5 - 0.5 * Math.sin((u - 0.5) * Math.PI * 22 + h(7) * 6)) : 0) + (v > 0.70 && v < 0.77 ? 0.35 : 0))), null, 1.15, 0.8); const cx = lx, cz = lz; for (const e of [-0.005, 0.005]) K.tube('cloth', Array.from({ length: 17 }, (_, j) => { const q = j / 16 * Math.PI * 2; return [cx + Math.cos(q) * 0.0475, H + e + 0.002 * Math.sin(q), cz + Math.sin(q) * 0.0415]; }), 0.0048, 5, 0x5a4a34); K.tube('cloth', [[cx + 0.046, H, cz + 0.010], [cx + 0.062, H - 0.015, cz + 0.016], [cx + 0.072, H - 0.075, cz + 0.022]], 0.0036, 5, 0x5a4a34); K.pop();
    }
    solid(x - 0.22, z - 0.22, 0.85, 0.3 + (n >> 1) * 0.3, 0.6);
  }
  function cart(x, z, yaw) {
    K.push(x, 0, z, yaw); K.box('wood', -0.55, 0.55, -1, 1.1, 0.08, 2, 0x7a5a40); K.tube('metal', [[-0.72, 0.46, -0.2], [0.72, 0.46, -0.2]], 0.025, 8, 0x2a2724); for (const s of [-1, 1]) { K.box('wood', s * 0.45 - 0.04, 0.44, -0.75, 0.08, 0.12, 1.5, 0x5a4030); K.box('wood', s * 0.45 - 0.03, 0, 0.72, 0.06, 0.56, 0.06, 0x5a4030); K.push(s * 0.6, 0.46, -0.2, 0, 0, Math.PI / 2); K.cyl('wood', 0, -0.075, 0, 0.065, 0.15, 10, 0x4a3426); K.pop(); } for (const s of [-1, 1]) { K.box('wood', s * 0.55 - 0.03, 0.6, -1, 0.06, 0.32, 2, 0x6a4a34); K.tube('wood', [[s * 0.45, 0.6, 1], [s * 0.4, 0.75, 1.9]], 0.03, 5, 0x6a4a34);
      const p = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.2832; p.push([s * 0.66, 0.46 + Math.sin(a) * 0.46, Math.cos(a) * 0.46 - 0.2]); } K.tube('wood', p, 0.035, 5, 0x4a3426); for (let i = 0; i < 8; i++) { const a = i * 0.785; K.tube('wood', [[s * 0.66, 0.46, -0.2], [s * 0.66, 0.46 + Math.sin(a) * 0.45, -0.2 + Math.cos(a) * 0.45]], 0.016, 4, 0x4a3426); } }
    for (let i = 0; i < 5; i++) K.lathe('cloth', r.range(-0.25, 0.25), 0.63, -0.75 + i * 0.36, [[0.17, 0, 0.6], [0.24, 0.12], [0.22, 0.32], [0.1, 0.42]], 9, r.pick([0x9a8464, 0x7a6448]));
    K.pop(); const c = K.world(x, 0, z), s = Math.abs(Math.sin(yaw)) > 0.7; const a = s ? 1.1 : 0.75, b = s ? 0.75 : 1.1; addCollider({ x0: c.x - a, x1: c.x + a, z0: c.z - b, z1: c.z + b, y0: c.y, y1: c.y + 1, cam: false });
  }
  const types = ['fruit', 'lamps', 'cook', 'veg', 'spice', 'pots', 'bread', 'books', 'fish', 'flowers', 'cloth', 'fruit'];
  let ti = 0;
  for (const z of [51.5, 45.7, 34.6, 24.8, 40.6, 15.2]) { place(-4.55, z, E, () => stall(types[ti++ % 12], 3.1 + d2.range(-0.25, 0.3), 1.4)); }
  for (const z of [49.8, 42.7, 36.8, 21.4, 14.6]) { place(4.55, z, W, () => stall(types[ti++ % 12], 3.1, 1.4)); }
  place(-12.8, 2.5, E, () => stall('cook', 3, 1.4)); place(-10, -15.6, 0, () => stall('fruit', 3.4, 1.4)); place(10.5, -15.6, 0, () => stall('lamps', 3.4, 1.4)); place(10.6, 7.6, Math.PI, () => stall('spice', 3.2, 1.4)); place(-10.8, 7.7, Math.PI, () => stall('books', 3.2, 1.4));
  place(6.5, -5.5, W, () => stall('cloth', 3, 1.5)); place(9.8, -5.5, E, () => stall('pots', 3, 1.5)); place(-20, 4.1, Math.PI, () => stall('fruit', 3, 1.3)); place(-9.4, -31, E, () => stall('books', 2.8, 1.3), 3); place(9.4, -33, W, () => stall('lamps', 2.8, 1.3), 3);

  for (let i = 0; i < 70; i++) r(); // two outdoor counters stood here before the shops had insides

  // ---------------------------------------------------------------- loose props
  K.frame(0, 0, 0);
  for (const [x, z] of [[-5.5, 48.4], [5.5, 48.15], [5.4, 39.3], [-5.4, 17.5], [15.4, 9.4], [15.3, 8.7], [-15.4, 9.3], [-15.3, -16.8], [35.4, -5.4], [34.8, -5.5], [32, 20.6], [32, 21.3], [35.5, 29.4], [20, -5.5], [26.4, -2.1], [16, 26], [23, 29.5], [-29.2, -13.2], [-28.5, -13.4], [-17, -13.4], [7.4, 29.4]]) barrel(x, z, r.range(0.9, 1.12));
  for (const [x, z, n] of [[-5.5, 30.4, 3], [5.2, 30.4, 2], [14.6, -17.4, 0], [-15.2, 8.3, 2], [32, 8.4, 3], [28.5, -5.4, 2], [12, 29.4, 2], [-24, 5.2, 4]]) { if (!n) for (let i = 0; i < 4; i++) r.pick([0]); else sacks(x, z, n); }
  for (const [x, z, s] of [[-5.4, 18.2, 0.55], [5.4, 18.3, 0.6], [15.4, 1, 0.6], [15.3, 1.8, 0.5], [35.5, 4, 0.6], [35.4, 24, 0.55], [21, 26, 0.5], [-21, -13.4, 0.6], [-20.2, -13.5, 0.5], [-25.6, -13.4, 0.6], [11.4, -27, 0.6]]) box(x, z, s);
  cart(13.6, 5, 0.1); cart(-24.9, -12.4, E); cart(27.5, 26.3, E);
  // benches round the court
  for (const [x, z, yaw] of [[-1.2, -8, 0.0], [3, 6.8, Math.PI], [-11, -3, E]]) { K.push(x, 0, z, yaw); for (let i = 0; i < 4; i++) K.box('wood', -0.8, 0.44, -0.2 + i * 0.12, 1.6, 0.04, 0.1, 0x7a5a40, { swap: true }); for (const s of [-0.65, 0.6]) K.box('metal', s, 0, -0.18, 0.05, 0.44, 0.42, 0x2a2826); K.pop(); const w = Math.abs(Math.cos(yaw)) > 0.5; addCollider({ x0: x - (w ? 0.8 : 0.25), x1: x + (w ? 0.8 : 0.25), z0: z - (w ? 0.25 : 0.8), z1: z + (w ? 0.25 : 0.8), y0: 0, y1: 0.5, cam: false }); }
  // street lamps
  const post = (x, z, y = 0) => { K.frame(x, y, z); K.lathe('metal', 0, 0, 0, [[0.2, 0], [0.18, 0.25], [0.08, 0.4], [0.06, 1.2], [0.075, 1.25], [0.05, 1.3], [0.04, 3.3]], 10, 0x2c2e2c); for (const e of [-1, 1]) { const [p, r] = flow([[e * 0.03, 2.98, 0, 0.017, 0.017], [e * 0.12, 3.02, 0, 0.017, 0.017], [e * 0.24, 3.17, 0, 0.0165, 0.0165], [e * 0.36, 3.265, 0, 0.016, 0.016], [e * 0.465, 3.235, 0, 0.015, 0.015], [e * 0.5, 3.1, 0, 0.014, 0.014]], 7); K.loft('metal', p, r, 9, 0x2c2e2c); const [q, w] = flow([[e * 0.035, 3.2, 0, 0.009, 0.009], [e * 0.12, 3.225, 0, 0.009, 0.009], [e * 0.185, 3.17, 0, 0.009, 0.009], [e * 0.175, 3.095, 0, 0.0085, 0.0085], [e * 0.125, 3.09, 0, 0.008, 0.008], [e * 0.12, 3.13, 0, 0.007, 0.007]], 6); K.loft('metal', q, w, 7, 0x2c2e2c); } K.lathe('metal', 0, 2.95, 0, [[0.043, 0], [0.056, 0.012], [0.056, 0.05], [0.043, 0.062]], 14, 0x2c2e2c); for (const s of [-0.5, 0.5]) { lantern(s, 2.8, 0, 0.17, GOLD, 0.8, 1.35); K.tube('metal', [[s, 3.11, 0], [s, 3.03, 0]], 0.012, 6, 0x2c2e2c); K.lathe('metal', s, 3.03, 0, [[0.03, 0], [0.012, 0.03]], 8, 0x2c2e2c); } K.lathe('metal', 0, 3.28, 0, [[0.045, 0], [0.05, 0.03], [0.02, 0.07], [0.035, 0.1], [0.001, 0.15]], 8, 0x2c2e2c); solid(-0.12, -0.12, 0.24, 0.24, 3); };
  post(5.2, 3); post(-13.5, -10.5); post(12.8, -10.5); post(-2, -13.5); post(-27.8, -9); post(-27.8, 1.5); post(-6.5, -29.5, 3); post(6.5, -40, 3); post(-7.5, -40, 3);

  // ---------------------------------------------------------------- quay and water
  K.frame(-30, 0, -4);
  K.box('stone', -0.35, -2.2, -10, 0.6, 2.28, 8, 0xa89c8a, { skip: 'b' }); K.box('stone', -0.35, -2.2, -2, 0.6, 2.2, 2, 0xa89c8a, { skip: 'b' }); K.box('stone', -0.35, -2.2, 0, 0.6, 2.28, 10, 0xa89c8a, { skip: 'b' }); // open to the ferry stairs
  for (let z = -9; z <= 9.1; z += 2.25) { K.cyl('metal', 0.15, 0.08, z, 0.09, 0.62, 8, 0x262626, 0.07); K.lathe('metal', 0.15, 0.7, z, [[0.06, -0.01], [0.1, 0], [0.12, 0.05], [0.02, 0.12]], 8, 0x262626); if (z < 9 && z !== -2.25) { const p = []; for (let i = 0; i <= 8; i++) p.push([0.15, 0.62 - Math.sin(i / 8 * Math.PI) * 0.22, z + 2.25 * i / 8]); K.tube('metal', p, 0.018, 4, 0x1e1e1e); } }
  // moored boats: built in boats.js and afloat. The old draws are kept so the rest of the quarter is laid out as it was.
  const fleet = [], iron = [];
  /** ties: where the bow and stern lines are made fast; side: which gunwale carries the stern cleat and fenders. */
  const boat = (x, z, yaw, L, paint, trim, canopy, side, ties, more = {}) => {
    const big = L > 5.5, o = { x, z, yaw, L, B: big ? 1.9 : 1.55, F: big ? 0.56 : 0.46, D: big ? 0.30 : 0.24, paint, trim, canopy, side, ties, seed: 71 + fleet.length * 13, cloth: [[0x8a6a42, 0x7a4a34], [0x4d5a48, 0x8c7c58], [0x5c4638, 0x9a8256]][fleet.length % 3], lights: [], ...more };
    K.frame(x, -0.85, z, yaw); if (big) o.mast = 4.9 + r();
    const lamp = (lx, ly, lz, s, c, light) => { r(); const p = K.world(lx, ly + 0.1, lz); addLamp(p.x, p.y, p.z, c, light, 6.5, 0.7 + s); o.lights.push([lx, ly, lz, s, c]); };
    if (canopy) { lamp(0, 1.28, -L * 0.08, 0.15, AMBER, 1.0); lamp(0, 1.34, -L * 0.37, 0.13, ROSE, 0.5); } else if (more.ferry) o.lights.push([0, 1.62, L * 0.37, 0.15, AMBER]); else lamp(0, 1.12, L * 0.36, 0.12, GOLD, 0.6);
    if (big && !more.ferry) { r(); const p = K.world(0, o.mast * 0.8, -L * 0.02 + 0.2); addLamp(p.x, p.y, p.z, AMBER, 0.8, 6.5, 0.85); o.lights.push([0, o.mast * 0.8, -L * 0.02 + 0.2, 0.14, AMBER]); }
    fleet.push(o);
  };
  const Q = -29.85, stake = (x, z) => { K.frame(x, -2.4, z); K.lathe('wood', 0, 0, 0, [[0.13, 0, 0.3], [0.125, 1.7, 0.35], [0.12, 1.85, 0.8], [0.115, 2.75], [0.06, 2.86], [0.001, 2.87]], 9, 0x6a5844); K.lathe('metal', 0, 2.35, 0, [[0.112, 0], [0.126, 0], [0.126, 0.05], [0.112, 0.05]], 9, 0x2a2622); return [x, -0.12, z]; };
  boat(-31.55, -10.3, 0.05, 6.5, 0x2c5450, 0xa8884c, true, 1, [[Q, 0.50, -8.5], [Q, 0.50, -13]]); boat(-31.3, -1.1, -0.04, 4.7, 0x6e3022, 0xb8a888, false, 1, [[Q, 0.50, 0.5], [Q, 0.50, -4]]); boat(-31.75, 5.8, 0.10, 6, 0x4a4636, 0x7a3a26, true, 1, [[Q, 0.50, 5], [Q, 0.50, 2.75]], { z: 3.3 }); boat(-46, -21, 1.2, 7, 0x33485c, 0xb09a6a, true, 1, [stake(-42.0, -19.0), stake(-50.2, -23.2)]); boat(-53, 16, 0.5, 7, 0x5a3c2e, 0x8a9484, true, 1, [stake(-50.6, 20.4), stake(-55.6, 11.9)]);
  const waterMat = makeWater(); // finely divided only where the swell can be seen
  const wgeo = (() => { const X = [-150, -92], Z = [-140, -60, -40]; for (let x = -88.2; x < -30.1; x += 0.6) X.push(x); X.push(-30); for (let x = -29.4; x < -20.8; x += 0.7) X.push(x); for (let z = -30; z <= 22; z += 0.6) Z.push(z); for (let z = 23.3; z < 60; z += 1.3) Z.push(z); for (let z = 60; z < 93; z += 0.75) Z.push(z); for (let z = 93; z < 139; z += 0.9) Z.push(z); for (let z = 139.8, d = 1.6; z < 330; z += d, d *= 1.16) Z.push(z); const g = new THREE.PlaneGeometry(1, 1, X.length - 1, Z.length - 1), p = g.attributes.position; for (let j = 0, n = 0; j < Z.length; j++) for (let i = 0; i < X.length; i++, n++) p.setXYZ(n, X[i], -Z[j], 0); { /* east of the river wall there is only the harbour basin */ const I = g.index.array, k = []; for (let i = 0; i < I.length; i += 3) { const x = (p.getX(I[i]) + p.getX(I[i + 1]) + p.getX(I[i + 2])) / 3, z = -(p.getY(I[i]) + p.getY(I[i + 1]) + p.getY(I[i + 2])) / 3; if (x < -30 || z > 98.2 && z < 139) k.push(I[i], I[i + 1], I[i + 2]); } g.setIndex(k); } g.computeBoundingSphere(); return g; })();
  const water = new THREE.Mesh(wgeo, waterMat); water.rotation.x = -Math.PI / 2; water.position.set(0, -0.75, 0); water.receiveShadow = true; scene.add(water);
  // far shore silhouettes with lights
  const paneG = new THREE.PlaneGeometry(1, 1), farlit = new Instances(paneG, glow), townlit = new Instances(paneG, glow), qh = rng(77113), stood = [];
  /** A house on the edge of the town, whole on every side: it is looked at from the roads outside as well as from the streets. */
  const townhouse = (w, h, kind, rise, fine, lamps, yaw) => {
    const D = 8, n = Math.max(1, Math.round((h - 0.5) / 2.85)), H = n * 2.85 + 0.5, mat = qh.chance(0.6) ? 'brick' : 'plaster', col = new THREE.Color(qh.pick(mat === 'brick' ? [0x8a7468, 0x7c6a60, 0x94806e] : [0x8a8070, 0x7c7466, 0x86766a, 0x747a74])).multiplyScalar(qh.range(0.62, 0.85)).getHex(), trim = 0x6e675a, slate = qh.pick([0x4a4644, 0x54463e, 0x40464a]), X = w / 2, Z = D / 2, e = 0.36;
    K.box('stone', -X - 1.2, -1.6, -Z - 1.2, w + 2.4, 1.6 + qh() * 0.03, D + 2.4, 0x6a665e, { skip: 'b' }); K.box('stone', -X - 0.05, 0, -Z - 0.05, w + 0.1, 0.5, D + 0.1, 0x6a665e, { skip: 'b' }); K.box(mat, -X, 0.45, -Z, w, H - 0.45, D, col, { skip: 'b' });
    for (const [L, x, z, y] of [[w, 0, Z, 0], [w, 0, -Z, Math.PI], [D, X, 0, Math.PI / 2], [D, -X, 0, -Math.PI / 2]]) { K.push(x, 0, z, y); const m = Math.max(1, Math.floor(L / 2.05)), door = y === 0 || y === Math.PI ? qh.int(0, m - 1) : -1;
      for (let f = 0; f < n; f++) for (let i = 0; i < m; i++) { const c = (i + 0.5) * L / m - L / 2, y0 = 0.5 + f * 2.85, D1 = !f && i === door; if (!D1 && (y === Math.PI / 2 || y === -Math.PI / 2) && qh.chance(0.25)) continue; const ww = D1 ? 1.05 : 0.94, hh = D1 ? 2.15 : f === n - 1 && n > 1 ? 1.22 : 1.5, b = D1 ? y0 : y0 + 0.78, on = !D1 && qh.chance(lamps * (y === 0 ? 1 : 0.6));
        K.box('stone', c - ww / 2 - 0.10, b - (D1 ? 0 : 0.10), 0, ww + 0.20, hh + (D1 ? 0.12 : 0.22), 0.035, trim, { skip: 'd' }); K.wall(D1 ? 'wood' : 'glass', c - ww / 2, b, c + ww / 2, b + hh, 0.040, D1 ? 0x3a322a : 0x11151a); if (!D1) K.box('stone', c - ww / 2 - 0.16, b - 0.16, 0, ww + 0.32, 0.08, 0.13, trim, { skip: 'd' });
        if (on) (K.tag ? farlit : townlit).add(K.world(c, b + hh / 2, 0.046), ww * 0.97, hh * 0.97, 1, qh.pick([AMBER, GOLD, 0xd89a58]), yaw + y, qh.range(0.5, 1.25)); if (!D1 && fine) { K.box('wood', c - 0.03, b, 0.047, 0.06, hh, 0.02, 0x544c40, { skip: 'dtb' }); K.box('wood', c - ww / 2, b + hh * 0.52, 0.047, ww, 0.06, 0.018, 0x544c40, { skip: 'dlr' }); } }
      K.pop(); }
    const T = (a, b, c, d) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]) / 2, S = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / 2; K.quad('tile', a, b, c, d, [0, 0, L, S], slate); };
    if (kind !== 'flat' && kind !== 'dome') { // four slopes, or two and two gables, out over the walls
      const hip = kind === 'hip', x1 = X + (hip ? e : 0.22), z1 = Z + e, y0 = H - e * rise / Z + 0.06, r = hip ? Math.max(0.05, X - Z * 0.8) : x1, y1 = H + rise + 0.06; K.box('wood', -x1, y0 - 0.13, -z1, 2 * x1, 0.128, 2 * z1, 0x4a4238);
      T([-x1, y0, z1], [x1, y0, z1], [r, y1, 0], [-r, y1, 0]); T([x1, y0, -z1], [-x1, y0, -z1], [-r, y1, 0], [r, y1, 0]); if (hip) { T([x1, y0, z1], [x1, y0, -z1], [r, y1, 0], [r, y1, 0]); T([-x1, y0, -z1], [-x1, y0, z1], [-r, y1, 0], [-r, y1, 0]); } else for (const s of [1, -1]) { const g = s * X, c = s > 0 ? [[g, H - 0.1, Z], [g, H - 0.1, -Z], [g, H + rise, 0]] : [[g, H - 0.1, -Z], [g, H - 0.1, Z], [g, H + rise, 0]]; K.quad(mat, c[0], c[1], c[2], c[2], [0, 0, D / 3, rise / 3], col); }
      K.tube('tile', [[-r - 0.04, y1, 0], [r + 0.04, y1, 0]], 0.10, 7, slate); for (const s of qh.chance(0.5) ? [1, -1] : [qh.chance(0.5) ? 1 : -1]) { const cx = s * Math.max(0.3, X - (hip ? 2.0 : 0.65)), cz = -Z * 0.30, up = H + rise + 0.75; K.box('brick', cx - 0.45, H - 0.2, cz - 0.32, 0.9, up - H + 0.2, 0.64, 0x7a675c, { skip: 'b' }); K.box('stone', cx - 0.52, up, cz - 0.39, 1.04, 0.12, 0.78, trim); for (const o of [-0.22, 0.22]) K.lathe('brick', cx + o, up + 0.12, cz, [[0.13, 0], [0.11, 0.06], [0.10, 0.42], [0.125, 0.45], [0.09, 0.45], [0.085, 0.2]], 9, 0x8a6a58); }
    } else { K.box('stone', -X - 0.28, H - 0.06, -Z - 0.28, w + 0.56, 0.26, D + 0.56, trim); K.box(mat, -X, H + 0.2, -Z, w, 0.65, 0.3, col); K.box(mat, -X, H + 0.2, Z - 0.3, w, 0.65, 0.3, col); K.box(mat, -X, H + 0.2, -Z + 0.3, 0.3, 0.65, D - 0.6, col); K.box(mat, X - 0.3, H + 0.2, -Z + 0.3, 0.3, 0.65, D - 0.6, col);
      if (kind === 'dome') { const R = Math.min(w, D) * 0.36; K.lathe('stone', 0, H + 0.18, 0, [[R * 1.08, 0], [R * 1.08, 0.3], [R, 0.34], [R, 2.0], [R * 1.1, 2.1], [R * 1.1, 2.3], [R, 2.34]], 20, 0x7c766a); K.lathe('metal', 0, H + 2.5, 0, [[R, 0], [R * 0.985, R * 0.25], [R * 0.90, R * 0.55], [R * 0.72, R * 0.85], [R * 0.45, R * 1.08], [0.32, R * 1.17], [0.30, R * 1.17 + 0.7], [0.36, R * 1.17 + 0.74], [0.05, R * 1.17 + 1.3], [0.03, R * 1.17 + 2.1], [0.001, R * 1.17 + 2.12]], 20, 0x4c5a54); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.push(Math.sin(a) * R, H + 0.8, Math.cos(a) * R, a); K.box('stone', -0.28, 0, -0.06, 0.56, 1.25, 0.09, trim); K.wall('glass', -0.2, 0.08, 0.2, 1.17, 0.036, 0x11151a); K.pop(); } }
      else { K.box(mat, -X * 0.5, H + 0.18, -1.6, w * 0.5, 2.3, 3.2, col); K.box('stone', -X * 0.5 - 0.15, H + 2.48, -1.75, w * 0.5 + 0.3, 0.16, 3.5, trim); K.wall('glass', -0.42, H + 0.95, 0.42, H + 1.95, 1.606, 0x11151a); K.box('brick', X * 0.5 - 0.5, H + 2.6, -0.4, 0.8, 1.1, 0.7, 0x7a675c, { skip: 'b' }); } }
    if (kind === 'works') { const sx = X - 1.0, sz = -Z - 1.1, up = H + rise + 5; /* the tall chimney of a works, standing against the back of it */ K.lathe('brick', sx, -0.2, sz, [[1.0, 0], [1.0, 1.2], [0.84, 1.3], [0.52, up], [0.64, up + 0.1], [0.66, up + 0.5], [0.56, up + 0.6], [0.40, up + 0.6], [0.38, up - 1]], 16, 0x75645a); }
  };
  for (let L = 0; L < 2; L++) for (let i = 0; i < 40; i++) { // two ranks of roofs, stepped back
    const th = -1.62 + i * 0.081 + r() * 0.012, R = (L ? 112 : 86) + r() * 9, h = r.range(3, 8) * (L ? 1.7 : 1) * (r.chance(0.15) ? 1.6 : 1), w = Math.min(r.range(5, 10), R * 0.081 - 0.9), yaw = Math.PI / 2 + th; let X = -20 - Math.cos(th) * R, Z = -4 + Math.sin(th) * R; if (X < -62) X = Math.min(X, L ? -112 : -98); else Z = Math.sign(Z) * Math.max(Math.abs(Z), 86); // behind the near houses of the far bank, and beyond the bends of the river
    const t = r(), rise = t < 0.55 ? r.range(1.2, 3) : t < 0.68 ? 2 : t < 0.8 ? r.range(5, 9) * 0.28 : r.range(1, 3); for (let q = 0; q < 6; q++) if (r.chance(0.6)) { r(); r(); r(); }
    if (stood.some(([x, z, v]) => Math.hypot(x - X, z - Z) < (v + w) / 2 + 0.3) || X > -34 && X < 42 && Z > 40 && Z < 148 || X > -100 && X <= -20 && Z > 40) continue; // the square stands there now, and the river runs on past the bridge
    stood.push([X, Z, w]); K.tag = X < -62 ? 'skyline' : 0; K.frame(X, -0.1, Z, yaw); townhouse(w, h, t < 0.35 ? 'hip' : t < 0.55 ? 'gable' : t < 0.68 && !L ? 'dome' : t < 0.8 ? 'works' : 'flat', rise, !L, L ? 0.16 : 0.24, yaw);
  }
  K.tag = 0; { let z = 140.5; for (const [w, h, k, rise] of [[8.6, 8.9, 'hip', 2.4], [10.2, 6.1, 'gable', 2.8], [7.4, 11.7, 'flat', 0], [9.0, 8.9, 'gable', 2.6], [8.0, 6.1, 'hip', 2.2], [9.6, 8.9, 'works', 2]]) { K.frame(-24.9, 0, z + w / 2, W); townhouse(w, h, k, rise, true, 0.4, W); z += w + 0.35; }
    // and where the river turns away: the far side of the bend, and the banks down to it, small and dim in the haze
    K.box('stone', -110, -2.4, 236, 160, 2.45, 14, 0x6e675a, { skip: 'btlr' }); K.quad('sett', [-110, 0.05, 250], [50, 0.05, 250], [50, 0.05, 236], [-110, 0.05, 236], [0, 0, 40, 3.5], 0x8c8a84);
    const kinds = ['hip', 'gable', 'works', 'gable', 'flat', 'hip', 'gable', 'dome'], row = (x, z, dx, dz, n, yaw, m) => { for (let i = 0, s = 0; i < n; i++) { const k = kinds[(i * 3 + m) % 8], w = 7 + (i * 37 + m * 11) % 5, h = [6.1, 8.9, 6.1, 11.7, 8.9][(i * 2 + m) % 5]; K.frame(x + dx * (s + w / 2), 0, z + dz * (s + w / 2), yaw); townhouse(w, h, k, 2.1 + (i * 7 + m) % 4 * 0.3, false, 0.28, yaw); s += w + (i % 3 === 1 ? 2.2 : 0.35); } };
    row(-100, 243, 1, 0, 13, Math.PI, 1); row(-93.2, 122, 0, 1, 10, E, 4); row(-24.9, 200, 0, 1, 3, W, 2); } // the quay below the bridge

  // ---------------------------------------------------------------- overhead: wires, strings, lanterns
  K.frame(0, 0, 0);
  const cat = (a, b, sag, n = 14) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t), a[2] + (b[2] - a[2]) * t]); } return p; };
  function at(p, t) { const x = t * (p.length - 1), i = Math.min(p.length - 2, x | 0), f = x - i; return [0, 1, 2].map(k => p[i][k] + (p[i + 1][k] - p[i][k]) * f); }
  const HANG = { wire: 0, bulbs: 0.14, paper: 0.8, flags: 0.4, laundry: 0.95 };
  /** A line across the street. a and b are where it should go; the rig finds wall to fix it to there, unless tie says the end is already made fast. */
  function string(a, b, sag, mode, tie = {}) {
    const len0 = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), live = mode === 'wire' || mode === 'bulbs', S = tie.a && tie.b ? { a: { q: a }, b: { q: b } } : rig.refresh().span(a, b, (p, q) => cat(p, q, sag, 8), { tie, dirs: tie.dirs, hang: HANG[mode], wide: mode === 'paper' ? 0.28 : 0 });
    if (S) { rig.fixing(S.a, live); rig.fixing(S.b, live); a = S.a.q; b = S.b.q; } else { quiet = K.mute = true; }
    K.frame((a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2); const o = [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2], A = a.map((v, i) => v - o[i]), B = b.map((v, i) => v - o[i]), p = cat(A, B, sag); if (mode !== 'laundry') K.tube('metal', p, mode === 'wire' ? 0.012 : 0.010, 4, 0x0d0d0e);
    const len = Math.hypot(...A.map((v, i) => v - B[i]));
    if (mode === 'bulbs') { const n = Math.round(len0 / 0.75); for (let i = 1; i < n; i++) { const q = at(p, i / n); K.lathe('metal', q[0], q[1] - 0.05, q[2], [[0.017, 0], [0.02, 0.012], [0.017, 0.045], [0.006, 0.062]], 6, 0x1c1a18); bulb(K.world(q[0], q[1] - 0.085, q[2]), 0.042, 0xffb468, 4.2); if (i % 5 === 2) lamp(q[0], q[1] - 0.1, q[2], AMBER, 0.55, 7, 0.35); } }
    if (mode === 'paper') { const n = Math.max(2, Math.round(len0 / 1.9)); for (let i = 1; i < n; i++) { const q = at(p, i / n), s = r.range(0.17, 0.3); K.tube('metal', [q, [q[0], q[1] - 0.18, q[2]]], 0.006, 4, 0x111111); lantern(q[0], q[1] - 0.17 - s * 1.15, q[2], s, r.pick([AMBER, AMBER, ROSE, GOLD, PALE]), i % 2 ? 0.9 : 0.35); } }
    if (mode === 'flags') { const n = Math.round(len0 / 0.5); for (let i = 0; i < n; i++) { const q = at(p, (i + 0.5) / n), c = r.pick([0x8a3a28, 0xb08a4a, 0x2f5a58, 0xb8a888]), W = Math.min(0.32, len / n * 0.7); K.sheet('cloth', 2, 2, (u, v) => { const t = at(p, Math.min(1, Math.max(0, (i + 0.5) / n + (u - 0.5) * W * (1 - v * 0.95) / len))); return [t[0], (v ? q[1] : t[1]) + 0.004 - v * 0.38, t[2]]; }, c, (u, v) => v); } }
    if (mode === 'laundry') laundry(A, B, Math.round(len0 / 0.9), p);
    quiet = K.mute = false; return S;
  }
  rig.refresh();
  let k = 0; for (let z = 12; z < 55; z += 2.7) { const m = ['paper', 'wire', 'bulbs', 'flags', 'wire', 'bulbs'][k++ % 6]; string([-6, r.range(4.6, 6.6), z + r.range(-1, 1)], [6, r.range(4.6, 6.6), z + r.range(-1.5, 1.5)], r.range(0.4, 0.9), m); string([-6, r.range(6.5, 9.5), z + r.range(-2, 2)], [6, r.range(6.5, 9.5), z + r.range(-3, 3)], r.range(0.2, 0.7), 'wire'); }
  for (let i = 0; i < 10; i++) r(); // five wires once ran the length of the street and stopped in mid-air; the pole line carries that supply
  for (const [x, y, z] of [[-16, 6.2, 8], [-6, 6.4, 10], [4, 6.6, 10], [16, 6.4, 6], [16, 6.6, -3 - 6], [6, 6.6, -18], [-7, 6.6, -18], [-16, 6.4, -15]]) string([-5.5, 6.4, -4], [x, y, z], 1.0, r.pick(['bulbs', 'paper', 'bulbs']), { a: true });
  for (let i = 0; i < 9; i++) string([-16, r.range(7, 10), r.range(-17, 9)], [16, r.range(7, 10), r.range(-17, 9)], r.range(0.8, 1.6), 'wire');
  for (let x = 17.5, j = 0; x < 35; x += 2.1) { string([x, r.range(4.2, 6), -6], [x + r.range(-1, 1), r.range(4.2, 6), -1.5], 0.3, ['laundry', 'paper', 'wire', 'flags'][j++ % 4]); string([x, r.range(6, 9), -6], [x + r.range(-2, 2), r.range(6, 9), -1.5], 0.2, 'wire'); }
  for (let z = 0, j = 0; z < 25; z += 2.2) { string([31.5, r.range(4.2, 6), z], [36, r.range(4.2, 6), z + r.range(-1, 1)], 0.3, ['paper', 'laundry', 'bulbs', 'wire'][j++ % 4]); string([31.5, r.range(6, 9), z], [36, r.range(6, 9), z + r.range(-2, 2)], 0.2, 'wire'); }
  for (let x = 8, j = 0; x < 31; x += 2.3) { string([x, r.range(4.2, 6), 25.5], [x + r.range(-1, 1), r.range(4.2, 6), 30], 0.3, ['bulbs', 'laundry', 'paper', 'flags'][j++ % 4]); string([x, r.range(6, 9), 25.5], [x + r.range(-2, 2), r.range(6, 9), 30], 0.2, 'wire'); }
  for (const z of [-28, -32, -36, -40]) string([-12, r.range(7.6, 8.6), z], [12, r.range(7.6, 8.6), z + r.range(-2, 2)], 1.0, z % 8 ? 'bulbs' : 'paper');
  for (const z of [-19.5, -23.5]) string([-5, 7.4, z], [5, 7.4, z], 0.6, 'paper');
  string([-27.8, 3.33, -9], [-16, 6, -13], 0.35, 'bulbs', { a: true }); string([-16, 5.6, 5.5], [-27.8, 3.33, 1.5], 0.2, 'paper', { b: true });

  // ---------------------------------------------------------------- Tallow Row, dressed: a second roof of canvas, the wiring, hanging trade signs
  { const across = s => ({ dirs: [[s, 0, 0]], b: false }), q = d2, slung = (x0, x1, z0, z1, y0, y1, c, sag = 0.3) => { // canvas on four lines from the wall out over the street
      rig.refresh(); const s0 = Math.sign(x0), W0 = x1 - x0, free = (dy, dz) => { // keep it off the house fronts, and off whatever already hangs there
        let front = 9; for (let i = 0; i <= 6; i++) for (const y of [-0.1, 0.35]) { const o = [s0 * 3, y0 + dy + y, z0 + dz + (z1 - z0) * i / 6], h = rig.hit(o, [s0 * 8, o[1], o[2]]); front = Math.min(front, h ? 3 + h.t * 5 : 8); } if (front < 4.6) return null;
        const X0 = s0 * (Math.min(5.9, front) - 0.22), X1 = X0 + W0; for (let i = 0; i <= 4; i++) for (const h of [0.2, 0, -sag, -sag - 0.25]) { const z = z0 + dz + (z1 - z0) * i / 4; if (rig.hit([X0, y0 + dy + h, z], [X1, y1 + dy + h, z])) return null; } return [X0, X1]; };
      let at0 = null, dy = 0, dz = 0; for (const [a, b] of [[0, 0], [0.2, 0], [-0.2, 0], [0, 0.4], [0, -0.4], [0.3, 0.5], [0.3, -0.5], [0.5, 0], [0, 0.9], [0, -0.9], [0.5, 0.9], [0.5, -0.9], [0.7, 0.4], [0.7, -0.4], [0.3, 1.4], [0.3, -1.4], [0.9, 0], [1.1, 0.8], [1.1, -0.8]]) { at0 = free(a, b); if (at0) { dy = a; dz = b; break; } }
      if (at0) { [x0, x1] = at0; y0 += dy; y1 += dy; z0 += dz; z1 += dz; } else K.mute = true;
      K.frame(0, 0, 0); const e = 0.05, n = 10, C0 = new THREE.Color(c), seams = q.int(2, 4), ph = q() * 9;
      const f = (u, v) => { const pull = 1 - 0.07 * Math.sin(u * Math.PI), pv = 1 - 0.07 * Math.sin(v * Math.PI); return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * sag + Math.sin(u * 11 + ph) * Math.sin(v * 7) * 0.02, (z0 + z1) / 2 + (z1 - z0) * (v - 0.5) * pull]; };
      K.sheet('cloth', n, n, f, (u, v) => C0.clone().multiplyScalar((Math.abs((v * seams) % 1 - 0.5) > 0.46 ? 0.62 : 1) * (0.78 + 0.22 * Math.sin(u * 6 + v * 8 + ph) ** 2) * (1 - 0.3 * Math.sin(u * 3.14) * Math.sin(v * 3.14))), (u, v) => Math.sin(u * 3.14) * Math.sin(v * 3.14) * 0.5 + e, x1 - x0, z1 - z0);
      K.mute = false; if (!at0) return;
      for (const [u, v, dz] of [[0, 0, -0.35], [0, 1, 0.35], [1, 0, -0.9], [1, 1, 0.9]]) { const p = f(u, v), s = u ? -s0 : s0, S = rig.span(p, [s * 5.8, p[1] + (u ? 1.9 : 0.3), p[2] + dz], (m, n) => cat(m, n, u ? 0.05 : 0.004, 6), { tie: { a: true }, dirs: [[s, 0, 0]], low: 3.2 }); if (!S) continue; rig.fixing(S.b); K.frame(0, 0, 0); K.tube('cloth', cat(p, S.b.q, u ? 0.05 : 0.004, 6), 0.008, 4, 0x5a4c38); K.lathe('metal', p[0], p[1] - 0.012, p[2], [[0.001, 0], [0.02, 0.002], [0.02, 0.022], [0.001, 0.024]], 6, 0x4a4238); }
      const a = f(0, 0), b = f(1, 1); addCollider({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0, z1, y0: Math.min(a[1], b[1]) - sag, y1: Math.max(a[1], b[1]) + 0.1, body: false }); };
    let i = 0; for (const z of [53, 48.6, 41.6, 34.5, 30.4, 24.6, 18.2]) { const s = i % 2 ? 1 : -1, l = q.range(2.5, 3.5), y = q.range(3.75, 4.3); slung(s * 5.35, s * (5.35 - l), z - q.range(1.0, 1.5), z + q.range(1.0, 1.5), y, y - q.range(0.1, 0.5), q.pick([0x9a8a6c, 0x6c7466, 0x7a4a38, 0x4c5e66, 0xa89470, 0x84705a]), q.range(0.22, 0.42)); i++; }
    // poles carry the supply: crossarms, insulators, a transformer, and drops to every house
    const poles = [[5.45, 52.2], [-5.5, 39], [5.45, 25.2], [-5.5, 12.6]], tops = [], ARM = [0.3, 0.75, 1.2, 1.62], WALLS = new Set(['plaster', 'brick', 'stone', 'wood', 'glass', 'window', 'tile', 'iron']);
    for (const pole of poles) {
      const z = pole[1], side = Math.sign(pole[0]), d = -side; let x = Math.abs(pole[0]); rig.refresh(); for (const y of [3, 3.8, 4.6, 5.5, 6.4, 7.2]) for (const e of [-0.12, 0, 0.12]) { const h = rig.hit([side * 4, y, z + e], [side * 7, y, z + e]); if (h && WALLS.has(h.mat)) x = Math.min(x, 4 + h.t * 3 - 0.15); } x *= side; // clear of the jetties
      K.frame(x, 0, z); K.cyl('wood', 0, 0, 0, 0.12, 7.6, 8, 0x4e3e30, 0.085); solid(-0.12, -0.12, 0.24, 0.24, 4); for (const y of [6.3, 7.0]) { K.box('wood', Math.min(-d * 0.12, d * 1.75), y, -0.13, 1.87, 0.09, 0.09, 0x4a3a2c, { swap: true }); K.tube('metal', [[d * 0.05, y - 0.5, -0.09], [d * 0.8, y + 0.01, -0.09]], 0.014, 4, 0x2a2826); K.lathe('metal', 0, y + 0.02, 0, [[0.085, 0], [0.1, 0.005], [0.1, 0.045], [0.085, 0.05]], 10, 0x2a2826); for (const o of ARM) { const X = d * o; K.lathe('glass', X, y + 0.08, -0.085, [[0.03, 0], [0.045, 0.03], [0.03, 0.05], [0.045, 0.08], [0.02, 0.11]], 7, 0x8a9a90); } }
      K.cyl('metal', d * 0.27, 5.0, 0, 0.17, 0.62, 12, 0x4a5250); for (const y of [5.12, 5.46]) K.box('metal', d * 0.13 - 0.06, y, -0.05, 0.12, 0.05, 0.1, 0x2a2826); for (let a = 0; a < 3; a++) { const X = d * (0.2 + a * 0.07); K.lathe('glass', X, 5.61, 0, [[0.024, 0], [0.034, 0.02], [0.022, 0.035], [0.034, 0.055], [0.016, 0.08]], 7, 0x8a9a90); K.tube('metal', [[X, 5.68, 0], [X + d * 0.05, 5.95 + a * 0.05, -0.02], [d * ARM[a % 2], 6.2, -0.06], [d * ARM[a % 2], 6.4, -0.085]], 0.01, 4, 0x111111); }
      for (let k = 0; k < 9; k++) { const y0 = 2.6 + k * 0.1, R = 0.117 - k * 0.0006; K.tube('metal', Array.from({ length: 9 }, (_, t) => [Math.cos(t * 0.785 + k) * R, y0 + t * 0.012, Math.sin(t * 0.785 + k) * R]), 0.007, 3, 0x141414); }
      K.push(0, 1.5, 0.108); K.box('metal', -0.1, 0, 0, 0.2, 0.3, 0.07, 0x5a625c); K.pop(); K.tube('metal', [[0, 1.78, 0.14], [0, 2.62, 0.105]], 0.012, 5, 0x3a3e3c); tops.push([x, 7.08, z - 0.085, d]);
      for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1; string([x, 6.345 + (k % 2) * 0.7, z], [s * 5.85, q.range(4.4, 8.6), z + q.range(-6.5, 6.5)], q.range(0.15, 0.7), 'wire', { a: true, dirs: [[s, 0, 0]] }); }
    }
    for (let k = 0; k + 1 < tops.length; k++) for (let o = 0; o < 4; o++) for (const dy of [0, -0.7]) string([tops[k][0] + tops[k][3] * ARM[o], tops[k][1] + dy + 0.09, tops[k][2]], [tops[k + 1][0] + tops[k + 1][3] * ARM[3 - o], tops[k + 1][1] + dy + 0.09, tops[k + 1][2]], q.range(0.45, 0.75), 'wire', { a: true, b: true });
    // slack bundles along both fronts, looped at the brackets
    rig.refresh(); for (const s of [-1, 1]) {
      const at1 = []; for (let z = 11; z < 55.5; z += 0.45) for (const y of [3.2, 3.05, 2.9]) { const p = rig.face([s * 4.9, y, z], [s, 0, 0], 1.6, 0.08); if (p && !rig.hit([p[0] - s * 0.16, y, z - 0.2], [p[0] - s * 0.16, y, z + 0.2])) { at1.push(p); break; } }
      const loop = (a, b, k) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); return cat([a[0] - s * (0.05 + k * 0.022), a[1] - k * 0.03, a[2]], [b[0] - s * (0.05 + k * 0.022), b[1] - k * 0.03, b[2]], L * (0.03 + k * 0.014), 6); };
      let run = [], i = 0; const lay = () => { if (run.length > 1) for (const [j, p] of run.entries()) {
        K.frame(...p, s < 0 ? E : W); K.box('metal', -0.02, -0.14, -0.004, 0.04, 0.2, 0.012, 0x3a3e3c); K.box('metal', -0.02, -0.14, 0.004, 0.04, 0.02, 0.15, 0x3a3e3c); K.box('metal', -0.02, 0.02, 0.004, 0.04, 0.015, 0.15, 0x3a3e3c); K.box('metal', -0.02, -0.14, 0.142, 0.04, 0.175, 0.012, 0x3a3e3c);
        K.frame(0, 0, 0); if (j) for (let k = 0; k < 4; k++) K.tube('metal', loop(run[j - 1], p, k), 0.011, 4, 0x111111);
        if (!j || j === run.length - 1) for (let k = 0; k < 4; k++) { const e = j ? 1 : -1, X = p[0] - s * (0.05 + k * 0.022), Y = p[1] - k * 0.03; K.tube('metal', [[X, Y, p[2]], [X, Y, p[2] + e * 0.08], [p[0] - s * 0.03, Y - 0.02, p[2] + e * 0.15], [p[0] + s * 0.03, Y - 0.02, p[2] + e * 0.16]], 0.011, 4, 0x111111); } } run = []; };
      while (i < at1.length) { const a = at1[i]; if (!run.length) run.push(a); let j = -1; for (let n = i + 1; n < at1.length && at1[n][2] - a[2] < 4.4; n++) if (Math.abs(at1[n][0] - a[0]) < 0.5 && [0, 3].every(k => rig.clear(loop(a, at1[n], k)))) j = n; if (j < 0) { lay(); i++; } else { run.push(at1[j]); i = j; } } lay(); }
    // trade signs hung out over the walk, at uneven heights
    const hung = (s, z, y, w, id) => { rig.refresh(); let F = null; // where arm and stay both meet the same flat of wall and the board swings free
      for (const [dy, dz] of [[0, 0], [0, 0.35], [0, -0.35], [-0.2, 0], [0.2, 0], [0, 0.7], [0, -0.7], [-0.2, 0.5], [-0.2, -0.5], [0.3, 0.5], [0.3, -0.5], [0, 1.1], [0, -1.1], [-0.3, 1], [-0.3, -1], [0.4, 1], [0.4, -1], [0, 1.6], [0, -1.6]]) { const Y = y + dy, Z = z + dz, a = rig.face([s * 4.6, Y + 0.34 + w / 4, Z], [s, 0, 0], 2, 0.05), b = rig.face([s * 4.6, Y + 0.8 + w / 4, Z], [s, 0, 0], 2, 0.05); if (!a || !b || Math.abs(a[0] - b[0]) > 0.01) continue; let ok = true;
        for (const e of [-0.1, 0, 0.1]) for (const h of [-0.1, w / 8, w / 4 + 0.1, w / 4 + 0.4]) if (rig.hit([a[0] - s * 0.1, Y + h, Z + e], [a[0] - s * (w + 0.5), Y + h, Z + e])) ok = false; if (ok) { F = a; y = Y; break; } }
      K.mute = !F; if (F) K.frame(F[0], 0, F[2], s < 0 ? E : W); for (const [Y, e] of [[y + 0.34 + w / 4, 0.1], [y + 0.8 + w / 4, 0.08]]) K.box('metal', -0.03, Y - e / 2, -0.004, 0.06, e, 0.016, 0x1c1a18); K.tube('metal', [[0, y + 0.34 + w / 4, 0], [0, y + 0.34 + w / 4, w + 0.35]], 0.02, 5, 0x1c1a18); K.tube('metal', [[0, y + 0.8 + w / 4, 0], [0, y + 0.35 + w / 4, w * 0.8]], 0.011, 4, 0x1c1a18); for (const t of [0.35, w + 0.12]) K.tube('metal', [[0, y + w / 4, t], [0, y + 0.34 + w / 4, t]], 0.007, 3, 0x1c1a18);
      const h = w / 4, u = (id & 3) / 4, v = 1 - ((id >> 2) + 1) / 16, uv = [u, v, u + 0.25, v + 0.0625], tilt = q.range(-0.03, 0.03); K.box('wood', -0.02, y - 0.03, 0.2, 0.04, h + 0.06, w + 0.06, 0x3a2a20);
      K.quad('sign', [0.022, y - tilt, 0.23 + w], [0.022, y, 0.23], [0.022, y + h, 0.23], [0.022, y + h - tilt, 0.23 + w], uv); K.quad('sign', [-0.022, y, 0.23], [-0.022, y - tilt, 0.23 + w], [-0.022, y + h - tilt, 0.23 + w], [-0.022, y + h, 0.23], uv); K.mute = false; };
    let id = 3; for (const [s, z, y, w] of [[1, 47.4, 3.0, 1.3], [-1, 48.9, 3.25, 1.05], [-1, 37.4, 3.1, 1.4], [1, 40.4, 3.35, 1.1], [1, 36.1, 2.95, 1.3], [-1, 30.9, 3.3, 1.2], [-1, 24.6, 3.0, 1.35], [1, 28.4, 3.5, 1.5], [1, 18.2, 3.05, 1.2], [-1, 18.4, 3.4, 1.3], [1, 12.4, 3.1, 1.2]]) { hung(s, z, y, w, id); id = 2 + (id * 3 + 5) % 30; }
    // paste-ups, slates and pots of green against the walls
    for (const [s, z, k] of [[1, 41.2, 0], [1, 41.65, 3], [-1, 36.2, 1], [-1, 23.2, 4], [-1, 23.65, 0], [1, 30.2, 2], [1, 12.2, 1], [-1, 48.2, 2]]) { const w = 0.42, y = q.range(1.25, 1.5), u = k / 8, t = q.range(-0.02, 0.02), F = rig.face([s * 5.2, y + 0.42, z], [s, 0, 0], 1.4, 0.23); if (!F) continue; K.frame(F[0], 0, z, s < 0 ? E : W); K.quad('sign', [-w / 2, y, 0.005], [w / 2, y + t, 0.005], [w / 2 - t, y + w * 2, 0.005], [-w / 2 - t, y + w * 2, 0.005], [u, 0, u + 0.125, 0.25]); }
    for (const [x, z] of [[-5.55, 35.8], [5.6, 35.75], [5.55, 41.05], [-5.6, 25.0], [5.6, 12.0]]) { K.frame(x, 0, z); const s = q.range(0.8, 1.1); K.lathe('plain', 0, 0, 0, [[0.17 * s, 0, 0.5], [0.24 * s, 0.32 * s], [0.27 * s, 0.34 * s], [0.27 * s, 0.4 * s], [0.22 * s, 0.4 * s], [0.02, 0.36 * s]], 12, 0x8a5238); plants(-0.12, 0.38 * s, 0, 0.24, 18); solid(-0.22, -0.22, 0.44, 0.44, 0.6); }
    // a barrow of greens and stacked empties break up the long walls
    for (const [x, z, n] of [[5.5, 35.0, 3], [-5.5, 28.9, 2], [-5.45, 47.0, 3], [5.5, 17.0, 2]]) for (let k = 0; k < n; k++) { K.frame(x, k * 0.27, z + q.range(-0.05, 0.05), (x < 0 ? E : W) + q.range(-0.12, 0.12)); crop1(0, 0.0, 0, 0.56, 0.4, 0, k === n - 1 ? GROW[[3, 9, 0, 6][(z | 0) % 4]] : ['root', 0.05, [0x5a4430], 0]); if (!k) solid(-0.3, -0.24, 0.6, 0.48, 0.8); }
  }

  // ---------------------------------------------------------------- the west and east loops, laid out from their own draws
  r = rng(70707); d2 = rng(5150);
  const places = buildPlaces({ K, cord, scene, mats, plots, PASS, rng, get r() { return r; }, get d2() { return d2; }, lamp, lantern, bulb, glass, band, building, stall, place, box, barrel, sacks, post, plants, railing, wallLamp, board, banner, solid, camBox, put, crop1, strung, slate, laundry, string, pave, boat, awning, smoke, vendors, browsers, water, E, W });
  r = rng(31337); d2 = rng(2718); const bank = buildBank({ building, hush: v => quiet = v, plots, rear: places.rear, pave, post, K, rng, lantern, glass, smoke, solid, camBox, barrel, box, sacks, scene, mats, T }); delete places.rear; /* builders are let go, with the raw geometry they hold */
  // her sisters and her neighbours over there: the ferry herself, two boats at the wharf and one turned up on trestles for tarring
  boat(-36.22, -5, 0, 6.6, 0x24363c, 0xb89a54, false, 1, [[-34.78, -0.02, -4.14], [-34.88, 0.44, -6.11]], { B: 2.0, F: 0.46, D: 0.28, ferry: true, wall: -35, seed: 907 });
  boat(-76.65, -8.0, 0.03, 5.2, 0x4e4a3a, 0x8a5a34, false, -1, [[-78.45, 0.3, -5.2], [-78.45, 0.3, -10.4]], { wall: -77.86, edge: [-77.86, 0.18], seed: 911 }); boat(-76.7, 5.0, Math.PI - 0.04, 4.9, 0x5e2e24, 0xa89878, false, 1, [[-78.45, 0.3, 3.0], [-78.45, 0.3, 7.2]], { wall: -77.86, edge: [-77.86, 0.18], seed: 914 });
  for (const [x, z, yaw, paint, trim, trade, seed] of [[-46.6, 46, 0, 0x3a2e26, 0x8c3f2c, 'casks', 931], [-71.4, 136, -Math.PI, 0x28413c, 0xb4a684, 'nets', 937]]) fleet.push({ x, z, yaw, L: 6.6, B: 2.0, F: 0.46, D: 0.28, paint, trim, trade, seed, side: 1, ties: [], lights: [[0, 1.62, 2.44, 0.15, AMBER]] }); // two that are never moored: they go round by the Long Bridge all night
  for (const o of fleet) { const quay = o.ties?.[0]?.[0] === Q; if (quay) o.edge = [-30.35, 0.08]; if (o.edge) for (const [x, y, z] of o.ties) { K.frame(0, 0, 0); const r = quay ? 0.088 : 0.099; tieUp(K, x, y - 0.030, z, r - 0.012, 0x9a8866); } } // each line is hitched round its bollard
  r = rng(60611); const drowned = buildDrowned({ K, scene, pave, solid, glass, barrel, waterMat }, bank.kit); const down = buildDownmarket({ K, scene, q: rng(71177), ...drowned.tools }); const yard = bank.kit; delete bank.kit; r = rng(86028); d2 = rng(4799); const fresh = (seed, f) => { const a = r, b = d2; r = rng(seed); d2 = rng(seed + 1); f(); r = a; d2 = b; }, past = n => { while (n--) r(); }; const square = buildSquare({ fresh, past, K, scene, building, pave, arch, lantern, wallLamp, solid, camBox, glass, rng, stall, awning, board, bulb, vendors, browsers, pail, bucketful }); const long = buildLong({ K, lantern, solid, glass }, yard); let harbour; fresh(90101, () => { harbour = buildHarbour({ K, scene, building, pave, lantern, wallLamp, solid, camBox, glass, band, lamp, bulb, boxes: box, barrel, sacks, rng, T, patch }); }); K.tag = 0;
  for (const k in bank.mats) if (mats[k]) throw new Error('two materials called ' + k);
  for (const { mat, p } of K.b.values()) if (mat === 'leaf') { for (let i = 0; i < p.length; i += 3) if (p[i] > -13.3 && p[i] < -12.3 && p[i + 2] > 24 && p[i + 2] < 56.2 && p[i] > -13.02) p[i] = -13.02; } // what climbs the far side of the Tallow Row houses stays outside their stairs
  const statics = K.build(scene, { ...mats, ...bank.mats, ...harbour.mats }, ['cloth', 'leaf', 'blade', 'bush', 'frond']).flatMap(m => ['farm', 'bank', 'bankfine', 'face', 'harbour', 'ship'].includes(m.userData.tag) ? chop(m, m.userData.tag === 'farm' ? 30 : 36) : [m]); [harbour.list, harbour.ship, harbour.fine] = ['harbour', 'ship', 'shipfine'].map(t => statics.filter(m => m.userData.tag === t)); bank.far.list = statics.filter(m => m.userData.tag === 'inn' || m.userData.tag === 'innfine' || m.userData.tag === 'innroom'); for (const m of bank.far.list) { m.userData.range = m.userData.tag === 'innfine' ? 60 : m.userData.tag === 'innroom' ? 34 : 420; m.visible = false; } bank.far.mats = { ...mats, ...bank.mats }; townlit.build(scene); bank.farm.skyline = [farlit.build(scene), ...statics.filter(m => m.userData.tag === 'skyline')]; /* the roofs that close the view from the quarter: from the gallery one looks past them, to the fields */ bank.farm.list.push(...statics.filter(m => m.userData.tag === 'farm')); for (const m of statics) if (m.name === 'roof') { m.castShadow = false; m.renderOrder = 4; }
  mats.window.name = 'window';
  fleet.push({ up: [-82.6, 1.29, 7.25, 0, -0.029], L: 4.5, B: 1.5, F: 0.42, D: 0.26, paint: 0x3c3a34, trim: 0x6e4a34, seed: 921 });
  const boats = new Boats(scene, mats, fleet, { geo: lanternGeo, mat: paper.mat }, T); for (const o of fleet) if (o.garden) places.groups.garden.push(o.g);
  for (const h of homes) rooms.push(...upstairs(h));
  rooms.push(...tenement(nine)); const ninth = houseDoors(nine, rooms), sight = houseView(rooms, ninth); for (const m of rooms) if (m.tall?.home) { const h = m.tall.home, y = h.y + SILL; for (const [x0, z0, x1, z1, y1] of m.solid) shopCollider(NINE, x0 + h.a, z0 + NINE.z, x1 + h.a, z1 + NINE.z, { at: [y - 0.9, y + 1.9], y0: y, y1: y + y1 }); }
  { const own = lanternHouse(wick); rooms.push(...own); for (const m of own) { const t = m.tall, z = t.home ? WICK.z : 0, a = t.home ? t.home.a : 0, y = t.ground ? 0 : t.y; for (const [x0, z0, x1, z1, y1] of m.solid) shopCollider(WICK, x0 + a, z0 + z, x1 + a, z1 + z, { at: t.ground ? [-9, 1.9] : [y - 0.9, y + 1.9], y0: y, y1: y + y1 }); } for (const [x0, z0, x1, z1, y1] of ROOF_SOLID) shopCollider(WICK, x0, z0, x1, z1, { at: [8.3, 12], y0: WICK.Y[3], y1: WICK.Y[3] + y1 }); }
  for (const m of rooms) if (m.up) for (const [x0, z0, x1, z1, y1] of m.solid) shopCollider(m.up.shop, x0, z0 + m.up.z, x1, z1 + m.up.z, { y0: m.up.y, y1: m.up.y + y1, lv: 2, ym: 2.2 });
  for (const m of rooms) if (m.walk) for (const [x0, z0, x1, z1, y1, y0 = -5] of m.solid) shopCollider(m.walk, x0, z0, x1, z1, { y0: m.walk.y + y0, y1: m.walk.y + y1, ...m.walk.up && { lv: 1, ym: 2.2 } });
  const shops = makeShops(scene, T, rooms); { const own = wickDoors(wick, rooms), look = wickView(rooms, own); shops.hall = [...ninth, ...own]; shops.nine = (...a) => { sight(...a); look(...a); }; } const B = (x, z, id) => { const w = WALK.find(w => w.id === id), y = w.id === 'terr' ? TERRACE_Y : 0; return { pos: new THREE.Vector3(x, y + 1.9, z), lo: new THREE.Vector3(w.x0, y, w.z0), hi: new THREE.Vector3(w.x1, y + 13, w.z1), id }; };
  const probes = [B(0, 48, 'row'), B(0, 36, 'row'), B(0, 22, 'row'), B(4, -3, 'court'), B(-23, -4, 'quay'), B(33.7, 2, 'laneE'), B(33.7, 17, 'laneE'), B(23, 27.7, 'laneS'), B(0, -34, 'terr'), B(-81, -1, 'wharf')];
  for (const p of panes) { const c = new THREE.Vector3(p.x + p.w / 2, 1.5, 0.2).applyMatrix4(p.frame); let best = 1e9; for (const q of probes) { const inside = c.x > q.lo.x && c.x < q.hi.x && c.z > q.lo.z && c.z < q.hi.z, d = c.distanceTo(q.pos) + (inside ? 0 : 100); if (d < best) { best = d; p.probe = q; } } }
  const glassware = makeGlass(scene, panes, probes);
  const parts = [bulbs.build(scene), paper.build(scene), ...Object.values(crop).flatMap(i => i.buildCells(scene, 40, true))];
  return { homes, nine, wick, bank, drowned, down, square, harbour, statics, parts, crop, water, boats, beacon, dial, mats, smoke, vendors, browsers, glow, shops, plots, places, probes, panes: glassware, tris: K.tris + shops.tris + boats.tris };
}
