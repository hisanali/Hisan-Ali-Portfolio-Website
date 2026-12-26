// The road trip on the start screen: a camper van, tents and a fire at the mountain lookout, put up just for the photograph.
import * as THREE from 'three';
import { Builder } from '../src/gfx/builder';
import { camper, crate, flames, kettle, lantern as hurricane, log as timber, stone } from './title-props';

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
/** An acoustic guitar: x runs up the neck, the strings face z, the middle of the body is at 0. */
function guitar() {
  const g = new THREE.Group(), curve = (k: number) => { const s = new THREE.Shape(); s.moveTo(-0.21 * k, 0); s.bezierCurveTo(-0.21 * k, 0.12 * k, -0.15 * k, 0.17 * k, -0.07 * k, 0.17 * k); s.bezierCurveTo(0.01 * k, 0.17 * k, 0.03 * k, 0.1 * k, 0.08 * k, 0.105 * k); s.bezierCurveTo(0.12 * k, 0.11 * k, 0.13 * k, 0.13 * k, 0.17 * k, 0.125 * k); s.bezierCurveTo(0.22 * k, 0.115 * k, 0.235 * k, 0.06 * k, 0.235 * k, 0); s.bezierCurveTo(0.235 * k, -0.06 * k, 0.22 * k, -0.115 * k, 0.17 * k, -0.125 * k); s.bezierCurveTo(0.13 * k, -0.13 * k, 0.12 * k, -0.11 * k, 0.08 * k, -0.105 * k); s.bezierCurveTo(0.03 * k, -0.1 * k, 0.01 * k, -0.17 * k, -0.07 * k, -0.17 * k); s.bezierCurveTo(-0.15 * k, -0.17 * k, -0.21 * k, -0.12 * k, -0.21 * k, 0); return s; };
  const put = (geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color })); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  put(new THREE.ExtrudeGeometry(curve(1), { depth: 0.085, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 20 }), 0x8a4a26, 0, 0, -0.045); put(new THREE.ShapeGeometry(curve(1), 20), 0xf3dcab, 0, 0, 0.0475); put(new THREE.ShapeGeometry(curve(0.95), 20), 0xe0a052, 0, 0, 0.0485);
  put(new THREE.CircleGeometry(0.052, 28), 0x6b3a1f, 0.07, 0, 0.0495); put(new THREE.CircleGeometry(0.043, 28), 0x24150e, 0.07, 0, 0.0505); put(new THREE.BoxGeometry(0.035, 0.13, 0.014), 0x3a2116, -0.1, 0, 0.055);
  put(new THREE.BoxGeometry(0.42, 0.046, 0.026), 0x5b331d, 0.36, 0, 0.044); for (let i = 0; i < 9; i++) put(new THREE.BoxGeometry(0.004, 0.047, 0.004), 0xd9c38c, 0.2 + i * 0.042, 0, 0.058); put(new THREE.BoxGeometry(0.13, 0.072, 0.022), 0x3a2116, 0.63, 0, 0.034);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) put(new THREE.SphereGeometry(0.011, 8, 6), 0xe9d9b4, 0.59 + i * 0.038, s * 0.045, 0.034); for (let i = 0; i < 6; i++) put(new THREE.BoxGeometry(0.72, 0.0014, 0.0014), 0xf7efdc, 0.25, (i - 2.5) * 0.0068, 0.0635);
  return g;
}
/** Trodden grass with bare earth round the fire. */
const meadow = () => { const t = paint(1024, 1024, c => { const r = seeded(9); c.fillStyle = '#5d7440'; c.fillRect(0, 0, 1024, 1024);
  const g = c.createRadialGradient(512, 512, 40, 512, 512, 250); g.addColorStop(0, '#8a6744'); g.addColorStop(0.55, 'rgba(134,104,66,.85)'); g.addColorStop(1, 'rgba(110,112,66,0)'); c.fillStyle = g; c.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26000; i++) { const x = r() * 1024, y = r() * 1024, d = Math.hypot(x - 512, y - 512); if (d < 120 + r() * 130) { if (i % 9 === 0) { c.fillStyle = r() > 0.5 ? 'rgba(70,46,28,.3)' : 'rgba(196,160,112,.3)'; c.fillRect(x, y, 2.5, 2); } continue; } c.strokeStyle = ['rgba(120,146,72,.5)', 'rgba(70,92,44,.5)', 'rgba(150,160,84,.35)'][i % 3]; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 5, y - 4 - r() * 5); c.stroke(); } }); t.anisotropy = 8; return t; };

