// Groups of furniture for the middle of a room: tables laid for two, sofas round a rug, workbenches,
// racks and machines. Each stands round the origin, facing the street, and says how far it reaches
// and where someone can sit.

import { Builder, shade } from '../../gfx/builder';
import { itemGeometry } from '../../gfx/items';
import type { ItemKind } from '../../config/types';
import { BRASS, CREAM, GREENS, IRON, board, goods, pot, type Rand } from './props';
import type { RoomStyle } from './style';

export type SetKind = 'table' | 'booth' | 'sofa' | 'island' | 'stack' | 'rows' | 'works' | 'freight' | 'cabinets' | 'desk' | 'dresses' | 'bench' | 'bikes' | 'piano' | 'plants' | 'engine' | 'gate' | 'model';
/** `rot` 0 looks towards the street. `out` is where someone steps to when they get up. */
/** `high` is the top of the seat above the floor. */
export interface Seat { x: number; z: number; rot: number; out: [number, number]; high: number }
export interface Props { b: Builder; glow: Builder; st: RoomStyle; r: Rand; items: ItemKind[]; meal: ItemKind }
interface SetDef { hw: number; hd: number; seats: Seat[]; draw(p: Props): void }

export const item = (b: Builder, kind: ItemKind, x: number, y: number, z: number, k = 1, ry = 0) => b.custom(itemGeometry(kind), null, x, y, z, { sx: k, sy: k, sz: k, ry });
/** A leg turned on a lathe. */
function leg(b: Builder, x: number, z: number, h: number, c: number, r = 0.045) {
  b.cyl(r * 0.8, r * 0.6, h * 0.42, c, x, 0, z, { seg: 7 }); b.sphere(r * 1.35, c, x, h * 0.46, z, { sy: 0.7, seg: 8, rings: 5 }); b.cyl(r * 1.1, r * 0.8, h * 0.5, c, x, h * 0.5, z, { seg: 7 });
}
/** A joiner's chair with a cushion. `ry` 0 faces +z. */
export function chair(b: Builder, x: number, z: number, ry: number, st: RoomStyle, cushion = st.accent) {
  b.push(x, 0, z, ry);
  b.box(0.46, 0.05, 0.44, st.wood, 0, 0.4, 0, { r: 0.015 }); b.box(0.4, 0.055, 0.38, cushion, 0, 0.448, 0.01, { r: 0.025 });
  for (const s of [-1, 1]) { b.cyl(0.026, 0.018, 0.4, st.beam, s * 0.19, 0, 0.18, { seg: 6 }); b.box(0.045, 0.94, 0.045, st.beam, s * 0.2, 0, -0.2, { rx: -0.06 }); b.box(0.03, 0.03, 0.34, st.beam, s * 0.19, 0.17, -0.01); }
  b.box(0.4, 0.13, 0.03, st.wood, 0, 0.79, -0.235, { rx: -0.06 }); b.box(0.36, 0.06, 0.025, st.wood, 0, 0.62, -0.222, { rx: -0.06 });
  b.pop();
}
export function lamp(p: Props, x: number, y: number, z: number) {
  const { b, glow, st } = p; b.cyl(0.075, 0.085, 0.025, BRASS, x, y, z, { seg: 10 }); b.cyl(0.014, 0.014, 0.24, BRASS, x, y + 0.02, z, { seg: 6 }); b.cyl(0.055, 0.125, 0.13, st.shade, x, y + 0.24, z, { seg: 12 }); glow.sphere(0.045, 0xffdc98, x, y + 0.24, z, { seg: 7, rings: 5 });
}
export function rug(b: Builder, w: number, d: number, st: RoomStyle) {
  b.box(w, 0.012, d, st.paint, 0, 0.004, 0); b.box(w - 0.16, 0.006, d - 0.16, shade(st.accent, 0.05), 0, 0.0155, 0); b.box(w - 0.26, 0.006, d - 0.26, shade(st.paint, 0.06), 0, 0.0215, 0);
  const n = Math.max(3, Math.round(d / 0.34)); // a row of small diamonds woven across either end
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) b.cyl(0.075, 0.075, 0.005, st.accent, s * (w / 2 - 0.27), 0.0275, (i - (n - 1) / 2) * (d - 0.5) / (n - 1), { seg: 4 });
}
export function sofa(b: Builder, w: number, x: number, z: number, ry: number, st: RoomStyle, cloth: number) {
  b.push(x, 0, z, ry); const n = Math.max(1, Math.round(w / 0.62));
  b.box(w, 0.2, 0.68, cloth, 0, 0.13, 0, { r: 0.05, k: 'cloth' }); b.box(w, 0.6, 0.18, cloth, 0, 0.26, -0.27, { r: 0.08, rx: -0.1, k: 'cloth' });
  for (const s of [-1, 1]) { b.box(0.17, 0.34, 0.68, shade(cloth, 0.05), s * (w / 2 - 0.02), 0.24, 0.01, { r: 0.07, k: 'cloth' }); for (const t of [-1, 1]) b.cyl(0.032, 0.022, 0.14, st.beam, s * (w / 2 - 0.1), 0, t * 0.26, { seg: 6 }); }
  for (let i = 0; i < n; i++) b.box((w - 0.24) / n - 0.02, 0.13, 0.48, shade(cloth, 0.08), (i - (n - 1) / 2) * (w - 0.24) / n, 0.32, 0.08, { r: 0.045, k: 'cloth' });
  b.box(0.3, 0.27, 0.11, st.accent, -w / 2 + 0.3, 0.45, -0.1, { rx: -0.3, r: 0.045 }); b.pop();
}
/** A panelled chest with a timber top. */
export function chest(b: Builder, w: number, h: number, d: number, st: RoomStyle, c = st.paint) {
  b.box(w - 0.08, 0.08, d - 0.08, st.beam, 0, 0, 0); b.box(w, h - 0.13, d, c, 0, 0.08, 0, { r: 0.012 }); b.box(w + 0.08, 0.05, d + 0.08, st.wood, 0, h - 0.05, 0, { r: 0.012 });
  const n = Math.max(1, Math.round(w / 0.6)); for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = (i - (n - 1) / 2) * w / n; b.box(w / n - 0.12, h - 0.33, 0.018, shade(c, 0.09), x, 0.17, s * (d / 2 + 0.007)); }
}

