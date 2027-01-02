// What the business works with, in the same joinery as its room: the counter, the checkouts, the tables,
// a timber surround for every machine and shelf, and one palette for everything that was cold plastic.
// Every piece keeps the footprint, the height of its goods and the places people stand at.

import * as THREE from 'three';
import { Builder, MAT, shade, isSolid } from '../../gfx/builder';
import { flatLetters } from '../../gfx/shop-letters';
import { PRODUCER_LAYOUT, type WorkLight } from '../../gfx/models';
import type { ServiceDef } from '../../config/types';
import type { Fittings } from '../../world/site';
import { BRASS, CREAM, IRON, dice, goods, pot } from './props';
import type { RoomStyle } from './style';

const LETTERS: Record<string, string> = { burger: 'GRILL HOUSE', coffee: 'FRESH ROAST', pizza: 'WOOD FIRED', bakery: 'BAKED TODAY', noodles: 'NOODLES', arcade: 'TOKENS', boba: 'TEA BAR', icecream: 'ICES', cinema: 'TICKETS',
  hotel: 'RECEPTION', gym: 'CHECK IN', factory: 'TRADE', warehouse: 'PARCELS', mall: 'KITCHEN', airport: 'CHECK IN' };

/** A slab with rounded corners, seen from above. */
function slab(b: Builder, w: number, d: number, r: number, y: number, h: number, c: number) {
  const pts: [number, number][] = [];
  for (let k = 0; k < 4; k++) for (let i = 0; i <= 3; i++) {
    const a = (k + i / 3) * Math.PI / 2; pts.push([(k % 3 ? -1 : 1) * (w / 2 - r) + r * Math.cos(a), (k < 2 ? 1 : -1) * (d / 2 - r) + r * Math.sin(a)]);
  }
  b.slab(pts, h, c, 0, y, 0);
}

/** An old brass cash register. Its keys face -z, to whoever is serving. */
function register(b: Builder, y: number, st: RoomStyle) {
  b.box(0.46, 0.09, 0.4, st.beam, 0, y, 0, { r: 0.015 }); b.box(0.16, 0.022, 0.012, BRASS, 0, y + 0.035, -0.202);
  b.box(0.42, 0.2, 0.2, BRASS, 0, y + 0.09, 0.08, { r: 0.03 }); b.box(0.4, 0.05, 0.22, shade(BRASS, -0.12), 0, y + 0.115, -0.07, { rx: -0.42 });
  for (let i = 0; i < 12; i++) b.cyl(0.017, 0.017, 0.02, i % 4 === 3 ? st.accent : CREAM, -0.135 + (i % 4) * 0.09, y + 0.142 + Math.floor(i / 4) * 0.032, -0.135 + Math.floor(i / 4) * 0.062, { seg: 7, rx: -0.42 });
  b.box(0.3, 0.13, 0.07, st.beam, 0, y + 0.29, 0.1, { r: 0.02 }); for (const s of [-1, 1]) b.box(0.24, 0.075, 0.01, CREAM, 0, y + 0.317, 0.1 + s * 0.037);
  b.cyl(0.03, 0.03, 0.05, BRASS, 0, y + 0.42, 0.1, { seg: 8 });
  // The card reader, on the customer's side.
  b.box(0.12, 0.03, 0.19, IRON, 0.34, y, 0.24, { r: 0.012, rx: 0.1 }); b.box(0.09, 0.006, 0.06, 0x9fb8a4, 0.34, y + 0.036, 0.2);
}
/** A brass lamp with a cloth shade. */
function lamp(b: Builder, x: number, y: number, z: number, st: RoomStyle): WorkLight {
  b.cyl(0.075, 0.09, 0.025, BRASS, x, y, z, { seg: 12 }); b.cyl(0.013, 0.013, 0.36, BRASS, x, y + 0.02, z, { seg: 6 }); b.cyl(0.07, 0.155, 0.17, st.shade, x, y + 0.34, z, { seg: 14 }); b.cyl(0.157, 0.157, 0.012, BRASS, x, y + 0.338, z, { seg: 14 });
  return [x, y + 0.33, z];
}

