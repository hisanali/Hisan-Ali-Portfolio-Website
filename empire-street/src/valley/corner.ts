// Round buildings for street corners: a shopfront that wraps the pavement and a roof seen from far away.

import { Builder, shade } from '../gfx/builder';
import { Lean } from './lean';
import { GROUND, STOREY, houseGeometry, windowPane, type House } from './buildings';
import { BEAM, IRON, festoon, hangingSign, wallLantern, type Trade } from './details';

export interface Corner { floors: number; crown: 'dome' | 'cone' | 'terrace'; wall: number; trim: number; accent: number; roofColor: number; trade: Trade; brick?: boolean; seed: number }
export const CORNER_R = 4.6;
export const CORNERS: Corner[] = [
  { floors: 4, crown: 'dome', wall: 0xe8d2a8, trim: 0xf4ecd9, accent: 0x2f5560, roofColor: 0x6f9a8b, trade: 'clock', seed: 3 },
  { floors: 3, crown: 'cone', wall: 0xa85f48, trim: 0xf0e3c8, accent: 0x3f6b62, roofColor: 0x5a6468, trade: 'book', brick: true, seed: 8 },
  { floors: 3, crown: 'terrace', wall: 0xd99b74, trim: 0xf4ecd9, accent: 0x7c4a5e, roofColor: 0xa0523d, trade: 'flower', seed: 12 },
  { floors: 2, crown: 'cone', wall: 0xeddcb8, trim: 0x5c4a3e, accent: 0xb24d3e, roofColor: 0x8a4a3c, trade: 'bread', seed: 21 },
];
const SIDES = 12, STEP = Math.PI * 2 / SIDES;
const asHouse = (c: Corner): House => ({ w: 8, d: 8, floors: c.floors, roof: 'flat', ground: 'shop', wall: c.wall, trim: c.trim, roofColor: c.roofColor, accent: c.accent, brick: c.brick, seed: c.seed, footing: 3.6 });

