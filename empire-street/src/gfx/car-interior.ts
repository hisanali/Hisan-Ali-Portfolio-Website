// What stands inside a car: sculpted seats, a dashboard with dials and a screen, the steering wheel, pedals,
// door linings, carpets and a lined roof. Only the vehicles somebody can drive get one; it is made once for
// each model and shared.

import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { DriveKind, VehicleSpec } from '../valley/vehicles';
import { Builder, MAT, crafted, type WheelPart } from './builder';
import type { CarCabin, Skin } from './car-body';
import { CAR_GLASS, doorWindow, openShell, planCabin, type CabinPlan, type Leaf } from './car-cabin';
import type { Kind } from './finish';

type Look = 'modern' | 'classic' | 'rugged' | 'sport' | 'luxury';
export interface Trim { look: Look; seat: number; insert: number; hide: Kind; dash: number; lower: number; strip: number; stripK: Kind; liner: number; carpet: number; stitch: number }
const trim = (look: Look, seat: number, insert: number, dash: number, lower: number, strip: number, stripK: Kind, liner = 0xc9c4b8, carpet = 0x33343a, stitch = 0x9a9388, hide: Kind = 'leather'): Trim => ({ look, seat, insert, hide, dash, lower, strip, stripK, liner, carpet, stitch });
const PLAIN = trim('modern', 0x43474d, 0x676c72, 0x34373c, 0x55534f, 0xa9b0b6, 'steel', 0xcac6bc, 0x303238, 0x8b9096, 'cloth');
const TRIMS: Partial<Record<DriveKind, Trim>> = {
  car: trim('classic', 0x9a5a38, 0xb87549, 0x4a352a, 0x7a4b32, 0x9b6a3c, 'wood', 0xd8cfbd, 0x4a3c33, 0xe3c79b), taxi: trim('classic', 0x4a4239, 0x6b5e4f, 0x37322d, 0x574c40, 0x8d6137, 'wood', 0xd8cfbd, 0x35302b, 0xd6b978),
  buggy: trim('rugged', 0xe4dccb, 0x63a7a4, 0x4c6f70, 0x63a7a4, 0xb9bfc2, 'steel', 0xd8cfbd, 0x6f6455, 0x4c8f8c), saloon: PLAIN, patrol: trim('modern', 0x2f343b, 0x474d56, 0x2b2f35, 0x43474d, 0xa9b0b6, 'steel', 0xc3c4c2, 0x26292e, 0x7d8792, 'cloth'),
  estate: trim('modern', 0x6b5644, 0x8c7459, 0x3f3831, 0x6a594a, 0x99693c, 'wood', 0xd3cab8, 0x40372f, 0xb99c74, 'cloth'), bubble: trim('classic', 0xe9dfca, 0xc65b45, 0xe5d9c0, 0xd8cbb1, 0xc9ced1, 'steel', 0xe6decf, 0x5f5146, 0xf3ead8), limousine: trim('classic', 0x7a2f2c, 0x93423a, 0x4f2f22, 0x6e3a30, 0x7c4a28, 'wood', 0xdcd0b8, 0x452a27, 0xcf9f6d),
  camper: trim('classic', 0xe6dcc6, 0x5f9a95, 0xdcd2bd, 0x7fb0aa, 0xb98a55, 'wood', 0xe8e0cf, 0x64584a, 0xf3ead8), offroad: trim('rugged', 0x565b50, 0x737865, 0x3a3e39, 0x565a50, 0x7d8579, 'steel', 0xc7c5b6, 0x34362f, 0xa8aa8f, 'cloth'), drover: trim('rugged', 0x4a4b4d, 0x8b6f4d, 0x37393b, 0x4f5052, 0x8f979c, 'steel', 0xc2beb2, 0x2f3033, 0xc09a62),
  coupe: trim('sport', 0x2c2d31, 0x9b2f2c, 0x2b2c30, 0x3a3b40, 0x8d9499, 'steel', 0x57585d, 0x26262a, 0xd05a4c), falchion: trim('sport', 0x3a2f2b, 0xa8673f, 0x2c2b2d, 0x5d4032, 0xa4abb0, 'steel', 0x5b5653, 0x2a2727, 0xd9a36e),
  baron: trim('luxury', 0x8f5633, 0xa96c43, 0x35302e, 0x7b4c31, 0x6d4326, 'wood', 0xd9d0c0, 0x342c28, 0xe4c398), fellrunner: trim('luxury', 0xbfb29c, 0xd2c7b2, 0x3f4144, 0xa89b86, 0x7e664a, 'wood', 0xded7c8, 0x3b3936, 0x8f8169), grandee: trim('luxury', 0xe0d6c4, 0xeee6d6, 0x43352c, 0xcfc2ac, 0x6a4128, 'wood', 0xe6dfd1, 0x4b4139, 0xa58c6c),
  solenne: trim('luxury', 0xd9d2c6, 0xe8e2d7, 0x3b3f45, 0xbdb5a8, 0xa2a9ae, 'steel', 0xdcd7cc, 0x3b3c41, 0x8d8a86), halcyon: trim('luxury', 0x6d4b3a, 0x86604a, 0x38332f, 0x6d5242, 0x7b5a3a, 'wood', 0xd6cdbd, 0x352f2b, 0xcaa27a), larkspur: trim('modern', 0x4e3a35, 0x7a4a40, 0x323237, 0x5a4a47, 0x9ca3a8, 'steel', 0xcfc9be, 0x303035, 0xb7796a),
  van: trim('modern', 0x484d53, 0x5f7480, 0x3b3f44, 0x565b60, 0x7f878d, 'plain', 0xc8c6be, 0x33363a, 0x8fa2ad, 'cloth'),
};
export const trimOf = (k: DriveKind) => TRIMS[k] ?? (k === 'ambulance' || k === 'truck' || k === 'flatbed' || k === 'pickup' ? TRIMS.van! : PLAIN);

const BLACK = 0x17191c, RUBBER = 0x222428, CHROME = 0xc9ced1, v = new THREE.Vector3(), w = new THREE.Vector3(), n = new THREE.Vector3(), t0 = new THREE.Vector3(), t1 = new THREE.Vector3();
const smooth = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp;

// ---- shapes -------------------------------------------------------------------------------------------

