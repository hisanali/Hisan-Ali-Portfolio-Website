// Qamar Motors: real-time 3D showroom. The car is built entirely in code: one smooth
// swept body with carved wheel arches, a teardrop glass canopy, dished wheels, an interior
// and flush light bars, on a reflective turntable lit by a code-built studio.
import * as THREE from '/templates/lib/three.module.min.js';

const QM = window.QM;
const stage = document.getElementById('stage');
const canvas = document.getElementById('car-canvas');
const viewer = document.getElementById('viewer');
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail() {
  stage.classList.remove('gl-on');
  stage.classList.add('no-gl');
  QM.gl = false;
  document.dispatchEvent(new CustomEvent('qm:gl', { detail: false }));
}


/* ---------- helpers ---------- */
const sm = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const g2 = (v) => Math.exp(-v * v);
// rounded end: 0 at the tip, easing to 1 over r
const rnd = (u, r, p) => (u >= r ? 1 : u <= 0 ? 0 : Math.pow(1 - Math.pow(1 - u / r, p), 1 / p));

// Smooth monotone cubic through [x, v] control points (no overshoot, so profiles stay clean).
function curve(pts) {
  const n = pts.length, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (!d[i]) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// Sweep cross-sections along x into one indexed, smooth-shaded surface.
// sec(x, t) -> [y, z]; each ring is resampled by (weighted) arc length so points stay evenly spread.
// Both ends close to a single pole vertex, so there are no caps, seams or gaps.
function sweep(o) {
  const { x0, x1, N, M, sec, closed = true, t0 = 0, t1 = Math.PI * 2, weight = () => 1, post } = o;
  const K = 720, pos = [], col = [], idx = [];
  const ring = (x) => {
    const pts = [], acc = [0];
    for (let k = 0; k <= K; k++) {
      pts.push(sec(x, t0 + (t1 - t0) * k / K));
      if (k) { const a = pts[k - 1], b = pts[k]; acc.push(acc[k - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]) * weight(t0 + (t1 - t0) * (k - 0.5) / K)); }
    }
    const out = [], span = closed ? M : M - 1;
    let k = 0;
    for (let j = 0; j < M; j++) {
      const target = acc[K] * j / span;
      while (k < K - 1 && acc[k + 1] < target) k++;
      const f = clamp((target - acc[k]) / ((acc[k + 1] - acc[k]) || 1), 0, 1), a = pts[k], b = pts[k + 1];
      out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
    }
    return out;
  };
  const mid = (x0 + x1) / 2, half = (x1 - x0) / 2;
  const add = (x, y, z, dark = 0) => { pos.push(x, y, z); const c = 1 - 0.975 * dark; col.push(c, c, c); };
  add(x0, sec(x0, t0)[0], 0);
  for (let i = 1; i < N; i++) {
    const s = -1 + 2 * i / N, x = mid + half * (0.55 * s + 0.45 * Math.sin(s * Math.PI / 2));
    ring(x).forEach(([y, z]) => { if (post) { const r = post(x, y, z); add(x, r[0], r[1], r[2]); } else add(x, y, z); });
  }
  add(x1, sec(x1, t0)[0], 0);
  const R = N - 1, P1 = 1 + R * M, J = closed ? M : M - 1, at = (r, j) => 1 + r * M + (j % M);
  for (let j = 0; j < J; j++) {
    idx.push(0, at(0, j), at(0, j + 1));
    idx.push(P1, at(R - 1, j + 1), at(R - 1, j));
    for (let r = 0; r < R - 1; r++) {
      const a = at(r, j), b = at(r, j + 1), c = at(r + 1, j), d = at(r + 1, j + 1);
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function roundedBox(w, h, d, r) {
  const s = new THREE.Shape();
  const x = w / 2 - r, y = h / 2;
  s.moveTo(-x, -y); s.lineTo(x, -y); s.quadraticCurveTo(x + r, -y, x + r, -y + r); s.lineTo(x + r, y - r);
  s.quadraticCurveTo(x + r, y, x, y); s.lineTo(-x, y); s.quadraticCurveTo(-x - r, y, -x - r, y - r); s.lineTo(-x - r, -y + r); s.quadraticCurveTo(-x - r, -y, -x, -y);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.6, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return g;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const radial = (stops) => canvasTex(128, 128, (x, w, h) => {
  const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, w, h);
});

/* ---------- scene ---------- */
function init() {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL2 unavailable');
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 120);

  // studio environment: long strip softboxes give the paint its light streaks
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.BoxGeometry(50, 50, 50), new THREE.MeshBasicMaterial({ color: 0x030405, side: THREE.BackSide })));
  const panel = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  const W = (k) => new THREE.Color(k, k, k * 1.04);
  panel(9, 5, W(1.3), 0, 11, 0);
  panel(22, 0.9, W(7), 0, 10, -2.4);
  panel(22, 0.9, W(7), 0, 10, 0.4);
  panel(22, 0.7, W(5.5), 0, 10, 3.2);
  panel(18, 0.5, W(3.2), 0, 3.2, 12);
  panel(18, 0.5, W(2.6), 0, 1.4, 12.5);
  panel(18, 0.5, W(3.2), 0, 3.2, -12);
  panel(0.6, 8, W(2.6), 12, 3, 0);
  panel(0.6, 8, W(2.2), -12, 3, 0);
  panel(14, 0.35, new THREE.Color(3.2, 0.9, 0.35), -4, 0.9, -11);
  panel(30, 30, new THREE.Color(0.05, 0.055, 0.06), 0, -8, 0);
  const envTex = pmrem.fromScene(studio, 0.015).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xdfe6ef, 0x08090b, 0.45); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(2.5, 8, 3.5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd6e4ff, 1.3); rim.position.set(-5, 3, -4.5); scene.add(rim);
  const warm = new THREE.DirectionalLight(0xff6a3a, 0.7); warm.position.set(-6, 1.4, 5); scene.add(warm);

  /* materials */
  const P0 = QM.PAINTS[QM.config.paint];
  const mats = {
    paint: new THREE.MeshPhysicalMaterial({ color: P0.hex, metalness: P0.metal, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2, vertexColors: true }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0a0f14, metalness: 0.15, roughness: 0.16, transparent: true, opacity: 0.9, clearcoat: 0.35, clearcoatRoughness: 0.22, envMapIntensity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe8edf2, metalness: 1, roughness: 0.07, envMapIntensity: 1.3 }),
    gloss: new THREE.MeshPhysicalMaterial({ color: 0x060709, metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 }),
    matte: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.75, metalness: 0.1 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x121315, roughness: 0.82, metalness: 0, side: THREE.DoubleSide }),
    barrel: new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.5, metalness: 0.8, side: THREE.DoubleSide }),
    silver: new THREE.MeshStandardMaterial({ color: 0xc9ced5, metalness: 1, roughness: 0.2 }),
    gun: new THREE.MeshStandardMaterial({ color: 0x3a3f46, metalness: 0.95, roughness: 0.3, side: THREE.DoubleSide }),
    graphite: new THREE.MeshPhysicalMaterial({ color: 0x17191c, metalness: 0.8, roughness: 0.28, clearcoat: 0.6 }),
    brake: new THREE.MeshStandardMaterial({ color: 0x4a4e55, metalness: 0.9, roughness: 0.45 }),
    caliper: new THREE.MeshStandardMaterial({ color: 0xff5b2e, roughness: 0.4, metalness: 0.2 }),
    trim: new THREE.MeshStandardMaterial({ color: QM.TRIMS[QM.config.trim].hex, roughness: 0.62, metalness: 0.05 }),
    cabin: new THREE.MeshStandardMaterial({ color: 0x111316, roughness: 0.7, metalness: 0.1 }),
    head: new THREE.MeshStandardMaterial({ color: 0x0c0e11, emissive: 0xe4f2ff, emissiveIntensity: 1.4, roughness: 0.3 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x0c0e11, emissive: 0xff1a0a, emissiveIntensity: 3.2, roughness: 0.3 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x05070a, emissive: 0x7fb6ff, emissiveIntensity: 0.25, roughness: 0.2 }),
  };

  /* ---------- car ---------- */
  // A modern electric GT built from smooth spline profiles. x runs tail (-) to nose (+), y is up,
  // z is across. About 4.70 m long, 1.95 m wide, 1.28 m tall, with a 2.90 m wheelbase.
  const car = new THREE.Group();
  const HY = 0.5, TY = 0.74;
  const L2 = 2.35, WF = 1.43, WR = -1.47, CY = 0.37, WZ = 0.815, RA = 0.405, ZIN = 0.6;
  const fy1 = curve([[-2.35, 0.83], [-2.2, 0.875], [-1.95, 0.875], [-1.47, 0.865], [-0.8, 0.85], [0, 0.84], [0.8, 0.81], [1.43, 0.77], [2.0, 0.68], [2.35, 0.56]]);
  const fy0 = curve([[-2.35, 0.36], [-2.12, 0.23], [-1.9, 0.18], [-1.1, 0.15], [1.1, 0.15], [1.9, 0.17], [2.15, 0.21], [2.35, 0.27]]);
  const fys = curve([[-2.35, 0.62], [-1.47, 0.6], [-0.5, 0.55], [0.6, 0.52], [1.43, 0.5], [2.35, 0.44]]);
  const fw = curve([[-2.35, 0.84], [-2.1, 0.94], [-1.47, 0.985], [-0.6, 0.952], [0.3, 0.948], [1.43, 0.975], [2.0, 0.93], [2.35, 0.82]]);
  const fyd = curve([[-2.35, 0.3], [-2.15, 0.29], [-1.92, 0.265], [1.9, 0.265], [2.1, 0.27], [2.35, 0.29]]);
  const fender = (x) => 0.125 * g2((x - WF) / 0.55) + 0.115 * g2((x - WR) / 0.62);
  const scallop = (x) => 0.024 * g2((x + 0.02) / 0.72);
  const N_T = 3.0, N_B = 2.6;

  function bodySection(x, t) {
    const c = Math.cos(t), s = Math.sin(t), W = fw(x), Y1 = fy1(x), Y0 = fy0(x), YS = fys(x);
    let y, z;
    if (s >= 0) {
      z = W * Math.sign(c) * Math.pow(Math.abs(c), 2 / N_T);
      y = YS + (Y1 - YS) * Math.pow(s, 2 / N_T) + fender(x) * g2((Math.min(t, Math.PI - t) - 0.8) / 0.34);
    } else {
      z = W * Math.sign(c) * Math.pow(Math.abs(c), 2 / N_B);
      y = YS - (YS - Y0) * Math.pow(-s, 2 / N_B);
    }
    z -= Math.sign(z) * scallop(x) * g2((y - 0.42) / 0.09) * c * c * c * c;
    const ew = rnd(L2 - x, 0.42, 2.6) * rnd(x + L2, 0.28, 3), eh = rnd(L2 - x, 0.2, 2) * rnd(x + L2, 0.11, 2);
    const ym = (Y0 + Y1) / 2;
    return [ym + (y - ym) * eh, z * ew];
  }
  // wheel arches: pull the flank in to a dark liner wall wherever it would cross a wheel
  function arches(x, y, z) {
    let dark = sm(fyd(x) + 0.012, fyd(x) - 0.012, y);
    for (const xw of [WF, WR]) {
      const k = sm(RA + 0.008, RA - 0.006, Math.hypot(x - xw, y - CY));
      if (k > 0 && Math.abs(z) > ZIN) { z += (Math.sign(z) * ZIN - z) * k; dark = Math.max(dark, k); }
    }
    return [y, z, dark];
  }
  const sideW = (t) => 1 + 1.3 * Math.cos(t) ** 2;
  const body = new THREE.Mesh(sweep({ x0: -L2, x1: L2, N: 300, M: 176, sec: bodySection, weight: sideW, post: arches }), mats.paint);
  car.add(body);
  // low-poly twin of the body, used only to place details by raycasting
  const probe = new THREE.Mesh(sweep({ x0: -L2, x1: L2, N: 120, M: 96, sec: bodySection, weight: sideW }));
  probe.updateMatrixWorld(true);
  // outer surface of the flank at (x, y), solved on the analytic section
  const sideZ = (x, y) => {
    let a = -Math.PI / 2, b = Math.PI / 2;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (bodySection(x, m)[0] < y) a = m; else b = m; }
    return bodySection(x, (a + b) / 2)[1];
  };

  // teardrop glass canopy that runs back into the fastback tail
  const fyc = curve([[-2.12, 0.84], [-1.8, 0.95], [-1.3, 1.11], [-0.7, 1.245], [-0.25, 1.28], [0.15, 1.25], [0.55, 1.1], [0.85, 0.92], [1.02, 0.7]]);
  const fwc = curve([[-2.12, 0.34], [-1.8, 0.56], [-1.2, 0.72], [-0.4, 0.8], [0.3, 0.8], [0.75, 0.74], [1.02, 0.6]]);
  function glassSection(x, t) {
    const c = Math.cos(t), s = Math.sin(t), yb = fy1(x) - 0.14;
    const ew = rnd(1.02 - x, 0.36, 2.2) * rnd(x + 2.12, 0.34, 2.2), eh = rnd(1.02 - x, 0.2, 2) * rnd(x + 2.12, 0.2, 2);
    return [yb + (fyc(x) - yb) * eh * Math.pow(Math.max(0, s), 2 / 2.5), fwc(x) * ew * Math.sign(c) * Math.pow(Math.abs(c), 2 / 2.5)];
  }
  const canopy = new THREE.Mesh(sweep({ x0: -2.12, x1: 1.02, N: 200, M: 96, closed: false, t0: 0, t1: Math.PI, sec: glassSection }), mats.glass);
  canopy.renderOrder = 2;
  car.add(canopy);

  const ray = new THREE.Raycaster();
  const strip = (pts, r, mat) => {
    if (pts.length < 2) return null;
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), Math.max(32, pts.length * 4), r, 10, false), mat);
    car.add(m); return m;
  };
  const along = (from, to, steps, fn) => { const out = []; for (let i = 0; i <= steps; i++) { const p = fn(from + (to - from) * i / steps); if (p) out.push(p); } return out; };
  const X = new THREE.Vector3(1, 0, 0), NX = new THREE.Vector3(-1, 0, 0);

  // full-width light bars, front and rear, set flush into the surface
  // each bar sits on a slim gloss-black ribbon that is half sunk into the body
  const bar = (y, z0, n, from, dir, r, mat) => {
    const surf = along(-z0, z0, n, (z) => { ray.set(new THREE.Vector3(from, y, z), dir); const h = ray.intersectObject(probe, false)[0]; return h && [h.point, h.face.normal]; });
    strip(surf.map(([p, nn]) => p.clone().addScaledVector(nn, -0.024)), 0.032, mats.gloss);
    const pts = surf.map(([p, nn]) => p.clone().addScaledVector(nn, 0.006));
    strip(pts, r, mat);
    return pts;
  };
  const headPts = bar(HY, 0.76, 48, 4, NX, 0.011, mats.head);
  const tailPts = bar(TY, 0.84, 52, -4, X, 0.012, mats.tail);
  // gloss arch lips, flush door handles
  [1, -1].forEach((sd) => {
    for (const xw of [WF, WR]) {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const a = Math.PI * (0.02 + 0.96 * i / 40), x = xw + Math.cos(a) * (RA + 0.016), y = CY + Math.sin(a) * (RA + 0.016);
        if (y > fy0(x) + 0.03) pts.push(new THREE.Vector3(x, y, sd * (sideZ(x, y) - 0.01)));
      }
      strip(pts, 0.019, mats.gloss);
    }
    strip(along(-0.32, -0.08, 8, (x) => new THREE.Vector3(x, 0.66, sd * (sideZ(x, 0.66) + 0.001))), 0.0055, mats.gloss);
  });

  /* interior: only really seen in the cabin view, through the glass */
  const interior = new THREE.Group();
  const floorShape = new THREE.Shape();
  along(-1.55, 0.6, 24, (x) => new THREE.Vector2(x, fwc(x) * 0.82)).forEach((p, i) => (i ? floorShape.lineTo(p.x, p.y) : floorShape.moveTo(p.x, p.y)));
  along(0.6, -1.55, 24, (x) => new THREE.Vector2(x, -fwc(x) * 0.82)).forEach((p) => floorShape.lineTo(p.x, p.y));
  const tub = new THREE.Mesh(new THREE.ShapeGeometry(floorShape, 6).rotateX(-Math.PI / 2), mats.cabin); tub.position.y = 0.89; interior.add(tub);
  const seat = (x, z, sc) => {
    const g = new THREE.Group();
    const cush = new THREE.Mesh(roundedBox(0.44, 0.08, 0.4, 0.035), mats.trim); cush.position.set(0, 0.94, 0);
    const back = new THREE.Mesh(roundedBox(0.08, 0.26, 0.38, 0.035), mats.trim); back.position.set(-0.21, 1.06, 0); back.rotation.z = 0.3;
    g.add(cush, back);
    g.position.set(x, 0.94 * (1 - sc), z); g.scale.setScalar(sc);
    interior.add(g);
  };
  seat(-0.2, -0.3, 1); seat(-0.2, 0.3, 1); seat(-1.0, -0.27, 0.8); seat(-1.0, 0.27, 0.8);
  const dash = new THREE.Mesh(roundedBox(0.26, 0.07, 0.9, 0.03), mats.cabin); dash.position.set(0.5, 0.93, 0); interior.add(dash);
  const dashTop = new THREE.Mesh(roundedBox(0.16, 0.02, 0.86, 0.008), mats.trim); dashTop.position.set(0.46, 0.972, 0); interior.add(dashTop);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.12), mats.screen); scr.position.set(0.36, 1.02, -0.06); scr.rotation.y = -Math.PI / 2; scr.rotation.x = -0.35; interior.add(scr);
  const centre = new THREE.Mesh(roundedBox(1.0, 0.09, 0.18, 0.035), mats.trim); centre.position.set(-0.1, 0.94, 0); interior.add(centre);
  const wheelS = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 10, 36), mats.cabin); wheelS.position.set(0.28, 1.02, -0.3); wheelS.rotation.y = Math.PI / 2; wheelS.rotateX(-0.45); interior.add(wheelS);
  car.add(interior);

  /* wheels: lathe tyres with rounded sidewalls, dished rims, discs and calipers */
  const tireProfile = [[0.272, -0.118], [0.29, -0.127], [0.322, -0.13], [0.348, -0.122], [0.362, -0.1], [0.369, -0.06], [0.37, 0], [0.369, 0.06], [0.362, 0.1], [0.348, 0.122], [0.322, 0.13], [0.29, 0.127], [0.272, 0.118]].map(([r, y]) => new THREE.Vector2(r, y));
  const dishZ = (r) => 0.035 + 0.08 * Math.pow(Math.min(1, r / 0.27), 1.6);
  const bend = (g, lift = 0) => {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + dishZ(Math.hypot(p.getX(i), p.getY(i))) + lift);
    g.computeVertexNormals(); return g;
  };
  const extrude = (sh, d, lift) => bend(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 6, steps: 1 }), lift);
  const radialShape = (r0, r1, w0, w1, sweepA = 0, n = 8) => {
    const sh = new THREE.Shape(), L = [], Rr = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n, r = r0 + (r1 - r0) * f, w = (w0 + (w1 - w0) * f) / 2, a = sweepA * f * f;
      const cx = Math.cos(a) * r, cy = Math.sin(a) * r, nx = -Math.sin(a), ny = Math.cos(a);
      L.push([cx + nx * w, cy + ny * w]); Rr.push([cx - nx * w, cy - ny * w]);
    }
    sh.moveTo(...Rr[0]); Rr.slice(1).forEach((p) => sh.lineTo(...p)); L.reverse().forEach((p) => sh.lineTo(...p)); sh.lineTo(...Rr[0]);
    return sh;
  };
  const geo = {
    tire: new THREE.LatheGeometry(tireProfile, 72).rotateX(Math.PI / 2),
    barrel: new THREE.CylinderGeometry(0.272, 0.272, 0.236, 64, 1, true).rotateX(Math.PI / 2),
    back: new THREE.CircleGeometry(0.272, 48),
    lip: new THREE.TorusGeometry(0.266, 0.009, 10, 72),
    disc: new THREE.CylinderGeometry(0.215, 0.215, 0.026, 48).rotateX(Math.PI / 2),
    hat: new THREE.CylinderGeometry(0.1, 0.1, 0.03, 32).rotateX(Math.PI / 2),
    hub: new THREE.CylinderGeometry(0.05, 0.056, 0.03, 32).rotateX(Math.PI / 2),
    hubRing: new THREE.TorusGeometry(0.054, 0.006, 8, 40),
    caliper: roundedBox(0.075, 0.2, 0.07, 0.028),
    dish: bend(new THREE.LatheGeometry([0.06, 0.1, 0.15, 0.2, 0.24, 0.268].map((r) => new THREE.Vector2(r, 0)), 72).rotateX(-Math.PI / 2), -0.006),
    blade: extrude(radialShape(0.055, 0.262, 0.056, 0.034), 0.022, 0),
    vane: extrude(radialShape(0.085, 0.262, 0.03, 0.016, 0.55), 0.014, 0.008),
    bar: extrude(radialShape(0.06, 0.262, 0.016, 0.013, 0.7), 0.016, 0),
    barB: extrude(radialShape(0.06, 0.262, 0.016, 0.013, -0.7), 0.016, 0.004),
  };
  const designs = {
    blade() {
      const g = new THREE.Group();
      for (let i = 0; i < 5; i++) for (const off of [-0.13, 0.13]) { const m = new THREE.Mesh(geo.blade, mats.silver); m.rotation.z = i * Math.PI * 2 / 5 + off; g.add(m); }
      return g;
    },
    turbine() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo.dish, mats.gun));
      for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(geo.vane, mats.chrome); m.rotation.z = i * Math.PI * 2 / 12; g.add(m); }
      return g;
    },
    lattice() {
      const g = new THREE.Group();
      for (let i = 0; i < 12; i++) {
        const a = new THREE.Mesh(geo.bar, mats.graphite); a.rotation.z = i * Math.PI * 2 / 12; g.add(a);
        const b = new THREE.Mesh(geo.barB, mats.graphite); b.rotation.z = i * Math.PI * 2 / 12; g.add(b);
      }
      return g;
    },
  };
  const wheels = [];
  const lipMat = { blade: mats.silver, lattice: mats.graphite, turbine: mats.chrome };
  function makeWheel(x, sd) {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(geo.tire, mats.tire));
    w.add(new THREE.Mesh(geo.barrel, mats.barrel));
    const back = new THREE.Mesh(geo.back, mats.matte); back.position.z = -0.1; w.add(back);
    const disc = new THREE.Mesh(geo.disc, mats.brake); disc.position.z = -0.03; w.add(disc);
    const hat = new THREE.Mesh(geo.hat, mats.gun); hat.position.z = -0.005; w.add(hat);
    const cal = new THREE.Mesh(geo.caliper, mats.caliper);
    const ca = x > 0 ? 2.3 : 0.84; cal.position.set(Math.cos(ca) * 0.19, Math.sin(ca) * 0.19, 0.0); cal.rotation.z = ca; w.add(cal);
    const lip = new THREE.Mesh(geo.lip, mats.silver); lip.position.z = 0.117; w.add(lip);
    const hub = new THREE.Mesh(geo.hub, mats.graphite); hub.position.z = 0.05; w.add(hub);
    const ring = new THREE.Mesh(geo.hubRing, mats.chrome); ring.position.z = 0.066; w.add(ring);
    w.userData.lip = lip;
    w.position.set(x, CY, WZ * sd);
    if (sd < 0) w.scale.z = -1;
    car.add(w);
    wheels.push(w);
  }
  makeWheel(WF, 1); makeWheel(WF, -1); makeWheel(WR, 1); makeWheel(WR, -1);
  function setWheels(style) {
    wheels.forEach((w) => {
      if (w.userData.face) w.remove(w.userData.face);
      const f = designs[style](); w.add(f); w.userData.face = f;
      w.userData.lip.material = lipMat[style];
    });
  }
  setWheels(QM.config.wheel);

  /* light glows (sprites) */
  const glowTex = radial([[0, 'rgba(255,255,255,1)'], [0.18, 'rgba(255,255,255,.55)'], [0.5, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);
  const addGlow = (p, color, size) => {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    m.position.copy(p); m.scale.setScalar(size); m.userData.size = size; m.renderOrder = 5; car.add(m);
  };
  const headEnds = [headPts[4], headPts[headPts.length - 5]], tailEnds = [tailPts[3], tailPts[tailPts.length - 4]];
  headEnds.forEach((p) => p && addGlow(p.clone().add(new THREE.Vector3(0.05, 0, 0)), 0xdbeeff, 0.8));
  tailEnds.forEach((p) => p && addGlow(p.clone().add(new THREE.Vector3(-0.05, 0, 0)), 0xff3020, 0.6));

  scene.add(car);

  /* reflective turntable */
  const R0 = 3.4;
  const floorTex = canvasTex(1024, 1024, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(30,34,40,1)'); g.addColorStop(0.16, 'rgba(22,25,30,1)'); g.addColorStop(0.42, 'rgba(12,14,17,.9)'); g.addColorStop(1, 'rgba(8,9,11,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  });
  const floor = new THREE.Mesh(new THREE.RingGeometry(R0 + 0.06, 34, 128, 1), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = 0; scene.add(floor);

  const discTex = canvasTex(1024, 1024, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, '#1a1e24'); g.addColorStop(0.75, '#101317'); g.addColorStop(1, '#0b0d10');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
    x.strokeStyle = 'rgba(213,219,227,.07)'; x.lineWidth = 2;
    for (let r = 0.18; r < 1; r += 0.12) { x.beginPath(); x.arc(w / 2, w / 2, r * w / 2, 0, Math.PI * 2); x.stroke(); }
    x.strokeStyle = 'rgba(213,219,227,.16)'; x.lineWidth = 3;
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r1 = w / 2 - 6, r0 = r1 - (i % 6 ? 10 : 26); x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * r0, w / 2 + Math.sin(a) * r0); x.lineTo(w / 2 + Math.cos(a) * r1, w / 2 + Math.sin(a) * r1); x.stroke(); }
  });
  const discMat = new THREE.MeshStandardMaterial({ map: discTex, color: 0xffffff, roughness: 0.16, metalness: 0.2, transparent: true, opacity: 0.8, envMapIntensity: 0.6, depthWrite: false });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(R0, 128), discMat);
  disc.rotation.x = -Math.PI / 2; disc.renderOrder = 1; scene.add(disc);

  const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.62, 0.3), toneMapped: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R0, 0.011, 8, 256), ringMat);
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.006; scene.add(ring);
  const haloTex = canvasTex(512, 512, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    const k = R0 / (R0 + 0.5);
    g.addColorStop(0, 'rgba(255,91,46,0)'); g.addColorStop(k - 0.06, 'rgba(255,91,46,0)'); g.addColorStop(k, 'rgba(255,110,60,.55)'); g.addColorStop(Math.min(1, k + 0.06), 'rgba(255,91,46,0)'); g.addColorStop(1, 'rgba(255,91,46,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry((R0 + 0.5) * 2, (R0 + 0.5) * 2), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = 0.004; halo.renderOrder = 3; scene.add(halo);

  const shadowTex = canvasTex(512, 256, (x, w, h) => {
    x.translate(w / 2, h / 2); x.scale(1, h / w);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, w / 2);
    g.addColorStop(0, 'rgba(0,0,0,.92)'); g.addColorStop(0.55, 'rgba(0,0,0,.7)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(-w / 2, -w / 2, w, w);
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.7), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, color: 0x000000 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.008; shadow.renderOrder = 2; scene.add(shadow);

  // mirrored car under a translucent disc = the reflection
  let mirror = null;
  function rebuildMirror() {
    if (mirror) scene.remove(mirror);
    mirror = car.clone(true);
    mirror.scale.y = -1;
    mirror.traverse((o) => { if (o.isSprite) o.material = o.material.clone(); });
    scene.add(mirror);
  }
  rebuildMirror();

  /* headlight beams and the pool of light on the floor */
  const fx = new THREE.Group(); scene.add(fx);
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uO: { value: 0 }, uC: { value: new THREE.Color(0xcfe6ff) } },
    vertexShader: 'varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'uniform float uO;uniform vec3 uC;varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){float a=pow(vUv.y,2.2)*pow(abs(dot(vN,vV)),1.4)*uO*.32;gl_FragColor=vec4(uC*a,a);}',
  });
  [-1, 1].forEach((sd) => {
    const g = new THREE.ConeGeometry(0.95, 5, 40, 1, true); g.translate(0, -2.5, 0); g.rotateZ(Math.PI / 2);
    const m = new THREE.Mesh(g, beamMat);
    m.position.set(2.24, HY, 0.6 * sd); m.rotation.z = -0.1; m.renderOrder = 6; fx.add(m);
  });
  const poolTex = canvasTex(512, 256, (x, w, h) => {
    x.save(); x.translate(w * 0.3, h / 2); x.scale(1, 0.36);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, w * 0.68);
    g.addColorStop(0, 'rgba(220,236,255,.9)'); g.addColorStop(0.35, 'rgba(200,225,255,.35)'); g.addColorStop(1, 'rgba(200,225,255,0)');
    x.fillStyle = g; x.fillRect(-w, -h * 2, w * 2, h * 4); x.restore();
    // fade the near edge so the pool never shows a hard border
    const f = x.createLinearGradient(0, 0, w * 0.22, 0); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-in'; x.fillStyle = f; x.fillRect(0, 0, w, h);
  });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(4.95, 0.01, 0); pool.renderOrder = 4; fx.add(pool);

  /* ---------- camera ---------- */
  const PRESETS = {
    front: { az: 0.62, el: 0.15, r: 9.2, t: [0.05, 0.6, 0], glass: 0.9 },
    side: { az: Math.PI / 2, el: 0.06, r: 9.6, t: [0, 0.62, 0], glass: 0.9 },
    rear: { az: Math.PI - 0.6, el: 0.14, r: 9.2, t: [-0.05, 0.6, 0], glass: 0.9 },
    cabin: { az: Math.PI - 0.35, el: 0.98, r: 8.2, t: [-0.3, 0.85, 0], glass: 0.14 },
  };
  const cam = { az: PRESETS.front.az, el: PRESETS.front.el, r: PRESETS.front.r, t: new THREE.Vector3(...PRESETS.front.t), glass: 0.9 };
  let tween = null, view = QM.config.view || 'front';
  let drag = null, vel = 0, idle = 0, dirty = true;
  const goTo = (name, instant) => {
    const p = PRESETS[name]; if (!p) return; view = name;
    let daz = ((p.az - cam.az) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    const from = { az: cam.az, el: cam.el, r: cam.r, t: cam.t.clone(), glass: cam.glass };
    const to = { az: cam.az + daz, el: p.el, r: p.r, t: new THREE.Vector3(...p.t), glass: p.glass };
    tween = { from, to, t: 0, d: instant ? 0 : (reduceQ.matches ? 0.35 : 1.25) };
    idle = -2.5; dirty = true;
  };
  goTo(view, true);

  /* ---------- state from the page ---------- */
  const targetColor = new THREE.Color(P0.hex);
  let targetMetal = P0.metal;
  const trimColor = new THREE.Color(QM.TRIMS[QM.config.trim].hex);
  let lightsT = QM.config.lights ? 1 : 0, lightsTarget = lightsT;
  document.addEventListener('qm:config', (e) => {
    const { key: k, value } = e.detail;
    if (k === 'paint') { targetColor.set(QM.PAINTS[value].hex); targetMetal = QM.PAINTS[value].metal; }
    if (k === 'trim') trimColor.set(QM.TRIMS[value].hex);
    if (k === 'wheel') { setWheels(value); rebuildMirror(); }
    if (k === 'lights') lightsTarget = value ? 1 : 0;
    if (k === 'view') goTo(value);
    dirty = true;
  });

  /* ---------- orbit ---------- */
  viewer.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    viewer.setPointerCapture(e.pointerId);
    viewer.classList.add('is-drag'); tween = null; idle = 0;
    stage.classList.add('touched');
  });
  viewer.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    cam.az -= dx * 0.0085; vel = -dx * 0.0085;
    cam.el = clamp(cam.el + dy * 0.005, 0.02, 1.2);
    idle = 0; dirty = true;
  }, { passive: true });
  const end = (e) => { if (drag && e.pointerId === drag.id) { drag = null; viewer.classList.remove('is-drag'); } };
  viewer.addEventListener('pointerup', end); viewer.addEventListener('pointercancel', end);
  viewer.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [0.18, 0], ArrowRight: [-0.18, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[e.key];
    if (!step) return;
    e.preventDefault(); tween = null; idle = 0;
    cam.az += step[0]; cam.el = clamp(cam.el + step[1], 0.02, 1.2); dirty = true;
    stage.classList.add('touched');
  });

  /* ---------- layout ---------- */
  let Wd = 1, Hd = 1, wide = false, ready = false;
  function layout() {
    const r = viewer.getBoundingClientRect();
    Wd = Math.max(1, Math.round(r.width)); Hd = Math.max(1, Math.round(r.height));
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(Wd, Hd, false);
    camera.aspect = Wd / Hd;
    wide = Wd >= 980 && Wd / Hd > 1.25;
    if (wide) camera.setViewOffset(Wd, Hd, -Wd * 0.18, -Hd * 0.07, Wd, Hd); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    dirty = true;
    if (ready) { update(0); renderer.render(scene, camera); dirty = false; }
  }
  new ResizeObserver(layout).observe(viewer);
  layout();

  /* ---------- loop ---------- */
  const tmp = new THREE.Color();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function update(dt) {
    if (tween) {
      tween.t = tween.d ? Math.min(1, tween.t + dt / tween.d) : 1;
      const k = ease(tween.t), f = tween.from, to = tween.to;
      cam.az = f.az + (to.az - f.az) * k; cam.el = f.el + (to.el - f.el) * k; cam.r = f.r + (to.r - f.r) * k;
      cam.t.lerpVectors(f.t, to.t, k); cam.glass = f.glass + (to.glass - f.glass) * k;
      if (tween.t >= 1) tween = null;
      dirty = true;
    } else if (!drag) {
      if (Math.abs(vel) > 0.0004 && !reduceQ.matches) { cam.az += vel; vel *= Math.pow(0.0025, dt); dirty = true; }
      else vel = 0;
      idle += dt;
      if (!reduceQ.matches && view !== 'cabin' && idle > 3.5) { cam.az += dt * 0.07 * Math.min(1, (idle - 3.5) / 2); dirty = true; }
    }
    // paint and trim easing
    const kc = 1 - Math.exp(-dt * (reduceQ.matches ? 30 : 6));
    if (!mats.paint.color.equals(targetColor)) {
      tmp.copy(mats.paint.color).lerp(targetColor, kc);
      if (Math.abs(tmp.r - targetColor.r) + Math.abs(tmp.g - targetColor.g) + Math.abs(tmp.b - targetColor.b) < 0.003) tmp.copy(targetColor);
      mats.paint.color.copy(tmp); dirty = true;
    }
    if (Math.abs(mats.paint.metalness - targetMetal) > 0.001) { mats.paint.metalness += (targetMetal - mats.paint.metalness) * kc; dirty = true; }
    if (!mats.trim.color.equals(trimColor)) {
      tmp.copy(mats.trim.color).lerp(trimColor, kc);
      if (Math.abs(tmp.r - trimColor.r) + Math.abs(tmp.g - trimColor.g) + Math.abs(tmp.b - trimColor.b) < 0.003) tmp.copy(trimColor);
      mats.trim.color.copy(tmp); dirty = true;
    }
    if (Math.abs(lightsT - lightsTarget) > 0.001) {
      lightsT += (lightsTarget - lightsT) * (1 - Math.exp(-dt * (reduceQ.matches ? 40 : 5)));
      if (Math.abs(lightsT - lightsTarget) < 0.002) lightsT = lightsTarget;
      applyLights(); dirty = true;
    }
    mats.glass.opacity = cam.glass;
    // camera
    const fit = view === 'cabin' ? Math.max(0.9, 1.0 / camera.aspect) : Math.max(0.86, 1.16 / camera.aspect) * (wide ? 1.35 : 1);
    const r = cam.r * fit;
    camera.position.set(cam.t.x + r * Math.cos(cam.el) * Math.cos(cam.az), cam.t.y + r * Math.sin(cam.el), cam.t.z + r * Math.cos(cam.el) * Math.sin(cam.az));
    camera.lookAt(cam.t);
  }
  function applyLights() {
    const t = lightsT;
    renderer.toneMappingExposure = 1.0 - 0.16 * t;
    hemi.intensity = 0.45 * (1 - 0.5 * t); key.intensity = 1.7 * (1 - 0.45 * t); warm.intensity = 0.7 * (1 - 0.3 * t);
    mats.head.emissiveIntensity = 1.4 + 7 * t; mats.tail.emissiveIntensity = 3.2 + 4 * t; mats.screen.emissiveIntensity = 0.25 + 1.4 * t;
    beamMat.uniforms.uO.value = t; pool.material.opacity = 0.75 * t;
    [car, mirror].forEach((g) => g && g.traverse((o) => { if (o.isSprite) { o.material.opacity = t * (g === mirror ? 0.5 : 1); o.scale.setScalar(o.userData.size * (0.6 + 0.4 * t)); } }));
    stage.style.setProperty('--lights', t.toFixed(3));
  }
  applyLights();

  let visible = true, running = false, last = 0;
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt);
    if (dirty) { renderer.render(scene, camera); dirty = false; }
    requestAnimationFrame(frame);
  }
  function kick() {
    const should = visible && !document.hidden;
    if (should && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    else if (!should) running = false;
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '60px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; fail(); });
  reduceQ.addEventListener?.('change', () => { dirty = true; });

  update(0);
  renderer.compile(scene, camera);
  renderer.render(scene, camera);
  ready = true;
  stage.classList.add('gl-on');
  QM.gl = true;
  document.dispatchEvent(new CustomEvent('qm:gl', { detail: true }));
  kick();
}

if (new URLSearchParams(location.search).has('nogl')) fail();
else {
  try { init(); } catch (err) { fail(); }
}
