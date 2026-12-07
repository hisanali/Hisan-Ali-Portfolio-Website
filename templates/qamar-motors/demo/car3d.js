// Qamar Motors: real-time 3D showroom. The car is built entirely in code:
// a lofted side profile with rounded shoulders, a glass canopy, wheels, an
// interior and light bars, on a reflective turntable with studio lighting.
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

// Loft a closed side profile across the car's width with rounded shoulders.
// The sides are densely triangulated so the plan taper and tumblehome read smoothly.
function loft(shape, o) {
  let P = shape.getSpacedPoints(o.div);
  if (P[0].distanceTo(P[P.length - 1]) < 1e-6) P.pop();
  if (THREE.ShapeUtils.isClockWise(P)) P.reverse();
  const n = P.length;
  const N = P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n];
    const d1 = p.clone().sub(a).normalize(), d2 = b.clone().sub(p).normalize();
    return new THREE.Vector2(d1.y + d2.y, -(d1.x + d2.x)).normalize();
  });
  // cross-section rows: [inset, z, crown]
  const rows = [], S = o.segs, M = o.mid;
  for (let i = 0; i <= S; i++) { const t = i / S * Math.PI / 2; rows.push([o.bs * (1 - Math.sin(t)), -(o.h + o.bt * Math.cos(t)), 0]); }
  for (let i = 1; i < M; i++) { const z = -o.h + 2 * o.h * i / M; rows.push([0, z, 1 - (z / o.h) ** 2]); }
  for (let i = S; i >= 0; i--) { const t = i / S * Math.PI / 2; rows.push([o.bs * (1 - Math.sin(t)), o.h + o.bt * Math.cos(t), 0]); }
  const R = rows.length;
  const grid = new Float32Array(R * n * 3);
  rows.forEach(([ins, z, cr], r) => {
    for (let i = 0; i < n; i++) {
      const p = P[i], m = N[i];
      const k = (r * n + i) * 3;
      grid[k] = p.x - m.x * ins;
      grid[k + 1] = p.y - m.y * ins + o.crown * cr * Math.max(0, m.y);
      grid[k + 2] = z;
    }
  });
  const out = [];
  const push = (r, i) => { const k = (r * n + (i % n)) * 3; out.push(grid[k], grid[k + 1], grid[k + 2]); };
  for (let r = 0; r < R - 1; r++) for (let i = 0; i < n; i++) {
    push(r, i); push(r, i + 1); push(r + 1, i);
    push(r, i + 1); push(r + 1, i + 1); push(r + 1, i);
  }
  // caps (the car's flanks), with interior Steiner points for smooth curvature
  const inset = P.map((p, i) => new THREE.Vector2(p.x - N[i].x * o.bs, p.y - N[i].y * o.bs));
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  inset.forEach((p) => { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); });
  const inside = (x, y) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const a = inset[i], b = inset[j]; if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
  const distEdge = (x, y) => { let d = Infinity; for (let i = 0; i < n; i++) { const a = inset[i], b = inset[(i + 1) % n]; const dx = b.x - a.x, dy = b.y - a.y; const t = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); d = Math.min(d, Math.hypot(x - a.x - t * dx, y - a.y - t * dy)); } return d; };
  const holes = [];
  const g = o.grid;
  for (let y = minY + g / 2; y < maxY; y += g) for (let x = minX + g / 2; x < maxX; x += g) {
    const jx = x + ((Math.round(y / g) % 2) ? g / 2 : 0);
    if (inside(jx, y) && distEdge(jx, y) > g * 0.55) holes.push([new THREE.Vector2(jx, y)]);
  }
  const faces = THREE.ShapeUtils.triangulateShape(inset.slice(), holes);
  const verts = inset.concat(holes.map((h) => h[0]));
  const zc = o.h + o.bt;
  faces.forEach(([a, b, c]) => {
    const A = verts[a], B = verts[b], C = verts[c];
    const ccw = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) > 0;
    const [p, q] = ccw ? [B, C] : [C, B];
    out.push(A.x, A.y, zc, p.x, p.y, zc, q.x, q.y, zc);           // +z side faces +z
    out.push(A.x, A.y, -zc, q.x, q.y, -zc, p.x, p.y, -zc);        // -z side faces -z
  });
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(out);
  for (let i = 0; i < pos.length; i += 3) pos[i + 2] *= o.taper(pos[i], pos[i + 1]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  creaseNormals(geo, o.crease || 42);
  return geo;
}