/** The face of a counter `w` wide, standing at z 0 and looking along +z. */
function front(b: Builder, w: number, y0: number, h: number, st: RoomStyle, seed: number, style: number) {
  const n = Math.max(1, Math.round(w / 0.62)), cell = w / n;
  if (style === 0) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * cell; b.box(cell - 0.1, h - 0.1, 0.03, shade(st.paint, -0.1), x, y0 + 0.05, 0); b.box(cell - 0.2, h - 0.2, 0.03, shade(st.paint, 0.1), x, y0 + 0.1, 0.014, { r: 0.01 }); }
  else if (style === 1) { // glazed tiles, no two quite the same
    const r = dice(seed), cols = Math.round(w / 0.17), rows = 4; b.box(w, h, 0.02, shade(st.panelColor, -0.25), 0, y0, 0);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) b.box(w / cols - 0.014, h / rows - 0.014, 0.02, shade((i + j) % 2 ? st.paint : st.panelColor, r() * 0.16 - 0.08), (i - (cols - 1) / 2) * w / cols, y0 + 0.007 + j * h / rows, 0.012);
  } else if (style === 2) { // turned rods
    const c = Math.round(w / 0.105); b.box(w, h, 0.02, shade(st.paint, -0.16), 0, y0, 0); for (let i = 0; i < c; i++) b.cyl(0.036, 0.036, h, shade(st.wood, (i % 3) * 0.04 - 0.04), (i - (c - 1) / 2) * w / c, y0, 0.014, { seg: 6 });
  } else { // brick, laid in half bond
    const r = dice(seed), rows = 6; b.box(w, h, 0.02, 0xc9b79c, 0, y0, 0);
    for (let j = 0; j < rows; j++) { const cols = Math.round(w / 0.235); for (let i = 0; i < cols; i++) { const cw = w / cols, x = (i - (cols - 1) / 2) * cw + (j % 2 ? cw / 2 : 0), end = x + cw / 2 > w / 2; b.box((end ? cw / 2 : cw) - 0.014, h / rows - 0.014, 0.024, shade(st.brick, r() * 0.24 - 0.12), end ? x - cw / 4 : x, y0 + 0.007 + j * h / rows, 0.012); } }
  }
}
const FRONTS: Record<string, number> = { burger: 3, coffee: 0, pizza: 1, bakery: 0, noodles: 2, arcade: 0, boba: 2, icecream: 1, cinema: 0, hotel: 0, gym: 3, factory: 3, warehouse: 2, mall: 1, airport: 2, supermarket: 0, petrol: 1, fashion: 2, electronics: 0, furniture: 2 };

