import type { ThemeDef } from '../config/types';
import { softTwist, waferCone } from './polar-scoop';
import { Builder, shade } from './builder';
import { awningCloth } from './decor';
import type { NightBuilder } from './night';

const mountY = 2.75, wallZ = 0.045;
const cream = 0xf6e7c9, chrome = 0xc9d3cf, bronze = 0xbf995e;

// Plan of a cantilevered canopy. Round corners on a diner, cut corners on a theatre marquee.
function outline(w: number, depth: number, radius: number, segments: number) {
  const half = w / 2;
  const points: [number, number][] = [[-half, -0.06], [half, -0.06]];
  for (const side of [1, -1]) {
    for (let j = 0; j <= segments; j++) {
      const a = (side === 1 ? j : segments - j) * Math.PI / (2 * segments);
      points.push([side * (half - radius + radius * Math.cos(a)), depth - radius + radius * Math.sin(a)]);
    }
  }
  return points;
}

function wallArms(b: Builder, w: number, reach: number, frontY: number, metal: number) {
  // Each plate is on a doorway jamb, so the triangular braces have a real point of attachment.
  for (const sign of [-1, 1]) {
    const x = sign * (w / 2 - 0.24);
    b.box(0.12, 0.42, 0.075, metal, x, -0.43, -0.022);
    b.fin([[0, -0.40], [0.06, -0.40], [reach, frontY - 0.025], [reach, frontY + 0.032], [reach - 0.07, frontY + 0.032], [0, -0.31]],
      0.052, metal, x, 0, 0, { ry: -Math.PI / 2 });
  }
}

function diner(b: Builder, w: number, t: ThemeDef) {
  wallArms(b, w, 0.72, -0.154, 0x667375);
  const layer = (width: number, depth: number, y: number, h: number, color: number) =>
    b.slab(outline(width, depth, 0.34, 5), h, color, 0, y, 0);
  layer(w - 0.10, 0.80, -0.176, 0.044, 0x72838a);
  layer(w + 0.015, 0.857, -0.132, 0.041, chrome);
  layer(w - 0.016, 0.839, -0.091, 0.088, t.accent);
  layer(w + 0.011, 0.853, -0.003, 0.028, chrome);
  layer(w - 0.052, 0.819, 0.025, 0.044, cream);
  // A stamped starburst on the enamel brow, with two tapered chrome-era flashes.
  const star: [number, number][] = [];
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4, radius = i % 2 ? 0.052 : 0.18;
    star.push([Math.cos(angle) * radius * 1.2, Math.sin(angle) * radius]);
  }
  b.slab(star, 0.014, t.accent, 0, 0.068, 0.46);
  for (const side of [-1, 1]) {
    b.slab([[side * 0.25, 0.424], [side * (w * 0.37), 0.456], [side * 0.25, 0.493]],
      0.013, t.accent, 0, 0.068, 0);
  }
}

function timber(b: Builder, w: number, t: ThemeDef) {
  const frame = shade(t.accent, -0.22);
  wallArms(b, w, 0.77, -0.14, frame);
  for (const side of [-1, 1]) {
    b.fin([[-0.07, 0.025], [0.88, -0.10], [0.84, -0.19], [-0.07, -0.09]],
      0.085, frame, side * (w / 2 - 0.045), 0, 0, { ry: -Math.PI / 2 });
  }
  for (let i = 0; i < 7; i++) {
    const z = 0.025 + i * 0.126;
    b.box(w - 0.065, 0.045, 0.101, i % 2 ? 0xba875d : 0xce9e72, 0, 0.015 - z * 0.135, z, { rx: 0.36 });
  }
  b.box(w - 0.035, 0.10, 0.074, frame, 0, -0.18, 0.833);
}

