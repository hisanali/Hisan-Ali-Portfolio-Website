import * as K from './kit.js';
import { Mesh, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, RingGeometry, Scene, TorusGeometry, Vector3 } from 'three';
import { Lens, makeLight, makeRenderer, PHONE } from './gfx.js';
import { buildDesk, canvasTex } from './desk.js';
import { bolt, Truck } from './truck.js';
import { Crawler } from './physics.js';
import { DESK, dist } from './world.js';
import { Input } from './input.js';

const $ = id => document.getElementById(id), canvas = $('view'), Q = new URLSearchParams(location.search), DEV = Q.has('dev'), { min, max, abs, exp, sin, cos, atan2, hypot, PI } = Math, clamp = (v, a, b) => min(b, max(a, v));
const fail = t => { $('load').hidden = true; $('fatal').hidden = false; $('fatal-t').textContent = t; };
let renderer; try { renderer = makeRenderer(canvas); } catch { fail('Deskride needs WebGL 2. Try a current browser with hardware acceleration switched on.'); throw new Error('webgl'); }
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail('The graphics were interrupted. Reload to carry on.'); });

const scene = new Scene(), cam = new PerspectiveCamera(34, 1, 0.6, 700), lens = new Lens(), light = makeLight(scene, renderer), desk = buildDesk(scene, renderer), phys = new Crawler(), truck = new Truck(scene, phys);
light.sun.shadow.autoUpdate = true;

// ---------------------------------------------------------------- picture size: starts sharp, gives way if frames run slow
let scale = 1; const MAXPR = PHONE ? 2 : 2;
function size() { const w = innerWidth, h = innerHeight, area = Math.sqrt((PHONE ? 1.5e6 : 3.7e6) / (w * h)), pr = min(devicePixelRatio || 1, MAXPR, area) * scale; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); lens.size(max(2, Math.floor(w * pr)), max(2, Math.floor(h * pr)), 4); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();

// ---------------------------------------------------------------- cameras
const MODES = ['Chase', 'Tyre', 'Orbit'], c = { mode: 0, yaw: 0, pitch: 0, zoom: 1, ox: 0, oy: 0, drag: 0, pos: new Vector3(), at: new Vector3(), head: 0, snap: true, orbit: 2.35, orbitP: 0.2 };
const A = new Vector3(), B = new Vector3(), D = new Vector3(), P = new Vector3();
function aimCamera(dt) {
  const p = phys.ch.p, wide = cam.aspect < 0.8 ? 1.45 : cam.aspect < 1.2 ? 1.2 : 1, up = clamp(phys.up(), 0, 1), k = r => c.snap ? 1 : 1 - exp(-dt * r); let y = phys.yaw(), d = ((y - c.head) % (2 * PI) + 3 * PI) % (2 * PI) - PI; if (abs(phys.ch.R[3]) < 0.93 && up > 0.05) c.head += d * k(3.4);
  if (!c.drag && c.mode === 0) { c.ox *= 1 - k(1.6) * (abs(phys.speed()) > 3 ? 1 : 0); c.oy *= 1 - k(1.6) * (abs(phys.speed()) > 3 ? 1 : 0); }
  let fov = 34, focus;
  if (c.mode === 0) { const a = c.head + PI + 0.3 + c.ox, e = clamp(0.2 + c.oy, 0.03, 1.3), r = 33 * c.zoom * wide; A.set(p[0], p[1] + 0.8, p[2]); D.set(cos(a) * cos(e), sin(e), -sin(a) * cos(e)); B.copy(A).addScaledVector(D, r); A.y -= 1.5; A.addScaledVector(P.set(cos(c.head), 0, -sin(c.head)), 3.4); }
  else if (c.mode === 1) { // low beside the front wheel, close enough to watch the coil work
    const a = c.head + 0.62 + c.ox, e = clamp(0.07 + c.oy, -0.02, 1.2), r = 15.5 * c.zoom * wide, w = phys.wheels[0].c; fov = 36; A.set(w[0], w[1] + 1.0, w[2]).lerp(P.set(...p), 0.3); D.set(cos(a) * cos(e), sin(e), -sin(a) * cos(e)); B.copy(A).addScaledVector(D, r); }
  else { const a = c.orbit + c.ox, e = clamp(c.orbitP + c.oy, 0.02, 1.45), r = 31 * c.zoom * wide; A.set(p[0], p[1] + 0.4, p[2]); D.set(cos(a) * cos(e), sin(e), -sin(a) * cos(e)); B.copy(A).addScaledVector(D, r); }
  // keep the lens out of props and above the desk
  if (B.x > DESK.x0 - 3 && B.x < DESK.x1 + 3 && B.z > DESK.z0 - 3 && B.z < DESK.z1 + 3) for (let i = 0; i < 12; i++) { const s = dist(B.x, B.y, B.z); if (s >= 1.25) break; B.y += 1.27 - s; } else if (B.y < 1.2) B.y = 1.2;
  c.pos.lerp(B, k(c.mode === 0 ? 6 : 9)); c.at.lerp(A, k(c.mode === 0 ? 11 : 13)); if (p[1] < -3) { c.pos.y = max(c.pos.y, 5); }
  if (c.pos.y < 1.1 && dist(c.pos.x, c.pos.y, c.pos.z) < 1) c.pos.y += 1 - dist(c.pos.x, c.pos.y, c.pos.z); c.snap = false;
  cam.position.copy(c.pos); cam.lookAt(c.at); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } focus = c.pos.distanceTo(P.set(...p)) - (c.mode === 1 ? 4 : 1.5); lens.u.focus.value += (focus - lens.u.focus.value) * k(8); truck.dist = focus;
}
{ const pts = new Map(); let pinch = 0; canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch { } c.drag = pts.size; });
  canvas.addEventListener('pointermove', e => { const q = pts.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; if (pts.size === 2) { const [a, b] = [...pts.values()], l = hypot(a[0] - b[0], a[1] - b[1]); if (pinch) c.zoom = clamp(c.zoom * pinch / l, 0.5, 1.9); pinch = l; return; } c.ox -= dx * 0.0062; const n = c.oy + dy * 0.0048; c.oy = clamp(n, -0.3, 1.25); });
  const end = e => { pts.delete(e.pointerId); c.drag = pts.size; pinch = 0; }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end); canvas.addEventListener('wheel', e => { c.zoom = clamp(c.zoom * exp(e.deltaY * 0.0011), 0.5, 1.9); e.preventDefault(); }, { passive: false }); }

