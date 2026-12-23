import * as THREE from '/templates/lib/three.module.min.js';
import { makePerson, wear, clothMap, PART } from '/templates/lib/person.js?v=1';
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Full-cut flying helmet, authored around the pilot's own head. The edge rises over the brow and drops behind the ears.
function helmet() {
  const N = 72, M = 30, C = v3(0, 1.678, 0.022), edge = a => { const f = Math.abs(a) / Math.PI; return 1.24 + smooth(0.3, 0.47, f) * 1.12 - smooth(0.7, 1, f) * 0.1; };
  const at = (a, t, grow) => { const low = Math.max(0, t - Math.PI / 2), r = Math.sin(Math.min(t, Math.PI / 2)) * (1 - 0.2 * low * low); return v3(Math.sin(a) * r * (0.119 + grow), C.y + Math.cos(t) * (0.137 + grow) * (low > 0 ? 0.92 : 1), C.z + Math.cos(a) * r * (0.139 + grow) - low * 0.012); };
  const P = [], K = [], I = [], col = new THREE.Color(), sheet = (grow, paint, flip) => { const base = P.length / 3; for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) { const a = (i / N * 2 - 1) * Math.PI, t = Math.max(0.001, j / M * edge(a)), p = at(a, t, grow); P.push(p.x, p.y, p.z); col.set(paint(p, a, t)); K.push(col.r, col.g, col.b); } for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const o = base + i * (M + 1) + j, e = o + M + 1; flip ? I.push(o, e, o + 1, e, e + 1, o + 1) : I.push(o, o + 1, e, e, o + 1, e + 1); } };
  sheet(0, () => '#e6e1d6'); sheet(-0.012, () => '#141619', true);
  { const base = P.length / 3, L = 60, back = edge(Math.PI), span = back + edge(0); col.set('#a3241a'); for (let i = 0; i <= L; i++) { const t = -back + i / L * span, q = at(t < 0 ? Math.PI : 0, Math.max(0.001, Math.abs(t)), 0.0012); for (const x of [-0.019, 0.019]) { P.push(x, q.y - 0.0012, q.z); K.push(col.r, col.g, col.b); } if (i < L) I.push(base + i * 2, base + i * 2 + 2, base + i * 2 + 1, base + i * 2 + 1, base + i * 2 + 2, base + i * 2 + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeVertexNormals(); return { g, at, edge };
}
const paint = (g, c) => { const n = g.attributes.position.count, k = new THREE.Color(c), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }, tube = (points, r, c, closed = false, n = 60) => paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed), n, r, 8, closed), c);

