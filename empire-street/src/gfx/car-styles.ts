// The other shapes of car in the city: a bubble car, a timbered estate, a fastback coupé, a 4×4, a
// grand old limousine, a camper and a beach buggy. Each is one merged, cached geometry that faces +z
// with its wheels at y = 0, so a street full of them costs no more to draw than a street full of one.

import * as THREE from 'three';
import { mergeVertices, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Builder, MAT, crafted, crafting, isBare, painted, shade } from './builder';
import { shorthand } from './finish';
import { cabin as cabinSize, steeringWheel as rim } from './car-seats';
import { carGroundShadow } from './car-shadow';
import { BODIES } from './car-bodies';
import { MARQUES } from './car-marques';

export type CarStyle = 'bubble' | 'estate' | 'coupe' | 'offroad' | 'limousine' | 'camper' | 'buggy' | 'baron' | 'fellrunner' | 'grandee' | 'solenne' | 'drover' | 'falchion' | 'halcyon' | 'larkspur';
export const CAR_STYLES: CarStyle[] = ['bubble', 'estate', 'coupe', 'offroad', 'limousine', 'camper', 'buggy', 'baron', 'fellrunner', 'grandee', 'solenne', 'drover', 'falchion', 'halcyon', 'larkspur'];
/** The ones with a roof, whose driver nobody can see: these go about in traffic and call at the shops. */
export const TOWN_STYLES: CarStyle[] = ['bubble', 'estate', 'coupe', 'offroad', 'limousine', 'camper', 'baron', 'solenne', 'grandee', 'fellrunner', 'drover', 'falchion', 'halcyon', 'larkspur'];

/** One after another down a street: old and new take turns. */
const ROW: (CarStyle | undefined)[] = ['larkspur', 'baron', 'estate', 'falchion', 'bubble', 'grandee', 'drover', 'solenne', 'halcyon', undefined, 'fellrunner', 'coupe', 'camper', 'offroad', 'limousine'];
/** What the `n`th car in a row of cars is. Now and then it is the plain saloon everybody knows. */
export const styleAt = (n: number): CarStyle | undefined => ROW[((n % ROW.length) + ROW.length) % ROW.length];
/** What a shop's customer drives, told from the paint alone, so that everyone in a room sees the same car. */
export const styleFor = (color: number) => styleAt((color >> 3) + (color >> 12));

const SHAPES: Record<CarStyle, (b: Builder, c: number, near?: boolean) => void> = { ...BODIES, ...MARQUES };
/** The grand ones only come in the colours that suit them; any other paint is matched to the nearest order book. */
const BOOK: Partial<Record<CarStyle, number[]>> = {
  baron: [0x1b1d21, 0x3f4a3c, 0xe9e6dd, 0x5a6268, 0x6d1f26], fellrunner: [0x6f7a5c, 0xb9a27c, 0x4d6470, 0xa8552f, 0xe4e0d4],
  grandee: [0x15171b, 0xf2f5f8, 0x4a1a22, 0x24364d, 0x8b8f92], solenne: [0xb4bac0, 0x14161a, 0x1f3350, 0xf2f5f7, 0x3c4a44],
  drover: [0x8a2b22, 0xd9a441, 0x4c5b3f, 0x2e4a63, 0xe6e3da], falchion: [0xd9b13b, 0xb8bec4, 0x8f1d1f, 0x1c4d6b, 0x15171b],
  halcyon: [0x6b4a33, 0xf0f3f6, 0x22262c, 0x47606b, 0x8d9296], larkspur: [0x8c1a22, 0x24364d, 0x6f767c, 0xf2f5f7, 0x3e4b45],
};
export const paintFor = (kind: string, color: number) => { const book = BOOK[kind as CarStyle]; return !book || book.includes(color) ? color : book[((color >> 4) + (color >> 11) + (color >> 18)) % book.length]; };