export interface Camp { fire: [number, number]; /** Which way the photographer looks, from the fire. */ turn: number; ground(x: number, z: number): number; scene: THREE.Scene; warm?: number }
/** Puts the camp up; says where the three friends sit and hands them their things once they are seated. */
export function camp({ fire: [fx, fz], turn, ground, scene, warm = 1 }: Camp) {
  const cos = Math.cos(turn), sin = Math.sin(turn), world = (x: number, z: number): [number, number] => [fx + x * cos + z * sin, fz - x * sin + z * cos];
  // A level shelf at the edge of the hill, as high as the highest ground under the camp.
  let base = -1e9; for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) base = Math.max(base, ground(...world(x, z)) + 0.06);
  const home = new THREE.Group(); home.position.set(fx, base, fz); home.rotation.y = turn; scene.add(home);
  const y = (_x: number, _z: number) => 0, b = new Builder(), lit = new Builder(), at = (x: number, z: number, ry = 0) => { b.push(x, 0, z, ry); lit.push(x, 0, z, ry); }, off = () => { b.pop(); lit.pop(); };
  const dot = softDot(), halo = (x: number, up: number, z: number, size: number, colour: number, k: number) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: colour, opacity: k, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, up, z); s.scale.setScalar(size); home.add(s); return s; };
  const shelf = new THREE.CylinderGeometry(6.6, 9, 3, 96, 1), edge = shelf.attributes.position; for (let i = 0; i < edge.count; i++) { const a = Math.atan2(edge.getZ(i), edge.getX(i)), k = 1 + 0.05 * Math.sin(a * 5) + 0.03 * Math.sin(a * 11 + 1); if (Math.hypot(edge.getX(i), edge.getZ(i)) > 1) edge.setXYZ(i, edge.getX(i) * k, edge.getY(i), edge.getZ(i) * k); } shelf.computeVertexNormals();
  const top = new THREE.MeshLambertMaterial({ map: meadow() }), side = new THREE.MeshLambertMaterial({ color: 0x6f6a45 }), land = new THREE.Mesh(shelf, [side, top, side]); land.position.y = -1.5; land.receiveShadow = true; home.add(land);

  // The last of the sun along the horizon, far behind the city.
  const after = new THREE.Mesh(new THREE.PlaneGeometry(3400, 900), new THREE.MeshBasicMaterial({ map: paint(512, 256, c => { const g = c.createRadialGradient(256, 150, 0, 256, 150, 250); g.addColorStop(0, 'rgba(255,176,84,.72)'); g.addColorStop(0.3, 'rgba(255,128,72,.46)'); g.addColorStop(0.65, 'rgba(240,84,96,.24)'); g.addColorStop(1, 'rgba(200,70,120,0)'); c.setTransform(1, 0, 0, 0.6, 0, 60); c.fillStyle = g; c.fillRect(0, -100, 512, 500); }), transparent: true, depthWrite: false, fog: false })); after.position.set(-180, 40, -1250); after.renderOrder = -1; home.add(after);

  // The fire: a ring of stones, crossed logs, flames that face the camera.
  const r = seeded(77), set = (o: THREE.Object3D, x: number, up: number, z: number, ry = 0) => { o.position.set(x, up, z); o.rotation.y = ry; home.add(o); return o; }; at(0, 0);
  b.cyl(0.6, 0.64, 0.02, 0x1d1613, 0, 0, 0, { seg: 40 }); for (let i = 0; i < 26; i++) lit.sphere(0.014 + r() * 0.018, [0xff7a22, 0xf0601c, 0xc83a14][i % 3], (r() - 0.5) * 0.5, 0.03, (r() - 0.5) * 0.5, { sy: 0.6, seg: 8 }); off();
  for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2, s = 0.115 + r() * 0.05; set(stone(s, i * 3 + 1), Math.cos(a) * 0.62, s * 0.5, Math.sin(a) * 0.62, r() * 6); }
  // Logs leaning together, burnt at the foot.
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.35, o = timber(0.042 + r() * 0.014, 0.66, 40 + i, true), lean = new THREE.Vector3(-Math.cos(a) * 0.62, 0.78, -Math.sin(a) * 0.62).normalize(); o.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), lean); o.position.set(Math.cos(a) * 0.17, 0.27, Math.sin(a) * 0.17); home.add(o); }
  for (const [seed, w, h, x, z, k] of [[5, 0.98, 1.3, 0.02, -0.24, 0.95], [3, 0.92, 1.12, 0, -0.02, 0.92], [11, 0.74, 0.74, -0.05, 0.17, 0.85], [19, 0.6, 0.46, 0.06, 0.28, 0.8]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: flames(seed), transparent: true, opacity: k, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.position.set(x, h / 2 + 0.05, z); m.renderOrder = 4; home.add(m); }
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
  tent(3.75, -2.2, -0.5, '#d08a3a', '#d9791f', 11); tent(-4.1, -3.9, 0.5, '#b8503c', '#b5562a', 23, 2.3, 1.65, 2.6);

  // The van, side on, its door slid open and its roof piled with luggage.
  const van = camper('#2b8583'); van.position.set(0.25, 0, -2.78); van.rotation.y = 0.1; home.add(van);
  const load = new Builder(), LEATHER = 0x8a5230, BRASS = 0xe0b45a;
  const bag = (k: Builder, w: number, h: number, d: number, colour: number, x: number, up: number, z: number, ry = 0, trim = LEATHER) => { k.push(x, up, z, ry); k.box(w, h, d, colour, 0, 0, 0, { r: 0.045 }); for (const s of [-0.29, 0.29]) k.box(0.05, h + 0.012, d + 0.014, trim, s * w, -0.006, 0, { r: 0.012 }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const e of [0.02, h - 0.09]) k.box(0.08, 0.07, 0.06, trim, sx * (w / 2 - 0.036), e, sz * (d / 2 - 0.026), { r: 0.02 }); for (const s of [-0.29, 0.29]) k.box(0.045, 0.04, 0.02, BRASS, s * w, h * 0.6, d / 2 + 0.012, { r: 0.006 }); k.torus(0.07, 0.014, trim, 0, h + 0.005, 0); k.pop(); };
  const roll = (k: Builder, l: number, r: number, colour: number, x: number, up: number, z: number, ry = 0) => { k.push(x, up, z, ry); k.cyl(r, r, l, colour, 0, r - l / 2, 0, { rz: -Math.PI / 2, seg: 16 }); for (const s of [-0.28, 0.28]) k.cyl(r + 0.008, r + 0.008, 0.035, LEATHER, s * l, r - 0.0175, 0, { rz: -Math.PI / 2, seg: 16 }); for (const s of [-1, 1]) k.cyl(r * 0.6, r * 0.6, 0.01, 0xf0e2c4, s * (l / 2 + 0.002), r - 0.005, 0, { rz: -Math.PI / 2, seg: 14 }); k.pop(); };
  bag(load, 0.86, 0.36, 0.5, 0xc8503a, 1.0, 2.115, 0.28); bag(load, 0.74, 0.3, 0.46, 0xe9c06a, 0.14, 2.115, 0.28); bag(load, 0.62, 0.24, 0.4, 0x4c6f9c, 0.96, 2.495, 0.28, 0.1); roll(load, 0.78, 0.13, 0x6f8f5a, 0.13, 2.44, 0.28); roll(load, 0.8, 0.14, 0xd98a4a, -0.7, 2.115, 0.3); roll(load, 0.7, 0.11, 0x9c5a7a, -0.7, 2.395, 0.3);
  // Ropes over the load, tied down to the rack.
  for (const [x, h] of [[1.22, 2.5], [0.72, 2.5], [0.36, 2.72], [-0.1, 2.72], [-0.5, 2.64], [-0.92, 2.64]]) van.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x, 2.13, 0.64], [x, (2.13 + h) / 2, 0.59], [x, h - 0.02, 0.5], [x, h + 0.012, 0.28], [x, h - 0.02, 0.06], [x, 2.13, -0.05]].map(p => new THREE.Vector3(...(p as [number, number, number]))), false, 'catmullrom', 0.2), 40, 0.007, 6), new THREE.MeshStandardMaterial({ color: 0xdcc79a, roughness: 1 }))); van.add(load.mesh());

  // A striped awning over the side of the van.
  const stripes = paint(512, 64, c => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f6e9cf' : '#d2603f'; c.fillRect(i * 32, 0, 32, 64); } }), cloths = new THREE.MeshLambertMaterial({ map: stripes, side: THREE.DoubleSide, emissive: 0x4a2410 });
  { const g = new THREE.PlaneGeometry(3.1, 1.25, 24, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -0.07 * Math.sin((p.getY(i) / 1.25 + 0.5) * Math.PI)); g.computeVertexNormals(); const m = new THREE.Mesh(g, cloths); m.rotation.set(-Math.PI / 2 + 0.17, 0, 0); m.position.set(0.3, 1.93, -1.24); m.castShadow = true; home.add(m);
    const shape = new THREE.Shape(); shape.moveTo(-1.55, 0.02); for (let i = 0; i < 16; i++) { const x = -1.55 + i * 3.1 / 16; shape.lineTo(x, -0.1); shape.quadraticCurveTo(x + 3.1 / 32, -0.2, x + 3.1 / 16, -0.1); } shape.lineTo(1.55, 0.02); const v = new THREE.ShapeGeometry(shape, 6), q = v.attributes.position, uv = v.attributes.uv; for (let i = 0; i < q.count; i++) uv.setXY(i, q.getX(i) / 3.1 + 0.5, 0.5); const fringe = new THREE.Mesh(v, cloths); fringe.position.set(0.3, 1.82, -0.62); home.add(fringe); }
  for (const x of [-1.22, 1.82]) { b.cyl(0.02, 0.024, 2.02, 0xe9dcc0, x, 0, -0.64, { seg: 14 }); b.sphere(0.036, 0xc89049, x, 2.04, -0.64, { seg: 14 }); }

  // Seats: a log, a travelling trunk and another log.
  const log = (x: number, z: number, ry: number, l: number) => set(timber(0.205, l, x * 7 + 20), x, 0.2, z, ry);
  const seats = [{ x: -1.5, z: -0.05, ry: 1.12 }, { x: -0.77, z: -1.12, ry: 0.2 }, { x: 1.4, z: -0.2, ry: -0.42 }];
  log(seats[0].x, seats[0].z, seats[0].ry, 0.95); log(seats[2].x, seats[2].z, seats[2].ry, 1.05); bag(b, 0.78, 0.4, 0.46, 0x6d8c6a, seats[1].x, 0, seats[1].z, seats[1].ry);

  // Luggage still to be stowed, a lantern on a crate, the kettle, firewood, flowers and stones along the edge.
  bag(b, 0.72, 0.5, 0.26, 0xc8503a, -2.35, 0, -1.55, 0.25); bag(b, 0.56, 0.38, 0.24, 0xe9c06a, -2.3, 0, -1.12, 0.42); roll(b, 0.6, 0.11, 0x6f8f5a, -2.36, 0.53, -1.55, 0.25);
  const lantern = (x: number, z: number, up = 0, s = 1, colour = 0xb83a2a) => { set(hurricane(colour), x, up, z, 0.35).scale.setScalar(s); halo(x, up + 0.15 * s, z, 0.8 * s, 0xffa040, 0.42); const l = new THREE.PointLight(0xffa850, 0.7, 1.8, 1.8); l.position.set(x, up + 0.16 * s, z + 0.14); home.add(l); };
  set(crate(0.54, 0.36, 0.4), 2.32, 0, -1.0, -0.2); lantern(2.32, -1.0, 0.378, 1.05, 0x2f6a5a); lantern(-0.95, 1.0, 0, 1.2);
  set(kettle(0x35698a), 0.86, 0.02, 0.5, -0.4);
  // Firewood: a stack of six, none quite straight.
  for (const [i, [x, up, r0]] of [[-0.24, 0.1, 0.1], [-0.03, 0.095, 0.095], [0.18, 0.105, 0.105], [-0.13, 0.265, 0.09], [0.08, 0.27, 0.095], [-0.03, 0.43, 0.085]].entries()) { const o = timber(r0, 0.58 + (i % 3) * 0.03, 60 + i), a = 0.35 - Math.PI / 2 + (i % 2 ? 0.05 : -0.04); set(o, 2.32 + x * Math.cos(0.35), up, 0.5 - x * Math.sin(0.35), a); }
  const f2 = seeded(31); for (let i = 0; i < 240; i++) { const a = f2() * Math.PI * 2, d = 3 + f2() * 3.4, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.98; if (z > 2.6 || (Math.abs(x - 0.3) < 5.4 && z > -4.2 && z < -1.2)) continue; const s = 0.6 + f2() * 0.7; at(x, z, f2() * 6); for (let k = 0; k < 5; k++) b.cone(0.022 * s, 0.26 * s, [0x5f7f3f, 0x7d9a4c, 0x4f6d38][k % 3], (f2() - 0.5) * 0.16, 0, (f2() - 0.5) * 0.16, { rz: (f2() - 0.5) * 0.7, rx: (f2() - 0.5) * 0.5, seg: 5 }); if (i % 3 === 0) b.sphere(0.04 * s, [0xf4d35e, 0xf6efe2, 0xe58a9a][i % 9 / 3 | 0], 0, 0.27 * s, 0, { sy: 0.6, seg: 8 }); off(); }
  for (let i = 0; i < 26; i++) { const a = Math.PI + 0.1 + i / 25 * 2.94, d = 6.2 + f2() * 0.3, s = 0.16 + f2() * 0.26; set(stone(s, i + 90), Math.cos(a) * d, s * 0.35, Math.sin(a) * d, f2() * 6); }

  // Lights strung from tent to van to tent.
  for (const [from, to, sag] of [[[-4.076, 1.83, -3.856], [-1.22, 2.04, -0.64], 0.3], [[1.82, 2.04, -0.64], [3.726, 1.95, -2.156], 0.22], [[-1.22, 2.04, -0.64], [1.82, 2.04, -0.64], 0.14]] as [number[], number[], number][]) { const wire: THREE.Vector3[] = [], n = 24; for (let i = 0; i <= n; i++) { const t = i / n; wire.push(new THREE.Vector3(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - Math.sin(t * Math.PI) * sag, from[2] + (to[2] - from[2]) * t)); }
    home.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: 0x2b2230 }))); home.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire), 60, 0.0065, 6), new THREE.MeshLambertMaterial({ color: 0x2b2230 }))); for (let i = 2; i < n; i += 4) { const p = wire[i]; b.cyl(0.014, 0.014, 0.035, 0x2b2230, p.x, p.y - 0.035, p.z, { seg: 10 }); lit.sphere(0.034, 0xffe2a0, p.x, p.y - 0.062, p.z, { sy: 1.25, seg: 14 }); halo(p.x, p.y - 0.05, p.z, 0.36, 0xffb755, 0.6); } }
  const porch = new THREE.PointLight(0xffc37a, 3.5, 4.5, 1.6); porch.position.set(0.2, 1.7, -1); home.add(porch);
  home.add(b.mesh()); home.add(lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), false));

  // Where hands go, in each friend's own frame: x to their left as they look out, z ahead of them.
  const HANDS = [[{ side: 1, x: 0.04, y: 0.74, z: 0.38, tilt: 0.12, yaw: 0 }, { side: -1, x: 0.04, y: 0.762, z: 0.2, tilt: 0.12, yaw: 0 }], [{ side: 1, x: 0.1, y: 0.84, z: 0.3 }, { side: -1, x: -0.12, y: 0.68, z: 0.31 }], [{ side: 1, x: 0.36, y: 0.8, z: 0.34, tilt: -0.3, yaw: Math.PI / 2 }, { side: -1, x: -0.05, y: 0.67, z: 0.36, tilt: 0.5, yaw: 0.9, elbow: [-1, 0.5, 0.75] as [number, number, number] }]];
  const sitters = seats.map((s, i) => { const [wx, wz] = world(s.x, s.z), rot = s.ry + turn; return { x: wx, z: wz, y: base - 0.02, rot, grip: HANDS[i].map(h => ({ ...h, k: 1, x: wx + h.x * Math.cos(rot) + h.z * Math.sin(rot), y: base + h.y, z: wz - h.x * Math.sin(rot) + h.z * Math.cos(rot) })) }; });
  /** Everything held is fixed to the fist that was really drawn, so nothing can float beside a hand. */
  const equip = (fists: THREE.InstancedMesh) => {
    home.updateMatrixWorld(); const back = home.matrixWorld.clone().invert(), m = new THREE.Matrix4();
    const fist = (i: number, h: number) => { const want = new THREE.Vector3(sitters[i].grip[h].x, sitters[i].grip[h].y, sitters[i].grip[h].z), p = new THREE.Vector3(); let best = 1e9; const out = new THREE.Matrix4(); for (let n = 0; n < fists.count; n++) { fists.getMatrixAt(n, m); const d = p.setFromMatrixPosition(m).distanceTo(want); if (d < best) { best = d; out.copy(m); } } out.premultiply(back); const x = new THREE.Vector3(), yy = new THREE.Vector3(), z = new THREE.Vector3(); out.extractBasis(x, yy, z); return { at: new THREE.Vector3().setFromMatrixPosition(out), axis: z.normalize(), off: best }; };
    const wood = new THREE.MeshLambertMaterial({ color: 0x7a5232 }), up = new THREE.Vector3(0, 1, 0), put = (g: THREE.BufferGeometry, mat: THREE.Material, p: THREE.Vector3, q: THREE.Quaternion) => { const o = new THREE.Mesh(g, mat); o.position.copy(p); o.quaternion.copy(q); o.castShadow = true; home.add(o); return o; };
    const a = fist(0, 0), qa = new THREE.Quaternion().setFromUnitVectors(up, a.axis), tip = a.at.clone().addScaledVector(a.axis, 0.94);
    put(new THREE.CylinderGeometry(0.008, 0.014, 1.26, 8), wood, a.at.clone().addScaledVector(a.axis, 0.35), qa); put(new THREE.CapsuleGeometry(0.038, 0.035, 6, 16), new THREE.MeshLambertMaterial({ color: 0xfff3e2, emissive: 0x6a4028 }), tip, qa);
    // The mug hangs from the fist by its handle.
    const cup = fist(1, 0), k = new Builder(), away = new THREE.Vector3(-0.075, 0, 0.02); k.cyl(0.056, 0.05, 0.12, 0xe9e2d2, 0, -0.06, 0, { seg: 20 }); k.cyl(0.05, 0.05, 0.006, 0x5a3420, 0, 0.052, 0, { seg: 20 }); k.torus(0.055, 0.006, 0x2f6f8f, 0, 0.058, 0, { rx: Math.PI / 2 }); const mug = k.mesh(); mug.position.copy(cup.at).add(away); home.add(mug); const grip = new Builder(); grip.torus(0.036, 0.009, 0xe9e2d2, 0, 0, 0); const ear = grip.mesh(); ear.position.copy(cup.at).addScaledVector(away, 0.3); home.add(ear);
    for (let i = 0; i < 4; i++) halo(mug.position.x + Math.sin(i * 1.7) * 0.02, mug.position.y + 0.1 + i * 0.06, mug.position.z, 0.1 + i * 0.03, 0xfff0dc, 0.16 - i * 0.03);
    // A toasted marshmallow on a short stick in the other hand.
    const twig = fist(1, 1); if (twig.axis.y < 0) twig.axis.negate(); const qt = new THREE.Quaternion().setFromUnitVectors(up, twig.axis); put(new THREE.CylinderGeometry(0.007, 0.009, 0.36, 10), wood, twig.at.clone().addScaledVector(twig.axis, 0.02), qt); const toast = put(new THREE.CapsuleGeometry(0.036, 0.034, 8, 20), new THREE.MeshLambertMaterial({ color: 0xf6d9ae, emissive: 0x3a2010 }), twig.at.clone().addScaledVector(twig.axis, 0.17), qt); toast.scale.y = 1.05;
    // The strumming hand is in front of the strings, over the sound hole; the neck runs through the other.
    const neck = fist(2, 0), strum = fist(2, 1), S = 0.8, GAP = 0.052 + 0.044 * S - 0.0635 * S + 0.02, box = guitar(), rot = seats[2].ry, toward = new THREE.Vector3(Math.sin(rot), 0.16, Math.cos(rot)).normalize(), span = neck.at.clone().sub(strum.at), zz = toward.clone().addScaledVector(span.clone().normalize(), -toward.dot(span.clone().normalize())).normalize(), along = span.clone().addScaledVector(zz, GAP).normalize(); zz.addScaledVector(along, -zz.dot(along)).normalize();
    box.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(along, new THREE.Vector3().crossVectors(zz, along).normalize(), zz)); box.scale.setScalar(S); box.position.copy(strum.at).addScaledVector(along, 0.03 * S).addScaledVector(zz, -(GAP + 0.044 * S)); home.add(box);
    return [a.off, fist(0, 1).off, cup.off, twig.off, neck.off, strum.off];
  };
  return { base, sitters, equip, eye: (x: number, up: number, z: number) => { const [wx, wz] = world(x, z); return new THREE.Vector3(wx, base + up, wz); } };
}
