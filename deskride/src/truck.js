// The truck. Built in code, in the vehicle's own frame (x forward, y up, z right, floor at 0), 17 cm bumper to bumper.
// Anything that moves is placed each frame from the bodies and link ends in physics.js, so what you see is what is simulated.
import { AdditiveBlending, BufferAttribute, CanvasTexture, Color, Group, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, Quaternion, SpotLight, TorusGeometry, Vector3, Vector4 } from 'three';
import { Bin, crown, cyl, deform, lathe, merge, mirrorZ, plate, rbox, ring, rod, tube } from './kit.js';
import { PHONE, surface, U } from './gfx.js';
const { PI, sin, cos, abs, hypot, atan2, max, min } = Math, H = PI / 2;

export function materials() {
  const under = '(1.-.62*smoothstep(3.25,1.5,abs(vL.z))*smoothstep(6.6,5.2,vL.y))';
  const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, ...o });
  const flake = 'rough=.36+.07*vn(q.xy*40.+q.z*13.);';
  return {
    paint: S('paint', 0xf0560c, 0.38, 0, { shade: under, color: flake + 'col*=.97+.06*h21(floor((q.xy+q.zz)*260.));' }, { clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 1.1 }),
    black: S('black plastic', 0x17181a, 0.72, 0, { shade: under, bump: 'vn(q.xz*52.+q.y*47.)*.0024' }),
    gloss: S('gloss black', 0x0c0d0e, 0.22, 0, { shade: under }),
    frame: S('frame', 0x1c1d1f, 0.45, 0.55, { shade: under }),
    steel: S('steel', 0xb4b7ba, 0.32, 1, { shade: '.8' }), dark: S('dark steel', 0x55585c, 0.42, 1, { shade: '.75' }), gold: S('shaft', 0xd9b36a, 0.22, 1, { shade: '.85' }),
    housing: S('axle', 0x202224, 0.5, 0.35, { shade: '.72', bump: 'vn(q.xz*40.+q.y*31.)*.002' }), orange: S('orange metal', 0xea5a10, 0.34, 0.35, { shade: '.85' }), rubber: S('hose', 0x101112, 0.85, 0, { shade: '.7' }),
    seat: S('seat', 0x1b1b1d, 0.88, 0, { shade: '.8', bump: 'sin(q.z*30.)*.006' }), trim: S('trim', 0x2a2b2d, 0.8, 0, { shade: '.75' }),
    glass: Object.assign(new MeshStandardMaterial({ name: 'glass', color: 0x2c3331, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.27, envMapIntensity: 1.5, depthWrite: false })), lens: Object.assign(new MeshStandardMaterial({ name: 'lens', color: 0xffffff, roughness: 0.03, transparent: true, opacity: 0.2, envMapIntensity: 1.8, depthWrite: false })),
    head: new MeshStandardMaterial({ name: 'headlamp', color: 0xdfe4e8, roughness: 0.18, metalness: 0.6, emissive: 0xffe9c8, emissiveIntensity: 0 }), pod: new MeshStandardMaterial({ name: 'roof lamps', color: 0xd8dde0, roughness: 0.2, metalness: 0.5, emissive: 0xfff2dc, emissiveIntensity: 0 }), tail: new MeshStandardMaterial({ name: 'tail lamp', color: 0x9d120a, roughness: 0.25, emissive: 0xff1a08, emissiveIntensity: 0.05 }), amber: new MeshStandardMaterial({ name: 'indicator', color: 0xe07a10, roughness: 0.25, emissive: 0xff8a10, emissiveIntensity: 0.05 }), back: new MeshStandardMaterial({ name: 'reverse lamp', color: 0xe6e6e2, roughness: 0.25, emissive: 0xffffff, emissiveIntensity: 0 }),
  };
}
export const bolt = (r = 0.075, h = 0.07) => merge([cyl(r * 1.45, h * 0.35, 14), cyl(r, h, 6).translate(0, h * 0.5, 0)]);