export function makeRider(data, tune) {
  const SUIT = '#2b333c', map = clothMap((g, seam) => {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = SUIT; g.fillRect(0, 0, 1024, 758); g.globalCompositeOperation = 'source-over';
    for (const c of [256, 768]) for (const m of [-1, 1]) { g.fillStyle = '#8f2a1e'; g.beginPath(); g.moveTo(c + m * 105, -5); g.lineTo(c + m * 118, 70); g.lineTo(c + m * 270, 96); g.lineTo(c + m * 270, -5); g.fill(); g.fillStyle = '#101215'; g.fillRect(c + m * 78 - 17, 0, 34, 760); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(c + m * 78 - 13, 0, 2, 760); g.fillRect(c + m * 78 + 11, 0, 2, 760); }
    g.fillStyle = '#101215'; g.fillRect(170, 250, 172, 30); g.fillRect(660, 190, 216, 34); g.fillStyle = '#9aa0a6'; g.fillRect(238, 246, 36, 38); g.fillStyle = '#101215'; g.fillRect(246, 254, 20, 22); seam([[256, 0], [256, 250]], 0.7, 4);
  });
  const p = makePerson(data, (part, x) => part === PART.hair || part === PART.trousers || part === PART.shoe ? null : part === PART.hand ? '#17181b' : part === PART.sleeve ? (Math.abs(x) > 0.655 ? '#101215' : SUIT) : undefined, kind => tune(kind === 'skin' ? new THREE.MeshStandardMaterial({ map: data.face, color: 0xd9b7a2, roughness: 0.6 }) : new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.82, side: THREE.DoubleSide })));
  // Lying face down: head to the nose of the wing, chest to the sand.
  p.root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(v3(0, 0, -1), v3(1, 0, 0), v3(0, -1, 0))); p.root.position.set(0.4 - 1.438, -1.17, 0);
  const shell = tune(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide })), matt = tune(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })), lens = tune(new THREE.MeshStandardMaterial({ color: 0x5a2c12, roughness: 0.06, metalness: 0.85, envMapIntensity: 1.6, side: THREE.DoubleSide }));
  const put = (g, m, joint = 'Head') => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return wear(p, joint, o); }, h = helmet(); put(h.g, shell);
  put(tube(Array.from({ length: 48 }, (_, i) => { const a = (i / 48 * 2 - 1) * Math.PI; return h.at(a, h.edge(a), -0.005); }), 0.0075, '#15171a', true, 140), matt);
  for (const [a, t, l] of [[0.42, 0.62, 0.3], [-0.42, 0.62, 0.3], [2.5, 0.75, 0.32], [-2.5, 0.75, 0.32], [1.35, 0.8, 0.26], [-1.35, 0.8, 0.26]]) put(tube([0, 0.5, 1].map(k => h.at(a, t + (k - 0.5) * l * 1.6, -0.0042)), 0.0062, '#0c0d0f', false, 12), matt);
  for (const m of [-1, 1]) { put(tube([v3(m * 0.104, 1.6, 0.03), v3(m * 0.088, 1.562, 0.04), v3(m * 0.055, 1.526, 0.066), v3(m * 0.018, 1.513, 0.08)], 0.0055, '#101215', false, 20), matt); }
  { const b = paint(new THREE.BoxGeometry(0.05, 0.014, 0.02), '#202327'); b.translate(0, 1.512, 0.08); put(b, matt); }
  // Wraparound sunglasses
  const wrap = (a, y) => v3(Math.sin(a) * 0.083, y, 0.022 + Math.cos(a) * 0.121 - Math.max(0, 1.655 - y) * 0.25), W = 32, Hn = 6, gp = [], gi = []; for (let i = 0; i <= W; i++) for (let j = 0; j <= Hn; j++) { const a = (i / W * 2 - 1) * 1.12, u = Math.abs(a), low = 0.029 * Math.min(1, smooth(0, 0.24, u) * 0.75 + 0.25) * (1 - smooth(0.75, 1.2, u) * 0.55), q = wrap(a, 1.683 - 0.014 * smooth(0.6, 1.2, u) * 0 - j / Hn * (low + 0.014)); gp.push(q.x, q.y, q.z); if (i < W && j < Hn) { const o = i * (Hn + 1) + j, e = o + Hn + 1; gi.push(o, o + 1, e, e, o + 1, e + 1); } }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); gg.setIndex(gi); gg.computeVertexNormals(); put(gg, lens); put(tube(Array.from({ length: 21 }, (_, i) => { const a = (i / 20 * 2 - 1) * 1.75, q = wrap(a, 1.684); if (Math.abs(a) > 1.1) q.x = Math.sign(a) * (0.0745 + (Math.abs(a) - 1.1) * 0.03); return q; }), 0.0038, '#101113'), matt);
  // Collar of the flying suit
  put(tube(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 6.283; return v3(Math.sin(a) * 0.084, 1.512 - Math.cos(a) * 0.022, -0.006 + Math.cos(a) * 0.075); }), 0.014, '#1d2329', true, 60), matt, 'Spine2');

  const inv = new THREE.Matrix4(), at = v3(), elbow = v3(), fingers = v3(), palm = v3(), turnTo = v3(); let look = 0, lift = 0;
  // hands: where each hand grips the bar, in the wing's space. holder: the swinging harness.
  p.pose = (f, dt, stand, holder, hands) => {
    const k = 1 - Math.exp(-dt * 6); look += (clamp(-f.stickX, -1, 1) * 0.5 - look) * k; lift += (clamp(f.theta * 0.4 + stand * 0.75, -0.35, 0.8) - lift) * k;
    p.bone.Spine2.rotation.x = -0.12 + stand * 0.1; const up = -1.08 + lift; p.bone.Neck.rotation.set(up * 0.42, 0, look * -0.2); p.bone.Head.rotation.set(up * 0.58, look * 0.7, look * -0.35, 'YXZ');
    p.root.updateMatrix(); inv.multiplyMatrices(holder.matrix, p.root.matrix).invert();
    ['Right', 'Left'].forEach((side, i) => { const m = i ? -1 : 1; // the pilot's right hand is on the +z side of the wing
      const u = clamp(stand, 0, 1); fingers.set(0.55 + u * 0.4, -0.62 * (1 - u), m * (-0.12 + u * 0.3)).normalize(); palm.set(-0.62 * (1 - u), -0.55 * (1 - u), m * u).normalize(); at.copy(hands[i]).addScaledVector(fingers, -0.088).addScaledVector(palm, -0.03); elbow.set(-0.5, -0.1 - u * 0.9, m);
      p.reach(side, at.applyMatrix4(inv), elbow.transformDirection(inv), turnTo.copy(fingers).transformDirection(inv), palm.transformDirection(inv)); });
  };
  return p;
}
