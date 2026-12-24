// Vehicles and people, built to the design sheets. Each is a small group of meshes in its own local frame:
// front toward -Z, centre on the ground.
import { Group, PlaneGeometry, Mesh, MeshBasicMaterial } from 'three';
import { Kit, Batch, G, ringY, ringZ, rrZ, rrY } from './batch.js';
import { materials, lettering } from './materials.js';
import D from '../data/a01.json' with { type: 'json' };

const moving = { ...materials, matte: materials.soft };
const group = kit => { const g = new Group(); for (const m of kit.meshes(moving, { auto: true })) g.add(m); g.userData.triangles = kit.triangles; return g; };
const plate = (g, tex, w, h, x, y, z, ry) => { if (!tex) return; const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };
const part = (batch, mat = materials.soft) => { const m = batch.mesh(mat); m.matrixAutoUpdate = true; return m; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
// a road wheel on its own pivots: `steer` turns about the upright, `spin` rolls
function wheelNode(x, z, r, w) { const b = new Batch().wheel(0, 0, 0, r, w);
  const spin = part(b), steer = at(new Group(), x, r, z); steer.add(spin); return { steer, spin, r, tris: b.triangles }; }
// a box whose top is drawn in by `in` on every side, for softer vehicle bodywork
const body = (b, x0, y0, z0, x1, y1, z1, inset, col) => b.hull([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0], [x0 + inset, y1, z1 - inset], [x1 - inset, y1, z1 - inset], [x1 - inset, y1, z0 + inset], [x0 + inset, y1, z0 + inset]], col);

