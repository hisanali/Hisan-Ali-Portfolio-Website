// Handmade houses and town buildings. Every one is drawn from its own proportions: walls lean a
// little, roofs differ, windows are set by hand. The front faces local +z and the base sits at 0.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import type { NightBuilder } from '../gfx/night';

export type Roof = 'gable' | 'cross' | 'hip' | 'mansard' | 'flat' | 'saw';
export interface House {
  w: number; d: number; floors: number; roof: Roof; wall: number; trim: number; roofColor: number; accent: number;
  /** What the street sees on the ground floor. */
  ground: 'home' | 'shop' | 'arcade' | 'plain';
  timber?: boolean; brick?: boolean; seed: number;
  /** How far the foundations reach below the front step. */
  footing: number;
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
function gable(b: Builder, w: number, d: number, y: number, rise: number, eave: number, color: number, wall: number, along: boolean, x = 0, z = 0) {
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

function windowPane(b: Builder, night: Builder, x: number, y: number, z: number, w: number, h: number, h0: House, r: number, o: { shutters?: boolean; box?: boolean; arch?: boolean; ry?: number } = {}) {
  b.push(x, y, z, o.ry ?? 0); night.push(x, y, z, o.ry ?? 0);
  b.box(w + 0.22, h + 0.2, 0.1, h0.trim, 0, -0.1, 0.02, { r: 0.03 });
  b.box(w, h, 0.05, r < 0.3 ? 0x4e6d78 : 0x5e7f86, 0, 0, 0.065);
  if (r < 0.62) night.box(w - 0.04, h - 0.04, 0.02, r < 0.2 ? 0xffc878 : r < 0.45 ? 0xffb765 : 0xf5d79a, 0, 0.02, 0.095);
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

function door(b: Builder, night: Builder, lamps: NightBuilder | undefined, x: number, z: number, h: House, w = 1) {
  b.push(x, 0, z);
  b.box(w + 0.34, 2.42, 0.14, h.trim, 0, 0, 0.02, { r: 0.05 });
  b.box(w, 2.18, 0.08, h.accent, 0, 0.04, 0.08, { r: 0.03 });
  for (const s of [-1, 1]) b.box(w * 0.34, 0.72, 0.03, shade(h.accent, -0.2), s * w * 0.22, 0.24, 0.125, { r: 0.01 });
  b.box(w * 0.7, 0.66, 0.03, 0x5e7f86, 0, 1.28, 0.125);
  b.sphere(0.05, 0xd9ad58, w * 0.36, 1.05, 0.16, { seg: 6, rings: 4 });
  b.box(w + 0.7, 0.14, 0.62, 0xb9ab93, 0, -0.02, 0.36, { r: 0.04 });
  b.pop();
  night.box(w * 0.62, 0.58, 0.02, 0xffcf86, x, 1.32, z + 0.15);
}

export function house(b: Builder, night: Builder, h: House) {
  let n = h.seed * 9301 + 49297;
  const rand = () => (n = (n * 9301 + 49297) % 233280) / 233280;
  const top = wallHeight(h), g = h.ground === 'home' ? 2.8 : GROUND, lean = () => (rand() - 0.5) * 0.12;
  const foot = corners(h.w, h.d), head = corners(h.w, h.d).map(([x, z]) => [x + lean(), z + lean()] as [number, number]);
  block(b, foot, head, 0.42, top, h.wall, h.roof === 'flat');
  block(b, corners(h.w + 0.16, h.d + 0.16), corners(h.w + 0.12, h.d + 0.12), -h.footing, 0.44, h.brick ? 0x9c8f80 : shade(h.wall, -0.28));
  const face = h.d / 2 + 0.05, bays = Math.max(2, Math.round((h.w - 0.6) / 2.05));
  const at = (i: number, count = bays) => -h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / count;
  const doorAt = Math.floor(rand() * bays), shutters = !h.brick && rand() < 0.55, boxes = rand() < 0.5, arched = rand() < 0.3;

  // Between the storeys: a ledge, a jettied beam or nothing at all.
  if (h.floors > 1 && h.ground !== 'plain') b.box(h.w + 0.24, h.timber ? 0.24 : 0.16, 0.2, h.timber ? 0x6e4a33 : h.trim, 0, g - 0.12, face, { r: 0.03 });
  if (h.brick) for (const s of [-1, 1]) for (let y = 0.5; y < top - 0.3; y += 0.86) b.box(0.42, 0.4, 0.2, shade(h.wall, 0.2), s * (h.w / 2 - 0.16), y, h.d / 2 - 0.02, { r: 0.03 });
  if (h.timber) for (let f = 1; f < h.floors; f++) {
    const y = g + (f - 1) * STOREY;
    for (let i = 0; i <= bays; i++) b.box(0.15, STOREY, 0.08, 0x6e4a33, -h.w / 2 + 0.3 + i * (h.w - 0.6) / bays, y, face - 0.01);
    b.box(h.w, 0.15, 0.09, 0x6e4a33, 0, y + STOREY - 0.16, face);
  }

  if (h.ground === 'home' || h.ground === 'plain') {
    for (let i = 0; i < bays; i++) {
      if (i === doorAt) door(b, night, undefined, at(i), face, h, h.ground === 'plain' ? 1.3 : 1);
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
    door(b, night, undefined, dx, face + 0.05, h, 1.02);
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
    b.box(h.w * 0.46, 0.24, 0.05, h.trim, 0, 2.73, face + 0.12, { r: 0.02 });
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
  for (let f = 1; f < h.floors; f++) {
    const y = g + (f - 1) * STOREY + 0.72, tall = f === 1 && h.ground !== 'home' ? 1.5 : 1.28;
    for (let i = 0; i < bays; i++) windowPane(b, night, at(i), y, face, 0.94, tall, h, rand(), { shutters: shutters && h.w / bays > 1.95, box: boxes && f === 1 && rand() < 0.6, arch: arched && f === h.floors - 1 && !h.timber });
    if (f === 1 && !h.timber && rand() < 0.3 && h.ground === 'shop' && h.w > 5) {
      // A little balcony with uprights.
      const x = at(Math.floor(bays / 2));
      b.box(2.2, 0.14, 0.9, h.trim, x, y - 0.42, face + 0.45, { r: 0.03 });
      for (let i = 0; i <= 8; i++) b.box(0.05, 0.76, 0.05, 0x46504d, x - 1.05 + i * 0.262, y - 0.28, face + 0.84);
      b.box(2.2, 0.07, 0.09, 0x46504d, x, y + 0.48, face + 0.84);
    }
  }
  for (const s of [-1, 1]) for (let f = 0; f < h.floors; f++) {
    const count = Math.max(1, Math.floor(h.d / 3.6));
    for (let i = 0; i < count; i++) if (rand() < 0.62) {
      const z = -h.d / 2 + (i + 0.5) * h.d / count;
      windowPane(b, night, s * (h.w / 2 + 0.05), (f ? g + (f - 1) * STOREY : 0.25) + 0.78, z, 0.86, 1.15, h, rand(), { ry: s * Math.PI / 2 });
    }
  }
  for (let f = 0; f < h.floors; f++) for (let i = 0; i < bays; i++) {
    if (f === 0 && i === doorAt) { b.box(1, 2.1, 0.12, shade(h.wall, -0.4), at(i), 0.1, -face, { r: 0.03 }); continue; }
    if (rand() < 0.6) windowPane(b, night, at(i), (f ? g + (f - 1) * STOREY : 0.25) + 0.78, -face, 0.84, 1.1, h, rand(), { ry: Math.PI });
  }

  // Rooflines
  const eave = 0.38;
  if (h.roof === 'gable') gable(b, h.w, h.d, top - 0.02, h.d * 0.36, eave, h.roofColor, h.wall, true);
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
  if (h.roof !== 'flat' && h.roof !== 'saw' && rand() < 0.8) {
    const x = (rand() < 0.5 ? -1 : 1) * h.w * 0.27, y = top + 0.2, tall = (h.roof === 'gable' ? h.d * 0.36 : h.roof === 'cross' ? h.w * 0.44 : 2) + 0.7;
    b.box(0.66, tall, 0.66, 0x9d6a53, x, y, -h.d * 0.16, { r: 0.04 });
    b.box(0.82, 0.14, 0.82, 0xc7ad8b, x, y + tall, -h.d * 0.16, { r: 0.03 });
    for (const s of [-1, 1]) b.cyl(0.11, 0.13, 0.36, 0xb4623f, x + s * 0.17, y + tall + 0.13, -h.d * 0.16, { seg: 7 });
  }
}
