/* Wadi Trails hero: a low-poly wadi landscape built in code.
   Noise terrain with per-face colours, turquoise pools in the valley floor, warm fog,
   a gentle camera drift that leans toward the pointer. Pauses off screen and in hidden tabs. */
import * as THREE from '/templates/lib/three.module.min.js';

// ---------- noise ----------
const hash = (x, y) => {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const noise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y, oct = 5) => { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < oct; i++) { s += a * noise(x * f, y * f); n += a; a *= .5; f *= 2.03; } return s / n; };
const ridged = (x, y) => { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < 4; i++) { const r = 1 - Math.abs(noise(x * f + 11, y * f - 7) * 2 - 1); s += a * r * r; n += a; a *= .5; f *= 2.1; } return s / n; };
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const pathX = (z) => 22 * Math.sin(z * 0.012) + 10 * Math.sin(z * 0.031 + 1.3);
function height(x, z) {
  const d = Math.abs(x - pathX(z));
  const n = fbm(x * 0.012 + 3, z * 0.012 + 7);
  const r = ridged(x * 0.018, z * 0.018);
  let mount = 4 + n * 40 + r * 30;
  mount *= 1 + Math.max(0, -z - 30) / 230;               // further peaks rise higher
  mount += Math.max(0, Math.abs(x) - 70) * 0.35;          // walls close the view at the sides
  const bed = -1.7 + noise(z * 0.045, 3.1) * 2.8 + noise(x * 0.2, z * 0.2) * 0.5;
  const w = 6 + noise(z * 0.02, 9) * 7;
  const t = smoothstep(w, w + 24 + n * 20, d);
  let h = bed + (mount - bed) * Math.pow(t, 1.3);
  // terraces on the canyon walls
  if (t > 0.15 && t < 0.75) h = h * 0.75 + Math.round(h / 5) * 5 * 0.25;
  return h;
}