function counter(b: Builder, glass: Builder, id: string, st: RoomStyle, d: ServiceDef): WorkLight {
  const seed = id.length * 97 + id.charCodeAt(0), wide = Math.min(3.25, 0.91 + Math.max(0, d.menu.length - 1) * 0.9), mid = Math.max(-1.91 + wide / 2, Math.min(1.91 - wide / 2, d.stock[0] - d.x));
  b.box(3.7, 0.1, 0.78, st.beam, 0, 0, 0); b.box(3.86, 0.76, 0.84, st.paint, 0, 0.1, 0, { r: 0.012 });
  for (const s of [-1, 1]) { b.push(0, 0, s * 0.42, s < 0 ? Math.PI : 0); front(b, 3.6, 0.19, 0.58, st, seed, FRONTS[id] ?? 0); b.pop(); b.push(s * 1.93, 0, 0, s * Math.PI / 2); front(b, 0.66, 0.19, 0.58, st, seed + 3, 0); b.pop(); }
  for (const x of [-1.9, 1.9]) for (const z of [-0.42, 0.42]) { b.box(0.13, 0.8, 0.13, st.beam, x, 0.06, z, { r: 0.012 }); b.box(0.16, 0.08, 0.16, st.beam, x, 0, z); }
  b.box(3.94, 0.04, 0.95, st.beam, 0, 0.86, 0); slab(b, 4.06, 1.0, 0.07, 0.9, 0.09, st.wood); for (const z of [-0.17, 0.17]) b.box(3.96, 0.0035, 0.009, shade(st.wood, -0.22), 0, 0.9895, z);
  // A brass rail to rest a foot on, and the name of the desk.
  b.cyl(0.018, 0.018, 3.5, BRASS, 0, 0.13 - 1.75, 0.53, { rz: -Math.PI / 2, seg: 6 }); for (const x of [-1.5, 0, 1.5]) b.box(0.03, 0.03, 0.12, BRASS, x, 0.115, 0.48);
  const words = LETTERS[id]; if (words) { const w = Math.min(1.7, words.length * 0.155 + 0.2); b.box(w + 0.1, 0.3, 0.03, st.beam, 0, 0.34, 0.462, { r: 0.01 }); b.box(w + 0.02, 0.22, 0.012, shade(st.paint, -0.2), 0, 0.38, 0.478); b.custom(flatLetters(words, w - 0.14, 0.125), 0xe9c98a, 0, 0.49, 0.487); }
  // A runner under the goods, where they are put out.
  if (d.menu.length) { b.box(wide, 0.008, 0.74, CREAM, mid, 0.99, d.stock[1] - d.z, { r: 0.003 }); b.box(wide - 0.1, 0.006, 0.64, shade(st.accent, 0.3), mid, 0.996, d.stock[1] - d.z); }
  const tx = 1.07; register(b.push(tx, 0, 0.02), 0.99, st); b.pop();
  // Whatever the rest of the counter has room for.
  const r = dice(seed), left = mid - wide / 2 + 1.93;
  if (id === 'icecream') { for (let i = 0; i < 4; i++) b.cyl(0.05, 0.02, 0.17, 0xd9a25f, 1.72, 0.99 + i * 0.045, 0.2, { seg: 10 }); }
  else if (id === 'coffee' || id === 'bakery' || id === 'boba') {
    b.cyl(0.05, 0.09, 0.1, CREAM, 1.72, 0.99, 0.17, { seg: 12 }); b.cyl(0.19, 0.19, 0.02, CREAM, 1.72, 1.09, 0.17, { seg: 16 }); b.cyl(0.12, 0.13, 0.09, st.accent, 1.72, 1.11, 0.17, { seg: 14 }); b.sphere(0.02, 0xc94f4a, 1.72, 1.21, 0.17); glass.sphere(0.175, 0xffffff, 1.72, 1.12, 0.17, { seg: 14, rings: 8, sy: 0.9 });
  } else if (id === 'hotel' || id === 'cinema' || id === 'airport' || id === 'arcade') { b.cyl(0.075, 0.085, 0.02, st.beam, 1.72, 0.99, 0.24, { seg: 12 }); b.sphere(0.062, BRASS, 1.72, 1.02, 0.24, { sy: 0.7 }); b.sphere(0.014, BRASS, 1.72, 1.07, 0.24); }
  else { b.push(1.72, 0.99, 0.2, 0, 0.55); pot(b, st.accent, r); b.pop(); }
  if (left > 0.7) { b.push(-1.9 + left / 2, 0, -0.02); goods(b, st.goods[0], left - 0.25, 0.99, 0, st, r, 0.26); b.pop(); }
  return lamp(b, 1.66, 0.99, -0.27, st);
}

