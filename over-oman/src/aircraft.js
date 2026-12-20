// The aircraft: a small twin-engine jet, modelled in code. Nose points along -z, +x is the right wing.

import * as THREE from '/evermile/vendor/three.module.js';

// Skin stretched over a row of cross-sections. Each section is a closed ring of points.
function loft(rings, { closed = true, capStart = false, capEnd = false, vAlong } = {}) {
  const n = rings[0].length, pos = [], uv = [], idx = [];
  rings.forEach((ring, j) => {
    const v = vAlong ? vAlong[j] : j / (rings.length - 1);
    for (let i = 0; i <= n; i++) {
      const p = ring[i % n];
      pos.push(p[0], p[1], p[2]);
      uv.push(i / n, v);
    }
  });
  const row = n + 1;
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const cap = (j, flip) => {
    const ring = rings[j], cx = ring.reduce((s, p) => s + p[0], 0) / n, cy = ring.reduce((s, p) => s + p[1], 0) / n, cz = ring.reduce((s, p) => s + p[2], 0) / n;
    const base = pos.length / 3;
    pos.push(cx, cy, cz); uv.push(0.5, j ? 1 : 0);
    for (let i = 0; i < n; i++) { pos.push(...ring[i]); uv.push(0.5, j ? 1 : 0); }
    for (let i = 0; i < n; i++) { const a = base + 1 + i, b = base + 1 + (i + 1) % n; flip ? idx.push(base, b, a) : idx.push(base, a, b); }
  };
  if (capStart) cap(0, false);
  if (capEnd) cap(rings.length - 1, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // The ring's first and last columns are the same edge; give both the same normal so no seam shows.
  const nor = g.attributes.normal;
  for (let j = 0; j < rings.length; j++) {
    const a = j * row, b = a + n;
    const x = nor.getX(a) + nor.getX(b), y = nor.getY(a) + nor.getY(b), z = nor.getZ(a) + nor.getZ(b), l = Math.hypot(x, y, z) || 1;
    nor.setXYZ(a, x / l, y / l, z / l); nor.setXYZ(b, x / l, y / l, z / l);
  }
  return g;
}

// A symmetrical aerofoil outline: chord runs from z = 0 (leading edge) to z = chord.
function aerofoil(chord, thickness, k = 9) {
  const pts = [];
  const half = (t) => 5 * thickness * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4);
  for (let i = 0; i <= k; i++) { const t = (1 - Math.cos(i / k * Math.PI)) / 2; pts.push([t * chord, half(t) * chord]); }
  for (let i = k - 1; i > 0; i--) { const t = (1 - Math.cos(i / k * Math.PI)) / 2; pts.push([t * chord, -half(t) * chord]); }
  return pts;                              // [z, y] pairs round the section
}

// A lifting surface from a list of stations: { x, y, z (leading edge), chord, thick, lean }.
// `lean` tips the section over (radians) so a winglet can stand up.
function surface(stations, mirror) {
  const rings = stations.map((s) => aerofoil(s.chord, s.thick).map(([z, y]) => {
    const c = Math.cos(s.lean || 0), sn = Math.sin(s.lean || 0);
    return [(s.x - y * sn) * mirror, s.y + y * c, s.z + z];
  }));
  if (mirror < 0) rings.forEach(r => r.reverse());
  return loft(rings, { capEnd: true });
}

