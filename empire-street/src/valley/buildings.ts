// Handmade houses and town buildings. Every one is drawn from its own proportions: walls lean a
// little, roofs differ, windows are set by hand. The front faces local +z and the base sits at 0.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { BEAM, IRON, OAK, Skin, backyard, endWall, terrace, terracesOf, dormer, downpipe, festoon, hangingSign, ivy, mural, oriel, parapet, texture, wallLantern, type Trade } from './details';
import { boards, chalet } from './chalet';

export type Roof = 'gable' | 'cross' | 'hip' | 'mansard' | 'flat' | 'saw' | 'step' | 'dutch' | 'terrace';
export interface House {
  w: number; d: number; floors: number; roof: Roof; wall: number; trim: number; roofColor: number; accent: number;
  /** What the street sees on the ground floor. */
  ground: 'home' | 'shop' | 'arcade' | 'plain';
  timber?: boolean; brick?: boolean; seed: number; style?: 'town' | 'old' | 'home' | 'works' | 'flat' | 'alp';
  /** How far the foundations reach below the front step. */
  footing: number;
  trade?: Trade;
  /** Glass over the pavement on the first floor. */
  bay?: boolean;
  /** Apartments with somewhere to sit outside: which bays have a balcony, counted from the left. */
  balconies?: number[];
}
export const GROUND = 3.2, STOREY = 2.75;
export const wallHeight = (h: House) => (h.ground === 'home' ? 2.8 : GROUND) + (h.floors - 1) * STOREY;

/** A four-sided block whose corners may be nudged, so no two walls are quite parallel. */
export function block(b: Builder, bottom: [number, number][], top: [number, number][], y0: number, y1: number, color: number, cap = true) {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  const quad = (p: number[][]) => {
    const [a, q, c] = p.map(v => new THREE.Vector3(v[0], v[1], v[2]));
    const n = q.clone().sub(a).cross(c.clone().sub(a)).normalize(), base = pos.length / 3;
    for (const v of p) { pos.push(v[0], v[1], v[2]); nor.push(n.x, n.y, n.z); }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad([[bottom[i][0], y0, bottom[i][1]], [bottom[j][0], y0, bottom[j][1]], [top[j][0], y1, top[j][1]], [top[i][0], y1, top[i][1]]]);
  }
  if (cap) quad([0, 1, 2, 3].map(i => [top[i][0], y1, top[i][1]]));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  b.custom(g, color, 0, 0, 0);
}
/** Corners in the order that faces outwards: front-left, front-right, back-right, back-left. */
export const corners = (w: number, d: number, x = 0, z = 0): [number, number][] => [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z - d / 2], [x - w / 2, z - d / 2]];

/** A ridged roof along x (`along`) or z, with thickness, eaves and a filled gable. */
export function gable(b: Builder, w: number, d: number, y: number, rise: number, eave: number, color: number, wall: number, along: boolean, x = 0, z = 0) {
  const run = (along ? d : w) / 2, len = (along ? w : d), a = Math.atan2(rise, run), slope = Math.hypot(run + eave, (run + eave) * rise / run);
  b.push(x, y, z, along ? 0 : Math.PI / 2);
  for (const s of [-1, 1]) {
    const off = (run + eave) / 2, cy = rise - (off * rise) / run;
    b.box(len + eave * 1.5, 0.2, slope + 0.06, s > 0 ? color : shade(color, -0.08), 0, cy - 0.02, s * off, { rx: s * a, r: 0.04 });
  }
  b.box(len + eave * 1.5 + 0.08, 0.2, 0.3, shade(color, 0.12), 0, rise + 0.09, 0, { r: 0.06 });
  for (const s of [-1, 1]) b.fin([[-run, 0], [run, 0], [0, rise]], 0.18, wall, s * (len / 2 - 0.09), 0, 0, { ry: Math.PI / 2 });
  b.pop();
}

