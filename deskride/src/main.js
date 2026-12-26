import * as K from './kit.js';
import * as W from './world.js';
import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, DataTexture, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, LinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PerspectiveCamera, PlaneGeometry, Quaternion, RGFormat, RingGeometry, Scene, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { fade, Lens, makeLight, makeRenderer, NOISE, PHONE, SUN, surface, U, WINDOW } from './gfx.js';
import { buildDesk, canvasTex, capGeo, seat } from './desk.js';
import { aim, bolt, stretch, Truck } from './truck.js';
import { Crawler, CRAWLER } from './physics.js';
import { DESK, FLOOR, ground, KU, LAMP, late, MAT, MUG, NOTE, PHONES, POT, SAW, SCREEN, SHELF, SPEAKERS, capTop, dist, distTo, events, keyboard, panel, pedal, props, saw, tall } from './world.js';
import { Input } from './input.js';

const $ = id => document.getElementById(id), canvas = $('view'), Q = new URLSearchParams(location.search), DEV = Q.has('dev'), { min, max, abs, exp, sin, cos, atan2, hypot, PI } = Math, clamp = (v, a, b) => min(b, max(a, v));
const fail = t => { $('load').hidden = true; $('fatal').hidden = false; $('fatal-t').textContent = t; };
let renderer; try { renderer = makeRenderer(canvas); } catch { fail('Deskride needs WebGL 2. Try a current browser with hardware acceleration switched on.'); throw new Error('webgl'); }
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail('The graphics were interrupted. Reload to carry on.'); });

const scene = new Scene(), cam = new PerspectiveCamera(34, 1, 0.6, 700), lens = new Lens(), light = makeLight(scene, renderer), desk = buildDesk(scene, renderer), phys = new Crawler();
// ---------------------------------------------------------------- the RCs: the crawler comes with the game, each other one is fetched the first time it is chosen
const FETCH = { buggy: () => import('./buggy.js'), monster: () => import('./monster.js'), rally: () => import('./rally.js'), drift: () => import('./drift.js'), baja: () => import('./baja.js') }, cars = {}, mine = { read() { try { return localStorage.getItem('deskride-rc'); } catch { return null; } }, write(id) { try { localStorage.setItem('deskride-rc', id); } catch { } } };
// What has been changed on each RC. The parts themselves (custom.js) are only fetched for one that has been changed.
{ const id = mine.read(); if (FETCH[id]) FETCH[id]().catch(() => { }); } // the one you left with is asked for at once, while the desk is being built
const builds = (() => { try { const b = JSON.parse(localStorage.getItem('deskride-build')); return b && typeof b === 'object' ? b : {}; } catch { return {}; } })(), kitOut = { ...K, Truck, aim, stretch, bolt, surface, BufferAttribute, BufferGeometry, BackSide, DoubleSide, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, Vector3, canvasTex, PHONE, scene };
async function make(id) {
  if (cars[id]) return cars[id]; const got = FETCH[id] && await FETCH[id](), spec = got ? got.spec : CRAWLER, kit = phys.kit(spec);
  const t = got ? got.rig({ ...kitOut, phys: kit }, spec, got.look) : new Truck(scene, kit); t.phys = phys; t.root.visible = false; const r = { spec, truck: t }; if (builds[id]) try { await fitOut(r, builds[id]); } catch (e) { console.warn(e); } return cars[id] = r;
}
async function fitOut(r, set) { const c = await import('./custom.js'); set = c.tidy(r.spec.id, set); (r.redo = () => c.dress(r.truck, r.spec, set, c.tune(phys.kit(r.spec), set), kitOut))(); return r.set = set; }
let truck; { let r; const id = mine.read(); if (FETCH[id]) try { r = await make(id); } catch { } r ||= await make('crawler'); truck = r.truck; truck.root.visible = true; if (r.spec !== CRAWLER) { phys.fit(r.spec); phys.restart(); } }
light.sun.shadow.autoUpdate = true;