function metal(b: Builder, w: number, t: ThemeDef) {
  const sheet = shade(t.wallTrim, 0.13), frame = shade(t.accent, -0.35);
  wallArms(b, w, 0.76, -0.16, frame);
  const section: [number, number][] = [[-0.062, 0.03], [0.86, -0.115], [0.86, -0.206], [0.805, -0.206], [0.805, -0.155], [-0.062, -0.018]];
  b.fin(section, w, sheet, 0, 0, 0, { ry: -Math.PI / 2 });
  const bays = Math.ceil(w / 0.5);
  for (let i = 1; i < bays; i++) {
    b.box(0.029, 0.034, 0.88, shade(sheet, -0.18), w * (i / bays - 0.5), -0.044, 0.393, { rx: 0.156 });
  }
  b.box(w - 0.038, 0.029, 0.026, t.accent, 0, -0.165, 0.866);
}

function marquee(b: Builder, night: NightBuilder, x: number, w: number, t: ThemeDef) {
  const dark = shade(t.counter, -0.1);
  wallArms(b, w, 0.73, -0.22, dark);
  b.slab(outline(w - 0.1, 0.84, 0.23, 1), 0.045, dark, 0, -0.25, 0);
  b.slab(outline(w + 0.03, 0.91, 0.28, 1), 0.035, bronze, 0, -0.205, 0);
  b.slab(outline(w, 0.89, 0.27, 1), 0.119, t.accent, 0, -0.17, 0);
  b.slab(outline(w + 0.05, 0.93, 0.29, 1), 0.052, t.accent2, 0, -0.051, 0);
  b.slab(outline(w - 0.19, 0.79, 0.23, 1), 0.044, dark, 0, 0.001, 0);
  for (const spoke of [-1, 0, 1]) {
    const tip = 0.43 * spoke, base = 0.083 * spoke;
    b.slab([[tip - 0.014, 0.11], [tip + 0.014, 0.11], [base + 0.023, 0.60], [base - 0.023, 0.60]],
      0.012, bronze, 0, 0.044, 0);
  }
  const span = w - 0.74, lamps = Math.max(5, Math.round(span / 0.22));
  for (let i = 0; i < lamps; i++) {
    const dx = span * (i / (lamps - 1) - 0.5);
    b.box(0.097, 0.079, 0.030, bronze, dx, -0.151, 0.892);
    b.box(0.073, 0.057, 0.019, cream, dx, -0.140, 0.914, { r: 0.009 });
    night.tube(x + dx, mountY - 0.137, wallZ + 0.924, 0.062, 0.050, 0.014, 0xffdda4);
  }
}

export function shopCanopy(b: Builder, night: NightBuilder, id: string, x: number, w: number, t: ThemeDef) {
  b.push(x, mountY, wallZ);
  switch (id) {
    case 'burger': diner(b, w, t); break;
    case 'coffee': case 'furniture': timber(b, w, t); break;
    case 'bakery': case 'pizza': case 'icecream': case 'fashion':
      wallArms(b, w, 0.70, -0.161, 0x62534b);
      awningCloth(b, w, 0.85, t.accent, cream, true);
      b.box(w + 0.035, 0.074, 0.084, 0x675b52, 0, -0.035, -0.035);
      if (id === 'icecream') {
        const x = w * 0.32;
        b.cyl(0.095, 0.14, 0.12, chrome, x, 0.015, 0.025, { seg: 12 });
        b.push(x, 0.112, 0.025, 0, 2.4);
        waferCone(b); b.custom(softTwist(), null, 0, 0.174, 0); b.pop();
      }
      break;
    case 'supermarket':
      wallArms(b, w, 0.75, -0.174, 0x826347);
      awningCloth(b, w + 0.08, 0.91, t.accent, 0xe9ddbd, true);
      b.box(w + 0.13, 0.097, 0.106, 0xc8a074, 0, -0.024, -0.026);
      break;
    case 'cinema': case 'hotel': marquee(b, night, x, w, t); break;
    default: metal(b, w, t);
  }
  b.pop();
}
