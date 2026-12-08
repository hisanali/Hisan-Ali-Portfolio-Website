import { Builder, shade } from './builder';

// Street furniture and building dressing shared by the shops and the street: the upper floors
// above each shop, flower boxes, planters, pavement signs, bike racks, bus shelters and wall
// decorations. Everything is drawn into a Builder at its current transform, with y = 0 the ground.

const DARK = 0x39404d;
const WHITE = 0xfbf8f2;
const GLASS = 0x9fc7e6;
const GLASS_LIT = 0xffe2a0;
const LEAF = [0x4aa35c, 0x58b368, 0x3f8f52, 0x6cc47a];
const BLOOM = [0xe8503a, 0xf2a65a, 0xffc23d, 0xe85d9a, 0xffffff, 0xa97bf0];

/** A small seeded random number generator so the dressing looks the same every time it is built. */
export function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/** Facade styles for the floors above the shops. */
export type FacadeStyle = 'stucco' | 'brick' | 'modern' | 'industrial' | 'classic';

/**
 * The upper floors of a shop's building, standing on top of its back wall: a front with rows of
 * windows facing the street, a cornice, and a roof with a few things on it. `w` is the width,
 * `h` the height above the wall, `d` how deep the roof runs back. The front face is at z = 0.
 */
export function facade(b: Builder, w: number, h: number, d: number, color: number, trim: number, seed: number, style: FacadeStyle) {
  const r = rng(seed);
  const body = style === 'brick' ? 0xb8614a : color;
  // the walls, set back a touch from the cornice line
  b.box(w, h, d, shade(body, -0.04), 0, 0, -d / 2);
  b.box(w + 0.16, 0.26, 0.3, trim, 0, 0, 0.05);
  // brick coursing or panel lines on the front
  if (style === 'brick') {
    for (let y = 0.45; y < h - 0.4; y += 0.32) b.box(w - 0.02, 0.025, 0.02, shade(body, -0.16), 0, y, 0.005);
  } else if (style === 'modern' || style === 'industrial') {
    const step = style === 'industrial' ? 0.5 : 1.6;
    for (let x = -w / 2 + step; x < w / 2 - 0.05; x += step) b.box(0.03, h - 0.3, 0.02, shade(body, -0.1), x, 0.22, 0.005);
  } else {
    b.box(w - 0.02, 0.08, 0.04, shade(body, -0.1), 0, h * 0.42, 0.02);
  }
  // windows, one row per floor
  const floors = Math.max(1, Math.round((h - 0.6) / 2.1));
  const fh = (h - 0.5) / floors;
  const bay = style === 'modern' ? 1.6 : style === 'industrial' ? 2.4 : 1.9;
  const cols = Math.max(2, Math.floor((w - 0.6) / bay));
  const step = (w - 0.6) / cols;
  for (let f = 0; f < floors; f++) {
    const y = 0.5 + f * fh + fh * 0.22;
    const wh = Math.min(1.35, fh * 0.58);
    for (let c = 0; c < cols; c++) {
      const x = -w / 2 + 0.3 + step * (c + 0.5);
      const lit = r() < 0.22;
      const ww = style === 'modern' ? step - 0.18 : style === 'industrial' ? step * 0.7 : Math.min(1.0, step * 0.55);
      if (style === 'modern') {
        b.box(ww, wh + 0.2, 0.05, lit ? GLASS_LIT : 0x8db8d8, x, y - 0.1, 0.02);
        b.box(0.04, wh + 0.22, 0.07, DARK, x - ww / 2, y - 0.11, 0.03);
        continue;
      }
      b.box(ww + 0.16, wh + 0.16, 0.06, trim, x, y - 0.08, 0.02);
      b.box(ww, wh, 0.05, lit ? GLASS_LIT : GLASS, x, y, 0.05);
      b.box(0.04, wh - 0.02, 0.07, trim, x, y + 0.01, 0.06);
      if (style !== 'industrial') b.box(ww - 0.02, 0.04, 0.07, trim, x, y + wh * 0.62, 0.06);
      // sill, and now and then a box of flowers or a pair of shutters
      b.box(ww + 0.24, 0.06, 0.16, shade(trim, -0.08), x, y - 0.1, 0.1);
      const k = r();
      if (style === 'classic' || (style === 'stucco' && k < 0.45)) {
        flowerBox(b.push(x, y - 0.04, 0.16), ww + 0.1, Math.floor(k * 1000)); b.pop();
      } else if (style === 'stucco' || style === 'brick') {
        for (const s of [-1, 1]) b.box(0.22, wh, 0.04, k < 0.7 ? shade(trim, -0.3) : 0x4f8f6a, x + s * (ww / 2 + 0.14), y, 0.04);
      }
    }
  }
  // cornice and parapet
  b.box(w + 0.3, 0.16, 0.42, trim, 0, h, 0.1);
  b.box(w + 0.2, 0.26, 0.2, shade(trim, -0.06), 0, h + 0.16, 0.0);
  b.box(w - 0.04, 0.04, d - 0.04, 0x8b919c, 0, h - 0.02, -d / 2 - 0.02);
  // rooftop: a water tank, air-conditioning units or a chimney
  const roof = r();
  if (roof < 0.35) {
    const x = (r() - 0.5) * (w - 2);
    for (const sx of [-0.4, 0.4]) for (const sz of [-0.4, 0.4]) b.box(0.08, 0.9, 0.08, 0x6b4a33, x + sx, h, -d * 0.55 + sz);
    b.cyl(0.62, 0.62, 1.0, 0x8a5c36, x, h + 0.9, -d * 0.55, { seg: 12 });
    b.cone(0.68, 0.4, 0x5a3e2a, x, h + 1.9, -d * 0.55, { seg: 12 });
  } else if (roof < 0.75) {
    for (let i = 0; i < 2; i++) {
      const x = -w / 2 + 1 + r() * (w - 2);
      b.box(0.9, 0.55, 0.7, 0xd6dbe1, x, h, -d * 0.6, { r: 0.04 });
      b.cyl(0.24, 0.24, 0.04, 0x6b7280, x, h + 0.55, -d * 0.6, { seg: 10 });
    }
  } else {
    const x = -w / 2 + 0.8 + r() * (w - 1.6);
    b.box(0.6, 1.1, 0.6, style === 'brick' ? 0x9a4e3a : shade(body, -0.2), x, h, -d * 0.5);
    b.box(0.7, 0.12, 0.7, DARK, x, h + 1.1, -d * 0.5);
  }
}

