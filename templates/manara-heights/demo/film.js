// Manara Heights: the scroll film. One camera path from the street, up the facade, through the glass and around the home.
import { THREE, clamp, lerp, sm } from '/templates/manara-heights/demo/kit.js';
import { buildExterior, PLAN, floorY, SKY_FS } from '/templates/manara-heights/demo/ext.js';
import { buildApartment } from '/templates/manara-heights/demo/apt.js';

const MH = window.MH, html = document.documentElement;
const film = document.getElementById('film'), stage = document.getElementById('stage'), canvas = document.getElementById('film-canvas');
const qs = new URLSearchParams(location.search);
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail(why) {
  if (why) console.warn('Manara Heights: 3D unavailable, showing the illustrated tour.', why);
  html.classList.remove('gl-on'); html.classList.add('no-gl'); MH.gl = false; MH.emit('gl', false);
}

// Smooth monotone curve through [x, y] points; flat[i] forces a rest (zero slope) at that point.
function mono(pts, flat) {
  const n = pts.length, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n; i++) if (flat[i]) m[i] = 0;
  for (let i = 0; i < n - 1; i++) {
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

function init() {
  const phone = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('WebGL2 needed');
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = phone ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const fogN = new THREE.Color(0x15264b), fogD = new THREE.Color(0xc3d5e6);
  scene.fog = new THREE.FogExp2(fogN.clone(), 0.00105);
  scene.background = new THREE.Color(0x0a1226);
  const camera = new THREE.PerspectiveCamera(36, 1.6, 1, 7000);
  const uDay = { value: 0 };
  let dirty = true;
  const setDirty = () => { dirty = true; };

  /* ---------- environment maps, made from the sky and from a small warm room ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const skyEnv = (day) => {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fragmentShader: SKY_FS,
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      uniforms: { uDay: { value: day }, uGlow: { value: new THREE.Vector3(-0.62, 0, -0.78).normalize() } },
    })));
    return pmrem.fromScene(s, 0.02, 1, 200).texture;
  };
  const envNight = skyEnv(0), envDay = skyEnv(1);
  const roomEnv = () => {
    const s = new THREE.Scene(), bm = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide });
    const box = new THREE.Mesh(new THREE.BoxGeometry(8, 3, 10), [bm(0xe8d8c0, 0.62), bm(0xe8d8c0, 0.62), bm(0xfff0d8, 0.8), bm(0xd9bf9c, 0.7), bm(0x8fa6d0, 0.45), bm(0xe8d8c0, 0.55)]);
    s.add(box);
    const lamp = (x, y, z, w, h, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    lamp(0, 1.45, 0, 2.6, 2.6, 0xffe2b8, 5); lamp(-2.5, 1.44, -3, 1, 1, 0xffd9a8, 9); lamp(2.5, 1.44, 3, 1, 1, 0xffd9a8, 9);
    lamp(-3.9, 0.3, 2, 0.8, 0.8, 0xffc88a, 7); lamp(0, 0.2, 4.95, 5, 2.2, 0x8fb0ff, 1.4);
    return pmrem.fromScene(s, 0.03, 0.1, 50).texture;
  };
  const envInt = roomEnv();
  scene.environment = envNight; scene.environmentIntensity = 0.9;

  /* ---------- sky light and the single sun / dusk-glow light (it also draws the window shapes on the floor) ---------- */
  const YH = floorY(PLAN.HEROF), A = (x, y, z) => [x, YH + y, PLAN.WZ + z];
  const hemi = new THREE.HemisphereLight(0x6e8fd6, 0x2b2622, 1.2); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0x9fbaff, 1.0);
  const hemiN = [new THREE.Color(0x6e8fd6), new THREE.Color(0x2b2622)], hemiD = [new THREE.Color(0xcfe0ff), new THREE.Color(0x9c8a6e)];
  const sunN = new THREE.Color(0x9fbaff), sunD = new THREE.Color(0xfff1da);
  const fonts = Promise.race([document.fonts ? document.fonts.load('600 92px Outfit').catch(() => 0) : 0, new Promise((r) => setTimeout(r, 2500))]);
  const ext = buildExterior({ scene, units: MH.units, hero: MH.HERO, uDay, phone, fonts, dirty: setDirty });
  sun.target.position.set(...A(-1.8, 1, -4.4)); sun.position.copy(sun.target.position).addScaledVector(ext.sunDir, 46);
  sun.castShadow = true; sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -9.5, right: 9.5, top: 8.5, bottom: -8.5, near: 8, far: 80 });
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2.5;
  scene.add(sun, sun.target);
  const apt = buildApartment({ scene, renderer, envInt, origin: A(0, 0, 0), uDay, phone, state: MH.state, dirty: setDirty });

  /* ---------- camera path ---------- */
  // pos + look (a point) or dir (a heading). Headings are interpolated, so the camera can turn right round indoors.
  const KEYS = [
    { p: 0, pos: [31, 3.4, 76], look: [-3, 23, 0], stop: 1, ext: 1 },
    { p: 0.115, pos: [22, 14, 58], look: [-1, 24, 2], stop: 1, ext: 1 },
    { p: 0.2, pos: [11, 21.5, 40], look: [-1, 23.4, 7.2], ext: 0.8 },
    { p: 0.27, pos: [3.4, 24.3, 20], look: [-1, 23.2, 7.2], stop: 1, ext: 0.5 },
    { p: 0.33, pos: A(-1, 1.62, 2.5), look: A(-1, 1.45, -4) },
    { p: 0.375, pos: A(-1, 1.55, -0.5), look: A(0.6, 1.2, -6) },
    { p: 0.43, pos: A(1.4, 1.5, -1.2), look: A(-2.8, 0.85, -3.0), stop: 1 },
    { p: 0.55, pos: A(-0.7, 1.5, -3.6), look: A(0.5, 1.0, -7.6), stop: 1 },
    { p: 0.61, pos: A(-2.3, 1.5, -4.05), look: A(-5.5, 1.0, -3.0) },
    { p: 0.67, pos: A(-4.15, 1.5, -3.95), look: A(-6.5, 0.75, -1.8), stop: 1 },
    { p: 0.73, pos: A(-2.9, 1.5, -4.5), look: A(-4.6, 1.2, -6.0) },
    { p: 0.79, pos: A(-3.72, 1.5, -5.78), look: A(-6.0, 1.1, -6.9), stop: 1 },
    { p: 0.83, pos: A(-2.7, 1.5, -5.2), dir: [0.35, -0.08, -1] },
    { p: 0.875, pos: A(-1.4, 1.5, -4.0), dir: [1, -0.06, 0.3] },
    { p: 0.925, pos: A(-0.3, 1.5, -2.6), dir: [0.25, -0.05, 1] },
    { p: 0.96, pos: A(-0.8, 1.52, -0.3), dir: [0.14, -0.1, 1] },
    { p: 1, pos: A(-1.5, 1.56, 0.62), dir: [1, -0.09, 0.5], stop: 1 },
  ];
  const nK = KEYS.length;
  const uOf = mono(KEYS.map((k, i) => [k.p, i / (nK - 1)]), KEYS.map((k) => k.stop));
  const extW = mono(KEYS.map((k) => [k.p, k.ext || 0]), KEYS.map(() => 1));
  const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const distOf = mono(KEYS.map((k) => [k.p, k.look ? V(k.look).distanceTo(V(k.pos)) : 10]), KEYS.map(() => 1));
  const posC = new THREE.CatmullRomCurve3(KEYS.map((k) => V(k.pos)), false, 'centripetal');
  const lookC = new THREE.CatmullRomCurve3(KEYS.map((k) => (k.dir ? V(k.dir) : V(k.look).sub(V(k.pos))).normalize()), false, 'centripetal');
  const cp = new THREE.Vector3(), cl = new THREE.Vector3(), tmp = new THREE.Vector3(), qBase = new THREE.Quaternion(), qYaw = new THREE.Quaternion(), qPitch = new THREE.Quaternion();
  const UP = new THREE.Vector3(0, 1, 0), RIGHT = new THREE.Vector3(1, 0, 0), mLook = new THREE.Matrix4();
  let W = 2, H = 2, aspect = 1.6, quality = 1, slow = 0;
  let p = 0, pT = 0, stepped = false, yaw = 0, pitch = 0, yawT = 0, pitchT = 0, exploreP = 0;
  const boxC = V(A(-1.8, 1.5, -3.2)), boxH = new THREE.Vector3(5.7, 2.1, 6.4);

  function placeCamera() {
    const u = uOf(p), inside = sm(0.3, 0.4, p), w = extW(p);
    posC.getPoint(u, cp); lookC.getPoint(u, cl).normalize();
    const kP = aspect < 1 ? 1.09 + (1 - aspect) * 0.4 : aspect < 1.5 ? 1 + (1.5 - aspect) * 0.18 : 1;
    cl.multiplyScalar(distOf(p)).add(cp);
    if (w > 0.001 && kP > 1) { tmp.copy(cp).sub(cl); tmp.y = 0; cp.addScaledVector(tmp, (kP - 1) * w); }
    const hf = lerp(60, 74, inside) * Math.PI / 180, vmax = lerp(56, 76, inside);
    camera.fov = clamp(2 * Math.atan(Math.tan(hf / 2) / aspect) * 180 / Math.PI, 20, vmax);
    tmp.copy(cp).sub(boxC); tmp.set(Math.max(0, Math.abs(tmp.x) - boxH.x), Math.max(0, Math.abs(tmp.y) - boxH.y), Math.max(0, Math.abs(tmp.z) - boxH.z));
    camera.near = clamp(tmp.length() * 0.18, 0.06, 1.6);
    const lead = 1 - sm(0.03, 0.2, p);
    if (aspect > 1.25) camera.setViewOffset(W, H, -W * 0.15 * lead, 0, W, H); else camera.setViewOffset(W, H, 0, H * 0.12 * lead, W, H);
    camera.position.copy(cp);
    mLook.lookAt(cp, cl, UP); qBase.setFromRotationMatrix(mLook);
    if (Math.abs(yaw) > 1e-4 || Math.abs(pitch) > 1e-4) {
      qYaw.setFromAxisAngle(UP, yaw); qPitch.setFromAxisAngle(RIGHT, pitch);
      camera.quaternion.copy(qYaw).multiply(qBase).multiply(qPitch);
    } else camera.quaternion.copy(qBase);
    camera.updateProjectionMatrix();
    ext.sky.position.copy(cp);
    ext.mirror.visible = p < 0.34;
    return inside;
  }

  /* ---------- day and night ---------- */
  let dayCur = 0, dayApplied = -1;
  function applyDay(d) {
    if (Math.abs(d - dayApplied) < 0.002) return;
    dayApplied = d; uDay.value = d;
    hemi.color.copy(hemiN[0]).lerp(hemiD[0], d); hemi.groundColor.copy(hemiN[1]).lerp(hemiD[1], d); hemi.intensity = lerp(1.2, 2.6, d);
    sun.color.copy(sunN).lerp(sunD, d); sun.intensity = lerp(1.0, 5.2, d);
    scene.fog.color.copy(fogN).lerp(fogD, d); scene.fog.density = lerp(0.00105, 0.00055, d);
    scene.environment = d > 0.5 ? envDay : envNight; scene.environmentIntensity = lerp(0.9, 1.0, d);
    renderer.toneMappingExposure = lerp(1.08, 0.92, d);
    ext.setDay(d); if (apt) apt.setDay(d);
  }

  /* ---------- size ---------- */
  // Resizing a canvas wipes it, so only touch the renderer when the size really changed,
  // and redraw straight away so no blank frame reaches the screen. Phones fire resize
  // every time the address bar slides while scrolling; that used to flash the film.
  let sizeKey = '';
  function resize(drawNow) {
    const r = stage.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
    const pr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2) * quality, key = `${w}x${h}@${pr}`;
    if (key === sizeKey) return false;
    sizeKey = key; W = w; H = h; aspect = W / H;
    renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
    camera.aspect = aspect; dirty = true;
    if (drawNow && ready && started) { overlay(placeCamera()); renderer.render(scene, camera); dirty = false; }
    return true;
  }
  let ready = false;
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
  MH.film = {
    p: () => p,
    setP(v, jump) { pT = clamp(v, 0, 1); if (jump) { p = pT; dirty = true; } kick(); },
    go(i) {
      const c = MH.chapters[clamp(i, 0, MH.chapters.length - 1)];
      if (stepped || fixedP !== null) { pT = p = c.p; yawT = pitchT = yaw = pitch = 0; dirty = true; kick(); } else {
        const r = film.getBoundingClientRect(), span = r.height - innerHeight;
        scrollTo({ top: scrollY + r.top + c.p * span + (c.p >= 1 ? 0 : 1), behavior: 'smooth' });
      }
    },
    look(dx, dy) { yawT += dx; pitchT = clamp(pitchT + dy, -0.6, 0.6); kick(); },
    render: () => { dirty = true; kick(); },
  };

  /* ---------- pointer: hover a window, or drag to look around ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let hoverUnit = null, drag = null;
  function unitAt(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects([ext.winMesh, ext.pick], false)[0];
    if (!hit) return null;
    return hit.object === ext.pick ? ext.pick.userData.unit : ext.wins[hit.instanceId].unit;
  }
  function hover(e, pick) {
    if (p > 0.3 || MH.state.explore) { if (hoverUnit) { hoverUnit = null; ext.setHighlight(null); MH.emit('hover', { unit: null }); dirty = true; } return; }
    const u = unitAt(e), r = stage.getBoundingClientRect();
    if (u !== hoverUnit || pick) {
      hoverUnit = u; if (ext.setHighlight(u)) dirty = true;
      MH.emit(pick ? 'pick' : 'hover', { unit: u, x: e.clientX - r.left, y: e.clientY - r.top });
    } else if (u) MH.emit('hovermove', { x: e.clientX - r.left, y: e.clientY - r.top });
    canvas.style.cursor = u ? 'pointer' : '';
    kick();
  }
  canvas.addEventListener('pointermove', (e) => {
    if (drag) {
      yawT = drag.yaw + (e.clientX - drag.x) * 0.0042; pitchT = clamp(drag.pitch + (e.clientY - drag.y) * 0.0034, -0.6, 0.6); kick(); return;
    }
    if (e.pointerType === 'mouse') hover(e, false);
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => { if (hoverUnit && !html.classList.contains('unit-pinned')) { hoverUnit = null; ext.setHighlight(null); MH.emit('hover', { unit: null }); dirty = true; kick(); } });
  canvas.addEventListener('pointerdown', (e) => {
    if (MH.state.explore) { drag = { x: e.clientX, y: e.clientY, yaw: yawT, pitch: pitchT }; canvas.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); }
  });
  const endDrag = () => { drag = null; stage.classList.remove('is-dragging'); };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('click', (e) => { if (!MH.state.explore) hover(e, true); });
  document.addEventListener('mh:unpin', () => { hoverUnit = null; if (ext.setHighlight(null)) { dirty = true; kick(); } });
  document.addEventListener('mh:highlight', (e) => { if (ext.setHighlight(e.detail || null)) { dirty = true; kick(); } });

  /* ---------- state from the page ---------- */
  function syncState(first) {
    const s = MH.state;
    if (apt) { apt.setLights(s.lights, first); apt.setCurtains(s.curtains, first); apt.setFinish(s.finish, first); }
    ext.setHeroLit(s.lights.living ? 1 : 0.05, s.lights.bedroom ? 1 : 0.05);
    html.classList.toggle('is-exploring', !!s.explore);
    if (s.explore) exploreP = pT; else { yawT = 0; pitchT = 0; }
    dirty = true; kick();
  }
  document.addEventListener('mh:state', () => syncState(false));

  /* ---------- hotspots and chapter ---------- */
  const hotEls = (apt ? apt.hotspots : []).map((h) => ({ h, el: document.querySelector(`[data-hot="${h.id}"]`) })).filter((x) => x.el);
  const pv = new THREE.Vector3();
  let chapter = -1;
  function overlay(inside) {
    let best = 0, bd = 9;
    MH.chapters.forEach((c, i) => { const d = Math.abs(c.p - p); if (d < bd) { bd = d; best = i; } });
    if (best !== chapter) { chapter = best; MH.emit('chapter', { index: best, id: MH.chapters[best].id }); }
    stage.style.setProperty('--p', p.toFixed(4));
    html.classList.toggle('film-inside', inside > 0.5);
    const cid = MH.chapters[chapter].id, near = bd < 0.035;
    hotEls.forEach(({ h, el }) => {
      let show = near && h.ch.includes(cid) && !MH.state.explore;
      if (show) {
        pv.copy(h.v).project(camera);
        show = pv.z < 1 && Math.abs(pv.x) < 0.94 && Math.abs(pv.y) < 0.9;
        if (show) el.style.transform = `translate3d(${((pv.x * 0.5 + 0.5) * W).toFixed(1)}px,${((-pv.y * 0.5 + 0.5) * H).toFixed(1)}px,0)`;
      }
      if (el._on !== show) { el._on = show; el.classList.toggle('is-on', show); el.tabIndex = show ? 0 : -1; el.setAttribute('aria-hidden', show ? 'false' : 'true'); }
    });
  }

  /* ---------- loop ---------- */
  let raf = 0, last = 0, visible = true, started = false;
  function frame(t) {
    raf = 0;
    const real = (t - last) / 1000 || 0.016, dt = Math.min(0.1, real); last = t;
    const still = reduceQ.matches || fixedP !== null;
    let moving = false;
    if (Math.abs(pT - p) > 0.00004) { p = still ? pT : p + (pT - p) * (1 - Math.exp(-Math.min(real, 1) * 3.4)); moving = true; } else p = pT;
    if (MH.state.explore && Math.abs(pT - exploreP) > 0.012) MH.set({ explore: false });
    if (Math.abs(yawT - yaw) > 0.0005 || Math.abs(pitchT - pitch) > 0.0005) { const k = still ? 1 : 1 - Math.exp(-dt * 9); yaw += (yawT - yaw) * k; pitch += (pitchT - pitch) * k; moving = true; }
    else if (!MH.state.explore && yawT === 0 && yaw !== 0) { yaw = ((yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; if (Math.abs(yaw) < 0.001) yaw = 0; }
    const dT = MH.state.day ? 1 : 0;
    if (dayCur !== dT) { dayCur = still ? dT : clamp(dayCur + Math.sign(dT - dayCur) * dt / 1.1, 0, 1); moving = true; }
    const inside = placeCamera();
    applyDay(dayCur * dayCur * (3 - 2 * dayCur) * sm(0.3, 0.36, p));
    if (apt && apt.update(dt, p, still)) moving = true;
    if (ext.update(dt, still)) moving = true;
    // a device that cannot keep up gets a softer picture rather than a stuttering one
    if (moving && !still && quality > 0.6) { slow = real > 0.05 ? slow + 1 : Math.max(0, slow - 1); if (slow > 30) { slow = 0; quality = quality > 0.9 ? 0.75 : 0.6; resize(); } }
    if (moving || dirty) {
      overlay(inside);
      renderer.render(scene, camera); dirty = false;
      if (!started) { started = true; html.classList.add('gl-on'); MH.gl = true; MH.emit('gl', true); }
    }
    if (visible && !document.hidden && (moving || dirty || !still)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '80px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  reduceQ.addEventListener('change', () => { setStepped(reduceQ.matches); kick(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('context lost'); });

  if (fixedP !== null) { pT = p = fixedP; html.classList.add('film-fixed'); }
  setStepped(reduceQ.matches);
  if (stepped && fixedP === null) { pT = p = 0; }
  syncState(true);
  // warm everything up once so nothing compiles mid-scroll
  placeCamera(); applyDay(0);
  renderer.shadowMap.needsUpdate = true;
  try { renderer.compile(scene, camera); } catch (_) { /* optional */ }
  if (qs.has('dbg')) MH._d = { scene, sun, hemi, renderer, apt, ext, camera, THREE };
  MH.requestShadow = () => { renderer.shadowMap.needsUpdate = true; dirty = true; kick(); };
  readScroll(); if (!stepped && fixedP === null) p = pT;
  ready = true; kick();
}

if (qs.has('nogl')) fail();
else {
  try { init(); } catch (e) { fail(e); }
}