// Zephyr Z-28 electric baggage tractor, fleet number T-07: 3.2 m long, 1.5 m wide. Moulded panels over a steel
// chassis, open cab under a canopy with a windscreen, bench seat, wheel-arch flares, lamps, mirrors and a tow hitch.
export function tractorMesh() {
  const k = new Kit(), p = k.gloss, m = k.matte, WHITE = 0xf1f0ea, DARK = 0x23272a, SEAT = 0x2b3034, caps = { capA: true, capB: true };
  m.box(-0.66, 0.2, -1.5, 0.66, 0.42, 1.5, DARK);                                                       // chassis
  p.loft([rrZ(-0.6, 0.46, 0.6, 0.78, -1.63, 0.1), rrZ(-0.74, 0.42, 0.74, 0.9, -1.55, 0.12), rrZ(-0.74, 0.42, 0.74, 0.98, -0.95, 0.12), rrZ(-0.74, 0.42, 0.74, 1.02, -0.52, 0.1)], WHITE, caps);   // battery bonnet
  p.loft([rrZ(-0.74, 0.42, 0.74, 0.86, 0.92, 0.08), rrZ(-0.74, 0.42, 0.74, 0.9, 1.5, 0.1), rrZ(-0.62, 0.46, 0.62, 0.8, 1.62, 0.1)], WHITE, caps);                                                // rear deck
  p.box(-0.74, 0.42, -0.52, 0.74, 0.56, 0.92, WHITE); m.box(-0.64, 0.56, -0.5, 0.64, 0.572, 0.1, 0x2c3033);                                                                                     // floor and its mat
  for (let i = 0; i < 9; i++) m.box(-0.62, 0.572, -0.46 + i * 0.06, 0.62, 0.58, -0.43 + i * 0.06, 0x1d2023);
  for (const s of [-1, 1]) {
    p.loft([rrZ(s > 0 ? 0.65 : -0.75, 0.56, s > 0 ? 0.75 : -0.65, 0.82, -0.52, 0.04), rrZ(s > 0 ? 0.65 : -0.75, 0.56, s > 0 ? 0.75 : -0.65, 0.82, 0.92, 0.04)], WHITE, caps);                    // cab sills
    p.box(s * 0.742 - 0.004, 0.5, -1.5, s * 0.742 + 0.004, 0.56, 1.5, G.teal);                                                                                                                  // livery stripe
    for (let i = 0; i < 4; i++) m.box(s * 0.742 - 0.004, 0.62 + i * 0.045, -0.9, s * 0.742 + 0.004, 0.64 + i * 0.045, -0.62, DARK);                                                             // battery vents
    m.box(s * 0.742 - 0.004, 0.6, 1.05, s * 0.742 + 0.004, 0.76, 1.3, 0xd6d5cf); m.box(s * 0.746 - 0.004, 0.66, 1.25, s * 0.746 + 0.004, 0.7, 1.28, DARK);                                      // locker door and latch
    for (const z of [-0.95, 0.95]) { const x = s * 0.747, arc = Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return [Math.cos(a) * 0.38, 0.3 + Math.sin(a) * 0.38]; });   // wheel wells and flares
      for (let i = 0; i < 8; i++) { const A = [x, arc[i][1], z + arc[i][0]], B = [x, arc[i + 1][1], z + arc[i + 1][0]], O = [x, 0.3, z]; s > 0 ? m.tri(O, B, A, 0x121416) : m.tri(O, A, B, 0x121416);
        m.beam([s * 0.77, arc[i][1] + 0.012, z + arc[i][0] * 1.03], [s * 0.77, arc[i + 1][1] + 0.012, z + arc[i + 1][0] * 1.03], 0.08, 0.035, DARK); } }
    k.glow.loft([ringZ(s * 0.5, 0.72, -1.6, 0.085, 0.085, 12), ringZ(s * 0.5, 0.72, -1.645, 0.07, 0.07, 12)], G.lamp, { capB: true });                                                           // headlamps
    k.metal.loft([ringZ(s * 0.5, 0.72, -1.59, 0.1, 0.1, 12), ringZ(s * 0.5, 0.72, -1.628, 0.1, 0.1, 12)], 0x8e979d, {});
    k.glow.loft([ringZ(s * 0.5, 0.68, 1.6, 0.06, 0.06, 10), ringZ(s * 0.5, 0.68, 1.636, 0.05, 0.05, 10)], G.lampRed, { capB: true });                                                            // tail lamps
    k.glow.box(s * 0.36 - 0.035, 0.65, 1.615, s * 0.36 + 0.035, 0.71, 1.632, G.hi);                                                                                                              // indicators
    k.metal.cyl(s * 0.68, -0.5, 0.024, 1.0, 1.9, 0x30363a, 8).cyl(s * 0.68, 0.98, 0.024, 0.88, 1.9, 0x30363a, 8);                                                                                // canopy posts
    k.metal.beam([s * 0.7, 1.5, -0.5], [s * 0.86, 1.52, -0.53], 0.02, 0.02, 0x30363a); m.box(s * 0.89 - 0.06, 1.43, -0.56, s * 0.89 + 0.06, 1.61, -0.53, DARK);                                  // mirrors
    k.glass.box(s * 0.89 - 0.05, 1.44, -0.528, s * 0.89 + 0.05, 1.6, -0.524, 0x9fb4c0);
    k.metal.cyl(s * 0.6, 1.0, 0.016, 0.88, 1.04, 0x30363a, 6).cyl(s * 0.6, 1.46, 0.016, 0.88, 1.04, 0x30363a, 6).beam([s * 0.6, 1.04, 1.0], [s * 0.6, 1.04, 1.46], 0.03, 0.03, 0x30363a); // deck rail
    m.box(s * 0.75 - 0.05, 0.3, -0.2, s * 0.75 + 0.05, 0.34, 0.5, DARK);                                                                                                                         // step
  }
  k.metal.beam([-0.6, 1.04, 1.46], [0.6, 1.04, 1.46], 0.03, 0.03, 0x30363a);
  p.loft([rrZ(-0.78, 0.28, 0.78, 0.5, -1.71, 0.05), rrZ(-0.78, 0.28, 0.78, 0.5, -1.6, 0.05)], G.yellow, caps).loft([rrZ(-0.78, 0.28, 0.78, 0.48, 1.58, 0.05), rrZ(-0.78, 0.28, 0.78, 0.48, 1.68, 0.05)], G.yellow, caps); // bumpers
  for (let i = 0; i < 5; i++) m.box(-0.74 + i * 0.32, 0.3, -1.716, -0.6 + i * 0.32, 0.48, -1.708, 0x1d2023);
  m.box(-0.3, 0.54, -1.64, 0.3, 0.66, -1.615, DARK); for (let i = 0; i < 4; i++) k.metal.box(-0.28, 0.555 + i * 0.027, -1.646, 0.28, 0.565 + i * 0.027, -1.638, 0x6c757b);                       // grille
  m.box(-0.2, 0.36, 1.682, 0.2, 0.46, 1.69, 0xe9e7df);                                                                                                                                             // number plate
  m.loft([rrZ(-0.62, 0.98, 0.62, 1.2, -0.68, 0.06), rrZ(-0.62, 1.0, 0.62, 1.17, -0.46, 0.05)], DARK, caps);                                                                                        // dashboard
  k.glow.box(-0.13, 1.075, -0.459, 0.13, 1.135, -0.455, 0x3f8f86); m.beam([0, 1.05, -0.47], [0, 1.25, -0.19], 0.05, 0.05, DARK).beam([0.03, 1.2, -0.27], [0.2, 1.22, -0.25], 0.018, 0.018, DARK); // screen, column, stalk
  m.box(0.1, 0.58, -0.49, 0.2, 0.7, -0.46, 0x1d2023).box(-0.06, 0.58, -0.49, 0.04, 0.68, -0.46, 0x1d2023);                                                                                         // pedals
  m.beam([0.4, 0.58, 0.02], [0.4, 0.84, -0.1], 0.03, 0.03, DARK).box(0.38, 0.83, -0.13, 0.42, 0.88, -0.08, 0x9c2f26);                                                                              // parking brake
  m.box(-0.46, 0.5, 0.14, 0.46, 0.6, 0.8, DARK);                                                                                                                                                   // seat base
  m.loft([rrZ(-0.46, 0.58, 0.46, 0.7, 0.1, 0.05), rrZ(-0.5, 0.57, 0.5, 0.76, 0.2, 0.07), rrZ(-0.5, 0.57, 0.5, 0.74, 0.7, 0.07), rrZ(-0.48, 0.57, 0.48, 0.7, 0.8, 0.05)], SEAT, caps);              // cushion
  m.loft([rrY(-0.48, 0.67, 0.48, 0.83, 0.68, 0.05), rrY(-0.5, 0.69, 0.5, 0.87, 1.05, 0.07), rrY(-0.46, 0.73, 0.46, 0.87, 1.36, 0.06), rrY(-0.38, 0.76, 0.38, 0.85, 1.43, 0.04)], SEAT, caps);      // backrest
  m.box(-0.5, 0.9, 0.685, 0.5, 0.925, 0.692, G.teal);                                                                                                                                              // piping
  p.loft([rrY(-0.74, -0.62, 0.74, 1.08, 1.87, 0.1), rrY(-0.78, -0.66, 0.78, 1.12, 1.91, 0.12), rrY(-0.78, -0.66, 0.78, 1.12, 1.96, 0.12), rrY(-0.66, -0.54, 0.66, 1.0, 2.0, 0.12)], WHITE, { capA: 0xd9d8d2, capB: true }); // canopy
  k.metal.box(-0.68, 1.0, -0.515, 0.68, 1.035, -0.485, 0x30363a).box(-0.68, 1.84, -0.515, 0.68, 1.875, -0.485, 0x30363a);                                                                          // windscreen frame
  k.glass.quad([-0.66, 1.035, -0.5], [0.66, 1.035, -0.5], [0.66, 1.84, -0.5], [-0.66, 1.84, -0.5], 0xa9c2cc); k.glass.quad([0.66, 1.035, -0.5], [-0.66, 1.035, -0.5], [-0.66, 1.84, -0.5], [0.66, 1.84, -0.5], 0xa9c2cc);
  m.beam([-0.2, 1.05, -0.51], [0.25, 1.4, -0.51], 0.02, 0.012, 0x1d2023);                                                                                                                          // wiper
  k.metal.box(-0.09, 0.36, 1.6, 0.09, 0.52, 1.82, 0x30363a).cyl(0, 1.76, 0.02, 0.34, 0.6, 0x8e979d, 8);                                                                                            // hitch and pin
  const g = new Group(), bodyG = group(k), tex = lettering('T-07', { w: 256, h: 96, font: '700 76px system-ui, Arial, sans-serif', color: '#12303a' });
  plate(bodyG, tex, 0.44, 0.165, -0.745, 0.68, -1.22, -Math.PI / 2); plate(bodyG, tex, 0.44, 0.165, 0.745, 0.68, -1.22, Math.PI / 2);
  const wheels = [[-0.66, -0.95], [0.66, -0.95], [-0.66, 0.95], [0.66, 0.95]].map(([x, z]) => { const w = wheelNode(x, z, 0.3, 0.24); w.front = z < 0; g.add(w.steer); return w; });
  const rim = new Batch().loft([ringY(0, 0, 0, 0.19, 0.19, 16), ringY(0, 0.03, 0, 0.19, 0.19, 16), ringY(0, 0.03, 0, 0.155, 0.155, 16), ringY(0, 0, 0, 0.155, 0.155, 16), ringY(0, 0, 0, 0.19, 0.19, 16)], 0x1d2023, {});
  rim.box(-0.17, 0.004, -0.02, 0.17, 0.026, 0.02, 0x2a2e31).box(-0.02, 0.004, 0, 0.02, 0.026, 0.17, 0x2a2e31).loft([ringY(0, 0, 0, 0.05, 0.05, 10), ringY(0, 0.04, 0, 0.045, 0.045, 10)], 0x2a2e31, { capB: true });
  const hand = at(new Group(), 0, 1.26, -0.17); hand.rotation.x = -0.9; hand.add(part(rim));
  const beacon = part(new Batch().loft([ringY(0, 2.0, 0.3, 0.075, 0.075, 10), ringY(0, 2.09, 0.3, 0.07, 0.07, 10), ringY(0, 2.12, 0.3, 0.04, 0.04, 10)], G.hi, { capB: true }), materials.glow);
  bodyG.add(hand, beacon); g.add(bodyG); g.userData = { body: bodyG, wheels, hand: hand.children[0], beacon, triangles: bodyG.userData.triangles + wheels.reduce((a, w) => a + w.tris, 0) + 120 };
  return g;
}