function wheelParts(m) {
  // tyre: carcass, then lugs in four staggered rows, the outer ones wrapping over the shoulder
  const prof = [[1.42, -0.8], [1.5, -0.93], [1.78, -1.0], [2.12, -0.985], [2.32, -0.93], [2.43, -0.8], [2.47, -0.42], [2.475, 0], [2.47, 0.42], [2.43, 0.8], [2.32, 0.93], [2.12, 0.985], [1.78, 1.0], [1.5, 0.93], [1.42, 0.8]];
  const parts = [lathe(prof, PHONE ? 60 : 84).rotateX(H)], n = 26, lug = (w, h, d, r, z, a, tw, lean = 0) => { const g = rbox(w, h, d, 0.045); g.rotateY(tw); g.rotateX(lean); g.translate(0, r, z); g.rotateZ(a); parts.push(g); };
  for (let i = 0; i < n; i++) { const a = i / n * PI * 2, o = PI / n;
    lug(0.4, 0.22, 0.46, 2.505, -0.23, a, 0.42); lug(0.4, 0.22, 0.46, 2.505, 0.23, a + o, 0.42);
    for (const s of [-1, 1]) { const b = a + (s > 0 ? 0 : o), l = i % 2; lug(0.36, 0.24, l ? 0.5 : 0.4, 2.43, s * (l ? 0.76 : 0.7), b + o * 0.55, -0.25 * s, s * 0.3); lug(0.3, l ? 0.46 : 0.3, 0.13, l ? 2.17 : 2.22, s * 0.965, b + o * 0.55, 0, s * -0.14); } }
  for (const s of [-1, 1]) { const t = new TorusGeometry(1.74, 0.025, 6, 60); t.translate(0, 0, s * 1.0); parts.push(t); }
  const tyre = merge(parts), b = new Bin();
  // rim: dished barrel, six split spokes, bolted beadlock ring; +z is outboard
  b.add(m.gloss, lathe([[1.36, -0.88], [1.46, -0.84], [1.46, -0.76], [1.33, -0.66], [1.27, -0.2], [1.27, 0.42], [1.36, 0.72], [1.42, 0.8]].reverse(), 40).rotateX(H)); b.add(m.gloss, lathe([[1.36, -0.88], [1.46, -0.84], [1.46, -0.76], [1.33, -0.66], [1.27, -0.2], [1.27, 0.42], [1.36, 0.72], [1.42, 0.8]].map(([r, z]) => [r - 0.03, z]), 40).rotateX(H));
  const holes = []; for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6, P = (r, d) => [cos(a + d) * r, sin(a + d) * r]; holes.push([P(0.62, -0.24), P(0.62, 0.24), P(0.9, 0.36), P(1.17, 0.36), P(1.21, 0), P(1.17, -0.36), P(0.9, -0.36)]); }
  b.add(m.gloss, plate(ring(1.33, 48), 0.2, 0.05, holes), 0, 0, 0.42);
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; b.add(m.dark, rbox(0.62, 0.05, 0.1, 0.02), cos(a) * 0.86, sin(a) * 0.86, 0.535, 0, 0, a); }
  b.add(m.steel, lathe([[1.3, 0.76], [1.3, 0.86], [1.34, 0.9], [1.6, 0.9], [1.64, 0.86], [1.64, 0.8], [1.5, 0.76]].reverse(), 56).rotateX(H));
  for (let i = 0; i < 16; i++) { const a = (i + 0.5) / 16 * PI * 2; b.add(m.dark, bolt(0.055, 0.07).rotateX(H), cos(a) * 1.47, sin(a) * 1.47, 0.9); }
  b.add(m.orange, lathe([[0.001, 0.62], [0.22, 0.62], [0.3, 0.58], [0.34, 0.48], [0.38, 0.4]].reverse(), 24).rotateX(H)); b.add(m.dark, cyl(0.17, 0.16, 6).rotateX(H), 0, 0, 0.66); b.add(m.steel, cyl(0.07, 0.24, 10).rotateX(H), 0, 0, 0.7);
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6; b.add(m.dark, bolt(0.05, 0.06).rotateX(H), cos(a) * 0.47, sin(a) * 0.47, 0.52); }
  b.add(m.dark, plate(ring(1.0, 40), 0.05, 0.01, [ring(0.42, 20), ...Array.from({ length: 12 }, (_, i) => ring(0.055, 8).map(([x, y]) => [x + cos(i / 12 * PI * 2) * 0.72, y + sin(i / 12 * PI * 2) * 0.72]))]), 0, 0, -0.25);
  return { tyre, rim: b };
}