export function cornerNear(c: Corner) {
  const b = new Lean(), lit = new Builder(), h = asHouse(c), R = CORNER_R, flat = R * Math.cos(STEP / 2), top = GROUND + (c.floors - 1) * STOREY, turn = { seg: SIDES, ry: STEP / 2 };
  const facet = (i: number, f: () => void) => { b.push(0, 0, 0, i * STEP); lit.push(0, 0, 0, i * STEP); f(); b.pop(); lit.pop(); };
  b.cyl(R, R, top - 0.42, c.wall, 0, 0.42, 0, turn);
  b.cyl(R + 0.1, R + 0.14, 4.04, c.brick ? 0x9c8f80 : shade(c.wall, -0.28), 0, -3.6, 0, turn);
  for (let f = 1; f < c.floors; f++) b.cyl(R + 0.14, R + 0.1, 0.18, c.trim, 0, GROUND - 0.14 + (f - 1) * STOREY, 0, turn);
  b.cyl(R + 0.1, R + 0.1, 0.48, c.accent, 0, 2.6, 0, turn);
  for (let i = 0; i < SIDES; i++) facet(i, () => {
    const back = i > 3 && i < 9, r = Math.abs(Math.sin(i * 12.9 + c.seed)) % 1;
    if (!back) {
      if (i === 0) {
        b.box(1.7, 2.42, 0.16, c.trim, 0, 0.02, flat + 0.02, { r: 0.04 });
        for (const s of [-1, 1]) { b.box(0.68, 2.2, 0.08, c.accent, s * 0.36, 0.06, flat + 0.09, { r: 0.02 }); b.box(0.46, 1.1, 0.04, 0x5e7f86, s * 0.36, 0.96, flat + 0.13); lit.box(0.42, 1.04, 0.02, 0xffcf86, s * 0.36, 0.99, flat + 0.16); b.sphere(0.045, 0xd9ad58, s * 0.1, 1, flat + 0.17, { seg: 6, rings: 4 }); }
        b.box(2.2, 0.14, 0.6, 0xb9ab93, 0, -0.02, flat + 0.34, { r: 0.04 });
      } else {
        b.box(2.12, 2.1, 0.1, c.trim, 0, 0.44, flat + 0.03, { r: 0.03 }); b.box(1.9, 1.9, 0.05, 0x587985, 0, 0.54, flat + 0.08); lit.box(1.86, 1.86, 0.02, i % 2 ? 0xffbf6c : 0xffcc85, 0, 0.56, flat + 0.115);
        b.box(0.05, 1.9, 0.04, c.trim, 0, 0.54, flat + 0.12); b.box(2.16, 0.3, 0.14, shade(c.accent, -0.12), 0, 0.14, flat + 0.02, { r: 0.02 });
      }
      for (const [k, s] of [-0.79, -0.26, 0.26, 0.79].entries()) {
        const white = (k + i * 4) % 2 === 0;
        b.box(0.6, 0.05, 1.2, white ? 0xf3e4c4 : c.accent, s * 1.12, 2.2, flat + 0.72, { rx: 0.36, r: 0.015 }); b.box(0.6, 0.2, 0.04, white ? 0xe9d8b5 : shade(c.accent, -0.1), s * 1.12, 1.86, flat + 1.28, { r: 0.015 });
      }
    } else if (i % 2) windowPane(b, lit, 0, 1.05, flat + 0.04, 0.8, 1, h, r);
    for (let f = 1; f < c.floors; f++) if (!back || (i + f) % 2) {
      const y = GROUND + (f - 1) * STOREY + 0.72;
      windowPane(b, lit, 0, y, flat + 0.05, 1.02, 1.42, h, (r * 7.3 + f * 0.31) % 1, { arch: f === c.floors - 1 && c.crown === 'dome', box: !back && f === 1 && i % 2 === 0 });
    }
    if (i % 2 && c.crown !== 'cone') b.box(0.24, 0.3, 0.34, c.trim, 0, top - 0.32, flat + 0.12, { r: 0.04 });
  });
  for (const s of [-1, 1]) { b.push(0, 0, 0, s * STEP / 2); lit.push(0, 0, 0, s * STEP / 2); wallLantern(b, lit, 0, 2.0, R + 0.02); b.pop(); lit.pop(); }
  b.push(0, 0, 0, STEP * 2.5); hangingSign(b, c.trade, 0, 3.5, R - 0.04, shade(c.accent, -0.1)); b.pop();
  b.cyl(R + 0.42, R + 0.16, 0.3, c.trim, 0, top - 0.02, 0, turn);
  if (c.crown === 'dome') {
    b.cyl(R - 0.3, R - 0.2, 0.7, c.wall, 0, top + 0.28, 0, turn);
    b.dome(R - 0.34, c.roofColor, 0, top + 0.96, 0, Math.PI / 2, { sy: 0.72, seg: 24 });
    for (let i = 0; i < SIDES; i++) facet(i, () => { if (i % 3 === 0) { b.box(0.94, 1.3, 1.2, c.trim, 0, top + 0.98, R - 1.2, { r: 0.06 }); b.cyl(0.32, 0.32, 0.06, 0x5e7f86, 0, top + 1.6, R - 0.6, { rx: Math.PI / 2, seg: 12 }); lit.cyl(0.28, 0.28, 0.04, 0xffcc85, 0, top + 1.62, R - 0.54, { rx: Math.PI / 2, seg: 12 }); } });
    const y = top + 0.9 + (R - 0.34) * 0.72;
    b.cyl(0.92, 1.05, 0.26, c.trim, 0, y - 0.1, 0, { seg: 10 }); for (let i = 0; i < 6; i++) b.cyl(0.07, 0.07, 1.1, c.trim, Math.sin(i * 1.047) * 0.72, y + 0.14, Math.cos(i * 1.047) * 0.72, { seg: 6 });
    b.cyl(0.4, 0.4, 0.95, 0xf6dfa8, 0, y + 0.16, 0, { seg: 8 }); lit.cyl(0.44, 0.44, 0.95, 0xffd48c, 0, y + 0.17, 0, { seg: 8 });
    b.cyl(0.98, 0.9, 0.14, c.trim, 0, y + 1.22, 0, { seg: 10 }); b.dome(0.86, c.roofColor, 0, y + 1.34, 0, Math.PI / 2, { seg: 12 }); b.cone(0.07, 0.9, 0xd9ad58, 0, y + 2.1, 0, { seg: 6 });
  } else if (c.crown === 'cone') {
    b.cone(R + 0.5, 4.7, c.roofColor, 0, top + 0.24, 0, turn);
    b.cyl(0.12, 0.16, 0.4, c.trim, 0, top + 4.7, 0, { seg: 8 }); b.sphere(0.17, 0xd9ad58, 0, top + 5.2, 0, { seg: 8, rings: 6 }); b.cone(0.05, 0.7, 0xd9ad58, 0, top + 5.3, 0, { seg: 5 });
    for (const i of [0, 3, 9]) facet(i, () => { b.box(1.2, 1.35, 1.6, c.wall, 0, top + 0.7, R - 1.6); b.fin([[-0.84, 0], [0.84, 0], [0, 0.72]], 1.9, c.roofColor, 0, top + 2.02, R - 1.65); windowPane(b, lit, 0, top + 1.05, R - 0.77, 0.66, 0.78, h, 0.1 + i * 0.03); });
  } else {
    for (let i = 0; i < SIDES; i++) facet(i, () => { b.box(R * 2 * Math.sin(STEP / 2) - 0.02, 0.5, 0.18, c.wall, 0, top + 0.26, flat - 0.06); b.box(R * 2 * Math.sin(STEP / 2) + 0.08, 0.09, 0.3, c.trim, 0, top + 0.76, flat - 0.06, { r: 0.02 });
      if (i % 2) { b.box(0.13, 2.1, 0.13, BEAM, 0, top + 0.28, flat - 0.7); b.box(0.1, 0.1, flat - 0.7, BEAM, 0, top + 2.4, (flat - 0.7) / 2); } else { b.box(0.8, 0.28, 0.32, 0x9a5f42, 0, top + 0.86, flat - 0.08, { r: 0.04 }); b.sphere(0.32, [0x5c8a4b, 0xe08a66, 0x7ba65c][i / 2 % 3], 0, top + 1.24, flat - 0.08, { seg: 7, rings: 5, sy: 0.75 }); } });
    b.cyl(0.12, 0.12, 2.3, BEAM, 0, top + 0.28, 0, { seg: 8 });
    for (let i = 0; i < 6; i++) { const a = (i * 2 + 1) * STEP, q = a + STEP * 2, r = flat - 0.7; festoon(b, lit, Math.sin(a) * r, top + 2.3, Math.cos(a) * r, Math.sin(q) * r, top + 2.3, Math.cos(q) * r, 0.2, 0.7); b.sphere(0.5, [0x5c8a4b, 0xc889a8, 0x7ba65c][i % 3], Math.sin(a) * 2, top + 2.56, Math.cos(a) * 2, { seg: 7, rings: 4, sy: 0.4 }); }
    for (const s of [-1, 1]) { b.cyl(0.46, 0.46, 0.06, 0xe9d8b5, s * 1.7, top + 1, 1.2, { seg: 10 }); b.cyl(0.05, 0.05, 0.72, IRON, s * 1.7, top + 0.28, 1.2, { seg: 6 }); }
  }
  return { near: houseGeometry(b, h), lit: lit.geometry(), far: cornerFar(c).geometry() };
}