function fuselageTexture() {
  const W = 1024, H = 512, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  // u (x) runs round the body from the belly, v (y) from nose to tail.
  g.fillStyle = '#f4f5f3'; g.fillRect(0, 0, W, H);
  const belly = g.createLinearGradient(0, 0, W, 0);
  belly.addColorStop(0, '#c9ced2'); belly.addColorStop(0.13, '#f4f5f3'); belly.addColorStop(0.87, '#f4f5f3'); belly.addColorStop(1, '#c9ced2');
  g.fillStyle = belly; g.fillRect(0, 0, W, H);
  const side = (u, draw) => { draw(u * W); draw((1 - u) * W); };
  // Cheat line: red over green, sweeping up toward the tail.
  for (const [col, off, wd] of [['#c8102e', 0, 15], ['#0b7a3b', 19, 6]]) side(0.285, (x) => {
    const dir = x < W / 2 ? 1 : -1;
    g.fillStyle = col; g.beginPath();
    for (let v = 0.1; v <= 1.001; v += 0.02) { const lift = Math.pow(Math.max(0, v - 0.6) / 0.4, 1.6) * 150; g.lineTo(x + dir * (off + lift), v * H); }
    for (let v = 1; v >= 0.099; v -= 0.02) { const lift = Math.pow(Math.max(0, v - 0.6) / 0.4, 1.6) * 150; g.lineTo(x + dir * (off + wd + lift), v * H); }
    g.fill();
  });
  // Cabin windows.
  g.fillStyle = '#131a22';
  for (let i = 0; i < 6; i++) side(0.345, (x) => { g.beginPath(); g.roundRect(x - 13, (0.3 + i * 0.052) * H - 9, 26, 18, 8); g.fill(); });
  // Windscreen wraps over the top of the nose.
  g.beginPath();
  g.moveTo(0.33 * W, 0.2 * H); g.quadraticCurveTo(0.5 * W, 0.135 * H, 0.67 * W, 0.2 * H);
  g.lineTo(0.655 * W, 0.245 * H); g.quadraticCurveTo(0.5 * W, 0.215 * H, 0.345 * W, 0.245 * H); g.closePath(); g.fill();
  g.strokeStyle = '#f4f5f3'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(0.5 * W, 0.13 * H); g.lineTo(0.5 * W, 0.26 * H); g.stroke();
  for (const u of [0.415, 0.585]) { g.beginPath(); g.moveTo(u * W, 0.16 * H); g.lineTo(u * W + (u < 0.5 ? -6 : 6), 0.25 * H); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function createAircraft() {
  const plane = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.32, metalness: 0.15, map: fuselageTexture(), envMapIntensity: 1 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f5f3, roughness: 0.34, metalness: 0.15, side: THREE.DoubleSide });
  const red = new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.36, metalness: 0.15, side: THREE.DoubleSide });
  const dark = new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: 0.5, metalness: 0.6 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.22, metalness: 0.95 });

  // Fuselage, 14.6 m long.
  const L = 14.6, SEG = 28, rings = [], vs = [];
  const prof = [[0, 0.02], [0.012, 0.16], [0.04, 0.36], [0.09, 0.6], [0.16, 0.82], [0.24, 0.94], [0.33, 0.98], [0.5, 0.98], [0.6, 0.94], [0.7, 0.8], [0.8, 0.58], [0.9, 0.36], [0.97, 0.2], [1, 0.1]];
  const radius = (t) => { for (let i = 1; i < prof.length; i++) if (t <= prof[i][0]) { const a = prof[i - 1], b = prof[i], k = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (k * k * (3 - 2 * k)); } return 0.1; };
  const lift = (t) => 0.62 * Math.pow(Math.max(0, t - 0.52) / 0.48, 1.7) - 0.22 * Math.pow(Math.max(0, 0.2 - t) / 0.2, 1.6);
  const stations = [];
  for (let i = 0; i <= 44; i++) stations.push(i < 14 ? (i / 14) ** 1.7 * 0.2 : 0.2 + (i - 14) / 30 * 0.8);
  for (const t of stations) {
    const r = radius(t), ring = [];
    for (let k = 0; k < SEG; k++) { const a = k / SEG * Math.PI * 2; ring.push([Math.sin(a) * r * 0.96, lift(t) - Math.cos(a) * r * 1.04, (t - 0.42) * L]); }
    rings.push(ring); vs.push(t);
  }
  plane.add(new THREE.Mesh(loft(rings, { vAlong: vs, capEnd: true }), paint));

  // Wings with a little sweep and dihedral, ending in winglets.
  const wing = [
    { x: 0.55, y: -0.5, z: -1.75, chord: 2.75, thick: 0.13 },
    { x: 3.2, y: -0.3, z: -1.05, chord: 1.9, thick: 0.115 },
    { x: 6.7, y: -0.02, z: -0.05, chord: 1.02, thick: 0.1 },
    { x: 7.0, y: 0.12, z: 0.1, chord: 0.86, thick: 0.1, lean: 0.75 },
    { x: 7.16, y: 0.55, z: 0.42, chord: 0.6, thick: 0.09, lean: 1.3 },
    { x: 7.2, y: 1.05, z: 0.74, chord: 0.36, thick: 0.08, lean: 1.48 },
  ];
  // Tailplane on top of the fin (a T-tail), and the fin itself built lying down then stood up.
  const tail = [
    { x: 0, y: 2.82, z: 6.35, chord: 1.5, thick: 0.1 },
    { x: 2.55, y: 2.9, z: 7.2, chord: 0.72, thick: 0.09 },
  ];
  for (const m of [1, -1]) {
    plane.add(new THREE.Mesh(surface(wing, m), white));
    plane.add(new THREE.Mesh(surface(tail, m), white));
  }
  const finStations = [
    { x: 0.5, y: 0, z: 3.75, chord: 3.1, thick: 0.1 },
    { x: 2.95, y: 0, z: 6.15, chord: 1.75, thick: 0.1 },
  ];
  const fin = new THREE.Mesh(surface(finStations, 1), red);
  fin.rotation.z = Math.PI / 2;
  plane.add(fin);

  // Engines on short pylons either side of the rear fuselage.
  for (const m of [1, -1]) {
    const er = [], ev = [];
    const eprof = [[0, 0.3], [0.06, 0.41], [0.25, 0.46], [0.6, 0.44], [0.9, 0.34], [1, 0.27]];
    for (const [t, r] of eprof) { const ring = []; for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; ring.push([Math.sin(a) * r, -Math.cos(a) * r, t * 2.5]); } er.push(ring); ev.push(t); }
    const nac = new THREE.Mesh(loft(er, { vAlong: ev }), white);
    nac.position.set(1.42 * m, 0.72, 2.35);
    const intake = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), dark); intake.position.z = 0.03; intake.rotation.y = Math.PI;
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.035, 8, 24), metal); lip.position.z = 0.01;
    const nozzle = new THREE.Mesh(new THREE.CircleGeometry(0.27, 20), dark); nozzle.position.z = 2.49;
    nac.add(intake, lip, nozzle);
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 1.5), white);
    pylon.position.set(0.98 * m, 0.7, 3.45);
    plane.add(nac, pylon);
  }

  // Navigation lights: red on the left tip, green on the right, white strobes.
  const glow = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const light = (color, x, y, z, size) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
    s.position.set(x, y, z); s.scale.setScalar(size); plane.add(s); return s;
  };
  const lights = {
    left: light(0xff2a2a, -7.2, 1.05, 0.9, 0.9), right: light(0x2aff5a, 7.2, 1.05, 0.9, 0.9),
    strobeL: light(0xffffff, -7.2, 1.0, 1.0, 2.6), strobeR: light(0xffffff, 7.2, 1.0, 1.0, 2.6),
    beacon: light(0xff3030, 0, 3.05, 6.8, 2.2), tail: light(0xffffff, 0, 0.75, 8.5, 0.8),
  };
  plane.userData.lights = lights;
  plane.userData.setLights = (time, darkness) => {
    const base = 0.25 + darkness * 0.75;
    lights.left.material.opacity = lights.right.material.opacity = lights.tail.material.opacity = base;
    const p = time % 1.4;
    const flash = (p < 0.05 || (p > 0.13 && p < 0.18)) ? 1 : 0;
    lights.strobeL.material.opacity = lights.strobeR.material.opacity = flash * base;
    lights.beacon.material.opacity = (Math.sin(time * 5.2) > 0.86 ? 1 : 0) * base;
  };
  return plane;
}
