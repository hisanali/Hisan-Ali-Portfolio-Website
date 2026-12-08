// Husn Al Noor: the scroll film. One camera path from the gravel plain, through the great gate and the courtyard,
// up the stair into the tower gallery and out onto the roof as night falls. The gallery cases open into a viewer.
import { THREE, clamp, lerp, sm } from '/templates/husn-noor/demo/kit.js';
import { createSky, skyEnvs, SUN, tint, sunPower, hemiPower, fogDensity } from '/templates/husn-noor/demo/sky.js';
import { PLAN, materials, buildWorld } from '/templates/husn-noor/demo/world.js';
import { buildGallery } from '/templates/husn-noor/demo/gallery.js';

const HN = window.HN, html = document.documentElement;
const film = document.getElementById('film'), stage = document.getElementById('stage'), canvas = document.getElementById('film-canvas');
const qs = new URLSearchParams(location.search);
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail(why) {
  if (why) console.warn('Husn Al Noor: 3D unavailable, showing the illustrated tour.', why);
  html.classList.remove('gl-on'); html.classList.add('no-gl'); HN.gl = false; HN.emit('gl', false);
}

// monotone cubic through [x, y] points; flat[i] makes the curve rest at that point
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
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.autoClear = false;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xd7b48c, 0.0021);
  const camera = new THREE.PerspectiveCamera(40, 1.6, 0.3, 6000);
  let dirty = true;

  /* ---------- sky, light and environment ---------- */
  const sky = createSky(); scene.add(sky.mesh);
  const env = skyEnvs(renderer, sky);
  scene.environment = env.golden; scene.environmentIntensity = 0.8;
  const hemi = new THREE.HemisphereLight(0x9fb6d8, 0xb08458, 1.1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffb978, 3.4);
  sun.castShadow = true;
  const big = !phone && renderer.capabilities.maxTextureSize >= 8192;
  sun.shadow.mapSize.set(big ? 4096 : 2048, big ? 4096 : 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.045; sun.shadow.radius = 3;
  // fit the shadow box around the fort and the approach, seen from the sun
  {
    const target = new THREE.Vector3(0, 0, 28), pts = [];
    for (const x of [-48, 48]) for (const y of [0, 16]) for (const z of [-46, 112]) pts.push(new THREE.Vector3(x, y, z));
    sun.position.copy(target).addScaledVector(SUN, 160); sun.target.position.copy(target); sun.updateMatrixWorld(); sun.target.updateMatrixWorld();
    const m = new THREE.Matrix4().lookAt(sun.position, target, new THREE.Vector3(0, 1, 0)).invert().multiply(new THREE.Matrix4().makeTranslation(-sun.position.x, -sun.position.y, -sun.position.z));
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
    pts.forEach((p) => { const q = p.clone().applyMatrix4(m); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); z0 = Math.min(z0, -q.z); z1 = Math.max(z1, -q.z); });
    Object.assign(sun.shadow.camera, { left: x0, right: x1, top: y1, bottom: y0, near: Math.max(1, z0 - 10), far: z1 + 10 });
    sun.shadow.camera.updateProjectionMatrix();
  }
  scene.add(sun, sun.target);
  // three lantern lights that follow the film: the gallery first, then the courtyard and the roof after dark
  const lights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffa858, 0, 0, 2); scene.add(l); return l; });

  /* ---------- the world ---------- */
  const M = materials({ phone });
  const world = buildWorld(scene, M, phone);
  const gal = buildGallery({ scene, M, burj: world.fort.burj, phone });
  const [bx, bz] = PLAN.BC;
  const LAMP_IN = [
    [bx + Math.cos(3.11) * 5.7, PLAN.floor + 2.8, bz + Math.sin(3.11) * 5.7, 5],
    [bx + Math.cos(4.57) * 5.7, PLAN.floor + 2.8, bz + Math.sin(4.57) * 5.7, 5],
    [bx + 1.6, PLAN.floor + 3.2, bz - 1.6, 7],
  ];
  const LAMP_OUT = [[bx - 4.0, PLAN.deck + 0.9, bz + 1.4, 3.5], [14.2, 3.2, 0, 16], [PLAN.well[0], 2.3, PLAN.well[1], 9]];

  /* ---------- camera path ---------- */
  const KEYS = [
    { p: 0, pos: [34, 14, 68], look: [-9, 6.5, -6], stop: 1, fov: 50, near: 1.2 },
    { p: 0.065, pos: [18, 9, 82], look: [-3, 4.5, 6], fov: 52, near: 0.6 },
    { p: 0.12, pos: [-1.6, 1.55, 63], look: [-3.0, 4.0, 18], stop: 1, fov: 56, near: 0.4 },
    { p: 0.19, pos: [0.2, 1.8, 41], look: [0, 4.2, 18], fov: 58, near: 0.3 },
    { p: 0.24, pos: [0, 1.75, 31.2], look: [0, 4.0, 20], stop: 1, fov: 60, near: 0.25 },
    { p: 0.3, pos: [0, 1.7, 25.8], look: [0, 2.6, 17], fov: 62, near: 0.15 },
    { p: 0.355, pos: [0, 1.7, 20.6], look: [-0.4, 2.2, 10], fov: 66, near: 0.12 },
    { p: 0.42, pos: [2.6, 1.75, 13.4], look: [-6, 4.2, -9], stop: 1, fov: 68, near: 0.2 },
    { p: 0.47, pos: [-5.0, 1.75, 9.6], look: [-15, 4.2, -4], fov: 64, near: 0.2 },
    { p: 0.53, pos: [-11.6, 1.75, 5.6], look: [-18.4, 6.6, -14], stop: 1, fov: 60, near: 0.15 },
    { p: 0.575, pos: [-17.6, 1.8, 0.6], look: [-17.6, 4.6, -10], fov: 64, near: 0.12 },
    { p: 0.615, pos: [-17.6, 3.7, -4.6], look: [-17.5, 6.0, -14], fov: 64, near: 0.1 },
    { p: 0.655, pos: [-17.55, 6.3, -10.4], look: [-17.7, 6.0, -16], fov: 64, near: 0.1 },
    { p: 0.69, pos: [-17.75, 6.2, -13.6], look: [-19.4, 5.6, -19], fov: 70, near: 0.08 },
    { p: 0.74, pos: [-18.7, 6.1, -16.9], look: [-20.9, 5.3, -22.6], stop: 1, fov: 72, near: 0.08 },
    { p: 0.79, pos: [-16.7, 6.2, -15.8], look: [-15.7, 6.4, -20], fov: 70, near: 0.08 },
    { p: 0.82, pos: [-15.8, 6.25, -16.4], look: [-15.8, 8.6, -22], fov: 70, near: 0.07 },
    { p: 0.85, pos: [-16.45, 9.0, -20.6], look: [-16.6, 11.7, -25.4], fov: 60, near: 0.06 },
    { p: 0.875, pos: [-16.3, 10.75, -21.5], look: [-17.6, 11.75, -26.6], fov: 64, near: 0.08 },
    { p: 0.9, pos: [-16.9, 12.0, -20.2], look: [-36, 10.6, -22], fov: 62, near: 0.12 },
    { p: 0.92, pos: [-18.2, 12.3, -18.8], look: [-60, 4.8, -2], stop: 1, fov: 60, near: 0.15 },
    { p: 0.94, pos: [-18.5, 12.35, -18.9], look: [-28, 5, 24], fov: 60, near: 0.15 },
    { p: 0.965, pos: [-18.0, 12.4, -18.6], look: [10, 4, 2], fov: 60, near: 0.15 },
    { p: 1, pos: [-15.9, 12.45, -17.05], look: [12.3, 2.2, 3.6], stop: 1, fov: 58, near: 0.15 },
  ];
  const nK = KEYS.length, V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const uOf = mono(KEYS.map((k, i) => [k.p, i / (nK - 1)]), KEYS.map((k) => k.stop));
  const fovOf = mono(KEYS.map((k) => [k.p, k.fov]), KEYS.map(() => 1));
  const nearOf = mono(KEYS.map((k) => [k.p, k.near]), KEYS.map(() => 1));
  const distOf = mono(KEYS.map((k) => [k.p, V(k.look).distanceTo(V(k.pos))]), KEYS.map(() => 1));
  const posC = new THREE.CatmullRomCurve3(KEYS.map((k) => V(k.pos)), false, 'centripetal');
  const lookC = new THREE.CatmullRomCurve3(KEYS.map((k) => V(k.look).sub(V(k.pos)).normalize()), false, 'centripetal');
  const cp = new THREE.Vector3(), cl = new THREE.Vector3(), tmp = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), mLook = new THREE.Matrix4();
  let W = 2, H = 2, aspect = 1.6, quality = 1, slow = 0;
  let p = 0, pT = 0, stepped = false;

  function placeCamera() {
    const u = uOf(p);
    posC.getPoint(u, cp); lookC.getPoint(u, cl).normalize();
    cl.multiplyScalar(distOf(p)).add(cp);
    const lead = 1 - sm(0.02, 0.1, p);
    if (aspect < 1) cl.x -= 30 * lead; // centre the fort on tall screens
    // the film is framed for a 16:10 screen; on tall screens keep the horizontal field and back off outdoors
    const hf = fovOf(p) * Math.PI / 180, out = 1 - sm(0.33, 0.37, p);
    let vf = 2 * Math.atan(Math.tan(hf / 2) / 1.6);
    if (aspect < 1.6) vf = 2 * Math.atan(Math.tan(hf / 2) / Math.max(aspect, 0.62));
    const room = sm(0.695, 0.725, p) * (1 - sm(0.765, 0.8, p));
    camera.fov = clamp(vf * 180 / Math.PI, 20, lerp(64, 78, 1 - out) + (aspect < 1 ? 14 * room : 0));
    if (aspect < 1 && out > 0) { tmp.copy(cp).sub(cl); tmp.y = 0; cp.addScaledVector(tmp, (1 - aspect) * 0.25 * out * (1 - sm(0.2, 0.3, p))); }
    // tall screens: step back towards the door in the tower room so all five cases fit
    if (aspect < 1 && room > 0) { tmp.set(cp.x - PLAN.BC[0], 0, cp.z - PLAN.BC[1]); const r0 = tmp.length(); tmp.multiplyScalar(Math.min(5.3, r0 + 2.2 * (1 - aspect) / 0.5) / r0 - 1); cp.addScaledVector(tmp, room); }
    camera.near = nearOf(p);
    if (aspect > 1.25) camera.setViewOffset(W, H, (html.dir === 'rtl' ? 1 : -1) * W * 0.14 * lead, 0, W, H); else camera.setViewOffset(W, H, 0, H * 0.2 * lead, W, H);
    camera.position.copy(cp);
    mLook.lookAt(cp, cl, UP); camera.quaternion.setFromRotationMatrix(mLook);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    sky.mesh.position.copy(cp);
  }

  /* ---------- light through the film ---------- */
  const col = new THREE.Color(), HAZE = new THREE.Color(0xc4aab8);
  let applied = -1, appliedIn = -1, appliedZone = -1;
  function applyLight() {
    const night = sm(0.76, 0.92, p) * 0.58 + sm(0.92, 1.0, p) * 0.42;
    const inside = sm(0.645, 0.685, p) * (1 - sm(0.86, 0.895, p));
    const gate = sm(0.26, 0.345, p);
    if (Math.abs(night - applied) > 0.001 || Math.abs(inside - appliedIn) > 0.001) {
      applied = night; appliedIn = inside;
      sky.U.uNight.value = night;
      sun.color.copy(tint('sun', night, col)); sun.intensity = sunPower(night);
      hemi.color.copy(tint('hemiS', night, col)); hemi.groundColor.copy(tint('hemiG', night, col));
      hemi.intensity = hemiPower(night) * lerp(1, 0.22, inside);
      scene.fog.color.copy(tint('fog', night, col)); scene.fog.density = fogDensity(night);
      world.hills.material.userData.haze.uHaze.value.copy(col).lerp(HAZE, 0.45).multiplyScalar(lerp(1, 0.75, night));
      scene.environment = inside > 0.5 ? env.room : night < 0.3 ? env.golden : night < 0.8 ? env.dusk : env.night;
      scene.environmentIntensity = lerp(lerp(0.85, 0.5, night), 0.55, inside);
      renderer.toneMappingExposure = lerp(lerp(0.95, 1.12, night), 1.28, inside);
      world.town.windows.uniforms.uNight.value = night;
      world.town.lamps.opacity = sm(0.5, 0.9, night) * 0.95;
      const lantern = sm(0.45, 0.85, night);
      world.glows.forEach((g) => { g.material.opacity = lantern * 0.95; });
      gal.roofLamps.forEach((g) => { g.material.opacity = lerp(0.25, 1, lantern); });
      M.glassLit.emissiveIntensity = lantern * 2.4;
    }
    const zone = p > 0.86 ? 1 : 0;
    if (zone !== appliedZone) { appliedZone = zone; (zone ? LAMP_OUT : LAMP_IN).forEach((L, i) => lights[i].position.set(L[0], L[1], L[2])); }
    const lit = zone ? sm(0.88, 0.97, p) : sm(0.6, 0.66, p);
    (zone ? LAMP_OUT : LAMP_IN).forEach((L, i) => { lights[i].intensity = L[3] * lit; });
    gal.dustU.uGate.value = gate * (1 - sm(0.4, 0.46, p)); gal.dustU.uIn.value = sm(0.6, 0.66, p) * (1 - sm(0.84, 0.88, p));
    gal.beamMat.opacity = 0.16 * (1 - sm(0.8, 0.9, p)) * sm(0.55, 0.62, p);
    world.fort.setDoors(gate * gate * (3 - 2 * gate));
    return gate;
  }

  /* ---------- size ---------- */
  // resizing wipes the canvas: only touch the renderer when the size truly changed, and redraw at once
  let sizeKey = '', ready = false, started = false;
  function resize(drawNow) {
    const r = stage.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
    const pr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2) * quality, key = `${w}x${h}@${pr}`;
    if (key === sizeKey) return false;
    sizeKey = key; W = w; H = h; aspect = W / H;
    renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
    camera.aspect = aspect; dirty = true;
    gal.dustU.uScale.value = renderer.domElement.height;
    if (drawNow && ready && started) draw();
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

  /* ---------- the viewer: lift a piece out of its case ---------- */
  const vScene = new THREE.Scene(); vScene.environment = env.room; vScene.environmentIntensity = 1.1;
  const dimU = { uA: { value: 0 } };
  const dim = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: dimU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'uniform float uA; varying vec2 vUv; void main(){ float d = length((vUv - vec2(.5, .52)) * vec2(1.4, 1.)); gl_FragColor = vec4(vec3(.05,.03,.02), uA * mix(.45, .86, smoothstep(.15, .75, d))); }',
  }));
  dim.frustumCulled = false; dim.renderOrder = -1; vScene.add(dim);
  const key = new THREE.DirectionalLight(0xfff0d8, 2.6), fill = new THREE.DirectionalLight(0xffc890, 0.8), rim = new THREE.DirectionalLight(0xffd7a0, 2.2);
  vScene.add(key, fill, rim, key.target, fill.target, rim.target);
  vScene.add(new THREE.HemisphereLight(0xffe8c8, 0x3a2414, 0.6));
  const view = { open: -1, t: 0, tT: 0, q: new THREE.Quaternion(), yaw: 0.5, pitch: 0.12, yawT: 0.5, pitchT: 0.12, zoom: 1, zoomT: 1, spin: 0, pAt: 0 };
  const vpos = new THREE.Vector3(), vq = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), fwd = new THREE.Vector3(), rgt = new THREE.Vector3(), upv = new THREE.Vector3();
  const caseQ = gal.cases.map((c) => new THREE.Quaternion().setFromAxisAngle(UP, c.ry));
  function viewerFrame(dt, still) {
    if (view.open < 0 && view.t === 0) return false;
    let moving = false;
    const k = still ? 1 : 1 - Math.exp(-dt * 4.2);
    if (Math.abs(view.tT - view.t) > 0.0005) { view.t += (view.tT - view.t) * k; moving = true; } else view.t = view.tT;
    if (Math.abs(view.yawT - view.yaw) > 0.0003 || Math.abs(view.pitchT - view.pitch) > 0.0003) { const k2 = still ? 1 : 1 - Math.exp(-dt * 10); view.yaw += (view.yawT - view.yaw) * k2; view.pitch += (view.pitchT - view.pitch) * k2; moving = true; }
    if (Math.abs(view.zoomT - view.zoom) > 0.0005) { view.zoom += (view.zoomT - view.zoom) * (still ? 1 : 1 - Math.exp(-dt * 8)); moving = true; }
    const c = gal.cases[view.open < 0 ? view.last : view.open];
    if (!c) return moving;
    const art = c.art, g = art.group, e = view.t * view.t * (3 - 2 * view.t);
    // where it floats: in front of the camera, left of the panel on wide screens, above the sheet on phones
    camera.getWorldDirection(fwd); rgt.crossVectors(fwd, UP).normalize(); upv.crossVectors(rgt, fwd).normalize();
    const dist = 1.15, vis = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
    const s = ((aspect > 1.1 ? 0.52 : 0.3) * vis) / art.view * view.zoom;
    vpos.copy(camera.position).addScaledVector(fwd, dist).addScaledVector(rgt, aspect > 1.1 ? -vis * aspect * 0.17 : 0).addScaledVector(upv, aspect > 1.1 ? -art.h * s * 0.5 : vis * 0.21 - art.h * s * 0.5);
    g.position.copy(c.pos).lerp(vpos, e); g.position.y += Math.sin(Math.PI * e) * 0.35;
    g.scale.setScalar(lerp(1, s, e));
    // turn: start from the case, end facing you with your own drag on top
    qa.setFromAxisAngle(UP, Math.atan2(-fwd.x, -fwd.z));
    qb.setFromAxisAngle(UP, view.yaw); vq.setFromAxisAngle(rgt, view.pitch).multiply(qb).multiply(qa);
    g.quaternion.copy(caseQ[gal.cases.indexOf(c)]).slerp(vq, e);
    dimU.uA.value = e;
    key.position.copy(camera.position).addScaledVector(rgt, -1.2).addScaledVector(upv, 1.4); key.target.position.copy(g.position);
    fill.position.copy(camera.position).addScaledVector(rgt, 1.5); fill.target.position.copy(g.position);
    rim.position.copy(g.position).addScaledVector(fwd, 1.2).addScaledVector(upv, 1.0).addScaledVector(rgt, 0.6); rim.target.position.copy(g.position);
    c.halo.material.opacity = 0.22 * (1 - e);
    if (view.open < 0 && view.t < 0.002) { // back in its case
      view.t = 0; scene.add(g); g.position.copy(c.pos); g.quaternion.copy(caseQ[gal.cases.indexOf(c)]); g.scale.setScalar(1); dimU.uA.value = 0; moving = true; HN.emit('viewer', { open: -1 });
    }
    return moving;
  }
  function openCase(i) {
    if (view.open === i) return;
    if (view.open >= 0) { const prev = gal.cases[view.open]; scene.add(prev.art.group); prev.art.group.position.copy(prev.pos); prev.art.group.quaternion.copy(caseQ[view.open]); prev.art.group.scale.setScalar(1); prev.halo.material.opacity = 0.22; view.t = 0; }
    view.open = i; view.last = i; view.tT = 1; view.yaw = view.yawT = 0.55; view.pitch = view.pitchT = 0.12; view.zoom = view.zoomT = 1; view.pAt = pT;
    vScene.add(gal.cases[i].art.group);
    html.classList.add('is-viewing'); HN.emit('viewer', { open: i, id: gal.cases[i].art.id });
    kick();
  }
  function closeCase() {
    if (view.open < 0) return;
    view.open = -1; view.tT = 0; html.classList.remove('is-viewing'); HN.emit('viewer', { open: -2 }); kick();
  }

  /* ---------- pointer ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hitBoxes = gal.cases.map((c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.6, 0.8), new THREE.MeshBasicMaterial()); m.position.set(c.center.x, PLAN.floor + 0.8, c.center.z); m.updateMatrixWorld(); m.userData.i = i; return m; });
  const nearCollection = () => Math.abs(p - HN.chapters[5].p) < 0.03;
  function caseAt(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(hitBoxes, false)[0];
    return h ? h.object.userData.i : -1;
  }
  let drag = null, hoverCase = -1;
  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, yaw: view.yawT, pitch: view.pitchT, t: performance.now(), moved: 0 };
    if (view.open >= 0) { canvas.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (drag && view.open >= 0) {
      drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
      view.yawT = drag.yaw + (e.clientX - drag.x) * 0.009; view.pitchT = clamp(drag.pitch + (e.clientY - drag.y) * 0.006, -1.1, 1.1); kick(); return;
    }
    if (e.pointerType === 'mouse' && nearCollection() && view.open < 0) {
      const i = caseAt(e); if (i !== hoverCase) { hoverCase = i; canvas.style.cursor = i >= 0 ? 'pointer' : ''; HN.emit('casehover', { i }); }
    }
  }, { passive: true });
  const endDrag = (e) => {
    const d = drag; drag = null; stage.classList.remove('is-dragging');
    if (!d || e.type === 'pointercancel') return;
    if (d.moved < 8 && performance.now() - d.t < 600 && view.open < 0 && nearCollection()) { const i = caseAt(e); if (i >= 0) openCase(i); }
  };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('wheel', (e) => { if (view.open < 0) return; e.preventDefault(); view.zoomT = clamp(view.zoomT * Math.exp(-e.deltaY * 0.0012), 0.7, 1.7); kick(); }, { passive: false });

  /* ---------- labels that follow the 3D: case buttons and hotspots ---------- */
  const caseEls = [...document.querySelectorAll('[data-case]')], hotEls = [...document.querySelectorAll('[data-hot]')];
  const pv = new THREE.Vector3(), nv = new THREE.Vector3(), toCam = new THREE.Vector3();
  let chapter = -1;
  function overlay() {
    let best = 0, bd = 9;
    HN.chapters.forEach((c, i) => { const d = Math.abs(c.p - p); if (d < bd) { bd = d; best = i; } });
    if (best !== chapter) { chapter = best; HN.emit('chapter', { index: best, id: HN.chapters[best].id }); }
    stage.style.setProperty('--p', p.toFixed(4));
    const showCases = nearCollection() && view.open < 0 && view.t === 0;
    caseEls.forEach((el, i) => {
      const c = gal.cases[i]; let on = showCases;
      if (on) { pv.copy(c.center).setY(c.top + 0.12).project(camera); on = pv.z < 1 && Math.abs(pv.x) < 0.92 && Math.abs(pv.y) < 0.86; if (on) el.style.transform = `translate3d(${((pv.x * 0.5 + 0.5) * W).toFixed(1)}px,${((-pv.y * 0.5 + 0.5) * H).toFixed(1)}px,0)`; }
      if (el._on !== on) { el._on = on; el.classList.toggle('is-on', on); el.tabIndex = on ? 0 : -1; el.setAttribute('aria-hidden', on ? 'false' : 'true'); }
    });
    const c = view.open >= 0 ? gal.cases[view.open] : null, ready2 = c && view.t > 0.96;
    hotEls.forEach((el, i) => {
      let on = false;
      if (ready2 && c.art.hot[i]) {
        const h = c.art.hot[i], g = c.art.group;
        pv.copy(h.p).applyMatrix4(g.matrixWorld); nv.copy(h.n).normalize().applyQuaternion(g.quaternion);
        toCam.copy(camera.position).sub(pv).normalize();
        const facing = nv.dot(toCam);
        pv.project(camera);
        on = facing > -0.15;
        el.style.transform = `translate3d(${((pv.x * 0.5 + 0.5) * W).toFixed(1)}px,${((-pv.y * 0.5 + 0.5) * H).toFixed(1)}px,0)`;
        el.classList.toggle('is-back', facing < 0.25);
      }
      if (el._on !== on) { el._on = on; el.classList.toggle('is-on', on); el.tabIndex = on ? 0 : -1; el.setAttribute('aria-hidden', on ? 'false' : 'true'); }
    });
  }

  /* ---------- loop ---------- */
  let raf = 0, last = 0, visible = true, time = 0, shadowGate = -1;
  function draw() {
    placeCamera();
    const gate = applyLight();
    if (Math.abs(gate - shadowGate) > 0.0005 || shadowGate < 0) { shadowGate = gate; renderer.shadowMap.needsUpdate = true; }
    scene.updateMatrixWorld();
    overlay();
    renderer.clear();
    renderer.render(scene, camera);
    if (view.open >= 0 || view.t > 0) { renderer.clearDepth(); renderer.render(vScene, camera); }
  }
  function frame(t) {
    raf = 0;
    const real = (t - last) / 1000 || 0.016, dt = Math.min(0.1, real); last = t;
    const still = reduceQ.matches || fixedP !== null;
    let moving = false;
    if (Math.abs(pT - p) > 0.00004) { p = still ? pT : p + (pT - p) * (1 - Math.exp(-Math.min(real, 1) * 3.2)); moving = true; } else p = pT;
    if (view.open >= 0 && Math.abs(pT - view.pAt) > 0.02) closeCase();
    if (!still) { time += dt; gal.dustU.uTime.value = time; }
    if (viewerFrame(dt, still)) moving = true;
    // lanterns breathe a little
    if (!still) { const f = 1 + Math.sin(time * 7.3) * 0.03 + Math.sin(time * 13.1) * 0.02; gal.lamps.forEach((g) => { g.scale.setScalar(1.5 * f); }); }
    if (moving && !still && quality > 0.6) { slow = real > 0.05 ? slow + 1 : Math.max(0, slow - 1); if (slow > 30) { slow = 0; quality = quality > 0.9 ? 0.75 : 0.6; resize(); } }
    const ambient = !still && (gal.dustU.uIn.value > 0.01 || gal.dustU.uGate.value > 0.01 || p > 0.6);
    if (moving || dirty || ambient) {
      draw(); dirty = false;
      if (!started) { started = true; html.classList.add('gl-on'); HN.gl = true; HN.emit('gl', true); }
    }
    if (visible && !document.hidden && (moving || dirty || ambient)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '80px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  reduceQ.addEventListener('change', () => { setStepped(reduceQ.matches); kick(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('context lost'); });

  HN.film = {
    p: () => p,
    setP(v, jump) { pT = clamp(v, 0, 1); if (jump) { p = pT; dirty = true; } kick(); },
    go(i) {
      const c = HN.chapters[clamp(i, 0, HN.chapters.length - 1)];
      if (stepped || fixedP !== null) { pT = p = c.p; dirty = true; kick(); } else {
        const r = film.getBoundingClientRect(), span = r.height - innerHeight;
        scrollTo({ top: scrollY + r.top + c.p * span + (c.p >= 1 ? 0 : 1), behavior: reduceQ.matches ? 'auto' : 'smooth' });
      }
    },
    open: openCase, close: closeCase,
    turn(dx, dy) { if (view.open < 0) return; view.yawT += dx; view.pitchT = clamp(view.pitchT + dy, -1.1, 1.1); kick(); },
    zoom(k) { if (view.open < 0) return; view.zoomT = clamp(view.zoomT * k, 0.7, 1.7); kick(); },
    render: () => { dirty = true; kick(); },
  };

  if (fixedP !== null) { pT = p = fixedP; html.classList.add('film-fixed'); }
  setStepped(reduceQ.matches);
  if (stepped && fixedP === null) pT = p = 0;
  placeCamera(); applyLight();
  renderer.shadowMap.needsUpdate = true;
  try { renderer.compile(scene, camera); } catch (_) { /* optional */ }
  if (qs.has('dbg')) HN._d = { scene, sun, hemi, renderer, camera, THREE, world, gal, lights, vScene };
  readScroll(); if (!stepped && fixedP === null) p = pT;
  ready = true; kick();
}

if (qs.has('nogl')) fail();
else {
  try { init(); } catch (e) { fail(e); }
}