const CHROME = 0xd8d1be, INK = 0x23252b, CREAM = 0xf6e7c6, RED = 0xbb3031, LIGHT = 0xffebbb;
export type P2 = [number, number];
interface Hull { sill: number; axles?: number[]; r?: number; arch?: number; curve?: boolean; bevel?: number; grow?: number; nose?: number; shoulder?: number }

/** Pressing a body is the slow part of building a car, so each is pressed once and then only painted. */
const pressed = new Map<string, THREE.BufferGeometry>();
/** A body pressed from its side view: `top` runs over the car from the nose to the tail as [z, y]. */
export function hull(b: Builder, top: P2[], hw: number, paint: number, o: Hull, x = 0) {
  const key = JSON.stringify([top, hw, o]), done = pressed.get(key); if (done) { b.custom(done.clone(), paint, x, 0, 0); return; }
  const s = new THREE.Shape(), bevel = o.bevel ?? 0.07, tail = top[top.length - 1], nose = top[0];
  s.moveTo(tail[0], o.sill);
  for (const z of o.axles ?? []) { const r = o.arch!, a = Math.asin((o.sill - o.r!) / r); s.lineTo(z - r * Math.cos(a), o.sill); s.absarc(z, o.r!, r, Math.PI - a, a, true); }
  s.lineTo(nose[0], o.sill); s.lineTo(...nose);
  if (o.curve) s.splineThru(top.slice(1).map(p => new THREE.Vector2(...p))); else for (const p of top.slice(1)) s.lineTo(...p);
  s.closePath();
  const raw = new THREE.ExtrudeGeometry(s, { depth: 2 * (hw - bevel), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: (o.grow ?? 0) - bevel, bevelSegments: 2, curveSegments: 8, steps: 1 });
  raw.rotateY(-Math.PI / 2); raw.translate(hw - bevel, 0, 0); raw.deleteAttribute('uv');
  // Drawn in towards the nose and tail, and over the shoulder.
  const p = raw.attributes.position, z0 = tail[0], z1 = nose[0], y1 = Math.max(...top.map(t => t[1])), mid = (z0 + z1) / 2, half = (z1 - z0) / 2;
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - (o.nose ?? 0) * Math.min(1, Math.abs((p.getZ(i) - mid) / half)) ** 6) * (1 - (o.shoulder ?? 0) * THREE.MathUtils.clamp((p.getY(i) - y1 + 0.3) / 0.3, 0, 1) ** 2));
  raw.computeVertexNormals();
  const g = mergeVertices(toCreasedNormals(raw, 0.7)); raw.dispose(); pressed.set(key, g);
  b.custom(g.clone(), paint, x, 0, 0);
}

/** A pressed roof: flat edges all round that swell towards the middle. Or only a stripe of it, `sw` wide at `sx`. */
export function crown(w: number, l: number, h: number, sx = 0, sw = w) {
  const g = new THREE.PlaneGeometry(sw, l, sw < w ? 2 : 10, 12); g.rotateX(-Math.PI / 2); g.translate(sx, 0, 0); g.deleteAttribute('uv'); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, h * (1 - Math.abs(2 * p.getX(i) / w) ** 3) * (1 - Math.abs(2 * p.getZ(i) / l) ** 4));
  g.computeVertexNormals(); return g;
}

