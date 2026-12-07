// Saat Atelier: the scroll film. One camera move from a watch resting on a tray, round the case, in through the
// crystal, under the dial into the calibre, through an exploded view, over the caseback, and into the configurator.
import { THREE, clamp, lerp, sm, rbox, ctex, glow, revolve } from '/templates/saat-atelier/demo/kit.js';
import { stone, leather } from '/templates/saat-atelier/demo/tex.js';
import { buildWatch } from '/templates/saat-atelier/demo/watch.js';

const SA = window.SA, html = document.documentElement;
const film = document.getElementById('film'), stage = document.getElementById('stage'), canvas = document.getElementById('film-canvas');
const qs = new URLSearchParams(location.search);
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail(why) {
  if (why) console.warn('Saat Atelier: 3D unavailable, showing the illustrated film.', why);
  html.classList.remove('gl-on'); html.classList.add('no-gl'); SA.gl = false; SA.emit('gl', false);
}

// Smooth monotone curve through [x, y] points; flat[i] forces a rest (zero slope) at that point.
function mono(pts, flat) {
  const n = pts.length, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), d = [], m = [];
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

function init() {
  const phone = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('WebGL2 needed');
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070605);
  scene.fog = new THREE.Fog(0x070605, 520, 1400);
  const camera = new THREE.PerspectiveCamera(30, 1.6, 2, 5000);
  let dirty = true;

  /* ---------- studio environment: softboxes and strip lights, baked into a reflection map ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'varying vec3 vD; void main(){ float y = vD.y; vec3 c = mix(vec3(.03,.026,.024), vec3(.16,.15,.14), smoothstep(-.3,.95,y)); c += vec3(.20,.12,.06) * pow(max(0., 1. - abs(y + .05) * 3.), 3.) * .5; gl_FragColor = vec4(c, 1.); }',
  })));
  const box = (w, h, pos, col, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); envScene.add(m); };
  box(20, 12, [0, 17, 1], 0xfff6ea, 4.2);        // big top softbox
  box(3.2, 16, [-16, 3, 7], 0xffffff, 6.0);      // left strip
  box(3.2, 16, [16, 4, -5], 0xfff0dc, 5.0);      // right strip
  box(3.2, 14, [-7, 3, -16], 0xe9efff, 3.2);     // back-left strip
  box(3.2, 14, [9, 3, 15], 0xfff2e4, 3.6);       // front-right strip
  box(14, 2.2, [-2, 1.0, 17], 0xe8eeff, 0.9);    // low front fill
  box(12, 3, [0, 6, -17], 0xffb36b, 2.4);        // warm back rim
  box(6, 6, [11, 12, 11], 0xffffff, 2.6);        // small kicker
  const env = pmrem.fromScene(envScene, 0.015, 0.1, 100).texture;
  scene.environment = env; scene.environmentIntensity = 1.0;
  // per-material reflection strength only works with an explicit envMap
  const applyEnv = (root) => root.traverse((o) => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (m && m.isMeshStandardMaterial && !m.envMap) { m.envMap = env; m.needsUpdate = true; } }); });

  /* ---------- backdrop: a graded dark room with a warm haze ---------- */
  const back = new THREE.Mesh(new THREE.SphereGeometry(4200, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uGlow: { value: new THREE.Vector3(0.25, 0.32, -1).normalize() } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 uGlow; varying vec3 vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){ vec3 d = normalize(vD); float y = d.y;
        vec3 c = mix(vec3(.018,.015,.013), vec3(.05,.042,.036), smoothstep(-.3,.6,y));
        float g = pow(max(0., dot(d, uGlow)), 6.); c += vec3(.22,.14,.08) * g * .55;
        c += (h(gl_FragCoord.xy) - .5) / 255.;
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  }));
  back.renderOrder = -10; scene.add(back);

  /* ---------- the tray on a dark stone slab ---------- */
  const st = stone();
  st.map.repeat.set(1.2, 1.2); st.normalMap.repeat.set(1.2, 1.2);
  const slab = new THREE.Mesh(rbox(2400, 40, 1800, 6, 2), new THREE.MeshPhysicalMaterial({ map: st.map, normalMap: st.normalMap, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.6, metalness: 0, envMapIntensity: 0.06 }));
  slab.position.set(0, -26.3, -15); slab.receiveShadow = true; scene.add(slab);
  // valet tray: stitched leather rim and a soft floor
  const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0); s.lineTo(w / 2, h / 2 - r); s.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2); s.lineTo(-w / 2 + r, h / 2); s.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI); s.lineTo(-w / 2, -h / 2 + r); s.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5); return s; };
  const TW = 236, TD = 318, RIM = 13;
  const rimSh = rr(TW, TD, 34); rimSh.holes.push(rr(TW - RIM * 2, TD - RIM * 2, 22));
  const trayL = leather('#3a2519', 'leather', true), floorL = leather('#1a1411', 'suede', true);
  [trayL, floorL].forEach((L) => { [L.map, L.normalMap, L.roughnessMap].forEach((t) => { t.repeat.set(1 / 46, 1 / 46); }); });
  const rimG = new THREE.ExtrudeGeometry(rimSh, { depth: 14, bevelEnabled: true, bevelThickness: 4, bevelSize: 4, bevelOffset: -4, bevelSegments: 5, curveSegments: 24 });
  rimG.rotateX(-Math.PI / 2); rimG.translate(0, -6, -15);
  const rim = new THREE.Mesh(rimG, new THREE.MeshPhysicalMaterial({ map: trayL.map, normalMap: trayL.normalMap, roughness: 0.5, sheen: 0.12, sheenColor: 0x8a6a52, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 0.16 }));
  rim.receiveShadow = true; rim.castShadow = true; scene.add(rim);
  const floorG = new THREE.ExtrudeGeometry(rr(TW - RIM * 2 + 2, TD - RIM * 2 + 2, 23), { depth: 6, bevelEnabled: false, curveSegments: 24 });
  floorG.rotateX(-Math.PI / 2); floorG.translate(0, -6, -15);
  const floor = new THREE.Mesh(floorG, new THREE.MeshPhysicalMaterial({ map: floorL.map, normalMap: floorL.normalMap, roughness: 0.95, sheen: 0.45, sheenColor: 0x4a3b31, sheenRoughness: 0.5, envMapIntensity: 0.1 }));
  floor.receiveShadow = true; scene.add(floor);
  // stitches round the top of the rim
  {
    const path = rr(TW - 9, TD - 9, 30).getSpacedPoints(300); path.pop();
    const sg = rbox(2.4, 0.7, 0.9, 0.3, 1);
    const inst = new THREE.InstancedMesh(sg, new THREE.MeshStandardMaterial({ color: 0xcdb48f, roughness: 0.7 }), path.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
    path.forEach((p, i) => { const n = path[(i + 1) % path.length]; q.setFromAxisAngle(up, -Math.atan2(n.y - p.y, n.x - p.x)); m.compose(v.set(p.x, 12.1, -15 - p.y), q, one); inst.setMatrixAt(i, m); });
    scene.add(inst);
  }

  /* ---------- the watch ---------- */
  const W = buildWatch({ renderer, phone });
  scene.add(W.root);
  W.root.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
  // the wrist form for the size view: a soft matte display arm that fades at both ends
  const wristTex = ctex(8, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#000'); g.addColorStop(0.22, '#fff'); g.addColorStop(0.78, '#fff'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, h); }, { srgb: false });
  const wristM = new THREE.MeshPhysicalMaterial({ color: 0x7d6a58, roughness: 0.8, sheen: 0.35, sheenColor: 0xd9c2a8, envMapIntensity: 0.35, alphaMap: wristTex, transparent: true, opacity: 0, depthWrite: true });
  const wristG = new THREE.CylinderGeometry(1, 1, 1, 96, 1, true); wristG.rotateZ(Math.PI / 2);
  const wristMesh = new THREE.Mesh(wristG, wristM); wristMesh.visible = false; wristMesh.renderOrder = -1; W.root.add(wristMesh);

  /* ---------- lights ---------- */
  const spot = new THREE.SpotLight(0xfff0dc, 6.0, 0, 0.2, 0.9, 0);
  spot.position.set(160, 720, 300); spot.target.position.set(0, 0, -15);
  spot.castShadow = true; spot.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
  spot.shadow.camera.near = 400; spot.shadow.camera.far = 1300; spot.shadow.bias = -0.00008; spot.shadow.normalBias = 0.6; spot.shadow.radius = 5;
  scene.add(spot, spot.target);
  const rimL = new THREE.DirectionalLight(0xffe2c4, 0.3); rimL.position.set(-300, 200, -500); scene.add(rimL);
  const fill = new THREE.HemisphereLight(0xffffff, 0x2a211b, 0.08); scene.add(fill);
  const pool = glow(0xffd9a8, 520, 0.08); pool.position.set(0, 2, -15); pool.rotation.x = -Math.PI / 2; scene.add(pool); pool.material.depthTest = true;

  /* ---------- camera path (world mm). Watch rests at (0, 5.5, -15), dial up, 12 o'clock away from us ---------- */
  const Z0 = -15, Y0 = 5.5;
  const at = (x, y, z) => [x, Y0 + y, Z0 + z];
  const KEYS = [
    { p: 0, pos: at(88, 44, 98), look: at(-8, -3, -10), stop: 1 },
    { p: 0.07, pos: at(96, 26, 78), look: at(-2, -1, -4) },
    { p: 0.13, pos: at(64, 11, 60), look: at(0, -0.6, -4), stop: 1 },
    { p: 0.2, pos: at(12, 30, 66), look: at(0, 0, -2) },
    { p: 0.27, pos: at(0, 66, 22), look: at(0, 1, -1.5), stop: 1 },
    { p: 0.315, pos: at(-1, 20, 12), look: at(0, 2, -4) },
    { p: 0.345, pos: at(-7, 12, 15), look: at(1.5, 2.6, -3), stop: 1 },
    { p: 0.385, pos: at(-6, 26, 24), look: at(-1, 0, -2) },
    { p: 0.45, pos: at(-4, 76, 44), look: at(-1.5, -1, -0.5), stop: 1 },
    { p: 0.54, pos: at(-23, 31, 19), look: at(-6.8, 0.8, 5.4), stop: 1 },
    { p: 0.6, pos: at(-30, 60, 80), look: at(-2, 14, 2) },
    { p: 0.69, pos: at(100, 112, 128), look: at(0, 40, -2), stop: 1, ph: 0.72 },
    { p: 0.78, pos: at(70, 80, 110), look: at(0, 12, 0) },
    { p: 0.86, pos: at(0, 136, 54), look: at(0, 42, 0), stop: 1, ph: 0.92 },
    { p: 0.93, pos: at(0, 90, 130), look: at(0, 54, 0) },
    { p: 1, pos: at(0, 60, 150), look: at(0, 60, 0), stop: 1 },
  ];
  const nK = KEYS.length, V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const uOf = mono(KEYS.map((k, i) => [k.p, i / (nK - 1)]), KEYS.map((k) => k.stop));
  const posC = new THREE.CatmullRomCurve3(KEYS.map((k) => V(k.pos)), false, 'centripetal');
  const lookC = new THREE.CatmullRomCurve3(KEYS.map((k) => V(k.look)), false, 'centripetal');
  // per-shot distance on tall screens (1 = as on a wide screen)
  const phOf = mono(KEYS.map((k) => [k.p, k.ph || 1.12]), KEYS.map((k) => k.stop));
  const cp = new THREE.Vector3(), cl = new THREE.Vector3(), tmp = new THREE.Vector3(), headW = new THREE.Vector3();
  let W_ = 2, H_ = 2, aspect = 1.6, quality = 1, slow = 0;
  let p = 0, pT = 0, stepped = false;
  // configurator view
  let yaw = 0, yawT = 0, pitch = 0, pitchT = 0, viewBack = 0, viewBackT = 0, wristK = 0, wristT = 0, circ = 170, circT = 170;

  /* ---------- watch choreography, all from p ---------- */
  const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), qU = new THREE.Quaternion(), qV = new THREE.Quaternion();
  const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0);
  let lastExplode = -1, lastAway = -1, lastFade = -1, lastMode = -1;
  function pose() {
    const build = sm(0.88, 0.985, p), flip = sm(0.8, 0.875, p);
    const lift = sm(0.795, 0.86, p) * 40 + build * 62;
    const ex = sm(0.6, 0.68, p) * (1 - sm(0.735, 0.795, p));
    const away = sm(0.352, 0.43, p) * (1 - sm(0.585, 0.65, p));
    const fade = 1 - sm(0.3, 0.33, p) * (1 - sm(0.58, 0.64, p));
    const a = lerp(-Math.PI / 2, 0, build), b = Math.PI * flip + Math.PI * build + viewBack * Math.PI * build;
    qA.setFromAxisAngle(AX, a); qB.setFromAxisAngle(AY, b);
    qU.setFromAxisAngle(AY, yaw * build); qV.setFromAxisAngle(AX, pitch * build);
    W.root.quaternion.copy(qU).multiply(qV).multiply(qA).multiply(qB);
    W.root.position.set(0, Y0 + lift, Z0);
    if (Math.abs(ex - lastExplode) > 1e-5 || Math.abs(away - lastAway) > 1e-5 || Math.abs(fade - lastFade) > 1e-4) { W.setExplode(ex, away, fade); lastExplode = ex; lastAway = away; lastFade = fade; }
    W.strap.slide(ex * 32);
    const mode = build * (1 - viewBack) ;
    if (Math.abs(mode - lastMode) > 1e-4 || Math.abs(circ - circT) > 0.01) { circ = circT; W.strap.setMode(mode, circ); lastMode = mode; }
    const wk = wristK * build;
    wristMesh.visible = wk > 0.01; wristM.opacity = wk;
    if (wristMesh.visible) { const w = W.strap.wrist(); wristMesh.scale.set(300, w.a, w.b); wristMesh.position.set(0, 0, w.zc); }
    return { ex, build };
  }

  // the configurator is a side panel on wide screens and a bottom sheet on phones (same query as the stylesheet)
  const sheetQ = matchMedia('(max-width: 760px), (max-aspect-ratio: 5/6)');
  const cfgEl = document.getElementById('cfg');
  let sheetH = 0;
  const measureSheet = () => { const h = sheetQ.matches && cfgEl ? cfgEl.offsetHeight : 0; if (h !== sheetH) { sheetH = h; dirty = true; kick(); } };
  if (cfgEl && window.ResizeObserver) new ResizeObserver(measureSheet).observe(cfgEl);
  sheetQ.addEventListener('change', measureSheet);
  function placeCamera() {
    const u = uOf(p);
    posC.getPoint(u, cp); lookC.getPoint(u, cl);
    const hf = 46 * Math.PI / 180;
    camera.fov = clamp(2 * Math.atan(Math.tan(hf / 2) / aspect) * 180 / Math.PI, 24, 62);
    // the configurator: frame the floating watch, with room for the panel
    const panel = sm(0.93, 1, p), cfgK = sm(0.95, 1, p), sheet = sheetQ.matches && sheetH > 0;
    let shiftY = 0;
    if (panel > 0) {
      W.root.getWorldPosition(headW);
      let dist = lerp(150, 260, wristK) * (aspect < 1.2 ? 1.1 : 1);
      if (sheet) {
        // fit the watch head (about 54 mm with the lugs) between the header and the row just above the sheet
        const cut = parseFloat(stage.style.getPropertyValue('--cut')) || 0;
        const top = 64 + 8, bot = H_ - cut - sheetH - 60, span = Math.max(90, bot - top);
        dist = (54 * H_) / (2 * Math.tan(camera.fov * Math.PI / 360) * span) * lerp(1, 1.6, wristK);
        shiftY = H_ / 2 - (top + bot) / 2;
      }
      tmp.set(0, headW.y + lerp(0, 22, wristK), Z0 + dist);
      cp.lerp(tmp, panel); cl.lerp(tmp.set(0, headW.y + lerp(0, -6, wristK), Z0), panel);
    }
    // a portrait screen sees less across: per-shot distance while the shot is wide
    const tall = clamp((1.2 - aspect) / 0.7, 0, 1) * (1 - panel);
    if (tall > 0) { tmp.copy(cp).sub(cl); cp.copy(cl).addScaledVector(tmp, lerp(1, phOf(p), tall)); }
    const dist = cp.distanceTo(cl);
    // in the configurator the fog closes in just behind the watch, so the tray falls away into the dark
    scene.fog.near = lerp(520, dist + 30, panel); scene.fog.far = lerp(1400, dist + 300, panel);
    camera.near = clamp(dist * 0.12, 0.6, 40); camera.far = Math.max(2400, dist * 30);
    // lead the subject away from the copy: sideways on wide screens (mirrored in Arabic), upward on tall ones;
    // in the configurator, away from the side panel or above the bottom sheet
    const lead = 1 - sm(0.02, 0.1, p), side = html.dir === 'rtl' ? -1 : 1;
    const ox = aspect > 1.2 ? -W_ * side * 0.14 * lead : 0, oy = aspect > 1.2 ? 0 : H_ * 0.3 * lead;
    if (sheet) camera.setViewOffset(W_, H_, ox, oy + shiftY * cfgK, W_, H_);
    else if (aspect > 1.2) camera.setViewOffset(W_, H_, ox - W_ * side * 0.16 * cfgK, oy, W_, H_);
    else camera.setViewOffset(W_, H_, ox, oy + H_ * 0.25 * cfgK, W_, H_);
    camera.position.copy(cp); camera.lookAt(cl);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    back.position.copy(cp);
  }

  /* ---------- size ---------- */
  let sizeKey = '', ready = false;
  function resize(drawNow) {
    const r = stage.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
    const pr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2) * quality, key = `${w}x${h}@${pr}`;
    if (key === sizeKey) return false;
    sizeKey = key; W_ = w; H_ = h; aspect = W_ / H_;
    renderer.setPixelRatio(pr); renderer.setSize(W_, H_, false);
    camera.aspect = aspect; dirty = true;
    if (drawNow && ready && started) { pose(); placeCamera(); overlay(); renderer.render(scene, camera); dirty = false; }
    return true;
  }
  const onResize = () => { if (resize(true) && ready) kick(); };
  new ResizeObserver(onResize).observe(stage); resize();
  addEventListener('resize', onResize);

  /* ---------- scroll ---------- */
  const fixedP = qs.has('p') ? clamp(parseFloat(qs.get('p')) || 0, 0, 1) : null;
  function readScroll() {
    if (stepped || fixedP !== null) return;
    const r = film.getBoundingClientRect(), span = r.height - innerHeight * (1 + SA.HOLD);
    pT = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }
  addEventListener('scroll', () => { readScroll(); kick(); }, { passive: true });
  function setStepped(on) { stepped = on; html.classList.toggle('film-stepped', on); if (!on) readScroll(); }
  SA.film = {
    p: () => p,
    setP(v, jump) { pT = clamp(v, 0, 1); if (jump) { p = pT; dirty = true; } kick(); },
    go(i) {
      const c = SA.chapters[clamp(i, 0, SA.chapters.length - 1)];
      if (stepped || fixedP !== null) { pT = p = c.p; dirty = true; kick(); } else {
        const r = film.getBoundingClientRect(), span = r.height - innerHeight * (1 + SA.HOLD);
        scrollTo({ top: scrollY + r.top + c.p * span + (c.p >= 1 ? 0 : 1), behavior: reduceQ.matches ? 'auto' : 'smooth' });
      }
    },
    turn(dx, dy) { yawT += dx; pitchT = clamp(pitchT + dy, -0.7, 0.7); kick(); },
    view(v) { viewBackT = v === 'back' ? 1 : 0; wristT = v === 'wrist' ? 1 : 0; if (v !== 'free') { yawT = 0; pitchT = 0; } kick(); },
    wrist(cm) { circT = clamp(cm * 10, 140, 220); dirty = true; kick(); },
    render: () => { dirty = true; kick(); },
  };

  /* ---------- drag to turn (configurator only) ---------- */
  let drag = null;
  const inBuild = () => p > 0.965;
  canvas.addEventListener('pointerdown', (e) => {
    if (!inBuild()) return;
    drag = { x: e.clientX, y: e.clientY, yaw: yawT, pitch: pitchT, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId); stage.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) { canvas.style.cursor = inBuild() ? 'grab' : ''; return; }
    yawT = drag.yaw + (e.clientX - drag.x) * 0.009;
    if (e.pointerType === 'mouse') pitchT = clamp(drag.pitch + (e.clientY - drag.y) * 0.006, -0.7, 0.7);
    kick();
  }, { passive: true });
  const endDrag = () => { drag = null; stage.classList.remove('is-dragging'); };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

  /* ---------- config from the page ---------- */
  document.addEventListener('sa:lang', () => { dirty = true; kick(); });
  document.addEventListener('sa:config', () => { W.setConfig(SA.cfg); applyEnv(W.root); renderer.shadowMap.needsUpdate = true; dirty = true; kick(); });
  W.setConfig(SA.cfg); applyEnv(scene);

  /* ---------- labels for the exploded view, and the chapter ---------- */
  const labEls = W.layers.map((L) => ({ L, el: document.querySelector(`[data-lab="${L.id}"]`) })).filter((x) => x.el);
  const pv = new THREE.Vector3();
  let chapter = -1;
  // Exploded-view labels: each goes outward from the stack, or to the opposite edge of its layer if that side is
  // taken; a label that would touch another label, the caption, the step control, the rail or the header is left out.
  const PRI = ['crystal', 'dial', 'balance', 'hands', 'bridges', 'rotor', 'case', 'plate', 'back', 'bezel', 'cock'];
  const labOrder = PRI.map((id) => labEls.find((x) => x.L.id === id)).filter(Boolean);
  const avoidSel = ['#cap', '#step', '#hd', '#rail'].map((q) => document.querySelector(q)).filter(Boolean);
  const avoid = avoidSel.map(() => [0, 0, 0, 0]), placed = labOrder.map(() => [0, 0, 0, 0]);
  const cand = [0, 0, 0, 0];
  let labsOn = false;
  // re-place the labels when the caption or the step control changes size (new chapter text, language)
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (labsOn) { dirty = true; kick(); } }); avoidSel.forEach((el) => ro.observe(el)); }
  const hit = (a, b, m) => a[0] < b[2] + m && a[2] > b[0] - m && a[1] < b[3] + m && a[3] > b[1] - m;
  function placeLabels() {
    labsOn = true; W.root.updateMatrixWorld(true);
    // reads first
    const sr = stage.getBoundingClientRect();
    let nA = 0;
    avoidSel.forEach((el) => {
      // keep out of these boxes even while they fade in, so labels never land under the caption
      const r = el.getBoundingClientRect();
      if (r.width < 1) return;
      const a = avoid[nA++]; a[0] = r.left - sr.left; a[1] = r.top - sr.top; a[2] = r.right - sr.left; a[3] = r.bottom - sr.top;
    });
    labOrder.forEach(({ el }) => { if (el._t !== el.textContent) { el._t = el.textContent; el._w = el.offsetWidth || 120; } });
    // then placement
    let nP = 0;
    labOrder.forEach(({ L, el }) => {
      let ok = false, fx = 0, fy = 0, flip = false;
      pv.set(0, 0, L.anchor[2]); L.o.localToWorld(pv); pv.project(camera);
      const cx = (pv.x * 0.5 + 0.5) * W_;
      for (let k = 0; k < 2 && !ok; k++) {
        const s = k ? -1 : 1;
        pv.set(L.anchor[0] * s, L.anchor[1] * s, L.anchor[2]); L.o.localToWorld(pv); pv.project(camera);
        if (pv.z >= 1) continue;
        const x = (pv.x * 0.5 + 0.5) * W_, y = (-pv.y * 0.5 + 0.5) * H_, left = x < cx, w = el._w;
        cand[0] = left ? x - w : x - 4; cand[2] = left ? x + 4 : x + w; cand[1] = y - 12; cand[3] = y + 12;
        if (cand[0] < 6 || cand[2] > W_ - 6 || cand[1] < 0 || cand[3] > H_ - 4) continue;
        let clash = false;
        for (let i = 0; i < nA && !clash; i++) clash = hit(cand, avoid[i], 8);
        for (let i = 0; i < nP && !clash; i++) clash = hit(cand, placed[i], 4);
        if (clash) continue;
        ok = true; fx = x; fy = y; flip = left;
        const r = placed[nP++]; r[0] = cand[0]; r[1] = cand[1]; r[2] = cand[2]; r[3] = cand[3];
      }
      if (ok) {
        el.style.transform = `translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0)${flip ? ' translateX(-100%)' : ''}`;
        if (el._flip !== flip) { el._flip = flip; el.classList.toggle('flip', flip); }
      }
      if (el._on !== ok) { el._on = ok; el.classList.toggle('is-on', ok); }
    });
  }
  function overlay(ex = 0) {
    let best = 0, bd = 9;
    SA.chapters.forEach((c, i) => { const d = Math.abs(c.p - p); if (d < bd) { bd = d; best = i; } });
    if (best !== chapter) { chapter = best; SA.emit('chapter', { index: best, id: SA.chapters[best].id }); }
    stage.style.setProperty('--p', p.toFixed(4));
    const showLab = ex > 0.92;
    if (showLab) placeLabels(); else if (labsOn) { labsOn = false; labEls.forEach(({ el }) => { el._on = false; el.classList.remove('is-on'); }); }
  }

  /* ---------- time ---------- */
  const muscatClock = () => {
    const d = new Date(Date.now() + 4 * 3600e3), ms = d.getUTCMilliseconds();
    return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() + Math.floor(ms / 125) / 8 };
  };
  const FIXED_CLOCK = { h: 10, m: 9, s: 31 };

  /* ---------- loop ---------- */
  let raf = 0, last = 0, visible = true, started = false, tMove = 0, lastSec = -1;
  function frame(t) {
    raf = 0;
    const real = (t - last) / 1000 || 0.016, dt = Math.min(0.1, real); last = t;
    const frozen = fixedP !== null, calm = reduceQ.matches;
    const still = calm || frozen;
    let moving = false;
    if (Math.abs(pT - p) > 0.00002) { p = still ? pT : p + (pT - p) * (1 - Math.exp(-Math.min(real, 1) * 3.2)); moving = true; } else p = pT;
    const k = still ? 1 : 1 - Math.exp(-dt * 7);
    const ease = (a, b) => (Math.abs(b - a) > 0.0005 ? (moving = true, a + (b - a) * k) : b);
    yaw = ease(yaw, yawT); pitch = ease(pitch, pitchT); viewBack = ease(viewBack, viewBackT); wristK = ease(wristK, wristT);
    if (Math.abs(circT - circ) > 0.01) moving = true;
    const { ex, build } = pose();
    // the movement and the seconds hand: live unless frozen; calm mode only ticks once a second
    let clock = FIXED_CLOCK, ticking = false;
    if (!frozen) {
      clock = muscatClock();
      if (calm) clock.s = Math.floor(clock.s);
      if (clock.s !== lastSec) { lastSec = clock.s; ticking = true; }
      if (!calm && visible) { tMove += dt; ticking = true; }
    }
    W.update(frozen ? 0.31 : tMove, clock);
    placeCamera();
    if (moving) renderer.shadowMap.needsUpdate = true;
    if (moving && !still && quality > 0.6) { slow = real > 0.05 ? slow + 1 : Math.max(0, slow - 1); if (slow > 30) { slow = 0; quality = quality > 0.9 ? 0.75 : 0.6; resize(); } }
    if (moving || dirty || ticking) {
      overlay(ex);
      renderer.render(scene, camera); dirty = false;
      if (!started) { started = true; html.classList.add('gl-on'); SA.gl = true; SA.emit('gl', true); }
    }
    void build;
    if (visible && !document.hidden && (moving || dirty || !frozen)) {
      if (calm && !moving && !dirty) setTimeout(kick, 1000 - (Date.now() % 1000) + 5); else raf = requestAnimationFrame(frame);
    }
  }
  function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '80px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  reduceQ.addEventListener('change', () => { setStepped(reduceQ.matches); kick(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('context lost'); });

  if (fixedP !== null) { pT = p = fixedP; html.classList.add('film-fixed'); }
  setStepped(reduceQ.matches);
  if (stepped && fixedP === null) pT = p = 0;
  pose(); placeCamera();
  renderer.shadowMap.needsUpdate = true;
  try { renderer.compile(scene, camera); } catch (_) { /* optional */ }
  if (qs.has('dbg')) SA._d = { scene, renderer, camera, W, THREE, spot };
  readScroll(); if (!stepped && fixedP === null) p = pT;
  ready = true; kick();
  // fonts arrive after the first frame: repaint the dial and engraving with them
  if (document.fonts) document.fonts.ready.then(() => { W.setConfig({ ...SA.cfg, force: true }); renderer.shadowMap.needsUpdate = true; dirty = true; kick(); });
}

if (qs.has('nogl')) fail();
else {
  try { init(); } catch (e) { fail(e); }
}
