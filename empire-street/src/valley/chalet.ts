// Houses of the hillside village: a limewashed stone storey, dark boards above it, a balcony across
// the front under a wide roof, and firewood stacked for the winter. `houseFar` has their distant shape.

import { Builder, shade } from '../gfx/builder';
import { STOREY, block, corners, door, doorway, gable, wallHeight, windowPane, type House } from './buildings';

const LOGS = [0x7a5139, 0x8a5f41, 0x6b4938];
/** The colour of the boards on the upper floors. */
export const boards = (h: House) => LOGS[h.seed % LOGS.length];
/** How steeply the roof rises over its half width. */
export const PITCH = 0.62;
const GROUND = 2.8;

export function chalet(b: Builder, night: Builder, h: House) {
  let n = h.seed * 9301 + 49297;
  const rand = () => (n = (n * 9301 + 49297) % 233280) / 233280;
  const top = wallHeight(h), wood = boards(h), dark = shade(wood, -0.2), stone = 0x9b9384, wide = h.w + 0.36, deep = h.d + 0.3;
  const lean = () => (rand() - 0.5) * 0.1, face = h.d / 2, rise = wide / 2 * PITCH, bays = Math.max(2, Math.round((h.w - 0.6) / 2.05)), at = (i: number) => -h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / bays;
  block(b, corners(h.w, h.d), corners(h.w, h.d).map(([x, z]) => [x + lean(), z + lean()] as [number, number]), 0.42, GROUND + 0.02, h.wall, false);
  block(b, corners(h.w + 0.34, h.d + 0.34), corners(h.w + 0.14, h.d + 0.14), -h.footing, 0.62, stone);
  // Rough corner stones, no two the same.
  for (const s of [-1, 1]) for (const q of [-1, 1]) for (let y = 0.62, i = 0; y < GROUND - 0.3; y += 0.42, i++) b.box(0.42 + rand() * 0.22, 0.37, 0.42 + rand() * 0.2, shade(stone, (rand() - 0.5) * 0.16), s * (h.w / 2 - 0.12), y, q * (h.d / 2 - 0.12), { r: 0.05 });
  // The upper floors step out over the stone on beam ends.
  block(b, corners(wide, deep), corners(wide - 0.06, deep - 0.06), GROUND, top, wood);
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) b.box(0.17, 0.2, 0.42, dark, -wide / 2 + 0.3 + i * (wide - 0.6) / 6, GROUND - 0.14, s * (deep / 2 + 0.05), { r: 0.02 });
  for (let y = GROUND + 0.42; y < top - 0.1; y += 0.46) for (const s of [-1, 1]) b.box(0.05, 0.05, deep - 0.1, dark, s * (wide / 2 + 0.005), y, 0);
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.22, top - GROUND, 0.22, dark, s * (wide / 2 - 0.04), GROUND, q * (deep / 2 - 0.04), { r: 0.03 });

  const at0 = doorway(h).bay;
  for (let i = 0; i < bays; i++) if (i === at0) door(b, night, at(i), face + 0.05, h, 1.04); else windowPane(b, night, at(i), 1.02, face + 0.05, 0.86, 1.12, h, rand(), { shutters: true, box: rand() < 0.8 });
  for (let f = 1; f < h.floors; f++) {
    const y = GROUND + (f - 1) * STOREY, z = deep / 2, out = f === 1 ? 1.22 : 0.86;
    for (let i = 0; i < bays; i++) windowPane(b, night, at(i), y + 0.92, z, 0.88, 1.16, h, rand(), { shutters: h.w / bays > 1.9, box: false });
    // Fretted boards along the balcony, with geraniums hanging over them.
    const long = f === 1 ? wide - 0.1 : wide * 0.62;
    b.box(long, 0.14, out, dark, 0, y - 0.04, z + out / 2, { r: 0.03 });
    for (let x = -long / 2 + 0.16, i = 0; x < long / 2 - 0.05; x += 0.27, i++) { b.box(0.2, 0.66, 0.05, i % 2 ? wood : shade(wood, 0.1), x, y + 0.16, z + out - 0.05, { r: 0.02 }); }
    b.box(long + 0.06, 0.09, 0.16, dark, 0, y + 0.86, z + out - 0.05, { r: 0.03 });
    for (const s of [-1, 1]) { for (let k = 0; k < Math.floor(out / 0.27); k++) b.box(0.05, 0.66, 0.2, wood, s * (long / 2 - 0.04), y + 0.16, z + 0.16 + k * 0.27, { r: 0.02 }); b.box(0.12, 0.09, out, dark, s * (long / 2 - 0.04), y + 0.86, z + out / 2, { r: 0.02 }); }
    for (const s of [-1, 1]) b.fin([[0, 0], [out * 0.8, 0], [0, -0.62]], 0.14, dark, s * (long / 2 - 0.4), y - 0.04, z, { ry: -Math.PI / 2 });
    const blooms = [[0xc8473c, 0xe06a52], [0xd9798a, 0xf0b3a8], [0xe2a03f, 0xf2c25e]][h.seed % 3];
    for (let x = -long / 2 + 0.7; x < long / 2 - 0.5; x += 1.5) {
      b.box(1.02, 0.18, 0.2, 0x7f5338, x, y + 0.74, z + out + 0.07, { r: 0.03 });
      for (let k = 0; k < 4; k++) b.sphere(0.13 + rand() * 0.05, k % 2 ? 0x5f8d4c : blooms[k >> 1], x - 0.38 + k * 0.25, y + 0.92 - rand() * 0.1, z + out + 0.12, { seg: 6, rings: 4, sy: 0.85 });
    }
  }
  // The back has a kitchen window and boards, and firewood under the eaves on the sunny side.
  for (let i = 0; i < bays; i += 2) for (let f = 0; f < h.floors; f++) windowPane(b, night, at(i), f ? GROUND + (f - 1) * STOREY + 0.95 : 1.05, -(f ? deep / 2 : h.d / 2) - 0.02, 0.84, 1.05, h, rand(), { ry: Math.PI });
  const pile = h.seed % 2 ? 1 : -1, logs = Math.min(3.2, h.d - 2.4);
  for (let r = 0; r < 5; r++) for (let k = 0; k < Math.floor(logs / 0.25); k++) b.cyl(0.115, 0.115, 0.44, [0xb98a5b, 0xa67a4f, 0xc79a69][(k * 3 + r) % 3], pile * (h.w / 2 + 0.38), 0.115 - 0.22 + r * 0.2, -h.d * 0.28 + k * 0.25 + (r % 2) * 0.12, { rz: Math.PI / 2, seg: 6 });

  // Wide eaves, a carved board on the front gable and stones to hold the shingles down.
  gable(b, wide, deep + 1.7, top - 0.02, rise, 0.95, h.roofColor, wood, false, 0, 0.5);
  windowPane(b, night, 0, top + 0.28, deep / 2 + 0.5 + 0.85 + 0.0, 0.7, 0.72, h, rand(), {});
  for (const s of [-1, 1]) {
    const run = wide / 2 + 0.95, a = Math.atan(PITCH), l = run / Math.cos(a);
    b.box(l, 0.26, 0.1, shade(h.trim, -0.06), s * run / 2, top + rise - run / 2 * PITCH - 0.2, deep / 2 + 0.5 + 0.85 + 0.76, { rz: -s * a, r: 0.02 });
  }
  b.cyl(0.05, 0.05, 0.8, dark, 0, top + rise + 0.1, deep / 2 + 2.05, { seg: 6 }); b.sphere(0.13, 0xd9ad58, 0, top + rise + 0.96, deep / 2 + 2.05, { seg: 7, rings: 5 });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.sphere(0.17, shade(stone, rand() * 0.14 - 0.05), s * wide * 0.36, top + rise - wide * 0.36 * PITCH + 0.2, -deep * 0.4 + i * deep * 0.28, { seg: 5, rings: 4, sy: 0.7 });
  const cx = (h.seed % 3 ? 1 : -1) * wide * 0.22, cy = top + rise - wide * 0.22 * PITCH - 0.3;
  b.box(0.8, 1.75, 0.7, stone, cx, cy, -h.d * 0.2, { r: 0.07 }); b.box(0.96, 0.14, 0.86, shade(stone, -0.14), cx, cy + 1.75, -h.d * 0.2, { r: 0.04 });
  for (const s of [-1, 1]) b.box(0.1, 0.28, 0.6, shade(stone, -0.06), cx + s * 0.34, cy + 1.88, -h.d * 0.2); b.box(1.02, 0.1, 0.9, dark, cx, cy + 2.16, -h.d * 0.2, { r: 0.03 });
}

export function chaletFar(b: Builder, h: House) {
  const top = wallHeight(h), wood = boards(h), wide = h.w + 0.36, deep = h.d + 0.3, run = wide / 2, rise = run * PITCH;
  b.box(h.w, GROUND + h.footing, h.d, h.wall, 0, -h.footing, 0); b.box(wide, top - GROUND, deep, wood, 0, GROUND, 0);
  b.fin([[-run - 0.95, -0.95 * PITCH], [run + 0.95, -0.95 * PITCH], [0, rise + 0.12]], deep + 2.6, h.roofColor, 0, top, 0.5);
  b.box(wide, 0.8, 1.1, shade(wood, -0.1), 0, GROUND, deep / 2 + 0.55);
  const bays = Math.max(2, Math.round((h.w - 0.6) / 2.05));
  for (let f = 0; f < h.floors; f++) for (const s of [-1, 1]) for (let i = 0; i < bays; i++) b.box(0.86, 1.1, 0.06, 0x5c7378, -h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / bays, f ? GROUND + (f - 1) * STOREY + 0.92 : 1.02, s * ((f ? deep : h.d) / 2 + 0.03));
}