// ---------------------------------------------------------------- picture size: starts sharp, gives way if frames run slow
let scale = 1; const MAXPR = PHONE ? 2 : 2;
function size() { lens.u.taps.value = Math.round(lens.taps * (0.4 + 0.6 * scale)); const w = innerWidth, h = innerHeight, area = Math.sqrt((PHONE ? min(w, h) > 600 ? 3e6 : 1.9e6 : 3.7e6) / (w * h)), pr = min(devicePixelRatio || 1, MAXPR, area) * scale; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); lens.size(max(2, Math.floor(w * pr)), max(2, Math.floor(h * pr)), 4); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();

// ---------------------------------------------------------------- cameras
// How far under the desk a point is, 0 to 1: the same sum the surfaces use for their shade. The lens opens up there, as an eye would.
function cave([x, y, z]) { const h = max(0.4, -3.2 - y), s = (v, a, b) => (v - a) / hypot(v - a, h) - (v - b) / hypot(v - b, h), t = clamp((0.25 * s(x, DESK.x0, DESK.x1) * s(z, DESK.z0, DESK.z1) - 0.06) / 0.34, 0, 1); return y < -3.2 ? t * t * (3 - 2 * t) : 0; }
// The clipboard can stand up between a low lens and the wheels.
function board(x, y, z, a, e) { for (let q = 4; q < 34; q += 1.5) if (W.propDist(saw, x + cos(a) * cos(e) * q, y + sin(e) * q, z - sin(a) * cos(e) * q) < 0.4) return 1; return 0; }
const still = matchMedia('(prefers-reduced-motion:reduce)'), MODES = ['Chase', 'Tyre', 'Orbit'], c = { sw: 0, up: 0, mode: 0, yaw: 0, pitch: 0, zoom: 1, ox: 0, oy: 0, drag: 0, pos: new Vector3(), at: new Vector3(), head: 0, snap: true, orbit: 2.35, orbitP: 0.2 };
const A = new Vector3(), B = new Vector3(), D = new Vector3(), P = new Vector3(), O = new Vector3();
// moves a point straight away from whatever it is too close to
function out(v, gap) { const e = 0.1; for (let i = 0; i < 8; i++) { const s = dist(v.x, v.y, v.z); if (s >= gap) return; const x = dist(v.x + e, v.y, v.z) - s, y = dist(v.x, v.y + e, v.z) - s + 0.004, z = dist(v.x, v.y, v.z + e) - s, l = max(hypot(x, y, z), 0.03), m = min(6, gap - s + 0.03) / l; v.x += x * m; v.y += y * m; v.z += z * m; } }
function aimCamera(dt) {
  const p = phys.ch.p, wide = cam.aspect < 0.8 ? 1.45 : cam.aspect < 1.2 ? 1.2 : 1, up = clamp(phys.up(), 0, 1), k = r => c.snap ? 1 : 1 - exp(-dt * r); let y = phys.yaw(), d = ((y - c.head) % (2 * PI) + 3 * PI) % (2 * PI) - PI; if (abs(phys.ch.R[3]) < 0.93 && up > 0.05) c.head += d * k(3.4);
  if (!c.drag && c.mode === 0) { c.ox *= 1 - k(1.6) * (abs(phys.speed()) > 3 ? 1 : 0); c.oy *= 1 - k(1.6) * (abs(phys.speed()) > 3 ? 1 : 0); }
  lens.u.gain.value += (0.86 * (1 + 1.1 * cave(p)) - lens.u.gain.value) * k(1.1);
  let fov = 34, focus, a, e, r, tight = 19; const eye = phys.V.eye || 1, mode = c.show ? 2 : c.mode; if (c.show && !still.matches) c.orbit += dt * 0.32;
  if (mode === 0) { const on = abs(p[0]) < 24 && p[2] < -9 && p[2] > -34 && Math.sin(c.head) > 0.5 ? 1 : 0; c.type = (c.type ?? 0) + (on - (c.type ?? 0)) * k(2.2); // on the keyboard: sit back and low enough to read the monitor
    a = c.head + PI + 0.3 + c.ox; c.board = (c.board ?? 0) + ((p[1] > 0 && hypot(p[0] - SAW.x, p[2] - SAW.z) < 50 ? max(board(p[0], p[1] - 2.4, p[2], a, 0.2), board(p[0], p[1] - 2.4, p[2], a, 0.34)) : 0) - (c.board ?? 0)) * k(1.6); e = clamp(0.2 - 0.11 * c.type + 0.6 * c.board + c.oy, 0.03, 1.3); r = (33 * eye + 7 * c.type) * c.zoom * wide; A.set(p[0], p[1] + 0.8 + 4.4 * c.type, p[2]); sight(); A.y -= 1.5; A.addScaledVector(P.set(cos(c.head), 0, -sin(c.head)), 3.4); }
  else if (mode === 1) { // low beside the front wheel, close enough to watch the coil work
    const w = phys.wheels[0].c; a = c.head + 0.62 + c.ox; e = clamp(0.07 + c.oy, -0.02, 1.2); r = 15.5 * eye * c.zoom * wide; tight = 11 * eye; fov = 36; A.set(w[0], w[1] + 1.0, w[2]).lerp(P.set(...p), 0.3); sight(); }
  else { if (c.show && cam.aspect < 1) fov = 50; a = c.orbit + c.ox; e = clamp(c.orbitP + c.oy, 0.02, 1.45); r = (c.show ? (cam.aspect < 1 ? 38 : 27) : 31) * eye * c.zoom * wide; A.set(p[0], p[1] + 0.4, p[2]); sight(); }
  // nothing tall between the lens and the truck: come closer, and where that is too close, look from another side
  function sight() {
    const clear = (a, e) => open(cos(a) * cos(e), sin(e), -sin(a) * cos(e), r);
    tight = min(tight, r); let sw = 0, up = 0; if (clear(a, e) < tight) { let best = 1e9; for (let i = -7; i <= 7; i++) for (const u of [0, 0.35, 0.8]) { const n = i * 0.4, t = min(e + u, 1.4) - e; let cost = abs(n) + u * 1.2 + 0.5 * (abs(n - c.sw) + abs(t - c.up)); if (cost < best) cost += max(0, tight - clear(a + n, e + t)); if (cost < best) { best = cost; sw = n; up = t; } } }
    c.sw += (sw - c.sw) * k(5); c.up += (up - c.up) * k(5); a += c.sw; e += c.up; D.set(cos(a) * cos(e), sin(e), -sin(a) * cos(e)); O.copy(A); B.copy(A).addScaledVector(D, clear(a, e));
  }
  function open(X, Y, Z, r) { let q = station ? 5 : r; const low = p[1] < -4; for (; q < r; q += 0.8) { const x = A.x + X * q, y = A.y + Y * q, z = A.z + Z * q; if (distTo(tall, x, y, z) < 1.3 || (low ? ground(x, y, z) : z - W.ROOM.z0) < 1.3) return q - 0.8; } return r; } // seen from below, the desk itself is in the way too
  // keep the lens out of props and above the desk
  if (p[1] < -4) out(B, 1.25); else if (B.x > DESK.x0 - 3 && B.x < DESK.x1 + 3 && B.z > DESK.z0 - 3 && B.z < DESK.z1 + 3) for (let i = 0; i < 12; i++) { const s = dist(B.x, B.y, B.z); if (s >= 1.25) break; B.y += 1.27 - s; } else if (B.y < 1.2) B.y = 1.2;
  c.pos.lerp(B, k(c.mode === 0 ? 6 : 9)); c.at.lerp(A, k(c.mode === 0 ? 11 : 13));
  { // on its way there, too
    A.copy(O); D.copy(c.pos).sub(O); const R = D.length(), q = open(D.x / R, D.y / R, D.z / R, R); D.divideScalar(R); if (q < R) { if (q < 10 && B.distanceTo(O) > q + 2) c.pos.copy(B); else c.pos.copy(O).addScaledVector(D, q); }
    D.copy(c.pos).sub(P.set(...p)).normalize(); D.y = max(D.y, 0.15); for (let i = 0; i < 12; i++) { const s = dist(c.pos.x, c.pos.y, c.pos.z), t = distTo(phys.solids, c.pos.x, c.pos.y, c.pos.z); if (s < 0.9) { if (p[1] < -4) out(c.pos, 0.95); else c.pos.y += 0.92 - s; } if (t < 2) c.pos.addScaledVector(D, 2.1 - t); if (s >= 0.9 && t >= 2) break; } } // never inside the truck
  if (p[1] >= -4 && c.pos.y < 1.1 && dist(c.pos.x, c.pos.y, c.pos.z) < 1) c.pos.y += 1 - dist(c.pos.x, c.pos.y, c.pos.z); c.snap = false;
  cam.position.copy(c.pos); cam.lookAt(c.at); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } focus = c.pos.distanceTo(P.set(...p)) - (mode === 1 ? 4 : 1.5); lens.u.focus.value += (focus - lens.u.focus.value) * k(8); truck.dist = focus;
}
{ const pts = new Map(); let pinch = 0; canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch { } c.drag = pts.size; });
  canvas.addEventListener('pointermove', e => { const q = pts.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; if (pts.size === 2) { const [a, b] = [...pts.values()], l = hypot(a[0] - b[0], a[1] - b[1]); if (pinch) c.zoom = clamp(c.zoom * pinch / l, 0.5, 1.9); pinch = l; return; } c.ox -= dx * 0.0062; const n = c.oy + dy * 0.0048; c.oy = clamp(n, -0.3, 1.25); });
  const end = e => { pts.delete(e.pointerId); c.drag = pts.size; pinch = 0; }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end); canvas.addEventListener('wheel', e => { c.zoom = clamp(c.zoom * exp(e.deltaY * 0.0011), 0.5, 1.9); e.preventDefault(); }, { passive: false }); }