function cornerFar(c: Corner) {
  const b = new Lean(), R = CORNER_R, top = GROUND + (c.floors - 1) * STOREY, turn = { seg: SIDES, ry: STEP / 2 }, flat = R * Math.cos(STEP / 2);
  b.cyl(R, R, top + 3.6, c.wall, 0, -3.6, 0, turn); b.cyl(R + 0.9, R + 1.2, 0.36, c.accent, 0, 2.1, 0, turn); b.cyl(R + 0.42, R + 0.16, 0.3, c.trim, 0, top - 0.02, 0, turn);
  for (let i = 0; i < SIDES; i++) { b.push(0, 0, 0, i * STEP); for (let f = 0; f < c.floors; f++) b.box(f ? 1 : 1.8, f ? 1.4 : 1.4, 0.06, 0x5c7378, 0, f ? GROUND + (f - 1) * STOREY + 0.72 : 0.55, flat + 0.03); b.pop(); }
  if (c.crown === 'dome') { b.dome(R - 0.3, c.roofColor, 0, top + 0.6, 0, Math.PI / 2, { sy: 0.8, seg: 14 }); b.cyl(0.8, 0.9, 1.4, c.trim, 0, top + 3.9, 0, { seg: 7 }); b.dome(0.86, c.roofColor, 0, top + 5.3, 0, Math.PI / 2, { seg: 8 }); }
  else if (c.crown === 'cone') b.cone(R + 0.5, 4.7, c.roofColor, 0, top + 0.24, 0, turn);
  else b.cyl(R - 0.6, R - 0.6, 0.3, 0x5c8a4b, 0, top + 2.4, 0, { seg: 10 });
  return b;
}