// ---------------------------------------------------------------- controls and readout
let toastT = 0; const toast = (t, s = 1.6) => { $('toast').textContent = t; $('toast').classList.add('on'); toastT = s; };
const act = { camera() { c.mode = (c.mode + 1) % 3; c.ox = c.oy = 0; if (c.mode === 2) c.orbit = c.head + 2.35 - 1.7; toast(MODES[c.mode] + ' camera'); $('b-cam').setAttribute('aria-label', 'Camera: ' + MODES[c.mode]); }, lights() { truck.lit = !truck.lit; $('b-light').setAttribute('aria-pressed', truck.lit); toast(truck.lit ? 'Lights on' : 'Lights off'); }, recover() { phys.recover(); toast('Back on its wheels'); } };
const input = new Input(document.body, act); let gearShown = null, tipped = false, moved = 0;
function hud(dt) {
  if (input.high !== gearShown) { gearShown = input.high; $('gear').textContent = gearShown ? 'High' : 'Low'; $('gear').classList.toggle('high', gearShown); $('gear').setAttribute('aria-pressed', gearShown); }
  if (toastT > 0 && (toastT -= dt) <= 0) $('toast').classList.remove('on'); const over = phys.over > 0.9; if (over !== tipped) { tipped = over; $('b-rec').classList.toggle('ask', over); if (over) toast(PHONE ? 'Tipped over. Tap recover' : 'Tipped over. Press R', 4); }
  if (moved < 6) { moved += abs(phys.speed()) * dt / 6; if (moved >= 6) $('keys').classList.add('gone'); }
}

// ---------------------------------------------------------------- loop
let last = 0, slow = 0, run = true, frames = 0;
function advance(dt) { input.update(dt); Object.assign(phys.in, { throttle: input.throttle, steer: input.steer, brake: input.brake, high: input.high }); phys.update(dt); if (phys.ch.p[1] < -45) { phys.recover(); c.snap = true; toast('Off the desk. Set back where you were', 2.4); } }
function draw(dt) { truck.sync(dt, phys.in); aimCamera(dt); light.follow(P.set(phys.ch.p[0] + cos(c.head) * 6, 0, phys.ch.p[2] - sin(c.head) * 6)); lens.u.time.value = (lens.u.time.value + 7.13) % 97; renderer.info.reset(); lens.render(renderer, scene, cam); }
function tick(now) {
  requestAnimationFrame(tick); if (!run) return; const ms = now - last; last = now; const dt = min(0.05, ms / 1000); if (ms > 0) { advance(dt); hud(dt); draw(dt); } frames++;
  if (!DEV && frames > 40 && ms < 250) { slow += (ms - slow) * 0.06; if (frames % 45 === 0) { if (slow > 21.5 && scale > 0.5) { scale = max(0.5, scale * 0.86); size(); } else if (slow < 12 && scale < 1) { scale = min(1, scale * 1.08); size(); } } }
}
renderer.debug.checkShaderErrors = DEV; phys.update(0.05); truck.sync(0.016, phys.in); aimCamera(0.016);
// Hand the driver every shader at once so it can build them side by side, then draw the first picture.
renderer.setRenderTarget(lens.rt); renderer.compile(scene, cam); renderer.setRenderTarget(null); renderer.compile(lens.scene, lens.cam);
await new Promise(r => { const all = [...renderer.info.programs], look = () => all.every(p => p.isReady()) ? r() : setTimeout(look, 8); look(); });
draw(0.016); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); // counted as playable once that picture has been shown, not when it was asked for
$('load').hidden = true; document.body.dataset.ready = '1'; canvas.focus({ preventScroll: true }); last = performance.now(); performance.mark('deskride:play'); requestAnimationFrame(tick);

// Everything below is optional and arrives while you drive, one piece per pause.
const idle = f => new Promise(r => setTimeout(() => { f(); r(); }, 60));
const ready = (async () => { await idle(() => { }); const [d] = await Promise.all([import('./detail.js'), idle(() => desk.refine(0))]); await idle(() => d.addDetail(truck, { ...K, bolt }, canvasTex, { Mesh, MeshStandardMaterial, PlaneGeometry, RingGeometry, TorusGeometry })); await idle(() => desk.refine(2)); await idle(() => desk.refine(1)); performance.mark('deskride:full'); document.body.dataset.full = '1'; })().catch(e => console.warn('Optional detail did not load', e));
if (DEV) window.DR = { ready, phys, truck, cam, c, input, act, lens, renderer, scene, light, pause: v => { run = !v; }, step(n, dt = 1 / 60) { for (let i = 0; i < n; i++) { advance(dt); hud(dt); truck.sync(dt, phys.in); aimCamera(dt); } }, draw, size };
