// Vehicles and people, built to the design sheets. Each is a small group of meshes in its own local frame:
// front toward -Z, centre on the ground.
import { Group, PlaneGeometry, Mesh, MeshBasicMaterial } from 'three';
import { Kit, G, ringY } from './batch.js';
import { materials, lettering } from './materials.js';
import D from '../data/a01.json' with { type: 'json' };

const group = kit => { const g = new Group(); for (const m of kit.meshes(materials, { auto: true })) g.add(m); g.userData.triangles = kit.triangles; return g; };
const plate = (g, tex, w, h, x, y, z, ry) => { if (!tex) return; const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };
// a box whose top is drawn in by `in` on every side, for softer vehicle bodywork
const body = (b, x0, y0, z0, x1, y1, z1, inset, col) => b.hull([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0], [x0 + inset, y1, z1 - inset], [x1 - inset, y1, z1 - inset], [x1 - inset, y1, z0 + inset], [x0 + inset, y1, z0 + inset]], col);

// Zephyr Z-28 electric baggage tractor, fleet number T-07: 3.2 m long, 1.5 m wide.
export function tractorMesh() {
  const k = new Kit(), p = k.gloss, WHITE = 0xf1f0ea;
  k.matte.box(-0.7, 0.24, -1.56, 0.7, 0.42, 1.56, 0x24282b);                                          // chassis
  body(p, -0.74, 0.42, -1.6, 0.74, 0.98, -0.5, 0.07, WHITE);                                           // battery bonnet
  body(p, -0.74, 0.42, 0.95, 0.74, 0.9, 1.6, 0.05, WHITE);                                             // rear deck
  p.box(-0.74, 0.42, -0.5, 0.74, 0.56, 0.95, WHITE).box(-0.74, 0.56, -0.5, -0.66, 0.8, 0.95, WHITE).box(0.66, 0.56, -0.5, 0.74, 0.8, 0.95, WHITE);
  p.box(-0.76, 0.3, -1.68, 0.76, 0.52, -1.58, G.yellow).box(-0.76, 0.3, 1.58, 0.76, 0.5, 1.66, G.yellow);    // bumpers
  for (let i = 0; i < 5; i++) k.matte.box(-0.76 + i * 0.32, 0.3, -1.685, -0.62 + i * 0.32, 0.52, -1.675, 0x1d2023);
  k.matte.box(-0.4, 0.62, -1.61, 0.4, 0.86, -1.59, 0x1d2023);                                          // grille
  k.glow.box(-0.66, 0.66, -1.615, -0.46, 0.82, -1.59, G.lamp).box(0.46, 0.66, -1.615, 0.66, 0.82, -1.59, G.lamp).box(-0.68, 0.6, 1.59, -0.5, 0.72, 1.612, G.lampRed).box(0.5, 0.6, 1.59, 0.68, 0.72, 1.612, G.lampRed);
  k.matte.box(-0.55, 0.98, -0.62, 0.55, 1.18, -0.48, 0x24282b);                                        // dashboard
  k.matte.box(-0.03, 1.0, -0.5, 0.03, 1.3, -0.4, 0x24282b); k.matte.loft([ringY(0, 1.3, -0.4, 0.19, 0.19, 12), ringY(0, 1.34, -0.4, 0.19, 0.19, 12)], 0x1d2023, { capA: true, capB: true });
  body(k.matte, -0.5, 0.56, 0.1, 0.5, 0.74, 0.8, 0.04, G.teal); body(k.matte, -0.5, 0.74, 0.68, 0.5, 1.42, 0.84, 0.03, G.teal);  // seat
  for (const [x, z] of [[-0.69, -0.5], [0.65, -0.5], [-0.69, 0.96], [0.65, 0.96]]) k.metal.box(x, 0.9, z, x + 0.04, 1.9, z + 0.04, 0x30363a);
  body(p, -0.76, 1.9, -0.62, 0.76, 1.98, 1.1, 0.06, WHITE); p.box(-0.72, 1.86, -0.58, 0.72, 1.9, 1.06, 0xd9d8d2);
  k.glow.loft([ringY(0, 1.98, 0.3, 0.09, 0.09, 8), ringY(0, 2.1, 0.3, 0.07, 0.07, 8)], G.hi, { capB: true });       // beacon
  k.metal.box(-0.07, 0.4, 1.6, 0.07, 0.5, 1.84, 0x30363a);                                            // hitch
  for (const [x, z] of [[-0.66, -0.95], [0.66, -0.95], [-0.66, 0.95], [0.66, 0.95]]) { k.matte.wheel(x, 0.3, z, 0.3, 0.24); p.box(x - 0.14, 0.56, z - 0.36, x + 0.14, 0.62, z + 0.36, 0x24282b); }
  p.box(-0.745, 0.5, -1.5, -0.74, 0.56, 1.5, G.teal).box(0.74, 0.5, -1.5, 0.745, 0.56, 1.5, G.teal);      // livery stripe
  const g = group(k), tex = lettering('T-07', { w: 256, h: 96, font: '700 76px system-ui, Arial, sans-serif', color: '#12303a' });
  plate(g, tex, 0.52, 0.2, -0.752, 0.78, -1.05, -Math.PI / 2); plate(g, tex, 0.52, 0.2, 0.752, 0.78, -1.05, Math.PI / 2);
  return g;
}

