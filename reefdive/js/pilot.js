import * as THREE from '/templates/lib/three.module.min.js';
import { makePerson, wear, clothMap, PART } from '/templates/lib/person.js?v=1';
import { clamp } from './world.js?v=1';
import { water } from './water.js?v=1';
import { Shape, place } from './shapes.js?v=1';
const V = (x, y, z) => new THREE.Vector3(x, y, z), INK = 0x15191c, STEEL = 0x9aa4a6, SHELL = 0xb9b7a8, LEATHER = 0x4a3a2c;
const rounded = (w, h, d, r, n = 5) => { const g = new THREE.BoxGeometry(w, h, d, n, n, n), p = g.attributes.position, m = g.attributes.normal, a = V(), b = V(); for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); b.set(clamp(a.x, -w / 2 + r, w / 2 - r), clamp(a.y, -h / 2 + r, h / 2 - r), clamp(a.z, -d / 2 + r, d / 2 - r)); a.sub(b).normalize(); m.setXYZ(i, a.x, a.y, a.z); p.setXYZ(i, b.x + a.x * r, b.y + a.y * r, b.z + a.z * r); } return g; };
const LIT = 'outgoingLight += diffuseColor.rgb * vec3(.24,.20,.145);'; // the cabin lamp

// Cabin behind the dome: padded shell, seat, side consoles and two small screens. Nose is -z.
export function makeCabin() {
  const s = new Shape(), add = (g, c, ...p) => s.add(g, c, place(...p));
  s.add(new THREE.CylinderGeometry(0.93, 0.9, 0.52, 40, 1, true).rotateX(Math.PI / 2), 0x5d6260, place(0, 0, -0.7)); add(new THREE.CircleGeometry(0.93, 40).rotateY(Math.PI), 0x4b504f, 0, 0, -0.47);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.31; add(rounded(0.4, 0.05, 0.4, 0.024, 3), SHELL, Math.cos(a) * 0.885, Math.sin(a) * 0.885, -0.7, 0, 0, a + Math.PI / 2); }
  for (const z of [-0.94]) add(new THREE.TorusGeometry(0.9, 0.02, 8, 48), INK, 0, 0, z);
  // Bulkhead: racks, breakers, gauges, oxygen bottles.
  for (const m of [-1, 1]) {
    add(rounded(0.36, 0.42, 0.12, 0.02, 3), 0x353b3c, m * 0.52, 0.27, -0.53); for (let i = 0; i < 4; i++) { add(new THREE.BoxGeometry(0.31, 0.075, 0.02), i % 2 ? 0x232829 : 0x3f4748, m * 0.52, 0.42 - i * 0.1, -0.598); for (let k = 0; k < 5; k++) add(new THREE.CylinderGeometry(0.009, 0.009, 0.02, 8).rotateX(Math.PI / 2), [0xc33a22, 0xd9d6c8, 0x3f8f5c, 0xd9d6c8, 0xe0a020][(k + i) % 5], m * 0.52 - 0.11 + k * 0.055, 0.42 - i * 0.1, -0.612); }
    add(new THREE.CapsuleGeometry(0.075, 0.42, 6, 16), m > 0 ? 0x2d6a4a : 0xd8d5c6, m * 0.62, -0.24, -0.56); add(new THREE.CylinderGeometry(0.025, 0.03, 0.06, 10), STEEL, m * 0.62, 0.05, -0.56); add(new THREE.TorusGeometry(0.079, 0.008, 6, 20).rotateX(Math.PI / 2), INK, m * 0.62, -0.12, -0.56);
    // Armrest console with the stick mount
    add(rounded(0.17, 0.12, 0.5, 0.03), 0x2a3032, m * 0.335, -0.51, -1.03); add(rounded(0.13, 0.02, 0.4, 0.009, 3), 0x3b4345, m * 0.335, -0.447, -1.04); for (let k = 0; k < 4; k++) add(new THREE.CylinderGeometry(0.01, 0.012, 0.018, 10), [0xc33a22, 0xd9d6c8, 0xe0a020, 0xd9d6c8][k], m * 0.335 + (k % 2 - 0.5) * 0.05, -0.432, -0.9 + (k >> 1) * 0.04); add(new THREE.CylinderGeometry(0.03, 0.045, 0.04, 16), 0x111416, m * 0.335, -0.425, -1.13);
    // Screens on arms, facing the pilot
    s.tube([V(m * 0.42, -0.52, -1.18), V(m * 0.58, -0.46, -1.26), V(m * 0.57, -0.36, -1.32)], () => 0.014, 8, (w, k) => k.set(STEEL)); add(rounded(0.2, 0.14, 0.02, 0.009, 3), INK, m * 0.57, -0.3, -1.32, 0, m * 0.75 + Math.PI);
  }
  // Seat and floor
  add(rounded(0.46, 0.13, 0.48, 0.055), LEATHER, 0, -0.655, -0.88, 0.1); add(rounded(0.42, 0.64, 0.1, 0.045), LEATHER, 0, -0.27, -0.6, 0.06); add(rounded(0.27, 0.19, 0.08, 0.036), LEATHER, 0, 0.2, -0.6, 0.02); for (const m of [-1, 1]) { add(rounded(0.07, 0.56, 0.07, 0.03), 0x33281f, m * 0.21, -0.29, -0.65, 0.06); add(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 8), STEEL, m * 0.06, 0.09, -0.58); }
  add(rounded(0.5, 0.14, 0.4, 0.03, 3), 0x252a2c, 0, -0.77, -0.8); add(new THREE.BoxGeometry(0.72, 0.02, 0.62), 0x3a4142, 0, -0.9, -0.95); for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(0.7, 0.008, 0.016), 0x565f60, 0, -0.887, -0.7 - i * 0.085);
  const cabin = new THREE.Mesh(s.build(), water(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, side: THREE.DoubleSide }), { echo: 0, end: 'outgoingLight += diffuseColor.rgb * vec3(.15,.125,.09);' }));
  const glass = new THREE.MeshBasicMaterial({ color: 0x2f9c9c }); for (const m of [-1, 1]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.12), glass); o.position.set(m * (0.57 - 0.0085), -0.3, -1.311); o.rotation.y = m * -0.75; cabin.add(o); }
  return cabin;
}