/** A soft block, from its middle, that `form` may push about before its skin is smoothed. */
export function pad(b: Builder, W: number, H: number, D: number, color: number, x: number, y: number, z: number, k: Kind, o: { r?: number; rx?: number; ry?: number; rz?: number; n?: [number, number, number]; form?: (p: THREE.Vector3) => void } = {}) {
  const [nx, ny, nz] = o.n ?? [6, 5, 5], r = Math.min(o.r ?? 0.03, W / 2, H / 2, D / 2), g = new THREE.BoxGeometry(2, 2, 2, nx, ny, nz), p = g.attributes.position, half = [W / 2, H / 2, D / 2], bunch = (q: number, h: number) => { const s = Math.sign(q) * Math.sin(Math.abs(q) * Math.PI / 2); return lerp(q, s, Math.min(1, r / h * 2)) * h; };
  for (let i = 0; i < p.count; i++) {
    v.set(bunch(p.getX(i), half[0]), bunch(p.getY(i), half[1]), bunch(p.getZ(i), half[2])); w.set(THREE.MathUtils.clamp(v.x, r - half[0], half[0] - r), THREE.MathUtils.clamp(v.y, r - half[1], half[1] - r), THREE.MathUtils.clamp(v.z, r - half[2], half[2] - r));
    v.sub(w); if (v.lengthSq() > 1e-12) v.setLength(r); v.add(w); o.form?.(v); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g, 1e-5); m.computeVertexNormals(); b.custom(m, color, x, y, z, { k, rx: o.rx, ry: o.ry, rz: o.rz });
}
/** A sheet through rows of points; `flip` turns it over. */
export function sheet(rows: THREE.Vector3[][], flip = false): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(), pos: number[] = [], ix: number[] = [], m = rows[0].length; for (const r of rows) for (const q of r) pos.push(q.x, q.y, q.z);
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, c = a + m; if (flip) ix.push(a, a + 1, c, a + 1, c + 1, c); else ix.push(a, c, a + 1, a + 1, c, c + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

/** One seat, or a bench of two: cushion, back, quilted middles, headrests and what they stand on. `s` is the size of whoever sits here. */
function seat(b: Builder, T: Trim, W: number, x: number, hip: number, z: number, s: number, floor: number, people = 1, outer = 0) {
  const k = T.hide, sport = T.look === 'sport', top = hip - 0.1 * s, thick = Math.max(0.09, Math.min(0.16 * s, top - floor - 0.03)), depth = 0.52 * s, lean = -0.2, tall = 0.6 * s, each = W / people, bol = (sport ? 0.05 : 0.034) * s;
  const edge = (q: number) => { const c = people === 1 ? Math.abs(q) / (W / 2) : Math.max(0, (Math.abs(q) - W / 2 + each / 2) / (each / 2)); return smooth(c, 0.56, 0.92); };
  b.box(W * 0.9, Math.max(0.03, top - thick - floor), depth * 0.78, BLACK, x, floor, z + 0.06 * s, { r: 0.012, k: 'plain' });
  if (people === 1) for (const q of [-1, 1]) b.box(0.035, 0.022, depth * 1.15, 0x7c8389, x + q * W * 0.36, floor + 0.004, z + 0.05 * s, { k: 'steel' });
  pad(b, W, thick, depth, T.seat, x, top - thick / 2, z + 0.09 * s, k, { r: 0.05 * s, n: [people === 1 ? 10 : 16, 3, 6], form: p => { if (p.y > 0) p.y += bol * edge(p.x) + 0.018 * s * smooth(p.z, 0, depth / 2) - 0.012 * s; } });
  const back = (p: THREE.Vector3) => { const h = p.y / tall + 0.5; if (people === 1) p.x *= 1 - 0.2 * smooth(h, 0.55, 1.05); if (p.z > 0) p.z += bol * 1.25 * edge(p.x) * (1 - 0.55 * smooth(h, 0.7, 1)) + 0.014 * s * Math.exp(-(((h - 0.3) / 0.18) ** 2)); };
  const by = top + tall / 2 - 0.05 * s, bz = z - 0.235 * s;
  pad(b, W * 0.97, tall, 0.13 * s, T.seat, x, by, bz, k, { r: 0.05 * s, rx: lean, n: [people === 1 ? 10 : 16, 8, 3], form: back });
  for (let i = 0; i < people; i++) {
    const cx = x + (i - (people - 1) / 2) * each, iw = each * 0.54, flute = (q: number, l: number, m: number) => -0.0055 * s * Math.pow(Math.abs(Math.cos(q / l * m * Math.PI)), 6);
    pad(b, iw, 0.03 * s, depth * 0.8, T.insert, cx, top - 0.004 * s, z + 0.1 * s, k, { r: 0.012 * s, n: [4, 2, 20], form: p => { if (p.y > 0) p.y += flute(p.z, depth * 0.8, 6) + 0.016 * s * smooth(p.z, 0, depth / 2); } });
    pad(b, iw, tall * 0.72, 0.03 * s, T.insert, cx, by - 0.02 * s, bz + 0.066 * s, k, { r: 0.012 * s, rx: lean, n: [4, 24, 2], form: p => { if (p.z > 0) p.z += flute(p.y, tall * 0.72, 7) + 0.014 * s * Math.exp(-(((p.y / tall + 0.22) / 0.18) ** 2)); if (people === 1) p.x *= 1 - 0.14 * smooth(p.y / tall + 0.5, 0.5, 1); } });
    // The headrest on its two posts, clear of the hair of whoever leans back.
    const hy = by + (tall / 2 + 0.085 * s) * Math.cos(lean), hz = bz + (tall / 2 + 0.085 * s) * Math.sin(lean); if (sport) pad(b, each * 0.42, 0.17 * s, 0.075 * s, T.seat, cx, hy - 0.03 * s, hz, k, { r: 0.035 * s, rx: lean, n: [6, 5, 3] });
    else { for (const q of [-1, 1]) b.cyl(0.006 * s, 0.006 * s, 0.12 * s, CHROME, cx + q * 0.055 * s, hy - 0.13 * s, hz + 0.018 * s, { rx: lean, seg: 6, k: 'steel' }); pad(b, 0.25 * s, 0.14 * s, 0.075 * s, T.seat, cx, hy, hz, k, { r: 0.035 * s, rx: lean, n: [6, 5, 3], form: p => { p.z += 0.8 * p.x * p.x / s; } }); }
    // Piping down both sides of the back, and a pocket behind it for maps.
    if (people === 1) { for (const e of [-1, 1]) b.capsule(0.0035 * s, tall * 0.66, T.stitch, cx + e * W * 0.455, by - 0.05 * s, bz + (0.062 + bol * 0.6) * s, { rx: lean, seg: 6, k: 'leather' }); pad(b, W * 0.66, tall * 0.4, 0.02 * s, T.lower, cx, by - 0.12 * s, bz - 0.042 * s, k, { r: 0.009 * s, rx: lean, n: [4, 4, 2], form: p => { if (p.y > tall * 0.17) p.z -= 0.008 * s; } }); b.box(W * 0.62, 0.005, 0.006, T.stitch, cx, by + 0.07 * s, bz - 0.098 * s, { rx: lean, k: 'cloth' }); const a = outer || 1; b.cyl(0.024 * s, 0.026 * s, 0.014, 0x2a2d31, x + a * W * 0.51, top + 0.03 * s, z - 0.2 * s, { rz: Math.PI / 2, seg: 16, k: 'rubber' }); }
    // Buckle.
    const q = people === 1 ? -Math.sign(outer || 1) : i ? -1 : 1; b.box(0.022, 0.09 * s, 0.03, BLACK, cx + q * each * 0.47, top + 0.0, z - 0.06 * s, { r: 0.006, k: 'plain', rx: -0.2 }); b.box(0.014, 0.012, 0.018, 0xc23a2c, cx + q * each * 0.47, top + 0.088 * s, z - 0.076 * s, { k: 'lacquer' });
  }
  // Stitching along the edges of the middle panels.
  if (people === 1) for (const q of [-1, 1]) { b.box(0.004, 0.004, depth * 0.78, T.stitch, x + q * W * 0.285, top + 0.012 * s, z + 0.1 * s, { k: 'cloth', rx: -0.05 }); }
  if (people === 1 && !sport) { const a = outer || 1; b.box(0.02, 0.05 * s, depth * 0.6, BLACK, x + a * W * 0.5, top - thick * 0.75, z + 0.05 * s, { r: 0.008, k: 'plain' }); b.box(0.012, 0.016, 0.07, CHROME, x + a * (W * 0.5 + 0.01), top - thick * 0.55, z + 0.1 * s, { r: 0.005, k: 'steel' }); }
}

/** The lining of one door: padded, with an armrest, a lever, switches, a loudspeaker and a pocket. Its inner face looks at the middle of the car. */
export function doorCard(b: Builder, T: Trim, side: 1 | -1, x: number, y0: number, y1: number, z0: number, z1: number, front: boolean) {
  const h = y1 - y0, l = z1 - z0, m = (z0 + z1) / 2, X = (q: number) => side * (x - q), put = (W: number, H: number, D: number, c: number, inn: number, y: number, z: number, k: Kind, r = 0.01, form?: (p: THREE.Vector3) => void, nn?: [number, number, number]) => pad(b, W, H, D, c, X(inn), y, z, k, { r, form, n: nn ?? [2, 4, 6] });
  b.box(0.01, h, l + 0.05, BLACK, side * (x + 0.012), y0, m, { k: 'plain' });
  put(0.03, h * 0.99, l - 0.012, T.lower, 0.012, y0 + h / 2, m, 'plain', 0.012);
  put(0.036, h * 0.3, l - 0.014, T.dash, 0.022, y1 - h * 0.15, m, 'leather', 0.016); b.box(0.008, 0.02, l - 0.06, T.strip, X(0.042), y1 - h * 0.335, m, { r: 0.003, k: T.stripK });
  put(0.026, h * 0.26, l * 0.82, T.insert, 0.026, y0 + h * 0.5, m, T.hide, 0.012);
  // Armrest with the pull cup, and the switches on it.
  const az = m + (front ? 0.02 : 0), ay = y0 + h * 0.53; put(0.075, 0.05, l * 0.56, T.seat, 0.052, ay, az, 'leather', 0.022, undefined, [4, 4, 8]); b.box(0.034, 0.006, 0.12, BLACK, X(0.062), ay + 0.024, az + l * 0.13, { r: 0.002, k: 'plain' }); for (let i = 0; i < (front ? 3 : 1); i++) b.box(0.014, 0.008, 0.02, 0x3c4147, X(0.062), ay + 0.028, az + l * 0.13 + (i - (front ? 1 : 0)) * 0.034, { r: 0.002, k: 'plain', rx: 0.2 });
  // Lever in its bright cup.
  const lz = m + l * 0.27; b.box(0.012, 0.045, 0.12, BLACK, X(0.04), y0 + h * 0.665 - 0.02, lz, { r: 0.005, k: 'plain' }); b.box(0.01, 0.018, 0.1, CHROME, X(0.049), y0 + h * 0.665 - 0.006, lz - 0.004, { r: 0.004, k: 'steel' });
  // Loudspeaker and pocket.
  const sr = Math.min(0.075, h * 0.14), sz = z1 - sr - 0.05, sy = y0 + h * 0.2; b.cyl(sr, sr, 0.012, BLACK, X(0.03), sy, sz, { rz: Math.PI / 2, seg: 22, k: 'plain' }); b.torus(sr, 0.005, T.strip === 0xc9ced1 ? CHROME : 0x8a9096, X(0.035), sy, sz, { ry: Math.PI / 2, seg: 18, rings: 4, k: 'steel' }); for (const r of [0.3, 0.55, 0.8]) b.torus(sr * r, 0.0022, 0x4b5057, X(0.0365), sy, sz, { ry: Math.PI / 2, seg: 13, rings: 4, k: 'plain' });
  if (l > 0.55) { put(0.05, h * 0.17, l * 0.48, T.lower, 0.036, y0 + h * 0.12, z0 + l * 0.3, 'plain', 0.014); b.box(0.026, 0.004, l * 0.42, BLACK, X(0.04), y0 + h * 0.206, z0 + l * 0.3, { k: 'plain' }); }
  // A bar to pull it shut by, on two feet; screw caps, a second seam, and at the front door a tweeter, the mirror switch, a lock pin and a reflector.
  if (front) {
    const gz = z1 - 0.322, gy = y0 + h * 0.68; b.capsule(0.0115, 0.115, T.seat, X(0.076), gy, gz, { rx: Math.PI / 2, seg: 12, k: 'leather' }); for (const e of [-1, 1]) { b.box(0.042, 0.02, 0.022, T.stripK === 'steel' ? CHROME : 0x8a9096, X(0.056), gy - 0.01, gz + e * 0.062, { r: 0.006, k: 'steel' }); }
    const ty = y1 - h * 0.12, tz = z1 - 0.07; b.cyl(0.021, 0.022, 0.006, BLACK, X(0.043), ty - 0.003, tz, { rz: Math.PI / 2, seg: 18, k: 'plain' }); b.torus(0.0215, 0.002, CHROME, X(0.046), ty, tz, { ry: Math.PI / 2, seg: 14, rings: 4, k: 'steel' }); b.torus(0.011, 0.0014, 0x5b6066, X(0.0465), ty, tz, { ry: Math.PI / 2, seg: 11, rings: 3, k: 'plain' });
    b.cyl(0.007, 0.0085, 0.008, 0x2a2d31, X(0.062), ay + 0.025, az + l * 0.23, { seg: 12, k: 'rubber' }); b.cyl(0.0045, 0.0045, 0.03, 0x1a1c1f, X(0.02), y1 - 0.004, z0 + 0.07, { seg: 10, k: 'plain' }); b.sphere(0.006, 0x1a1c1f, X(0.02), y1 + 0.026, z0 + 0.07, { seg: 10, k: 'plain' });
    b.box(0.004, 0.022, 0.06, 0xc23a2c, X(0.03), y0 + 0.03, z0 + 0.05, { r: 0.002, k: 'lens' }); b.box(0.005, 0.012, 0.04, 0xfff3d6, X(0.03), y0 + 0.03, m - 0.02, { r: 0.002, k: 'lens' });
  }
  for (const e of [-1, 1]) b.cyl(0.0055, 0.0055, 0.003, 0x6d7378, X(0.029), y0 + h * 0.36, m + e * l * 0.43, { rz: Math.PI / 2, seg: 10, k: 'steel' });
  { const c = Math.max(6, Math.round(l * 0.8 / 0.022)); for (let i = 0; i < c; i++) b.box(0.0025, 0.0025, 0.013, T.stitch, X(0.0415), y1 - h * 0.29, m + ((i + 0.5) / c - 0.5) * l * 0.84, { k: 'cloth' }); }
  b.box(0.005, 0.004, l * 0.8, T.stitch, X(0.041), y1 - h * 0.05, m, { k: 'cloth' });
}

// ---- the parts that glow ------------------------------------------------------------------------------

const faces = new Map<string, [THREE.MeshBasicMaterial, THREE.MeshBasicMaterial]>();
/** Dials, screen and heater panel, painted once for each kind of dashboard: [running, switched off]. */
function dials(look: Look): [THREE.MeshBasicMaterial, THREE.MeshBasicMaterial] {
  const was = faces.get(look); if (was) return was;
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!, old = look === 'classic', warm = look === 'sport' ? '#ff6a4d' : old || look === 'rugged' ? '#ffd9a0' : '#bfe6ff';
  g.fillStyle = old ? '#2b2620' : '#0c0f13'; g.fillRect(0, 0, 512, 512); g.textAlign = 'center'; g.textBaseline = 'middle';
  const dial = (x: number, y: number, r: number, marks: number, text: (i: number) => string, red = 99) => {
    const f = g.createRadialGradient(x, y, r * 0.1, x, y, r); f.addColorStop(0, old ? '#f3ead6' : '#1d242c'); f.addColorStop(0.86, old ? '#e4d8be' : '#0b0e12'); f.addColorStop(0.9, old ? '#b7bcc0' : '#5b6670'); f.addColorStop(1, old ? '#7d8388' : '#20262c'); g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    for (let i = 0; i <= marks * 5; i++) { const a = 2.35 + i / (marks * 5) * 4.71, big = i % 5 === 0; g.strokeStyle = i / 5 >= red ? '#e5432f' : old ? '#33291f' : '#dfe8ee'; g.lineWidth = big ? 2.6 : 1.1; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84); g.lineTo(x + Math.cos(a) * r * (big ? 0.7 : 0.77), y + Math.sin(a) * r * (big ? 0.7 : 0.77)); g.stroke(); if (big) { g.fillStyle = old ? '#33291f' : '#eef4f7'; g.font = `600 ${Math.round(r * 0.17)}px sans-serif`; g.fillText(text(i / 5), x + Math.cos(a) * r * 0.54, y + Math.sin(a) * r * 0.54); } }
    g.strokeStyle = warm; g.globalAlpha = 0.5; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r * 0.88, 2.35, 7.06); g.stroke(); g.globalAlpha = 1;
  };
  dial(92, 88, 82, 6, i => String(i * 20)); dial(420, 88, 82, 7, i => String(i), 6); g.font = '500 13px sans-serif'; g.fillStyle = old ? '#4a3d30' : '#8fa0ac'; g.fillText('km/h', 92, 132); g.fillText('x1000', 420, 132);
  if (old) { dial(256, 58, 46, 2, i => ['E', '', 'F'][i]); g.fillStyle = '#d8cbb0'; g.fillRect(206, 122, 100, 30); g.fillStyle = '#2b2620'; g.font = '600 20px monospace'; g.fillText('042 518', 256, 138); }
  else { g.fillStyle = '#131a21'; g.fillRect(186, 12, 140, 152); g.fillStyle = '#eaf4fa'; g.font = '300 26px sans-serif'; g.fillText('P  N  D', 256, 40); g.font = '500 14px sans-serif'; g.fillStyle = warm; g.fillText('21°   14:20', 256, 76); g.fillStyle = '#23303a'; g.fillRect(204, 96, 104, 8); g.fillStyle = warm; g.fillRect(204, 96, 72, 8); g.fillStyle = '#9fb0bb'; g.fillText('412 km', 256, 126); }
  // needle of the engine dial
  g.strokeStyle = '#e8492f'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(420, 88); g.lineTo(420 + Math.cos(2.95) * 60, 88 + Math.sin(2.95) * 60); g.stroke(); g.fillStyle = '#22272c'; for (const x of [92, 420]) { g.beginPath(); g.arc(x, 88, 11, 0, 7); g.fill(); }
  // The screen: a map with the road ahead, and what is playing.
  const X = 0, Y = 184, W = 336, H = 190; if (old) { const f = g.createLinearGradient(0, Y, 0, Y + H); f.addColorStop(0, '#efe3c4'); f.addColorStop(1, '#d9c79c'); g.fillStyle = f; g.fillRect(X, Y, W, H); g.fillStyle = '#4a3a2a'; g.font = '600 26px serif'; ['88', '92', '96', '100', '104'].forEach((s, i) => g.fillText(s, 42 + i * 63, Y + 60)); for (let i = 0; i < 41; i++) g.fillRect(16 + i * 7.6, Y + 92, 2, i % 5 ? 14 : 28); g.fillStyle = '#c23a2c'; g.fillRect(196, Y + 30, 5, 120); g.fillStyle = '#4a3a2a'; g.font = 'italic 24px serif'; g.fillText('Maple Radio', 168, Y + 158); }
  else {
    g.fillStyle = '#17232b'; g.fillRect(X, Y, W, H); g.save(); g.beginPath(); g.rect(X, Y, W * 0.64, H); g.clip(); g.fillStyle = '#22333a'; g.fillRect(X, Y, W, H); g.fillStyle = '#27463a'; g.fillRect(16, Y + 14, 66, 54); g.fillRect(130, Y + 112, 90, 90); g.fillStyle = '#1f4a63'; g.beginPath(); g.ellipse(190, Y + 26, 58, 34, 0.5, 0, 7); g.fill();
    g.strokeStyle = '#52656f'; g.lineWidth = 9; for (const [a, c1, d, e] of [[0, 92, 220, 78], [104, 0, 96, 190], [20, 190, 60, 0], [0, 150, 220, 162]]) { g.beginPath(); g.moveTo(a, Y + c1); g.lineTo(d, Y + e); g.stroke(); } g.strokeStyle = '#4fc3ff'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(97, Y + 182); g.lineTo(101, Y + 86); g.lineTo(214, Y + 78); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(97, Y + 128); g.lineTo(108, Y + 152); g.lineTo(98, Y + 146); g.lineTo(87, Y + 152); g.fill(); g.restore();
    g.fillStyle = '#e9a25a'; g.fillRect(232, Y + 18, 86, 74); g.fillStyle = '#c5563f'; g.beginPath(); g.arc(275, Y + 64, 26, Math.PI, 0); g.fill(); g.fillStyle = '#eaf2f6'; g.font = '600 14px sans-serif'; g.fillText('Evening Drive', 275, Y + 112); g.fillStyle = '#8fa3af'; g.fillRect(232, Y + 130, 86, 4); g.fillStyle = warm; g.fillRect(232, Y + 130, 38, 4); g.font = '18px sans-serif'; g.fillStyle = '#eaf2f6'; g.fillText('◀  ❚❚  ▶', 275, Y + 158);
  }
  g.fillStyle = old ? '#2b2620' : '#0c0f13'; g.fillRect(0, 390, 336, 60); g.font = '600 24px sans-serif'; g.fillStyle = warm; g.fillText('21°', 50, 421); g.fillText('21°', 286, 421); g.fillStyle = '#7e8d97'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(112 + i * 28, 421, 7, 0, 7); g.fill(); }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; const on = new THREE.MeshBasicMaterial({ map, color: old ? 0xb8b0a0 : 0xffffff }), off = new THREE.MeshBasicMaterial({ map, color: old ? 0x77716a : 0x2a2d31 }), pair: [THREE.MeshBasicMaterial, THREE.MeshBasicMaterial] = [on, off]; faces.set(look, pair); return pair;
}
const AREA = { dials: [0, 0, 512, 176], screen: [0, 184, 336, 374], heat: [0, 390, 336, 450] } as const;
/** A pane that looks back at the seats, showing one part of that picture. */
function face(list: THREE.BufferGeometry[], area: keyof typeof AREA, W: number, H: number, x: number, y: number, z: number, tip: number, yaw = 0) {
  const g = new THREE.PlaneGeometry(W, H), [a, b0, c, d] = AREA[area], uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, lerp(a, c, uv.getX(i)) / 512, 1 - lerp(d, b0, uv.getY(i)) / 512);
  g.rotateY(Math.PI); g.rotateX(tip); g.rotateY(yaw); g.translate(x, y, z); list.push(g);
}

