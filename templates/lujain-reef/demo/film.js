// Lujain Reef: the scroll film. One camera move from golden hour above the island, down to the dive boat,
// through the surface, along the reef and into the glass dome, where you pick the table you will dine at.
import { THREE, clamp, lerp, sm, ease, WU } from '/templates/lujain-reef/demo/kit.js';
import { buildWorld, KEYS, PLAN_P, D, F, R } from '/templates/lujain-reef/demo/world.js';
import { buildReef } from '/templates/lujain-reef/demo/reef.js';

const LR = window.LR, html = document.documentElement;
const film = document.getElementById('film'), stage = document.getElementById('stage'), canvas = document.getElementById('film-canvas');
const qs = new URLSearchParams(location.search);
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');

function fail(why) {
  if (why) console.warn('Lujain Reef: 3D unavailable, showing the illustrated film.', why);
  html.classList.remove('gl-on'); html.classList.add('no-gl'); LR.gl = false; LR.emit('gl', false);
}

// monotone cubic through [x, y] points; flat[i] makes the curve rest at that point
function mono(pts, flat) {
  const n = pts.length, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n; i++) if (flat[i]) m[i] = 0;
  for (let i = 0; i < n - 1; i++) { if (d[i] === 0) continue; const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b; if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; } }
  return (x) => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
// Catmull-Rom through four points (phantom ends), no allocations
const _cr = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
function cr4(P, s, out) {
  const seg = Math.min(2, Math.floor(s * 3)), t = s * 3 - seg;
  const p1 = P[seg], p2 = P[seg + 1];
  const p0 = seg === 0 ? _cr[0].copy(p1).multiplyScalar(2).sub(p2) : P[seg - 1];
  const p3 = seg === 2 ? _cr[1].copy(p2).multiplyScalar(2).sub(p1) : P[seg + 2];
  const t2 = t * t, t3 = t2 * t;
  out.set(0, 0, 0)
    .addScaledVector(p0, -0.5 * t3 + t2 - 0.5 * t)
    .addScaledVector(p1, 1.5 * t3 - 2.5 * t2 + 1)
    .addScaledVector(p2, -1.5 * t3 + 2 * t2 + 0.5 * t)
    .addScaledVector(p3, 0.5 * t3 - 0.5 * t2);
  return out;
}