const facing = (gap: number, high: number): Seat[] => [{ x: -gap, z: 0, rot: Math.PI / 2, out: [-gap, 0.86], high }, { x: gap, z: 0, rot: -Math.PI / 2, out: [gap, 0.86], high }];

export const SETS: Record<SetKind, SetDef> = {
  table: { hw: 0.98, hd: 0.52, seats: facing(0.7, 0.503), draw(p) {
    const { b, st } = p;
    b.cyl(0.24, 0.3, 0.05, st.beam, 0, 0, 0, { seg: 12 }); leg(b, 0, 0, 0.7, st.beam, 0.075);
    b.cyl(0.55, 0.55, 0.045, st.wood, 0, 0.7, 0, { seg: 20 }); b.cyl(0.42, 0.42, 0.008, CREAM, 0, 0.746, 0, { seg: 4 });
    for (const s of [-1, 1]) { chair(b, s * 0.72, 0, -s * Math.PI / 2, st, s > 0 ? st.accent : st.paint); b.cyl(0.13, 0.1, 0.02, 0xfaf3e4, s * 0.29, 0.754, 0, { seg: 12 }); item(b, p.meal, s * 0.29, 0.775, 0, 0.62, s); b.cyl(0.035, 0.03, 0.1, shade(st.paint, 0.2), s * 0.24, 0.754, -0.24, { seg: 8 }); }
    lamp(p, 0, 0.754, 0.02);
  } },
  booth: { hw: 1, hd: 0.62, seats: facing(0.73, 0.46), draw(p) {
    const { b, st } = p;
    b.box(0.86, 0.05, 0.78, st.wood, 0, 0.7, 0, { r: 0.015 }); b.box(0.09, 0.7, 0.42, st.beam, 0, 0, 0); b.box(0.42, 0.05, 0.52, st.beam, 0, 0, 0);
    for (const s of [-1, 1]) {
      b.push(s * 0.74, 0, 0, -s * Math.PI / 2);
      b.box(1.14, 0.36, 0.48, st.beam, 0, 0, -0.01); b.box(1.1, 0.1, 0.46, st.paint, 0, 0.36, 0.01, { r: 0.04 }); b.box(1.18, 1.08, 0.07, st.wood, 0, 0, -0.29); b.box(1.24, 0.06, 0.13, st.beam, 0, 1.08, -0.29);
      for (let i = -1; i <= 1; i++) b.box(0.35, 0.42, 0.08, shade(st.paint, 0.05), i * 0.36, 0.52, -0.22, { r: 0.035 }); b.pop();
      b.cyl(0.13, 0.1, 0.02, 0xfaf3e4, s * 0.23, 0.75, 0.05, { seg: 12 }); item(b, p.meal, s * 0.23, 0.77, 0.05, 0.6, s);
    }
    lamp(p, 0, 0.75, -0.24);
  } },
  sofa: { hw: 1, hd: 0.82, seats: [{ x: -0.3, z: -0.42, rot: 0, out: [-0.3, 0.98], high: 0.45 }, { x: 0.32, z: -0.42, rot: 0, out: [0.32, 0.98], high: 0.45 }], draw(p) {
    const { b, st } = p; rug(b, 1.9, 1.56, st); sofa(b, 1.5, 0, -0.44, 0, st, st.paint);
    b.box(0.78, 0.04, 0.4, st.wood, 0, 0.32, 0.4, { r: 0.015 }); for (const s of [-1, 1]) for (const t of [-1, 1]) leg(b, s * 0.3, 0.4 + t * 0.13, 0.32, st.beam, 0.03);
    item(b, p.meal, -0.16, 0.36, 0.4, 0.6); lamp(p, 0.24, 0.36, 0.38);
  } },
  island: { hw: 0.86, hd: 0.5, seats: [], draw(p) {
    const { b, st, r } = p; chest(b, 1.56, 0.66, 0.78, st);
    // Two steps of goods, with a little sign on top.
    b.box(1.2, 0.16, 0.4, st.wood, 0, 0.66, 0, { r: 0.01 });
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) item(b, p.items[(i + (s > 0 ? 1 : 0)) % p.items.length], -0.54 + i * 0.36, 0.665, s * 0.29, 0.62, r() * 6);
    for (let i = 0; i < 3; i++) item(b, p.items[(i + 2) % p.items.length], -0.38 + i * 0.38, 0.825, 0, 0.75, r() * 6);
  } },
  stack: { hw: 0.86, hd: 0.36, seats: [], draw(p) {
    const { b, st, r } = p, w = 1.6;
    b.box(w, 0.09, 0.52, st.beam, 0, 0, 0); b.box(w - 0.06, 1.12, 0.03, shade(st.paint, 0.06), 0, 0.09, 0); for (const s of [-1, 1]) b.box(0.05, 1.18, 0.54, st.paint, s * (w / 2 - 0.02), 0.04, 0);
    for (let k = 0; k < 3; k++) { b.box(w - 0.09, 0.035, 0.5, st.wood, 0, 0.09 + k * 0.38, 0); for (const s of [-1, 1]) { b.push(0, 0, 0, s > 0 ? 0 : Math.PI); goods(b, st.goods[(k + (s > 0 ? 0 : 1)) % 2], w - 0.2, 0.125 + k * 0.38, 0.14, st, r, 0.29); b.pop(); } }
    b.box(w + 0.06, 0.05, 0.6, st.wood, 0, 1.22, 0, { r: 0.012 }); for (let i = 0; i < 3; i++) item(b, p.items[i % p.items.length], -0.5 + i * 0.5, 1.27, 0, 0.6, r() * 6);
  } },
  rows: { hw: 1, hd: 0.5, seats: [-0.62, 0, 0.62].map(x => ({ x, z: 0, rot: Math.PI, out: [x, -0.82] as [number, number], high: 0.41 })), draw(p) {
    const { b, st } = p; b.box(1.98, 0.05, 0.86, st.beam, 0, 0, 0.04);
    for (const x of [-0.62, 0, 0.62]) { b.push(x, 0.05, 0, Math.PI); b.box(0.44, 0.24, 0.5, st.paint, 0, 0.12, 0.03, { r: 0.06 }); b.box(0.46, 0.68, 0.16, st.paint, 0, 0.3, -0.26, { r: 0.07, rx: -0.14 }); b.box(0.3, 0.1, 0.05, st.accent, 0, 0.82, -0.23, { r: 0.02, rx: -0.14 }); b.pop(); }
    for (const x of [-0.93, -0.31, 0.31, 0.93]) { b.box(0.09, 0.46, 0.5, st.wood, x, 0.05, 0.02, { r: 0.015 }); b.box(0.12, 0.05, 0.54, st.beam, x, 0.5, 0.02, { r: 0.015 }); }
    item(b, p.meal, 0.31, 0.55, 0.05, 0.55);
  } },
  works: { hw: 0.96, hd: 0.52, seats: [], draw(p) {
    const { b, st, r } = p;
    b.box(1.8, 0.09, 0.8, st.wood, 0, 0.72, 0, { r: 0.012 }); for (const s of [-1, 1]) { for (const t of [-1, 1]) b.box(0.11, 0.72, 0.11, st.beam, s * 0.8, 0, t * 0.29); b.box(0.08, 0.09, 0.5, st.beam, s * 0.8, 0.18, 0); } b.box(1.56, 0.04, 0.54, shade(st.wood, -0.08), 0, 0.27, 0);
    goods(b, st.goods[0], 1.3, 0.31, 0, st, r, 0.3);
    b.box(0.2, 0.13, 0.16, 0x4c5a5e, -0.66, 0.81, 0.24, { r: 0.02 }); b.box(0.05, 0.2, 0.2, 0x4c5a5e, -0.66, 0.81, 0.36); b.cyl(0.014, 0.014, 0.3, BRASS, -0.66, 0.88, 0.44, { rz: Math.PI / 2, seg: 5 });
    item(b, p.items[0], 0.02, 0.81, 0, 0.85, 0.4); item(b, p.items[1 % p.items.length], 0.46, 0.81, 0.2, 0.7, 1); b.box(0.4, 0.01, 0.28, 0xd8e2e0, 0.4, 0.812, -0.2, { ry: 0.2 }); lamp(p, 0.72, 0.81, -0.22);
    for (let i = 0; i < 3; i++) b.box(0.028, 0.022, 0.26, i % 2 ? st.accent : IRON, -0.36 + i * 0.09, 0.812, 0.18, { ry: 0.15 * i });
  } },
  freight: { hw: 0.94, hd: 0.66, seats: [], draw(p) {
    const { b, st, r } = p; for (const z of [-0.42, 0, 0.42]) b.box(1.7, 0.06, 0.13, shade(st.wood, -0.08), 0, 0, z); for (let i = 0; i < 6; i++) b.box(0.22, 0.04, 1.08, st.wood, -0.72 + i * 0.29, 0.06, 0);
    const box = (x: number, y: number, z: number, w: number, h: number, d: number, i: number) => { const c = [0xc49a66, 0xb58a57, 0xd1aa78][i % 3]; b.box(w, h, d, c, x, y, z, { r: 0.012, ry: (r() - 0.5) * 0.08 }); b.box(0.07, h + 0.008, d + 0.008, i % 2 ? st.paint : st.accent, x, y, z); };
    box(-0.4, 0.1, -0.2, 0.7, 0.46, 0.56, 0); box(0.42, 0.1, -0.22, 0.74, 0.38, 0.54, 1); box(-0.42, 0.1, 0.32, 0.66, 0.34, 0.38, 2); box(0.4, 0.1, 0.32, 0.6, 0.5, 0.4, 0); box(-0.36, 0.56, -0.2, 0.54, 0.34, 0.46, 1); box(0.44, 0.48, -0.22, 0.5, 0.3, 0.42, 2);
  } },
  cabinets: { hw: 0.94, hd: 0.5, seats: [], draw(p) {
    const { b, glow, st } = p;
    for (const [i, x] of [-0.56, 0, 0.56].entries()) {
      const c = [st.paint, shade(st.accent, -0.12), 0x33586b][i]; b.push(x, 0, 0);
      b.box(0.5, 0.86, 0.62, c, 0, 0.03, -0.06, { r: 0.015 }); b.box(0.5, 0.62, 0.4, c, 0, 0.88, -0.17, { r: 0.015 }); b.box(0.52, 0.17, 0.5, st.wood, 0, 1.46, -0.13, { r: 0.015 }); b.box(0.5, 0.06, 0.3, st.wood, 0, 0.87, 0.16, { rx: 0.16 });
      b.box(0.42, 0.42, 0.02, 0x23242c, 0, 0.96, 0.035); glow.box(0.35, 0.33, 0.012, [0x7ed3c4, 0xf0b95c, 0xe98a9d][i], 0, 1.0, 0.048); glow.box(0.42, 0.09, 0.012, 0xffdf9e, 0, 1.5, 0.125);
      b.sphere(0.034, 0xc9452f, -0.12, 1.02, 0.2, { seg: 7, rings: 5 }); b.cyl(0.009, 0.009, 0.1, IRON, -0.12, 0.92, 0.2, { seg: 5 }); for (const s of [0, 1]) b.cyl(0.024, 0.024, 0.024, s ? st.accent : CREAM, 0.05 + s * 0.09, 0.925, 0.2, { seg: 8 }); b.box(0.16, 0.2, 0.012, IRON, 0, 0.3, 0.256); b.pop();
    }
  } },
  desk: { hw: 0.96, hd: 0.72, seats: [{ x: 0, z: -0.42, rot: 0, out: [0, -0.98], high: 0.503 }], draw(p) {
    const { b, st, r } = p; rug(b, 1.9, 1.4, st);
    b.box(1.4, 0.05, 0.66, st.wood, 0, 0.7, 0.16, { r: 0.015 }); for (const s of [-1, 1]) { b.box(0.36, 0.66, 0.58, st.paint, s * 0.48, 0.04, 0.16, { r: 0.012 }); for (let i = 0; i < 3; i++) { b.box(0.29, 0.17, 0.014, shade(st.paint, 0.09), s * 0.48, 0.09 + i * 0.2, 0.455); b.sphere(0.018, BRASS, s * 0.48, 0.175 + i * 0.2, 0.472, { seg: 6, rings: 4 }); } }
    chair(b, 0, -0.42, 0, st); lamp(p, 0.52, 0.75, 0.1);
    b.cyl(0.08, 0.1, 0.03, BRASS, -0.5, 0.75, 0.14, { seg: 10 }); b.sphere(0.14, 0x5f8f98, -0.5, 0.92, 0.14, { seg: 12, rings: 8 }); b.sphere(0.1, 0x8a9c5a, -0.46, 0.95, 0.19, { seg: 7, rings: 5 }); b.box(0.36, 0.012, 0.26, CREAM, 0, 0.752, 0.08, { ry: 0.1 });
    for (let i = 0; i < 3; i++) b.box(0.24, 0.04, 0.17, [st.accent, st.paint, CREAM][i], 0.18, 0.752 + i * 0.041, 0.3, { ry: r() * 0.5 });
  } },
  dresses: { hw: 0.96, hd: 0.5, seats: [], draw(p) {
    const { b, st } = p; b.box(1.86, 0.12, 0.9, st.wood, 0, 0, 0, { r: 0.02 }); b.box(1.7, 0.012, 0.74, st.paint, 0, 0.121, 0);
    for (const [i, x] of [-0.58, 0, 0.58].entries()) { const c = [st.accent, 0x4f7480, 0xc06a6a][i]; b.cyl(0.13, 0.15, 0.03, IRON, x, 0.13, 0, { seg: 10 }); b.cyl(0.018, 0.018, 0.5, BRASS, x, 0.14, 0, { seg: 6 }); b.cyl(0.13, i === 1 ? 0.2 : 0.29, 0.56, c, x, 0.44, 0, { seg: 12 }); b.cyl(0.17, 0.125, 0.34, shade(c, 0.05), x, 0.99, 0, { seg: 12, sz: 0.75 }); b.cyl(0.135, 0.135, 0.04, BRASS, x, 0.975, 0, { seg: 12 }); b.cyl(0.05, 0.06, 0.09, 0xd9b48c, x, 1.32, 0, { seg: 8 }); b.sphere(0.05, st.wood, x, 1.44, 0, { seg: 8, rings: 5 }); }
  } },
  bench: { hw: 0.9, hd: 0.72, seats: [], draw(p) {
    const { b, st } = p; b.box(1.76, 0.02, 1.4, 0x43413c, 0, 0.003, 0, { r: 0.008 });
    b.box(0.34, 0.09, 1.1, st.paint, 0, 0.4, 0.05, { r: 0.035 }); for (const z of [-0.32, 0.4]) { b.box(0.07, 0.4, 0.07, IRON, 0, 0.02, z); b.box(0.42, 0.05, 0.08, IRON, 0, 0.022, z); }
    for (const s of [-1, 1]) { b.box(0.07, 0.98, 0.07, IRON, s * 0.38, 0.02, -0.4); b.box(0.08, 0.05, 0.32, IRON, s * 0.38, 0.022, -0.4); b.box(0.05, 0.05, 0.1, BRASS, s * 0.38, 0.95, -0.34); for (const [k, t] of [[0.21, 0.62], [0.17, 0.69]] as const) b.cyl(k, k, 0.055, k > 0.2 ? 0x4a4842 : st.accent, s * t, 0.99, -0.34, { rz: Math.PI / 2, seg: 14 }); }
    b.cyl(0.017, 0.017, 1.6, 0xb9b4a6, 0, 0.21, -0.34, { rz: Math.PI / 2, seg: 6 });
  } },
  bikes: { hw: 0.9, hd: 0.6, seats: [], draw(p) {
    const { b, st } = p; b.box(1.74, 0.02, 1.16, 0x43413c, 0, 0.003, 0, { r: 0.008 });
    for (const x of [-0.45, 0.45]) { b.push(x, 0.02, 0); for (const z of [-0.36, 0.38]) b.box(0.46, 0.05, 0.08, IRON, 0, 0, z); b.box(0.07, 0.07, 0.74, st.paint, 0, 0.09, 0); b.cyl(0.25, 0.25, 0.06, st.accent, 0, 0.35, 0.24, { rz: Math.PI / 2, seg: 16 }); b.cyl(0.08, 0.08, 0.075, IRON, 0, 0.35, 0.24, { rz: Math.PI / 2, seg: 10 }); b.box(0.06, 0.74, 0.06, st.paint, 0, 0.1, -0.24, { rx: -0.1 }); b.box(0.17, 0.07, 0.27, 0x5b3a28, 0, 0.84, -0.27, { r: 0.03 }); b.box(0.06, 0.8, 0.06, st.paint, 0, 0.3, 0.36, { rx: 0.1 }); b.cyl(0.018, 0.018, 0.4, IRON, 0, 0.92, 0.38, { rz: Math.PI / 2, seg: 6 }); b.pop(); }
  } },
  piano: { hw: 0.96, hd: 0.72, seats: [{ x: 0, z: -0.5, rot: 0, out: [0, -1.04], high: 0.48 }], draw(p) {
    const { b, st, r } = p; b.box(1.5, 0.98, 0.42, st.beam, 0, 0.04, 0.4, { r: 0.015 }); b.box(1.58, 0.05, 0.5, st.wood, 0, 1.02, 0.4, { r: 0.015 }); b.box(1.44, 0.12, 0.28, st.beam, 0, 0.58, 0.08); b.box(1.3, 0.02, 0.2, 0xf6efdf, 0, 0.7, 0.06);
    for (let i = 0; i < 12; i++) if (i % 7 !== 2 && i % 7 !== 6) b.box(0.05, 0.022, 0.12, 0x26221f, -0.6 + i * 0.107, 0.714, 0.1); for (const s of [-1, 1]) leg(b, s * 0.66, -0.02, 0.58, st.beam, 0.045);
    b.box(0.62, 0.08, 0.34, st.paint, 0, 0.4, -0.5, { r: 0.03 }); for (const s of [-1, 1]) for (const t of [-1, 1]) leg(b, s * 0.25, -0.5 + t * 0.12, 0.4, st.beam, 0.028); b.box(0.4, 0.28, 0.015, CREAM, 0, 0.74, 0.2, { rx: 0.2 }); lamp(p, -0.55, 1.07, 0.4); b.push(0.52, 1.07, 0.4, 0, 0.5); pot(b, 0xb9694a, r); b.pop();
  } },
  plants: { hw: 0.9, hd: 0.52, seats: [], draw(p) {
    const { b, st, r } = p; b.box(1.7, 0.42, 0.84, st.wood, 0, 0, 0, { r: 0.02 }); b.box(1.78, 0.05, 0.92, st.beam, 0, 0.4, 0, { r: 0.015 }); b.box(1.54, 0.02, 0.68, 0x5a4030, 0, 0.45, 0);
    for (let i = 0; i < 9; i++) { const x = -0.64 + (i % 5) * 0.32, z = i > 4 ? 0.17 : -0.15; b.sphere(0.2, GREENS[i % 4], x + (i > 4 ? 0.16 : 0), 0.62, z, { sy: 1.2, seg: 7, rings: 5 }); if (i % 2) for (let j = 0; j < 3; j++) b.sphere(0.045, [st.accent, 0xf4e7d3, 0xe58a8a][j], x + (r() - 0.5) * 0.22, 0.83 + r() * 0.05, z + (r() - 0.5) * 0.2, { seg: 6, rings: 4 }); }
  } },
  engine: { hw: 0.86, hd: 0.56, seats: [], draw(p) {
    const { b, st, r } = p; chest(b, 1.5, 0.42, 0.86, st, st.wood);
    b.box(0.72, 0.42, 0.44, 0x67767a, 0, 0.46, 0, { r: 0.03 }); for (let i = 0; i < 4; i++) b.cyl(0.065, 0.065, 0.13, BRASS, -0.27 + i * 0.18, 0.87, 0, { seg: 10 }); b.cyl(0.15, 0.15, 0.07, IRON, 0.4, 0.66, 0, { rz: Math.PI / 2, seg: 14 }); b.box(0.6, 0.06, 0.16, st.accent, 0, 0.88, -0.15, { r: 0.015 }); b.torus(0.2, 0.035, 0x37352f, -0.56, 0.52, 0.16, { rx: Math.PI / 2, seg: 14 });
    for (let i = 0; i < 2; i++) item(b, p.items[i % p.items.length], 0.58, 0.42, -0.2 + i * 0.4, 0.62, r() * 6);
  } },
  gate: { hw: 1, hd: 0.66, seats: [-0.6, 0, 0.6].map(x => ({ x, z: 0.12, rot: 0, out: [x, 0.98] as [number, number], high: 0.49 })), draw(p) {
    const { b, st } = p; b.box(1.94, 0.07, 0.05, st.wood, 0, 0.98, -0.2); for (const s of [-1, 1]) { b.box(0.09, 0.98, 0.09, st.beam, s * 0.9, 0, -0.18); b.box(0.09, 0.36, 0.5, st.beam, s * 0.9, 0, 0.1); }
    b.box(1.86, 0.06, 0.52, st.wood, 0, 0.36, 0.08, { r: 0.015 }); for (const x of [-0.6, 0, 0.6]) { b.box(0.54, 0.08, 0.46, st.paint, x, 0.41, 0.1, { r: 0.03 }); b.box(0.54, 0.4, 0.09, st.paint, x, 0.54, -0.14, { r: 0.035, rx: -0.1 }); }
    for (const [x, c, h] of [[-0.62, 0x9b5f36, 0.44], [-0.16, st.accent, 0.36], [0.36, 0x4f7480, 0.5]] as const) { b.box(0.4, h, 0.22, c, x, 0.02, -0.44, { r: 0.03 }); for (const s of [-1, 1]) b.box(0.035, h + 0.01, 0.235, st.beam, x + s * 0.12, 0.015, -0.44); b.box(0.13, 0.03, 0.03, BRASS, x, h + 0.02, -0.44); }
  } },
  model: { hw: 0.9, hd: 0.6, seats: [], draw(p) {
    // A little town on a table, with a train running round it.
    const { b, glow, st, r } = p; chest(b, 1.64, 0.6, 1, st); b.box(1.6, 0.03, 0.96, 0x86a05c, 0, 0.6, 0);
    for (let i = 0; i < 7; i++) { const x = -0.52 + (i % 4) * 0.32 + r() * 0.06, z = i > 3 ? 0.14 : -0.14, h = 0.12 + r() * 0.12; b.box(0.15, h, 0.13, [CREAM, st.accent, 0xd9b48c][i % 3], x, 0.63, z); b.cone(0.13, 0.09, i % 2 ? st.paint : 0xa4553c, x, 0.63 + h, z, { seg: 4, ry: Math.PI / 4 }); glow.box(0.03, 0.035, 0.006, 0xffdb8f, x, 0.67, z + 0.067); }
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; b.box(0.11, 0.012, 0.05, IRON, Math.cos(a) * 0.68, 0.632, Math.sin(a) * 0.38, { ry: Math.atan2(-Math.cos(a) * 0.38, -Math.sin(a) * 0.68) }); }
    for (let i = 0; i < 3; i++) { const a = 1.2 + i * 0.24; b.box(0.14, 0.08, 0.07, i ? st.paint : 0xc9452f, Math.cos(a) * 0.68, 0.65, Math.sin(a) * 0.38, { ry: Math.atan2(-Math.cos(a) * 0.38, -Math.sin(a) * 0.68), r: 0.01 }); }
    for (let i = 0; i < 6; i++) b.sphere(0.05, GREENS[i % 4], (i % 2 ? 0.72 : -0.72) + (r() - 0.5) * 0.08, 0.68, -0.34 + Math.floor(i / 2) * 0.33, { seg: 6, rings: 4 });
  } },
};