export function startHero({ canvas, hero, reduce, onReady, onFail }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (_) { onFail(); return; }
  const small = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const FOG = new THREE.Color('#d99a6c');
  scene.fog = new THREE.Fog(FOG, 70, 360);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 600);

  // ---------- terrain ----------
  const W = 340, D = 540, Z0 = -120;
  const segX = small ? 90 : 150, segZ = small ? 140 : 230;
  const geo = new THREE.PlaneGeometry(W, D, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const cell = W / segX;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), z = pos.getZ(i) + Z0;
    const edge = Math.abs(pos.getX(i)) > W / 2 - 1 || Math.abs(pos.getZ(i)) > D / 2 - 1;
    if (!edge) { x += (hash(i, 3) - .5) * cell * .7; z += (hash(i, 9) - .5) * cell * .7; }
    pos.setXYZ(i, x, height(x, z), z);
  }
  const terrain = geo.toNonIndexed();
  geo.dispose();
  terrain.computeVertexNormals();
  const tp = terrain.attributes.position, tn = terrain.attributes.normal;
  const colors = new Float32Array(tp.count * 3);
  const P = {
    sand: new THREE.Color('#e3c99b'), wet: new THREE.Color('#b8976a'), palm: new THREE.Color('#5f7f34'), palm2: new THREE.Color('#7c9a3e'),
    ochre: new THREE.Color('#d4904f'), rust: new THREE.Color('#b25a30'), umber: new THREE.Color('#7a3f24'), dark: new THREE.Color('#55301d'), cap: new THREE.Color('#e8c39a'),
  };
  const c = new THREE.Color(), tmp = new THREE.Color();
  for (let f = 0; f < tp.count; f += 3) {
    const y = (tp.getY(f) + tp.getY(f + 1) + tp.getY(f + 2)) / 3;
    const x = (tp.getX(f) + tp.getX(f + 1) + tp.getX(f + 2)) / 3;
    const z = (tp.getZ(f) + tp.getZ(f + 1) + tp.getZ(f + 2)) / 3;
    const ny = tn.getY(f);
    const r = hash(f, 17);
    if (y < 0.6) c.copy(P.wet);
    else if (y < 3.2) {
      const g = noise(x * 0.09, z * 0.09);
      c.copy(g > 0.55 && Math.abs(x - pathX(z)) < 26 ? (r > .5 ? P.palm : P.palm2) : P.sand);
    } else if (ny < 0.6) c.copy(P.rust).lerp(P.umber, Math.min(1, y / 60) + r * .2);
    else if (y < 14) c.copy(P.ochre).lerp(P.rust, r * .35);
    else if (y < 34) c.copy(P.rust).lerp(P.ochre, r * .4);
    else if (y < 62) c.copy(P.umber).lerp(P.rust, r * .5);
    else c.copy(P.cap).lerp(P.umber, r * .35);
    const k = 0.9 + r * 0.18;
    tmp.setRGB(c.r * k, c.g * k, c.b * k);
    for (let v = 0; v < 3; v++) { colors[(f + v) * 3] = tmp.r; colors[(f + v) * 3 + 1] = tmp.g; colors[(f + v) * 3 + 2] = tmp.b; }
  }
  terrain.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const land = new THREE.Mesh(terrain, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  scene.add(land);

  // ---------- water ----------
  const wgeo = new THREE.PlaneGeometry(120, D, small ? 30 : 48, small ? 110 : 170);
  wgeo.rotateX(-Math.PI / 2);
  const wp = wgeo.attributes.position;
  const wbase = new Float32Array(wp.count * 2);
  for (let i = 0; i < wp.count; i++) { const z = wp.getZ(i) + Z0, x = wp.getX(i) + pathX(z); wp.setXYZ(i, x, 0, z); wbase[i * 2] = x; wbase[i * 2 + 1] = z; }
  const water = new THREE.Mesh(wgeo, new THREE.MeshStandardMaterial({ color: '#3ad8ca', emissive: '#139a8f', emissiveIntensity: .7, roughness: .18, metalness: .05, flatShading: true, transparent: true, opacity: .92 }));
  scene.add(water);

  // ---------- palms by the water ----------
  const trunkG = new THREE.CylinderGeometry(.14, .26, 5.2, 5); trunkG.translate(0, 2.6, 0);
  const fr = [];
  for (let k = 0; k < 7; k++) {
    const a = k / 7 * Math.PI * 2 + (k % 2) * .2, ca = Math.cos(a), sa = Math.sin(a), px = -sa * .35, pz = ca * .35;
    const top = [0, 5.3, 0], mid = [ca * 1.5, 5.75, sa * 1.5], tip = [ca * 3, 4.1 - (k % 3) * .3, sa * 3];
    fr.push(...top, mid[0] + px, mid[1], mid[2] + pz, ...mid, ...top, ...mid, mid[0] - px, mid[1], mid[2] - pz);
    fr.push(mid[0] + px, mid[1], mid[2] + pz, ...tip, ...mid, ...mid, ...tip, mid[0] - px, mid[1], mid[2] - pz);
  }
  const leafG = new THREE.BufferGeometry(); leafG.setAttribute('position', new THREE.Float32BufferAttribute(fr, 3)); leafG.computeVertexNormals();
  const trunkM = new THREE.MeshLambertMaterial({ color: '#6b4a2f', flatShading: true });
  const leafM = new THREE.MeshLambertMaterial({ color: '#58842f', flatShading: true, side: THREE.DoubleSide });
  const N = small ? 34 : 64;
  const trunks = new THREE.InstancedMesh(trunkG, trunkM, N), leaves = new THREE.InstancedMesh(leafG, leafM, N);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3(), e3 = new THREE.Euler();
  let placed = 0;
  for (let i = 0; placed < N && i < N * 12; i++) {
    const z = 70 - hash(i, 41) * 300, side = hash(i, 43) > .5 ? 1 : -1;
    const x = pathX(z) + side * (5 + hash(i, 47) * 14);
    const y = height(x, z);
    if (y < 0.5 || y > 5) continue;
    const sc = .55 + hash(i, 53) * .45;
    e3.set((hash(i, 59) - .5) * .25, hash(i, 61) * 6, (hash(i, 67) - .5) * .25); q.setFromEuler(e3);
    m4.compose(p3.set(x, y - .2, z), q, s3.set(sc, sc, sc));
    trunks.setMatrixAt(placed, m4); leaves.setMatrixAt(placed, m4); placed++;
  }
  trunks.count = leaves.count = placed;
  scene.add(trunks, leaves);

  // ---------- birds ----------
  const birdG = new THREE.BufferGeometry();
  birdG.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, -1.6, .3, -.5, 0, 0, -.6, 0, 0, 0, 1.6, .3, -.5, 0, 0, -.6]), 3));
  const birdM = new THREE.MeshBasicMaterial({ color: '#3a2418', side: THREE.DoubleSide, fog: true });
  const birds = [];
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(birdG.clone(), birdM); b.userData = { o: i * 1.7, r: 26 + i * 3, h: 34 + (i % 3) * 4 }; scene.add(b); birds.push(b); }

  // ---------- light ----------
  scene.add(new THREE.HemisphereLight('#ffd6a8', '#5a3422', 1.15));
  const sun = new THREE.DirectionalLight('#ffd09a', 2.6);
  sun.position.set(-60, 55, -160);
  scene.add(sun);
  const fill = new THREE.DirectionalLight('#9fd0ff', .35);
  fill.position.set(80, 40, 120);
  scene.add(fill);

  // ---------- camera + pointer ----------
  const look = new THREE.Vector3();
  let pX = 0, pY = 0, tX = 0, tY = 0;
  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); tX = (e.clientX - r.left) / r.width * 2 - 1; tY = (e.clientY - r.top) / r.height * 2 - 1; }, { passive: true });
  hero.addEventListener('pointerleave', () => { tX = 0; tY = 0; }, { passive: true });

  let portrait = false;
  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    portrait = w / h < 0.9;
    camera.fov = portrait ? 66 : w / h > 2 ? 42 : 50;
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(() => { resize(); if (!running) frame(performance.now(), true); }).observe(hero);

  function place(t) {
    const still = reduce.matches;
    const drift = still ? 0 : t;
    pX += (tX - pX) * (still ? 1 : 0.04); pY += (tY - pY) * (still ? 1 : 0.04);
    const pointer = still ? 0 : 1;
    const zc = 118 + Math.sin(drift * 0.045) * 14;
    camera.position.set(pathX(zc) + Math.sin(drift * 0.07) * 6 + pX * 7 * pointer + (portrait ? -2 : 6), 22 + Math.sin(drift * 0.11) * 1.6 - pY * 3 * pointer + (portrait ? 4 : 0), zc);
    look.set(pathX(zc - 120) + pX * 5 * pointer, 12 - pY * 2 * pointer, zc - 140);
    camera.lookAt(look);
  }

  // ---------- loop ----------
  let running = false, visible = true, raf = 0, last = 0, ready = false, clock = 0;
  function frame(now, once) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (!reduce.matches) clock += dt;
    const t = clock;
    place(t);
    if (!reduce.matches) {
      for (let i = 0; i < wp.count; i++) {
        const x = wbase[i * 2], z = wbase[i * 2 + 1];
        wp.setY(i, Math.sin(x * 0.55 + t * 1.3) * 0.12 + Math.cos(z * 0.4 - t * 1.1) * 0.14);
      }
      wp.needsUpdate = true;
      birds.forEach((b) => {
        const { o, r, h } = b.userData, a = t * 0.12 + o;
        b.position.set(Math.cos(a) * r + pathX(-20), h + Math.sin(t * .8 + o) * 1.5, -40 + Math.sin(a) * r * .6);
        b.rotation.y = -a; b.scale.y = 1; b.geometry.attributes.position.setY(1, Math.sin(t * 7 + o) * .9); b.geometry.attributes.position.setY(4, Math.sin(t * 7 + o) * .9); b.geometry.attributes.position.needsUpdate = true;
      });
    } else birds.forEach((b, i) => { const a = b.userData.o; b.position.set(Math.cos(a) * b.userData.r + pathX(-20), b.userData.h, -40 + Math.sin(a) * b.userData.r * .6); b.rotation.y = -a; });
    renderer.render(scene, camera);
    if (!ready) { ready = true; requestAnimationFrame(() => onReady()); }
    if (!once && running) raf = requestAnimationFrame(frame);
  }
  const sync = () => {
    const should = visible && !document.hidden && !reduce.matches;
    if (should && !running) { running = true; last = 0; raf = requestAnimationFrame(frame); }
    else if (!should && running) { running = false; cancelAnimationFrame(raf); }
    if (!should && visible && !document.hidden) frame(performance.now(), true); // still frame for reduced motion
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; cancelAnimationFrame(raf); onFail(); });
  try { frame(performance.now(), true); } catch (err) { onFail(); return; }
  sync();
}
