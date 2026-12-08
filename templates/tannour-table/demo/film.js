// Tannour: the scroll film. One camera move from the street, through the door, past the pass,
// to the tannour and down onto the counter, where the plates assemble and you choose a seat.
import { THREE, clamp, lerp, sm, easeOut } from '/templates/tannour-table/demo/kit.js';
import { buildWorld, L, seatX } from '/templates/tannour-table/demo/world.js';
import { buildDish, buildGlass } from '/templates/tannour-table/demo/dish.js';

const TT = window.TT, html = document.documentElement;
const film = document.getElementById('film'), stage = document.getElementById('stage'), canvas = document.getElementById('film-canvas');
const qs = new URLSearchParams(location.search);
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail(why) {
  if (why) console.warn('Tannour: 3D unavailable, showing the illustrated film.', why);
  html.classList.remove('gl-on'); html.classList.add('no-gl'); TT.gl = false; TT.emit('gl', false);
}

// monotone cubic through [x, y] points; flat[i] makes the curve rest at that point
function mono(pts, flat) {
  const n = pts.length, xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n; i++) if (flat[i]) m[i] = 0;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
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

const PL = L.plate;
// the camera path. pos + look (a point) or dir (a heading). pp/pl replace pos/look on portrait screens.
// hf: horizontal field of view; ox/oy: how far the picture is nudged to make room for the text.
const KEYS = [
  { p: 0, pos: [2.4, 1.7, 15.5], look: [0.4, 2.55, 0], pp: [0.7, 1.6, 15.5], pl: [0.1, 3.35, 0], hf: 60, n: 0.3, ox: 0.19, oy: 0, stop: 1 },
  { p: 0.065, pos: [1.5, 1.68, 10.6], look: [0.1, 2.2, 0], pp: [0.5, 1.6, 11], pl: [0, 2.4, 0], hf: 58, n: 0.3, ox: 0.06 },
  { p: 0.13, pos: [0.6, 1.75, 7.6], look: [0, 2.5, 0], pp: [0.25, 1.6, 6.2], pl: [0, 1.95, 0], hf: 58, n: 0.25, ox: 0.08, stop: 1 },
  { p: 0.2, pos: [0.05, 1.6, 1.4], look: [0, 1.5, -6], hf: 66, n: 0.12 },
  { p: 0.24, pos: [0.15, 1.6, -1.3], look: [-0.5, 1.35, -6], hf: 70, n: 0.1 },
  { p: 0.285, pos: [1.05, 1.55, -2.15], look: [-2.55, 0.95, -5.6], pp: [0.9, 1.55, -1.8], pl: [-2.4, 0.95, -5.4], hf: 68, n: 0.1, ox: 0.08, oy: 0.1, stop: 1 },
  { p: 0.35, pos: [0.35, 1.6, -5.0], look: [0.05, 1.45, -12], hf: 66, n: 0.1 },
  { p: 0.385, pos: [-0.35, 1.62, -9.7], dir: [-1, -0.14, -0.38], hf: 68, n: 0.08 },
  { p: 0.42, pos: [-1.15, 1.56, -11.2], look: [-3.0, 1.18, -10.0], pp: [-1.6, 1.58, -11.1], pl: [-3.1, 1.18, -9.7], hf: 72, n: 0.08, ox: 0.12, oy: 0.12, stop: 1 },
  { p: 0.48, pos: [0.5, 1.75, -11.1], look: [0, 1.2, -16], hf: 64, n: 0.08 },
  { p: 0.55, pos: [1.15, 1.58, -12.75], look: [-0.15, 1.0, -15.9], pp: [0.75, 1.6, -12.6], pl: [-0.05, 1.05, -15.9], hf: 66, n: 0.08, ox: 0.1, oy: 0.14, stop: 1 },
  { p: 0.605, pos: [0.95, 1.55, -13.0], dir: [1, -0.32, 0.3], hf: 62, n: 0.08 },
  { p: 0.65, pos: [0.42, 1.5, -12.98], look: PL, hf: 60, n: 0.05 },
  { p: 0.7, pos: [0.2, 1.4, -12.58], look: [PL[0], PL[1] + 0.02, PL[2]], pp: [0.12, 1.5, -12.55], hf: 58, n: 0.04, ox: 0.12, oy: -0.08, stop: 1 },
  { p: 0.78, pos: [0.6, 1.62, -11.9], look: PL, hf: 56, n: 0.04, ox: 0.1 },
  { p: 0.86, pos: [0, 1.42, -11.2], look: [PL[0], PL[1] + 0.03, PL[2] - 0.01], pp: [0, 1.52, -11.32], pl: [PL[0], PL[1] + 0.02, PL[2] - 0.02], hf: 50, n: 0.03, ox: 0.16, oy: 0.27, stop: 1 },
  { p: 0.93, pos: [1.6, 2.4, -10.1], look: [-0.3, 0.9, -11.9], pp: [1.8, 2.3, -10.5], pl: [-0.8, 0.9, -11.8], hf: 70, n: 0.08, ox: 0.12, oy: 0.12 },
  { p: 1, pos: [4.1, 3.6, -10.45], look: [1.62, -1.27, -11.78], pp: [4.1, 2.27, -9.01], pl: [2.46, -2.93, -11.53], hf: 60, n: 0.1, ox: 0.1, oy: 0, stop: 1 },
];