// Covered baggage cart: 3.0 m long, 1.5 m wide, 1.85 m tall, on a 0.9 m drawbar.
export function cartMesh(i) {
  const k = new Kit(), c = D.cart, w = c.width / 2, l = c.length / 2;
  k.metal.box(-w, 0.42, -l, w, 0.5, l, 0x7d868c); k.matte.box(-w + 0.03, 0.5, -l + 0.03, w - 0.03, 0.56, l - 0.03, 0x3b4247);
  for (const [x, z] of [[-w, -l], [w - 0.05, -l], [-w, l - 0.05], [w - 0.05, l - 0.05], [-w, -0.025], [w - 0.05, -0.025]]) k.metal.box(x, 0.5, z, x + 0.05, 1.74, z + 0.05, 0x7d868c);
  body(k.gloss, -w - 0.03, 1.74, -l - 0.03, w + 0.03, c.height, l + 0.03, 0.08, 0xf1f0ea);
  k.matte.box(-w + 0.02, 1.2, -l, w - 0.02, 1.74, -l + 0.02, G.teal).box(-w + 0.02, 1.2, l - 0.02, w - 0.02, 1.74, l, G.teal);   // rolled end curtains
  for (const [x, z] of [[-0.6, -0.95], [0.6, -0.95], [-0.6, 0.95], [0.6, 0.95]]) k.matte.wheel(x, 0.22, z, 0.22, 0.16);
  const bags = [0x1f3b5c, 0x6b4a2f, 0xa23a2e, 0x2b2f33, 0x2f6b4a, 0x77808a, 0x8a2f5a, 0xc9a64a];
  for (let n = 0; n < 9; n++) { const r = (n * 37 + i * 53) % 17 / 17, col = bags[(n * 3 + i * 5) % 8], row = n % 2, z0 = -l + 0.12 + Math.floor(n / 2) * 0.57, x0 = row ? 0.03 : -w + 0.08, h = 0.34 + r * 0.42;
    if (n === 8 && i === 1) continue; body(k.matte, x0, 0.56, z0, x0 + 0.62, 0.56 + h, z0 + 0.48, 0.03, col); k.matte.box(x0 + 0.24, 0.56 + h, z0 + 0.2, x0 + 0.38, 0.6 + h, z0 + 0.28, 0x1d2023);
    if (r > 0.45) body(k.matte, x0 + 0.04, 0.56 + h, z0 + 0.04, x0 + 0.56, 0.56 + h + 0.26, z0 + 0.44, 0.03, bags[(n * 5 + i) % 8]); }
  k.metal.box(-0.035, 0.38, -l - 0.9, 0.035, 0.45, -l, 0x30363a); k.gloss.box(-0.09, 0.36, -l - 0.92, 0.09, 0.48, -l - 0.78, G.yellow);
  k.glow.box(-w, 0.44, l, -w + 0.22, 0.49, l + 0.012, G.lampRed).box(w - 0.22, 0.44, l, w, 0.49, l + 0.012, G.lampRed);
  return group(k);
}

