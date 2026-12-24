// The same houses seen from far away: a few dozen triangles with the same walls, roof and colours.

import { Builder, shade } from '../gfx/builder';
import { parapet } from './details';
import { GROUND, STOREY, block, corners, wallHeight, type House } from './buildings';
import { chaletFar } from './chalet';

export function houseFar(b: Builder, h: House) {
  if (h.style === 'alp') return chaletFar(b, h);
  const top = wallHeight(h), g = h.ground === 'home' ? 2.8 : GROUND;
  b.box(h.w, top + h.footing, h.d, h.wall, 0, -h.footing, 0);
  const pane = 0x5c7378, bays = Math.max(2, Math.round((h.w - 0.6) / 2.05));
  for (let f = 0; f < h.floors; f++) {
    const y = f ? g + (f - 1) * STOREY + 0.72 : 0.9;
    for (const s of [-1, 1]) for (let i = 0; i < bays; i++)
      b.box(0.94, f ? 1.3 : 1.35, 0.06, pane, -h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / bays, y, s * (h.d / 2 + 0.03));
  }
  for (const i of h.balconies ?? []) for (let f = 1; f < h.floors; f++) b.box(1.86, 0.7, 1, shade(h.trim, -0.2), -h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / bays, g + (f - 1) * STOREY - 0.1, h.d / 2 + 0.5);
  if (h.ground === 'shop') b.box(h.w - 0.4, 0.4, 1.2, h.accent, 0, 2.1, h.d / 2 + 0.6);
  if (h.ground === 'arcade') b.box(h.w, 0.4, 1.8, h.trim, 0, 2.9, h.d / 2 + 0.9);
  const gable = (w: number, d: number, rise: number, along: boolean) => {
    const run = (along ? d : w) / 2, len = along ? w : d;
    b.fin([[-run - 0.38, -0.02 - 0.38 * rise / run], [run + 0.38, -0.02 - 0.38 * rise / run], [0, rise + 0.1]], len + 0.5, h.roofColor, 0, top, 0, { ry: along ? Math.PI / 2 : 0 });
  };
  if (h.roof === 'gable') gable(h.w, h.d, h.d * 0.36, true);
  else if (h.roof === 'cross') gable(h.w, h.d, h.w * 0.44, false);
  else if (h.roof === 'step' || h.roof === 'dutch') { gable(h.w - 0.5, h.d - 0.6, h.w * 0.44, false); parapet(b, h.w + 0.06, h.w * 0.44, top - 0.04, h.d / 2 - 0.12, h.wall, h.trim, h.roof === 'dutch'); }
  else if (h.roof === 'terrace') { b.box(h.w + 0.1, 0.56, h.d + 0.1, h.trim, 0, top - 0.02, 0); b.box(h.w - 1, 0.24, h.d - 1.4, 0x6d9254, 0, top + 2.4, 0); for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.14, 2, 0.14, 0x6e4a33, s * (h.w / 2 - 0.7), top + 0.5, q * (h.d / 2 - 0.9)); }
  else if (h.roof === 'hip' || h.roof === 'mansard') {
    const steep = h.roof === 'mansard', inset = steep ? 0.75 : Math.min(h.w, h.d) / 2 - 0.3;
    block(b, corners(h.w + 0.6, h.d + 0.6), corners(Math.max(0.3, h.w - inset * 2), Math.max(0.3, h.d - inset * 2)), top, top + (steep ? 2 : Math.min(h.w, h.d) * 0.36), h.roofColor);
  } else if (h.roof === 'saw') {
    const teeth = Math.max(2, Math.round(h.w / 4.2)), w = h.w / teeth;
    for (let i = 0; i < teeth; i++) b.fin([[0, 0], [w, 0], [0, 1.7]], h.d, h.roofColor, -h.w / 2 + i * w, top, 0);
  } else b.box(h.w + 0.3, 0.7, h.d + 0.3, shade(h.trim, -0.08), 0, top - 0.02, 0);
}