export class Truck {
  constructor(scene, phys) {
    this.phys = phys; const G = this.G = phys.G, m = this.m = this.materials(); this.root = new Group(); scene.add(this.root); this.lit = false; this.glow = 0; this.extra = {}; this.beam = 210;
    this.chassis = new Group(); this.body = new Group(); this.body.position.set(-G.cg[0], -G.cg[1], -G.cg[2]); this.chassis.add(this.body); this.root.add(this.chassis);
    this.buildBody(m); this.buildFrame(m); this.buildAxles(m); this.buildWheels(m); this.buildLinks(m); this.buildLights(m); this.sync(0);
  }
  materials() { return materials(); }
  wheelParts(m) { return wheelParts(m); }
  get lamps() { return { flares: [[7.98, 5.74, 2.12, 3.6], [8.7, 5.18, 1.5, 2]], at: [8.4, 5.7, 2.1], to: [36, 0.5, 4.2] }; }
  buildBody(m) {
    const b = new Bin(), P = m.paint, K = m.black, belt = 6.74;
    // ---- flat side panels with real gaps between them: fender, door, bed side
    const arch = s => [[2.4, 4.5], [2.78, 5.22], [3.86, 6.02], [6.74, 6.02], [7.62, 5.22]].map(([x, y]) => [x * s, y]);
    const fender = [[7.76, 5.22], [7.74, 6.1], [7.5, 6.44], [2.4, 6.72], ...arch(1)], bed = [[-1.9, belt], [-1.9, 3.95], [-2.18, 3.95], ...arch(-1).slice(1), [-7.72, 5.22], [-7.74, 6.5], [-7.5, 6.72]];
    const door = [[2.3, 6.7], [2.3, 4.34], [2.08, 3.95], [-1.7, 3.95], [-1.8, 4.05], [-1.8, belt]];
    b.pair(s => { for (const [k, z] of [[fender, 3.12], [door, 3.14], [bed, 3.12]]) b.add(P, plate(k, 0.2, 0.055), 0, 0, s * z);
      b.add(K, rbox(4.9, 2.4, 0.1, 0.02, 1), 0.15, 5.4, s * 2.98); // the dark behind the gaps
      b.add(P, plate([[2.0, 4.5], [1.7, 4.36], [-1.4, 4.36], [-1.55, 4.5], [-1.55, 5.5], [1.6, 5.5]], 0.07, 0.03), 0, 0.12, s * 3.235); // pressed panel in the door
      // flares: a stepped band round each arch
      for (const e of [1, -1]) { const inn = [[2.16, 3.98], [2.62, 5.3], [3.8, 6.16], [6.8, 6.16], [7.8, 5.26]], out = [[7.98, 5.5], [6.94, 6.44], [3.68, 6.44], [2.36, 5.5], [1.92, 4.0]], pts = [...inn, ...out].map(([x, y]) => [x * e, y]); if (e < 0) pts.reverse(); b.add(K, plate(pts, 1.02, 0.09), 0, 0, s * 3.66);
        for (const [x, y] of [[2.42, 5.0], [3.2, 5.95], [4.5, 6.3], [6.1, 6.3], [7.3, 5.88]]) b.add(m.dark, bolt(0.05, 0.05).rotateX(s * H), x * e, y, s * 4.17); }
      // greenhouse side: leans in towards the roof, with a real window opening
      const lean = 0.2, g = plate([[2.28, 0], [1.42, 2.28], [-1.72, 2.34], [-1.8, 0]], 0.18, 0.05, [[[1.84, 0.24], [1.18, 2.0], [0.02, 2.04], [0.02, 0.22]], [[-0.2, 0.22], [-0.2, 2.04], [-1.42, 2.06], [-1.5, 0.22]]]); b.add(P, g, 0, belt - 0.02, s * 3.1, -s * lean);
      b.add(m.glass, plate([[1.9, 0.18], [1.2, 2.06], [-1.5, 2.1], [-1.56, 0.18]], 0.04, 0), 0, belt - 0.02, s * 3.07, -s * lean);
      b.add(K, rbox(4.0, 0.07, 0.07, 0.025), 0.2, belt + 0.02, s * 3.2); // waist seal
    });
    // ---- bonnet, cowl, roof
    b.add(P, crown(rbox(5.02, 0.36, 5.86, 0.14, 7), (x, z) => 0.13 * (1 - (z / 2.95) ** 2) + 0.03 * (1 - (x / 2.5) ** 2)), 4.93, 6.5, 0, 0, 0, -0.056);
    b.add(P, crown(rbox(3.9, 0.3, 2.7, 0.13, 5), (x, z) => 0.05 * (1 - (z / 1.35) ** 2)), 4.6, 6.74, 0, 0, 0, -0.066); b.add(K, rbox(1.5, 0.08, 1.7, 0.03), 4.9, 6.92, 0, 0, 0, -0.066); for (let i = 0; i < 6; i++) b.add(m.gloss, rbox(0.1, 0.09, 1.5, 0.03, 1), 4.33 + i * 0.23, 6.985 - (i - 2.5) * 0.015, 0, 0, 0, 0.5);
    b.add(K, rbox(0.55, 0.2, 5.7, 0.08), 2.28, 6.72, 0); 
    b.add(P, crown(rbox(3.42, 0.3, 5.12, 0.13, 7), (x, z) => 0.1 * (1 - (z / 2.56) ** 2) + 0.04 * (1 - (x / 1.7) ** 2)), -0.16, 9.1, 0);
    // windscreen and rear window, each a frame with glass set in
    { const L = hypot(0.9, 2.3), a = atan2(0.9, 2.3), W0 = 3.0, W1 = 2.58, k = [[-W0, 0], [W0, 0], [W1, L], [-W1, L]], h = [[-W0 + 0.34, 0.26], [W0 - 0.34, 0.26], [W1 - 0.27, L - 0.3], [-W1 + 0.27, L - 0.3]], f = (g, d) => g.rotateY(H).translate(d, 0, 0).rotateZ(a).translate(2.3, belt, 0); b.add(P, f(plate(k, 0.18, 0.05, [h]), 0)); b.add(m.glass, f(plate(h.map(([x, y]) => [x * 1.02, y]), 0.04, 0), -0.02)); b.add(m.gloss, f(plate(h, 0.05, 0.01, [h.map(([x, y]) => [x * 0.955, L / 2 + (y - L / 2) * 0.9])]), 0.06)); }
    { const r = [[-3.0, 3.98], [3.0, 3.98], [3.0, belt], [2.58, 9.02], [-2.58, 9.02], [-3.0, belt]], h = [[-2.3, 7.0], [2.3, 7.0], [2.1, 8.6], [-2.1, 8.6]]; b.add(P, plate(r, 0.16, 0.05, [h]).rotateY(H), -1.8, 0, 0); b.add(m.glass, plate(h.map(([x, y]) => [x * 1.03, y]), 0.03, 0).rotateY(H), -1.8, 0, 0); }
    // ---- nose: recessed slotted grille between round lamps
    b.add(K, rbox(0.3, 1.24, 5.9, 0.1), 7.52, 5.72, 0); b.add(P, plate([[-2.96, 6.36], [-2.96, 5.2], [-2.6, 5.08], [2.6, 5.08], [2.96, 5.2], [2.96, 6.36]], 0.16, 0.05, [[[-1.38, 5.32], [1.38, 5.32], [1.38, 6.14], [-1.38, 6.14]], ring(0.56, 28).map(([x, y]) => [x + 2.12, y + 5.74]), ring(0.56, 28).map(([x, y]) => [x - 2.12, y + 5.74])]).rotateY(H), 7.72, 0, 0);
    for (let i = 0; i < 9; i++) b.add(m.gloss, rbox(0.12, 0.84, 0.12, 0.04), 7.7, 5.73, (i - 4) * 0.31); b.add(m.orange, rbox(0.06, 0.16, 1.1, 0.03), 7.8, 5.73, 0);
    b.pair(s => { const z = s * 2.12, y = 5.74; b.add(m.gloss, lathe([[0.42, -0.12], [0.56, 0.02], [0.6, 0.1], [0.53, 0.12], [0.49, 0.05]], 32).rotateZ(-H), 7.76, y, z); b.add(m.head, lathe([[0.001, -0.2], [0.16, -0.18], [0.36, -0.08], [0.49, 0.04]], 32).rotateZ(-H), 7.76, y, z); b.add(m.head, cyl(0.1, 0.16, 14).rotateZ(H), 7.68, y, z); b.add(m.lens, lathe([[0.5, 0.05], [0.38, 0.12], [0.2, 0.16], [0.001, 0.175]], 32).rotateZ(-H), 7.76, y, z); b.add(m.amber, rbox(0.12, 0.2, 0.42, 0.05), 7.76, 5.23, s * 2.62); });
    // ---- bed: tub, tailgate, lamps
    b.add(K, rbox(5.7, 0.16, 4.6, 0.05), -4.75, 5.98, 0); b.pair(s => b.add(K, rbox(5.6, 0.2, 0.34, 0.08), -4.75, 6.72, s * 3.02)); b.add(P, rbox(0.2, 1.5, 5.3, 0.07), -7.66, 5.96, 0); b.add(P, rbox(0.1, 0.72, 3.9, 0.04), -7.77, 5.98, 0); b.add(K, rbox(0.1, 0.2, 0.9, 0.05), -7.8, 6.5, 0);
    b.pair(s => { b.add(K, rbox(0.26, 1.02, 0.5, 0.07), -7.68, 6.02, s * 2.92); b.add(m.tail, rbox(0.12, 0.48, 0.34, 0.05), -7.83, 6.2, s * 2.92); b.add(m.back, rbox(0.12, 0.22, 0.34, 0.05), -7.83, 5.76, s * 2.92); });
    b.build(this.body);
  }
  buildFrame(m) {
    const G = this.G, b = new Bin(), F = m.frame, K = m.black;
    b.add(K, rbox(4.1, 0.24, 5.6, 0.06), 0.1, 4.78, 0); b.add(K, rbox(4.6, 0.2, 2.0, 0.06), -2.3, 4.78, 0); /* narrow between the wheels, which need the room */ b.add(K, rbox(4.8, 0.9, 1.9, 0.1), 4.95, 5.85, 0); // floor, and the bay under the bonnet
    b.pair(s => { b.add(F, rbox(15.2, 0.5, 0.25, 0.05), 0.15, 4.38, s * 1.06); b.add(K, tube([[2.35, 4.1, s * 2.6], [2.15, 3.78, s * 3.3], [1.5, 3.72, s * 3.42], [-1.4, 3.72, s * 3.42], [-1.95, 3.78, s * 3.3], [-2.15, 4.1, s * 2.6]], 0.17, 10, 5)); for (const x of [1.3, 0, -1.3]) b.add(F, rod([x, 3.75, s * 3.3], [x, 4.3, s * 1.2], 0.11));
      for (const e of [1, -1]) { b.add(F, plate([[4.0, 4.2], [4.75, 4.2], [4.66, 5.95], [4.06, 5.95]].map(([x, y]) => [x * e, y]).sort((a, c) => 0), 0.12, 0.03, [ring(0.12, 10).map(([x, y]) => [4.36 * e + x, 4.85 + y])]), 0, 0, s * 1.04); b.add(m.dark, cyl(0.09, 0.42, 12).rotateX(H), G.shock[1][0] * e, G.shock[1][1], s * 1.26);
        b.add(F, plate([[0.35, 4.3], [1.75, 4.3], [1.6, 3.8], [1.0, 2.88], [0.5, 2.88]].map(([x, y]) => [x * e, y]), 0.12, 0.03), 0, 0, s * 0.72); b.add(m.dark, bolt(0.08, 0.08).rotateX(s * H), 0.75 * e, 3.05, s * 0.98); b.add(m.dark, bolt(0.08, 0.08).rotateX(s * H), 1.35 * e, 4.02, s * 1.3); } });
    for (const x of [7.0, 2.0, -2.9, -7.0]) b.add(F, cyl(0.15, 2.3, 10).rotateX(H), x, 4.38, 0);
    // gearbox, transfer case, motor, skid
    b.add(m.housing, rbox(2.2, 1.05, 1.24, 0.16), 0, 3.62, 0); b.add(m.dark, cyl(0.34, 2.9, 18).rotateZ(H), 0, 3.55, 0); b.add(m.steel, rbox(2.9, 0.09, 1.7, 0.04), 0, 3.05, 0); b.pair(s => { for (const z of [-0.58, 0.58]) b.add(m.steel, rbox(0.9, 0.09, 0.54, 0.04), s * 1.8, 3.16, z, 0, 0, s * 0.26); }); /* slotted for the driveshafts */ for (const x of [-1.1, 1.1]) for (const z of [-0.6, 0.6]) b.add(m.dark, bolt(0.06, 0.05).rotateX(PI), x, 3.01, z);
    b.add(m.steel, cyl(0.46, 1.5, 24).rotateZ(H), 3.06, 4.86, 0); b.add(m.dark, cyl(0.48, 0.2, 24).rotateZ(H), 3.78, 4.86, 0); for (let i = 0; i < 8; i++) b.add(m.orange, cyl(0.53, 0.06, 24).rotateZ(H), 2.44 + i * 0.16, 4.86, 0); // finned motor
    // ---- front bumper with winch, hook, shackles and lamps
    b.add(F, plate([[-2.3, 0], [-1.5, 0.62], [1.5, 0.62], [2.3, 0], [2.3, -0.42], [-2.3, -0.42]].map(([x, y]) => [x, y]), 0.78, 0.08).rotateX(H).rotateY(H), 8.12, 4.55, 0);
    b.add(F, rbox(1.0, 0.12, 2.4, 0.04), 8.0, 4.98, 0); b.pair(s => { b.add(F, rbox(0.8, 0.5, 0.16, 0.04), 8.0, 5.2, s * 1.0); b.add(m.orange, new TorusGeometry(0.2, 0.065, 8, 16, PI * 1.35).rotateZ(-PI * 0.67).rotateX(H), 8.86, 4.45, s * 1.75); b.add(F, rbox(0.3, 0.36, 0.1, 0.03), 8.7, 4.45, s * 1.75); b.add(m.dark, cyl(0.06, 0.5, 10), 8.74, 4.45, s * 1.75);
      b.add(K, rbox(0.34, 0.42, 0.62, 0.08), 8.35, 5.18, s * 1.5); b.add(m.pod, rbox(0.06, 0.28, 0.46, 0.02), 8.53, 5.18, s * 1.5); b.add(m.lens, rbox(0.03, 0.34, 0.52, 0.01, 1), 8.57, 5.18, s * 1.5); });
    b.add(m.dark, cyl(0.23, 1.7, 20).rotateX(H), 8.0, 5.24, 0); for (let i = 0; i < 13; i++) b.add(m.orange, new TorusGeometry(0.255, 0.052, 6, 20), 8.0, 5.24, -0.62 + i * 0.103); b.add(m.steel, rbox(0.1, 0.32, 0.9, 0.04), 8.64, 4.62, 0); b.add(m.gloss, rbox(0.06, 0.12, 0.62, 0.05), 8.7, 4.62, 0); b.add(m.orange, tube([[8.08, 5.52, 0.1], [8.5, 5.3, 0.1], [8.8, 5.0, 0.09], [8.8, 4.5, 0.08]], 0.045, 6, 5)); b.add(m.dark, new TorusGeometry(0.13, 0.05, 8, 14, PI * 1.5).rotateY(0.3), 8.8, 4.4, 0.08);
    b.add(m.steel, rbox(1.0, 0.08, 2.4, 0.03), 7.85, 3.92, 0, 0, 0, 0.52);
    // ---- rear bumper, tow hitch
    b.add(F, plate([[-2.7, 0], [-2.4, 0.42], [2.4, 0.42], [2.7, 0], [2.7, -0.3], [-2.7, -0.3]], 0.62, 0.07).rotateX(H).rotateY(-H), -7.86, 4.56, 0); b.add(m.dark, rbox(0.5, 0.26, 0.3, 0.05), -8.05, 4.3, 0); b.add(m.steel, cyl(0.1, 0.4, 10), -8.12, 4.5, 0);
    b.build(this.body);
  }
  buildAxles(m) {
    const G = this.G; this.axles = [0, 1].map(e => { const g = new Group(), b = new Bin(), s = e ? -1 : 1, X = m.housing; this.root.add(g);
      b.add(X, cyl(0.28, 4.5, 18).rotateX(H)); b.add(X, lathe([[0.3, -0.75], [0.52, -0.62], [0.74, -0.3], [0.78, 0], [0.74, 0.3], [0.52, 0.62], [0.3, 0.75]], 26).rotateX(H), 0, 0, 0); b.add(X, lathe([[0.5, 0], [0.42, 0.45], [0.26, 0.62], [0.26, 0.86]], 20).rotateZ(s * H), -s * 0.3, 0.1, 0); b.add(m.dark, cyl(0.17, 0.2, 14).rotateZ(H), -s * 1.2, 0.1, 0);
      b.add(m.orange, lathe([[0.001, 0.86], [0.3, 0.84], [0.5, 0.74], [0.58, 0.6], [0.64, 0.58], [0.64, 0.5]].reverse(), 28).rotateZ(-s * H)); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; b.add(m.dark, bolt(0.045, 0.05).rotateZ(-s * H), s * 0.59, cos(a) * 0.61, sin(a) * 0.61); } // bolted diff cover
      b.add(X, plate([[-0.95, 0.2], [-0.55, 0.98], [0.55, 0.98], [0.95, 0.2], [0.7, 0.2], [0.42, 0.74], [-0.42, 0.74], [-0.7, 0.2]], 0.34, 0.04).rotateY(H), -s * 0.2, 0, 0); // truss for the upper links
      b.pair(z => { b.add(m.dark, cyl(0.075, 0.42, 10).rotateX(H), -s * 0.35, 0.92, z * 0.4); b.add(X, plate([[-0.75, -0.2], [-0.75, -0.55], [-0.35, -0.55], [0.1, -0.2], [0.1, 0.1], [-0.3, 0.1]].map(([x, y]) => [x * s, y]), 0.1, 0.02), 0, 0, z * 1.32); b.add(m.dark, cyl(0.07, 0.46, 10).rotateX(H), -s * 0.55, -0.38, z * 1.45); b.add(X, rbox(0.4, 0.5, 0.14, 0.05), -s * 0.24, 0.1, z * 1.68); b.add(m.dark, cyl(0.07, 0.36, 10).rotateX(H), -s * 0.3, 0.12, z * 1.86);
        if (!e) { b.add(X, rbox(0.62, 0.2, 0.5, 0.07), 0, 0.5, z * 2.3).add(X, rbox(0.62, 0.2, 0.5, 0.07), 0, -0.5, z * 2.3).add(X, rbox(0.5, 1.0, 0.2, 0.07), 0, 0, z * 2.06).add(m.dark, bolt(0.1, 0.1), 0, 0.6, z * 2.42).add(m.dark, bolt(0.1, 0.1).rotateX(PI), 0, -0.6, z * 2.42); } else b.add(X, cyl(0.42, 0.24, 20).rotateX(H), 0, 0, z * 2.26).add(m.orange, rbox(0.5, 0.36, 0.2, 0.07), 0.62, 0.55, z * 2.62 * 1); });
      if (!e) { b.add(m.black, rbox(0.95, 0.86, 1.7, 0.08), 0.55, 1.0, -0.62); b.add(m.steel, rbox(0.7, 0.06, 1.2, 0.02), 0.55, 1.46, -0.62); b.add(X, rbox(0.2, 0.7, 2.0, 0.04), 0.15, 0.7, -0.62); b.add(m.steel, cyl(0.12, 0.2, 12).rotateZ(H), 1.08, 1.0, -0.1); } // steering servo, riding on the axle
      b.build(g); return g; });
    this.knuckles = [-1, 1].map(z => { const g = new Group(), b = new Bin(); b.add(m.orange, rbox(0.5, 0.72, 0.28, 0.08)); b.add(m.dark, cyl(0.2, 0.7, 14).rotateX(H), 0, 0, z * 0.25); b.add(m.orange, rod([0.1, 0, 0], [G.armX, 0, -z * G.armIn], 0.11, 10)); b.add(m.dark, bolt(0.08, 0.1), G.armX, 0.1, -z * G.armIn); if (z > 0) b.add(m.dark, cyl(0.055, 0.4, 10), G.armX, 0.3, -z * G.armIn); b.add(m.orange, rbox(0.36, 0.5, 0.24, 0.07), -0.68, 0.42, z * 0.42); g.position.z = z * G.pinZ; b.build(g); this.axles[0].add(g); return g; });
    const link = (r, mat) => { const g = new Group(), b = new Bin(); b.add(mat, cyl(r, 1, 10), 0, 0.5, 0); const [s] = b.build(g); g.userData.rod = s; b.add(m.dark, cyl(r * 1.7, r * 2.2, 14).rotateX(H)); const [a] = b.build(g), c = a.clone(); g.add(c); g.userData.end = c; return g; };
    this.tie = link(0.08, m.steel); this.drag = link(0.075, m.steel); this.axles[0].add(this.tie, this.drag); this.horn = new Group(); { const b = new Bin(); b.add(m.orange, rbox(0.1, 0.72, 0.2, 0.04), 0, -0.27, 0); b.add(m.dark, bolt(0.06, 0.06).rotateZ(-H), 0.05, 0, 0); b.build(this.horn); this.horn.position.set(1.2, 1.0, -0.1); this.axles[0].add(this.horn); }
  }
  buildWheels(m) {
    const { tyre, rim } = this.wheelParts(m), G = this.G, S = G.R / 2.62, n = v => (v * S).toFixed(3), proto = new Group(); rim.build(proto); this.tyreGeo = tyre; this.rimProto = proto;
    const tyreMat = o => surface({ name: 'tyre', color: 0x202021, roughness: 0.88 }, { world: false, shade: `(.62+.38*smoothstep(${n(1.7)},${n(2.6)},length(vL.xy)))`, bump: 'vn(q.xy*46.+q.z*39.)*.003', color: `float r=length(q.xy);col*=.8+.35*vn(q.xy*9.+q.z*7.);col=mix(col,col*1.35+vec3(.012,.009,.006),smoothstep(${n(2.5)},${n(2.62)},r)*.7);`, ...o });
    // tread presses flat where it bears on something: up to two planes per wheel, from the contact solver
    const pars = 'uniform vec4 uFn[2];uniform vec3 uFc[2];', vert = `{vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz,o=vec3(0.);float R=length(position.xy);for(int i=0;i<2;i++){if(uFn[i].w<.5)continue;vec3 e=wp-uFc[i];float d=dot(e,uFn[i].xyz);vec3 l=e-uFn[i].xyz*d;float f=smoothstep(${n(1.75)},${n(0.95)},length(l));o+=uFn[i].xyz*min(max(0.,.012-d),.26)*f;transformed.z+=sign(position.z)*.09*f*smoothstep(1.1,.1,d)*smoothstep(${n(1.5)},${n(1.9)},R)*smoothstep(${n(2.5)},${n(2.2)},R);}transformed+=transpose(mat3(modelMatrix))*o*smoothstep(${n(1.6)},${n(2.3)},R);}`;
    this.wheels = this.phys.wheels.map(w => { const u = { uFn: { value: [new Vector4(), new Vector4()] }, uFc: { value: [new Vector3(), new Vector3()] } }, g = new Group(), spin = new Group(), t = new Mesh(tyre, tyreMat({ uniforms: u, vertexPars: pars, vertex: vert })); t.castShadow = t.receiveShadow = true; t.frustumCulled = false; spin.add(t, proto.clone()); g.add(spin); if (w.side < 0) g.rotation.y = PI; const carrier = new Group(); carrier.add(g); if (!this.knuckles) this.axles[w.i].add(carrier); else if (w.end) { carrier.position.z = w.side * G.wheelZ; this.axles[1].add(carrier); } else { carrier.position.z = w.side * (G.wheelZ - G.pinZ); this.knuckles[w.side < 0 ? 0 : 1].add(carrier); } return { u, spin, w, t }; });
    this.extras(tyre, proto, tyreMat);
  }
  extras(tyre, proto, tyreMat) {
    this.spare = new Group(); const st = new Mesh(tyre, tyreMat({})); st.castShadow = st.receiveShadow = true; this.spare.add(st, proto.clone()); this.spare.position.set(-4.72, 7.12, 0); this.spare.rotation.set(-H, 0.3, 0, 'ZYX'); this.body.add(this.spare);
  }
  buildLinks(m) {
    const p = this.phys, G = this.G; this.links = p.links.map(l => { const g = new Group(), b = new Bin(), L = l.len, r = l.kind === 'lower' ? 0.13 : 0.1; b.add(l.kind === 'lower' ? m.steel : m.dark, cyl(r, L - 0.5, 12), 0, L / 2, 0); for (const y of [0, L]) { b.add(m.gloss, cyl(0.17, 0.2, 16).rotateX(H), 0, y, 0); b.add(m.gloss, cyl(r * 0.95, 0.5, 10), 0, y ? L - 0.3 : 0.3, 0); b.add(m.steel, cyl(0.09, 0.26, 12).rotateX(H), 0, y, 0); } b.build(g); this.root.add(g); return g; });
    this.coils = p.shocks.map(() => { const g = new Group(), low = new Group(), up = new Group(), b = new Bin();
      b.add(m.gloss, cyl(0.15, 0.2, 14).rotateX(H)).add(m.steel, cyl(0.08, 0.28, 10).rotateX(H)).add(m.gold, cyl(0.075, 1.9, 12), 0, 1.05, 0).add(m.black, cyl(0.38, 0.09, 24), 0, 0.3, 0).add(m.black, cyl(0.17, 0.3, 14), 0, 0.2, 0); b.build(low);
      b.add(m.gloss, cyl(0.15, 0.2, 14).rotateX(H)).add(m.steel, cyl(0.08, 0.28, 10).rotateX(H)).add(m.dark, cyl(0.225, 1.45, 20), 0, -0.98, 0).add(m.orange, cyl(0.25, 0.22, 20), 0, -0.28, 0).add(m.orange, cyl(0.39, 0.1, 24), 0, -0.46, 0).add(m.orange, cyl(0.36, 0.06, 24), 0, -0.36, 0).add(m.black, cyl(0.24, 0.1, 20), 0, -1.7, 0); b.build(up);
      // spring wire: rebuilt in height as the coil works, so it always spans its two seats
      const T = 6.5, A = 110, C = 7, geo = tube(Array.from({ length: A }, (_, i) => { const a = i / (A - 1) * T * PI * 2; return [cos(a) * 0.315, 0, sin(a) * 0.315]; }), 0.05, C, 1), q = geo.attributes.position, h = new Float32Array(q.count), o = new Float32Array(q.count); for (let i = 0; i < q.count; i++) { const k = Math.floor(i / (C + 1)) / (A - 1); h[i] = min(1, max(0, (k - 0.07) / 0.86)); o[i] = q.getY(i); } const spring = new Mesh(geo, m.orange); spring.castShadow = true; spring.frustumCulled = false; g.add(low, up, spring); this.root.add(g); return { g, up, spring, h, o, L: 0 }; });
    this.shafts = [1, -1].map(s => { const g = new Group(), a = new Bin(), hi = new Group(), lo = new Group(); a.add(m.dark, cyl(0.17, 1.9, 14), 0, -0.95, 0).add(m.steel, rbox(0.34, 0.2, 0.2, 0.04), 0, -0.05, 0).add(m.steel, rbox(0.06, 0.3, 0.36, 0.02), 0, -0.2, 0); a.build(hi); a.add(m.steel, cyl(0.105, 2.0, 12), 0, 1.0, 0).add(m.steel, rbox(0.34, 0.2, 0.2, 0.04), 0, 0.05, 0); a.build(lo); g.add(hi, lo); this.root.add(g); return { g, hi, a: new Vector3(s * 1.45 - G.cg[0], 3.55 - G.cg[1], 0), b: new Vector3(-s * 1.3, 0.1, 0) }; });
  }
  buildLights(m) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,240,214,1)'); r.addColorStop(0.16, 'rgba(255,214,160,.5)'); r.addColorStop(0.45, 'rgba(255,180,110,.1)'); r.addColorStop(1, 'rgba(255,160,90,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const t = new CanvasTexture(c), gm = this.flare = new MeshBasicMaterial({ map: t, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }); this.flares = [];
    const Q = this.lamps; for (const [px, y, z, s] of Q.flares.flatMap(([x, y, z, s]) => [[x, y, z, s], [x, y, -z, s]])) { const f = new Mesh(new PlaneGeometry(s, s).rotateY(H), gm); f.position.set(px, y, z); f.renderOrder = 4; this.body.add(f); this.flares.push(f); }
    this.beams = [-1, 1].map(s => { const l = new SpotLight(0xffe2b4, 0, 95, 0.46, 0.75, 1.1), o = new Object3D(); l.position.set(Q.at[0], Q.at[1], s * Q.at[2]); o.position.set(Q.to[0], Q.to[1], s * Q.to[2]); l.target = o; this.body.add(l, o); return l; });
  }
  sync(dt, input = {}) {
    const p = this.phys, ch = p.ch, G = this.G, K = G.R / 2.62; this.chassis.position.set(...ch.p); this.chassis.quaternion.set(...ch.q); this.axles.forEach((g, i) => { g.position.set(...p.ax[i].p); g.quaternion.set(...p.ax[i].q); });
    this.wheels.forEach(({ u, spin, w }) => { spin.rotation.z = -w.side * w.ang; if (!w.end && this.knuckles) this.knuckles[w.side < 0 ? 0 : 1].rotation.y = w.steer; for (let i = 0; i < 2; i++) { const f = w.flat[i], on = f[6] > 2000 && w.touch; u.uFn.value[i].set(f[0], f[1], f[2], on ? 1 : 0); u.uFc.value[i].set(f[3], f[4], f[5]); } const v = U.uWh.value[w.i], c = w.c; v.set(c[0], c[1] - 1.25 * K, c[2], 1.3 * K); });
    p.links.forEach((l, i) => aim(this.links[i], l.A, l.C));
    p.shocks.forEach((s, i) => { const c = this.coils[i]; aim(c.g, s.A, s.C); const len = s.len / (c.k || 1); c.up.position.y = len; if (abs(len - c.L) > 0.002) { c.L = len; const q = c.spring.geometry.attributes.position, a = q.array, lo = c.k ? 0.34 : 0.39, hi = len - (c.k ? 0.48 : 0.56); for (let k = 0; k < c.h.length; k++) a[k * 3 + 1] = lo + (hi - lo) * c.h[k] + c.o[k]; q.needsUpdate = true; } });
    if (this.knuckles) { const arm = d => [G.armX * cos(d), G.armX * sin(d)], t = this.knuckles.map((k, i) => { const z = i ? 1 : -1, d = k.rotation.y, lz = -z * G.armIn; return [G.armX * cos(d) + lz * sin(d), 0.17, z * G.pinZ - G.armX * sin(d) + lz * cos(d)]; }); stretch(this.tie, t[0], t[1]); if (this.drag) { // servo horn swings to keep the drag link's length
        const tip = a => [1.3, 1.0 - 0.56 * cos(a), -0.1 + 0.56 * sin(a)], e = [t[1][0], 0.45, t[1][2]]; if (!this.dragLen) this.dragLen = hypot(e[0] - 1.3, e[1] - 0.44, e[2] + 0.1); let a = this.horn.rotation.x * -1; for (let i = 0; i < 6; i++) { const f = k => { const q = tip(k); return hypot(e[0] - q[0], e[1] - q[1], e[2] - q[2]) - this.dragLen; }, y = f(a), d = (f(a + 1e-3) - y) / 1e-3; a -= max(-0.2, min(0.2, y / (d || 1))); } this.horn.rotation.x = -a; stretch(this.drag, tip(a), e); } }
    this.shafts?.forEach((s, i) => { const a = V1.copy(s.a).applyQuaternion(this.chassis.quaternion).add(this.chassis.position), b = V2.copy(s.b).applyQuaternion(this.axles[i].quaternion).add(this.axles[i].position), L = a.distanceTo(b); s.g.position.copy(b); s.g.quaternion.setFromUnitVectors(UP, a.sub(b).normalize()); Q.setFromAxisAngle(UP, p.drive.ang * 2.7); s.g.quaternion.multiply(Q); s.hi.position.y = L; });
    this.follow?.(p); this.chassis.updateMatrixWorld(); U.uBody.value.copy(this.chassis.matrixWorld).invert(); if (this.squash) U.uBody.value.premultiply(this.squash); // the shade under it is worked out for the crawler, so a lower or taller one is measured in its terms
    const k = 1 - Math.exp(-dt * 16); this.glow += ((this.lit ? 1 : 0) - this.glow) * k; const m = this.m, g = this.glow; m.head.emissiveIntensity = 7 * g; m.pod.emissiveIntensity = 5 * g; this.flare.opacity = 0.75 * g; for (const l of this.beams) l.intensity = this.beam * g; const br = input.brake > 0.05 ? 1 : 0, rv = input.throttle < -0.03 && !br ? 1 : 0; m.tail.emissiveIntensity += (0.05 + 0.9 * g + 4 * br - m.tail.emissiveIntensity) * k; m.back.emissiveIntensity += (3.2 * rv - m.back.emissiveIntensity) * k; m.amber.emissiveIntensity = 0.05 + 0.7 * g;
  }
}
const UP = new Vector3(0, 1, 0), V1 = new Vector3(), V2 = new Vector3(), Q = new Quaternion(), M = new Matrix4(), X = new Vector3(), Y = new Vector3(), Z = new Vector3();
export function aim(g, a, b) { Y.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); X.set(1, 0, 0); if (abs(Y.x) > 0.85) X.set(0, 1, 0); Z.crossVectors(X, Y).normalize(); X.crossVectors(Y, Z); g.position.set(a[0], a[1], a[2]); g.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z)); }
export function stretch(g, a, b) { aim(g, a, b); const L = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); g.userData.rod.scale.y = L; g.userData.end.position.y = L; }
