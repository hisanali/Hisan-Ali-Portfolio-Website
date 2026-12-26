// The campsite on the start screen: put up in the real forest just for the photograph, never in the game.
import * as THREE from 'three';
import { Builder } from '../src/gfx/builder';

const seeded = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** One slope of canvas, hanging a little between ridge and peg. */
function canvas(w: number, h: number, d: number, side: number) {
  const nu = 14, nv = 16, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, sag = Math.sin(u * Math.PI) * 0.1 + Math.sin(v * Math.PI) * 0.05 * (1 - u);
    pos.push(side * (u * w / 2 - sag * 0.75), h * (1 - u) - sag * 0.8, -v * d); uv.push(v, u);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const paint = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => { const e = document.createElement('canvas'); e.width = w; e.height = h; draw(e.getContext('2d')!); const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; return t; };
/** Canvas lit from inside: brightest low down near the lantern, with seams and a woven grain. */
const cloth = (base: string, glow: string, seed: number) => {
  const grain = (c: CanvasRenderingContext2D) => { const r = seeded(seed); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${r() > 0.5 ? '255,240,210' : '40,20,10'},.045)`; c.fillRect(r() * 512, r() * 512, 1 + r() * 26, 1.4); } };
  const map = paint(512, 512, c => { c.fillStyle = base; c.fillRect(0, 0, 512, 512); grain(c); c.strokeStyle = 'rgba(30,14,6,.4)'; c.lineWidth = 3; for (const x of [6, 171, 342, 506]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 512); c.stroke(); } c.fillStyle = 'rgba(255,236,200,.5)'; c.fillRect(0, 486, 512, 26); });
  const lit = paint(256, 256, c => { c.fillStyle = '#000'; c.fillRect(0, 0, 256, 256); const g = c.createRadialGradient(110, 150, 8, 110, 150, 190); g.addColorStop(0, glow); g.addColorStop(1, '#1c0b04'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  return new THREE.MeshLambertMaterial({ map, emissiveMap: lit, emissive: 0xffffff, emissiveIntensity: 0.62, side: THREE.DoubleSide });
};
const softDot = () => paint(128, 128, c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
const flame = () => paint(256, 384, c => {
  const tongue = (x: number, w: number, h: number, colour: string, blur: number) => { c.filter = `blur(${blur}px)`; c.fillStyle = colour; c.beginPath(); c.moveTo(x, 372 - h); c.bezierCurveTo(x + w * 0.12, 372 - h * 0.62, x + w * 0.62, 372 - h * 0.5, x + w * 0.46, 372 - h * 0.12); c.bezierCurveTo(x + w * 0.36, 376, x - w * 0.36, 376, x - w * 0.46, 372 - h * 0.14); c.bezierCurveTo(x - w * 0.6, 372 - h * 0.46, x - w * 0.02, 372 - h * 0.6, x, 372 - h); c.fill(); };
  for (const [x, w, h] of [[128, 176, 340], [76, 96, 214], [184, 92, 232]]) tongue(x, w, h, '#f0531c', 5);
  for (const [x, w, h] of [[126, 128, 256], [84, 62, 150], [174, 60, 164]]) tongue(x, w, h, '#ff9a2a', 4);
  for (const [x, w, h] of [[127, 84, 172], [96, 36, 92], [162, 36, 100]]) tongue(x, w, h, '#ffdc6e', 4); tongue(128, 44, 90, '#fff6cf', 5);
});

export interface Camp { fire: [number, number]; /** Which way the photographer looks, from the fire. */ turn: number; ground(x: number, z: number): number; scene: THREE.Scene; warm?: number }
/** Puts the camp up and says where the three friends sit. */
export function camp({ fire: [fx, fz], turn, ground, scene, warm = 1 }: Camp) {
  const home = new THREE.Group(), base = ground(fx, fz), cos = Math.cos(turn), sin = Math.sin(turn);
  home.position.set(fx, base, fz); home.rotation.y = turn; scene.add(home);
  const world = (x: number, z: number): [number, number] => [fx + x * cos + z * sin, fz - x * sin + z * cos], y = (x: number, z: number) => ground(...world(x, z)) - base;
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, up: number, z: number, ry = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y(x, z) + up, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; home.add(o); return o; };
  const b = new Builder(), lit = new Builder(), at = (x: number, z: number, ry = 0) => { b.push(x, y(x, z), z, ry); lit.push(x, y(x, z), z, ry); }, off = () => { b.pop(); lit.pop(); };
  const dot = softDot(), halo = (x: number, up: number, z: number, size: number, colour: number, k: number) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: colour, opacity: k, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, y(x, z) + up, z); s.scale.setScalar(size); home.add(s); return s; };

  // The fire: a ring of stones, crossed logs, flames that face the camera.
  const r = seeded(77); at(0, 0);
  b.cyl(0.62, 0.66, 0.03, 0x2a211d, 0, 0, 0, { seg: 20 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, s = 0.13 + r() * 0.05; b.sphere(s, [0x7d7a78, 0x8d8780, 0x6b6a6d][i % 3], Math.cos(a) * 0.6, s * 0.45, Math.sin(a) * 0.6, { sy: 0.75, ry: r() * 3 }); }
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.3; b.cyl(0.045, 0.06, 0.62, i % 2 ? 0x4a2c1c : 0x5b3823, Math.cos(a) * 0.19, 0.03, Math.sin(a) * 0.19, { rz: Math.cos(a) * 0.72, rx: -Math.sin(a) * 0.72, seg: 8 }); }
  for (let i = 0; i < 9; i++) lit.sphere(0.05 + r() * 0.03, [0xff7a22, 0xffb03a, 0xe2471a][i % 3], (r() - 0.5) * 0.44, 0.06, (r() - 0.5) * 0.44); off();
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.02), new THREE.MeshBasicMaterial({ map: flame(), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); f.position.set(0, 0.59, 0.06); f.renderOrder = 4; home.add(f);
  halo(0, 0.55, 0.1, 3.1, 0xff7a26, 0.5 * warm); halo(0, 0.4, 0.12, 1.4, 0xffc060, 0.42 * warm);
  for (let i = 0; i < 30; i++) { const h = r() ** 0.8 * 2.7, s = halo((r() - 0.5) * (0.4 + h * 0.5), 0.75 + h, (r() - 0.5) * 0.5, 0.035 + r() * 0.04, 0xffb050, 1 - h * 0.2); s.renderOrder = 5; }
  const heart = new THREE.PointLight(0xff9048, 12.5 * warm, 13, 1.7); heart.position.set(0, 0.95, 0.12); home.add(heart);
  const face = new THREE.PointLight(0xffc08a, 5 * warm, 7, 1.6); face.position.set(0, 1.2, 1.25); home.add(face);

  // Two ridge tents with a lantern alight inside.
  const tent = (x: number, z: number, ry: number, base: string, glow: string, seed: number, w = 2.5, h = 1.78, d = 2.9) => {
    const g = new THREE.Group(), m = cloth(base, glow, seed), put = (geo: THREE.BufferGeometry, mat: THREE.Material) => { const o = new THREE.Mesh(geo, mat); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    put(canvas(w, h, d, 1), m); put(canvas(w, h, d, -1), m);
    const back = new THREE.Shape([new THREE.Vector2(-w / 2 + 0.08, 0), new THREE.Vector2(w / 2 - 0.08, 0), new THREE.Vector2(0, h - 0.05)]);
    put(new THREE.ShapeGeometry(back), new THREE.MeshBasicMaterial({ color: 0xffb75e, side: THREE.DoubleSide })).position.z = -d + 0.03;
    const floor = put(new THREE.PlaneGeometry(w - 0.2, d - 0.1), new THREE.MeshLambertMaterial({ color: 0x9a5a34, emissive: 0x6a3414 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.03, -d / 2);
    // Door flaps, tied back.
    for (const s of [-1, 1]) { const flap = new THREE.Shape(); flap.moveTo(0, h - 0.04); flap.quadraticCurveTo(s * w * 0.17, h * 0.5, s * w * 0.27, 0); flap.lineTo(s * (w / 2 - 0.03), 0); flap.quadraticCurveTo(s * w * 0.21, h * 0.46, 0, h - 0.04); put(new THREE.ShapeGeometry(flap, 14), m).position.z = 0.012; }
    const k = new Builder(), kl = new Builder();
    k.cyl(0.032, 0.032, h + 0.16, 0x8a5a34, 0, 0, 0.05, { seg: 8 }); k.sphere(0.055, 0xc89049, 0, h + 0.17, 0.05); k.cyl(0.032, 0.032, h + 0.1, 0x8a5a34, 0, 0, -d - 0.03, { seg: 8 });
    k.box(0.62, 0.17, 1.7, 0x3f6f7f, -0.52, 0.04, -1.35, { r: 0.08 }); k.box(0.5, 0.14, 0.34, 0xefe3cb, -0.52, 0.16, -2.1, { r: 0.06 }); k.box(0.62, 0.17, 1.7, 0xb5503a, 0.5, 0.04, -1.35, { r: 0.08 }); k.box(0.5, 0.14, 0.34, 0xefe3cb, 0.5, 0.16, -2.1, { r: 0.06 });
    kl.sphere(0.09, 0xfff0c0, 0, h - 0.42, -0.8); k.cyl(0.07, 0.1, 0.05, 0x3b3a3e, 0, h - 0.34, -0.8, { seg: 10 });
    // Guy ropes and pegs.
    const rope = new THREE.LineBasicMaterial({ color: 0xe9d8b4 });
    for (const s of [-1, 1]) { const q = [s * w * 0.62, 0.06, 0.75]; g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, h + 0.1, 0.05), new THREE.Vector3(q[0], q[1], q[2])]), rope)); k.cyl(0.02, 0.015, 0.16, 0xd9b27a, q[0], 0, q[2], { seg: 6 }); }
    g.add(k.mesh()); const lights = kl.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false); g.add(lights);
    const inside = new THREE.PointLight(0xffb060, 3.2, 3.6, 1.7); inside.position.set(0, h - 0.55, -0.7); g.add(inside);
    g.position.set(x, y(x, z), z); g.rotation.y = ry; home.add(g); return g;
  };
  tent(-2.35, -2.5, 0.5, '#c98f3c', '#d9791f', 11); tent(2.55, -2.75, -0.5, '#3f7a78', '#8a8a3a', 23);

  // Log seats, laid round the fire.
  const log = (x: number, z: number, ry: number, l: number) => { at(x, z, ry); b.cyl(0.2, 0.21, l, 0x6a4429, 0, 0.2 - l / 2, 0, { rz: -Math.PI / 2, seg: 14 }); for (const s of [-1, 1]) b.cyl(0.165, 0.165, 0.012, 0xd8ae78, s * (l / 2 + 0.004), 0.194, 0, { rz: -Math.PI / 2, seg: 14 }); off(); };
  log(-1.42, -0.1, Math.PI / 2 - 0.32, 1.15); log(0.5, -1.42, -0.12, 1.3); log(1.46, -0.1, -Math.PI / 2 + 0.32, 1.15);
  // Marshmallows on sticks, held out from either side.
  for (const s of [-1, 1]) { const from = new THREE.Vector3(s * (s > 0 ? 1.06 : 0.98), y(s, 0) + (s > 0 ? 0.62 : 0.68), s > 0 ? 0.3 : 0.24), to = new THREE.Vector3(s * 0.3, 0.74, 0.3), way = to.clone().sub(from), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize());
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.014, way.length(), 6), new THREE.MeshLambertMaterial({ color: 0x7a5232 })); stick.position.copy(from).addScaledVector(way, 0.5); stick.quaternion.copy(q); home.add(stick);
    const soft = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.035, 4, 12), new THREE.MeshLambertMaterial({ color: 0xfff3e2, emissive: 0x6a4028 })); soft.position.copy(to); soft.quaternion.copy(q); home.add(soft); }
  // Things about the camp: a kettle on its stones, mugs, a rucksack, firewood, a guitar against the log, two lanterns.
  const lantern = (x: number, z: number, s = 1) => { at(x, z); b.cyl(0.1 * s, 0.12 * s, 0.05 * s, 0x2f4a4a, 0, 0, 0, { seg: 12 }); lit.cyl(0.07 * s, 0.075 * s, 0.17 * s, 0xffdf96, 0, 0.05 * s, 0, { seg: 12 }); b.cyl(0.04 * s, 0.1 * s, 0.07 * s, 0x2f4a4a, 0, 0.22 * s, 0, { seg: 12 }); b.torus(0.075 * s, 0.008, 0x2f4a4a, 0, 0.31 * s, 0); off(); halo(x, 0.14 * s, z, 0.95 * s, 0xffb050, 0.5); };
  lantern(-1.02, 0.98, 1.15); lantern(2.15, 0.62, 1.15);
  at(0.83, 0.42); b.cyl(0.1, 0.13, 0.17, 0x35698a, 0, 0.02, 0, { seg: 14 }); b.sphere(0.03, 0x24262a, 0, 0.21, 0); b.torus(0.1, 0.012, 0x24262a, 0, 0.2, 0); b.cone(0.03, 0.12, 0x35698a, 0.14, 0.09, 0, { rz: -0.8 }); off();
  at(-2.12, 0.55, 0.5); b.box(0.42, 0.55, 0.28, 0xa8452f, 0, 0.02, 0, { r: 0.1 }); b.box(0.34, 0.2, 0.12, 0xc9603f, 0, 0.1, 0.18, { r: 0.05 }); b.box(0.44, 0.14, 0.3, 0x7f3324, 0, 0.48, 0, { r: 0.06 }); b.cyl(0.1, 0.1, 0.52, 0x4f7f66, 0, 0.44, 0, { rz: -Math.PI / 2, seg: 12 }); off();
  at(2.45, 0.05, 0.3); for (const [i, [x, up]] of [[-0.2, 0.08], [0, 0.08], [0.2, 0.08], [-0.1, 0.23], [0.1, 0.23], [0, 0.38]].entries()) { b.cyl(0.085, 0.085, 0.6, i % 2 ? 0x73492c : 0x82563a, x, up - 0.3, 0, { rx: Math.PI / 2, seg: 10 }); b.cyl(0.07, 0.07, 0.01, 0xe0b983, x, up - 0.005, 0.302, { rx: Math.PI / 2, seg: 10 }); } off();
  // Lights strung from tent to tent.
  const wire: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const t = i / 40, bay = t; wire.push(new THREE.Vector3(-3.7 + 7.6 * t, 3.15 - Math.sin(bay * Math.PI) * 0.62, -2.6 - 0.35 * Math.sin(t * Math.PI))); }
  home.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: 0x2b2230 })));
  for (let i = 2; i < 40; i += 3) { const p = wire[i]; lit.sphere(0.05, 0xffe2a0, p.x, p.y - 0.06, p.z); const s = halo(0, 0, 0, 0.42, 0xffb755, 0.62); s.position.set(p.x, p.y - 0.06, p.z); }
  for (const i of [0, 40]) { const p = wire[i]; b.cyl(0.035, 0.045, p.y - y(p.x, p.z) + 0.05, 0x6a4429, p.x, y(p.x, p.z), p.z, { seg: 8 }); }
  home.add(b.mesh()); home.add(lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), false));
  // Seats: where each friend is and which way they look, a little towards the camera.
  return { base, seats: [[-1.36, -0.02, 0.74], [0.52, -1.36, -0.22], [1.4, -0.02, -0.78]].map(([x, z, ry]) => { const [wx, wz] = world(x, z); return { x: wx, z: wz, y: ground(wx, wz) - 0.02, rot: ry + turn }; }), eye: (x: number, up: number, z: number) => { const [wx, wz] = world(x, z); return new THREE.Vector3(wx, base + up, wz); } };
}