// ---- the whole room -----------------------------------------------------------------------------------

export interface Interior {
  plan: CabinPlan; body?: THREE.BufferGeometry; glass?: THREE.BufferGeometry; room: THREE.BufferGeometry; cards: { side: 1 | -1; geo: THREE.BufferGeometry }[]; wheel: THREE.BufferGeometry; needle: THREE.BufferGeometry; screens: THREE.BufferGeometry; lit: [THREE.Material, THREE.Material];
  /** The window that goes with each door, left (1) and right (-1). */ leaf: { 1?: Leaf; [-1]?: Leaf };
  /** Where the needle of the speedometer turns. */ hub: THREE.Vector3; tip: number;
}

function steering(T: Trim, r: number): THREE.BufferGeometry {
  const b = new Builder(), old = T.look === 'classic', tube = old ? 0.0115 : 0.0155;
  b.torus(r, tube, old && T.stripK === 'wood' ? 0x7c4a28 : 0x202225, 0, 0, 0, { seg: 32, rings: 8, k: old && T.stripK === 'wood' ? 'wood' : 'rubber' });
  if (old) { for (const a of [0.35, Math.PI - 0.35, -Math.PI / 2]) { b.box(r * 0.9, 0.022, 0.006, CHROME, Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52 - 0.011, 0.006, { rz: a, r: 0.003, k: 'steel' }); } b.cyl(0.05, 0.056, 0.03, T.dash, 0, 0, -0.004, { rx: Math.PI / 2, seg: 24, k: 'lacquer' }); b.cyl(0.028, 0.03, 0.012, CHROME, 0, 0, -0.018, { rx: Math.PI / 2, seg: 20, k: 'steel' }); }
  else {
    pad(b, 0.15, 0.105, 0.045, 0x2a2c30, 0, -0.004, 0.0, 'rubber', { r: 0.03, n: [8, 6, 3], form: p => { p.x *= 1 - 1.6 * Math.max(0, -p.y); } });
    for (const q of [-1, 1]) { pad(b, r * 0.62, 0.036, 0.02, 0x25272b, q * r * 0.68, 0.006, 0.004, 'rubber', { r: 0.009, n: [5, 3, 2] }); b.box(0.034, 0.02, 0.006, 0x53585e, q * r * 0.62, -0.004, -0.009, { r: 0.003, k: 'plain' }); b.box(0.05, 0.006, 0.008, T.strip, q * r * 0.66, -0.017, -0.004, { r: 0.002, k: T.stripK === 'wood' ? 'steel' : T.stripK }); }
    pad(b, 0.06, r * 0.6, 0.018, 0x25272b, 0, -r * 0.64, 0.004, 'rubber', { r: 0.008, n: [3, 5, 2] }); b.box(0.032, r * 0.34, 0.005, T.strip, 0, -r * 0.84, -0.008, { r: 0.002, k: 'steel' }); b.torus(0.013, 0.0022, CHROME, 0, 0.004, -0.0235, { seg: 14, rings: 4, k: 'steel' });
    if (T.look === 'sport') b.box(0.02, 0.012, 0.034, 0xc23a2c, 0, r - 0.006, 0, { r: 0.003, k: 'leather' });
  }
  // The boss behind it, running back into the column.
  b.cyl(0.036, 0.047, 0.05, 0x222428, 0, -0.025, 0.036, { rx: Math.PI / 2, seg: 22, k: 'plain' }); for (const q of [-1, 1]) b.box(0.05, 0.012, 0.004, 0x43484e, q * (0.062), -0.006, 0.026, { r: 0.002, k: 'plain' });
  return b.geometry();
}