// ---------------------------------------------------------------- controls and readout
let toastT = 0; const toast = (t, s = 1.6) => { $('toast').textContent = t; $('toast').classList.add('on'); toastT = s; };
const act = { camera() { c.mode = (c.mode + 1) % 3; c.ox = c.oy = 0; if (c.mode === 2) c.orbit = c.head + 2.35 - 1.7; toast(MODES[c.mode] + ' camera'); $('b-cam').setAttribute('aria-label', 'Camera: ' + MODES[c.mode]); }, lights() { truck.lit = !truck.lit; $('b-light').setAttribute('aria-pressed', truck.lit); toast(truck.lit ? 'Lights on' : 'Lights off'); }, recover() { phys.recover(); gates?.trails.recovered(); toast('Back on its wheels'); }, home() { if (gates?.trails.gate) { gates.trails.back(); toast(gates.trails.live ? 'Back to the last gate' : 'Back to the start of the trail'); } else { phys.restart(); toast('Back on the desk'); } c.snap = true; }, tidy() { phys.loose.tidy(); toast('Everything back in place'); }, trails() { if (gates) gates.list(); else toast('Trails are still loading'); }, garage() { if (garage) garage.toggle(); else toast('The garage is still loading'); }, sound() { if (!audio) return; const on = audio.toggle(); heard(on); toast(on ? 'Sound on' : 'Sound off'); } };
let gates, audio, garage; const heard = on => { $('b-sound').setAttribute('aria-pressed', on); }, keep = { read() { try { return localStorage.getItem('deskride-sound') !== 'off'; } catch { return true; } }, write(on) { try { localStorage.setItem('deskride-sound', on ? 'on' : 'off'); } catch { } } }; heard(keep.read());
const input = new Input(document.body, act); let gearShown = null, tipped = false, moved = 0;
function hud(dt) {
  if (input.high !== gearShown) { gearShown = input.high; $('gear').textContent = gearShown ? 'High' : 'Low'; $('gear').classList.toggle('high', gearShown); $('gear').setAttribute('aria-pressed', gearShown); }
  if (toastT > 0 && (toastT -= dt) <= 0) $('toast').classList.remove('on'); const over = phys.over > 0.9; if (over !== tipped) { tipped = over; $('b-rec').classList.toggle('ask', over); if (over) toast(PHONE ? 'Tipped over. Tap recover' : 'Tipped over. Press R', 4); }
  if (moved < 6) { moved += abs(phys.speed()) * dt / 6; if (moved >= 6) $('keys').classList.add('gone'); }
}