// Covered baggage cart: 3.0 m long, 1.5 m wide, 1.85 m tall, on a 0.9 m drawbar. Tubular frame, moulded roof,
// side curtains rolled up under the eaves, mudguards over the wheels.
export function cartMesh(i) {
  const k = new Kit(), c = D.cart, w = c.width / 2, l = c.length / 2, STEEL = 0x7d868c;
  k.metal.box(-w, 0.42, -l, w, 0.5, l, STEEL); k.matte.box(-w + 0.03, 0.5, -l + 0.03, w - 0.03, 0.56, l - 0.03, 0x3b4247);
  for (const [x, z] of [[-w + 0.03, -l + 0.03], [w - 0.03, -l + 0.03], [-w + 0.03, l - 0.03], [w - 0.03, l - 0.03], [-w + 0.03, 0], [w - 0.03, 0]]) k.metal.cyl(x, z, 0.028, 0.5, 1.76, STEEL, 8);
  for (const s of [-1, 1]) { k.metal.beam([s * (w - 0.03), 1.1, -l + 0.03], [s * (w - 0.03), 1.1, l - 0.03], 0.03, 0.03, STEEL);                                    // side rail
    k.matte.loft([ringZ(s * (w - 0.01), 1.68, -l + 0.06, 0.055, 0.055, 8), ringZ(s * (w - 0.01), 1.68, l - 0.06, 0.055, 0.055, 8)], G.teal, { capA: true, capB: true });   // rolled side curtain
    for (const z of [-0.95, 0.95]) k.matte.box(s * 0.6 - 0.11, 0.455, z - 0.27, s * 0.6 + 0.11, 0.475, z + 0.27, 0x24282b); }                                           // mudguards
  k.gloss.loft([rrY(-w - 0.02, -l - 0.02, w + 0.02, l + 0.02, 1.74, 0.08), rrY(-w - 0.04, -l - 0.04, w + 0.04, l + 0.04, 1.78, 0.1), rrY(-w - 0.04, -l - 0.04, w + 0.04, l + 0.04, c.height - 0.03, 0.1), rrY(-w + 0.1, -l + 0.1, w - 0.1, l - 0.1, c.height, 0.1)], 0xf1f0ea, { capA: 0xd9d8d2, capB: true });
  k.matte.box(-w + 0.04, 1.2, -l + 0.01, w - 0.04, 1.74, -l + 0.03, G.teal).box(-w + 0.04, 1.2, l - 0.03, w - 0.04, 1.74, l - 0.01, G.teal);   // end curtains
  const bags = [0x1f3b5c, 0x6b4a2f, 0xa23a2e, 0x2b2f33, 0x2f6b4a, 0x77808a, 0x8a2f5a, 0xc9a64a];
  for (let n = 0; n < 9; n++) { const r = (n * 37 + i * 53) % 17 / 17, col = bags[(n * 3 + i * 5) % 8], row = n % 2, z0 = -l + 0.12 + Math.floor(n / 2) * 0.57, x0 = row ? 0.03 : -w + 0.08, h = 0.34 + r * 0.42;
    if (n === 8 && i === 1) continue;
    k.matte.loft([rrY(x0 + 0.02, z0 + 0.02, x0 + 0.6, z0 + 0.46, 0.56, 0.05, 2), rrY(x0, z0, x0 + 0.62, z0 + 0.48, 0.6, 0.06, 2), rrY(x0, z0, x0 + 0.62, z0 + 0.48, 0.52 + h, 0.06, 2), rrY(x0 + 0.03, z0 + 0.03, x0 + 0.59, z0 + 0.45, 0.56 + h, 0.05, 2)], col, { capB: true });
    k.matte.box(x0 + 0.24, 0.56 + h, z0 + 0.2, x0 + 0.38, 0.6 + h, z0 + 0.28, 0x1d2023);
    if (r > 0.45) body(k.matte, x0 + 0.04, 0.56 + h, z0 + 0.04, x0 + 0.56, 0.56 + h + 0.26, z0 + 0.44, 0.03, bags[(n * 5 + i) % 8]); }
  k.metal.box(-0.035, 0.38, -l - 0.9, 0.035, 0.45, -l, 0x30363a); k.gloss.box(-0.09, 0.36, -l - 0.92, 0.09, 0.48, -l - 0.78, G.yellow);
  k.glow.box(-w, 0.44, l, -w + 0.22, 0.49, l + 0.012, G.lampRed).box(w - 0.22, 0.44, l, w, 0.49, l + 0.012, G.lampRed);
  const g = new Group(), bodyG = group(k), wheels = [[-0.6, -0.95], [0.6, -0.95], [-0.6, 0.95], [0.6, 0.95]].map(([x, z]) => { const n = wheelNode(x, z, 0.22, 0.16); g.add(n.steer); return n; });
  g.add(bodyG); g.userData = { body: bodyG, wheels, triangles: bodyG.userData.triangles + wheels.reduce((a, n) => a + n.tris, 0) }; return g;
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

// The player's ramp agent with moving joints. Angles are about each joint's sideways axis: positive swings forward.
export function rigMesh() {
  const shirt = G.navy, root = new Group(), pelvis = at(new Group(), 0, 0.92, 0), torso = new Group(); root.add(pelvis); pelvis.add(torso);
  const tb = new Batch();
  tb.loft([ringY(0, -0.04, 0, 0.19, 0.125, 12), ringY(0, 0.2, 0, 0.17, 0.11, 12), ringY(0, 0.44, 0, 0.2, 0.12, 12), ringY(0, 0.55, 0, 0.17, 0.1, 12), ringY(0, 0.58, 0, 0.06, 0.06, 12)], (r) => r === 0 ? 0x1b2532 : shirt, { capA: 0x1b2532 });
  tb.loft([ringY(0, 0.56, 0, 0.055, 0.055, 8), ringY(0, 0.64, -0.005, 0.085, 0.095, 8), ringY(0, 0.74, -0.005, 0.1, 0.11, 8), ringY(0, 0.82, 0, 0.085, 0.095, 8), ringY(0, 0.86, 0, 0.03, 0.035, 8)], G.skin, { capB: true });
  tb.loft([ringY(0, 0.78, 0.01, 0.103, 0.113, 8), ringY(0, 0.84, 0.005, 0.09, 0.1, 8), ringY(0, 0.875, 0, 0.035, 0.04, 8)], 0x1b1a18, { capB: true });
  torso.add(part(tb));
  const v = new Kit(), o = v.matte;
  o.loft([ringY(0, 0.04, 0, 0.2, 0.13, 12), ringY(0, 0.2, 0, 0.185, 0.125, 12), ringY(0, 0.44, 0, 0.215, 0.135, 12), ringY(0, 0.54, 0, 0.18, 0.115, 12)], G.hi, {});
  v.metal.loft([ringY(0, 0.12, 0, 0.199, 0.132, 12), ringY(0, 0.17, 0, 0.193, 0.13, 12)], G.silver, {}).loft([ringY(0, 0.32, 0, 0.203, 0.132, 12), ringY(0, 0.37, 0, 0.21, 0.135, 12)], G.silver, {});
  o.box(-0.125, 0.68, -0.04, -0.095, 0.78, 0.04, G.hi).box(0.095, 0.68, -0.04, 0.125, 0.78, 0.04, G.hi).box(-0.11, 0.86, -0.012, 0.11, 0.88, 0.012, 0x24282b).box(0.12, 0.38, -0.12, 0.18, 0.48, -0.08, 0x24282b);
  const vest = new Group(); for (const m of v.meshes(moving, { auto: true })) vest.add(m); vest.visible = false; torso.add(vest);
  const limb = (parent, x, y, upper, lower) => { const a = at(new Group(), x, y, 0), b = at(new Group(), 0, upper.len, 0); a.add(part(upper.b), b); b.add(part(lower)); parent.add(a); return [a, b]; };
  const thigh = () => ({ len: -0.44, b: new Batch().loft([ringY(0, 0.02, 0, 0.11, 0.115, 8), ringY(0, -0.44, 0, 0.085, 0.09, 8)], 0x1b2532, { capA: true, capB: true }) });
  const shin = () => new Batch().loft([ringY(0, 0.02, 0, 0.085, 0.09, 8), ringY(0, -0.4, 0, 0.07, 0.075, 8)], 0x1b2532, { capA: true }).box(-0.06, -0.48, -0.17, 0.06, -0.39, 0.09, 0x15181a);
  const upper = () => ({ len: -0.3, b: new Batch().loft([ringY(0, 0.03, 0, 0.062, 0.066, 6), ringY(0, -0.3, 0, 0.052, 0.056, 6)], shirt, { capA: true, capB: true }) });
  const fore = () => new Batch().loft([ringY(0, 0.02, 0, 0.052, 0.056, 6), ringY(0, -0.24, 0, 0.046, 0.05, 6), ringY(0, -0.245, 0, 0.042, 0.046, 6), ringY(0, -0.34, 0, 0.04, 0.05, 6)], (r) => r < 2 ? shirt : G.skin, { capA: true, capB: true });
  const [hipL, kneeL] = limb(pelvis, -0.1, 0, thigh(), shin()), [hipR, kneeR] = limb(pelvis, 0.1, 0, thigh(), shin());
  const [armL, elbL] = limb(torso, -0.255, 0.5, upper(), fore()), [armR, elbR] = limb(torso, 0.255, 0.5, upper(), fore());
  root.traverse(m => { if (m.isMesh) m.castShadow = true; });
  root.userData = { vest, pelvis, torso, hipL, hipR, kneeL, kneeR, armL, armR, elbL, elbR, phase: 0, amp: 0, triangles: 700 };
  return root;
}
const LEG = 0.92, mix = (a, b, t) => a + (b - a) * t;
// Pose the rig. moved: metres walked this frame. run: 0 to 1. seat: 0 standing to 1 seated. lean: sideways, brace: forward.
export function poseRig(rig, { moved = 0, run = 0, seat = 0, lean = 0, brace = 0, steer = 0, time = 0, dt = 0.016 }) {
  const u = rig.userData, speed = moved / Math.max(dt, 1e-4), want = speed < 0.1 ? 0 : mix(0.4, 0.66, run) * Math.min(1, speed / 1.2);
  u.amp += (want - u.amp) * Math.min(1, dt * 10);
  const A = u.amp, sA = Math.sin(A), TAU = 2 * Math.PI;
  // A planted foot moves back under the body exactly as fast as the body moves forward, so it cannot slide:
  // one half cycle of phase covers the ground one stance sweeps, 2 x leg length x sin(amplitude).
  if (sA > 0.02) u.phase = (u.phase + moved / (2 * LEG * sA) * Math.PI) % TAU;
  const leg = p => { p = (p % TAU + TAU) % TAU; if (p < Math.PI) return [Math.asin(sA * (1 - 2 * p / Math.PI)), 0, true]; const t = (p - Math.PI) / Math.PI; return [Math.asin(-sA * Math.cos(Math.PI * t)), -(A * 2.4) * Math.sin(Math.PI * t), false]; };
  const [hl, kl, sl] = leg(u.phase), [hr, kr] = leg(u.phase + Math.PI), stance = sl ? hl : hr, k = 1 - seat, c = Math.cos(u.phase), breathe = Math.sin(time * 1.6) * 0.012;
  const set = (j, walk, sit) => { j.rotation.x = mix(walk, sit, seat); };
  set(u.hipL, hl, 1.8); set(u.hipR, hr, 1.8); set(u.kneeL, kl, -1.55); set(u.kneeR, kr, -1.55);
  set(u.armL, -A * 0.8 * c + breathe, 1.02 + brace * 0.08); set(u.armR, A * 0.8 * c - breathe, 1.02 + brace * 0.08);
  set(u.elbL, 0.12 + A * 0.7 - A * 0.3 * c, 0.62 - steer * 0.22); set(u.elbR, 0.12 + A * 0.7 + A * 0.3 * c, 0.62 + steer * 0.22);
  u.armL.rotation.z = 0.2 * seat; u.armR.rotation.z = -0.2 * seat;
  u.pelvis.position.y = mix(LEG * Math.cos(stance), 0.92, seat);
  u.torso.rotation.x = mix(-A * 0.12 * (1 + run), -0.12 - brace * 0.16, seat); u.torso.rotation.z = mix(0, -lean * 0.14, seat); u.torso.rotation.y = k * A * 0.12 * c;
}