// Smooth normals that keep hard edges sharper than `deg`.
function creaseNormals(geo, deg) {
  const pos = geo.attributes.position, n = pos.count;
  const fn = new Float32Array(n * 3), fu = new Float32Array(n * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    c.sub(b); a.sub(b); c.cross(a);
    const len = c.length() || 1;
    for (let k = 0; k < 3; k++) { fn.set([c.x, c.y, c.z], (i + k) * 3); fu.set([c.x / len, c.y / len, c.z / len], (i + k) * 3); }
  }
  const map = new Map();
  const key = (i) => `${Math.round(pos.getX(i) * 2000)},${Math.round(pos.getY(i) * 2000)},${Math.round(pos.getZ(i) * 2000)}`;
  const keys = new Array(n);
  for (let i = 0; i < n; i++) { const k = keys[i] = key(i); let l = map.get(k); if (!l) map.set(k, l = []); l.push(i); }
  const cos = Math.cos(deg * Math.PI / 180);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const ux = fu[i * 3], uy = fu[i * 3 + 1], uz = fu[i * 3 + 2];
    let sx = 0, sy = 0, sz = 0;
    for (const j of map.get(keys[i])) {
      if (ux * fu[j * 3] + uy * fu[j * 3 + 1] + uz * fu[j * 3 + 2] >= cos) { sx += fn[j * 3]; sy += fn[j * 3 + 1]; sz += fn[j * 3 + 2]; }
    }
    const l = Math.hypot(sx, sy, sz) || 1;
    out[i * 3] = sx / l; out[i * 3 + 1] = sy / l; out[i * 3 + 2] = sz / l;
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(out, 3));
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
    paint: new THREE.MeshPhysicalMaterial({ color: P0.hex, metalness: P0.metal, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.035, envMapIntensity: 1.15 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x1b2530, metalness: 0.55, roughness: 0.04, transparent: true, opacity: 0.86, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 3.6, depthWrite: false }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe8edf2, metalness: 1, roughness: 0.07, envMapIntensity: 1.3 }),
    gloss: new THREE.MeshPhysicalMaterial({ color: 0x060709, metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 }),
    matte: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.75, metalness: 0.1 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x121315, roughness: 0.82, metalness: 0, side: THREE.DoubleSide }),
    barrel: new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.5, metalness: 0.8, side: THREE.DoubleSide }),
    silver: new THREE.MeshStandardMaterial({ color: 0xc9ced5, metalness: 1, roughness: 0.2 }),
    gun: new THREE.MeshStandardMaterial({ color: 0x3a3f46, metalness: 0.95, roughness: 0.3 }),
    graphite: new THREE.MeshPhysicalMaterial({ color: 0x17191c, metalness: 0.8, roughness: 0.28, clearcoat: 0.6 }),
    brake: new THREE.MeshStandardMaterial({ color: 0x4a4e55, metalness: 0.9, roughness: 0.45 }),
    caliper: new THREE.MeshStandardMaterial({ color: 0xff5b2e, roughness: 0.4, metalness: 0.2 }),
    trim: new THREE.MeshStandardMaterial({ color: QM.TRIMS[QM.config.trim].hex, roughness: 0.62, metalness: 0.05 }),
    cabin: new THREE.MeshStandardMaterial({ color: 0x111316, roughness: 0.7, metalness: 0.1 }),
    head: new THREE.MeshStandardMaterial({ color: 0x0c0e11, emissive: 0xe4f2ff, emissiveIntensity: 1.4, roughness: 0.3 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x0c0e11, emissive: 0xff2412, emissiveIntensity: 1.8, roughness: 0.3 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x05070a, emissive: 0x7fb6ff, emissiveIntensity: 0.25, roughness: 0.2 }),
  };

  /* ---------- car ---------- */
  const car = new THREE.Group();
  const SILL = 0.25, CY = 0.362, AR = 0.45, A = Math.asin((SILL - CY) / AR);
  const WR = -1.38, WF = 1.36;

  const s = new THREE.Shape();
  s.moveTo(-2.31, 0.42);
  s.quadraticCurveTo(-2.27, 0.27, -2.08, SILL);
  s.lineTo(WR - AR * Math.cos(A), SILL);
  s.absarc(WR, CY, AR, Math.PI - A, A, true);
  s.lineTo(WF - AR * Math.cos(A), SILL);
  s.absarc(WF, CY, AR, Math.PI - A, A, true);
  s.lineTo(2.04, SILL);
  s.quadraticCurveTo(2.29, 0.26, 2.33, 0.40);
  s.quadraticCurveTo(2.36, 0.55, 2.22, 0.62);
  s.bezierCurveTo(1.8, 0.74, 1.2, 0.83, 0.82, 0.86);
  s.bezierCurveTo(0.2, 0.895, -0.9, 0.905, -1.5, 0.915);
  // fastback deck rising into a slim integrated ducktail lip
  s.bezierCurveTo(-1.9, 0.92, -2.18, 0.945, -2.33, 0.955);
  s.quadraticCurveTo(-2.385, 0.955, -2.37, 0.9);
  s.quadraticCurveTo(-2.34, 0.82, -2.36, 0.68);
  s.quadraticCurveTo(-2.37, 0.6, -2.35, 0.55);
  s.lineTo(-2.31, 0.42);

  const bodyGeo = loft(s, {
    div: 300, h: 0.89, bt: 0.09, bs: 0.075, segs: 6, mid: 8, crown: 0.06, grid: 0.085,
    taper: (x, y) => {
      const ax = Math.min(1, Math.abs(x) / 2.36);
      let k = 1 - (x > 0 ? 0.17 : 0.1) * Math.pow(ax, 3.2);
      k *= 1 - 0.13 * sm(0.56, 0.95, y);
      k *= 1 - 0.07 * sm(0.42, 0.17, y);
      const haunch = Math.exp(-(((x - WR) / 0.62) ** 2)) * sm(0.34, 0.6, y) * (1 - sm(0.72, 0.93, y));
      return k * (1 + 0.05 * haunch);
    },
  });
  const body = new THREE.Mesh(bodyGeo, mats.paint);
  car.add(body);

  const c = new THREE.Shape();
  c.moveTo(1.02, 0.78);
  c.bezierCurveTo(0.72, 0.92, 0.36, 1.2, -0.06, 1.29);
  c.bezierCurveTo(-0.5, 1.355, -0.95, 1.325, -1.3, 1.19);
  c.bezierCurveTo(-1.62, 1.06, -1.92, 0.95, -2.12, 0.86);
  c.lineTo(-2.12, 0.78);
  c.lineTo(1.02, 0.78);
  const glassGeo = loft(c, {
    div: 220, h: 0.66, bt: 0.08, bs: 0.07, segs: 5, mid: 8, crown: 0.06, grid: 0.09, crease: 50,
    taper: (x, y) => (1 - 0.3 * sm(0.84, 1.36, y)) * (1 - 0.2 * Math.pow(Math.min(1, Math.abs(x + 0.55) / 1.6), 3)),
  });
  const canopy = new THREE.Mesh(glassGeo, mats.glass);
  canopy.renderOrder = 2;
  car.add(canopy);
  // painted roof: the top of the canopy in body colour, so the car reads as a coupe
  renderer.localClippingEnabled = true;
  const roofMat = mats.paint.clone();
  roofMat.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.175), new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.3), new THREE.Plane(new THREE.Vector3(1, 0, 0), 1.6)];
  mats.roof = roofMat;
  const roof = new THREE.Mesh(glassGeo, roofMat);
  roof.scale.set(1.002, 1.004, 1.012);
  car.add(roof);

  car.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  const hit = (o, d, target = body) => { ray.set(o, d); const h = ray.intersectObject(target, false)[0]; return h ? h.point : null; };
  const strip = (pts, r, mat, closed = false) => {
    if (pts.length < 2) return null;
    const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, pts.length * 3), r, 8, closed), mat);
    car.add(m); return m;
  };
  const along = (from, to, steps, fn) => { const out = []; for (let i = 0; i <= steps; i++) { const p = fn(from + (to - from) * i / steps); if (p) out.push(p); } return out; };
  const X = new THREE.Vector3(1, 0, 0), NX = new THREE.Vector3(-1, 0, 0), Z = new THREE.Vector3(0, 0, 1), NZ = new THREE.Vector3(0, 0, -1);

  // front light bar wrapping round the nose, plus two lamp clusters
  const headPts = along(-0.84, 0.84, 40, (z) => { const p = hit(new THREE.Vector3(4, 0.565, z), NX); return p && p.add(new THREE.Vector3(0.006, 0, 0)); });
  strip(headPts, 0.0105, mats.head);
  [-1, 1].forEach((sd) => {
    const pts = along(0.5, 0.86, 10, (z) => { const p = hit(new THREE.Vector3(4, 0.535, z * sd), NX); return p && p.add(new THREE.Vector3(0.008, 0, 0)); });
    strip(pts, 0.017, mats.head);
  });
  // tail light bar
  const tailPts = along(-0.86, 0.86, 40, (z) => { const p = hit(new THREE.Vector3(-4, 0.8, z), X); return p && p.add(new THREE.Vector3(-0.008, 0, 0)); });
  strip(tailPts, 0.019, mats.tail);
  // intake and diffuser
  strip(along(-0.62, 0.62, 16, (z) => { const p = hit(new THREE.Vector3(4, 0.37, z), NX); return p && p.add(new THREE.Vector3(-0.012, 0, 0)); }), 0.042, mats.gloss);
  strip(along(-0.6, 0.6, 16, (z) => { const p = hit(new THREE.Vector3(-4, 0.36, z), X); return p && p.add(new THREE.Vector3(0.01, 0, 0)); }), 0.05, mats.gloss);
  // flanks: chrome waist line and gloss sill blade
  [1, -1].forEach((sd) => {
    const dir = sd > 0 ? NZ : Z;
    strip(along(-1.0, 0.95, 24, (x) => { const p = hit(new THREE.Vector3(x, 0.5, 3 * sd), dir); return p && p.add(new THREE.Vector3(0, 0, 0.004 * sd)); }), 0.0065, mats.chrome);
    strip(along(-0.84, 0.8, 18, (x) => { const p = hit(new THREE.Vector3(x, 0.285, 3 * sd), dir); return p && p.add(new THREE.Vector3(0, 0, 0.012 * sd)); }), 0.026, mats.gloss);
    // mirror
    const mp = hit(new THREE.Vector3(0.72, 0.84, 3 * sd), dir);
    if (mp) {
      const mg = new THREE.Group();
      const head = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), mats.paint); head.scale.set(0.12, 0.052, 0.085); head.position.set(0, 0.07, 0.09 * sd);
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.05), mats.gloss); stalk.position.set(0.02, 0.02, 0.03 * sd);
      const glassM = new THREE.Mesh(new THREE.CircleGeometry(1, 20), mats.chrome); glassM.scale.set(0.045, 0.09, 1); glassM.rotation.y = -Math.PI / 2; glassM.position.set(-0.118, 0.07, 0.09 * sd); glassM.rotation.x = Math.PI / 2;
      mg.add(head, stalk);
      mg.position.copy(mp);
      car.add(mg);
    }
  });
  // canopy frame: thin gloss halo where glass meets paint
  [1, -1].forEach((sd) => {
    const dir = sd > 0 ? NZ : Z;
    strip(along(-1.85, 0.92, 26, (x) => { const p = hit(new THREE.Vector3(x, 0.93, 3 * sd), dir, canopy); return p && p.add(new THREE.Vector3(0, 0, 0.003 * sd)); }), 0.012, mats.gloss);
  });
  // small crescent badge on the nose
  const badge = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 28, Math.PI * 1.35), mats.chrome);
  const bp = hit(new THREE.Vector3(4, 0.47, 0), NX);
  if (bp) { badge.position.copy(bp).add(new THREE.Vector3(0.004, 0, 0)); badge.rotation.y = Math.PI / 2; badge.rotation.x = 0.9; car.add(badge); }

  /* interior */
  const interior = new THREE.Group();
  const tub = new THREE.Mesh(roundedBox(2.0, 0.04, 1.06, 0.015), mats.cabin); tub.position.set(-0.55, 0.915, 0); interior.add(tub);
  const seat = (x, z, sc) => {
    const g = new THREE.Group();
    const cush = new THREE.Mesh(roundedBox(0.46, 0.09, 0.46, 0.04), mats.trim); cush.position.set(0, 0.99, 0);
    const back = new THREE.Mesh(roundedBox(0.09, 0.3, 0.44, 0.04), mats.trim); back.position.set(-0.22, 1.11, 0); back.rotation.z = 0.32;
    const bolsterL = new THREE.Mesh(roundedBox(0.1, 0.26, 0.06, 0.025), mats.trim); bolsterL.position.set(-0.19, 1.1, 0.21); bolsterL.rotation.z = 0.32;
    const bolsterR = bolsterL.clone(); bolsterR.position.z = -0.21;
    g.add(cush, back, bolsterL, bolsterR);
    g.position.set(x, 0, z); g.scale.setScalar(sc); g.position.y = 0.99 * (1 - sc);
    interior.add(g);
  };
  seat(-0.3, -0.34, 1); seat(-0.3, 0.34, 1); seat(-1.02, -0.3, 0.72); seat(-1.02, 0.3, 0.72);
  const dash = new THREE.Mesh(roundedBox(0.3, 0.09, 1.0, 0.035), mats.cabin); dash.position.set(0.46, 0.93, 0); interior.add(dash);
  const dashTop = new THREE.Mesh(roundedBox(0.2, 0.022, 0.96, 0.01), mats.trim); dashTop.position.set(0.42, 0.985, 0); interior.add(dashTop);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.13), mats.screen); scr.position.set(0.33, 1.03, -0.08); scr.rotation.y = -Math.PI / 2; scr.rotation.x = -0.35; interior.add(scr);
  const centre = new THREE.Mesh(roundedBox(1.15, 0.11, 0.2, 0.04), mats.trim); centre.position.set(-0.15, 0.99, 0); interior.add(centre);
  const wheelS = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 10, 36), mats.cabin); wheelS.position.set(0.24, 1.04, -0.34); wheelS.rotation.y = Math.PI / 2; wheelS.rotation.x = 0; wheelS.rotateX(-0.45); interior.add(wheelS);
  car.add(interior);

  /* wheels */
  const tireProfile = [[0.262, -0.128], [0.3, -0.14], [0.334, -0.138], [0.354, -0.118], [0.363, -0.07], [0.365, 0], [0.363, 0.07], [0.354, 0.118], [0.334, 0.138], [0.3, 0.14], [0.262, 0.128]].map(([r, y]) => new THREE.Vector2(r, y));
  const geo = {
    tire: new THREE.LatheGeometry(tireProfile, 64).rotateX(Math.PI / 2),
    barrel: new THREE.CylinderGeometry(0.262, 0.262, 0.24, 48, 1, true).rotateX(Math.PI / 2),
    inner: new THREE.CircleGeometry(0.262, 40),
    lip: new THREE.TorusGeometry(0.256, 0.011, 8, 64),
    disc: new THREE.CylinderGeometry(0.205, 0.205, 0.022, 40).rotateX(Math.PI / 2),
    hub: new THREE.CylinderGeometry(0.052, 0.058, 0.04, 24).rotateX(Math.PI / 2),
    caliper: roundedBox(0.09, 0.17, 0.07, 0.025),
  };
  const spokeGeo = (r0, r1, w0, w1, d) => {
    const sh = new THREE.Shape(); sh.moveTo(r0, -w0 / 2); sh.lineTo(r1, -w1 / 2); sh.lineTo(r1, w1 / 2); sh.lineTo(r0, w0 / 2); sh.lineTo(r0, -w0 / 2);
    const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 2 });
    return g;
  };
  const designs = {
    blade() {
      const g = new THREE.Group();
      const sg = spokeGeo(0.045, 0.255, 0.05, 0.04, 0.022);
      for (let i = 0; i < 5; i++) for (const off of [-0.11, 0.11]) {
        const m = new THREE.Mesh(sg, mats.silver); m.rotation.z = i * Math.PI * 2 / 5 + off; m.position.z = 0.085; g.add(m);
      }
      return g;
    },
    lattice() {
      const g = new THREE.Group();
      const n = 14;
      for (const skew of [0.32, -0.32]) for (let i = 0; i < n; i++) {
        const a0 = i * Math.PI * 2 / n, a1 = a0 + skew, r0 = 0.06, r1 = 0.252;
        const p0 = new THREE.Vector2(Math.cos(a0) * r0, Math.sin(a0) * r0), p1 = new THREE.Vector2(Math.cos(a1) * r1, Math.sin(a1) * r1);
        const len = p0.distanceTo(p1);
        const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.014, 0.02), mats.graphite);
        m.position.set((p0.x + p1.x) / 2, (p0.y + p1.y) / 2, 0.095 + (skew > 0 ? 0.004 : 0));
        m.rotation.z = Math.atan2(p1.y - p0.y, p1.x - p0.x);
        g.add(m);
      }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.01, 6, 48), mats.graphite); ring.position.z = 0.1; g.add(ring);
      return g;
    },
    turbine() {
      const g = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.25, 48), mats.gun); disc.position.z = 0.09; g.add(disc);
      const blade = new THREE.BoxGeometry(0.15, 0.03, 0.022);
      for (let i = 0; i < 9; i++) {
        const a = i * Math.PI * 2 / 9;
        const m = new THREE.Mesh(blade, mats.chrome);
        m.position.set(Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.103);
        m.rotation.z = a + 0.55;
        g.add(m);
      }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 8, 40), mats.chrome); ring.position.z = 0.1; g.add(ring);
      return g;
    },
  };
  const wheels = [];
  const lipMat = { blade: mats.silver, lattice: mats.chrome, turbine: mats.chrome };
  function makeWheel(x, sd) {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(geo.tire, mats.tire));
    w.add(new THREE.Mesh(geo.barrel, mats.barrel));
    const inner = new THREE.Mesh(geo.inner, mats.matte); inner.position.z = -0.06; w.add(inner);
    const disc = new THREE.Mesh(geo.disc, mats.brake); disc.position.z = 0.02; w.add(disc);
    const cal = new THREE.Mesh(geo.caliper, mats.caliper); cal.position.set(x > 0 ? -0.15 : 0.15, 0.07, 0.05); w.add(cal);
    const lip = new THREE.Mesh(geo.lip, mats.silver); lip.position.z = 0.115; w.add(lip);
    const hub = new THREE.Mesh(geo.hub, mats.chrome); hub.position.z = 0.1; w.add(hub);
    w.userData.lip = lip;
    w.position.set(x, CY, 0.775 * sd);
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
  const glows = [];
  const addGlow = (p, color, size) => {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    m.position.copy(p); m.scale.setScalar(size); m.userData.size = size; m.renderOrder = 5; car.add(m); glows.push(m);
  };
  [-1, 1].forEach((sd) => {
    const hp = hit(new THREE.Vector3(4, 0.535, 0.7 * sd), NX); if (hp) addGlow(hp.add(new THREE.Vector3(0.05, 0, 0)), 0xdbeeff, 0.9);
    const tp = hit(new THREE.Vector3(-4, 0.8, 0.72 * sd), X); if (tp) addGlow(tp.add(new THREE.Vector3(-0.05, 0, 0)), 0xff3020, 0.7);
  });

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
    m.position.set(2.32, 0.54, 0.68 * sd); m.rotation.z = -0.1; m.renderOrder = 6; fx.add(m);
  });
  const poolTex = canvasTex(512, 256, (x, w, h) => {
    x.translate(w * 0.18, h / 2); x.scale(1, 0.5);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, w * 0.82);
    g.addColorStop(0, 'rgba(220,236,255,.9)'); g.addColorStop(0.35, 'rgba(200,225,255,.35)'); g.addColorStop(1, 'rgba(200,225,255,0)');
    x.fillStyle = g; x.fillRect(-w, -h * 2, w * 2, h * 4);
  });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(4.95, 0.01, 0); pool.renderOrder = 4; fx.add(pool);

  /* ---------- camera ---------- */
  const PRESETS = {
    front: { az: 0.62, el: 0.15, r: 9.2, t: [0.05, 0.6, 0], glass: 0.86 },
    side: { az: Math.PI / 2, el: 0.06, r: 9.6, t: [0, 0.62, 0], glass: 0.86 },
    rear: { az: Math.PI - 0.6, el: 0.14, r: 9.2, t: [-0.05, 0.6, 0], glass: 0.86 },
    cabin: { az: Math.PI - 0.35, el: 0.98, r: 8.2, t: [-0.3, 0.85, 0], glass: 0.14 },
  };
  const cam = { az: PRESETS.front.az, el: PRESETS.front.el, r: PRESETS.front.r, t: new THREE.Vector3(...PRESETS.front.t), glass: 0.86 };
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
      mats.paint.color.copy(tmp); mats.roof.color.copy(tmp); dirty = true;
    }
    if (Math.abs(mats.paint.metalness - targetMetal) > 0.001) { mats.paint.metalness += (targetMetal - mats.paint.metalness) * kc; mats.roof.metalness = mats.paint.metalness; dirty = true; }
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
    const roofOn = cam.glass > 0.5;
    if (roof.visible !== roofOn) { roof.visible = roofOn; if (mirror) mirror.traverse((o) => { if (o.material === roofMat) o.visible = roofOn; }); }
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
    mats.head.emissiveIntensity = 1.4 + 7 * t; mats.tail.emissiveIntensity = 1.8 + 4 * t; mats.screen.emissiveIntensity = 0.25 + 1.4 * t;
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
