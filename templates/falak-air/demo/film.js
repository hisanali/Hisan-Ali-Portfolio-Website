// Falak Airways: the scroll film. One continuous camera move: above the clouds, along the
// fuselage, through a window (a live portal into the cabin), down the aisle, up to a cutaway
// seat plan where any seat can be picked and opened, then out of a window again.
import { THREE, clamp, lerp, sstep, easeIO, track } from '/templates/falak-air/demo/gfx-util.js';
import { createSky, SUN } from '/templates/falak-air/demo/sky.js';
import { buildAircraft, AC } from '/templates/falak-air/demo/aircraft.js';
import { buildCabin } from '/templates/falak-air/demo/cabin.js';
import { SEATS, CABIN, seatById, store, matches } from '/templates/falak-air/demo/seats.js';

// where each chapter sits on the 0..1 film timeline (shared with the page)
export const CH = { hero: 0, glide: 0.2, window: 0.385, suite: 0.525, economy: 0.67, seats: 0.82, view: 1 };
const CABIN_IN = 0.47, CABIN_OUT = 0.93;

export function initFilm({ canvas, stage, mobile = false, calm = false, onTaken = () => {}, onReady = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) { renderer.dispose(); throw new Error('webgl2'); }
  const DPR = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;

  /* ----- sky, shared by both scenes ----- */
  const sky = createSky({ mobile });
  const pm = new THREE.PMREMGenerator(renderer);
  sky.U.uEnv.value = 1;
  const skyEnv = pm.fromScene(sky.envScene(), 0.02, 0.1, 100).texture;
  sky.U.uEnv.value = 0;
  pm.dispose();

  /* ----- exterior ----- */
  const sceneE = new THREE.Scene();
  const skyE = sky.addTo(sceneE);
  const ac = buildAircraft({ mobile, env: skyEnv });
  sceneE.add(ac.group);
  const sunE = new THREE.DirectionalLight(0xffa868, 3.4);
  sunE.castShadow = true;
  sunE.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  Object.assign(sunE.shadow.camera, { left: -26, right: 26, top: 16, bottom: -12, near: 20, far: 220 });
  sunE.shadow.bias = -0.0006; sunE.shadow.normalBias = 0.05; sunE.shadow.radius = 3;
  sunE.target.position.set(0, 1, 12);
  sunE.position.copy(SUN).multiplyScalar(110).add(sunE.target.position);
  sceneE.add(sunE, sunE.target, new THREE.HemisphereLight(0x5a6cc4, 0xd08a62, 1.15));

  /* ----- interior ----- */
  const sceneI = new THREE.Scene();
  const skyI = sky.addTo(sceneI);
  const cabin = buildCabin({ renderer, mobile, skyEnv });
  sceneI.add(cabin.group);
  cabin.sun.position.copy(SUN).multiplyScalar(40).add(new THREE.Vector3(0, 1, 9)); cabin.sun.target.position.set(0, 1, 9);
  const outside = ac.outside(); sceneI.add(outside);
  const sunO = new THREE.DirectionalLight(0xffa868, 2.6); sunO.position.copy(SUN).multiplyScalar(60); outside.add(sunO);

  /* ----- the window you fly through: a live view of the cabin ----- */
  const rtOpts = { type: THREE.HalfFloatType, samples: mobile ? 0 : 4, depthBuffer: true };
  const rt = new THREE.WebGLRenderTarget(4, 4, rtOpts);
  const portalU = { tInt: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uMix: { value: 0 }, uRefl: { value: 1 }, uTime: { value: 0 } };
  const portal = new THREE.Mesh(ac.paneGeo, new THREE.ShaderMaterial({
    uniforms: portalU,
    vertexShader: `varying vec3 vN;varying vec3 vV;varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision highp float;uniform sampler2D tInt;uniform vec2 uRes;uniform float uMix,uRefl,uTime;varying vec3 vN;varying vec3 vV;varying vec2 vUv;
void main(){
  vec3 inside=texture2D(tInt,gl_FragCoord.xy/uRes).rgb;
  vec3 glow=vec3(1.0,.62,.3)*mix(.35,1.5,smoothstep(.05,.8,vUv.y))*(1.-.5*length(vUv-vec2(.5,.55)));
  vec3 c=mix(glow,inside,uMix);
  float f=pow(1.-max(dot(normalize(vN),normalize(vV)),0.),2.6);
  vec3 sky=mix(vec3(.9,.42,.2),vec3(.16,.2,.5),smoothstep(.1,.9,vUv.y));
  float band=smoothstep(.16,0.,abs(vUv.x*.9+vUv.y*.5-.62-.05*sin(uTime*.4)));
  c+=uRefl*(sky*(f*1.6+.045)+vec3(1.4,1.05,.8)*band*.07);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
  }));
  portal.position.z = AC.winZ0;
  ac.group.add(portal);

  /* ----- camera path, in aircraft coordinates ----- */
  const C = ac.hero.center, Nw = ac.hero.normal;
  const A = (d, dz = 0) => [C.x + Nw.x * d, C.y + Nw.y * d, C.z + dz];
  const K = [
    // p, position, look-at, field of view
    [0.000, [-27, -1.5, -21], [-4, 2.2, 7], 33],
    [0.090, [-21, 1.5, -9], [-1, 1.8, 9], 35],
    [0.170, [-14.5, 3.6, 2.5], [-1.5, 1.3, 8.5], 37],
    [0.240, [-9.5, 3.4, 7.5], [-1.9, 1.2, 5], 39],
    [0.300, [-6.6, 2.5, 6.2], [-1.9, 1.1, 2.2], 41],
    [0.345, A(2.7, 1.5), A(0), 43],
    [0.385, A(1.15), A(-1), 45],
    [0.420, A(0), A(-2.2), 47],
    [0.440, A(-0.22), A(-2.6, 0.25), 49],
    [0.470, [-0.95, 1.13, 0.84], [1.2, 1.05, 2.7], 56],
    [0.510, [-0.1, 1.47, 1.02], [0.12, 1.02, 6], 60],
    [0.580, [0, 1.53, 5.0], [0, 0.94, 10.6], 60],
    [0.650, [0, 1.41, 9.3], [0, 0.9, 15], 58],
    [0.715, [0, 1.35, 12.6], [0, 0.86, 18], 58],
    [0.900, [-0.25, 1.36, 11.9], [-1.8, 1.06, 11.2], 54],
    [0.955, [-0.98, 1.13, 11.3], [-6, 0.95, 10.2], 44],
    [1.000, [-1.08, 1.13, 11.28], [-6, 1.0, 10.1], 41]
  ];
  const posT = track(K.map((k) => [k[0], k[1]]), 3), lookT = track(K.map((k) => [k[0], k[2]]), 3), fovT = track(K.map((k) => [k[0], [k[3]]]), 1);

  const camE = new THREE.PerspectiveCamera(36, 1, 0.05, 80000), camI = new THREE.PerspectiveCamera(36, 1, 0.05, 80000);
  const P = [0, 0, 0], Lk = [0, 0, 0], F = [0];
  const pos = new THREE.Vector3(), look = new THREE.Vector3(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), up = new THREE.Vector3();
  const qInv = new THREE.Quaternion();
  let W = 1, H = 1, aspect = 1;

  const S = {
    p: 0, pd: 0, getP: () => 0, t: 0, calm, running: false, visible: true, dirty: true, ready: false,
    focus: 0, focusOn: false, inset: { r: 0, b: 0 }, insetT: { r: 0, b: 0 }, fitH: 0, mapZ: 4.6, mapZd: 4.6,
    px: 0, py: 0, pointer: false, moved: true, inside: false, roof: 0, hero: { x: 0, y: 0, back: 0 }
  };

  function resize() {
    const r = stage.getBoundingClientRect();
    W = Math.max(2, Math.round(r.width)); H = Math.max(2, Math.round(r.height)); aspect = W / H;
    renderer.setSize(W, H, false);
    const bw = renderer.domElement.width, bh = renderer.domElement.height;
    rt.setSize(bw, bh); portalU.uRes.value.set(bw, bh);
    S.hero = aspect >= 1.25 ? { x: 0.1, y: 0.085, back: 0.14 } : aspect >= 0.8 ? { x: 0, y: 0.12, back: 0.1 } : { x: 0, y: 0.13, back: 0 };
    if (aspect < 0.8) { // phones: sit the aircraft in the gap between the headline and the film buttons
      const hc = document.querySelector('.chap-hero'), hb = hc ? (hc.offsetTop + hc.offsetHeight) / H : 0.34;
      S.hero.y = clamp((hb + (H - 92) / H) / 2 - 0.44, 0.1, 0.31);
    }
    S.dirty = true;
  }

  // vertical field of view that keeps the framing sensible on tall screens
  const fitFov = (f) => (aspect >= 1.5 ? f : 2 * Math.atan(Math.tan(f * Math.PI / 360) * Math.pow(1.5 / Math.max(aspect, 0.42), 0.62)) * 180 / Math.PI);

  const ov = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 30 }, fc = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 54 };
  const landscape = () => aspect >= 1.25;
  function overviewPose() {
    if (landscape()) {
      const f = 29, hf = Math.atan(Math.tan(f * Math.PI / 360) * aspect), k = S.fitH > 0 ? clamp(S.fitH / (0.215 * W), 0.5, 1) : 1, D = Math.min(60, (CABIN.L / 2 + 0.7) / Math.tan(hf) * 1.03 / k), el = 0.9;
      ov.pos.set(-D * Math.cos(el), D * Math.sin(el) + 0.4, 9); ov.look.set(0, 0.4, 9); ov.fov = f;
    } else {
      const z = S.mapZd;
      ov.pos.set(0, 7.6, z - 5.4); ov.look.set(0, 0.3, z + 0.7); ov.fov = aspect < 0.7 ? 46 : 40;
    }
  }
  function focusPose(s) {
    const tall = !landscape();
    if (s.cabin === 'economy') {
      const z = Math.min(s.z + 0.95, CABIN.L - 0.32);
      fc.pos.set(s.x + s.aisle * 0.8, 1.72, z); fc.look.set(s.x - s.aisle * 0.04, 0.8, s.z - 0.6); fc.fov = tall ? 62 : 52;
    } else {
      fc.pos.set(clamp(s.x + s.aisle * 0.95, -0.6, 0.6), 1.92, s.z + 0.7); fc.look.set(s.x - s.aisle * 0.04, 0.5, s.z - 0.55); fc.fov = tall ? 70 : 58;
    }
  }

  /* ----- seat state ----- */
  const repaint = () => { cabin.paint({ hover: store.hover, filter: store.filter, selected: store.selected, match: matches }); S.dirty = true; };
  repaint();
  store.on((st) => {
    const sel = st.selected ? seatById(st.selected) : null;
    if (cabin.hero !== sel) cabin.setHero(sel, S.calm);
    cabin.setMarker(st.hover && st.hover !== st.selected ? seatById(st.hover) : null);
    S.focusOn = !!(st.focus && sel);
    if (sel) S.mapZ = sel.z;
    repaint();
  });

  /* ----- pointer ----- */
  const ray = new THREE.Vector3();
  const interactive = () => S.inside && S.pd > CABIN_IN + 0.02 && S.pd < CABIN_OUT - 0.01;
  function seatAt(cx, cy) {
    const r = canvas.getBoundingClientRect();
    ray.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1, 0.5).unproject(camI).sub(camI.position).normalize();
    return cabin.pick(camI.position, ray);
  }
  let down = null;
  canvas.addEventListener('pointermove', (e) => { S.px = e.clientX; S.py = e.clientY; S.pointer = e.pointerType !== 'touch'; S.moved = true; }, { passive: true });
  canvas.addEventListener('pointerleave', () => { S.pointer = false; if (store.hover) store.set({ hover: null }, 'film'); }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || !interactive()) { down = null; return; }
    const ok = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 9 && performance.now() - down.t < 600; down = null;
    if (!ok) return;
    const s = seatAt(e.clientX, e.clientY);
    if (!s) { if (store.focus) store.set({ focus: false }, 'film'); return; }
    if (s.taken) { onTaken(s); return; }
    store.set({ selected: s.id, focus: true, hover: null }, 'film');
  });

  /* ----- per-frame ----- */
  const acQ = new THREE.Quaternion(), acE = new THREE.Euler(), mAc = new THREE.Matrix4();
  function setCam(cam, p, l, upv, fov, near) {
    cam.position.copy(p); cam.up.copy(upv); cam.lookAt(l);
    if (cam.fov !== fov || cam.aspect !== aspect || cam.near !== near) { cam.fov = fov; cam.aspect = aspect; cam.near = near; cam.updateProjectionMatrix(); }
    cam.updateMatrixWorld();
  }
  let last = 0, raf = 0;
  function frame(now) {
    raf = 0;
    if (!S.running) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    const calm = S.calm;
    if (!calm) S.t += dt;
    const t = S.t;
    S.p = clamp(S.getP());
    const prev = S.pd;
    S.pd = calm ? S.p : S.pd + (S.p - S.pd) * (1 - Math.exp(-dt * 3.4));
    if (Math.abs(S.p - S.pd) < 0.00002) S.pd = S.p;
    const pd = S.pd;
    const ftarget = S.focusOn && pd > CABIN_IN && pd < CABIN_OUT ? 1 : 0;
    const f0 = S.focus;
    S.focus = calm ? ftarget : clamp(S.focus + Math.sign(ftarget - S.focus) * dt / 1.6);
    if (S.dbgFocus !== undefined) S.focus = S.dbgFocus;
    S.mapZd = calm ? S.mapZ : S.mapZd + (S.mapZ - S.mapZd) * (1 - Math.exp(-dt * 4));
    S.inset.r += (S.insetT.r - S.inset.r) * (calm ? 1 : 1 - Math.exp(-dt * 5)); S.inset.b += (S.insetT.b - S.inset.b) * (calm ? 1 : 1 - Math.exp(-dt * 5));
    const moving = prev !== S.pd || f0 !== S.focus || Math.abs(S.mapZ - S.mapZd) > 0.002 || cabin.animating || Math.abs(S.insetT.r - S.inset.r) + Math.abs(S.insetT.b - S.inset.b) > 0.5;
    if (calm && !moving && !S.dirty && !S.moved) { raf = requestAnimationFrame(frame); return; }
    S.dirty = false;

    // base path
    posT(pd, P); lookT(pd, Lk); fovT(pd, F);
    pos.set(P[0], P[1], P[2]); look.set(Lk[0], Lk[1], Lk[2]);
    let fov = fitFov(F[0]);
    // on tall screens pull the outside camera back so the whole aircraft still reads
    const far = (1 - sstep(0.2, 0.34, pd)) * clamp(1.2 / aspect - 1, 0, 1.15);
    if (far > 0) pos.sub(look).multiplyScalar(1 + far * 0.55).add(look);

    // seat plan: lift the roof, rise to the cutaway view
    const roofS = sstep(0.715, 0.747, pd) * (1 - sstep(0.905, 0.935, pd));
    const ovW = easeIO(sstep(0.735, 0.795, pd) * (1 - sstep(0.868, 0.915, pd)));
    const fE = easeIO(S.focus);
    if (ovW > 0) { overviewPose(); pos.lerp(ov.pos, ovW); look.lerp(ov.look, ovW); fov = lerp(fov, ov.fov, ovW); }
    const hero = cabin.hero;
    if (fE > 0 && hero) { focusPose(hero); pos.lerp(fc.pos, fE); look.lerp(fc.look, fE); fov = lerp(fov, fc.fov, fE); }
    S.roof = roofS * (1 - sstep(0.86, 1, S.focus));
    const lsc = landscape(), kx = lsc ? 0.417 : 0, cOpen = lsc ? 1.25 : 1.36, cc = lerp(3.5, cOpen, easeIO(S.roof)), sl = Math.hypot(1, kx);
    cabin.cut.normal.set(kx / sl, -1 / sl, 0); cabin.cut.constant = cc / sl;
    cabin.skin.visible = S.roof > 0.004; outside.visible = S.roof <= 0.004;

    // aircraft: a gentle bank and float
    acE.set(calm ? 0 : 0.01 * Math.sin(t * 0.17), 0, calm ? 0.03 : 0.05 * Math.sin(t * 0.23) + 0.018 * Math.sin(t * 0.11 + 1));
    acQ.setFromEuler(acE);
    ac.group.quaternion.copy(acQ); ac.group.position.set(0, calm ? 0 : 0.3 * Math.sin(t * 0.21), 0);
    ac.group.updateMatrixWorld(true);
    mAc.copy(ac.group.matrixWorld);

    const dWin = Nw.x * (pos.x - C.x) + Nw.y * (pos.y - C.y);
    const lateral = Math.abs(pos.z - C.z);
    S.inside = pd > 0.3 && dWin < 0.085 && (dWin > -0.4 ? lateral < 0.1 : true) || pd > 0.46;

    sky.tick(calm ? 0 : dt);
    ac.tick(dt, t, calm);
    cabin.tick(dt, t, calm);
    portalU.uTime.value = t;

    // lens shift so the subject sits clear of any open panel
    const sx = S.inset.r * 0.5, sy = S.inset.b * 0.5, shift = (cam) => { if (sx > 0.5 || Math.abs(sy) > 0.5) cam.setViewOffset(W, H, sx, sy, W, H); else if (cam.view && cam.view.enabled) cam.clearViewOffset(); };

    if (S.inside) {
      shift(camI);
      setCam(camI, pos, look, THREE.Object3D.DEFAULT_UP, fov, 0.05);
      skyI.quaternion.copy(acQ).invert();
      sky.prepare(camI, skyI);
      renderer.render(sceneI, camI);
    } else {
      const a = sstep(0.19, 0.3, pd);
      v1.copy(pos).applyMatrix4(mAc).lerp(pos, 1 - a); v2.copy(look).applyMatrix4(mAc).lerp(look, 1 - a);
      up.set(0, 1, 0).applyQuaternion(acQ).lerp(THREE.Object3D.DEFAULT_UP, 1 - a).normalize();
      // opening shot: sit the aircraft low and to one side so the headline has clear sky
      const hs = 1 - sstep(0.04, 0.17, pd);
      if (hs > 0.001) {
        v1.sub(v2).multiplyScalar(1 + (S.hero.back + (document.documentElement.dir === 'rtl' && aspect >= 1.25 ? 0.12 : 0)) * hs).add(v2);
        const rtl = document.documentElement.dir === 'rtl' && aspect >= 1.25; camE.setViewOffset(W, H, (rtl ? S.hero.x + 0.05 : -S.hero.x) * W * hs, -(S.hero.y + (rtl ? 0.125 : 0)) * H * hs, W, H);
      } else if (camE.view && camE.view.enabled) camE.clearViewOffset();
      setCam(camE, v1, v2, up, fov, 0.05);
      const mix = sstep(26, 9, dWin) * sstep(0.2, 0.3, pd);
      portalU.uMix.value = mix; portalU.uRefl.value = sstep(0.1, 1.6, dWin);
      if (mix > 0.001) {
        if (camI.view && camI.view.enabled) camI.clearViewOffset();
        setCam(camI, pos, look, THREE.Object3D.DEFAULT_UP, fov, 0.05);
        skyI.quaternion.copy(acQ).invert();
        sky.prepare(camI, skyI);
        renderer.setRenderTarget(rt); renderer.render(sceneI, camI); renderer.setRenderTarget(null);
      }
      skyE.quaternion.identity();
      sky.prepare(camE, skyE);
      renderer.render(sceneE, camE);
    }

    // hover
    if (S.moved) {
      S.moved = false;
      if (S.pointer && interactive()) {
        const s = seatAt(S.px, S.py), id = s && !s.taken ? s.id : null;
        canvas.style.cursor = s ? (s.taken ? 'not-allowed' : 'pointer') : '';
        if (id !== store.hover) store.set({ hover: id }, 'film');
      } else if (store.hover && S.pointer) store.set({ hover: null }, 'film');
    }
    if (!S.ready) { S.ready = true; onReady(); }
    raf = requestAnimationFrame(frame);
  }
  function setRunning(on) {
    on = on && S.visible && !document.hidden;
    if (on === S.running) return;
    S.running = on;
    if (on) { last = performance.now(); S.dirty = true; if (!raf) raf = requestAnimationFrame(frame); }
  }
  const io = new IntersectionObserver((es) => { S.visible = es[0].isIntersecting; setRunning(true); }, { rootMargin: '80px' });
  io.observe(stage);
  document.addEventListener('visibilitychange', () => setRunning(true));
  const ro = new ResizeObserver(resize); ro.observe(stage);
  resize();
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); S.running = false; stage.dispatchEvent(new CustomEvent('falak:glfail')); });

  const api = {
    CH,
    setProgressSource(fn) { S.getP = fn; },
    setCalm(v) { S.calm = v; S.dirty = true; },
    setInsets(r, b, h) { S.insetT.r = r; S.insetT.b = b; S.fitH = h || 0; },
    setMapZ(z) { S.mapZ = clamp(z, 2.2, 16.4); },
    setMode(m) { cabin.setMode(m); S.dirty = true; },
    jump() { S.pd = clamp(S.getP()); S.dirty = true; },
    get progress() { return S.pd; },
    get inside() { return S.inside; },
    get roof() { return S.roof; },
    start() { setRunning(true); },
    poke() { S.dirty = true; }, refit() { resize(); }
  };
  window.__falak = Object.assign(window.__falak || {}, { film: api, S });
  return api;
}