export function windowPane(b: Builder, night: Builder, x: number, y: number, z: number, w: number, h: number, h0: House, r: number, o: { shutters?: boolean; box?: boolean; arch?: boolean; ry?: number } = {}) {
  b.push(x, y, z, o.ry ?? 0); night.push(x, y, z, o.ry ?? 0);
  b.box(w + 0.22, h + 0.2, 0.1, h0.trim, 0, -0.1, 0.02, { r: 0.03 });
  b.box(w, h, 0.05, r < 0.3 ? 0x4e6d78 : 0x5e7f86, 0, 0, 0.065);
  if (r < 0.62) {
    const lamp = r < 0.2 ? 0xffc878 : r < 0.45 ? 0xffb765 : 0xf5d79a;
    // Half of them have their curtains drawn a little way.
    if (Math.floor(r * 50) % 2) night.box(w - 0.04, h - 0.04, 0.02, lamp, 0, 0.02, 0.095);
    else { const c = w * (0.18 + 0.1 * r); for (const s of [-1, 1]) night.box(c, h - 0.04, 0.02, shade(lamp, -0.42), s * (w - 0.04 - c) / 2, 0.02, 0.095); night.box(w - 0.04 - 2 * c, h - 0.04, 0.02, lamp, 0, 0.02, 0.095); }
  }
  b.box(0.05, h, 0.03, h0.trim, 0, 0, 0.115);
  if (h > 1) b.box(w, 0.05, 0.03, h0.trim, 0, h * 0.6, 0.117);
  if (o.arch) b.cyl(w / 2 + 0.11, w / 2 + 0.11, 0.1, h0.trim, 0, h - 0.05, 0.02, { rx: Math.PI / 2, seg: 14, sz: 0.6 });
  b.box(w + 0.34, 0.09, 0.24, shade(h0.trim, -0.12), 0, -0.17, 0.1, { r: 0.03 });
  if (o.shutters) for (const s of [-1, 1]) b.box(w * 0.42, h + 0.06, 0.06, h0.accent, s * (w * 0.71 + 0.14), -0.03, 0.05, { r: 0.02 });
  if (o.box) {
    b.box(w + 0.1, 0.2, 0.22, 0x7f5338, 0, -0.32, 0.2, { r: 0.03 });
    for (let i = 0; i < 4; i++) b.sphere(0.12, [0x5f8d4c, 0xe2694f, 0x6d9a52, 0xf2c25e][(i + Math.floor(r * 40)) % 4], (i - 1.5) * w * 0.26, -0.09, 0.22, { seg: 6, rings: 4 });
  }
  b.pop(); night.pop();
}

export function door(b: Builder, night: Builder, x: number, z: number, h: House, w = 1) {
  b.push(x, 0, z);
  b.box(w + 0.34, 2.42, 0.14, h.trim, 0, 0, 0.02, { r: 0.05 });
  b.box(w, 2.18, 0.08, h.accent, 0, 0.04, 0.08, { r: 0.03 });
  for (const s of [-1, 1]) b.box(w * 0.34, 0.72, 0.03, shade(h.accent, -0.2), s * w * 0.22, 0.24, 0.125, { r: 0.01 });
  b.box(w * 0.7, 0.66, 0.03, 0x5e7f86, 0, 1.28, 0.125);
  b.sphere(0.05, 0xd9ad58, w * 0.36, 1.05, 0.16, { seg: 6, rings: 4 });
  b.box(w + 0.7, 0.14, 0.62, 0xb9ab93, 0, -0.02, 0.36, { r: 0.04 });
  b.pop();
  night.box(w * 0.62, 0.58, 0.02, 0xffcf86, x, 1.32, z + 0.15);
  wallLantern(b, night, x + (w / 2 + 0.36) * (x > 0 ? -1 : 1), 1.92, z);
}

/** The door to the yard or garden: half glazed, with a frame, a handle and a step. */
function backDoor(b: Builder, night: Builder, x: number, z: number, h: House, lit: boolean) {
  b.push(x, 0, z, Math.PI); night.push(x, 0, z, Math.PI);
  const leaf = h.style === 'home' ? h.accent : shade(h.wall, -0.42);
  b.box(1.2, 2.3, 0.12, h.trim, 0, 0.06, 0.02, { r: 0.03 });
  b.box(0.98, 2.12, 0.08, leaf, 0, 0.12, 0.07, { r: 0.02 });
  b.box(0.68, 0.94, 0.03, 0x587985, 0, 1.12, 0.115); b.box(0.68, 0.045, 0.03, leaf, 0, 1.57, 0.135); b.box(0.045, 0.94, 0.03, leaf, 0, 1.12, 0.14);
  b.box(0.68, 0.6, 0.03, shade(leaf, -0.16), 0, 0.3, 0.115, { r: 0.01 });
  b.sphere(0.045, 0xd9ad58, 0.4, 1.04, 0.15, { seg: 6, rings: 4 });
  if (lit) for (const s of [-1, 1]) for (const t of [0, 1]) night.box(0.28, 0.4, 0.02, 0xffcf86, s * 0.18, 1.14 + t * 0.47, 0.138);
  b.pop(); night.pop();
}