interface Glass { y0: number; y1: number; /** The foot of the glass, tail to screen, and the roof above it. */ z0: number; z1: number; r0: number; r1: number; wb: number; wr: number; roof?: number; /** Side windows, as parts of the length from the tail. */ sides: P2[]; screens?: P2[]; flat?: boolean; crown?: number; /** Round the panes. */ trim?: number }
/** Everything above the waist: painted pillars, panes with the sky in them and a roof. */
export function house(b: Builder, paint: number, g: Glass) {
  const TRIM = g.trim ?? CHROME;
  const at = (x: number, k: number, side: 'l' | 'r' | 'f' | 'b'): THREE.Vector3 => {
    // x runs along the pane, k up it.
    const w = g.wb + (g.wr - g.wb) * k, y = g.y0 + (g.y1 - g.y0) * k, a = g.z0 + (g.r0 - g.z0) * k, c = g.z1 + (g.r1 - g.z1) * k;
    return side === 'l' || side === 'r' ? new THREE.Vector3(side === 'l' ? w : -w, y, a + (c - a) * x) : new THREE.Vector3(w * (2 * x - 1), y, side === 'f' ? c : a);
  };
  const face = (side: 'l' | 'r' | 'f' | 'b', x0: number, x1: number, k0: number, k1: number, low: number, high: number, out: number) => {
    const q = [at(x0, k0, side), at(x1, k0, side), at(x1, k1, side), at(x0, k1, side)], n = q[1].clone().sub(q[0]).cross(q[3].clone().sub(q[0])).normalize(), away = side === 'l' ? n.x > 0 : side === 'r' ? n.x < 0 : side === 'f' ? n.z > 0 : n.z < 0;
    if (!away) n.negate();
    const pos: number[] = [], nor: number[] = [], col: number[] = [], lo = new THREE.Color(low), hi = new THREE.Color(high);
    q.forEach((v, i) => { v.addScaledVector(n, out); pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); const c = i < 2 ? lo : hi; col.push(c.r, c.g, c.b); });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(away ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]); b.custom(geo, null, 0, 0, 0);
  };
  for (const s of ['l', 'r', 'f', 'b'] as const) face(s, 0, 1, 0, 1, paint, paint, 0);
  for (const s of ['l', 'r'] as const) for (const [a, c] of g.sides) { face(s, a - 0.008, c + 0.008, 0.09, 0.9, TRIM, TRIM, 0.007); face(s, a, c, 0.13, 0.86, 0x30424e, 0x7593a0, 0.016); }
  for (const s of ['f', 'b'] as const) for (const [a, c] of g.screens ?? [[0.07, 0.93]]) { face(s, a - 0.02, c + 0.02, 0.07, 0.92, INK, INK, 0.007); face(s, a, c, 0.11, 0.88, s === 'f' ? 0x455c67 : 0x394c56, s === 'f' ? 0x9ab6c0 : 0x718c97, 0.016); }
  const roof = g.roof ?? paint, mid = (g.r0 + g.r1) / 2, long = g.r1 - g.r0;
  if (g.flat) b.box(2 * g.wr + 0.1, 0.09, long + 0.12, roof, 0, g.y1 - 0.025, mid, { r: 0.04 });
  else { b.custom(crown(2 * g.wr + 0.05, long + 0.07, g.crown ?? 0.13), roof, 0, g.y1 - 0.012, mid); b.box(2 * g.wr + 0.05, 0.045, long + 0.07, roof, 0, g.y1 - 0.052, mid, { r: 0.02 }); }
  // A gutter along each side keeps the roof apart from the panes.
  for (const s of [-1, 1]) b.box(0.03, 0.026, long - 0.04, TRIM, s * (g.wr + 0.012), g.y1 - 0.055, mid, { r: 0.01 });
}