// ---------------------------------------------------------------- loop
let last = 0, run = true, frames = 0;
// How sharp the picture can be: judged by the middle one of 45 frames, so a hitch while something loads counts for nothing. It gives way
// a step when frames run slow, takes the step back if that did not help (a tablet saving power holds 30 whatever we draw), and tries again later.
const pace = [], fit = { was: 0, from: 1, hold: 0, wait: 6, stuck: 0 };
function sharp(ms) {
  if (ms > 250 || pace.push(ms) < 45) return; const m = pace.sort((a, b) => a - b)[22], to = v => { fit.from = scale; fit.was = m; scale = clamp(v, 0.7, 1); pace.length = 0; size(); }; pace.length = 0; fit.hold++;
  if (fit.was && scale < fit.from) { const helped = m < fit.was * 0.93; if (!helped) { fit.stuck = m; const v = fit.from; to(v); fit.was = 0; return; } } if (fit.was && scale > fit.from && m > 21.5) { fit.wait = min(240, fit.wait * 3); fit.hold = 0; to(fit.from); fit.was = 0; return; } fit.was = 0;
  if (m > 21.5 && scale > 0.7 && !(m < fit.stuck * 1.15)) { fit.hold = 0; to(scale * clamp(Math.sqrt(17 / m), 0.8, 0.92)); } else if (m < 18.5 && scale < 1 && fit.hold > fit.wait) { fit.hold = 0; to(scale * 1.12); }
}
function advance(dt) { input.update(dt); Object.assign(phys.in, { throttle: input.throttle, steer: input.steer, brake: input.brake, high: input.high }); phys.update(dt); const y = phys.ch.p[1]; if (y < FLOOR - 20 || y < -45 && !room) { const g = gates?.trails.gate; if (g) gates.trails.back(); else phys.restart(); c.snap = true; toast(g ? 'Over the edge. Back to the last gate' : 'Off the desk. Set back at the start', 2.4); } gates?.tick(dt); audio?.voice?.tick(dt, phys, cam); if (room && !told && !gates?.trails.trail && y < -40) { told = true; toast(PHONE ? 'On the floor. Hold recover to go back up' : 'On the floor. Hold R to go back up', 5); } }
late.solid = 0; late.open = false; let station, room, yard, told = false; function draw(dt) { desk.follow(); station?.tick(dt); room?.tick(phys.ch.p); yard?.tick(dt); truck.sync(dt, phys.in); aimCamera(dt); light.follow(P.set(phys.ch.p[0] + cos(c.head) * 6, phys.ch.p[1] < -2 ? phys.ch.p[1] - 3.3 : 0, phys.ch.p[2] - sin(c.head) * 6)); lens.u.time.value = (lens.u.time.value + 7.13) % 97; renderer.info.reset(); lens.render(renderer, scene, cam); }
function tick(now) {
  requestAnimationFrame(tick); if (!run) return; const ms = now - last; last = now; const dt = min(0.05, ms / 1000); if (ms > 0) { advance(dt); hud(dt); draw(dt); } frames++;
  if (!DEV && (document.body.dataset.full || frames > 1500)) sharp(ms);
}
renderer.debug.checkShaderErrors = DEV; phys.update(0.05); truck.sync(0.016, phys.in); aimCamera(0.016);
// Hand the driver every shader at once so it can build them side by side, then draw the first picture.
renderer.setRenderTarget(lens.rt); renderer.compile(scene, cam); renderer.setRenderTarget(null); renderer.compile(lens.scene, lens.cam);
await new Promise(r => { const all = [...renderer.info.programs], look = () => all.every(p => p.isReady()) ? r() : setTimeout(look, 8); look(); });
draw(0.016); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); // counted as playable once that picture has been shown, not when it was asked for
$('load').hidden = true; document.body.dataset.ready = '1'; canvas.focus({ preventScroll: true }); last = performance.now(); performance.mark('deskride:play'); requestAnimationFrame(tick);