/** What each business keeps upstairs, in the order it is set out. */
export const LOFTS: Record<string, { name: string; sets: SetKind[] }> = {
  burger: { name: 'THE DINER', sets: ['booth', 'table', 'booth', 'booth', 'piano', 'table'] },
  coffee: { name: 'ROASTING ROOM', sets: ['sofa', 'table', 'stack', 'desk', 'table', 'sofa'] },
  pizza: { name: 'SLICE CLUB', sets: ['table', 'booth', 'plants', 'table', 'table', 'booth'] },
  bakery: { name: 'PASTRY PARLOUR', sets: ['table', 'island', 'table', 'sofa', 'table', 'plants'] },
  noodles: { name: 'LANTERN ROOM', sets: ['booth', 'booth', 'table', 'plants', 'booth', 'table'] },
  arcade: { name: 'RETRO GAMES', sets: ['cabinets', 'model', 'cabinets', 'sofa', 'cabinets', 'cabinets'] },
  boba: { name: 'PEARL TEA ROOM', sets: ['sofa', 'table', 'plants', 'table'] },
  supermarket: { name: 'MARKET HALL', sets: ['island', 'stack', 'plants', 'stack', 'island', 'freight'] },
  icecream: { name: 'SUNDAE BAR', sets: ['table', 'booth', 'table', 'plants', 'booth'] },
  carwash: { name: 'DETAIL STUDIO', sets: ['engine', 'stack', 'sofa', 'works'] },
  petrol: { name: 'MOTOR CLUB', sets: ['engine', 'booth', 'works', 'stack', 'sofa'] },
  fashion: { name: 'RUNWAY SUITE', sets: ['dresses', 'sofa', 'island', 'dresses', 'stack', 'dresses'] },
  electronics: { name: 'DEMO LAB', sets: ['works', 'model', 'cabinets', 'island', 'works', 'desk'] },
  cinema: { name: 'PRIVATE SCREENING', sets: ['rows'] },
  gym: { name: 'TRAINING FLOOR', sets: ['bench', 'bikes', 'bikes', 'bench', 'bikes'] },
  furniture: { name: 'DESIGN STUDIO', sets: ['sofa', 'desk', 'table', 'works', 'stack', 'sofa'] },
  hotel: { name: 'SKY LOUNGE', sets: ['sofa', 'desk', 'piano', 'sofa', 'table', 'plants'] },
  factory: { name: 'PROTOTYPE LAB', sets: ['works', 'engine', 'model', 'works', 'freight', 'desk'] },
  warehouse: { name: 'DISPATCH FLOOR', sets: ['freight', 'stack', 'freight', 'desk', 'freight', 'stack'] },
  mall: { name: 'STYLE GALLERY', sets: ['island', 'dresses', 'sofa', 'stack', 'plants', 'model', 'table'] },
  airport: { name: 'DEPARTURE LOUNGE', sets: ['gate', 'table', 'gate', 'plants', 'sofa', 'gate', 'desk'] },
};

/** What stands in the open middle of a shop floor where the plan leaves room, in order of choice. */
export const CENTRES: Record<string, SetKind[]> = {
  burger: ['plants'], coffee: ['stack', 'sofa'], pizza: ['stack', 'plants'], bakery: ['island', 'stack'], noodles: ['plants'], arcade: ['model', 'sofa'], boba: ['plants'], supermarket: ['island', 'plants', 'stack', 'freight'], icecream: ['plants'],
  carwash: ['stack'], petrol: ['stack'], fashion: ['dresses', 'sofa', 'plants'], electronics: ['model', 'works', 'sofa', 'island'], cinema: ['sofa', 'plants'], gym: ['bikes', 'bench', 'sofa'], furniture: ['sofa', 'desk', 'works'], hotel: ['sofa', 'piano', 'plants'],
  factory: ['engine', 'works', 'freight', 'model'], warehouse: ['freight', 'stack', 'works'], mall: ['plants', 'sofa', 'model', 'dresses'], airport: ['plants', 'sofa', 'stack', 'model'],
};