type Rim = 'cap' | 'alloy' | 'wire' | 'steel' | 'coach' | 'blade' | 'star5';
export function wheels(b: Builder, hw: number, axles: number[], r: number | number[], wide: number, kind: Rim, paint: number) {
  axles.forEach((z, i) => {
    const R = typeof r === 'number' ? r : r[i];
    for (const s of [-1, 1]) {
      const X = s * (hw - wide / 2), O = s * hw, bar = (len: number, w: number, a: number, c: number, x: number) => b.box(0.022, len, w, c, x, R - len / 2, z, { rx: a });
      b.wheel(X, z, R, () => {
        b.cyl(R, R, wide - 0.04, INK, X, R - (wide - 0.04) / 2, z, { rz: Math.PI / 2, seg: 22 }); b.cyl(R * 0.94, R * 0.94, wide, 0x2c2e35, X, R - wide / 2, z, { rz: Math.PI / 2, seg: 22 });
        if (kind === 'cap') {
          b.torus(R * 0.72, 0.03, 0xf5e4bc, O, R, z, { ry: Math.PI / 2, seg: 22, rings: 5 }); b.cyl(R * 0.6, R * 0.6, 0.03, paint, O, R - 0.015, z, { rz: Math.PI / 2, seg: 18 });
          b.sphere(R * 0.4, CHROME, s * (hw + 0.012), R, z, { sx: 0.3, seg: 12, rings: 7 });
        } else if (kind === 'alloy') {
          b.cyl(R * 0.7, R * 0.7, 0.02, 0x15171b, O, R - 0.01, z, { rz: Math.PI / 2, seg: 20 }); b.torus(R * 0.7, 0.022, 0xc9ced1, s * (hw + 0.006), R, z, { ry: Math.PI / 2, seg: 24, rings: 5 });
          for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; b.box(0.026, R * 0.64, 0.055, 0xc9ced1, s * (hw + 0.014), R - R * 0.32 + Math.cos(a) * R * 0.34, z + Math.sin(a) * R * 0.34, { rx: a }); }
          b.cyl(R * 0.17, R * 0.17, 0.035, paint, s * (hw + 0.022), R - 0.0175, z, { rz: Math.PI / 2, seg: 12 });
        } else if (kind === 'blade' || kind === 'star5') {
          // Big rims, dished behind a polished lip: a fan of thin blades, or five split arms.
          const n = kind === 'blade' ? 10 : 5, tone = kind === 'blade' ? 0xc9ced1 : 0x5b6066;
          b.cyl(R * 0.76, R * 0.76, 0.02, 0x15171b, s * (hw - 0.02), R - 0.01, z, { rz: Math.PI / 2, seg: 24 }); b.cyl(R * 0.44, R * 0.44, 0.02, 0x8a8f94, s * (hw - 0.008), R - 0.01, z, { rz: Math.PI / 2, seg: 20 });
          b.box(0.03, 0.15, 0.09, 0xb8402f, s * (hw - 0.004), R + R * 0.22, z - R * 0.32, { r: 0.012, rx: 0.9 });
          b.torus(R * 0.75, 0.02, CHROME, s * (hw + 0.006), R, z, { ry: Math.PI / 2, seg: 28, rings: 6 });
          for (let k = 0; k < n; k++) for (const e of kind === 'blade' ? [0] : [-0.13, 0.13]) { const a = k / n * Math.PI * 2 + e; b.box(0.03, R * 0.66, kind === 'blade' ? 0.034 : 0.042, tone, s * (hw + 0.012), R - R * 0.33 + Math.cos(a) * R * 0.4, z + Math.sin(a) * R * 0.4, { rx: a, r: 0.01 }); }
          b.cyl(R * 0.16, R * 0.19, 0.04, tone, s * (hw + 0.022), R - 0.02, z, { rz: -s * Math.PI / 2, seg: 14 }); b.cyl(R * 0.09, R * 0.09, 0.05, CHROME, s * (hw + 0.024), R - 0.025, z, { rz: Math.PI / 2, seg: 12 });
        } else if (kind === 'coach') {
          // A road tyre with a rounded shoulder, and a dished rim held by a ring of nuts.
          b.torus(R * 0.84, R * 0.12, INK, s * (hw - 0.035), R, z, { ry: Math.PI / 2, seg: 24, rings: 6 }); b.cyl(R * 0.7, R * 0.7, 0.02, 0x15171b, s * (hw - 0.012), R - 0.01, z, { rz: Math.PI / 2, seg: 22 }); b.torus(R * 0.66, 0.022, paint, s * (hw + 0.004), R, z, { ry: Math.PI / 2, seg: 24, rings: 5 }); b.cyl(R * 0.62, R * 0.62, 0.02, paint, s * (hw - 0.006), R - 0.01, z, { rz: Math.PI / 2, seg: 22 });
          for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; b.cyl(0.028, 0.028, 0.012, 0x15171b, s * (hw + 0.004), R - 0.006 + Math.cos(a) * R * 0.49, z + Math.sin(a) * R * 0.49, { rz: Math.PI / 2, seg: 8 }); b.cyl(0.012, 0.012, 0.03, CHROME, s * (hw + 0.012), R - 0.015 + Math.cos(a + 0.39) * R * 0.31, z + Math.sin(a + 0.39) * R * 0.31, { rz: Math.PI / 2, seg: 6 }); }
          b.cyl(R * 0.2, R * 0.23, 0.05, CHROME, s * (hw + 0.012), R - 0.025, z, { rz: -s * Math.PI / 2, seg: 14 });
        } else if (kind === 'wire') {
          b.torus(R * 0.74, 0.028, paint, s * (hw - 0.004), R, z, { ry: Math.PI / 2, seg: 24, rings: 5 }); b.cyl(R * 0.7, R * 0.7, 0.012, 0x3a3230, s * (hw - 0.03), R - 0.006, z, { rz: Math.PI / 2, seg: 20 });
          for (let k = 0; k < 6; k++) bar(R * 1.42, 0.018, k / 6 * Math.PI, CREAM, s * (hw - 0.012 + (k % 2) * 0.006));
          b.sphere(R * 0.24, CHROME, s * (hw + 0.005), R, z, { sx: 0.45, seg: 12, rings: 7 });
        } else {
          b.cyl(R * 0.58, R * 0.58, 0.03, paint, O, R - 0.015, z, { rz: Math.PI / 2, seg: 18 }); b.torus(R * 0.57, 0.026, shade(paint, -0.2), s * (hw + 0.008), R, z, { ry: Math.PI / 2, seg: 20, rings: 5 });
          for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; b.sphere(R * 0.085, INK, s * (hw + 0.012), R + Math.cos(a) * R * 0.36, z + Math.sin(a) * R * 0.36, { sx: 0.4, seg: 8, rings: 5 }); }
          b.cyl(R * 0.17, R * 0.2, 0.06, 0x8a8f94, s * (hw + 0.03), R - 0.03, z, { rz: Math.PI / 2, seg: 12 });
          for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; b.box(wide - 0.02, 0.035, 0.07, INK, X, R - 0.0175 + Math.cos(a) * R, z + Math.sin(a) * R, { rx: a }); }
        }
      });
    }
  });
}
export const round = (b: Builder, x: number, y: number, z: number, r: number, dir: 1 | -1 = 1, lens = dir > 0 ? LIGHT : RED) => { for (const s of [-1, 1]) { b.torus(r, r * 0.17, CHROME, s * x, y, z, { seg: 18, rings: 6 }); b.sphere(r * 0.97, lens, s * x, y, z, { sz: 0.45, seg: 16, rings: 8 }); b.sphere(r * 0.24, 0xfffaf1, s * x - r * 0.3, y + r * 0.34, z + dir * r * 0.4, { sz: 0.34, seg: 8 }); } };
export const bumper = (b: Builder, w: number, y: number, z: number, c = CHROME) => { b.box(w, 0.1, 0.1, c, 0, y, z, { r: 0.045 }); const e = Math.sign(z); for (const s of [-1, 1]) b.box(0.07, 0.17, 0.07, c, s * w * 0.27, y - 0.03, z + e * 0.045, { r: 0.03 }); };
export const plate = (b: Builder, y: number, z: number) => { b.box(0.44, 0.13, 0.03, INK, 0, y, z, { r: 0.012 }); b.box(0.39, 0.09, 0.02, 0xffdfa3, 0, y + 0.02, z + Math.sign(z) * 0.014, { r: 0.008 }); };
export const mirrors = (b: Builder, x: number, y: number, z: number, c: number) => { for (const s of [-1, 1]) { b.box(0.16, 0.03, 0.03, CHROME, s * (x + 0.02), y - 0.06, z, { rz: s * 0.5 }); b.sphere(0.09, c, s * (x + 0.1), y, z, { sy: 0.75, sz: 0.55, seg: 12 }); b.sphere(0.075, 0xbad5db, s * (x + 0.1), y, z - 0.035, { sy: 0.7, sz: 0.3, seg: 10 }); } };
export const handles = (b: Builder, x: number, y: number, zs: number[]) => { for (const s of [-1, 1]) for (const z of zs) { b.box(0.034, 0.045, 0.16, shade(CHROME, -0.45), s * x, y, z, { r: 0.015 }); b.box(0.036, 0.024, 0.13, CHROME, s * (x + 0.018), y + 0.014, z, { r: 0.01 }); } };
/** Dark lines where the doors meet the body. */
export const seams = (b: Builder, x: number, y0: number, y1: number, zs: number[], c: number) => { for (const s of [-1, 1]) for (const z of zs) b.box(0.012, y1 - y0, 0.014, c, s * x, y0, z); };
export function rod(b: Builder, a: [number, number, number], c: [number, number, number], r: number, color: number) {
  const p = new THREE.Vector3(...a), q = new THREE.Vector3(...c), g = new THREE.CylinderGeometry(r, r, p.distanceTo(q), 8); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()));
  b.custom(g, color, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2);
}