/** A window box of flowers, `len` long, centred on the origin with its base at y = 0. */
export function flowerBox(b: Builder, len: number, seed: number, trough = 0x8a5c36) {
  const r = rng(seed + 7);
  b.box(len, 0.16, 0.2, trough, 0, 0, 0);
  b.box(len - 0.06, 0.08, 0.16, LEAF[seed % LEAF.length], 0, 0.14, 0);
  const n = Math.max(2, Math.round(len / 0.16));
  for (let i = 0; i < n; i++) {
    const x = -len / 2 + 0.06 + (len - 0.12) * (i / (n - 1));
    const sz = 0.08 + r() * 0.04;
    if (r() < 0.6) b.box(sz, sz, sz, BLOOM[Math.floor(r() * BLOOM.length)], x, 0.2 + r() * 0.05, (r() - 0.5) * 0.1, { ry: r() });
    else b.box(0.1, 0.1, 0.1, LEAF[(i + seed) % LEAF.length], x, 0.18, (r() - 0.5) * 0.1, { ry: r() });
  }
}

/** A square planter on the pavement with a clipped shrub or flowers in it. */
export function planter(b: Builder, color: number, seed: number) {
  const r = rng(seed);
  b.box(0.62, 0.48, 0.62, color, 0, 0, 0, { r: 0.04 });
  b.box(0.68, 0.06, 0.68, shade(color, -0.15), 0, 0.46, 0);
  b.box(0.54, 0.04, 0.54, 0x5a3e2a, 0, 0.47, 0);
  if (r() < 0.5) {
    b.sphere(0.34, LEAF[seed % 4], 0, 0.86, 0, { seg: 9 });
    b.sphere(0.2, shade(LEAF[seed % 4], 0.1), 0.1, 1.12, 0.05, { seg: 7 });
  } else {
    b.sphere(0.3, LEAF[(seed + 1) % 4], 0, 0.7, 0, { seg: 8 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      b.box(0.11, 0.11, 0.11, BLOOM[(seed + i) % BLOOM.length], Math.cos(a) * 0.22, 0.78 + (i % 2) * 0.1, Math.sin(a) * 0.22, { ry: a });
    }
  }
}

/** A chalkboard A-board standing on the pavement, its face to +z. */
export function aBoard(b: Builder, frame: number, accent: number) {
  for (const s of [-1, 1]) {
    b.box(0.6, 0.86, 0.04, frame, 0, 0, s * 0.14, { rx: s * 0.2 });
  }
  b.box(0.48, 0.66, 0.02, 0x2b2e38, 0, 0.1, 0.17, { rx: 0.2 });
  b.box(0.34, 0.08, 0.02, accent, 0, 0.58, 0.23, { rx: 0.2 });
  for (let i = 0; i < 3; i++) b.box(0.3 - i * 0.05, 0.03, 0.02, WHITE, 0, 0.42 - i * 0.12, 0.22 - i * 0.02, { rx: 0.2 });
}

/** A short bollard. */
export function bollard(b: Builder, color = DARK) {
  b.cyl(0.09, 0.1, 0.62, color, 0, 0, 0, { seg: 8 });
  b.sphere(0.09, color, 0, 0.62, 0, { seg: 8 });
  b.cyl(0.1, 0.1, 0.05, 0xf2c230, 0, 0.46, 0, { seg: 8 });
}

/** Three hoop bike stands along x, with a bicycle in one of them. */
export function bikeRack(b: Builder, seed: number) {
  for (let i = 0; i < 3; i++) {
    const x = -0.6 + i * 0.6;
    b.box(0.05, 0.7, 0.05, 0x8b919c, x, 0, -0.25);
    b.box(0.05, 0.7, 0.05, 0x8b919c, x, 0, 0.25);
    b.box(0.05, 0.05, 0.55, 0x8b919c, x, 0.68, 0);
  }
  const c = BLOOM[seed % BLOOM.length];
  const x = -0.6 + (seed % 3) * 0.6 + 0.12;
  for (const z of [-0.45, 0.45]) b.cyl(0.3, 0.3, 0.04, DARK, x, 0.3, z, { rz: Math.PI / 2, seg: 14 });
  b.box(0.04, 0.05, 0.92, c, x, 0.52, 0);
  b.box(0.04, 0.4, 0.05, c, x, 0.3, -0.2, { rx: 0.4 });
  b.box(0.04, 0.05, 0.2, DARK, x, 0.74, -0.18);
  b.box(0.3, 0.04, 0.05, DARK, x, 0.84, 0.4);
}

/** A newspaper box. */
export function newsBox(b: Builder, color: number) {
  b.box(0.46, 0.08, 0.4, DARK, 0, 0, 0);
  b.box(0.42, 0.82, 0.38, color, 0, 0.08, 0, { r: 0.03 });
  b.box(0.3, 0.26, 0.02, 0xdfe8ef, 0, 0.5, 0.2);
  b.box(0.36, 0.06, 0.03, WHITE, 0, 0.32, 0.2);
}

/** A bus shelter facing +z: a glass back, a roof, a bench and a timetable. */
export function busShelter(b: Builder, accent: number) {
  b.box(3.2, 0.08, 1.3, 0x5d6b79, 0, 2.3, 0, { r: 0.03 });
  b.box(3.0, 0.05, 1.1, accent, 0, 2.38, 0);
  for (const x of [-1.5, 1.5]) for (const z of [-0.5, 0.5]) b.box(0.08, 2.3, 0.08, 0x8b919c, x, 0, z);
  b.box(3.0, 1.7, 0.04, 0xbfdbee, 0, 0.45, -0.5);
  b.box(0.04, 1.7, 0.9, 0xbfdbee, 1.5, 0.45, 0);
  b.box(0.9, 1.3, 0.06, 0xfbf8f2, -1.0, 0.7, -0.46);
  b.box(0.8, 1.2, 0.02, accent, -1.0, 0.75, -0.42);
  b.box(2.0, 0.08, 0.4, 0x8a5c36, 0.4, 0.46, -0.24, { r: 0.02 });
  for (const x of [-0.4, 1.2]) b.box(0.06, 0.46, 0.3, DARK, x, 0, -0.24);
  // the stop sign on its pole
  b.cyl(0.04, 0.04, 2.6, 0x8b919c, -1.9, 0, 0.4, { seg: 6 });
  b.cyl(0.28, 0.28, 0.05, accent, -1.9, 2.5, 0.4, { rx: Math.PI / 2, seg: 14 });
  b.box(0.3, 0.12, 0.02, WHITE, -1.9, 2.44, 0.44);
}

/** A round wall clock facing +z, its centre at the origin. */
export function wallClock(b: Builder, rim: number) {
  b.cyl(0.34, 0.34, 0.06, rim, 0, 0, 0, { rx: Math.PI / 2, seg: 18 });
  b.cyl(0.29, 0.29, 0.03, WHITE, 0, 0, 0.035, { rx: Math.PI / 2, seg: 18 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    b.box(0.03, 0.03, 0.02, DARK, Math.sin(a) * 0.24, Math.cos(a) * 0.24 - 0.015, 0.05);
  }
  b.box(0.03, 0.18, 0.02, DARK, 0.04, -0.02, 0.06, { rz: -0.6 });
  b.box(0.025, 0.13, 0.02, DARK, -0.04, -0.02, 0.065, { rz: 1.1 });
}

/** A framed picture on a wall, facing +z, its base at y = 0. A few simple scenes in the frame. */
export function framedArt(b: Builder, w: number, h: number, frame: number, seed: number) {
  const r = rng(seed);
  b.box(w, h, 0.05, frame, 0, 0, 0);
  b.box(w - 0.12, h - 0.12, 0.02, 0xf4efe6, 0, 0.06, 0.03);
  const kind = seed % 3;
  if (kind === 0) {
    // a landscape: sky, hills, sun
    b.box(w - 0.2, (h - 0.2) * 0.55, 0.02, 0x9fd3ee, 0, 0.1 + (h - 0.2) * 0.45, 0.045);
    b.box(w - 0.2, (h - 0.2) * 0.45, 0.02, 0x7cc46a, 0, 0.1, 0.045);
    b.sphere(0.07, 0xffc23d, w * 0.2, h * 0.72, 0.05, { seg: 6 });
  } else if (kind === 1) {
    // blocks of colour
    for (let i = 0; i < 3; i++) b.box((w - 0.24) / 3 - 0.03, h - 0.24 - r() * 0.2, 0.02, BLOOM[(seed + i) % BLOOM.length], -w / 2 + 0.12 + ((w - 0.24) / 3) * (i + 0.5), 0.12, 0.045);
  } else {
    // a still life: a vase of flowers
    b.box(w - 0.2, h - 0.2, 0.02, 0xe9dcc6, 0, 0.1, 0.045);
    b.box(0.12, 0.2, 0.02, 0x4c8df6, 0, 0.14, 0.055);
    for (let i = 0; i < 4; i++) b.sphere(0.05, BLOOM[(seed + i) % BLOOM.length], -0.08 + i * 0.055, 0.4 + (i % 2) * 0.06, 0.06, { seg: 5 });
  }
}

/** A window set into a wall that runs along z: a frame on both faces and glass, `len` along z, `h` tall. */
export function sideWindow(b: Builder, len: number, h: number, thick: number, frame: number) {
  b.box(thick + 0.06, h + 0.14, len + 0.14, frame, 0, -0.07, 0);
  b.box(thick + 0.08, h, len, GLASS, 0, 0, 0);
  b.box(thick + 0.1, h - 0.02, 0.05, frame, 0, 0.01, 0);
  b.box(thick + 0.1, 0.05, len - 0.02, frame, 0, h * 0.55, 0);
  b.box(thick + 0.22, 0.06, len + 0.2, shade(frame, -0.1), 0, -0.1, 0);
}

/** A manhole cover set into the road. */
export function manhole(b: Builder) {
  b.cyl(0.42, 0.42, 0.012, 0x4a4f5a, 0, 0, 0, { seg: 16 });
  b.cyl(0.34, 0.34, 0.014, 0x555b67, 0, 0, 0, { seg: 16 });
  for (let i = -2; i <= 2; i++) b.box(0.5 - Math.abs(i) * 0.08, 0.016, 0.03, 0x444955, 0, 0, i * 0.1);
}

/** A drain grate at the kerb. */
export function drain(b: Builder) {
  b.box(0.8, 0.012, 0.34, 0x3d424c, 0, 0, 0);
  for (let i = 0; i < 6; i++) b.box(0.05, 0.016, 0.28, 0x22262e, -0.3 + i * 0.12, 0, 0);
}

/** A square tree pit with an iron grate and a tree in it. */
export function treePit(b: Builder, s: number, hue: number) {
  b.box(1.1, 0.02, 1.1, 0x5d6470, 0, 0, 0);
  b.box(0.9, 0.024, 0.9, 0x6b4a33, 0, 0, 0);
  for (let i = 0; i < 4; i++) b.box(0.88, 0.03, 0.04, 0x39404d, 0, 0, -0.33 + i * 0.22);
  const leaf = [0x58b368, 0x6cc47a, 0x4aa35c, 0x7fcf7a][hue % 4];
  b.push(0, 0, 0, hue, s);
  b.cyl(0.11, 0.15, 1.9, 0x7a5236, 0, 0, 0, { seg: 7 });
  b.sphere(0.85, leaf, 0, 2.55, 0, { seg: 9 });
  b.sphere(0.6, shade(leaf, 0.1), 0.45, 3.05, 0.15, { seg: 8 });
  b.sphere(0.55, shade(leaf, -0.1), -0.45, 2.85, -0.2, { seg: 8 });
  b.pop();
}

/** A café table for two on the pavement: a round table, two chairs and a little parasol. */
export function bistroSet(b: Builder, chair: number, shade_: number, seed: number) {
  b.cyl(0.05, 0.05, 0.7, DARK, 0, 0, 0, { seg: 6 });
  b.cyl(0.2, 0.22, 0.04, DARK, 0, 0, 0, { seg: 10 });
  b.cyl(0.34, 0.34, 0.04, 0xf4efe6, 0, 0.7, 0, { seg: 14 });
  b.cyl(0.05, 0.05, 0.08, 0xfbf8f2, 0.08, 0.74, 0.05, { seg: 6 });
  for (const s of [-1, 1]) {
    b.push(s * 0.55, 0, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2);
    b.box(0.38, 0.04, 0.38, chair, 0, 0.44, 0, { r: 0.02 });
    b.box(0.38, 0.38, 0.04, chair, 0, 0.48, -0.18, { r: 0.02 });
    for (const x of [-0.16, 0.16]) for (const z of [-0.16, 0.16]) b.box(0.03, 0.44, 0.03, DARK, x, 0, z);
    b.pop();
  }
  if (seed % 2 === 0) {
    b.cyl(0.025, 0.025, 1.35, 0xe9e1d3, 0, 0.72, 0, { seg: 5 });
    b.cone(0.78, 0.3, shade_, 0, 2.05, 0, { seg: 8 });
    b.cone(0.8, 0.05, 0xfbf8f2, 0, 2.03, 0, { seg: 8 });
  }
}

/** A striped canopy over a doorway, `w` wide, sticking out `d` towards +z, its top edge at y = 0. */
export function canopy(b: Builder, w: number, d: number, a: number, c2 = 0xfffaf0) {
  const n = Math.max(3, Math.round(w / 0.32));
  for (let i = 0; i < n; i++) b.box(w / n, 0.05, d, i % 2 ? c2 : a, -w / 2 + (w / n) * (i + 0.5), -0.05, d / 2, { rx: 0.3 });
  for (let i = 0; i < n; i++) b.box(w / n, 0.2, 0.03, i % 2 ? c2 : a, -w / 2 + (w / n) * (i + 0.5), -0.5, d * 0.96);
  for (const s of [-1, 1]) b.box(0.03, 0.03, d, DARK, s * (w / 2), -0.36, d / 2, { rx: 0.62 });
}

// ---- interiors ---------------------------------------------------------------------------------

export type FloorStyle = 'checker' | 'plank' | 'tile' | 'concrete' | 'terrazzo' | 'carpet';
export type WallStyle = 'plain' | 'brick' | 'tiles' | 'wood' | 'stripes';

/**
 * A shop floor over x 0..W and z 0..-D, on top of a base slab already laid at y = 0: checks, long
 * boards, square tiles with grout, poured concrete with joints, speckled terrazzo or carpet with a
 * patterned border.
 */
export function floorFinish(b: Builder, style: FloorStyle, W: number, D: number, a: number, c: number, seed: number) {
  const r = rng(seed);
  const y = 0;
  if (style === 'checker') {
    for (let x = 0; x < W; x++) for (let z = 0; z < D; z++) if ((x + z) % 2 === 0) b.box(0.96, 0.012, 0.96, c, x + 0.5, y, -z - 0.5);
  } else if (style === 'plank') {
    // boards a fifth of a metre wide, in runs of different lengths, three shades
    const shades = [a, c, shade(a, -0.05)];
    for (let z = 0; z < D - 0.01; z += 0.2) {
      let x = -r() * 1.5;
      let k = 0;
      while (x < W) {
        const len = 1.2 + r() * 1.4;
        const x0 = Math.max(0, x), x1 = Math.min(W, x + len);
        if (x1 - x0 > 0.05) b.box(x1 - x0 - 0.02, 0.012, 0.18, shades[(k + Math.floor(z * 5)) % 3], (x0 + x1) / 2, y, -z - 0.1);
        x += len;
        k++;
      }
    }
  } else if (style === 'tile') {
    for (let x = 0.5; x < W; x += 0.5) b.box(0.02, 0.012, D, c, x, y, -D / 2);
    for (let z = 0.5; z < D; z += 0.5) b.box(W, 0.012, 0.02, c, W / 2, y, -z);
  } else if (style === 'concrete') {
    for (let x = 3; x < W; x += 3) b.box(0.03, 0.012, D, shade(a, -0.12), x, y, -D / 2);
    for (let z = 3; z < D; z += 3) b.box(W, 0.012, 0.03, shade(a, -0.12), W / 2, y, -z);
    for (let i = 0; i < W * D * 0.05; i++) b.box(0.3 + r() * 0.8, 0.011, 0.2 + r() * 0.6, r() < 0.5 ? c : shade(a, 0.04), r() * W, y, -r() * D, { ry: r() * 3 });
  } else if (style === 'terrazzo') {
    // big polished slabs with fine joints and a faint fleck
    const chips = [shade(a, -0.06), shade(a, -0.1), shade(c, -0.04)];
    for (let i = 0; i < W * D * 0.3; i++) {
      const s = 0.04 + r() * 0.05;
      b.box(s, 0.012, s, chips[Math.floor(r() * chips.length)], 0.1 + r() * (W - 0.2), y, -0.1 - r() * (D - 0.2), { ry: r() * 3 });
    }
    for (let x = 1.5; x < W; x += 1.5) b.box(0.025, 0.013, D, shade(a, -0.08), x, y, -D / 2);
    for (let z = 1.5; z < D; z += 1.5) b.box(W, 0.013, 0.025, shade(a, -0.08), W / 2, y, -z);
    for (let x = 1.5; x < W; x += 3) for (let z = 1.5; z < D; z += 3) b.box(0.3, 0.014, 0.3, c, x, y, -z, { ry: Math.PI / 4 });
  } else {
    // carpet: a border of a darker band with a pale line inside it
    b.box(W - 0.9, 0.012, 0.12, shade(a, 0.25), W / 2, y, -0.75);
    b.box(W - 0.9, 0.012, 0.12, shade(a, 0.25), W / 2, y, -D + 0.75);
    b.box(0.12, 0.012, D - 1.5, shade(a, 0.25), 0.45 + 0.06, y, -D / 2);
    b.box(0.12, 0.012, D - 1.5, shade(a, 0.25), W - 0.51, y, -D / 2);
    for (let x = 1.6; x < W - 1; x += 2.4) for (let z = 1.6; z < D - 1; z += 2.4) b.box(0.24, 0.012, 0.24, c, x, y, -z, { ry: Math.PI / 4 });
  }
}

/** A wall finish on a wall that faces +z at depth `z`, over x0..x1 and heights y0..y1. */
export function wallFinish(b: Builder, style: WallStyle, x0: number, x1: number, y0: number, y1: number, z: number, wall: number, seed: number) {
  const w = x1 - x0, cx = (x0 + x1) / 2, h = y1 - y0;
  if (style === 'brick') {
    const brick = 0xc0735a;
    b.box(w, h, 0.02, brick, cx, y0, z);
    const rows = Math.floor(h / 0.17);
    for (let i = 1; i < rows; i++) b.box(w, 0.025, 0.025, 0xe9dccd, cx, y0 + i * 0.17, z + 0.005);
    for (let i = 0; i < rows; i++) {
      for (let x = x0 + (i % 2 ? 0.25 : 0.5); x < x1 - 0.05; x += 0.5) b.box(0.025, 0.17, 0.025, 0xe9dccd, x, y0 + i * 0.17, z + 0.005);
    }
    const r = rng(seed);
    for (let i = 0; i < w * 1.2; i++) b.box(0.46, 0.14, 0.022, shade(brick, (r() - 0.5) * 0.2), x0 + 0.25 + r() * (w - 0.5), y0 + 0.015 + Math.floor(r() * rows) * 0.17, z + 0.002 + (i % 3) * 0.0015);
  } else if (style === 'tiles') {
    b.box(w, h, 0.02, 0xfbfbf8, cx, y0, z);
    for (let y = y0 + 0.15; y < y1 - 0.02; y += 0.15) b.box(w, 0.015, 0.025, 0xdfe3e6, cx, y, z + 0.005);
    for (let x = x0 + 0.3; x < x1 - 0.02; x += 0.3) b.box(0.015, h, 0.025, 0xdfe3e6, x, y0, z + 0.005);
  } else if (style === 'wood') {
    const wood = 0xb98a5e;
    b.box(w, h, 0.02, wood, cx, y0, z);
    for (let x = x0 + 0.22; x < x1 - 0.02; x += 0.22) b.box(0.02, h, 0.025, shade(wood, -0.18), x, y0, z + 0.005);
  } else if (style === 'stripes') {
    for (let x = x0, i = 0; x < x1 - 0.01; x += 0.4, i++) b.box(Math.min(0.4, x1 - x), h, 0.02, i % 2 ? wall : shade(wall, -0.06), x + Math.min(0.4, x1 - x) / 2, y0, z);
  }
}

/** A wall shelf facing +z, `w` long, with jars, bottles, tins or plants on it. */
export function wallShelf(b: Builder, w: number, wood: number, seed: number, kind: 'jars' | 'bottles' | 'plants' | 'books') {
  const r = rng(seed);
  b.box(w, 0.05, 0.26, wood, 0, 0, 0.13);
  for (const x of [-w / 2 + 0.15, w / 2 - 0.15]) b.box(0.04, 0.16, 0.2, DARK, x, -0.16, 0.08);
  let x = -w / 2 + 0.12;
  while (x < w / 2 - 0.12) {
    if (kind === 'plants') {
      b.cyl(0.07, 0.06, 0.12, 0xe9e1d3, x + 0.08, 0.05, 0.13, { seg: 8 });
      b.box(0.16, 0.14, 0.12, LEAF[Math.floor(r() * 4)], x + 0.08, 0.17, 0.13, { ry: r() });
      x += 0.32;
    } else if (kind === 'books') {
      const t = 0.04 + r() * 0.04, h = 0.18 + r() * 0.1;
      b.box(t, h, 0.18, BLOOM[Math.floor(r() * BLOOM.length)], x + t / 2, 0.05, 0.13);
      x += t + 0.005;
    } else if (kind === 'bottles') {
      const h = 0.18 + r() * 0.12;
      b.cyl(0.035, 0.04, h, [0x3f8f52, 0x8a5c36, 0xd9b24a, 0xe8503a][Math.floor(r() * 4)], x + 0.04, 0.05, 0.13, { seg: 6 });
      x += 0.1;
    } else {
      const h = 0.14 + r() * 0.08;
      b.cyl(0.06, 0.06, h, 0xf4efe6, x + 0.06, 0.05, 0.13, { seg: 8 });
      b.cyl(0.066, 0.066, 0.03, [0x8a5c36, 0xe8503a, 0x3f8f52, 0xd9b24a][Math.floor(r() * 4)], x + 0.06, 0.05 + h, 0.13, { seg: 8 });
      x += 0.16;
    }
  }
}

/** A potted plant for a corner indoors: a tall pot with a leafy palm-like plant in it. */
export function cornerPlant(b: Builder, pot: number, seed: number) {
  const r = rng(seed);
  b.cyl(0.24, 0.18, 0.5, pot, 0, 0, 0, { seg: 10 });
  b.cyl(0.25, 0.25, 0.05, shade(pot, -0.15), 0, 0.48, 0, { seg: 10 });
  b.cyl(0.03, 0.04, 0.6, 0x6b4a33, 0, 0.5, 0, { seg: 5 });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + r();
    b.box(0.5, 0.03, 0.14, LEAF[i % 4], Math.cos(a) * 0.24, 1.0 + r() * 0.25, Math.sin(a) * 0.24, { ry: -a, rz: -0.5 });
  }
  b.sphere(0.16, LEAF[seed % 4], 0, 1.1, 0, { seg: 7 });
}

/**
 * A roof terrace for a beach-front building, standing on top of its back wall: decking, a white
 * rail, sun loungers under parasols, potted palms and a line of flags. `w` wide, `d` deep, the front
 * edge at z = 0.
 */
export function roofTerrace(b: Builder, w: number, d: number, accent: number, seed: number) {
  const r = rng(seed);
  b.box(w, 0.16, d, 0xd8c7a6, 0, 0, -d / 2);
  for (let x = -w / 2 + 0.25; x < w / 2; x += 0.25) b.box(0.02, 0.01, d, 0xc2ae8a, x, 0.16, -d / 2);
  // the rail: posts and two bars along the front and down the sides
  for (let x = -w / 2 + 0.1; x <= w / 2; x += 1.0) b.box(0.06, 0.8, 0.06, WHITE, x, 0.16, -0.06);
  b.box(w, 0.06, 0.08, WHITE, 0, 0.92, -0.06);
  b.box(w, 0.04, 0.05, WHITE, 0, 0.55, -0.06);
  for (const s of [-1, 1]) {
    b.box(0.08, 0.06, d, WHITE, s * (w / 2 - 0.04), 0.92, -d / 2);
    for (let z = -0.06; z > -d; z -= 1.0) b.box(0.06, 0.8, 0.06, WHITE, s * (w / 2 - 0.04), 0.16, z);
  }
  const cols = [accent, 0xffc23d, 0x29b6c9, 0xe8503a, 0xfbf8f2];
  for (let x = -w / 2 + 2; x < w / 2 - 1.5; x += 3.4) {
    const c = cols[Math.floor(r() * cols.length)];
    // two loungers under a parasol
    for (const s of [-0.45, 0.45]) {
      b.box(0.55, 0.1, 1.5, WHITE, x + s, 0.36, -d * 0.55, { r: 0.03 });
      b.box(0.55, 0.06, 1.3, c, x + s, 0.46, -d * 0.55);
      b.box(0.55, 0.45, 0.08, c, x + s, 0.46, -d * 0.55 - 0.68, { rx: -0.5 });
      for (const z of [-0.6, 0.6]) b.box(0.05, 0.22, 0.05, DARK, x + s, 0.16, -d * 0.55 + z);
    }
    b.cyl(0.03, 0.03, 1.9, 0xe9e1d3, x, 0.16, -d * 0.55, { seg: 5 });
    b.cone(1.0, 0.38, c, x, 2.0, -d * 0.55, { seg: 8 });
    b.cone(1.02, 0.06, WHITE, x, 1.98, -d * 0.55, { seg: 8 });
  }
  // potted palms at the corners
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.5);
    b.cyl(0.24, 0.2, 0.42, 0xd9b24a, x, 0.16, -d + 0.5, { seg: 8 });
    b.cyl(0.06, 0.08, 1.3, 0x8a5c36, x, 0.56, -d + 0.5, { seg: 6 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      b.box(0.8, 0.03, 0.2, LEAF[i % 4], x + Math.cos(a) * 0.36, 1.82, -d + 0.5 + Math.sin(a) * 0.36, { ry: -a, rz: -0.45 });
    }
  }
  // a line of little flags across the terrace
  const n = Math.floor(w / 0.6);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.3 + i * (w - 0.6) / (n - 1);
    const sag = Math.sin((i / (n - 1)) * Math.PI) * 0.35;
    b.cone(0.12, 0.22, cols[i % cols.length], x, 2.2 - sag - 0.22, -d + 0.3, { rx: Math.PI, seg: 3 });
  }
  b.box(w - 0.6, 0.015, 0.015, DARK, 0, 2.2 - 0.17, -d + 0.3);
}

