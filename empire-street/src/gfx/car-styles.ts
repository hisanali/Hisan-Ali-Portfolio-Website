// The other shapes of car in the city: a bubble car, a timbered estate, a fastback coupé, a 4×4, a
// grand old limousine, a camper and a beach buggy. Each is one merged, cached geometry that faces +z
// with its wheels at y = 0, so a street full of them costs no more to draw than a street full of one.

import * as THREE from 'three';
import { mergeVertices, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Builder, MAT, crafted, painted, shade } from './builder';
import { shorthand } from './finish';
import { cabin as cabinSize, steeringWheel as rim } from './car-seats';
import { carGroundShadow } from './car-shadow';

export type CarStyle = 'bubble' | 'estate' | 'coupe' | 'offroad' | 'limousine' | 'camper' | 'buggy' | 'baron' | 'fellrunner' | 'grandee' | 'solenne';
export const CAR_STYLES: CarStyle[] = ['bubble', 'estate', 'coupe', 'offroad', 'limousine', 'camper', 'buggy', 'baron', 'fellrunner', 'grandee', 'solenne'];
/** The ones with a roof, whose driver nobody can see: these go about in traffic and call at the shops. */
export const TOWN_STYLES: CarStyle[] = ['bubble', 'estate', 'coupe', 'offroad', 'limousine', 'camper', 'baron', 'solenne', 'grandee', 'fellrunner'];

/** One after another down a street: old and new take turns. */
const ROW: (CarStyle | undefined)[] = ['bubble', 'baron', 'estate', 'solenne', 'coupe', 'grandee', 'offroad', 'fellrunner', 'limousine', undefined, 'camper'];
/** What the `n`th car in a row of cars is. Now and then it is the plain saloon everybody knows. */
export const styleAt = (n: number): CarStyle | undefined => ROW[((n % ROW.length) + ROW.length) % ROW.length];
/** What a shop's customer drives, told from the paint alone, so that everyone in a room sees the same car. */
export const styleFor = (color: number) => styleAt((color >> 3) + (color >> 12));

/** The grand ones only come in the colours that suit them; any other paint is matched to the nearest order book. */
const BOOK: Partial<Record<CarStyle, number[]>> = {
  baron: [0x1b1d21, 0x3f4a3c, 0xe9e6dd, 0x5a6268, 0x6d1f26], fellrunner: [0x6f7a5c, 0xb9a27c, 0x4d6470, 0xa8552f, 0xe4e0d4],
  grandee: [0x15171b, 0xf0ede6, 0x4a1a22, 0x24364d, 0x8b8f92], solenne: [0xb4bac0, 0x14161a, 0x1f3350, 0xf1efea, 0x3c4a44],
};
export const paintFor = (kind: string, color: number) => { const book = BOOK[kind as CarStyle]; return !book || book.includes(color) ? color : book[((color >> 4) + (color >> 11) + (color >> 18)) % book.length]; };

const CHROME = 0xd8d1be, INK = 0x23252b, CREAM = 0xf6e7c6, WOOD = 0xa8703f, ASH = 0xe2bd83, AMBER = 0xe78a34, RED = 0xbb3031, LIGHT = 0xffebbb, LEATHER = 0x99563c;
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