const cache = new Map<string, THREE.BufferGeometry>();
/** `parked` brings its own steering wheel; one that is driven is given a wheel that turns. */
export function styleGeometry(style: CarStyle, paint: number, parked = false, near = false): THREE.BufferGeometry {
  const color = paintFor(style, paint); painted.add(color);
  const key = style + color + parked + near + (isBare() ? 'bare' : '') + (crafting() ? 'c' : ''); let g = cache.get(key);
  if (!g) { const make = () => { const b = new Builder(); SHAPES[style](b, color, near); return b; }, b = parked ? crafted('body', make) : make(); if (parked && style === 'buggy') b.custom(new THREE.TorusGeometry(rim.radius, 0.021, 8, 24), INK, -cabinSize.side, rim.y, rim.z, { rx: rim.tilt }); g = b.geometry(); cache.set(key, parked ? shorthand(g) : g); }
  return g;
}
/** Foot of the windscreen as [y, z], and how far it leans, for the wipers. */
const SCREENS: Record<CarStyle, [number, number, number]> = { bubble: [0.95, 0.83, -0.8], estate: [0.96, 0.91, -0.85], coupe: [0.86, 0.72, -0.98], offroad: [1.17, 0.69, -0.42], limousine: [1.1, 0.71, -0.46], camper: [1.12, 1.87, -0.53], buggy: [0.92, 0.64, -0.35], baron: [1.24, 0.75, -0.25], fellrunner: [1.25, 0.86, -0.5], grandee: [1.29, 1.3, -0.95], solenne: [0.93, 0.95, -1.05],
  drover: [1.27, 0.75, -0.32], falchion: [0.86, 0.88, -1.03], halcyon: [1.2, 1.06, -0.83], larkspur: [1.11, 0.98, -0.95] };
const SCREEN = new THREE.BoxGeometry(1.18, 0.72, 0.02);
/** `near` is for the one car you sit in or stand beside, on a machine that can draw every part of it. */
export function styleMesh(style: CarStyle, color: number, near = false): THREE.Mesh {
  const m = new THREE.Mesh(styleGeometry(style, color, false, near), MAT.solid); m.receiveShadow = true; m.userData.style = style; m.userData.screen = SCREENS[style]; m.add(carGroundShadow());
  if (style === 'buggy') { m.userData.openCar = true; const s = new THREE.Mesh(SCREEN, MAT.glass); s.position.set(0, 1.29, 0.505); s.rotation.x = -0.355; m.add(s); }
  return m;
}
