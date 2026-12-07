/* Lulu — glossy clay shapes for the welcome and Home hero. Tap one: it squishes.
   Falls back to the CSS clay blobs when WebGL is missing or fails. */
import * as THREE from '/templates/lib/three.module.min.js';

const wrap = document.getElementById('clay3d');
const canvas = wrap && wrap.querySelector('canvas');
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail() { if (wrap) wrap.classList.remove('gl-on'); }

if (wrap && canvas) {
  try { init(); } catch (err) { fail(); }
}

function roundedBox(w, h, d, r, seg = 6) {
  const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const p = g.attributes.position, n = g.attributes.normal;
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
  const v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z)));
    const dir = v.clone().sub(c);
    if (dir.lengthSq() > 1e-8) { dir.normalize(); n.setXYZ(i, dir.x, dir.y, dir.z); v.copy(c).addScaledVector(dir, r); p.setXYZ(i, v.x, v.y, v.z); }
  }
  p.needsUpdate = true; n.needsUpdate = true;
  return g;
}

function init() {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true }) || canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) throw new Error('no webgl');
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 0, 9);

  // soft pastel studio baked into an environment map
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.BoxGeometry(24, 24, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 0.27, 0.38), side: THREE.BackSide })));
  const panel = (w, h, col, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  panel(14, 6, new THREE.Color(4.2, 4.1, 4.2), 0, 10, 4);
  panel(6, 9, new THREE.Color(2.6, 1.7, 1.4), -10, 2, 6);
  panel(6, 9, new THREE.Color(1.6, 1.4, 2.8), 10, 1, 5);
  panel(10, 4, new THREE.Color(1.2, 2.0, 1.7), 0, -9, 6);
  scene.environment = pmrem.fromScene(studio, 0.035).texture;
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xfff8ff, 0xe8b8a8, 0.55));
  const key = new THREE.DirectionalLight(0xfff4ee, 2.2);
  key.position.set(3, 6, 7);
  scene.add(key);

  const clay = (hex, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: new THREE.Color(hex), roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.28 }, o));
  const pearlMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#f4e9ea'), roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2 });
  const M = {
    lilac: clay('#a487ee'), peach: clay('#ffa577'), mint: clay('#7fd4b3'), rose: clay('#f28aab'),
    roseDeep: clay('#d9577d', { roughness: 0.3 }), white: clay('#f8f2ee', { roughness: 0.3 }), sun: clay('#f5c75e'),
  };

  const root = new THREE.Group();
  scene.add(root);
  const items = [];
  const add = (obj, spec) => { obj.userData.spec = spec; obj.traverse((c) => { c.userData.root = obj; }); root.add(obj); items.push({ obj, spec, sq: -1, ph: Math.random() * 6.28 }); return obj; };

  // big pearl
  add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 64, 48), pearlMat), { hero: [-0.38, 0.12, 0.2, 1.05], welcome: [-0.42, 0.28, 0.2, 1.1], spin: 0.1 });
  // nail polish bottle
  {
    const g = new THREE.Group();
    const body = new THREE.Mesh(roundedBox(0.82, 0.72, 0.5, 0.2), M.peach); g.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.12, 32), M.white); neck.position.y = 0.42; g.add(neck);
    const cap = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 8, 28), M.lilac); cap.position.y = 0.78; g.add(cap);
    g.rotation.z = -0.22;
    add(g, { hero: [0.42, 0.05, 0.1, 1], welcome: [0.4, 0.05, 0.1, 1], spin: 0.25 });
  }
  // lipstick
  {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.5, 40), M.white); g.add(base);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 12, 40), M.lilac); ring.rotation.x = Math.PI / 2; ring.position.y = 0.25; g.add(ring);
    const bullet = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.32, 8, 28), M.roseDeep); bullet.position.y = 0.5; g.add(bullet);
    g.rotation.set(0.3, 0, 0.55);
    add(g, { hero: [0.05, -0.52, 0.6, 0.95], welcome: [0.02, -0.5, 0.6, 1], spin: 0.3 });
  }
  // mint torus
  { const t = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.17, 32, 72), M.mint); t.rotation.set(0.9, 0.3, 0); add(t, { hero: [0.78, 0.6, -0.6, 0.9], welcome: [0.68, 0.7, -0.6, 0.9], spin: 0.35 }); }
  // lilac blob
  {
    const g = new THREE.SphereGeometry(0.55, 72, 54);
    const p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.09 * Math.sin(v.x * 4.2 + 1) * Math.sin(v.y * 3.6) + 0.06 * Math.sin(v.z * 5 + v.y * 2); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals();
    add(new THREE.Mesh(g, M.lilac), { hero: [-0.8, -0.42, -0.5, 1], welcome: [-0.72, -0.4, -0.5, 0.95], spin: 0.2 });
  }
  // clay flower
  {
    const g = new THREE.Group();
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const s = new THREE.Mesh(new THREE.SphereGeometry(0.18, 32, 24), M.rose); s.position.set(Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0); s.scale.z = 0.7; g.add(s); }
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.14, 32, 24), M.sun); c.position.z = 0.08; g.add(c);
    g.rotation.x = -0.3;
    add(g, { hero: [-0.02, 0.66, -0.2, 0.9], welcome: [0.02, 0.72, -0.2, 0.9], spin: 0.4 });
  }
  // small pearls and drops
  const small = [[pearlMat, 0.2, [-0.8, 0.62, 0.3], [-0.85, 0.8, 0.3]], [pearlMat, 0.16, [0.9, -0.3, 0.5], [0.85, -0.3, 0.5]], [M.peach, 0.16, [-0.3, -0.75, 0.2], [-0.4, -0.85, 0.2]], [pearlMat, 0.12, [0.32, 0.72, 0.4], [0.35, 0.9, 0.3]], [M.mint, 0.13, [-1.0, 0.05, -0.4], [-0.95, 0.05, -0.4]]];
  small.forEach(([m, r, h, w]) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 30), m), { hero: [...h, 1], welcome: [...w, 1], spin: 0.1 }));

  /* layout from container size */
  let W = 1, H = 1, unit = 1, halfW = 1, halfH = 1;
  const layout = () => wrap.parentElement && wrap.parentElement.dataset.layout === 'welcome' ? 'welcome' : 'hero';
  function place() {
    const L = layout();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
    unit = Math.min(halfW, halfH) * (L === 'welcome' ? 0.6 : camera.aspect < 0.9 ? 0.62 : camera.aspect > 2.2 ? 0.5 : 0.55);
    items.forEach((it) => {
      const s = it.spec[L] || it.spec.hero;
      it.base = new THREE.Vector3(s[0] * (halfW - unit * 0.6), s[1] * (halfH - unit * 0.55), s[2]);
      it.size = s[3] * unit;
      it.obj.position.copy(it.base);
      it.obj.scale.setScalar(it.size);
    });
  }
  function resize() {
    const r = wrap.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    place();
    draw(lastT);
  }

  /* pointer: parallax + squish */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let tx = 0, ty = 0, rx = 0, ry = 0, hover = null;
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    tx = ndc.x; ty = ndc.y;
    if (e.pointerType === 'mouse') { ray.setFromCamera(ndc, camera); const hit = ray.intersectObjects(root.children, true)[0]; hover = hit ? hit.object.userData.root : null; canvas.style.cursor = hover ? 'pointer' : ''; }
    kick();
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => { tx = 0; ty = 0; hover = null; kick(); });
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(root.children, true)[0];
    if (!hit) return;
    const it = items.find((x) => x.obj === hit.object.userData.root);
    if (it) { it.sq = 0; kick(); }
  });

  /* loop */
  let visible = true, running = false, raf = 0, lastT = 0, t0 = performance.now(), settle = 0;
  function draw(t) {
    const still = reduceQ.matches;
    rx += (ty * 0.16 - rx) * 0.08; ry += (tx * 0.28 - ry) * 0.08;
    root.rotation.set(-rx, ry, 0);
    items.forEach((it) => {
      const k = it.size;
      let sx = 1, sy = 1;
      if (it.sq >= 0) {
        it.sq += 1 / 60;
        const e = Math.exp(-4.2 * it.sq) * Math.cos(13 * it.sq);
        sx = 1 + 0.32 * e; sy = 1 - 0.34 * e;
        if (it.sq > 1.4) it.sq = -1;
      }
      const hv = hover === it.obj ? 1.06 : 1;
      it.obj.scale.set(k * sx * hv, k * sy * hv, k * sx * hv);
      if (!still) {
        it.obj.position.y = it.base.y + Math.sin(t * 0.9 + it.ph) * 0.07 * unit;
        it.obj.position.x = it.base.x + Math.cos(t * 0.6 + it.ph) * 0.03 * unit;
        it.obj.rotation.y += it.spec.spin * 0.006;
      }
    });
    renderer.render(scene, camera);
  }
  function frame(now) {
    raf = 0;
    if (!running) return;
    const t = reduceQ.matches ? lastT : (now - t0) / 1000;
    lastT = t;
    draw(t);
    const busy = items.some((x) => x.sq >= 0) || Math.abs(tx * 0.28 - ry) > 0.002 || Math.abs(ty * 0.16 - rx) > 0.002;
    if (reduceQ.matches && !busy) { if (++settle > 2) { running = false; return; } } else settle = 0;
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function kick() { if (!running) start(); }

  new ResizeObserver(resize).observe(wrap);
  new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; if (visible) start(); else stop(); }, { rootMargin: '40px' }).observe(wrap);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  reduceQ.addEventListener('change', () => { stop(); start(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); fail(); });

  resize();
  draw(0);
  wrap.classList.add('gl-on');
  start();
}
