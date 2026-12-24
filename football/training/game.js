import * as T from '../../evermile/vendor/three.module.js';
import { Training } from './sim.js';
import { buildScene, CONTACT } from './scene.js';
import { loadAthlete } from './athlete.js';
const $ = s => document.querySelector(s), touch = matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search), low = touch;
const canvas = $('#pitch'), renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; let ratio = Math.min(devicePixelRatio, low ? 1.75 : 2);
const sim = new Training(await (await fetch(new URL('./assets/motion.json', import.meta.url))).json()), P = sim.player, W = await buildScene(renderer, low), A = await loadAthlete(P, renderer); W.S.add(A.g);
const cam = new T.PerspectiveCamera(30, 1, 0.08, 400), VIEWS = ['Broadcast', 'Close follow', 'Side'];
const st = { view: 0, yaw: 0, look: new T.Vector3(), pos: new T.Vector3(), snap: true, slow: false, paused: false, shake: 0 };
if (touch) document.documentElement.classList.add('touch');
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
// ---- cameras
const want = new T.Vector3(), aim = new T.Vector3(), damp = (r, dt) => 1 - Math.exp(-r * dt);
function camera(dt) {
  const p = P.p, b = sim.ball.p, tall = cam.aspect < 0.8, s = P.speed; let fov, k = 5;
  if (st.view === 0) { const bx = T.MathUtils.clamp(b.x, p.x - 7, p.x + 7), bz = T.MathUtils.clamp(b.z, p.z - 9, p.z + 9); aim.set((p.x * 2 + bx) / 3, 0.6, (p.z * 2 + bz) / 3); aim.z += 1.2; aim.y = 0.95; want.set(aim.x * 0.55 - 19, 6.2, aim.z * 0.9); fov = tall ? 27 : innerHeight < 480 ? 18 : 22; k = 3.2; st.yaw = Math.PI / 2; }
  else if (st.view === 1) { const mv = s > 0.6, e = Math.atan2(Math.sin(P.h - st.yaw), Math.cos(P.h - st.yaw)); if (sim.kicking) k = 6; st.yaw += e * damp(mv ? (Math.abs(e) > 2.2 ? 0.5 : 1.5) : 0.6, dt); const d = tall ? 4.6 : 3.9; want.set(p.x - Math.sin(st.yaw) * d, 1.75, p.z - Math.cos(st.yaw) * d); aim.set(p.x + Math.sin(st.yaw) * 1.2, 0.95, p.z + Math.cos(st.yaw) * 1.2); fov = tall ? 52 : 44; k = 9; }
  else { st.yaw = Math.PI / 2; aim.set(p.x, 0.86, p.z + P.v.z * 0.08); want.set(p.x - 6.2, 1.05, p.z + P.v.z * 0.08); fov = tall ? 40 : 25; k = 10; }
  if (st.snap) { st.pos.copy(want); st.look.copy(aim); st.snap = false; } else { st.pos.lerp(want, damp(k, dt)); st.look.lerp(aim, damp(k * 1.25, dt)); }
  if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); } cam.position.copy(st.pos); cam.lookAt(st.look);
}
function setView(i) { st.view = (i + 3) % 3; if (st.view === 1) st.yaw = P.h; st.snap = true; $('#view').textContent = VIEWS[st.view]; }
function reset() { sim.reset(); st.snap = true; if (st.view === 1) st.yaw = 0; say('Reset'); }
// ---- input
const keys = new Set(), stick = { id: null, x: 0, y: 0 }, held = { pass: false, shoot: false, sprint: false };
const MAP = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', ShiftLeft: 'sprint', ShiftRight: 'sprint', KeyJ: 'pass', KeyK: 'shoot', KeyQ: 'walk' };
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (MAP[e.code]) { keys.add(e.code); e.preventDefault(); } else if (e.repeat) return; else if (e.code === 'KeyC') setView(st.view + 1); else if (e.code === 'KeyR') reset(); else if (e.code === 'KeyM') slow(); hint(); });
addEventListener('keyup', e => keys.delete(e.code)); const clear = () => { keys.clear(); held.pass = held.shoot = held.sprint = false; stick.id = null; stick.x = stick.y = 0; knob(); }; addEventListener('blur', clear); document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
const on = n => { for (const c of keys) if (MAP[c] === n) return true; return false; };
function input() {
  let r = (on('right') ? 1 : 0) - (on('left') ? 1 : 0), f = (on('up') ? 1 : 0) - (on('down') ? 1 : 0), analog = false; if (stick.id !== null) { r = stick.x; f = -stick.y; analog = true; }
  const l = Math.hypot(r, f); if (l > 1) { r /= l; f /= l; } const s = Math.sin(st.yaw), c = Math.cos(st.yaw); return { x: f * s - r * c, z: f * c + r * s, analog, sprint: on('sprint') || held.sprint, walk: on('walk'), pass: on('pass') || held.pass, shoot: on('shoot') || held.shoot };
}
const pad = $('#stick'), nub = $('#nub'); function knob() { nub.style.transform = `translate(${stick.x * 38}px,${stick.y * 38}px)`; }
const mv = e => { const q = pad.getBoundingClientRect(), m = q.width * 0.36; let x = (e.clientX - q.left - q.width / 2) / m, y = (e.clientY - q.top - q.height / 2) / m; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; knob(); };
pad.addEventListener('pointerdown', e => { if (stick.id !== null) return; stick.id = e.pointerId; try { pad.setPointerCapture(e.pointerId); } catch {} mv(e); hint(); e.preventDefault(); }); pad.addEventListener('pointermove', e => { if (e.pointerId === stick.id) mv(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; knob(); } });
for (const b of document.querySelectorAll('[data-hold]')) { const k = b.dataset.hold; b.addEventListener('pointerdown', e => { held[k] = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch {} hint(); e.preventDefault(); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, () => { held[k] = false; b.classList.remove('on'); }); }
$('#cam').onclick = () => setView(st.view + 1); $('#reset').onclick = reset; $('#slow').onclick = slow; for (const b of document.querySelectorAll('button')) b.addEventListener('click', () => b.blur()); for (const n of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(n, e => e.preventDefault()); document.addEventListener('touchmove', e => { if (!e.target.closest('dialog')) e.preventDefault(); }, { passive: false });
$('#info').onclick = () => $('#credits').showModal(); $('#credits').addEventListener('click', e => { if (e.target === $('#credits')) $('#credits').close(); });
function slow() { st.slow = !st.slow; $('#slow').setAttribute('aria-pressed', st.slow); }
function hint() { const h = $('#keys'); if (!h.dataset.t) { h.dataset.t = 1; setTimeout(() => h.classList.add('gone'), 9000); } }
let sayT = 0; function say(t) { const e = $('#say'); e.textContent = t; e.classList.add('on'); sayT = 1.6; }
// ---- frame
const tip = new T.Vector3();
function sync(dt) {
  A.update(); const b = sim.ball; W.ball.position.copy(b.p); W.ball.quaternion.copy(b.q); let i = 0; for (const s of 'lr') { const f = P.foot[s]; CONTACT.feet.value[i++].set(f.tip.x, Math.max(0, f.tip.y - 0.02), f.tip.z, 1); CONTACT.feet.value[i++].set(f.heel.x, Math.max(0, f.heel.y - 0.045), f.heel.z, 1); }
  CONTACT.ballS.value.set(b.p.x, b.p.y, b.p.z, 1); CONTACT.bodyS.value.set(P.gp[0].x, 0, P.gp[0].z, 1); CONTACT.time.value += dt; CONTACT.focus.value.set(P.p.x, P.p.z); W.setSun(P.p); sim.constructor && W.hits.forEach((m, k) => m.emissiveIntensity = Math.max(0, HIT[k].lit) * 0.9);
  W.blades.visible = cam.position.distanceTo(P.p) < 13;
  const n = W.net.value, k = b.goal ? Math.min(0.45, (b.net || 0) + 0.02) : 0; if (b.goal) { n.x = b.p.x; n.y = b.p.y; } n.w += (k - n.w) * damp(k > n.w ? 30 : 5, dt);
}
import { TARGETS as HIT } from './sim.js';
const meter = $('#power'), fill = $('#power i');
function advance(dt) {
  sim.step(dt, input()); for (const e of sim.events) { if (e.type === 'goal') say('Goal'); else if (e.type === 'target') say('Target'); else if (e.type === 'post') say('Off the frame'); } sync(dt); camera(dt);
  meter.classList.toggle('on', sim.held); fill.style.transform = `scaleX(${sim.charge})`; if (sayT > 0 && (sayT -= dt) <= 0) $('#say').classList.remove('on'); $('#score').textContent = ['goal', 'target'].map((n) => `${sim.score[n + 's']} ${n}${sim.score[n + 's'] === 1 ? '' : 's'}`).join(' · ');
}
let last = 0, slowT = 0, frames = 0; function frame(t) { requestAnimationFrame(frame); if (window.__manual) return; const raw = Math.min(0.05, (t - last) / 1000 || 0); last = t; advance(raw * (st.slow ? 0.25 : 1)); renderer.render(W.S, cam);
  if (raw > 0.024 && ++frames && frames > 90 && ratio > 1) { ratio = Math.max(1, ratio - 0.25); frames = 0; resize(); } }
setView(0); sync(0.001); camera(0.016); renderer.render(W.S, cam); $('#load').classList.add('gone'); document.documentElement.dataset.ready = 1; requestAnimationFrame(frame);
// Used by the automated checks to step and photograph exact frames.
window.__pitch = { sim, P, st, cam, renderer, W, A, advance, setView, reset, VIEWS, draw() { renderer.render(W.S, cam); }, advanceSync() { sync(1 / 60); }, cameraNow() { st.snap = true; camera(0.016); }, look(p, a, fov) { cam.position.set(...p); cam.lookAt(...a); cam.fov = fov || 30; cam.updateProjectionMatrix(); renderer.render(W.S, cam); } };