// Everything below is optional and arrives while you drive, one piece per pause.
const idle = f => new Promise(r => setTimeout(async () => { await f(); r(); }, 60));
const ready = (async () => { const more = import('./station.js'), detail = import('./detail.js'); detail.catch(() => { }); await idle(async () => { station = await (await more).buildStation({ desk, scene, cam, renderer, target: lens.rt }, { ...K, canvasTex, capGeo, seat, PHONE, surface, U, BufferAttribute, BufferGeometry, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, Quaternion, Vector3, capTop, events, KU, keyboard, LAMP, MAT, MUG, NOTE, panel, pedal, PHONES, POT, props, SAW, saw, SCREEN, SHELF, SPEAKERS }); phys.reveal(1); document.body.dataset.station = '1'; }); import('./sound.js').then(m => { audio = m.live(keep.read, keep.write); if (input.used) audio.start(); document.body.dataset.sound = '1'; }).catch(() => { }); const place = import('./room.js'); place.catch(() => { }); await idle(() => desk.refine(0)); const d = await detail; trim = () => { if (cars.crawler && !cars.crawler.full) { cars.crawler.full = true; d.addDetail(cars.crawler.truck, { ...K, bolt }, canvasTex, { Group, Mesh, MeshStandardMaterial, PlaneGeometry, RingGeometry, TorusGeometry }); cars.crawler.redo?.(); } }; await idle(trim); await idle(async () => { garage = (await import('./garage.js')).open({ now: () => phys.V.id, wear, toast, show, refit, builds, fetch: FETCH }); }); await idle(() => desk.refine(2)); await idle(() => desk.refine(1));
  await idle(async () => { room = await (await place).buildRoom({ desk, scene, cam, renderer, target: lens.rt, world: W }, { ...K, canvasTex, seat, PHONE, Quaternion, Vector3, surface, SUN, U, WINDOW, BufferAttribute, BufferGeometry, Color, DataTexture, distTo, DoubleSide, fade, FLOOR, Group, InstancedMesh, LinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, RGFormat, ROOM: W.ROOM }); phys.loose.add(room.layout.placed.filter(p => p.free)); phys.reveal(2); document.body.dataset.room = '1'; }); performance.mark('deskride:room'); room.shadeFloor().catch(() => { }); const beyond = import('./outside.js'); beyond.catch(() => { });
  await idle(async () => { yard = await (await beyond).buildOutside({ desk, scene, cam, renderer, target: lens.rt, world: W, room }, { ...K, BackSide, canvasTex, seat, PHONE, Quaternion, Vector3, surface, SUN, U, NOISE, late, BufferAttribute, BufferGeometry, Color, DataTexture, distTo, DoubleSide, fade, FLOOR, Group, InstancedMesh, LinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, RGFormat, ShaderMaterial, SphereGeometry }); tall.push(...yard.layout.tall); phys.loose.add(yard.layout.placed.filter(p => p.free)); phys.reveal(3); room.shadeFloor().then(yard.shade).catch(() => { }); document.body.dataset.yard = '1'; }); await idle(async () => { gates = await (await import('./gates.js')).buildGates({ desk, scene, cam, renderer, target: lens.rt, world: W, room, phys, input, light: () => { if (!truck.lit) act.lights(); }, toast, snap: () => { c.snap = true; }, sound: () => DEV && window.DR.voice || audio?.voice }, { ...K, AdditiveBlending, canvasTex, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Object3D, PHONE, PlaneGeometry, seat, surface, Vector3 }); document.body.dataset.trails = '1'; }); performance.mark('deskride:full'); document.body.dataset.full = '1'; })().catch(e => console.warn('Optional detail did not load', e));