function init() {
  const phone = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('WebGL2 needed');
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = phone ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const fogOut = new THREE.Color(0x0c1322), fogIn = new THREE.Color(0x140d0a);
  scene.fog = new THREE.FogExp2(fogOut.clone(), 0.012);
  scene.background = new THREE.Color(0x05070d);
  const camera = new THREE.PerspectiveCamera(50, 1.6, 0.1, 900);
  let dirty = true, raf = 0, last = 0, visible = true, clock = 0;
  const setDirty = () => { dirty = true; kick(); };

  /* environment for reflections: a dark warm room with lamps and a fire */
  const pmrem = new THREE.PMREMGenerator(renderer);
  {
    const s = new THREE.Scene(), bm = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide });
    s.add(new THREE.Mesh(new THREE.BoxGeometry(10, 4, 16), [bm(0x3a2418, 0.5), bm(0x3a2418, 0.5), bm(0x2a1a12, 0.35), bm(0x2a1a10, 0.4), bm(0x3a2418, 0.5), bm(0x3a2418, 0.5)]));
    const lamp = (x, y, z, w, h, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    lamp(0, 1.95, 0, 5, 0.4, 0xffe0b8, 2.6); lamp(-2.5, 1.6, -3, 0.6, 0.6, 0xffc888, 8); lamp(2.5, 1.6, 3, 0.6, 0.6, 0xffc888, 8);
    lamp(0, -0.8, -7.9, 2.4, 1.2, 0xff7a30, 6); lamp(4.9, 0.5, 2, 1.4, 2.2, 0x8fa8ff, 1.2); lamp(-4.9, 0.4, -2, 2.4, 1.6, 0xffb070, 2.2);
    scene.environment = pmrem.fromScene(s, 0.02, 0.1, 50).texture;
    scene.environmentIntensity = 0.9;
  }
  const fonts = Promise.race([document.fonts ? Promise.all([document.fonts.load('400 150px Gloock'), document.fonts.load('600 120px "Markazi Text"', 'تنّور')]).catch(() => 0) : 0, new Promise((r) => setTimeout(r, 2500))]);
  const world = buildWorld({ scene, renderer, phone, fonts, dirty: () => { renderer.shadowMap.needsUpdate = true; setDirty(); } });

  /* ---------- the hero plate and its glass ---------- */
  const dishRoot = new THREE.Group(); dishRoot.position.set(PL[0], PL[1], PL[2]); scene.add(dishRoot);
  const turn = new THREE.Group(); dishRoot.add(turn);
  let dish = null, dishKey = '', glass = null, glassKey = '';
  const svc = { phase: 'idle', t: 0, next: null, slide: 0, A: 1 };
  const glassAt = new THREE.Vector3(PL[0] + 0.2, PL[1], PL[2] - 0.12);
  function currentKey() { const s = TT.state; return TT.resolve(s.course, s.diet).dish; }
  function placeDish(key) {
    if (dish) { turn.remove(dish.group); dish.dispose(); }
    dish = buildDish(key); dishKey = key; turn.add(dish.group);
  }
  function placeGlass() {
    const s = TT.state, P = TT.PAIRS[s.pairing], d = P.drinks[s.course], k = P.glass + d[2];
    if (k === glassKey) return; glassKey = k;
    if (glass) scene.remove(glass);
    glass = buildGlass(P.glass, d[2]); glass.position.copy(glassAt); scene.add(glass);
    glass.userData.born = performance.now();
  }
  placeDish(currentKey()); placeGlass();
  let yaw = 0, yawT = 0;
  function onMenuChange() {
    const k = currentKey();
    placeGlass();
    if (k === dishKey && svc.phase === 'idle') return;
    if (reduceQ.matches || fixedP !== null) { placeDish(k); svc.phase = 'idle'; svc.A = 1; svc.slide = 0; yawT = yaw = 0; dirty = true; kick(); return; }
    svc.next = k;
    if (svc.phase === 'idle' || svc.phase === 'in' || svc.phase === 'build') { svc.phase = 'out'; svc.t = 0; }
    kick();
  }
  TT.on((s, patch) => { if ('course' in patch || 'diet' in patch || 'pairing' in patch) onMenuChange(); if ('seats' in patch || 'date' in patch || 'sitting' in patch || 'hoverSeat' in patch || 'guests' in patch) paintSeats(); });
  function service(dt) {
    if (svc.phase === 'idle') return false;
    svc.t += dt;
    if (svc.phase === 'out') { const k = clamp(svc.t / 0.42); svc.slide = easeOut(k) * 0.55; if (k >= 1) { placeDish(svc.next); yawT = yaw = 0; svc.phase = 'in'; svc.t = 0; svc.A = 0; } }
    else if (svc.phase === 'in') { const k = clamp(svc.t / 0.45); svc.slide = -(1 - easeOut(k)) * 0.55; if (k >= 1) { svc.slide = 0; svc.phase = 'build'; svc.t = 0; } }
    else if (svc.phase === 'build') { svc.A = clamp(svc.t / 1.5); if (svc.A >= 1) { svc.phase = 'idle'; } }
    return true;
  }

  /* ---------- seats ---------- */
  function paintSeats() { const s = TT.state; world.setSeats(TT.takenNow(), s.seats, s.hoverSeat); dirty = true; kick(); }
  paintSeats();

  /* ---------- camera ---------- */
  const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  let curves = null, portrait = null;
  function buildCurves(port) {
    portrait = port;
    const K = KEYS.map((k) => ({ ...k, pos: port && k.pp ? k.pp : k.pos, look: port && k.pl ? k.pl : k.look }));
    const nK = K.length, flat = K.map((k) => k.stop);
    curves = {
      u: mono(K.map((k, i) => [k.p, i / (nK - 1)]), flat),
      pos: new THREE.CatmullRomCurve3(K.map((k) => V(k.pos)), false, 'centripetal'),
      dir: new THREE.CatmullRomCurve3(K.map((k) => (k.dir ? V(k.dir) : V(k.look).sub(V(k.pos))).normalize()), false, 'centripetal'),
      hf: mono(K.map((k) => [k.p, k.hf]), K.map(() => 1)),
      near: mono(K.map((k) => [k.p, k.n || 0.1]), K.map(() => 1)),
      ox: mono(K.map((k) => [k.p, k.ox || 0]), K.map(() => 1)),
      oy: mono(K.map((k) => [k.p, k.oy || 0]), K.map(() => 1)),
    };
  }
  const cp = new THREE.Vector3(), cd = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), tgt = new THREE.Vector3();
  let W = 2, H = 2, aspect = 1.6, quality = 1, slow = 0;
  let p = 0, pT = 0, stepped = false;
  function placeCamera() {
    const u = curves.u(p);
    curves.pos.getPoint(u, cp); curves.dir.getPoint(u, cd).normalize();
    camera.position.copy(cp); camera.up.copy(UP); camera.lookAt(tgt.copy(cp).add(cd));
    const hf = curves.hf(p) * Math.PI / 180, vmax = aspect < 0.8 ? 74 : 62;
    camera.fov = clamp(2 * Math.atan(Math.tan(hf / 2) / aspect) * 180 / Math.PI, 24, vmax);
    camera.near = curves.near(p); camera.aspect = aspect;
    let offX = 0, offY = 0;
    if (aspect > 1.2) offX = -W * curves.ox(p) * (html.dir === 'rtl' ? -1 : 1); else offY = H * curves.oy(p);
    const fw = sm(0.9, 0.985, p);
    if (fw > 0) {
      // the seat shot frames itself: zoom and slide the picture so all ten seat tags sit in the free space
      const f = fitSeats();
      if (f) { offX = lerp(offX, f.x, fw); offY = lerp(offY, f.y, fw); camera.fov = 2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) / lerp(1, f.k, fw)) * 180 / Math.PI; }
    }
    camera.setViewOffset(W, H, offX, offY, W, H);
    camera.updateProjectionMatrix();
    world.sky.position.copy(cp);
    const inside = sm(0.17, 0.23, p);
    scene.fog.color.copy(fogOut).lerp(fogIn, inside); scene.fog.density = lerp(0.012, 0.03, inside);
    renderer.toneMappingExposure = lerp(1.18, 1.1, inside);
    return inside;
  }

  /* ---------- seat framing ---------- */
  // Free space for the tags, in stage pixels: beside the panel (wide screens) or above it (tall ones).
  const hdEl = document.getElementById('hd'), spEl = document.getElementById('sp'), railEl = document.getElementById('rail'), stepEl = document.getElementById('step'), skipEl = stage.querySelector('.skipfilm');
  const RISE = 0.5, fitV = new THREE.Vector3(), FIT = { x: 0, y: 0, k: 1 }, boxes = [];
  let freeDirty = true, tagPx = 36, lastCut = null;
  function measureFree() {
    freeDirty = false; boxes.length = 0;
    const tg = document.querySelector('.stag'); tagPx = tg ? tg.offsetWidth || 36 : 36;
    const sr = stage.getBoundingClientRect(), m = 14;
    const R = (el) => { if (!el || !el.offsetWidth) return null; const r = el.getBoundingClientRect(); return { l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top }; };
    const sp = R(spEl), rail = R(railEl), step = R(stepEl), skip = R(skipEl), hb = hdEl ? clamp(hdEl.getBoundingClientRect().bottom - sr.top, 0, 160) : 0;
    const vb = H - (parseFloat(stage.style.getPropertyValue('--cut')) || 0);
    const box = (x0, y0, x1, y1) => {
      if (skip && skip.l < x1 && skip.r > x0 && skip.t < y0 + 40) y0 = Math.max(y0, skip.b + m);
      if (step && step.l - 40 < x1 && step.r + 40 > x0) y1 = Math.min(y1, step.t - m);
      if (rail && rail.l < x1 && rail.r > x0) { if (rail.l + rail.r > x0 + x1) x1 = Math.min(x1, rail.l - m); else x0 = Math.max(x0, rail.r + m); }
      if (x1 - x0 > 80 && y1 - y0 > 80) boxes.push([x0, y0, x1, y1]);
    };
    const top = hb + m;
    if (sp) { box(sp.r + m + 6, top, W - m, vb - m); box(m, top, sp.l - m - 6, vb - m); box(m, top, W - m, sp.t - m); } else box(m, top, W - m, vb - m);
  }
  if (window.ResizeObserver) new ResizeObserver(() => { freeDirty = true; }).observe(spEl);
  const zigOn = () => aspect < 0.85;
  function fitSeats() {
    const cut = stage.style.getPropertyValue('--cut'); if (cut !== lastCut) { lastCut = cut; freeDirty = true; }
    if (freeDirty) measureFree();
    if (!boxes.length) return null;
    camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const zig = zigOn(), pad = tagPx / 2 + 3;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < 10; i++) {
      fitV.set(seatX(i), 1.0 + (zig && i % 2 ? RISE : 0), L.seatZ + 0.05).project(camera);
      if (fitV.z > 1) return null;
      const u = (fitV.x * 0.5 + 0.5) * W, v = (-fitV.y * 0.5 + 0.5) * H;
      if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v;
    }
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
    let best = -1;
    for (let b = 0; b < boxes.length; b++) {
      const B = boxes[b], k = clamp(Math.min((B[2] - B[0]) / (x1 - x0), (B[3] - B[1]) / (y1 - y0)), 0.45, 1.7);
      if (k > best) { best = k; FIT.k = k; FIT.x = W / 2 + k * ((x0 + x1) / 2 - W / 2) - (B[0] + B[2]) / 2; FIT.y = H / 2 + k * ((y0 + y1) / 2 - H / 2) - (B[1] + B[3]) / 2; }
    }
    return FIT;
  }

  /* ---------- size ---------- */
  let sizeKey = '', ready = false, started = false;
  function resize(drawNow) {
    const r = stage.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
    const pr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2) * quality, key = `${w}x${h}@${pr}`;
    if (key === sizeKey) return false;
    sizeKey = key; W = w; H = h; aspect = W / H; freeDirty = true;
    const port = aspect < 0.85; if (port !== portrait) buildCurves(port);
    renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
    dirty = true;
    if (drawNow && ready && started) { frameWork(0, true); renderer.render(scene, camera); dirty = false; }
    return true;
  }
  const onResize = () => { if (resize(true) && ready) kick(); };
  new ResizeObserver(onResize).observe(stage); resize();
  addEventListener('resize', onResize);

  /* ---------- scroll ---------- */
  const fixedP = qs.has('p') ? clamp(parseFloat(qs.get('p')) || 0, 0, 1) : null;
  function readScroll() {
    if (stepped || fixedP !== null) return;
    const r = film.getBoundingClientRect(), span = r.height - innerHeight;
    pT = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }
  addEventListener('scroll', () => { readScroll(); kick(); }, { passive: true });
  function setStepped(on) { stepped = on; html.classList.toggle('film-stepped', on); if (!on) readScroll(); }
  TT.film = {
    p: () => p,
    setP(v, jump) { pT = clamp(v, 0, 1); if (jump) { p = pT; dirty = true; } kick(); },
    go(i) {
      const c = TT.chapters[clamp(i, 0, TT.chapters.length - 1)];
      if (stepped || fixedP !== null) { pT = c.p; if (reduceQ.matches || fixedP !== null) p = pT; dirty = true; kick(); } else {
        const r = film.getBoundingClientRect(), span = r.height - innerHeight;
        scrollTo({ top: scrollY + r.top + c.p * span + (c.p >= 1 ? 0 : 1), behavior: 'smooth' });
      }
    },
    turn(d) { yawT += d; kick(); },
    render: () => { dirty = true; freeDirty = true; kick(); },
  };

  /* ---------- pointer: turn the plate, or pick a seat ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const menuOn = () => Math.abs(p - 0.86) < 0.035, seatOn = () => p > 0.955;
  let drag = null;
  function seatAt(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(world.seats, false)[0];
    return hit ? hit.instanceId : -1;
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (menuOn()) { drag = { x: e.clientX, y: e.clientY, yaw: yawT, moved: false }; canvas.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); }
    else drag = { x: e.clientX, y: e.clientY, tap: true };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (drag && !drag.tap) { yawT = drag.yaw + (e.clientX - drag.x) * 0.012; if (Math.abs(e.clientX - drag.x) > 4) drag.moved = true; kick(); return; }
    if (seatOn() && e.pointerType === 'mouse') {
      const i = seatAt(e); canvas.style.cursor = i >= 0 ? 'pointer' : '';
      if (i !== TT.state.hoverSeat) TT.set({ hoverSeat: i }, 'film');
    } else if (canvas.style.cursor === 'pointer') canvas.style.cursor = '';
  }, { passive: true });
  const endDrag = (e) => {
    const d = drag; drag = null; stage.classList.remove('is-dragging');
    if (d && d.tap && e.type === 'pointerup' && seatOn() && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10) { const i = seatAt(e); if (i >= 0) TT.emit('pickseat', { i }); }
  };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { if (TT.state.hoverSeat >= 0) TT.set({ hoverSeat: -1 }, 'film'); });

  /* ---------- seat tags and chapter ---------- */
  const tags = [...document.querySelectorAll('.stag')], pv = new THREE.Vector3();
  let chapter = -1;
  function overlay() {
    let best = 0, bd = 9;
    for (let i = 0; i < TT.chapters.length; i++) { const d = Math.abs(TT.chapters[i].p - p); if (d < bd) { bd = d; best = i; } }
    if (best !== chapter) { chapter = best; TT.emit('chapter', { index: best, id: TT.chapters[best].id }); }
    stage.style.setProperty('--p', p.toFixed(4));
    html.classList.toggle('menu-on', menuOn()); html.classList.toggle('seat-on', seatOn());
    const on = seatOn(), zig = zigOn();
    for (let i = 0; i < tags.length; i++) {
      const el = tags[i]; let show = on;
      if (show) {
        // on tall screens every other tag rides higher on a thin stem, so neighbours never touch
        const up = zig && i % 2 ? RISE : 0;
        pv.set(seatX(i), 1.0 + up, L.seatZ + 0.05).project(camera);
        show = pv.z < 1 && Math.abs(pv.x) < 0.97 && Math.abs(pv.y) < 0.95;
        if (show) {
          const y = (-pv.y * 0.5 + 0.5) * H;
          el.style.transform = `translate3d(${((pv.x * 0.5 + 0.5) * W).toFixed(1)}px,${y.toFixed(1)}px,0)`;
          let stem = 0;
          if (up) { pv.set(seatX(i), 1.0, L.seatZ + 0.05).project(camera); if (el._w !== W) { el._w = W; el._h = el.offsetHeight; } stem = Math.max(0, Math.round((-pv.y * 0.5 + 0.5) * H - y - el._h / 2)); }
          if (el._stem !== stem) { el._stem = stem; el.style.setProperty('--stem', stem + 'px'); }
        }
      }
      if (el._on !== show) { el._on = show; el.classList.toggle('is-on', show); el.tabIndex = show ? 0 : -1; el.setAttribute('aria-hidden', show ? 'false' : 'true'); }
    }
  }

  /* ---------- loop ---------- */
  const T0 = 2.4;
  function frameWork(real, force) {
    const still = reduceQ.matches, frozen = fixedP !== null, dt = Math.min(0.1, real);
    let moving = false;
    if (Math.abs(pT - p) > 0.00002) { p = still || frozen ? pT : p + (pT - p) * (1 - Math.exp(-Math.min(real, 1) * 3.2)); moving = true; } else p = pT;
    if (!frozen) clock += dt;
    if (service(dt)) moving = true;
    if (Math.abs(yawT - yaw) > 0.0005) { yaw += (yawT - yaw) * (still ? 1 : 1 - Math.exp(-dt * 8)); moving = true; }
    turn.rotation.y = yaw; turn.position.x = svc.slide;
    const plating = frozen || still ? sm(0.62, 0.7, p) : sm(0.615, 0.7, p);
    if (dish && dish.setA(Math.min(plating, svc.A))) moving = true;
    if (glass) { const age = (performance.now() - glass.userData.born) / 1000, k = still || frozen ? 1 : easeOut(clamp(age / 0.5)); glass.scale.setScalar(Math.max(0.0001, k)); glass.visible = plating > 0.3; if (k < 1) moving = true; }
    const inside = placeCamera();
    if (world.update(frozen ? T0 : clock, p, camera, still) && !frozen) moving = true;
    void inside; void force;
    return moving;
  }
  function frame(t) {
    raf = 0;
    const real = (t - last) / 1000 || 0.016; last = t;
    const moving = frameWork(real);
    if (moving && !reduceQ.matches && quality > 0.6) { slow = real > 0.05 ? slow + 1 : Math.max(0, slow - 1); if (slow > 40) { slow = 0; quality = quality > 0.9 ? 0.75 : 0.6; resize(); } }
    if (moving || dirty) {
      overlay();
      renderer.render(scene, camera); dirty = false;
      if (!started) { started = true; html.classList.add('gl-on'); TT.gl = true; TT.emit('gl', true); }
    }
    if (visible && !document.hidden && (moving || dirty)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '80px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  reduceQ.addEventListener('change', () => { setStepped(reduceQ.matches); dirty = true; kick(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('context lost'); });

  if (fixedP !== null) { pT = p = fixedP; html.classList.add('film-fixed'); }
  setStepped(reduceQ.matches);
  if (stepped && fixedP === null) pT = p = 0;
  placeCamera();
  renderer.shadowMap.needsUpdate = true;
  try { renderer.compile(scene, camera); } catch (_) { /* optional */ }
  // warm up every plate once, so switching courses later never stutters on a shader compile
  if ('requestIdleCallback' in window) requestIdleCallback(() => { const g = new THREE.Group(), ds = Object.keys(TT.DISH).map((k) => buildDish(k)); ds.forEach((d) => { d.setA(1); g.add(d.group); }); g.position.set(PL[0], PL[1] - 0.6, PL[2]); scene.add(g); try { renderer.compile(scene, camera); } catch (_) { /* fine */ } scene.remove(g); ds.forEach((d) => d.dispose()); }, { timeout: 4000 });
  if (qs.has('dbg')) TT._d = { scene, renderer, camera, world, THREE, KEYS };
  readScroll(); if (!stepped && fixedP === null) p = pT;
  ready = true; kick();
}

if (qs.has('nogl')) fail();
else { try { init(); } catch (e) { fail(e); } }