// The pilot of NOOR 2: seated, hands on both sticks.
export function makePilot(data) {
  const NAVY = '#1d3548', map = clothMap((g, seam) => {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = NAVY; g.fillRect(0, 0, 1024, 758); g.globalCompositeOperation = 'source-over';
    for (const c of [256, 768]) for (const m of [-1, 1]) { g.fillStyle = '#b8681a'; g.beginPath(); g.moveTo(c + m * 62, -5); g.lineTo(c + m * 84, 84); g.lineTo(c + m * 260, 100); g.lineTo(c + m * 260, -5); g.fill(); g.fillStyle = '#cfd2cb'; g.beginPath(); g.moveTo(c + m * 84, 84); g.lineTo(c + m * 260, 100); g.lineTo(c + m * 260, 113); g.lineTo(c + m * 86, 97); g.fill(); }
    seam([[256, 0], [256, 760]], 0.75, 5); g.fillStyle = '#6f7577'; g.fillRect(254, 60, 2, 640); for (const x of [160, 276]) { seam([[x, 250], [x + 76, 250], [x + 76, 342], [x + 38, 354], [x, 342], [x, 250]], 0.55); seam([[x, 276], [x + 76, 276]], 0.6, 3); }
    g.fillStyle = '#f3efe0'; g.fillRect(278, 206, 72, 26); g.fillStyle = '#10212f'; g.font = '700 20px "Funnel Display", Arial'; g.textAlign = 'center'; g.fillText('NOOR 2', 314, 226); g.fillStyle = '#f0a81a'; g.beginPath(); g.arc(204, 214, 19, 0, 7); g.fill(); g.strokeStyle = '#10212f'; g.lineWidth = 3; g.beginPath(); g.arc(204, 214, 11, 0, 7); g.moveTo(204, 203); g.lineTo(204, 225); g.moveTo(193, 214); g.lineTo(215, 214); g.stroke();
    seam([[40, 190], [472, 190]], 0.25); seam([[552, 190], [984, 190]], 0.4); seam([[0, 640], [1024, 640]], 0.5, 4);
  });
  const p = makePerson(data, (part, x) => part === PART.hand ? 'skin' : part <= PART.hair ? undefined : part === PART.shoe ? '#1b1c1e' : part === PART.sleeve && Math.abs(x) > 0.655 ? '#0f1c27' : part === PART.torso ? undefined : NAVY, kind => water(kind === 'skin' ? new THREE.MeshStandardMaterial({ map: data.face, color: 0xd9ac8a, roughness: 0.5, envMapIntensity: 0.8 }) : kind === 'hair' ? new THREE.MeshStandardMaterial({ map: data.hair, color: 0x8d8078, alphaTest: 0.32, side: THREE.DoubleSide, roughness: 0.62 }) : new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.86, side: THREE.DoubleSide }), { echo: 0, end: kind === 'cloth' ? LIT : 'outgoingLight += diffuseColor.rgb * vec3(.13,.105,.075);' }));
  p.root.position.set(0, -1.47, -0.8); p.root.rotation.y = Math.PI;
  const kit = water(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.15 }), { echo: 0, end: LIT }), solid = (s, joint) => { const m = new THREE.Mesh(s.build(), kit); m.castShadow = true; return joint ? wear(p, joint, m) : m; };
  // Radio headset
  const set = new Shape(), arc = Array.from({ length: 15 }, (_, i) => { const a = -0.1 + i / 14 * (Math.PI + 0.2); return V(Math.cos(a) * 0.107, 1.685 + Math.sin(a) * 0.132, 0.012); }); set.tube(arc, w => 0.0085 + 0.004 * Math.sin(w * Math.PI), 8, (w, k) => k.set(0x17191b));
  for (const m of [-1, 1]) { set.add(new THREE.CylinderGeometry(0.036, 0.039, 0.034, 24).rotateZ(Math.PI / 2), 0x17191b, place(m * 0.106, 1.65, 0.012, 0, 0, 0, 1, 1.18, 1)); set.add(new THREE.CylinderGeometry(0.025, 0.03, 0.012, 24).rotateZ(-m * Math.PI / 2), 0xe0861c, place(m * 0.127, 1.65, 0.012, 0, 0, 0, 1, 1.18, 1)); }
  set.tube([V(0.122, 1.63, 0.03), V(0.115, 1.585, 0.09), V(0.075, 1.572, 0.142), V(0.034, 1.578, 0.158)], () => 0.0035, 6, (w, k) => k.set(0x202325)); set.add(new THREE.SphereGeometry(0.0115, 12, 8), 0x0c0d0e, place(0.03, 1.579, 0.159)); solid(set, 'Head');
  // Stand collar, open at the throat
  const collar = new Shape(), open = 0.62, tilt = place(0, 1.522, -0.004, Math.PI / 2 + 0.24, 0, 0, 0.081, 0.071, 1); collar.add(new THREE.TorusGeometry(1, 0.075, 10, 44, Math.PI * 2 - open).rotateZ(Math.PI / 2 + open / 2).scale(1, 1, 0.26), 0x14263a, tilt); for (const m of [-1, 1]) collar.add(new THREE.SphereGeometry(0.075, 10, 8).scale(1, 1, 0.26).translate(Math.sin(open / 2) * m, Math.cos(open / 2), 0), 0x14263a, tilt); solid(collar, 'Spine2');
  // Sticks: they move with the controls and the hands go with them.
  const sticks = [1, -1].map(m => { const s = new Shape(); s.tube([V(0, 0, 0), V(0, 0.03, 0), V(0, 0.05, 0)], w => 0.026 - w * 0.014, 12, (w, k) => k.set(0x0f1112)); s.tube([V(0, 0.05, 0), V(0, 0.09, 0), V(0, 0.155, 0), V(0, 0.175, 0.004)], w => 0.016 + 0.003 * Math.sin(w * 9), 12, (w, k) => k.set(0x1c1f21)); s.add(new THREE.CylinderGeometry(0.007, 0.007, 0.01, 10), 0xd2391f, place(0, 0.192, 0)); const o = solid(s); o.position.set(m * 0.335, 1.052, 0.33); p.root.add(o); return o; });
  for (const [side, m] of [['Left', 1], ['Right', -1]]) p.leg(side, V(m * 0.2, 0.2, 1), V(m * -0.02, -1, -0.72), V(m * 0.12, -0.05, 1));
  const at = V(), elbow = V(), fingers = V(), palm = V(), grip = V(); let look = 0, nod = 0, a = 0, b = 0, c = 0;
  p.pose = (s, dt, time) => {
    const k = 1 - Math.exp(-dt * 5), glance = Math.sin(time * 0.31) * Math.sin(time * 0.173 + 1) * 0.3, turn = clamp((s.turn || 0) * 1.4, -1, 1);
    look += (clamp(turn * 0.55 + glance, -0.75, 0.75) - look) * k; nod += (clamp(-s.pitch * 0.4 + 0.05 + Math.sin(time * 0.23) * 0.05 - s.lift * 0.12, -0.35, 0.4) - nod) * k; a += (clamp(s.thrust, -1, 1) - a) * k; b += (turn - b) * k; c += (clamp(s.lift, -1, 1) - c) * k;
    const breath = Math.sin(time * 1.5) * 0.008; p.bone.Spine1.rotation.set(0.02 + breath, 0, 0); p.bone.Spine2.rotation.x = -breath * 0.6; p.bone.Neck.rotation.set(nod * 0.4, look * 0.35, 0); p.bone.Head.rotation.set(nod * 0.6, look * 0.65, look * -0.06);
    sticks[1].rotation.set(a * 0.24, 0, b * 0.22); sticks[0].rotation.set(c * -0.26, 0, 0);
    [['Left', 1], ['Right', -1]].forEach(([side, m], i) => { grip.set(0, 0.112, 0).applyQuaternion(sticks[i].quaternion).add(sticks[i].position); at.copy(grip).add(fingers.set(m * 0.046, 0.012, -0.074)); elbow.set(m * 0.55, -1, -0.35); p.reach(side, at, elbow, fingers.set(m * -0.1, -0.12, 1), palm.set(-m, 0, -0.1)); });
  };
  p.pose({ turn: 0, thrust: 0, lift: 0, pitch: 0 }, 1, 0); return p;
}