/**
 * A string of festoon bulbs hung between two points, sagging in the middle. Bulbs go into `b`;
 * every few bulbs a glow is handed to `glow(x, y, z)` for the night.
 */
export function festoon(b: Builder, ax: number, ay: number, az: number, bx: number, by: number, bz: number, sag: number, glow: (x: number, y: number, z: number) => void) {
  const len = Math.hypot(bx - ax, bz - az);
  const n = Math.max(3, Math.round(len / 0.55));
  let px = ax, py = ay, pz = az;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    const y = ay + (by - ay) * t - Math.sin(t * Math.PI) * sag;
    // the wire from the last point to this one
    const dx = x - px, dy = y - py, dz = z - pz;
    const l = Math.hypot(dx, dy, dz);
    b.box(0.015, 0.015, l, DARK, (x + px) / 2, (y + py) / 2 - 0.0075, (z + pz) / 2, { ry: Math.atan2(dx, dz), rx: -Math.atan2(dy, Math.hypot(dx, dz)) });
    if (i < n) {
      b.box(0.02, 0.06, 0.02, DARK, x, y - 0.06, z);
      b.sphere(0.055, 0xfff0c2, x, y - 0.1, z, { seg: 5, rings: 3 });
      if (i % 3 === 1) glow(x, y - 0.1, z);
    }
    px = x; py = y; pz = z;
  }
}