function init() {
  const phone = Math.min(innerWidth, innerHeight) < 600 || (matchMedia('(pointer: coarse)').matches && innerWidth < 1100);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('WebGL2 needed');
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.98;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;

  const world = buildWorld({ renderer, phone });
  const reef = buildReef({ scene: world.scene, world, phone });
  const { scene, TABLES } = world;
  const camera = new THREE.PerspectiveCamera(40, 1.6, 0.1, 12000);

  /* ---------- camera path ---------- */
  let W = 2, H = 2, aspect = 1.6, quality = 1, slow = 0;
  const plan = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 40 };
  function planPose() {
    if (aspect >= 1.05) { plan.pos.set(D.x, F + 13.4, D.z + 14.2); plan.look.set(D.x, F + 0.6, D.z + 0.6); plan.fov = 40; }
    else {
      const dist = 13.2, hf = 2 * Math.atan(7.6 / dist);
      plan.pos.set(D.x, F + dist * 0.97, D.z + dist * 0.24); plan.look.set(D.x, F, D.z - 0.3);
      plan.fov = clamp(2 * Math.atan(Math.tan(hf / 2) / aspect) * 180 / Math.PI, 40, 96);
    }
  }
  let posC, lookC, fovOf, uOf;
  function buildPath() {
    planPose();
    const keys = KEYS.concat([[PLAN_P, plan.pos.toArray(), plan.look.toArray(), plan.fov, 1]]);
    const n = keys.length;
    uOf = mono(keys.map((k, i) => [k[0], i / (n - 1)]), keys.map((k) => k[4]));
    fovOf = mono(keys.map((k, i) => [i / (n - 1), k[3]]), keys.map(() => 0));
    posC = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k[1])), false, 'centripetal');
    lookC = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k[2])), false, 'centripetal');
  }
  // tall screens: widen the view in the open-air part so the island still reads
  const fitFov = (f, airy) => (aspect >= 1.45 ? f : 2 * Math.atan(Math.tan(f * Math.PI / 360) * Math.pow(1.45 / Math.max(aspect, 0.42), airy ? 0.7 : 0.5)) * 180 / Math.PI);

  // seat path: plan view -> above the chosen pane -> through it -> the chair
  const SP = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], SL = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const seatPos = new THREE.Vector3(), seatLook = new THREE.Vector3();
  function seatPose(phi, dip) {
    const c = Math.cos(phi), s = Math.sin(phi), r = lerp(5.25 - 0.66, 3.0, dip);
    seatPos.set(D.x + c * r, F + lerp(1.28, 1.72, dip), D.z + s * r);
    seatLook.set(D.x + c * (r + 12), F + lerp(1.0, 1.3, dip), D.z + s * (r + 12));
  }
  function seatPath(phi) {
    const c = Math.cos(phi), s = Math.sin(phi);
    SP[0].copy(plan.pos); SL[0].copy(plan.look);
    SP[1].set(D.x + c * 2.4, F + 8.7, D.z + s * 2.4); SL[1].set(D.x + c * 5.2, F + 0.7, D.z + s * 5.2);
    SP[2].set(D.x + c * 3.4, F + 3.1, D.z + s * 3.4); SL[2].set(D.x + c * 9, F + 0.9, D.z + s * 9);
    seatPose(phi, 0); SP[3].copy(seatPos); SL[3].copy(seatLook);
  }

  const S = { p: 0, pT: 0, seat: 0, focus: 0, focusOn: false, phi: TABLES[LR.state.table].a, phiT: TABLES[LR.state.table].a, swap: null, dip: 0, t: 8, inset: 0, insetT: 0, insetY: 0, insetYT: 0 };
  const cp = new THREE.Vector3(), cl = new THREE.Vector3(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  let fov = 40;
  function placeCamera() {
    const p = S.p;
    const u = uOf(Math.min(p, PLAN_P));
    posC.getPoint(u, cp); lookC.getPoint(u, cl); fov = fovOf(u);
    // the island part of the film pulls back on tall screens so the resort stays in frame
    const air = 1 - sm(0.27, 0.34, p);
    fov = lerp(fitFov(fov, false), fitFov(fov, true), air);
    if (aspect < 1 && air > 0) { tmp.copy(cp).sub(cl).multiplyScalar(1 + air * (1 - aspect) * 0.25); cp.copy(cl).add(tmp); }
    // after the plan view, sit down at the chosen table
    const sAmt = Math.max(ease(sm(PLAN_P + 0.02, 0.985, p)), S.focus);
    S.seat = sAmt;
    if (sAmt > 0) {
      seatPath(S.phi);
      const ss = sAmt;
      cr4(SP, ss, tmp); cr4(SL, ss, tmp2);
      // blend in from the scroll pose so a mid-film tap never jumps
      const k = p >= PLAN_P - 0.004 ? 1 : sm(0, 0.25, ss);
      cp.lerp(tmp, k); cl.lerp(tmp2, k);
      const sf = aspect < 1.05 ? 64 : 56;
      fov = lerp(fov, sf, ease(sm(0.35, 1, ss)));
      if (S.dip > 0 && ss > 0.98) { seatPose(S.phi, S.dip); cp.copy(seatPos); cl.copy(seatLook); }
    }
    camera.position.copy(cp); camera.lookAt(cl);
    camera.fov = fov; camera.aspect = aspect;
    const y = cp.y;
    camera.near = y > 0 ? clamp(0.05 + y * 0.012, 0.05, 2.0) : 0.05;
    camera.far = y > 0 ? 12000 : 700;
    const shift = S.inset * (1 - sAmt), shiftY = S.insetY * (1 - sAmt);
    if (Math.abs(shift) > 0.5 || Math.abs(shiftY) > 0.5) camera.setViewOffset(W, H, shift, shiftY, W, H); else if (camera.view && camera.view.enabled) camera.clearViewOffset();
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  /* ---------- size: only touch the canvas when its size really changes ---------- */
  let sizeKey = '', ready = false;
  function resize(drawNow) {
    const r = stage.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
    const pr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2) * quality, key = `${w}x${h}@${pr}`;
    if (key === sizeKey) return false;
    const newAspect = w / h;
    sizeKey = key; W = w; H = h;
    if (Math.abs(newAspect - aspect) > 0.001 || !posC) { aspect = newAspect; buildPath(); }
    renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
    reef.shaftU.uPx.value = H * pr / (2 * Math.tan(fov * Math.PI / 360));
    if (drawNow && ready) { step(0, true); }
    return true;
  }
  const onResize = () => { if (resize(true) && ready) kick(); };
  new ResizeObserver(onResize).observe(stage);
  addEventListener('resize', onResize);
  resize();

  /* ---------- scroll ---------- */
  const fixedP = qs.has('p') ? clamp(parseFloat(qs.get('p')) || 0) : null;
  let stepped = false;
  function readScroll() {
    if (stepped || fixedP !== null) return;
    const r = film.getBoundingClientRect(), span = r.height - stage.offsetHeight;
    S.pT = span > 4 ? clamp(-r.top / span) : 0;
  }
  addEventListener('scroll', () => { readScroll(); kick(); }, { passive: true });
  function setStepped(on) { stepped = on; if (!on) readScroll(); kick(); }

  /* ---------- tables ---------- */
  let hover = -1;
  function selectTable(i, sit) {
    const T = TABLES[i]; if (!T) return;
    if (Math.abs(nearAngle(S.phiT, T.a) - S.phiT) > 1e-4) {
      // already seated: glide round the inner ring to the new table instead of cutting through chairs
      if (S.seat > 0.9 && !still()) S.swap = { from: S.phi, to: nearAngle(S.phi, T.a), t: 0 };
      else { S.phi = T.a; S.swap = null; }
      S.phiT = T.a;
    }
    if (sit) S.focusOn = true;
    dirty = true; kick();
  }
  const nearAngle = (from, to) => { let d = to - from; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return from + d; };
  document.addEventListener('lr:state', (e) => {
    const d = e.detail || {};
    if ('table' in d) selectTable(LR.state.table, !!d.sit);
    if (d.stand) { S.focusOn = false; }
    dirty = true; kick();
  });
  const rc = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const planOn = () => S.p > 0.785 && S.p < 0.93 && S.seat < 0.25;
  function tableAt(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    rc.setFromCamera(ndc, camera);
    return world.pickTable(rc.ray.origin, rc.ray.direction);
  }
  let down = null;
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !planOn()) { if (hover !== -1) { hover = -1; canvas.style.cursor = ''; LR.emit('hover', { table: -1 }); dirty = true; kick(); } return; }
    const i = tableAt(e);
    if (i !== hover) { hover = i; canvas.style.cursor = i >= 0 ? 'pointer' : ''; const r = stage.getBoundingClientRect(); LR.emit('hover', { table: i, x: e.clientX - r.left, y: e.clientY - r.top }); dirty = true; kick(); }
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => { if (hover !== -1) { hover = -1; LR.emit('hover', { table: -1 }); dirty = true; kick(); } });
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
  canvas.addEventListener('pointerup', (e) => {
    if (!down) return; const ok = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 10 && performance.now() - down.t < 700; down = null;
    if (!ok || !planOn()) return;
    const i = tableAt(e);
    if (i >= 0) LR.set({ table: i, sit: true });
  });

  /* ---------- loop ---------- */
  let raf = 0, last = 0, visible = true, dirty = true, started = false, chapter = -1, region = '', seatedWas = false, depthWas = 1e9;
  const still = () => reduceQ.matches || fixedP !== null;
  function step(real, force) {
    const calm = still(), dt = Math.min(0.1, real);
    let moving = false;
    if (Math.abs(S.pT - S.p) > 0.00002) { S.p = calm ? S.pT : S.p + (S.pT - S.p) * (1 - Math.exp(-Math.min(real, 1) * 3.4)); moving = true; } else S.p = S.pT;
    // release a tapped seat once the visitor scrolls back up
    if (S.focusOn && S.p < 0.75) { S.focusOn = false; }
    const fT = S.focusOn ? 1 : 0;
    if (S.focus !== fT) { S.focus = calm ? fT : clamp(S.focus + Math.sign(fT - S.focus) * dt / 2.4); moving = true; }
    if (S.swap) {
      S.swap.t = calm ? 1 : Math.min(1, S.swap.t + dt / 2.2);
      const u = S.swap.t; S.phi = lerp(S.swap.from, S.swap.to, ease(sm(0.28, 0.72, u))); S.dip = Math.pow(Math.sin(Math.PI * u), 0.6);
      if (u >= 1) { S.swap = null; S.phi = S.phiT; S.dip = 0; }
      moving = true;
    }
    const ins = S.insetT, insY = S.insetYT;
    if (Math.abs(ins - S.inset) > 0.4) { S.inset = calm ? ins : S.inset + (ins - S.inset) * (1 - Math.exp(-dt * 5)); moving = true; } else S.inset = ins;
    if (Math.abs(insY - S.insetY) > 0.4) { S.insetY = calm ? insY : S.insetY + (insY - S.insetY) * (1 - Math.exp(-dt * 5)); moving = true; } else S.insetY = insY;
    if (!calm) S.t += dt;
    WU.uTime.value = S.t;
    placeCamera();
    WU.uCam.value.copy(camera.position);
    const y = camera.position.y, under = sm(0.1, -0.5, y);
    const reg = y > 0 ? 'above' : 'below';
    if (reg !== region) { region = reg; world.setRegion(reg); world.water.renderOrder = y > 0 ? 20 : -20; }
    reef.shaftU.uOn.value = under;
    world.sky.position.copy(camera.position);
    world.water.position.set(camera.position.x, 0, camera.position.z);
    world.hemi.intensity = lerp(1.05, 0.7, under);
    // the plan view: the glass turns to an x-ray and the tables light up
    const xr = sm(0.75, 0.8, S.p) * (1 - sm(0.15, 0.55, S.seat));
    world.glassU.uX.value = xr;
    world.dome.userData.frame.material.opacity = 1;
    WU.uDensity.value = lerp(1, 0.55, xr);
    world.setMarks(hover, LR.state.table, sm(0.76, 0.8, S.p) * (1 - sm(0.05, 0.4, S.seat)));
    world.hideChairOf(S.seat > 0.35 ? LR.state.table : -1);
    for (const f of world.anim) f(S.t, dt, S.p);
    // chapter for the page
    let best = 0, bd = 9; LR.chapters.forEach((c, i) => { const d = Math.abs(c.p - S.p); if (d < bd) { bd = d; best = i; } });
    if (best !== chapter) { chapter = best; LR.emit('chapter', { index: best, id: LR.chapters[best].id }); }
    stage.style.setProperty('--p', S.p.toFixed(4));
    html.classList.toggle('film-under', y < 0);
    const dm = Math.round(y); if (dm !== depthWas) { depthWas = dm; LR.emit('depth', { y }); }
    const seatedNow = S.seat > 0.92;
    if (seatedNow !== seatedWas) { seatedWas = seatedNow; html.classList.toggle('film-seated', seatedNow); LR.emit('seated', { on: seatedNow }); }
    if (moving && !calm && quality > 0.6) { slow = real > 0.05 ? slow + 1 : Math.max(0, slow - 1); if (slow > 30) { slow = 0; quality = quality > 0.9 ? 0.75 : 0.6; resize(); } }
    renderer.render(scene, camera); dirty = false;
    if (!started) { started = true; html.classList.add('gl-on'); LR.gl = true; LR.emit('gl', true); }
    return moving || !calm;
  }
  function frame(t) {
    raf = 0;
    const real = (t - last) / 1000 || 0.016; last = t;
    const more = step(real, false);
    if (visible && !document.hidden && (more || dirty)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { rootMargin: '80px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  reduceQ.addEventListener('change', () => setStepped(reduceQ.matches));
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('context lost'); });

  LR.film = {
    p: () => S.p,
    setP(v, jump) { S.pT = clamp(v); if (jump) S.p = S.pT; dirty = true; kick(); },
    go(i) {
      const c = LR.chapters[clamp(i, 0, LR.chapters.length - 1)];
      if (stepped || fixedP !== null) { S.pT = S.p = c.p; dirty = true; kick(); return; }
      const r = film.getBoundingClientRect(), span = r.height - stage.offsetHeight;
      scrollTo({ top: scrollY + r.top + c.p * span + (c.p >= 1 ? 0 : 1), behavior: reduceQ.matches ? 'auto' : 'smooth' });
    },
    setInset(px, py) { S.insetT = px || 0; S.insetYT = py || 0; kick(); },
    render: () => { dirty = true; kick(); },
    get seated() { return S.seat; },
  };

  if (fixedP !== null) { S.pT = S.p = fixedP; html.classList.add('film-fixed'); }
  setStepped(reduceQ.matches);
  if (stepped && fixedP === null) S.pT = S.p = 0;
  readScroll(); if (!stepped && fixedP === null) S.p = S.pT;
  if (qs.has('dbg')) LR._d = { THREE, scene, camera, renderer, world, reef, S, placeCamera };
  if (qs.has('seat')) { const i = parseInt(qs.get('seat'), 10); if (TABLES[i]) { LR.state.table = i; S.phi = S.phiT = TABLES[i].a; } }
  if (qs.has('focus')) { S.focusOn = true; S.focus = 1; }
  try { renderer.compile(scene, camera); } catch (_) { /* optional */ }
  ready = true;
  step(0.016, true);
  kick();
}

if (qs.has('nogl')) fail();
else {
  try { init(); } catch (e) { fail(e); }
}