/** A straight rod from one point to another. */
export function rod(b: Builder, a: [number, number, number], c: [number, number, number], r: number, color: number, k: Kind, seg = 8) {
  const dx = c[0] - a[0], dy = c[1] - a[1], dz = c[2] - a[2], l = Math.hypot(dx, dy, dz), g = new THREE.CylinderGeometry(r, r, l, seg); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / l, dy / l, dz / l))); g.deleteAttribute('uv'); b.custom(g, color, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2, { k });
}
/** The steering column, from the back of the wheel into the dashboard, with its stalks, its key and the shaft going on down to the bulkhead. */
function column(b: Builder, T: Trim, P: CabinPlan, x: number, zt: number) {
  const R = P.wheel, t = R.tilt, C = Math.cos(t), S = Math.sin(t), old = T.look === 'classic', c = old ? new THREE.Color(T.dash).multiplyScalar(0.8).getHex() : 0x26282c, end = (P.face + 0.085 - R.z) / C, from = 0.056, long = end - from;
  // Everything is measured from the middle of the wheel, along the column and square to it.
  const at = (px: number, py: number, pz: number): [number, number, number] => [x + px, R.y + py * C - pz * S, R.z + py * S + pz * C];
  const box = (w: number, h: number, d: number, color: number, px: number, py: number, pz: number, o: { r?: number; rx?: number; ry?: number; rz?: number; k?: Kind } = {}) => { const [a, e, f] = at(px, py, pz); b.box(w, h, d, color, a, e - h / 2, f, { ...o, rx: (o.rx ?? 0) + t }); };
  const cyl = (r0: number, r1: number, h: number, color: number, px: number, py: number, pz: number, k: Kind, seg = 14) => { const [a, e, f] = at(px, py, pz); b.cyl(r1, r0, h, color, a, e - h / 2, f, { rx: Math.PI / 2 + t, seg, k }); };
  const soft = (W: number, H: number, D: number, color: number, px: number, py: number, pz: number, k: Kind, r: number, form?: (p: THREE.Vector3) => void) => { const [a, e, f] = at(px, py, pz); pad(b, W, H, D, color, a, e, f, k, { r, rx: t, n: [6, 5, 5], form }); };
  cyl(0.031, 0.031, 0.03, 0x4b5157, 0, 0, from - 0.004, 'steel', 20);
  // The cowl in two halves, wider towards the dashboard, the join showing along its side, and the collar where it goes in.
  const flare = (p: THREE.Vector3) => { const q = 1 + 0.24 * (p.z / long + 0.5); p.x *= q; p.y *= q; };
  soft(0.088, 0.046, long, c, 0, 0.017, from + long / 2, 'plain', 0.02, flare); soft(0.086, 0.05, long, c, 0, -0.024, from + long / 2, 'plain', 0.022, flare);
  for (const q of [-1, 1]) box(0.003, 0.003, long * 0.86, BLACK, q * 0.0475, -0.003, from + long * 0.46, { k: 'plain', ry: q * 0.05 });
  const mouth = (P.face + 0.004 - R.z) / C; soft(0.15, 0.13, 0.026, T.dash, 0, -0.004, mouth, 'rubber', 0.012); soft(0.126, 0.106, 0.012, BLACK, 0, -0.004, mouth - 0.011, 'rubber', 0.006);
  // Two screws under it and the lever that lets the wheel up and down.
  for (const q of [0.3, 0.7]) cyl(0.004, 0.004, 0.004, 0x8c949a, 0.02, -0.052, from + long * q, 'steel', 8); box(0.05, 0.008, 0.02, 0x3a3e43, -0.035, -0.056, from + long * 0.45, { r: 0.003, rz: 0.2, k: 'plain' });
  // Stalks: lights and indicators on one side, wipers on the other, each out of its own boot in the cowl.
  for (const q of [-1, 1]) {
    const a = at(q * 0.04, 0.008, from + 0.026), m = at(q * 0.092, 0.018, from + 0.018), e = at(q * 0.15, 0.03, from + 0.004); soft(0.026, 0.026, 0.024, BLACK, q * 0.047, 0.008, from + 0.026, 'rubber', 0.01); rod(b, a, m, 0.0062, 0x2f3236, 'plain', 10); rod(b, m, e, 0.0082, old ? CHROME : 0x2f3236, old ? 'steel' : 'plain', 12);
    const f = at(q * 0.158, 0.0315, from + 0.002); rod(b, e, f, 0.0104, old ? 0xe9dfca : 0x3d4248, old ? 'lacquer' : 'plain', 12); const g0 = at(q * 0.122, 0.0242, from + 0.0105), g1 = at(q * 0.126, 0.025, from + 0.0095); rod(b, g0, g1, 0.0094, 0xa9b0b6, 'steel', 12);
  }
  // The ignition, its key and the fob on a ring; a button for the hazard lamps on top.
  const ky = -0.02, kz = from + long * 0.62, side = -1; { const a = at(side * 0.045, ky, kz), e = at(side * 0.066, ky + 0.002, kz - 0.006), f = at(side * 0.092, ky + 0.004, kz - 0.014); rod(b, a, e, 0.0125, CHROME, 'steel', 14); rod(b, e, f, 0.0032, 0xb9bfc4, 'steel', 6); const h = at(side * 0.098, ky + 0.004, kz - 0.016); b.box(0.02, 0.024, 0.006, BLACK, h[0], h[1] - 0.012, h[2], { r: 0.003, rx: t, k: 'plain' }); b.torus(0.0085, 0.0014, CHROME, h[0] - 0.006, h[1] - 0.019, h[2], { seg: 10, rings: 3, k: 'steel' }); b.box(0.018, 0.034, 0.006, T.insert, h[0] - 0.006, h[1] - 0.06, h[2], { r: 0.003, k: 'leather' }); }
  box(0.016, 0.006, 0.012, 0xc23a2c, 0, 0.0435, from + long * 0.3, { r: 0.002, k: 'lacquer' });
  // On down behind the dashboard to the bulkhead.
  const a = at(0, 0, end - 0.02), j: [number, number, number] = [x + 0.01, P.floor + 0.2, Math.min(zt - 0.03, a[2] + 0.16)]; rod(b, a, j, 0.012, 0x3f454b, 'iron', 10); b.sphere(0.022, 0x33383d, j[0], j[1], j[2], { seg: 10, k: 'iron' }); rod(b, j, [j[0], P.floor + 0.12, zt - 0.005], 0.012, 0x3f454b, 'iron', 10); b.cyl(0.05, 0.05, 0.016, BLACK, j[0], P.floor + 0.112, zt - 0.03, { rx: Math.PI / 2, seg: 16, k: 'rubber' });
}

const made = new WeakMap<THREE.BufferGeometry, Interior>();
const skinN = (f: Skin, u: number, k: number, out: THREE.Vector3) => { const e = 0.004; f(Math.min(1, u + e), k, t0).sub(f(Math.max(0, u - e), k, t1)); const a = t0.clone(); f(u, Math.min(1, k + 0.02), t0).sub(f(u, Math.max(0, k - 0.02), t1)); return out.crossVectors(a, t0).normalize(); };