const BODIES: Record<CarStyle, (b: Builder, c: number) => void> = {
  /** Short, tall and round, with a cream lid and enormous eyes. */
  bubble(b, c) {
    const dark = shade(c, -0.3), top: P2[] = [[1.46, 0.4], [1.5, 0.56], [1.4, 0.74], [1.05, 0.88], [0.6, 0.91], [-0.6, 0.92], [-1.1, 0.88], [-1.4, 0.72], [-1.48, 0.42]];
    hull(b, top, 0.82, c, { sill: 0.24, axles: [-0.94, 0.96], r: 0.3, arch: 0.37, curve: true, bevel: 0.14, nose: 0.16, shoulder: 0.1 });
    b.box(1.4, 0.16, 2.6, INK, 0, 0.2, 0);
    house(b, c, { y0: 0.86, y1: 1.4, z0: -1.16, z1: 0.8, r0: -0.88, r1: 0.4, wb: 0.72, wr: 0.57, roof: CREAM, crown: 0.17, sides: [[0.05, 0.46], [0.51, 0.93]] });
    wheels(b, 0.83, [-0.94, 0.96], 0.3, 0.19, 'cap', c);
    round(b, 0.5, 0.66, 1.42, 0.17); round(b, 0.55, 0.62, -1.4, 0.085, -1);
    for (const s of [-1, 1]) { b.sphere(0.045, AMBER, s * 0.68, 0.46, 1.38, { seg: 8 }); b.box(0.02, 0.022, 1.5, CHROME, s * 0.812, 0.6, 0, { r: 0.008 }); }
    b.box(0.5, 0.05, 0.03, CHROME, 0, 0.5, 1.49, { r: 0.015 }); b.box(0.36, 0.035, 0.03, CHROME, 0, 0.43, 1.485, { r: 0.012 }); b.sphere(0.05, c, 0, 0.72, 1.44, { sz: 0.5, seg: 10 });
    bumper(b, 1.36, 0.27, 1.5); bumper(b, 1.36, 0.27, -1.48); plate(b, 0.44, -1.5); for (let i = 0; i < 4; i++) b.box(0.6, 0.02, 0.03, dark, 0, 0.62 + i * 0.05, -1.45 + i * 0.022);
    seams(b, 0.816, 0.34, 0.8, [-0.42, 0.52], dark); handles(b, 0.8, 0.72, [-0.28]); mirrors(b, 0.74, 0.98, 0.52, CREAM);
    b.box(0.04, 0.16, 0.04, CHROME, 0.42, 1.44, -0.7, { rx: -0.5 });
  },

  /** The long one for the whole family, its flanks framed in ash. */
  estate(b, c) {
    const dark = shade(c, -0.32), top: P2[] = [[1.92, 0.42], [1.92, 0.7], [1.8, 0.82], [0.9, 0.9], [-1.82, 0.92], [-1.92, 0.82], [-1.92, 0.42]];
    hull(b, top, 0.88, c, { sill: 0.28, axles: [-1.18, 1.2], r: 0.33, arch: 0.4, bevel: 0.08 });
    b.box(1.5, 0.16, 3.4, INK, 0, 0.22, 0);
    house(b, c, { y0: 0.88, y1: 1.44, z0: -1.86, z1: 0.94, r0: -1.7, r1: 0.42, wb: 0.79, wr: 0.67, roof: CREAM, crown: 0.09, sides: [[0.03, 0.36], [0.395, 0.665], [0.7, 0.95]] });
    // Panels of varnished cherry set in a pale frame, round the wheel and across the tailgate.
    for (const s of [-1, 1]) {
      const X = s * 0.883, F = s * 0.889;
      b.box(0.022, 0.36, 1.19, WOOD, X, 0.42, -0.06); b.box(0.022, 0.12, 1.02, WOOD, X, 0.755, -1.18); b.box(0.022, 0.36, 0.18, WOOD, X, 0.42, -1.75);
      for (const [y, z, l] of [[0.385, -0.06, 1.24], [0.855, -0.66, 2.44]]) b.box(0.036, 0.055, l, ASH, F, y, z, { r: 0.012 });
      for (const z of [0.53, -0.38, -0.66]) b.box(0.036, 0.43, 0.055, ASH, F, 0.42, z, { r: 0.012 }); for (const z of [-1.655, -1.85]) b.box(0.036, 0.43, 0.05, ASH, F, 0.42, z, { r: 0.012 });
      b.box(0.034, 0.05, 0.92, ASH, F, 0.735, -1.18, { r: 0.012 });
      b.box(0.02, 0.022, 1.2, CHROME, s * 0.882, 0.8, 1.2, { r: 0.008 });
      for (const y of [0.66, 0.5]) b.box(0.1, 0.12, 0.05, y > 0.6 ? RED : AMBER, s * 0.76, y, -1.925, { r: 0.02 });
    }
    b.box(1.3, 0.34, 0.022, WOOD, 0, 0.48, -1.925); for (const x of [-0.64, 0, 0.64]) b.box(0.055, 0.42, 0.036, ASH, x, 0.45, -1.932, { r: 0.012 }); for (const y of [0.44, 0.82]) b.box(1.33, 0.05, 0.036, ASH, 0, y, -1.932, { r: 0.012 });
    wheels(b, 0.9, [-1.18, 1.2], 0.33, 0.21, 'cap', c); round(b, 0.66, 0.64, 1.9, 0.14);
    b.box(0.9, 0.25, 0.06, CHROME, 0, 0.5, 1.915, { r: 0.03 }); b.box(0.84, 0.19, 0.05, INK, 0, 0.53, 1.932, { r: 0.02 }); for (let i = 0; i < 4; i++) b.box(0.8, 0.014, 0.02, CHROME, 0, 0.56 + i * 0.042, 1.958);
    bumper(b, 1.72, 0.3, 1.96); bumper(b, 1.72, 0.3, -1.97); plate(b, 0.58, -1.95); handles(b, 0.9, 0.7, [-0.24, -0.54]); mirrors(b, 0.8, 1, 0.62, c);
    // Off for the weekend.
    for (const s of [-1, 1]) { b.box(0.03, 0.03, 1.5, CHROME, s * 0.52, 1.585, -0.72, { r: 0.01 }); for (const z of [-1.36, -0.72, -0.08]) b.box(0.03, 0.09, 0.03, CHROME, s * 0.52, 1.5, z); }
    for (const z of [-1.36, -0.72, -0.08]) b.box(1.04, 0.025, 0.03, CHROME, 0, 1.575, z);
    b.box(0.62, 0.2, 0.44, 0x8a4f34, -0.1, 1.6, -1.05, { r: 0.04 }); for (const x of [-0.28, 0.08]) b.box(0.05, 0.212, 0.452, 0xd9b27a, x, 1.597, -1.05, { r: 0.02 }); b.cyl(0.11, 0.11, 0.8, 0x4f7f86, 0, 1.31, -0.42, { rz: Math.PI / 2, seg: 14 });
    for (const x of [-0.24, 0.24]) b.cyl(0.115, 0.115, 0.04, 0xd9b27a, x, 1.69, -0.42, { rz: Math.PI / 2, seg: 14 }); seams(b, 0.904, 0.42, 0.88, [0.555], dark);
  },

  /** Long nose, short tail and two stripes down the middle. */
  coupe(b, c) {
    const dark = shade(c, -0.34), pale = c === 0xf5ede0 || c === 0xf4b840 ? 0x2f4a5c : CREAM, o: Hull = { sill: 0.22, axles: [-1.18, 1.24], r: 0.33, arch: 0.4, curve: true, bevel: 0.11, nose: 0.15, shoulder: 0.07 };
    const top: P2[] = [[1.9, 0.36], [1.95, 0.46], [1.8, 0.6], [1.35, 0.72], [0.7, 0.8], [-0.5, 0.82], [-1.2, 0.87], [-1.7, 0.86], [-1.92, 0.74], [-1.9, 0.4]];
    hull(b, top, 0.92, c, o); b.box(1.5, 0.14, 3.3, INK, 0, 0.17, 0);
    for (const s of [-1, 1]) hull(b, top, 0.085, pale, { ...o, bevel: 0.01, grow: 0.012, nose: 0, shoulder: 0 }, s * 0.135);
    house(b, c, { y0: 0.77, y1: 1.21, z0: -1.5, z1: 0.74, r0: -0.62, r1: 0.06, wb: 0.75, wr: 0.55, crown: 0.075, sides: [[0.22, 0.47], [0.5, 0.9]] });
    for (const s of [-1, 1]) b.custom(crown(1.15, 0.75, 0.075, s * 0.135, 0.16), pale, 0, 1.21, -0.28);
    wheels(b, 0.93, [-1.18, 1.24], 0.33, 0.24, 'alloy', c);
    for (const s of [-1, 1]) {
      b.sphere(0.16, CHROME, s * 0.66, 0.6, 1.62, { sx: 0.8, sy: 0.72, sz: 1.15, seg: 16, rings: 8 }); b.sphere(0.145, LIGHT, s * 0.66, 0.612, 1.665, { sx: 0.8, sy: 0.72, sz: 1.1, seg: 16, rings: 8 });
      b.cyl(0.075, 0.075, 0.05, RED, s * 0.62, 0.61, -1.89, { rx: Math.PI / 2, seg: 14 }); b.cyl(0.06, 0.06, 0.05, AMBER, s * 0.42, 0.61, -1.905, { rx: Math.PI / 2, seg: 14 });
      for (let i = 0; i < 3; i++) b.box(0.02, 0.1, 0.035, INK, s * 0.915, 0.5, 0.74 - i * 0.075, { rx: -0.3 });
      b.box(0.05, 0.07, 1.4, dark, s * 0.9, 0.225, 0.02, { r: 0.02 }); for (const x of [0.3, 0.42]) b.cyl(0.045, 0.045, 0.14, CHROME, s * x, 0.2, -1.92, { rx: Math.PI / 2, seg: 12 });
    }
    b.sphere(1, INK, 0, 0.42, 1.88, { sx: 0.42, sy: 0.09, sz: 0.09, seg: 18, rings: 8 }); b.torus(0.4, 0.016, CHROME, 0, 0.42, 1.9, { sy: 0.24, seg: 26, rings: 5 }); b.box(1.5, 0.05, 0.12, INK, 0, 0.25, 1.88, { r: 0.02 });
    b.box(1.5, 0.05, 0.3, c, 0, 0.9, -1.72, { rx: 0.2, r: 0.024 }); plate(b, 0.42, -1.91); seams(b, 0.916, 0.32, 0.72, [-0.4, 0.55], dark); handles(b, 0.9, 0.66, [-0.27]); mirrors(b, 0.78, 0.9, 0.5, c);
  },

  /** Square, tall and ready for the hills. */
  offroad(b, c) {
    const dark = 0x34383c, top: P2[] = [[1.72, 0.56], [1.72, 1.04], [1.66, 1.08], [0.7, 1.12], [-1.72, 1.12], [-1.72, 0.56]];
    hull(b, top, 0.86, c, { sill: 0.5, axles: [-1.1, 1.1], r: 0.43, arch: 0.5, bevel: 0.05 }); b.box(1.3, 0.2, 3.2, INK, 0, 0.36, 0);
    house(b, c, { y0: 1.1, y1: 1.72, z0: -1.7, z1: 0.66, r0: -1.64, r1: 0.44, wb: 0.83, wr: 0.77, roof: 0xf5ede0, flat: true, sides: [[0.04, 0.33], [0.375, 0.6], [0.635, 0.955]] });
    wheels(b, 0.94, [-1.1, 1.1], 0.43, 0.27, 'steel', 0xf0e6d4);
    for (const s of [-1, 1]) {
      for (const z of [-1.1, 1.1]) b.custom(new THREE.TorusGeometry(0.52, 0.05, 6, 16, Math.PI), dark, s * 0.87, 0.43, z, { ry: Math.PI / 2, sz: 2 });
      b.box(0.16, 0.05, 1.1, dark, s * 0.9, 0.42, 0, { r: 0.02 }); b.box(0.016, 0.05, 3.3, 0xf5ede0, s * 0.862, 0.93, 0, { r: 0.006 });
      b.box(0.13, 0.09, 0.04, AMBER, s * 0.74, 0.86, 1.73, { r: 0.015 }); for (const [y, k] of [[0.88, RED], [0.76, AMBER]]) b.box(0.12, 0.1, 0.04, k, s * 0.76, y, -1.73, { r: 0.015 });
      b.box(0.05, 0.04, 1.8, dark, s * 0.6, 1.87, -0.6, { r: 0.015 }); for (const z of [-1.35, -0.6, 0.15]) b.box(0.05, 0.1, 0.05, dark, s * 0.6, 1.78, z);
      rod(b, [s * 0.42, 0.52, 1.84], [s * 0.42, 1.08, 1.84], 0.032, dark);
    }
    // The flat face with its upright slots, and a bar to keep the bushes off it.
    b.box(1.02, 0.34, 0.03, 0xf5ede0, 0, 0.7, 1.722, { r: 0.012 }); for (let i = -3; i <= 3; i++) b.box(0.05, 0.25, 0.02, INK, i * 0.09, 0.745, 1.735); round(b, 0.56, 0.87, 1.745, 0.125);
    rod(b, [-0.62, 1.08, 1.84], [0.62, 1.08, 1.84], 0.032, dark); rod(b, [-0.62, 0.74, 1.84], [0.62, 0.74, 1.84], 0.026, dark); b.box(1.76, 0.15, 0.16, dark, 0, 0.45, 1.77, { r: 0.04 }); b.box(1.76, 0.15, 0.12, dark, 0, 0.45, -1.76, { r: 0.04 });
    for (const z of [-1.35, -0.98, -0.6, -0.22, 0.15]) b.box(1.24, 0.03, 0.05, dark, 0, 1.86, z); for (const x of [-0.45, -0.15, 0.15, 0.45]) { b.cyl(0.075, 0.075, 0.08, INK, x, 1.87, 0.32, { rx: Math.PI / 2, seg: 14 }); b.sphere(0.066, LIGHT, x, 1.91, 0.36, { sz: 0.4, seg: 12 }); }
    b.box(0.5, 0.22, 0.5, 0x6f7f4e, -0.2, 1.89, -0.95, { r: 0.05 }); b.box(0.24, 0.3, 0.12, 0xc2503a, 0.35, 1.89, -1.1, { r: 0.03 });
    // The spare on the back door.
    b.cyl(0.36, 0.36, 0.2, INK, 0.1, 0.92, -1.86, { rx: Math.PI / 2, seg: 22 }); b.cyl(0.24, 0.24, 0.21, 0xf0e6d4, 0.1, 0.915, -1.87, { rx: Math.PI / 2, seg: 18 }); b.cyl(0.08, 0.08, 0.23, 0x8a8f94, 0.1, 0.905, -1.875, { rx: Math.PI / 2, seg: 12 });
    rod(b, [0.8, 1.05, 0.74], [0.8, 1.82, 0.6], 0.035, dark); b.box(0.09, 0.12, 0.13, dark, 0.8, 1.78, 0.62, { r: 0.03 }); b.box(0.44, 0.1, 0.03, 0xffdfa3, -0.52, 0.58, -1.735, { r: 0.01 });
    seams(b, 0.862, 0.6, 1.08, [-0.42, 0.52], shade(c, -0.35)); handles(b, 0.862, 0.98, [-0.28]); mirrors(b, 0.84, 1.24, 0.56, dark); b.box(0.9, 0.05, 0.6, shade(c, -0.12), 0, 1.09, 1.2, { r: 0.02 });
  },

  /** Grand, upright and a little slow, with sweeping wings and a trunk on the back. */
  limousine(b, c) {
    const wing = shade(c, -0.42), body: P2[] = [[1.56, 0.5], [1.56, 0.98], [1.5, 1.05], [0.56, 1.1], [-1.4, 1.1], [-1.62, 0.92], [-1.7, 0.5]];
    hull(b, body, 0.64, c, { sill: 0.42, bevel: 0.08 }); b.box(1.24, 0.16, 3.3, INK, 0, 0.34, 0);
    const sweep: P2[] = [[1.98, 0.42], [1.9, 0.68], [1.6, 0.9], [1.25, 0.9], [0.95, 0.68], [0.72, 0.46], [0.5, 0.41], [-0.5, 0.41], [-0.72, 0.58], [-0.98, 0.84], [-1.3, 0.92], [-1.65, 0.78], [-1.92, 0.44]];
    for (const s of [-1, 1]) {
      hull(b, sweep, 0.155, wing, { sill: 0.34, axles: [-1.28, 1.36], r: 0.4, arch: 0.45, curve: true, bevel: 0.05 }, s * 0.76);
      for (let i = 0; i < 3; i++) b.box(0.02, 0.012, 1.05, CHROME, s * (0.69 + i * 0.07), 0.408, 0);
      // Lamps on stalks, a horn beneath, and the spare let into the wing.
      b.cyl(0.02, 0.02, 0.2, CHROME, s * 0.46, 0.78, 1.5, { seg: 8 }); b.sphere(0.15, CHROME, s * 0.46, 1.02, 1.5, { sz: 1.1, seg: 16 }); b.torus(0.145, 0.02, CHROME, s * 0.46, 1.02, 1.6, { seg: 18 }); b.sphere(0.135, LIGHT, s * 0.46, 1.02, 1.6, { sz: 0.4, seg: 16, rings: 8 });
      b.box(0.015, 0.03, 2.9, CREAM, s * 0.644, 0.94, -0.05, { r: 0.005 }); b.sphere(0.06, RED, s * 0.78, 0.72, -1.76, { sz: 0.6, seg: 10 }); b.sphere(0.045, AMBER, s * 0.78, 0.93, 1.62, { seg: 8 });
      for (let i = 0; i < 7; i++) b.box(0.014, 0.24, 0.025, wing, s * 0.643, 0.64, 0.72 + i * 0.095, { rx: 0.12 });
    }
    b.cyl(0.3, 0.3, 0.15, INK, 0.78, 0.86 - 0.075, 0.8, { rz: Math.PI / 2, seg: 20 }); b.cyl(0.2, 0.2, 0.16, c, 0.785, 0.86 - 0.08, 0.8, { rz: Math.PI / 2, seg: 18 }); b.sphere(0.08, CHROME, 0.865, 0.86, 0.8, { sx: 0.35, seg: 10 });
    house(b, c, { y0: 1.08, y1: 1.64, z0: -1.46, z1: 0.58, r0: -1.3, r1: 0.47, wb: 0.62, wr: 0.56, roof: wing, crown: 0.1, sides: [[0.07, 0.31], [0.355, 0.62], [0.665, 0.95]], screens: [[0.07, 0.48], [0.52, 0.93]] });
    wheels(b, 0.89, [-1.28, 1.36], 0.4, 0.17, 'wire', c);
    b.box(0.6, 0.62, 0.1, CHROME, 0, 0.46, 1.58, { r: 0.045 }); b.box(0.52, 0.52, 0.06, INK, 0, 0.5, 1.61, { r: 0.03 }); for (let i = -4; i <= 4; i++) b.box(0.014, 0.5, 0.02, CHROME, i * 0.054, 0.51, 1.643);
    b.sphere(0.055, CHROME, 0, 1.1, 1.56, { seg: 10 }); b.cone(0.035, 0.16, CHROME, 0, 1.1, 1.52, { rx: -0.9, seg: 8 }); b.box(0.02, 0.02, 0.95, CHROME, 0, 1.08, 1.03, { r: 0.008, rx: 0.05 });
    for (const [z, e] of [[2.02, 1], [-1.98, -1]]) { for (const y of [0.4, 0.5]) b.box(1.62, 0.055, 0.05, CHROME, 0, y, z, { r: 0.022 }); for (const x of [-0.42, 0.42]) b.box(0.05, 0.07, 0.36, INK, x, 0.43, z - e * 0.18); }
    b.box(0.92, 0.42, 0.34, 0x7a4a2e, 0, 0.6, -1.8, { r: 0.05 }); for (const x of [-0.28, 0.28]) b.box(0.06, 0.435, 0.355, 0xc99a5e, x, 0.594, -1.8, { r: 0.02 }); b.box(0.12, 0.05, 0.02, CHROME, 0, 0.82, -1.975); plate(b, 0.62, -1.98);
    seams(b, 0.644, 0.5, 1.08, [-0.42, 0.48, -1.22], wing); handles(b, 0.645, 0.86, [-0.28, -0.56]); mirrors(b, 0.62, 1.2, 0.54, CHROME);
  },

  /** A house on wheels for two, in two colours, with a board on the roof. */
  camper(b, c) {
    const top: P2[] = [[1.92, 0.42], [1.97, 0.7], [1.94, 1.0], [1.86, 1.1], [-1.86, 1.1], [-1.94, 1.0], [-1.95, 0.42]];
    hull(b, top, 0.92, c, { sill: 0.28, axles: [-1.22, 1.18], r: 0.34, arch: 0.41, bevel: 0.1, nose: 0.07 }); b.box(1.5, 0.16, 3.4, INK, 0, 0.22, 0);
    house(b, CREAM, { y0: 1.08, y1: 1.74, z0: -1.86, z1: 1.86, r0: -1.72, r1: 1.52, wb: 0.86, wr: 0.76, roof: CREAM, crown: 0.16, sides: [[0.05, 0.25], [0.29, 0.49], [0.53, 0.69], [0.735, 0.955]], screens: [[0.06, 0.485], [0.515, 0.94]] });
    wheels(b, 0.93, [-1.22, 1.18], 0.34, 0.2, 'cap', CREAM);
    // The cream runs down to a point between the lamps.
    b.fin([[-0.8, 1.09], [0.8, 1.09], [0.42, 0.8], [0, 0.52], [-0.42, 0.8]], 0.022, CREAM, 0, 0, 1.976); b.sphere(0.075, 0xf4b840, 0, 0.88, 1.99, { sz: 0.35, seg: 14 }); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; b.box(0.024, 0.055, 0.02, 0xf4b840, Math.sin(a) * 0.125, 0.8525 + Math.cos(a) * 0.125, 1.99, { rz: -a }); }
    round(b, 0.62, 0.66, 1.97, 0.145); round(b, 0.7, 0.74, -1.95, 0.075, -1);
    for (const s of [-1, 1]) { b.sphere(0.045, AMBER, s * 0.62, 0.92, 1.96, { seg: 8 }); b.box(0.024, 0.035, 3.5, CHROME, s * 0.918, 1.055, 0, { r: 0.01 }); b.box(0.016, 0.3, 0.012, shade(c, -0.3), s * 0.921, 0.46, 0.0); }
    // Gingham curtains, half drawn.
    for (const s of [-1, 1]) for (const f of [0.065, 0.225, 0.305, 0.465]) { const z = -1.8 + f * 3.45; b.box(0.012, 0.42, 0.1, f % 0.2 < 0.1 ? 0xd9705a : 0xe58a72, s * 0.838, 1.2, z, { rz: s * 0.15, r: 0.005 }); }
    bumper(b, 1.74, 0.3, 2.0, CREAM); bumper(b, 1.74, 0.3, -1.98, CREAM); plate(b, 0.52, -1.965); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b.box(0.016, 0.022, 0.3, shade(c, -0.35), s * 0.921, 0.84 + i * 0.038, -1.32);
    seams(b, 0.921, 0.8, 1.05, [0.62, 1.52], shade(c, -0.3)); handles(b, 0.922, 0.94, [0.76]); mirrors(b, 0.85, 1.34, 1.56, CREAM);
    for (const z of [-0.9, 0.5]) { b.box(1.2, 0.03, 0.05, CHROME, 0, 1.945, z); for (const s of [-1, 1]) b.box(0.03, 0.17, 0.04, CHROME, s * 0.58, 1.79, z); }
    b.sphere(1, 0xf0b35a, 0.2, 2.01, -0.2, { sx: 0.27, sy: 0.045, sz: 1.35, seg: 20, rings: 8 }); b.box(0.035, 0.02, 2.3, 0x3a8f98, 0.2, 2.043, -0.2, { r: 0.008 }); b.fin([[0, 0], [0.18, 0], [0.02, 0.16]], 0.025, 0x3a8f98, 0.2, 2.03, -1.3, { ry: Math.PI / 2 });
    b.box(0.5, 0.16, 0.7, 0x4f7f86, -0.3, 1.97, -0.4, { r: 0.06 });
  },

  /** Hardly a car at all: a tub, a cage and four fat tyres. */
  buggy(b, c) {
    const cage = 0xf5ede0, dark = shade(c, -0.3);
    hull(b, [[1.62, 0.5], [1.6, 0.62], [1.4, 0.74], [1.0, 0.84], [0.52, 0.88]], 0.6, c, { sill: 0.32, curve: true, bevel: 0.09, nose: 0.1 });
    b.box(1.5, 0.12, 2.5, INK, 0, 0.3, -0.2); hull(b, [[-0.56, 0.8], [-0.95, 0.84], [-1.3, 0.66]], 0.62, c, { sill: 0.36, bevel: 0.07 });
    for (const s of [-1, 1]) {
      b.box(0.15, 0.4, 1.32, c, s * 0.735, 0.37, -0.02, { r: 0.05 }); b.box(0.1, 0.03, 1.24, cage, s * 0.735, 0.765, -0.02, { r: 0.012 }); b.box(0.014, 0.06, 0.9, cage, s * 0.814, 0.54, -0.02, { r: 0.006 });
      // Wings that stand clear of the wheels.
      for (const [z, r] of [[1.14, 0.35], [-1.12, 0.42]]) b.custom(new THREE.TorusGeometry(r + 0.09, 0.05, 6, 18, Math.PI * 0.86), c, s * 0.8, r, z, { ry: Math.PI / 2, rx: 0, sz: 2.6 });
      b.box(0.2, 0.07, 1.0, dark, s * 0.8, 0.34, 0, { r: 0.03 }); rod(b, [s * 0.45, 0.42, 1.14], [s * 0.78, 0.35, 1.14], 0.04, INK); rod(b, [s * 0.45, 0.46, -1.12], [s * 0.78, 0.42, -1.12], 0.05, INK);
      const x = s * cabinSize.side, z = cabinSize.front;
      b.box(0.56, 0.2, 0.54, LEATHER, x, cabinSize.cushion - 0.2, z, { r: 0.07 }); b.box(0.45, 0.045, 0.45, 0xd49b69, x, cabinSize.cushion - 0.044, z + 0.018, { r: 0.021 }); b.box(0.54, 0.62, 0.13, LEATHER, x, 0.66, z - 0.23, { rx: -0.13, r: 0.06 }); b.box(0.42, 0.4, 0.05, 0xd49b69, x, 0.76, z - 0.166, { rx: -0.13, r: 0.02 });
      // The cage: two hoops, tied front to back.
      rod(b, [s * 0.68, 0.76, -0.62], [s * 0.6, 1.78, -0.54], 0.036, cage); rod(b, [s * 0.68, 0.8, 0.6], [s * 0.6, 1.7, 0.36], 0.032, cage); rod(b, [s * 0.6, 1.78, -0.54], [s * 0.6, 1.7, 0.36], 0.032, cage); rod(b, [s * 0.6, 1.76, -0.54], [s * 0.42, 0.72, -1.28], 0.03, cage);
      b.cyl(0.12, 0.12, 0.05, INK, s * 0.4, 1.72, 0.42, { rx: Math.PI / 2, seg: 16 }); b.sphere(0.1, 0xffd37a, s * 0.4, 1.745, 0.455, { sz: 0.4, seg: 14 });
      b.sphere(0.06, RED, s * 0.5, 0.72, -1.3, { sz: 0.6, seg: 10 }); b.sphere(0.04, AMBER, s * 0.5, 0.58, -1.34, { sz: 0.6, seg: 8 }); b.cyl(0.05, 0.06, 0.42, CHROME, s * 0.3, 0.36, -1.5, { rx: Math.PI / 2 - 0.5, seg: 12 });
      b.sphere(0.07, CHROME, s * 0.42, 0.88, 1.38, { sy: 0.5, seg: 8 });
    }
    for (const [y, z] of [[1.78, -0.54], [1.7, 0.36]]) rod(b, [-0.61, y, z], [0.61, y, z], 0.034, cage); rod(b, [-0.66, 0.9, 0.57], [0.66, 0.9, 0.57], 0.026, cage);
    // Half a roof of striped canvas, to sit under at noon.
    for (let i = 0; i < 6; i++) b.box(0.2, 0.022, 0.92, i % 2 ? c : cage, -0.5 + i * 0.2, 1.79, -0.09, { rx: 0.088 });
    round(b, 0.42, 0.82, 1.42, 0.125); wheels(b, 0.92, [-1.12], 0.42, 0.32, 'steel', cage); wheels(b, 0.9, [1.14], 0.35, 0.25, 'steel', cage);
    // The engine, out in the open.
    b.box(0.5, 0.34, 0.36, 0x6d747b, 0, 0.4, -1.42, { r: 0.05 }); for (let i = 0; i < 4; i++) b.box(0.62, 0.02, 0.3, 0xa9afb4, 0, 0.45 + i * 0.065, -1.42); b.cyl(0.13, 0.13, 0.08, CHROME, 0, 0.76, -1.4, { seg: 18 }); b.box(0.36, 0.11, 0.02, 0xffdfa3, 0, 0.62, -1.62, { r: 0.008 });
    rod(b, [-0.52, 0.46, 1.7], [0.52, 0.46, 1.7], 0.034, cage); rod(b, [-0.52, 0.46, 1.7], [-0.4, 0.5, 1.45], 0.03, cage); rod(b, [0.52, 0.46, 1.7], [0.4, 0.5, 1.45], 0.03, cage); rod(b, [-0.5, 0.4, -1.66], [0.5, 0.4, -1.66], 0.034, cage); for (const s of [-1, 1]) rod(b, [s * 0.5, 0.4, -1.66], [s * 0.4, 0.5, -1.25], 0.03, cage);
    b.box(1.3, 0.1, 0.22, INK, 0, 0.8, 0.58, { r: 0.04 }); b.box(0.06, 0.07, 0.36, INK, -cabinSize.side, 0.95, 0.44, { rx: 0.7, r: 0.02 });
  },

  /** A box, and proud of it: every edge straight, every hinge on show. */
  baron(b, c) {
    const dark = shade(c, -0.36), top: P2[] = [[1.8, 0.56], [1.8, 1.04], [1.74, 1.1], [0.66, 1.15], [-1.82, 1.15], [-1.82, 0.56]];
    hull(b, top, 0.88, c, { sill: 0.5, axles: [-1.14, 1.16], r: 0.44, arch: 0.51, bevel: 0.035 }); b.box(1.3, 0.2, 3.3, INK, 0, 0.36, 0);
    house(b, c, { y0: 1.13, y1: 1.9, z0: -1.8, z1: 0.66, r0: -1.76, r1: 0.5, wb: 0.85, wr: 0.79, flat: true, trim: INK, sides: [[0.035, 0.31], [0.35, 0.615], [0.655, 0.96]] });
    wheels(b, 0.95, [-1.14, 1.16], 0.44, 0.27, 'star5', c);
    // The raised middle of the bonnet, and wings as flat as shelves with a lamp sat on each.
    b.box(1.02, 0.045, 1.0, c, 0, 1.115, 1.2, { r: 0.02, rx: 0.045 });
    for (const s of [-1, 1]) {
      for (const z of [-1.14, 1.16]) b.custom(new THREE.TorusGeometry(0.535, 0.05, 6, 20, Math.PI), c, s * 0.885, 0.44, z, { ry: Math.PI / 2, sz: 2.2 });
      b.box(0.13, 0.06, 0.2, INK, s * 0.74, 1.105, 1.56, { r: 0.025 }); b.box(0.1, 0.07, 0.15, AMBER, s * 0.74, 1.135, 1.565, { r: 0.03 });
      b.box(0.03, 0.075, 1.2, INK, s * 0.888, 0.8, 0.0, { r: 0.012 }); b.box(0.034, 0.02, 1.18, CHROME, s * 0.892, 0.828, 0.0, { r: 0.008 }); b.box(0.03, 0.075, 0.2, INK, s * 0.888, 0.8, -1.72, { r: 0.012 });
      for (const z of [0.6, -0.36]) for (const y of [0.68, 1.0]) b.cyl(0.022, 0.022, 0.09, c, s * 0.892, y, z, { seg: 10 });
      b.box(0.17, 0.05, 1.1, INK, s * 0.92, 0.42, 0.0, { r: 0.02 }); b.box(0.12, 0.012, 1.0, 0x8a8f94, s * 0.925, 0.468, 0.0, { r: 0.004 }); b.cyl(0.045, 0.045, 0.2, CHROME, s * 0.9, 0.29, -0.5, { rz: Math.PI / 2, seg: 14 });
      b.box(0.13, 0.13, 0.04, RED, s * 0.76, 0.74, -1.83, { r: 0.02 }); b.box(0.13, 0.06, 0.04, AMBER, s * 0.76, 0.66, -1.83, { r: 0.015 });
      b.box(0.045, 0.03, 0.045, CHROME, s * 0.42, 1.145, 0.72, { r: 0.01 });
      b.box(0.26, 0.05, 0.03, LIGHT, s * 0.6, 0.56, 1.9, { r: 0.015 });
      for (const [z, y] of [[-0.3, 1], [-0.62, 1]]) b.sphere(0.014, INK, s * 0.905, y, z, { seg: 6 });
    }
    // A face of broad bars between two round eyes, and a bumper you could sit on.
    b.box(1.66, 0.4, 0.03, INK, 0, 0.7, 1.8, { r: 0.02 }); b.box(0.86, 0.31, 0.04, CHROME, 0, 0.745, 1.812, { r: 0.03 }); b.box(0.8, 0.255, 0.04, INK, 0, 0.7725, 1.822, { r: 0.02 }); for (let i = 0; i < 4; i++) b.box(0.79, 0.026, 0.03, 0x8a8f94, 0, 0.8 + i * 0.058, 1.84, { r: 0.01 });
    b.fin([[-0.05, 0], [0, -0.07], [0.05, 0], [0, 0.07]], 0.022, CHROME, 0, 0.9, 1.868);
    round(b, 0.62, 0.9, 1.825, 0.128); b.box(1.84, 0.17, 0.2, c, 0, 0.47, 1.84, { r: 0.045 }); b.box(1.2, 0.08, 0.03, INK, 0, 0.5, 1.945, { r: 0.012 }); b.box(0.9, 0.05, 0.05, 0x8a8f94, 0, 0.435, 1.92, { r: 0.02 });
    b.box(1.84, 0.16, 0.14, c, 0, 0.48, -1.83, { r: 0.04 }); plate(b, 0.62, -1.84);
    // Its spare, in a polished tin with the paint in the middle.
    b.cyl(0.38, 0.38, 0.2, INK, 0.06, 0.98, -1.92, { rx: -Math.PI / 2, seg: 28 }); b.cyl(0.39, 0.39, 0.07, CHROME, 0.06, 1.045, -2.02, { rx: -Math.PI / 2, seg: 28 }); b.cyl(0.33, 0.35, 0.03, c, 0.06, 1.065, -2.06, { rx: -Math.PI / 2, seg: 28 });
    b.box(0.3, 0.025, 0.02, RED, 0, 1.835, -1.83, { r: 0.008 });
    seams(b, 0.882, 0.58, 1.13, [-0.38, 0.55, -1.2], dark); handles(b, 0.885, 1.02, [-0.24, -0.53]); mirrors(b, 0.86, 1.28, 0.56, c);
  },

  /** Square shoulders with the corners rubbed off, a pale lid and everything needed for a month away. */
  fellrunner(b, c) {
    const dark = 0x34383c, lid = 0xf0ede4, top: P2[] = [[1.8, 0.58], [1.84, 0.8], [1.8, 1.02], [1.66, 1.1], [0.7, 1.16], [-1.72, 1.16], [-1.84, 1.06], [-1.86, 0.58]];
    hull(b, top, 0.9, c, { sill: 0.5, axles: [-1.16, 1.18], r: 0.45, arch: 0.53, bevel: 0.1, nose: 0.05, shoulder: 0.03 }); b.box(1.36, 0.2, 3.4, INK, 0, 0.36, 0);
    house(b, c, { y0: 1.13, y1: 1.78, z0: -1.8, z1: 0.74, r0: -1.74, r1: 0.5, wb: 0.85, wr: 0.78, roof: lid, crown: 0.07, trim: INK, sides: [[0.17, 0.355], [0.39, 0.635], [0.67, 0.955]] });
    wheels(b, 0.97, [-1.16, 1.18], 0.45, 0.27, 'steel', 0xe9e4d8);
    for (const s of [-1, 1]) {
      for (const z of [-1.16, 1.18]) b.custom(new THREE.TorusGeometry(0.555, 0.05, 6, 20, Math.PI), dark, s * 0.9, 0.45, z, { ry: Math.PI / 2, sz: 1.9 });
      b.box(0.05, 0.1, 1.1, dark, s * 0.9, 0.5, 0.01, { r: 0.02 });
      // The floating square on the rear quarter, a chest on one side and a ladder on the other.
      b.box(0.03, 0.42, 0.34, c, s * 0.832, 1.27, -1.42, { r: 0.012, rz: s * 0.1 });
      if (s < 0) { b.box(0.13, 0.36, 0.4, dark, -0.87, 1.2, -1.42, { r: 0.035 }); b.box(0.02, 0.035, 0.12, CHROME, -0.94, 1.36, -1.42, { r: 0.008 }); }
      else { for (const z of [-1.56, -1.28]) rod(b, [0.93, 1.12, z], [0.84, 1.86, z], 0.017, dark); for (let i = 0; i < 4; i++) rod(b, [0.92 - i * 0.021, 1.22 + i * 0.17, -1.56], [0.92 - i * 0.021, 1.22 + i * 0.17, -1.28], 0.015, dark); }
      // Eyes with a heavy brow: one round, two small squares.
      b.box(0.36, 0.2, 0.05, INK, s * 0.64, 0.84, 1.815, { r: 0.045 }); b.sphere(0.092, LIGHT, s * 0.68, 0.945, 1.842, { sz: 0.4, seg: 18, rings: 8 }); b.torus(0.094, 0.012, CHROME, s * 0.68, 0.945, 1.85, { seg: 20, rings: 5 }); for (const y of [0.885, 0.96]) b.box(0.05, 0.05, 0.04, LIGHT, s * 0.53, y, 1.835, { r: 0.012 });
      for (const [y, k] of [[1.0, RED], [0.89, RED], [0.78, AMBER]] as const) b.box(0.085, 0.085, 0.04, k, s * 0.76, y, -1.85, { r: 0.02 });
      b.box(0.34, 0.02, 0.62, dark, s * 0.52, 1.12, 1.3, { r: 0.008, rx: 0.06 }); for (let i = 0; i < 5; i++) b.box(0.3, 0.008, 0.02, 0x8a8f94, s * 0.52, 1.132 + 0.006 * (4 - i), 1.1 + i * 0.1, { rx: 0.06 });
      b.box(0.1, 0.07, 0.06, 0xc2503a, s * 0.36, 0.44, 1.98, { r: 0.02 });
      b.box(0.04, 0.05, 2.0, dark, s * 0.66, 1.92, -0.66, { r: 0.015 }); for (const z of [-1.5, -0.66, 0.18]) b.box(0.05, 0.12, 0.05, dark, s * 0.66, 1.81, z);
    }
    b.box(0.86, 0.13, 0.04, INK, 0, 0.87, 1.825, { r: 0.02 }); for (let i = 0; i < 2; i++) b.box(0.78, 0.022, 0.03, c, 0, 0.9 + i * 0.045, 1.846, { r: 0.008 });
    b.box(1.78, 0.22, 0.2, dark, 0, 0.46, 1.8, { r: 0.07 }); b.box(0.8, 0.12, 0.05, 0x8a8f94, 0, 0.42, 1.9, { r: 0.03 }); b.box(1.8, 0.2, 0.16, dark, 0, 0.46, -1.84, { r: 0.06 }); plate(b, 0.62, -1.88);
    for (const z of [-1.5, -1.1, -0.7, -0.3, 0.1]) b.box(1.34, 0.03, 0.06, dark, 0, 1.915, z, { r: 0.01 }); b.box(1.36, 0.05, 0.05, dark, 0, 1.92, 0.34, { r: 0.015 });
    b.box(0.62, 0.24, 0.5, 0x6f5a3e, -0.24, 1.945, -1.2, { r: 0.04 }); for (const x of [-0.42, -0.06]) b.box(0.05, 0.25, 0.51, 0xc99a5e, x, 1.943, -1.2, { r: 0.02 }); b.cyl(0.12, 0.12, 0.9, 0xc2703a, 0.0, 1.615, -0.76, { rz: Math.PI / 2, seg: 16 }); b.box(0.24, 0.28, 0.13, 0x55694a, 0.4, 1.945, -1.2, { r: 0.03 });
    b.cyl(0.4, 0.4, 0.2, INK, 0.12, 1.0, -1.95, { rx: -Math.PI / 2, seg: 26 }); b.cyl(0.25, 0.25, 0.02, 0xe9e4d8, 0.12, 1.09, -2.055, { rx: -Math.PI / 2, seg: 20 }); b.cyl(0.08, 0.1, 0.05, 0x8a8f94, 0.12, 1.075, -2.07, { rx: -Math.PI / 2, seg: 12 });
    seams(b, 0.902, 0.6, 1.1, [-0.36, 0.6, -1.12], shade(c, -0.35)); handles(b, 0.9, 1.0, [-0.2, -0.52]); mirrors(b, 0.87, 1.27, 0.62, dark);
  },

  /** A great deal of car, with a great deal of brightwork at the front of it. */
  grandee(b, c) {
    const dark = shade(c, -0.36), top: P2[] = [[2.14, 0.5], [2.18, 0.8], [2.13, 1.08], [2.0, 1.16], [0.95, 1.22], [-2.02, 1.22], [-2.16, 1.1], [-2.18, 0.5]];
    hull(b, top, 0.96, c, { sill: 0.42, axles: [-1.34, 1.42], r: 0.44, arch: 0.51, bevel: 0.09, nose: 0.05, shoulder: 0.045 }); b.box(1.5, 0.2, 4.0, INK, 0, 0.3, 0);
    house(b, c, { y0: 1.18, y1: 1.82, z0: -2.1, z1: 1.0, r0: -1.96, r1: 0.5, wb: 0.89, wr: 0.76, crown: 0.09, sides: [[0.035, 0.29], [0.32, 0.605], [0.635, 0.94]] });
    wheels(b, 0.99, [-1.34, 1.42], 0.44, 0.27, 'blade', c);
    // The shield: bright all round and a lattice of fine bars inside.
    b.fin([[-0.56, 0.36], [0.56, 0.36], [0.62, 0.1], [0.46, -0.3], [-0.46, -0.3], [-0.62, 0.1]], 0.05, CHROME, 0, 0.78, 2.165); b.fin([[-0.52, 0.325], [0.52, 0.325], [0.575, 0.09], [0.43, -0.265], [-0.43, -0.265], [-0.575, 0.09]], 0.05, INK, 0, 0.78, 2.178);
    for (let i = 0; i < 7; i++) { const y = 0.56 + i * 0.083; b.box(i > 4 ? 1.03 : i > 2 ? 1.08 : 0.9 + i * 0.06, 0.018, 0.02, CHROME, 0, y, 2.2, { r: 0.007 }); } for (let i = -4; i <= 4; i++) b.box(0.012, 0.5, 0.016, 0x8a8f94, i * 0.105, 0.55, 2.196);
    b.box(0.22, 0.07, 0.03, CHROME, 0, 0.94, 2.21, { r: 0.03 }); b.box(0.17, 0.04, 0.03, c, 0, 0.955, 2.22, { r: 0.015 });
    for (const s of [-1, 1]) {
      // Tall lamps like candles down the corners, and taller ones at the back.
      b.box(0.2, 0.13, 0.06, INK, s * 0.77, 0.955, 2.12, { r: 0.03, ry: s * 0.2 }); b.box(0.17, 0.05, 0.05, LIGHT, s * 0.77, 1.03, 2.135, { r: 0.018, ry: s * 0.2 }); b.box(0.17, 0.04, 0.05, LIGHT, s * 0.77, 0.965, 2.135, { r: 0.015, ry: s * 0.2 });
      b.box(0.05, 0.4, 0.06, INK, s * 0.79, 0.53, 2.135, { r: 0.02, ry: s * 0.2 }); b.box(0.028, 0.36, 0.05, LIGHT, s * 0.79, 0.55, 2.15, { r: 0.012, ry: s * 0.2 });
      b.box(0.075, 0.62, 0.07, CHROME, s * 0.84, 0.72, -2.14, { r: 0.025 }); b.box(0.055, 0.58, 0.07, RED, s * 0.84, 0.74, -2.155, { r: 0.02 }); b.box(0.06, 0.5, 0.05, RED, s * 0.825, 1.27, -2.08, { r: 0.02, rx: 0.21, rz: s * 0.2 });
      b.box(0.02, 0.03, 1.62, CHROME, s * 0.958, 0.6, 0.04, { r: 0.008 }); b.box(0.18, 0.05, 1.7, INK, s * 0.93, 0.36, 0.04, { r: 0.02 }); b.box(0.06, 0.022, 1.64, CHROME, s * 0.99, 0.402, 0.04, { r: 0.008 });
      b.box(0.02, 0.13, 0.26, INK, s * 0.958, 0.86, 0.86, { r: 0.008 }); for (let i = 0; i < 3; i++) b.box(0.03, 0.02, 0.22, CHROME, s * 0.958, 0.885 + i * 0.035, 0.86, { r: 0.006 });
      b.box(0.045, 0.04, 2.0, CHROME, s * 0.64, 1.935, -0.76, { r: 0.018 }); for (const z of [-1.68, -0.76, 0.16]) b.box(0.05, 0.1, 0.09, CHROME, s * 0.64, 1.845, z, { r: 0.02 });
      b.box(0.22, 0.08, 0.06, CHROME, s * 0.56, 0.32, -2.17, { r: 0.03 });
    }
    b.box(1.7, 0.16, 0.14, c, 0, 0.36, 2.1, { r: 0.05 }); b.box(1.1, 0.07, 0.04, CHROME, 0, 0.36, 2.18, { r: 0.02 }); b.box(1.76, 0.18, 0.14, c, 0, 0.4, -2.14, { r: 0.05 }); plate(b, 0.72, -2.17); b.box(1.2, 0.03, 0.04, CHROME, 0, 0.92, -2.175, { r: 0.012 });
    b.box(1.3, 0.04, 0.22, c, 0, 1.83, -2.02, { r: 0.018 }); b.box(0.4, 0.02, 0.02, RED, 0, 1.838, -2.13, { r: 0.006 });
    b.box(0.9, 0.05, 0.8, c, 0, 1.17, 1.5, { r: 0.024, rx: 0.055 });
    seams(b, 0.962, 0.5, 1.18, [-0.32, 0.66, -1.2], dark); handles(b, 0.955, 1.04, [-0.16, -0.5]); mirrors(b, 0.9, 1.32, 0.86, c);
  },

  /** Long, low and hushed: one line drawn from the lamp to the boot. */
  solenne(b, c) {
    const dark = shade(c, -0.36), top: P2[] = [[2.06, 0.32], [2.1, 0.5], [2.02, 0.68], [1.6, 0.8], [0.9, 0.88], [-0.4, 0.91], [-1.4, 0.93], [-1.95, 0.89], [-2.12, 0.74], [-2.08, 0.34]];
    hull(b, top, 0.93, c, { sill: 0.24, axles: [-1.28, 1.34], r: 0.36, arch: 0.42, curve: true, bevel: 0.1, nose: 0.13, shoulder: 0.075 }); b.box(1.5, 0.14, 3.7, INK, 0, 0.18, 0);
    house(b, c, { y0: 0.86, y1: 1.33, z0: -1.52, z1: 0.94, r0: -0.88, r1: 0.18, wb: 0.79, wr: 0.6, crown: 0.085, sides: [[0.17, 0.3], [0.315, 0.555], [0.585, 0.9]] });
    wheels(b, 0.95, [-1.28, 1.34], 0.36, 0.24, 'blade', c);
    // A broad, upright grille on its own plinth, its bars like organ pipes laid down.
    b.fin([[-0.4, 0.17], [0.4, 0.17], [0.46, 0.0], [0.38, -0.15], [-0.38, -0.15], [-0.46, 0.0]], 0.06, CHROME, 0, 0.52, 2.085); b.fin([[-0.37, 0.145], [0.37, 0.145], [0.425, 0], [0.355, -0.125], [-0.355, -0.125], [-0.425, 0]], 0.06, INK, 0, 0.52, 2.094);
    for (let i = 0; i < 4; i++) b.box(0.72 + (i === 1 || i === 2 ? 0.08 : 0), 0.018, 0.02, CHROME, 0, 0.43 + i * 0.056, 2.125, { r: 0.007 }); b.fin([[0, 0.06], [0.045, 0], [0, -0.06], [-0.045, 0]], 0.02, CHROME, 0, 0.525, 2.135);
    for (const s of [-1, 1]) {
      b.sphere(0.2, INK, s * 0.62, 0.62, 1.965, { sx: 1.12, sy: 0.52, sz: 0.72, seg: 20, rings: 10 }); b.sphere(0.19, LIGHT, s * 0.625, 0.632, 1.985, { sx: 1.05, sy: 0.4, sz: 0.74, seg: 20, rings: 10 });
      b.box(0.42, 0.13, 0.07, CHROME, s * 0.56, 0.655, -2.105, { r: 0.035, ry: -s * 0.05 }); b.box(0.39, 0.1, 0.07, RED, s * 0.56, 0.67, -2.125, { r: 0.03, ry: -s * 0.05 }); b.box(0.12, 0.05, 0.05, AMBER, s * 0.4, 0.695, -2.15, { r: 0.015 });
      b.box(0.018, 0.024, 1.64, CHROME, s * 0.93, 0.4, 0.03, { r: 0.008 }); b.box(0.05, 0.08, 1.68, dark, s * 0.905, 0.23, 0.03, { r: 0.02 }); b.box(0.24, 0.09, 0.05, INK, s * 0.6, 0.31, 2.02, { r: 0.03, ry: s * 0.25 }); b.box(0.2, 0.05, 0.06, CHROME, s * 0.5, 0.24, -2.06, { r: 0.02 });
    }
    b.box(1.4, 0.05, 0.1, INK, 0, 0.23, 2.03, { r: 0.02 }); plate(b, 0.44, -2.1); b.box(0.66, 0.022, 0.03, CHROME, 0, 0.775, -2.115, { r: 0.008 }); b.box(0.5, 0.03, 0.4, INK, 0, 1.385, -0.3, { r: 0.012 });
    b.fin([[0, 0], [0.16, 0], [0.03, 0.07]], 0.03, c, 0, 1.365, -0.78, { ry: Math.PI / 2 });
    seams(b, 0.932, 0.32, 0.84, [-0.36, 0.6], dark); handles(b, 0.918, 0.73, [-0.2, -0.52]); mirrors(b, 0.8, 0.99, 0.64, c);
  },
};