/** Room for two chairs above the street: a French door, a slab on brackets and a rail with plants. */
function balcony(b: Builder, night: Builder, x: number, y: number, z: number, h: House, r: number, ry = 0) {
  b.push(x, y, z, ry); night.push(x, y, z, ry);
  b.box(1.5, 2.24, 0.1, h.trim, 0, 0, 0.02, { r: 0.03 });
  for (const s of [-1, 1]) { b.box(0.6, 2.04, 0.05, 0x587985, s * 0.33, 0.06, 0.065); b.box(0.6, 0.05, 0.03, h.trim, s * 0.33, 0.9, 0.105); }
  if (r < 0.7) for (const s of [-1, 1]) night.box(0.54, 1.96, 0.02, r < 0.3 ? 0xffc878 : 0xffb765, s * 0.33, 0.1, 0.098);
  b.box(1.86, 0.16, 1.06, h.trim, 0, -0.17, 0.52, { r: 0.03 });
  for (const s of [-1, 1]) b.fin([[0, 0], [0.7, 0], [0, -0.5]], 0.1, shade(h.trim, -0.14), s * 0.66, -0.17, 0.02, { ry: -Math.PI / 2 });
  for (let i = 0; i <= 8; i++) b.box(0.035, 0.84, 0.035, IRON, -0.88 + i * 0.22, 0, 1);
  for (const s of [-1, 1]) { for (let i = 1; i < 4; i++) b.box(0.035, 0.84, 0.035, IRON, s * 0.88, 0, i * 0.25); b.box(0.06, 0.06, 1, IRON, s * 0.88, 0.84, 0.5); }
  b.box(1.84, 0.06, 0.07, IRON, 0, 0.84, 1);
  const kind = Math.floor(r * 50) % 3;
  if (kind === 0) for (let i = 0; i < 6; i++) b.sphere(0.13 + 0.03 * (i % 2), [0x5f8d4c, 0xe2694f, 0x6d9a52, 0xf2c25e, 0x76a058, 0xd9798a][i], -0.7 + i * 0.28, 0.72, 1.07, { seg: 6, rings: 4 });
  else if (kind === 1) { b.cyl(0.17, 0.12, 0.32, 0xb4623f, 0.58, 0, 0.62, { seg: 8 }); b.sphere(0.27, 0x6d9a52, 0.58, 0.55, 0.62, { seg: 7, rings: 5 }); b.box(0.42, 0.06, 0.42, OAK, -0.45, 0.42, 0.52, { r: 0.02 }); b.box(0.06, 0.5, 0.4, OAK, -0.66, 0.44, 0.52); b.box(0.34, 0.42, 0.34, shade(OAK, -0.2), -0.45, 0, 0.52); }
  else { b.box(0.7, 0.62, 0.03, h.accent, -0.38, 0.26, 1.045); b.box(0.5, 0.5, 0.03, 0xf0e3c8, 0.42, 0.38, 1.045); }
  b.pop(); night.pop();
}

const bayCount = (h: House) => Math.max(2, Math.round((h.w - 0.6) / 2.05));
/** Where the front door is: which bay, and how far along the front in metres. */
export function doorway(h: House) {
  const bays = bayCount(h), bay = (h.seed * 7 + 3) % bays;
  return { bay, x: h.ground === 'home' || h.ground === 'plain' ? -h.w / 2 + 0.3 + (bay + 0.5) * (h.w - 0.6) / bays : -h.w / 2 + 1.15 + (bay % 2 ? h.w - 2.3 : 0) };
}