/** The long side follows the queue: goods go down behind, past the scales, and are bagged in front. */
function checkout(b: Builder, id: string, st: RoomStyle): WorkLight {
  const seed = id.length * 53, soft = id === 'fashion' || id === 'furniture' || id === 'mall' || id === 'electronics';
  b.box(0.74, 0.1, 2.1, st.beam, 0, 0, 0); b.box(0.86, 0.7, 2.2, st.paint, 0, 0.1, 0, { r: 0.012 });
  for (const s of [-1, 1]) { b.push(s * 0.43, 0, 0, s * Math.PI / 2); front(b, 1.98, 0.17, 0.56, st, seed, FRONTS[id] ?? 0); b.pop(); b.push(0, 0, s * 1.1, s < 0 ? Math.PI : 0); front(b, 0.66, 0.17, 0.56, st, seed, 0); b.pop();
    for (const z of [-1.08, 1.08]) b.box(0.12, 0.8, 0.12, st.beam, s * 0.41, 0, z, { r: 0.01 }); }
  slab(b, 0.99, 2.37, 0.09, 0.82, 0.09, st.wood);
  if (soft) { // tissue on a roll, ribbon, and a folded parcel
    b.box(0.62, 0.012, 1.0, CREAM, -0.08, 0.91, -0.52); b.cyl(0.06, 0.06, 0.62, 0xf3e8d4, -0.08, 0.97 - 0.31, -1.0, { rz: -Math.PI / 2, seg: 10 }); for (const x of [-0.42, 0.26]) b.box(0.03, 0.13, 0.06, st.beam, x, 0.91, -1.0);
    for (let i = 0; i < 3; i++) b.cyl(0.055, 0.055, 0.05, [st.accent, st.paint, BRASS][i], 0.33, 0.91, -0.72 + i * 0.14, { seg: 10 });
  } else { b.box(0.62, 0.02, 1.12, 0x3b3630, -0.08, 0.91, -0.53, { r: 0.01 }); for (let i = 0; i < 6; i++) b.box(0.6, 0.004, 0.014, 0x57503f, -0.08, 0.929, -1.0 + i * 0.19); for (const x of [-0.41, 0.25]) { b.cyl(0.016, 0.016, 1.12, BRASS, x, 0.985 - 0.56, -0.53, { rx: Math.PI / 2, seg: 6 }); for (const z of [-1.0, -0.53, -0.06]) b.box(0.02, 0.08, 0.02, BRASS, x, 0.91, z); }; }
  // Brass scales, then the bagging shelf with paper bags.
  b.box(0.36, 0.035, 0.24, st.beam, -0.1, 0.91, 0.17, { r: 0.01 }); b.cyl(0.14, 0.15, 0.025, BRASS, -0.1, 0.945, 0.17, { seg: 16 });
  b.box(0.62, 0.012, 0.66, shade(st.wood, -0.18), -0.08, 0.91, 0.72);
  for (let i = 0; i < 2; i++) { b.box(0.2, 0.27, 0.12, i ? 0xd8b98a : 0xcaa673, -0.24 + i * 0.27, 0.92, 0.93, { ry: i * 0.2 - 0.1 }); b.box(0.17, 0.006, 0.09, 0x8e6c45, -0.24 + i * 0.27, 1.188, 0.93, { ry: i * 0.2 - 0.1 }); }
  register(b.push(0.3, 0, 0.3, -Math.PI / 2, 0.8), 0.91 / 0.8, st); b.pop();
  return lamp(b, 0.36, 0.91, 0.78, st);
}