// A ramp agent in the Noor Ground Services uniform: navy trousers and shirt, orange vest with silver bands.
// The vest, ear defenders and radio are a separate mesh so they appear when the kit is taken.
export function personMesh({ vest = true, shirt = G.navy } = {}) {
  const k = new Kit(), v = new Kit(), m = k.matte;
  for (const s of [-1, 1]) { m.loft([ringY(s * 0.1, 0.08, 0, 0.085, 0.1, 8), ringY(s * 0.1, 0.5, 0, 0.09, 0.095, 8), ringY(s * 0.1, 0.92, 0, 0.11, 0.11, 8)], 0x1b2532, { capA: true });
    m.box(s * 0.1 - 0.06, 0, -0.17, s * 0.1 + 0.06, 0.09, 0.09, 0x15181a);
    m.loft([ringY(s * 0.27, 0.78, 0, 0.045, 0.05, 6), ringY(s * 0.268, 0.88, 0, 0.045, 0.05, 6), ringY(s * 0.268, 0.885, 0, 0.052, 0.057, 6), ringY(s * 0.26, 1.1, 0, 0.052, 0.057, 6), ringY(s * 0.23, 1.42, 0, 0.06, 0.065, 6)], (r) => r < 2 ? G.skin : shirt, { capA: true }); }
  m.loft([ringY(0, 0.9, 0, 0.19, 0.12, 12), ringY(0, 1.12, 0, 0.17, 0.11, 12), ringY(0, 1.36, 0, 0.2, 0.12, 12), ringY(0, 1.47, 0, 0.17, 0.1, 12), ringY(0, 1.5, 0, 0.06, 0.06, 12)], shirt, {});
  m.loft([ringY(0, 1.48, 0, 0.055, 0.055, 8), ringY(0, 1.56, -0.005, 0.085, 0.095, 8), ringY(0, 1.66, -0.005, 0.1, 0.11, 8), ringY(0, 1.74, 0, 0.085, 0.095, 8), ringY(0, 1.78, 0, 0.03, 0.035, 8)], G.skin, { capB: true });
  m.loft([ringY(0, 1.7, 0.01, 0.103, 0.113, 8), ringY(0, 1.76, 0.005, 0.09, 0.1, 8), ringY(0, 1.795, 0, 0.035, 0.04, 8)], 0x1b1a18, { capB: true });   // hair
  const o = v.matte;
  o.loft([ringY(0, 0.96, 0, 0.2, 0.13, 12), ringY(0, 1.12, 0, 0.185, 0.125, 12), ringY(0, 1.36, 0, 0.215, 0.135, 12), ringY(0, 1.46, 0, 0.18, 0.115, 12)], (r) => G.hi, {});
  v.metal.loft([ringY(0, 1.04, 0, 0.199, 0.132, 12), ringY(0, 1.09, 0, 0.193, 0.13, 12)], G.silver, {}); v.metal.loft([ringY(0, 1.24, 0, 0.203, 0.132, 12), ringY(0, 1.29, 0, 0.21, 0.135, 12)], G.silver, {});
  o.box(-0.125, 1.6, -0.04, -0.095, 1.7, 0.04, G.hi).box(0.095, 1.6, -0.04, 0.125, 1.7, 0.04, G.hi).box(-0.11, 1.78, -0.012, 0.11, 1.8, 0.012, 0x24282b);   // ear defenders
  o.box(0.12, 1.3, -0.12, 0.18, 1.4, -0.08, 0x24282b);                                                 // radio
  const g = group(k), vg = group(v); vg.visible = vest; g.add(vg); g.userData.vest = vg; g.userData.triangles += vg.userData.triangles; return g;
}