const cache = new Map<string, THREE.BufferGeometry>();
/** `parked` brings its own steering wheel; one that is driven is given a wheel that turns. */
export function styleGeometry(style: CarStyle, paint: number, parked = false): THREE.BufferGeometry {
  const color = paintFor(style, paint); painted.add(color);
  const key = style + color + parked; let g = cache.get(key);
  if (!g) { const make = () => { const b = new Builder(); BODIES[style](b, color); return b; }, b = parked ? crafted('body', make) : make(); if (parked && style === 'buggy') b.custom(new THREE.TorusGeometry(rim.radius, 0.021, 8, 24), INK, -cabinSize.side, rim.y, rim.z, { rx: rim.tilt }); g = b.geometry(); cache.set(key, parked ? shorthand(g) : g); }
  return g;
}
/** Foot of the windscreen as [y, z], and how far it leans, for the wipers. */
const SCREENS: Record<CarStyle, [number, number, number]> = { bubble: [0.9, 0.8, -0.64], estate: [0.92, 0.93, -0.75], coupe: [0.81, 0.71, -1], offroad: [1.14, 0.68, -0.34], limousine: [1.12, 0.6, -0.19], camper: [1.12, 1.87, -0.48], buggy: [0.92, 0.6, -0.26], baron: [1.17, 0.68, -0.2], fellrunner: [1.17, 0.75, -0.35], grandee: [1.22, 0.99, -0.66], solenne: [0.9, 0.9, -1.02] };
const SCREEN = new THREE.BoxGeometry(1.18, 0.72, 0.02);
export function styleMesh(style: CarStyle, color: number): THREE.Mesh {
  const m = new THREE.Mesh(styleGeometry(style, color), MAT.solid); m.receiveShadow = true; m.userData.style = style; m.userData.screen = SCREENS[style]; m.add(carGroundShadow());
  if (style === 'buggy') { m.userData.openCar = true; const s = new THREE.Mesh(SCREEN, MAT.glass); s.position.set(0, 1.27, 0.485); s.rotation.x = -0.26; m.add(s); }
  return m;
}