/** Everything inside one model of car. `geo` is its closed shape. */
export function interior(kind: DriveKind, spec: VehicleSpec, geo: THREE.BufferGeometry): Interior | undefined {
  const was = made.get(geo); if (was) return was;
  const g = geo.userData.cabin as CarCabin | undefined, P = planCabin(kind, spec, g), d = spec.door!; if (!P) return undefined;
  const T = trimOf(kind), out = crafted('body', () => {
    const shell = g && !P.open ? openShell(geo, g, P) : undefined, b = new Builder(), glow: THREE.BufferGeometry[] = [], X = P.wide - 0.02, s = P.scale, dx = -P.side;
    const zf = (x: number) => g && !P.open ? Math.max(P.face + 0.05, g.skin(g.nose(Math.min(Math.abs(x), g.c.wb * 0.985)), 0.02, w).z - 0.028) : P.front, line = T.liner;
    const waistAt = (z: number) => g && !P.open ? g.skin(g.z(z), 0, w).y : d.belt;
    const lined: THREE.BufferGeometry[] = [], sills = { 1: new Builder(), [-1]: new Builder() }, leaf: Interior['leaf'] = {};
    if (g && shell) {
      // Roof and pillars, a hand's breadth inside the metal.
      const us: number[] = []; for (let i = 0; i <= 44; i++) us.push(i / 44); const ks = [0, 0.3, 0.6, 0.84, 0.985], deep = 0.03;
      for (const side of [1, -1]) {
        const put = (f: Skin, kk: number[], off: number) => { const rows = us.map(u => kk.map(k => { f(u, k, v); skinN(g.skin, THREE.MathUtils.clamp(u, 0.004, 0.996), Math.min(k, 0.9), n); const p = v.clone().addScaledVector(n, -off); p.x = Math.max(0, p.x) * side; return p; })); lined.push(sheet(rows, side > 0)); };
        put(g.skin, ks, deep);
        lined.push(sheet(us.map(u => [0, 0.3, 1].map(q => { g.skin(u, 0.985, v); skinN(g.skin, THREE.MathUtils.clamp(u, 0.004, 0.996), 0.9, n); const a = v.clone().addScaledVector(n, -deep); g.lid(u, q, v); const p = v.clone(); p.y -= deep + 0.004; p.x = Math.max(0, p.x); const e = smooth(q, 0, 0.3); a.lerp(p, q === 0 ? 0 : e); a.x *= side; return a; })), side > 0));
        // The sill under the side windows, from the glass to the door; what lies along the door belongs to it.
        const sill = (za: number, zb: number, n0: number, to: Builder) => { const rows: THREE.Vector3[][] = []; for (let i = 0; i <= n0; i++) { const u = lerp(g.z(za), g.z(zb), i / n0); g.skin(u, 0.03, v); skinN(g.skin, u, 0.05, n); const o = v.clone().addScaledVector(n, -0.006), y = Math.max(waistAt(o.z), g.waist(o.x, o.z)) + 0.014; o.y = y + 0.006; const inn = new THREE.Vector3(Math.min(X - 0.012, o.x), y + 0.004, o.z), low = inn.clone(); low.y -= 0.07; const m = inn.clone().lerp(o, 0.12); m.y = y + 0.012; rows.push([o, m, inn, low].map(q => { q.x *= side; return q; })); } to.custom(sheet(rows, side < 0), T.dash, 0, 0, 0, { k: 'rubber' }); };
        const zn = g.skin(g.nose(X), 0.03, w).z, zt0 = g.skin(g.tail(X), 0.03, w).z; if (zn > d.z1 + 0.01) sill(zn, d.z1, 8, b); if (zt0 < d.z0 - 0.01) sill(d.z0, zt0, 12, b); sill(Math.min(zn, d.z1 - 0.003), Math.max(zt0, d.z0 + 0.003), 12, sills[side as 1 | -1]);
        const l = leaf[side as 1 | -1] = doorWindow(shell, side as 1 | -1, d); if (l) { sills[side as 1 | -1].custom(l.frame, RUBBER, 0, 0, 0, { k: 'rubber' }); if (l.post) b.custom(l.post, RUBBER, 0, 0, 0, { k: 'rubber' }); }
      }
      for (const l of lined) { const cut = shell.line(keep(l, P.back - (d.cab.roof ? 0.3 : 0))); if (cut.index!.count) b.custom(cut, line, 0, 0, 0, { k: 'plain' }); }
      const e = shell.edges, pos: number[] = [], ix: number[] = []; for (let i = 0; i < e.length; i += 12) { const o = pos.length / 3; for (const [q, far] of [[0, 0], [3, 0], [3, 0.046], [0, 0.046]]) pos.push(e[i + q] - e[i + 6 + q] * far, e[i + q + 1] - e[i + 7 + q] * far, e[i + q + 2] - e[i + 8 + q] * far); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
      if (ix.length) { const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); r.setIndex(ix); r.computeVertexNormals(); b.custom(r, RUBBER, 0, 0, 0, { k: 'rubber' }); }
    }
    const shut = P.rows.length === 0 && !P.open;
    // Floor, tunnel and mats.
    const F = P.floor, zb = P.back, zt = P.front - 0.01, W = Math.min(0.52 * Math.max(s, 0.86), 2 * P.side - 0.13, 2 * (X - P.side) - 0.012), cw = Math.min(0.3, 2 * P.side - W - 0.012);
    b.box(2 * X + 0.03, 0.014, zt - zb, T.carpet, 0, F - 0.012, (zt + zb) / 2, { k: 'cloth' });
    for (const q of [-1, 1]) { b.box(W * 0.92, 0.012, Math.max(0.2, P.face - P.z - 0.12), new THREE.Color(T.carpet).multiplyScalar(0.7).getHex(), q * P.side, F + 0.002, (P.face + P.z + 0.24 * s) / 2 + 0.06, { r: 0.005, k: 'rubber' }); for (const r of P.rows) b.box(W * 0.9, 0.012, 0.22, new THREE.Color(T.carpet).multiplyScalar(0.7).getHex(), q * P.side, F + 0.002, r + 0.42 * s, { r: 0.005, k: 'rubber' }); }
    b.box(2 * X, Math.max(0.1, P.dash - 0.1 - F), 0.02, T.carpet, 0, F, zt - 0.012, { k: 'cloth' });
    // The step under the doors, and the arches of whichever wheels reach up into the room.
    for (const q of [-1, 1]) if (d.y0 > F) b.box(0.03, d.y0 + 0.02 - F, d.z1 - d.z0 + 0.04, T.lower, q * (X + 0.006), F, (d.z0 + d.z1) / 2, { k: 'plain' });
    if (!P.open) for (const m of (geo.userData.wheels ?? []) as WheelPart[]) {
      const r = m.r + (kind === 'fellrunner' || kind === 'offroad' ? 0.13 : 0.075), inn = Math.abs(m.x) - 0.15; if (inn > X || m.r + r < F || m.z - r > zt || m.z + r < zb) continue;
      const a = new THREE.CylinderGeometry(r, r, X - inn, 26, 1, false, 0, Math.PI); a.rotateZ(Math.PI / 2); b.custom(a, T.carpet, Math.sign(m.x) * (X + inn) / 2, m.r, m.z, { k: 'cloth' }); b.box(X - inn, m.r - F + 0.05, 2 * r, T.carpet, Math.sign(m.x) * (X + inn) / 2, F - 0.02, m.z, { k: 'cloth' });
    }
    // Walls below the windows where there is no door.
    for (const q of [-1, 1] as const) {
      const kick = zt - d.z1; if (kick > 0.03) b.box(0.022, P.dash - 0.06 - F, kick, T.lower, q * (X - 0.004), F, d.z1 + kick / 2, { k: 'plain' });
      let end = d.z0 - 0.01; const last = P.rows[P.rows.length - 1];
      if (last !== undefined && !P.open && end - (last - 0.12) > 0.35) { doorCard(b, T, q, X + 0.012, Math.max(F, d.y0), waistAt(last) + 0.004, last - 0.12, end - 0.05, false); b.box(0.03, waistAt(end) - F, 0.05, T.lower, q * (X - 0.002), F, end - 0.025, { r: 0.01, k: 'plain' }); end = last - 0.12; }
      if (end - zb > 0.04) b.box(0.03, (P.open ? d.belt - 0.02 : waistAt((end + zb) / 2)) - F, end - zb, T.lower, q * (X - 0.002), F, (end + zb) / 2, { r: 0.008, k: 'plain' });
      // The belt on its pillar.
      if (g && shell) { let u = d.z0 - 0.03; if (g.c.upright) for (let i = 0; i < 5; i++) { g.skin(g.z(u), 0.72, v); u += d.z0 - v.z; } u = g.z(u); g.skin(u, 0.72, v); skinN(g.skin, u, 0.72, n); v.addScaledVector(n, -0.042); const top = v.clone(), foot = new THREE.Vector3(X - 0.03, F + 0.08, d.z0 - 0.06), mid = top.clone().add(foot).multiplyScalar(0.5), len = top.distanceTo(foot), lean = Math.asin((foot.x - top.x) / len); if (top.z > zb) { b.box(0.004, len, 0.042, 0x1d1f23, q * mid.x, mid.y - len / 2, mid.z, { rz: q * lean, k: 'cloth' }); b.torus(0.024, 0.005, CHROME, q * top.x, top.y, top.z, { ry: Math.PI / 2, seg: 11, rings: 4, k: 'steel' }); } }
    }
    // Seats.
    for (const q of [-1, 1]) seat(b, T, W, q * P.side, P.hip, P.z, s, F, 1, q);
    for (const r of P.rows) seat(b, T, Math.min(2 * X - 0.05, 1.32), 0, P.hip, r, s, F, 2);
    // Behind the last row: a shelf to the foot of the back window, or the wall of the load space.
    const lastZ = P.rows.length ? P.rows[P.rows.length - 1] : P.z, seatBack = lastZ - 0.3 * s;
    if (shut && g) {
      const u0 = g.z(zb + 0.012), rows: THREE.Vector3[][] = []; for (let i = 0; i <= 8; i++) { const k = i / 8 * 0.97; g.skin(u0, k, v); const x = Math.max(0.05, v.x - 0.03); rows.push([-1, -0.5, 0, 0.5, 1].map(q => new THREE.Vector3(q * x, v.y, zb + 0.012))); }
      const wall = shell!.line(sheet(rows)); if (wall.index!.count) b.custom(wall, T.liner, 0, 0, 0, { k: 'plain' }); b.box(2 * X, waistAt(zb + 0.02) - F, 0.02, T.lower, 0, F, zb + 0.004, { k: 'plain' }); b.box(2 * X - 0.1, 0.05, 0.03, T.dash, 0, waistAt(zb + 0.02) - 0.02, zb + 0.02, { r: 0.012, k: 'leather' });
    } else if (g && !P.open) {
      const y = waistAt(zb) + 0.022, rows: THREE.Vector3[][] = []; for (let i = 0; i <= 20; i++) { const x = lerp(-1, 1, i / 20) * (g.c.wb - 0.05), z = Math.min(seatBack, g.skin(g.tail(Math.min(Math.abs(x), g.c.wb * 0.985)), 0.02, w).z + 0.03); rows.push([new THREE.Vector3(x, y, z), new THREE.Vector3(x, y + 0.004, Math.min(seatBack, z + 0.04)), new THREE.Vector3(x, y, seatBack), new THREE.Vector3(x, y - 0.05, seatBack + 0.004)]); }
      b.custom(sheet(rows, true), T.carpet, 0, 0, 0, { k: 'cloth' }); for (const q of [-1, 1]) b.box(0.2, 0.012, 0.09, BLACK, q * X * 0.62, y + 0.002, (seatBack + zb) / 2, { r: 0.02, k: 'plain' });
    }

    // ---- the dashboard --------------------------------------------------------------------------------
    const D = P.dash, Z = P.face, N = 32, xs = Array.from({ length: N + 1 }, (_, i) => lerp(-1, 1, i / N) * X), row = (l: (x: number, f: number) => [number, number][]) => xs.map(x => l(x, zf(x)).map(([z, y]) => new THREE.Vector3(x, y, z)));
    // Where the end of the bonnet reaches in over the dashboard, the dashboard is brought up over it.
    const level = ([p, q, r]: number[][]) => { const nx = (q[1] - p[1]) * (r[2] - p[2]) - (q[2] - p[2]) * (r[1] - p[1]), ny = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]), nz = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), len = Math.hypot(nx, ny, nz); return len > 1e-7 && Math.abs(ny) / len > 0.8; };
    const lids: number[][] = []; if (shell && !P.open) { const p = shell.body.attributes.position, ix = shell.body.index, m = ix ? ix.count : p.count; for (let i = 0; i < m; i += 3) { const t = [0, 1, 2].map(k => ix ? ix.getX(i + k) : i + k), y = Math.max(...t.map(k => p.getY(k))), z = t.map(k => p.getZ(k)); if (y > D - 0.02 && y < D + 0.09 && Math.max(...z) > Z + 0.08 && Math.min(...z) < P.front + 0.2 && level(t.map(k => [p.getX(k), p.getY(k), p.getZ(k)]))) lids.push(t.flatMap(k => [p.getX(k), p.getY(k), p.getZ(k)])); } }
    const lidAt = (x: number, z: number) => { let top = -9; for (const [ax, ay, az, bx, by, bz, cx, cy, cz] of lids) { const q = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(q) < 1e-9) continue; const l = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / q, m = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / q; if (l > -0.002 && m > -0.002 && l + m < 1.002) top = Math.max(top, l * ay + m * by + (1 - l - m) * cy); } return top < D + 0.075 ? top : -9; };
    // A single high point, such as a washer jet, is not the bonnet.
    const over = (x: number, z: number) => Math.min(lidAt(x, z), Math.max(lidAt(x - 0.035, z), lidAt(x + 0.035, z)));
    if (g && !P.open) { const wide = g.c.wb - 0.045, r: THREE.Vector3[][] = []; for (let i = 0; i <= 40; i++) { const x = lerp(-1, 1, i / 40) * wide, z = g.skin(g.nose(Math.min(Math.abs(x), g.c.wb * 0.985)), 0.02, w).z - 0.02, near = Math.min(z, Math.abs(x) > X ? z - 0.02 : Z + 0.1); r.push([0, 0.2, 0.4, 0.6, 0.8, 1].map(q => { const at = lerp(z, near, q); return new THREE.Vector3(x, Math.max(D - 0.004 * (1 - q), over(x, at) + 0.007), at); })); } b.custom(sheet(r), T.dash, 0, 0, 0, { k: 'rubber' }); }
    b.custom(sheet(row((_x, f) => [[f, D - 0.012], [lerp(f, Z + 0.1, 0.6), D - 0.001], [Math.min(f, Z + 0.1), D], [Z + 0.045, D - 0.002], [Z + 0.016, D - 0.012], [Z, D - 0.032], [Z + 0.006, D - 0.072]])), T.dash, 0, 0, 0, { k: 'rubber' });
    b.custom(sheet(row(() => [[Z + 0.006, D - 0.072], [Z - 0.004, D - 0.078], [Z - 0.006, D - 0.094], [Z - 0.002, D - 0.112], [Z + 0.008, D - 0.118]])), T.strip, 0, 0, 0, { k: T.stripK });
    b.custom(sheet(row((_x, f) => [[Z + 0.008, D - 0.118], [Z + 0.014, D - 0.15], [Z + 0.035, D - 0.21], [Z + 0.08, D - 0.265], [Math.max(Z + 0.1, Math.min(f, zt) - 0.05), D - 0.28]])), T.lower, 0, 0, 0, { k: 'leather' });
    // In front of the driver: a hood over the dials.
    const tip = 0.24, hub = new THREE.Vector3(dx, D + (P.open ? 0.036 : -0.022), Z - 0.02), dw = 0.33 * Math.max(0.84, s), dh = dw * 0.344;
    pad(b, dw + 0.05, dh + 0.035, 0.09, T.dash, dx, hub.y + 0.002, Z + 0.032, 'rubber', { r: 0.035, n: [12, 6, 4] }); pad(b, dw + 0.07, 0.022, 0.13, T.dash, dx, hub.y + dh / 2 + 0.014, Z + 0.012, 'rubber', { r: 0.01, n: [14, 2, 5], form: p => { p.y -= 0.55 * p.x * p.x; } });
    b.box(dw + 0.014, dh + 0.012, 0.006, BLACK, dx, hub.y - (dh + 0.012) / 2, Z - 0.0155, { r: 0.002, k: 'plain', rx: tip }); face(glow, 'dials', dw, dh, dx, hub.y, Z - 0.0205, tip);
    // The middle: screen or wireless, air vents, the heater and its knobs, running down into the console.
    const old = T.look === 'classic', low = P.open ? P.cushion - 0.06 : Math.min(P.cushion + 0.02, D - 0.3); 
    if (old) { pad(b, 0.25, 0.1, 0.03, 0xb9bec2, 0, D - 0.055, Z - 0.004, 'steel', { r: 0.014 }); face(glow, 'screen', 0.13, 0.066, 0, D - 0.052, Z - 0.0205, 0); for (const q of [-1, 1]) { b.cyl(0.015, 0.017, 0.022, 0xe9dfca, q * 0.092, D - 0.066, Z - 0.026, { rx: Math.PI / 2, seg: 16, k: 'lacquer' }); } }
    else { const sw = T.look === 'luxury' ? 0.3 : 0.24, sh = sw * 0.565, sy = D + sh * 0.18; pad(b, sw + 0.018, sh + 0.018, 0.018, BLACK, 0, sy, Z - 0.014, 'glaze', { r: 0.009, rx: 0.12, n: [4, 4, 2] }); face(glow, 'screen', sw, sh, 0, sy + 0.001, Z - 0.0245, 0.12); }
    const round = old || T.look === 'sport' || T.look === 'rugged', eye = (x: number, r: number) => { const y = D - 0.047; b.cyl(r, r, 0.012, 0x0c0d0f, x, y - 0.006, Z - 0.006, { rx: Math.PI / 2, seg: 24, k: 'plain' }); b.torus(r, 0.005, CHROME, x, y, Z - 0.013, { seg: 21, rings: 4, k: 'steel' }); b.torus(r * 0.62, 0.0016, 0x4a4f55, x, y, Z - 0.0135, { seg: 16, rings: 3, k: 'plain' }); for (const i of [-0.55, 0, 0.55]) b.box(2 * r * Math.sqrt(1 - i * i) - 0.004, 0.0035, 0.01, 0x3b4046, x, y + i * r - 0.002, Z - 0.0125, { rx: 0.4, k: 'plain' }); b.cyl(r * 0.24, r * 0.28, 0.008, CHROME, x, y - 0.004, Z - 0.019, { rx: Math.PI / 2, seg: 14, k: 'steel' }); };
    const vent = (x: number, vw: number) => { if (round) { if (vw > 0.13) for (const q of [-1, 1]) eye(x + q * 0.042, 0.03); else eye(x, 0.032); return; } b.box(vw, 0.05, 0.014, T.look === 'luxury' || old ? CHROME : 0x62686e, x, D - 0.07, Z - 0.002, { r: 0.006, k: 'steel' }); b.box(vw - 0.012, 0.038, 0.012, 0x0c0d0f, x, D - 0.064, Z - 0.005, { r: 0.003, k: 'plain' }); for (let i = 0; i < 3; i++) b.box(vw - 0.016, 0.003, 0.012, 0x4a4f55, x, D - 0.054 + i * 0.011, Z - 0.008, { rx: 0.35, k: 'plain' }); b.box(0.008, 0.012, 0.01, CHROME, x, D - 0.05, Z - 0.014, { r: 0.002, k: 'steel' }); };
    for (const q of [-1, 1]) vent(q * (X - 0.075), 0.1); if (!old && dw / 2 + 0.03 + 0.2 < P.side + 0.02) for (const q of [-1, 1]) vent(q * 0.075, 0.11); else if (!old) vent(0.0, 0.16);
    const stack = Math.max(0.17, Math.min(0.26, cw + 0.06)); const sb = Math.min(D - 0.29, Math.max(P.floor + 0.12, low) - 0.02), sh0 = D - 0.12 - sb; pad(b, stack, sh0, 0.1, T.dash, 0, D - 0.12 - sh0 / 2, Z + 0.05, 'rubber', { r: 0.02, n: [4, 5, 3] });
    if (!old) face(glow, 'heat', stack * 0.82, 0.036, 0, D - 0.156, Z - 0.0035, 0); for (const q of old ? [-1, 0, 1] : [-1, 1]) { b.cyl(0.018, 0.02, 0.02, 0x2a2d31, q * stack * 0.3, D - 0.212, Z - 0.006, { rx: Math.PI / 2, seg: 18, k: 'plain' }); b.torus(0.0185, 0.0024, CHROME, q * stack * 0.3, D - 0.202, Z - 0.016, { seg: 14, rings: 4, k: 'steel' }); }
    // The other seat's side: a glovebox with its catch, and a handle to hold on to in the rugged ones.
    const gx = P.side, gw = Math.min(0.36, W * 0.8); b.box(gw + 0.006, 0.1, 0.006, BLACK, gx, D - 0.228, Z + 0.025, { rx: -0.33, k: 'plain' });
    pad(b, gw - 0.008, 0.088, 0.016, T.lower, gx, D - 0.178, Z + 0.02, 'leather', { r: 0.007, rx: -0.33, n: [6, 4, 2] }); b.box(0.052, 0.013, 0.012, CHROME, gx, D - 0.15, Z + 0.0, { r: 0.004, k: 'steel' }); b.cyl(0.005, 0.005, 0.004, 0x2a2d31, gx + 0.04, D - 0.146, Z + 0.003, { rx: Math.PI / 2, seg: 10, k: 'plain' });
    // Stitching along the brow and over the lid.
    const sew = (x0: number, x1: number, y: number, z: number, step = 0.021) => { const m = Math.max(1, Math.round((x1 - x0) / step)); for (let i = 0; i < m; i++) b.box(step * 0.58, 0.0022, 0.0022, T.stitch, x0 + (i + 0.5) * (x1 - x0) / m, y, z, { k: 'cloth' }); };
    if (!P.open || Z + 0.045 < P.front) { sew(-X + 0.03, dx - dw / 2 - 0.05, D - 0.0055, Z + 0.024); sew(dx + dw / 2 + 0.05, X - 0.03, D - 0.0055, Z + 0.024); } sew(gx - gw / 2 + 0.02, gx + gw / 2 - 0.02, D - 0.143, Z - 0.0005);
    // Slots that clear the windscreen, a loudspeaker in each corner and the light sensor between them.
    if (!P.open && g) { const sz = Math.min(P.front - 0.05, Z + 0.17); if (sz > Z + 0.12) { for (const [x, l] of [[-X * 0.45, X * 0.62], [X * 0.45, X * 0.62]]) { const y = Math.max(D, over(x, sz) + 0.007); b.box(l, 0.004, 0.02, 0x0f1012, x, y - 0.001, sz, { r: 0.0015, k: 'plain' }); for (let i = 1; i < 9; i++) b.box(0.003, 0.003, 0.019, 0x3a3e43, x - l / 2 + i * l / 9, y + 0.0015, sz, { k: 'plain' }); } }
      for (const q of [-1, 1]) { const x = q * (X - 0.075), z = Z + 0.085, y = Math.max(D, over(x, z) + 0.007); b.cyl(0.036, 0.038, 0.004, 0x141518, x, y - 0.001, z, { seg: 22, k: 'plain' }); for (const r of [0.012, 0.021, 0.03]) b.torus(r, 0.0013, 0x474c52, x, y + 0.0035, z, { rx: Math.PI / 2, seg: 14, rings: 3, k: 'plain' }); b.torus(0.038, 0.0016, T.stripK === 'steel' ? CHROME : 0x7d8388, x, y + 0.002, z, { rx: Math.PI / 2, seg: 18, rings: 3, k: 'steel' }); } }
    // A row of keys below the middle, each with its mark; toggles in the older and the rougher ones.
    const keys = round ? 5 : 6, kw = stack * 0.86 / keys; b.box(stack * 0.9, 0.022, 0.006, 0x0f1012, 0, D - 0.194, Z - 0.0015, { r: 0.002, k: 'plain' });
    for (let i = 0; i < keys; i++) { const x = (i - (keys - 1) / 2) * kw; if (round) { b.cyl(0.0055, 0.0055, 0.004, CHROME, x, D - 0.185, Z - 0.006, { rx: Math.PI / 2, seg: 10, k: 'steel' }); b.cyl(0.0022, 0.0034, 0.017, CHROME, x, D - 0.186, Z - 0.0125, { rx: Math.PI / 2 + (i % 2 ? 0.45 : -0.35), seg: 8, k: 'steel' }); } else { b.box(kw * 0.86, 0.016, 0.007, 0x2b2f34, x, D - 0.191, Z - 0.0055, { r: 0.002, k: 'plain' }); b.box(kw * 0.3, 0.0018, 0.001, i === 2 ? 0xe5432f : 0xdfe8ee, x, D - 0.182, Z - 0.0092, { k: 'plain' }); } }
    // Below the heater: a tray for small things with two sockets over it.
    const tray = D - 0.255; if (tray - 0.05 > sb) { b.box(stack * 0.78, 0.034, 0.01, 0x0b0c0e, 0, tray - 0.04, Z - 0.001, { r: 0.004, k: 'plain' }); b.box(stack * 0.82, 0.007, 0.022, T.stripK === 'steel' ? 0x7d8388 : T.strip, 0, tray - 0.046, Z - 0.004, { r: 0.003, k: T.stripK }); for (const q of [-1, 1]) { b.cyl(0.0095, 0.0095, 0.006, 0x1b1d20, q * stack * 0.24, tray + 0.007, Z - 0.002, { rx: Math.PI / 2, seg: 14, k: 'plain' }); b.torus(0.0098, 0.0015, CHROME, q * stack * 0.24, tray + 0.01, Z - 0.0052, { seg: 13, rings: 3, k: 'steel' }); } }
    // On the driver's door side: the lamp switch in its dial, the dimmer, and the lever for the bonnet.
    const lx = -Math.min(X - 0.045, P.side + 0.2); b.cyl(0.021, 0.023, 0.006, 0x101113, lx, D - 0.158, Z + 0.004, { rx: Math.PI / 2, seg: 20, k: 'plain' }); b.torus(0.0215, 0.002, CHROME, lx, D - 0.155, Z + 0.0005, { seg: 16, rings: 4, k: 'steel' }); b.cyl(0.0125, 0.014, 0.014, 0x2a2d31, lx, D - 0.162, Z - 0.004, { rx: Math.PI / 2, seg: 16, k: 'rubber' }); b.box(0.002, 0.01, 0.002, 0xf2f4f5, lx, D - 0.152, Z - 0.0115, { k: 'plain' });
    b.box(0.052, 0.018, 0.02, 0x202226, lx, D - 0.272, Z + 0.062, { r: 0.005, k: 'plain' }); b.box(0.02, 0.0015, 0.002, 0xdfe8ee, lx, D - 0.264, Z + 0.051, { k: 'plain' });
    if (T.look === 'rugged') { b.capsule(0.013, gw * 0.7, RUBBER, gx, D - 0.045, Z - 0.035, { rz: Math.PI / 2, seg: 10, k: 'rubber' }); for (const q of [-1, 1]) b.box(0.02, 0.02, 0.05, CHROME, gx + q * gw * 0.36, D - 0.055, Z - 0.014, { k: 'steel' }); }
    // Console between the seats.
    if (cw > 0.05) {
      const top = Math.max(F + 0.12, low), c0 = P.z - 0.24 * s, c1 = Z + 0.06, cl = c1 - c0; pad(b, cw, top - F, cl, T.lower, 0, (top + F) / 2, (c0 + c1) / 2, 'plain', { r: 0.022, n: [4, 4, 6] }); b.box(cw * 0.78, 0.006, cl * 0.56, T.stripK === 'wood' ? T.strip : 0x23262a, 0, top - 0.002, c1 - cl * 0.36, { r: 0.002, k: T.stripK === 'wood' ? 'wood' : 'glaze' });
      const gz = P.z + 0.33 * s, hh = old || T.look === 'sport' || T.look === 'rugged' ? 0.13 : 0.07; pad(b, Math.min(0.09, cw * 0.7), 0.045, 0.1, 0x26282c, 0, top + 0.016, gz, 'leather', { r: 0.02, form: p => { const q = 1 - 0.55 * smooth(p.y, -0.02, 0.022); p.x *= q; p.z *= q; } }); b.cyl(0.0065, 0.0065, hh, CHROME, 0, top + 0.02, gz, { seg: 8, rx: -0.12, k: 'steel' }); pad(b, 0.04, 0.05, 0.044, old ? 0xe9dfca : 0x202226, 0, top + 0.03 + hh, gz - 0.008, old ? 'lacquer' : 'leather', { r: 0.019 });
      if (cw > 0.1) for (const i of [0, 1]) { const cz = gz - 0.1 - i * 0.085; b.cyl(0.034, 0.034, 0.004, 0x0d0e10, 0, top + 0.004, cz, { seg: 20, k: 'plain' }); b.torus(0.035, 0.003, CHROME, 0, top + 0.008, cz, { rx: Math.PI / 2, seg: 16, rings: 4, k: 'steel' }); }
      pad(b, cw * 0.92, 0.06, 0.24 * s, T.seat, 0, top + 0.026, P.z - 0.12 * s, 'leather', { r: 0.022, n: [4, 3, 6] }); if (old || T.look === 'rugged') { b.cyl(0.01, 0.01, 0.17, CHROME, cw * 0.3, top + 0.01, gz - 0.14, { rx: -1.15, seg: 8, k: 'steel' }); }
    }
    if (cw > 0.1) {
      // A cup in one of the holders, and by the lever the parking brake, the starter and a wheel for the screen.
      const top = Math.max(F + 0.12, low), gz = P.z + 0.33 * s; if (T.look !== 'sport') { b.cyl(0.031, 0.024, 0.085, 0xf0e8d8, 0, top - 0.004, gz - 0.185, { seg: 20, k: 'glaze' }); b.cyl(0.0318, 0.0286, 0.034, 0xb98a5a, 0, top + 0.03, gz - 0.185, { seg: 20, k: 'cloth' }); b.cyl(0.03, 0.033, 0.009, 0x3a3230, 0, top + 0.08, gz - 0.185, { seg: 20, k: 'plain' }); b.box(0.01, 0.002, 0.005, BLACK, 0, top + 0.089, gz - 0.205, { k: 'plain' }); }
      const by = top + 0.004, bz = gz + 0.085; if (bz < Z - 0.03) { b.cyl(0.013, 0.013, 0.005, 0x1a1c1f, -cw * 0.24, by, bz, { seg: 16, k: 'plain' }); b.torus(0.013, 0.0016, CHROME, -cw * 0.24, by + 0.005, bz, { rx: Math.PI / 2, seg: 14, rings: 3, k: 'steel' }); b.box(0.008, 0.001, 0.0018, 0xe5432f, -cw * 0.24, by + 0.0052, bz, { k: 'plain' }); b.cyl(0.016, 0.018, 0.013, 0x2a2d31, cw * 0.2, by, bz, { seg: 20, k: 'rubber' }); b.torus(0.0162, 0.0016, CHROME, cw * 0.2, by + 0.0125, bz, { rx: Math.PI / 2, seg: 16, rings: 3, k: 'steel' }); }
      for (const q of [-1, 1]) for (let i = 0; i < 9; i++) b.box(0.0022, 0.0022, 0.012, T.stitch, q * cw * 0.34, top + 0.055, P.z - 0.12 * s + (i - 4) * 0.022 * s, { k: 'cloth' });
    }
    // Pedals and the column.
    const pz = Math.min(zt - 0.1, P.wheel.z + 0.42), py = F + 0.05; for (const [q, h, pw] of [[-0.085, 0.11, 0.045], [0.02, 0.055, 0.075], ...(old || T.look === 'sport' ? [[0.115, 0.055, 0.06]] : [])] as [number, number, number][]) { b.box(pw, h, 0.014, 0x9aa1a7, dx + q, py + 0.02, pz, { r: 0.005, rx: 0.5, k: 'steel' }); for (let i = 0; i < 3; i++) b.box(pw * 0.8, 0.006, 0.006, BLACK, dx + q, py + 0.034 + i * h * 0.26, pz - 0.006 + i * h * 0.12, { k: 'rubber', rx: 0.5 }); b.box(0.014, 0.24, 0.014, BLACK, dx + q, py + 0.05, pz + 0.055, { rx: -0.15, k: 'iron' }); }
    if (dx + 0.18 < -0.06 || P.side > 0.3) { b.box(0.055, 0.15, 0.016, 0x2a2d31, dx + 0.17, F + 0.03, pz + 0.02, { r: 0.006, rx: 0.55, k: 'rubber' }); for (let i = 0; i < 5; i++) b.box(0.045, 0.004, 0.005, 0x9aa1a7, dx + 0.17, F + 0.05 + i * 0.022, pz - 0.016 + i * 0.0135, { rx: 0.55, k: 'steel' }); }
    const R = P.wheel; column(b, T, P, dx, zt);
    // Overhead: mirror, visors, the reading lamp and handles.
    if (g && !P.open) {
      g.skin(0, 0.87, v); const my = v.y - 0.075, mz = v.z - 0.07; b.cyl(0.007, 0.007, 0.07, BLACK, 0, my + 0.02, mz + 0.03, { rx: 0.6, seg: 8, k: 'plain' }); pad(b, 0.2, 0.06, 0.028, 0x202226, 0, my, mz, 'plain', { r: 0.013, rx: 0.15 }); b.box(0.18, 0.044, 0.003, 0xaebdc6, 0, my - 0.022, mz - 0.0148, { rx: 0.15, k: 'chrome' });
      const vz = g.c.roof[0] - 0.13; for (const q of [-1, 1]) { pad(b, Math.min(0.34, g.c.wr * 0.62), 0.018, 0.13, T.liner, q * g.c.wr * 0.42, g.c.y - 0.062, vz, 'cloth', { r: 0.008, rx: 0.16, n: [4, 2, 4] }); }
      pad(b, 0.12, 0.018, 0.1, T.liner, 0, g.c.y - 0.052, vz - 0.13, 'plain', { r: 0.008 }); b.box(0.06, 0.006, 0.05, 0xfff3d6, 0, g.c.y - 0.066, vz - 0.13, { r: 0.002, k: 'lamp' });
      // Visor arms and clips, the lamp's own switches, and the eye behind the mirror.
      for (const q of [-1, 1]) { const x = g.c.wr * 0.42, h = Math.min(0.17, g.c.wr * 0.31); b.capsule(0.0045, h * 1.8, 0x55595e, q * x, g.c.y - 0.051, vz + 0.06, { rz: Math.PI / 2, seg: 8, k: 'plain' }); for (const e of [-1, 1]) b.box(0.018, 0.018, 0.02, 0x55595e, q * (x + e * h * 0.94), g.c.y - 0.056, vz + 0.062, { r: 0.004, k: 'plain' }); b.box(0.05, 0.001, 0.03, 0xe8e2cf, q * x, g.c.y - 0.0735, vz + 0.012, { rx: 0.16, k: 'plain' }); b.box(0.022, 0.0012, 0.006, 0xd9a13a, q * x, g.c.y - 0.0745, vz + 0.018, { rx: 0.16, k: 'plain' }); }
      for (const q of [-1, 0, 1]) b.box(0.018, 0.006, 0.012, 0x33363a, q * 0.026, g.c.y - 0.064, vz - 0.094, { r: 0.002, k: 'plain' }); b.torus(0.036, 0.002, 0x8a9096, 0, g.c.y - 0.0605, vz - 0.13, { rx: Math.PI / 2, seg: 4, rings: 4, ry: 0, k: 'steel' });
      pad(b, 0.075, 0.03, 0.06, 0x202226, 0, my + 0.056, mz + 0.045, 'plain', { r: 0.012, rx: 0.5 });
      for (const q of [-1, 1]) { const u = g.z(P.z - 0.13 * s); g.skin(u, 0.9, v); skinN(g.skin, u, 0.85, n); v.addScaledVector(n, -0.04); b.box(0.012, 0.026, 0.008, 0x3a3c40, q * v.x, v.y - 0.024, v.z, { r: 0.003, k: 'plain' }); b.box(0.02, 0.006, 0.008, 0x3a3c40, q * (v.x - 0.008), v.y - 0.026, v.z, { r: 0.002, k: 'plain' }); }
      for (const q of [-1, 1]) { const u = g.z(P.z + 0.05); g.skin(u, 0.9, v); skinN(g.skin, u, 0.85, n); v.addScaledVector(n, -0.055); b.capsule(0.009, 0.13, 0x3a3c40, q * v.x, v.y, v.z, { rx: Math.PI / 2, seg: 8, k: 'plain' }); for (const e of [-1, 1]) b.box(0.03, 0.016, 0.02, 0x3a3c40, q * (v.x + 0.012), v.y - 0.004, v.z + e * 0.07, { r: 0.004, k: 'plain' }); }
    }
    const cards = ([1, -1] as const).map(side => { const c = sills[side]; doorCard(c, T, side, X + 0.012, d.y0 + 0.012, d.belt + (P.open ? -0.01 : 0.004), d.z0 + 0.008, d.z1 - 0.008, true); return { side, geo: c.geometry() }; });
    const nb = new Builder(), nl = dw * 0.115; nb.box(nl, 0.005, 0.0025, 0xf04a2e, nl / 2 - 0.006, -0.0025, 0, { k: 'plain' });
    const count = glow.reduce((a, q) => a + q.attributes.position.count, 0), scr = new THREE.BufferGeometry(), sp: number[] = [], su: number[] = [], sn: number[] = [], si: number[] = []; for (const q of glow) { const o = sp.length / 3; sp.push(...(q.attributes.position.array as Float32Array)); su.push(...(q.attributes.uv.array as Float32Array)); sn.push(...(q.attributes.normal.array as Float32Array)); for (const i of q.index!.array as Uint16Array) si.push(o + i); } if (count) { scr.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scr.setAttribute('uv', new THREE.Float32BufferAttribute(su, 2)); scr.setAttribute('normal', new THREE.Float32BufferAttribute(sn, 3)); scr.setIndex(si); }
    // The needle turns about the middle of the left-hand dial, which is on the driver's left.
    const at = new THREE.Vector3((0.5 - 92 / 512) * dw, (0.5 - 88 / 176) * dh, 0).applyEuler(new THREE.Euler(tip, 0, 0)).add(new THREE.Vector3(dx, hub.y, Z - 0.0245));
    return { leaf, plan: P, body: shell?.body, glass: shell?.glass, room: b.geometry(), cards, wheel: steering(T, R.radius), needle: nb.geometry(), screens: scr, lit: dials(T.look), hub: at, tip } satisfies Interior;
  });
  made.set(geo, out); return out;
}
/** Only what lies in front of `z`. */
function keep(g: THREE.BufferGeometry, z: number) { const p = g.attributes.position, ix = g.index!, l: number[] = []; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2); if (Math.max(p.getZ(a), p.getZ(b), p.getZ(c)) > z) l.push(a, b, c); } g.setIndex(l); return g; }