/** Where the smoke leaves each house that has a chimney. */
export const flues = new Map<House, THREE.Vector3>();
/** Where along the back wall the door is. */
export const backDoorX = (h: House) => { const bays = bayCount(h); return -h.w / 2 + 0.3 + ((h.style === 'home' ? Math.floor(bays / 2) : doorway(h).bay) + 0.5) * (h.w - 0.6) / bays; };
export function house(b: Builder, night: Builder, h: House) {
  if (h.style === 'alp') return chalet(b, night, h);
  let n = h.seed * 9301 + 49297;
  const rand = () => (n = (n * 9301 + 49297) % 233280) / 233280;
  const top = wallHeight(h), g = h.ground === 'home' ? 2.8 : GROUND, lean = () => (rand() - 0.5) * 0.12;
  const foot = corners(h.w, h.d), head = corners(h.w, h.d).map(([x, z]) => [x + lean(), z + lean()] as [number, number]);
  block(b, foot, head, 0.42, top, h.wall, h.roof === 'flat' || h.roof === 'terrace');
  block(b, corners(h.w + 0.16, h.d + 0.16), corners(h.w + 0.12, h.d + 0.12), -h.footing, 0.44, h.brick ? 0x9c8f80 : shade(h.wall, -0.28));
  const face = h.d / 2 + 0.05, bays = bayCount(h);
  const at = (i: number, count = bays) => -h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / count;
  const doorAt = (rand(), doorway(h).bay), shutters = !h.brick && rand() < 0.55, boxes = rand() < 0.5, arched = rand() < 0.3;

  // Between the storeys: a ledge, a jettied beam or nothing at all.
  if (h.floors > 1 && h.ground !== 'plain') {
    const tone = h.timber ? BEAM : h.trim, tall = h.timber ? 0.24 : 0.16;
    b.box(h.w + 0.24, tall, 0.2, tone, 0, g - 0.12, face, { r: 0.03 });
    for (const s of [-1, 1]) b.box(0.14, tall, h.d - 0.1, tone, s * (h.w / 2 + 0.05), g - 0.12, 0);
    b.box(h.w + 0.1, tall, 0.14, tone, 0, g - 0.12, -face);
  }
  if (h.brick) for (const s of [-1, 1]) for (let y = 0.5, i = 0; y < top - 0.3; y += 0.43, i++) {
    b.box(i % 2 ? 0.3 : 0.46, 0.36, 0.2, shade(h.wall, 0.2), s * (h.w / 2 - (i % 2 ? 0.1 : 0.18)), y, h.d / 2 - 0.02, { r: 0.03 });
    b.box(0.2, 0.36, i % 2 ? 0.42 : 0.26, shade(h.wall, 0.2), s * (h.w / 2 - 0.02), y, h.d / 2 - (i % 2 ? 0.2 : 0.12), { r: 0.03 });
  }
  if (h.timber) for (let f = 1; f < h.floors; f++) {
    const y = g + (f - 1) * STOREY;
    for (let i = 0; i <= bays; i++) b.box(0.15, STOREY, 0.08, BEAM, -h.w / 2 + 0.3 + i * (h.w - 0.6) / bays, y, face - 0.01);
    b.box(h.w, 0.15, 0.09, BEAM, 0, y + STOREY - 0.16, face);
  }

  if (h.ground === 'home' || h.ground === 'plain') {
    for (let i = 0; i < bays; i++) {
      if (i === doorAt) {
        door(b, night, at(i), face, h, h.ground === 'plain' ? 1.3 : 1);
        if (h.style === 'flat') { b.box(2.4, 0.16, 1.3, h.accent, at(i), 2.62, face + 0.6, { r: 0.04 }); for (const s of [-1, 1]) b.box(0.07, 0.07, 1.36, IRON, at(i) + s * 1.05, 2.9, face + 0.56, { rx: 0.42 }); }
      }
      else windowPane(b, night, at(i), 1.0, face, 1.02, 1.25, h, rand(), { shutters, box: boxes && rand() < 0.7 });
    }
    if (h.ground === 'home' && rand() < 0.55) {
      // A small porch over the step.
      const x = at(doorAt);
      for (const s of [-1, 1]) b.box(0.13, 2.4, 0.13, h.trim, x + s * 0.86, 0, face + 1.05, { r: 0.02 });
      gable(b, 2.1, 1.35, 2.42, 0.55, 0.12, h.roofColor, h.trim, false, x, face + 0.52);
    }
  } else {
    const wide = h.w - 0.9;
    b.box(h.w - 0.3, g - 0.36, 0.16, shade(h.accent, -0.12), 0, 0.02, face - 0.02, { r: 0.04 });
    const dx = -h.w / 2 + 1.15 + (doorAt % 2 ? wide - 1.4 : 0), flip = doorAt % 2 ? -1 : 1;
    door(b, night, dx, face + 0.05, h, 1.02);
    const glassW = wide - 1.6, panes = Math.max(1, Math.round(glassW / 1.9)), gx = dx + flip * (0.78 + glassW / 2);
    b.box(glassW + 0.12, 2.0, 0.1, h.trim, gx, 0.5, face + 0.05, { r: 0.03 });
    for (let i = 0; i < panes; i++) {
      const w = glassW / panes - 0.12, x = gx - glassW / 2 + (i + 0.5) * glassW / panes;
      b.box(w, 1.82, 0.05, 0x587985, x, 0.59, face + 0.09);
      night.box(w - 0.05, 1.76, 0.02, i % 2 ? 0xffbf6c : 0xffcc85, x, 0.62, face + 0.125);
      // Something in the window, as a silhouette.
      const kind = Math.floor(rand() * 3);
      if (kind === 0) for (let k = 0; k < 3; k++) b.sphere(0.13 + rand() * 0.06, [0xd98f4f, 0xc0604a, 0xe5bd6c][k], x - w * 0.28 + k * w * 0.28, 0.78, face + 0.15, { seg: 7, rings: 5, sz: 0.5 });
      else if (kind === 1) b.box(w * 0.6, 0.34, 0.06, h.accent, x, 0.66, face + 0.13, { r: 0.02 });
      else b.cyl(0.1, 0.16, 0.5, 0x7a9a6a, x, 0.62, face + 0.15, { seg: 7, sz: 0.5 });
    }
    b.box(h.w - 0.2, 0.46, 0.18, h.accent, 0, 2.62, face + 0.03, { r: 0.05 });
    // The name goes on this board (see signs.ts); a moulding frames it.
    b.box(h.w - 0.1, 0.07, 0.3, h.trim, 0, 3.07, face + 0.06, { r: 0.02 });
    if (h.trade) hangingSign(b, h.trade, -flip * (h.w / 2 - 0.5), 3.42, face, shade(h.accent, -0.12));
    if (h.style === 'old') for (const s of [0, 1]) { const px = dx + flip * (0.98 + s * 0.42); b.cyl(0.17, 0.13, 0.28 + s * 0.08, 0xb4623f, px, 0, face + 0.3, { seg: 9 }); b.sphere(0.2, [0x6d9a52, 0xdc8069][s], px, 0.46 + s * 0.08, face + 0.3, { seg: 7, rings: 5 }); }
    if (h.ground === 'arcade') {
      const posts = Math.max(3, Math.round(h.w / 2.6));
      for (let i = 0; i < posts; i++) {
        const x = -h.w / 2 + 0.35 + i * (h.w - 0.7) / (posts - 1);
        b.box(0.34, 2.9, 0.34, h.trim, x, 0, face + 1.5, { r: 0.05 });
      }
      b.box(h.w, 0.34, 1.8, shade(h.trim, -0.06), 0, 2.9, face + 0.86, { r: 0.05 });
      for (let i = 0; i < 5; i++) b.sphere(0.2, [0x5d8c4c, 0x76a058][i % 2], -h.w / 2 + 0.8 + i * (h.w - 1.6) / 4, 3.32, face + 1.5, { seg: 6, rings: 4 });
    } else {
      // A sagging canvas awning made of slats, never the same stripe twice in a row.
      const slats = Math.max(5, Math.round(h.w / 0.62)), w = (h.w - 0.5) / slats;
      for (let i = 0; i < slats; i++) {
        const x = -h.w / 2 + 0.25 + (i + 0.5) * w, sag = 0.05 * Math.sin(i * 1.7 + h.seed);
        b.box(w - 0.01, 0.05, 1.28, i % 2 ? 0xf3e4c4 : h.accent, x, 2.2 + sag, face + 0.72, { rx: 0.36, r: 0.015 });
        b.box(w - 0.01, 0.22, 0.04, i % 2 ? 0xe9d8b5 : shade(h.accent, -0.1), x, 1.83 + sag, face + 1.32, { r: 0.015 });
      }
    }
  }

  // Upper windows on the front, a few on each side and the back.
  const bayX = at(Math.floor(bays / 2) === doorAt ? 0 : Math.floor(bays / 2)) * (h.w > 6.4 ? 1 : 0);
  for (let f = 1; f < h.floors; f++) {
    const y = g + (f - 1) * STOREY + 0.72, tall = f === 1 && h.ground !== 'home' ? 1.5 : 1.28;
    for (let i = 0; i < bays; i++) if (h.balconies?.includes(i)) balcony(b, night, at(i), y - 0.7, face, h, rand());
    else if (!(f === 1 && h.bay && Math.abs(at(i) - bayX) < 1.5)) windowPane(b, night, at(i), y, face, 0.94, tall, h, rand(), { shutters: shutters && h.w / bays > 1.95, box: boxes && f === 1 && rand() < 0.6, arch: arched && f === h.floors - 1 && !h.timber });
    if (f === 1 && h.bay) oriel(b, night, bayX, y - 0.36, face - 0.06, h);
    else if (f === 1 && !h.timber && rand() < 0.3 && h.ground === 'shop' && h.w > 5) {
      // A little balcony with uprights.
      const x = at(Math.floor(bays / 2));
      b.box(2.2, 0.14, 0.9, h.trim, x, y - 0.42, face + 0.45, { r: 0.03 });
      for (let i = 0; i <= 8; i++) b.box(0.05, 0.76, 0.05, 0x46504d, x - 1.05 + i * 0.262, y - 0.28, face + 0.84);
      b.box(2.2, 0.07, 0.09, 0x46504d, x, y + 0.48, face + 0.84);
    }
  }
  for (const s of [-1, 1]) {
    // Each end wall has a history of its own: a painted sign, a climber, a side door or just windows.
    const tale = (rand(), endWall(h, s)), painted = tale === 0 && h.floors > 1 && h.ground !== 'home', side = s * (h.w / 2 + 0.05), turn = s * Math.PI / 2;
    downpipe(b, s * (h.w / 2 + 0.1), h.d / 2 - 0.55, top);
    if (painted) mural(b, side - s * 0.02, g + 0.25, -h.d * 0.05, turn, h.d * 0.62, Math.min(3.4, (h.floors - 1) * STOREY - 0.7), h.seed + (s > 0 ? 1 : 0), h);
    if (tale === 1) ivy(b, s * h.w / 2, -h.d * 0.2, turn, h.d * 0.55, top * 0.82, rand);
    if (tale === 2) { b.push(side, 0, h.d * 0.12, turn); b.box(1.16, 2.24, 0.1, h.trim, 0, 0.2, 0, { r: 0.03 }); b.box(0.92, 2.04, 0.08, h.accent, 0, 0.24, 0.04, { r: 0.02 }); b.box(1.2, 0.2, 0.34, 0xb9ab93, 0, 0.02, 0.14, { r: 0.03 }); b.pop(); wallLantern(b, night, side, 2.05, h.d * 0.12 - s * 0.86, turn); }
    for (let f = 0; f < h.floors; f++) {
    const count = Math.max(1, Math.floor(h.d / 3.6));
    for (let i = 0; i < count; i++) if (rand() < 0.78) {
      if (painted && f > 0 || tale === 1 && i < count / 2 && f < 2 || tale === 2 && f === 0) continue;
      const z = -h.d / 2 + (i + 0.5) * h.d / count;
      windowPane(b, night, s * (h.w / 2 + 0.05), (f ? g + (f - 1) * STOREY : 0.25) + 0.78, z, 0.86, 1.15, h, rand(), { ry: s * Math.PI / 2, shutters: shutters && f > 0 });
    }
    }
  }
  backyard(b, night, h, g); for (const t of terracesOf(h, backDoorX(h))) terrace(b, h, t);
  for (let f = 0; f < h.floors; f++) for (let i = 0; i < bays; i++) {
    if (f === 0 && i === (h.style === 'home' ? Math.floor(bays / 2) : doorAt)) { backDoor(b, night, at(i), -face, h, rand() < 0.6); continue; }
    if (f && h.balconies && i % 2 === 0) { balcony(b, night, at(i), g + (f - 1) * STOREY + 0.02, -face, h, rand(), Math.PI); continue; }
    if (rand() < 0.6) windowPane(b, night, at(i), (f ? g + (f - 1) * STOREY : 0.25) + 0.78, -face, 0.84, 1.1, h, rand(), { ry: Math.PI });
  }

  // Rooflines
  const eave = 0.38;
  if (h.roof === 'gable') {
    gable(b, h.w, h.d, top - 0.02, h.d * 0.36, eave, h.roofColor, h.wall, true);
    if (h.w > 5 && h.seed % 2) for (const s of h.w > 7.5 ? [-1, 1] : [0]) dormer(b, night, s * h.w * 0.24, top + h.d * 0.36 * 0.3, h.d * 0.36, h, rand());
  } else if (h.roof === 'step' || h.roof === 'dutch') {
    const rise = h.w * 0.44;
    gable(b, h.w - 0.1, h.d - 0.2, top - 0.02, rise, 0.1, h.roofColor, h.wall, false, 0, -0.16);
    parapet(b, h.w + 0.06, rise, top - 0.04, h.d / 2 - 0.12, h.wall, h.trim, h.roof === 'dutch');
    windowPane(b, night, 0, top + rise * 0.22, face, 0.84, 1, h, rand(), { arch: h.roof === 'dutch' });
    if (h.w > 7) for (const s of [-1, 1]) windowPane(b, night, s * h.w * 0.23, top + 0.1, face, 0.6, 0.72, h, rand());
  } else if (h.roof === 'terrace') {
    // Somewhere to sit above the street, under vines and small lights.
    b.box(h.w + 0.36, 0.26, 0.36, h.trim, 0, top - 0.04, h.d / 2 + 0.02, { r: 0.05 });
    const u = h.w / 2 - 0.12, v = h.d / 2 - 0.12;
    for (const s of [-1, 1]) { b.box(0.24, 0.5, h.d, h.wall, s * u, top, 0); b.box(0.3, 0.08, h.d + 0.06, h.trim, s * u, top + 0.5, 0); b.box(h.w - 0.5, 0.5, 0.24, h.wall, 0, top, s * v); b.box(h.w - 0.44, 0.08, 0.3, h.trim, 0, top + 0.5, s * v); }
    for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.14, 2.35, 0.14, BEAM, s * (u - 0.6), top, q * (v - 0.8));
    for (const q of [-1, 1]) b.box(h.w - 0.7, 0.16, 0.12, BEAM, 0, top + 2.35, q * (v - 0.8));
    const slats = Math.round(h.w / 0.7);
    for (let i = 0; i < slats; i++) b.box(0.08, 0.1, h.d - 1, shade(BEAM, 0.14), -h.w / 2 + 0.6 + i * (h.w - 1.2) / (slats - 1), top + 2.5, 0);
    for (let i = 0; i < 9; i++) b.sphere(0.28 + rand() * 0.2, [0x5c8a4b, 0x7ba65c, 0xc889a8][i % 3], (rand() - 0.5) * (h.w - 1.4), top + 2.62, (rand() - 0.5) * (h.d - 1.6), { seg: 6, rings: 4, sy: 0.55 });
    for (const s of [-1, 1]) festoon(b, night, -u + 0.48, top + 2.49, s * v * 0.45, u - 0.48, top + 2.49, s * v * 0.45, 0.3, 0.8);
    for (let i = 0; i < 5; i++) { const x = -h.w * 0.36 + i * h.w * 0.18; b.box(0.7, 0.3, 0.34, 0x9a5f42, x, top + 0.58, v - 0.02, { r: 0.04 }); b.sphere(0.3, [0x5c8a4b, 0xe08a66, 0x7ba65c, 0xf0c264, 0x6d9a52][i], x, top + 1, v - 0.02, { seg: 7, rings: 5, sy: 0.8 }); }
    b.cyl(0.42, 0.42, 0.06, 0xe9d8b5, h.w * 0.12, top + 0.72, 0.4, { seg: 10 }); b.cyl(0.05, 0.05, 0.72, IRON, h.w * 0.12, top, 0.4, { seg: 6 });
    for (const s of [-1, 1]) { b.box(0.42, 0.07, 0.42, OAK, h.w * 0.12 + s * 0.72, top + 0.44, 0.4, { r: 0.02 }); b.box(0.06, 0.5, 0.4, OAK, h.w * 0.12 + s * 0.92, top + 0.46, 0.4); b.box(0.34, 0.44, 0.34, shade(OAK, -0.2), h.w * 0.12 + s * 0.72, top, 0.4); }
  }
  else if (h.roof === 'cross') {
    gable(b, h.w, h.d, top - 0.02, h.w * 0.44, eave, h.roofColor, h.wall, false);
    windowPane(b, night, 0, top + h.w * 0.1, face, 0.8, 0.9, h, rand(), {});
  } else if (h.roof === 'hip' || h.roof === 'mansard') {
    const steep = h.roof === 'mansard', rise = steep ? 2 : Math.min(h.w, h.d) * 0.36, inset = steep ? 0.75 : Math.min(h.w, h.d) / 2 - 0.3;
    b.box(h.w + eave * 2, 0.2, h.d + eave * 2, h.trim, 0, top - 0.04, 0, { r: 0.05 });
    block(b, corners(h.w + eave * 1.6, h.d + eave * 1.6), corners(Math.max(0.3, h.w - inset * 2), Math.max(0.3, h.d - inset * 2)), top + 0.14, top + rise, h.roofColor);
    if (steep) {
      b.box(h.w - 1.1, 0.16, h.d - 1.1, shade(h.roofColor, 0.14), 0, top + rise - 0.02, 0, { r: 0.04 });
      for (let i = 0; i < bays; i += 2) {
        const x = at(i);
        b.box(1.12, 1.35, 0.9, h.wall, x, top + 0.3, h.d / 2 - 0.42, { r: 0.03 });
        b.box(1.4, 0.14, 1.1, h.roofColor, x, top + 1.62, h.d / 2 - 0.38, { r: 0.04 });
        windowPane(b, night, x, top + 0.52, h.d / 2 + 0.05, 0.68, 0.86, h, rand(), {});
      }
    }
  } else if (h.roof === 'saw') {
    const teeth = Math.max(2, Math.round(h.w / 4.2)), w = h.w / teeth;
    for (let i = 0; i < teeth; i++) {
      const x0 = -h.w / 2 + i * w;
      b.fin([[0, 0], [w, 0], [0, 1.7]], h.d + 0.3, h.roofColor, x0, top - 0.02, 0);
      b.box(0.06, 1.1, h.d - 1, 0x7fa1a6, x0 - 0.02, top + 0.32, 0);
    }
  } else {
    b.box(h.w + 0.44, 0.32, 0.4, h.trim, 0, top - 0.06, h.d / 2 + 0.02, { r: 0.06 });
    b.box(h.w + 0.1, 0.55, 0.24, h.wall, 0, top + 0.22, h.d / 2 - 0.1);
    b.box(h.w + 0.22, 0.1, 0.36, h.trim, 0, top + 0.76, h.d / 2 - 0.1, { r: 0.03 });
    for (const s of [-1, 1]) b.box(0.22, 0.5, h.d - 0.24, h.wall, s * (h.w / 2 - 0.09), top, -0.12);
    b.box(h.w - 0.4, 0.5, 0.2, h.wall, 0, top, -h.d / 2 + 0.11);
    // Life on the roof: a planter, a water butt or a line of washing.
    const pick = Math.floor(rand() * 3);
    if (pick === 0) for (let i = 0; i < 5; i++) b.sphere(0.34 + rand() * 0.16, [0x5c8a4b, 0x7ba65c, 0xcf8a54][i % 3], -h.w * 0.3 + i * h.w * 0.15, top + 0.4, -h.d * 0.12, { seg: 7, rings: 5 });
    else if (pick === 1) { b.cyl(0.72, 0.76, 1.3, 0x94694a, h.w * 0.2, top + 0.5, -h.d * 0.2, { seg: 10 }); b.cone(0.86, 0.5, 0x5c5750, h.w * 0.2, top + 1.8, -h.d * 0.2, { seg: 10 }); for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.1, 0.6, 0.1, 0x6b4c38, h.w * 0.2 + s * 0.5, top, -h.d * 0.2 + q * 0.5); }
    else { for (const s of [-1, 1]) b.box(0.08, 1.7, 0.08, 0x7c5b43, s * h.w * 0.3, top, -h.d * 0.1); for (let i = 0; i < 4; i++) b.box(0.62, 0.72, 0.03, [0xf4ead6, 0xd97a5e, 0x86a7b5, 0xf0cf7d][i], -h.w * 0.22 + i * h.w * 0.15, top + 0.86, -h.d * 0.1); }
  }
  if (h.roof !== 'flat' && h.roof !== 'saw' && h.roof !== 'terrace' && rand() < 0.8) {
    const x = (rand() < 0.5 ? -1 : 1) * h.w * 0.27, y = top + 0.2, tall = (h.roof === 'gable' ? h.d * 0.36 : h.roof === 'hip' || h.roof === 'mansard' ? 2 : h.w * 0.44) + 0.7;
    flues.set(h, new THREE.Vector3(x, y + tall + 0.5, -h.d * 0.16));
    b.box(0.66, tall, 0.66, 0x9d6a53, x, y, -h.d * 0.16, { r: 0.04 });
    b.box(0.82, 0.14, 0.82, 0xc7ad8b, x, y + tall, -h.d * 0.16, { r: 0.03 });
    for (const s of [-1, 1]) b.cyl(0.11, 0.13, 0.36, 0xb4623f, x + s * 0.17, y + tall + 0.13, -h.d * 0.16, { seg: 7 });
  }
}

/** The finished shape, with bricks, limewash, boards and tiles laid on the right parts. */
export function houseGeometry(b: Builder, h: House) {
  const wall = h.brick ? Skin.Brick : Skin.Lime;
  if (h.style === 'alp') return texture(b.geometry(), [[h.wall, Skin.Lime], [boards(h), Skin.Boards], [shade(boards(h), -0.2), Skin.Boards], [h.roofColor, Skin.Tiles], [shade(h.roofColor, -0.08), Skin.Tiles]]);
  return texture(b.geometry(), [[h.wall, wall], [shade(h.wall, -0.14), wall], [shade(h.wall, -0.28), Skin.Lime], [h.roofColor, Skin.Tiles], [shade(h.roofColor, -0.08), Skin.Tiles], [BEAM, Skin.Boards], [0x7a5139, Skin.Boards], [h.accent, Skin.Boards]]);
}
