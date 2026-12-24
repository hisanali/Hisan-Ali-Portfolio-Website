// Vehicles and people, built to the design sheets. Each is a small group of meshes in its own local frame:
// front toward -Z, centre on the ground.
import { Group, PlaneGeometry, Mesh, MeshBasicMaterial } from 'three';
import { Kit, Batch, G, ringY } from './batch.js';
import { materials, lettering } from './materials.js';
import D from '../data/a01.json' with { type: 'json' };

const moving = { ...materials, matte: materials.soft };
const group = kit => { const g = new Group(); for (const m of kit.meshes(moving, { auto: true })) g.add(m); g.userData.triangles = kit.triangles; return g; };
const plate = (g, tex, w, h, x, y, z, ry) => { if (!tex) return; const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };
const part = (batch, mat = materials.soft) => { const m = batch.mesh(mat); m.matrixAutoUpdate = true; return m; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
// a road wheel on its own pivots: `steer` turns about the upright, `spin` rolls
function wheelNode(x, z, r, w) { const b = new Batch().wheel(0, 0, 0, r, w); for (const k of [-1, 1]) b.box(k * (w / 2 + 0.014) - 0.004, -r * 0.42, -0.03, k * (w / 2 + 0.014) + 0.004, r * 0.42, 0.03, 0x5b6368);
  const spin = part(b), steer = at(new Group(), x, r, z); steer.add(spin); return { steer, spin, r, tris: b.triangles }; }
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
  k.matte.beam([0, 1.02, -0.5], [0, 1.24, -0.2], 0.05, 0.05, 0x24282b);
  body(k.matte, -0.5, 0.56, 0.1, 0.5, 0.74, 0.8, 0.04, G.teal); body(k.matte, -0.5, 0.74, 0.68, 0.5, 1.42, 0.84, 0.03, G.teal);  // seat
  for (const [x, z] of [[-0.69, -0.5], [0.65, -0.5], [-0.69, 0.96], [0.65, 0.96]]) k.metal.box(x, 0.9, z, x + 0.04, 1.9, z + 0.04, 0x30363a);
  body(p, -0.76, 1.9, -0.62, 0.76, 1.98, 1.1, 0.06, WHITE); p.box(-0.72, 1.86, -0.58, 0.72, 1.9, 1.06, 0xd9d8d2);
  k.metal.box(-0.07, 0.4, 1.6, 0.07, 0.5, 1.84, 0x30363a);                                            // hitch
  for (const [x, z] of [[-0.66, -0.95], [0.66, -0.95], [-0.66, 0.95], [0.66, 0.95]]) p.box(x - 0.14, 0.62, z - 0.36, x + 0.14, 0.66, z + 0.36, 0x24282b);
  p.box(-0.745, 0.5, -1.5, -0.74, 0.56, 1.5, G.teal).box(0.74, 0.5, -1.5, 0.745, 0.56, 1.5, G.teal);      // livery stripe
  const g = new Group(), bodyG = group(k), tex = lettering('T-07', { w: 256, h: 96, font: '700 76px system-ui, Arial, sans-serif', color: '#12303a' });
  plate(bodyG, tex, 0.52, 0.2, -0.752, 0.78, -1.05, -Math.PI / 2); plate(bodyG, tex, 0.52, 0.2, 0.752, 0.78, -1.05, Math.PI / 2);
  const wheels = [[-0.66, -0.95], [0.66, -0.95], [-0.66, 0.95], [0.66, 0.95]].map(([x, z]) => { const w = wheelNode(x, z, 0.3, 0.24); w.front = z < 0; g.add(w.steer); return w; });
  const hand = at(new Group(), 0, 1.26, -0.17); hand.rotation.x = -0.9; hand.add(part(new Batch().loft([ringY(0, 0, 0, 0.19, 0.19, 12), ringY(0, 0.035, 0, 0.19, 0.19, 12)], 0x1d2023, { capA: true, capB: true }).box(-0.17, 0.036, -0.02, 0.17, 0.042, 0.02, 0x8e979d)));
  const beacon = part(new Batch().loft([ringY(0, 1.98, 0.3, 0.09, 0.09, 8), ringY(0, 2.1, 0.3, 0.07, 0.07, 8)], G.hi, { capB: true }), materials.glow);
  bodyG.add(hand, beacon); g.add(bodyG); g.userData = { body: bodyG, wheels, hand: hand.children[0], beacon, triangles: bodyG.userData.triangles + wheels.reduce((a, w) => a + w.tris, 0) + 60 };
  return g;
}

// Covered baggage cart: 3.0 m long, 1.5 m wide, 1.85 m tall, on a 0.9 m drawbar.
export function cartMesh(i) {
  const k = new Kit(), c = D.cart, w = c.width / 2, l = c.length / 2;
  k.metal.box(-w, 0.42, -l, w, 0.5, l, 0x7d868c); k.matte.box(-w + 0.03, 0.5, -l + 0.03, w - 0.03, 0.56, l - 0.03, 0x3b4247);
  for (const [x, z] of [[-w, -l], [w - 0.05, -l], [-w, l - 0.05], [w - 0.05, l - 0.05], [-w, -0.025], [w - 0.05, -0.025]]) k.metal.box(x, 0.5, z, x + 0.05, 1.74, z + 0.05, 0x7d868c);
  body(k.gloss, -w - 0.03, 1.74, -l - 0.03, w + 0.03, c.height, l + 0.03, 0.08, 0xf1f0ea);
  k.matte.box(-w + 0.02, 1.2, -l, w - 0.02, 1.74, -l + 0.02, G.teal).box(-w + 0.02, 1.2, l - 0.02, w - 0.02, 1.74, l, G.teal);   // rolled end curtains
  const bags = [0x1f3b5c, 0x6b4a2f, 0xa23a2e, 0x2b2f33, 0x2f6b4a, 0x77808a, 0x8a2f5a, 0xc9a64a];
  for (let n = 0; n < 9; n++) { const r = (n * 37 + i * 53) % 17 / 17, col = bags[(n * 3 + i * 5) % 8], row = n % 2, z0 = -l + 0.12 + Math.floor(n / 2) * 0.57, x0 = row ? 0.03 : -w + 0.08, h = 0.34 + r * 0.42;
    if (n === 8 && i === 1) continue; body(k.matte, x0, 0.56, z0, x0 + 0.62, 0.56 + h, z0 + 0.48, 0.03, col); k.matte.box(x0 + 0.24, 0.56 + h, z0 + 0.2, x0 + 0.38, 0.6 + h, z0 + 0.28, 0x1d2023);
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