/** A chair at the height people are seen sitting at. */
function chair(b: Builder, x: number, ry: number, st: RoomStyle, id: string) {
  b.push(x, 0, 0, ry); const cloth = st.accent;
  for (const s of [-1, 1]) { b.cyl(0.03, 0.02, 0.3, st.beam, s * 0.2, 0, 0.19, { seg: 6 }); b.box(0.05, 0.86, 0.05, st.beam, s * 0.22, 0, -0.21, { rx: -0.05 }); b.box(0.03, 0.03, 0.36, st.beam, s * 0.2, 0.12, -0.01); }
  b.box(0.51, 0.05, 0.48, st.wood, 0, 0.265, 0, { r: 0.015 }); b.box(0.44, 0.05, 0.41, cloth, 0, 0.312, 0.005, { r: 0.022 });
  if (id === 'pizza' || id === 'burger' || id === 'gym' || id === 'warehouse') for (const y of [0.5, 0.68]) b.box(0.46, 0.09, 0.03, st.wood, 0, y, -0.235, { rx: -0.05 });
  else if (id === 'coffee' || id === 'boba') { b.box(0.47, 0.09, 0.035, st.wood, 0, 0.75, -0.245, { rx: -0.05 }); for (let i = -1; i <= 1; i++) b.cyl(0.013, 0.013, 0.44, st.wood, i * 0.11, 0.31, -0.222, { seg: 5, rx: -0.05 }); }
  else { b.box(0.44, 0.32, 0.06, cloth, 0, 0.49, -0.225, { r: 0.03, rx: -0.05 }); b.box(0.48, 0.06, 0.05, st.wood, 0, 0.8, -0.248, { r: 0.015, rx: -0.05 }); }
  b.pop();
}
/** A table for two. The middle of the top is left free for the meal, which is set at 0.77. */
function table(b: Builder, id: string, st: RoomStyle) {
  if (id === 'pizza' || id === 'burger' || id === 'noodles') { // a square trestle with a checked cloth
    for (const s of [-1, 1]) { b.box(0.07, 0.68, 0.07, st.beam, s * 0.34, 0, 0.3, { rx: 0.14 }); b.box(0.07, 0.68, 0.07, st.beam, s * 0.34, 0, -0.3, { rx: -0.14 }); b.box(0.06, 0.06, 0.6, st.beam, s * 0.34, 0.28, 0); } b.box(0.7, 0.05, 0.06, st.beam, 0, 0.29, 0);
    b.box(1.16, 0.055, 0.92, st.wood, 0, 0.7, 0, { r: 0.015 });
    if (id !== 'noodles') { b.box(0.84, 0.008, 0.84, CREAM, 0, 0.756, 0); for (let i = 0; i < 4; i++) { b.box(0.1, 0.005, 0.84, st.accent, -0.315 + i * 0.21, 0.7605, 0); b.box(0.84, 0.0045, 0.1, st.accent, 0, 0.7615, -0.315 + i * 0.21); } }
    else b.box(0.36, 0.01, 0.92, st.accent, 0, 0.756, 0);
  } else { b.cyl(0.27, 0.33, 0.05, st.beam, 0, 0, 0, { seg: 14 }); b.cyl(0.055, 0.1, 0.18, st.beam, 0, 0.05, 0, { seg: 9 }); b.sphere(0.1, st.beam, 0, 0.3, 0, { sy: 0.8 }); b.cyl(0.1, 0.05, 0.34, st.beam, 0, 0.35, 0, { seg: 9 });
    b.cyl(0.6, 0.57, 0.02, shade(st.wood, -0.2), 0, 0.688, 0, { seg: 22 }); b.cyl(0.62, 0.62, 0.05, st.wood, 0, 0.708, 0, { seg: 22 }); b.cyl(0.47, 0.47, 0.008, CREAM, 0, 0.758, 0, { seg: 22 }); b.cyl(0.43, 0.43, 0.005, shade(st.accent, 0.35), 0, 0.7655, 0, { seg: 22 }); }
  for (const s of [-1, 1]) { chair(b, s * 1.02, -s * Math.PI / 2, st, id); b.cyl(0.14, 0.11, 0.014, 0xfaf3e4, s * 0.34, 0.77, 0.02, { seg: 14 }); b.box(0.02, 0.006, 0.17, BRASS, s * 0.34, 0.771, 0.2); b.box(0.02, 0.006, 0.17, BRASS, s * 0.34, 0.771, -0.17); }
  b.cyl(0.035, 0.045, 0.1, CREAM, 0.1, 0.77, -0.33, { seg: 8 }); b.cyl(0.034, 0.04, 0.09, st.beam, -0.1, 0.77, -0.33, { seg: 8 });
}

const c = new THREE.Color(), hsl = { h: 0, s: 0, l: 0 }, to = new THREE.Color();
/** Bring one colour into the room: plastic white to cream, cold metal to pewter and brass, loud colours down a little. */
function settle(st: RoomStyle, r: number, g: number, bl: number) {
  c.setRGB(r, g, bl); c.getHSL(hsl, THREE.SRGBColorSpace); const { h, s, l } = hsl, cold = h > 0.42 && h < 0.72, grey = s < 0.16 || (cold && s < 0.34);
  if (grey && l > 0.8) to.setHex(CREAM).offsetHSL(0, 0, (l - 0.93) * 0.6);
  else if (grey && l > 0.36) to.setHex(cold || s < 0.08 ? 0xa89c88 : 0xb3a184).offsetHSL(0, 0, (l - 0.62) * 0.8);
  else if (grey || (cold && l < 0.24)) to.setHex(0x3d3830).offsetHSL(0, 0, (l - 0.22) * 0.75);
  else if (cold && s > 0.3 && s < 0.8) { to.setHex(st.paint); to.getHSL(hsl); to.setHSL(hsl.h, hsl.s, THREE.MathUtils.clamp(l * 0.85, 0.12, 0.7)); to.lerp(c, 0.25); }
  else to.setHSL(h, Math.min(s, 0.62) * 0.92, l * 0.96, THREE.SRGBColorSpace);
  return to;
}
const plain = (m: THREE.Material | THREE.Material[]) => !Array.isArray(m) && (isSolid(m) || (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshLambertMaterial) && m.vertexColors && !m.transparent);
function tone(o: THREE.Object3D, st: RoomStyle) {
  const seen = new Map<number, [number, number, number]>();
  o.traverse((m) => {
    if (!(m instanceof THREE.Mesh) || m instanceof THREE.InstancedMesh || !plain(m.material) || m.geometry.userData.toned) return;
    const a = m.geometry.getAttribute('color') as THREE.BufferAttribute | undefined; if (!a) return; m.geometry.userData.toned = true;
    for (let i = 0; i < a.count; i++) {
      const r = a.getX(i), g = a.getY(i), b = a.getZ(i), key = (Math.round(r * 511) << 18) | (Math.round(g * 511) << 9) | Math.round(b * 511); let v = seen.get(key);
      if (!v) { const n = settle(st, r, g, b); seen.set(key, v = [n.r, n.g, n.b]); } a.setXYZ(i, v[0], v[1], v[2]);
    }
    a.needsUpdate = true;
  });
}