// ---------------------------------------------------------------- changing over, on the spot
let trim = () => { };
async function shaders(r) { renderer.setRenderTarget(lens.rt); const built = renderer.extensions.has('KHR_parallel_shader_compile') ? renderer.compileAsync(r.truck.root, cam, scene).catch(() => { }) : renderer.compile(r.truck.root, cam, scene); renderer.setRenderTarget(null); return built; }
function drop(r) { phys.swap(r.spec); const t = gates?.trails.trail; if (t) { gates.trails.start(t.id); c.snap = true; } truck.sync(0.016, phys.in); }
// Change something on the RC that is out. Paint goes on where it stands; anything that alters how it drives sets it down afresh.
async function refit(set) { const id = phys.V.id, r = cars[id], was = r.set; trim(); set = await fitOut(r, set); const { plain } = await import('./custom.js'); if (plain(id, set)) delete builds[id]; else builds[id] = set; try { localStorage.setItem('deskride-build', JSON.stringify(builds)); } catch { } if (phys.V.id === id) { if (!was || ['tyre', 'ride', 'spring', 'bar', 'rack'].some(k => was[k] !== set[k])) drop(r); } return set; }
async function wear(id) {
  const r = await make(id); if (r.truck === truck) return; trim(); r.truck.lit = truck.lit; // its shaders are built before it is shown, in the light it will stand in
  truck.root.visible = false; r.truck.root.visible = true; const built = shaders(r); truck.root.visible = true; r.truck.root.visible = false; await built;
  truck.root.visible = false; truck = r.truck; truck.root.visible = true; drop(r); mine.write(id);
}
function show(on, tall, wide = 0) { c.show = on; c.ox = c.oy = 0; c.zoom = 1; if (on) { c.orbit = c.head + 0.75; c.zoom = clamp(Math.max((cam.aspect < 1 ? 0.8 : 0.95) / (1 - tall / innerHeight), wide && 0.8 / (1 - wide / innerWidth)), 1, 1.9); cam.setViewOffset(innerWidth, innerHeight, wide / 2, Math.min(tall, innerHeight * 0.76) / 2 + (tall > 200 ? 14 : 0), innerWidth, innerHeight); } else { cam.clearViewOffset(); canvas.focus({ preventScroll: true }); } input.free(on); }
if (DEV) window.DR = { choose: wear, refit, builds, get garage() { return garage; }, ready, late, get station() { return station; }, get room() { return room; }, get yard() { return yard; }, get gates() { return gates; }, get audio() { return audio; }, Sound: () => import('./sound.js'), phys, get truck() { return truck; }, cam, c, input, act, lensGap: () => { const l = c.pos; let blocked = false; for (let i = 0.05; i < 1; i += 0.03) { const [x, y, z] = phys.ch.p, q = [x + (l.x - x) * i, y + (l.y - y) * i, z + (l.z - z) * i]; if (distTo(tall, ...q) < 0) blocked = true; } return { truck: distTo(phys.solids, l.x, l.y, l.z), world: dist(l.x, l.y, l.z), blocked }; }, lens, renderer, scene, light, pause: v => { run = !v; }, step(n, dt = 1 / 60) { for (let i = 0; i < n; i++) { advance(dt); hud(dt); truck.sync(dt, phys.in); aimCamera(dt); } }, draw, size };