/** The inside of one car, as it hangs in the vehicle. */
export class Cabin {
  readonly wheel: THREE.Mesh; readonly cards: { side: 1 | -1; mesh: THREE.Mesh }[]; private screens: THREE.Mesh; private needle: THREE.Mesh; readonly plan: CabinPlan; private on = false;
  constructor(readonly made: Interior, mesh: THREE.Mesh) {
    const P = this.plan = made.plan, hang = (g: THREE.BufferGeometry, m: THREE.Material, name: string) => { const o = new THREE.Mesh(g, m); o.name = name; o.receiveShadow = m === MAT.craft; mesh.add(o); return o; };
    hang(made.room, MAT.craft, 'cabin'); if (made.glass) { const g = hang(made.glass, CAR_GLASS, 'panes'); g.renderOrder = 3; }
    this.cards = made.cards.map(c => ({ side: c.side, mesh: hang(c.geo, MAT.craft, 'card') })); this.wheel = hang(made.wheel, MAT.craft, 'steering'); this.wheel.position.set(-P.side, P.wheel.y, P.wheel.z); this.wheel.rotation.x = P.wheel.tilt;
    this.screens = hang(made.screens, made.lit[1], 'dials'); this.needle = hang(made.needle, MAT.craft, 'needle'); this.needle.position.copy(made.hub); this.needle.rotation.order = 'XYZ'; this.show(0, false, true);
  }
  /** `v` in metres a second. */
  show(v: number, on: boolean, force = false) { if (on !== this.on || force) { this.on = on; this.screens.material = this.made.lit[on ? 0 : 1]; } const a = 2.35 + Math.min(1, Math.abs(v) * 3.6 / 120) * 4.71; this.needle.rotation.set(this.made.tip, Math.PI, -a, 'XYZ'); }
}

/** Fit a vehicle out. Nothing happens to those whose cab stays shut away. */
export function fitOut(mesh: THREE.Mesh, kind: DriveKind, spec: VehicleSpec): Cabin | undefined {
  const got = interior(kind, spec, mesh.geometry); if (!got) return undefined; if (got.body) mesh.geometry = got.body; return new Cabin(got, mesh);
}