const own = (b: Builder) => { const m = b.mesh(); m.geometry.userData.toned = true; return m; };
const PLAIN = new Set(['crates', 'pallet', 'inbound', 'carousel', 'sorter', 'tank']);
/** What a machine is built into: a plinth, end posts, and tiles behind it with a shelf along the top. */
function setting(st: RoomStyle, id: string, model: string): THREE.Mesh | null {
  const at = PRODUCER_LAYOUT[model]; if (!at || PLAIN.has(model)) return null;
  const b = new Builder(), r = dice(model.length * 31 + id.length), w = at.w + 0.06, back = -at.d / 2 - 0.05, h = 1.32, cols = Math.round(w / 0.2);
  b.box(w, 0.07, at.d + 0.02, st.beam, 0, 0, -0.02); b.box(w, h, 0.04, shade(st.panelColor, -0.22), 0, 0.02, back);
  for (let j = 0; j < 3; j++) for (let i = 0; i < cols; i++) b.box(w / cols - 0.016, 0.115, 0.02, shade((i + j) % 3 ? st.panelColor : st.paint, r() * 0.14 - 0.07), (i - (cols - 1) / 2) * w / cols, 0.96 + j * 0.13, back + 0.024);
  b.box(w + 0.06, 0.045, 0.2, st.wood, 0, h + 0.02, back + 0.03); for (const s of [-1, 1]) b.box(0.075, h + 0.02, 0.1, st.beam, s * w / 2, 0, back + 0.02);
  b.push(0, 0, back + 0.03); goods(b, st.goods[1], w - 0.2, h + 0.065, 0, st, r, 0.2); b.pop();
  return own(b);
}
const box = new THREE.Box3();
/** A shelf's timber frame: skirting all round, and on a tall one posts and a cornice. */
function frame(st: RoomStyle, group: THREE.Object3D): THREE.Mesh | null {
  group.updateMatrixWorld(true); box.makeEmpty(); group.traverse((m) => { if (m instanceof THREE.Mesh && !(m instanceof THREE.InstancedMesh)) box.expandByObject(m); }); if (box.isEmpty()) return null;
  const b = new Builder(), w = Math.min(2.3, box.max.x - box.min.x), z0 = Math.max(-0.5, box.min.z), z1 = Math.min(0.5, box.max.z), h = box.max.y, d = z1 - z0, m = (z0 + z1) / 2;
  for (const s of [-1, 1]) { b.box(w + 0.04, 0.1, 0.035, st.beam, 0, 0, s > 0 ? z1 + 0.012 : z0 - 0.012); b.box(0.035, 0.1, d + 0.06, st.beam, s * (w / 2 + 0.012), 0, m); }
  if (h > 1.15) { for (const s of [-1, 1]) { b.box(0.075, h + 0.05, 0.075, st.beam, s * (w / 2 + 0.03), 0, z0 + 0.01); b.sphere(0.055, BRASS, s * (w / 2 + 0.03), h + 0.14, z0 + 0.01); } b.box(w + 0.16, 0.07, 0.13, st.wood, 0, h + 0.03, z0 + 0.01, { r: 0.012 }); }
  return own(b);
}

/** Everything a business in the city works with. */
export const cityFittings = (id: string, st: RoomStyle): Fittings => ({
  counter: (b, glass, d) => counter(b, glass, id, st, d), checkout: (b) => checkout(b, id, st), table: (b) => table(b, id, st), tone: (o) => tone(o, st), machine: (model) => setting(st, id, model), frame: (g) => frame(st, g),
});
