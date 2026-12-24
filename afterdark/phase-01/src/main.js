import * as THREE from 'three';
import { open } from './unpack.js';
import { loadHero, firstTextures, Hero } from './hero.js';
import { decodeMotion, Mover, PACE } from './motion.js';
import { World, Contact } from './world.js';
import { height, collide } from './ground.js';
import { clamp, wrap } from './math.js';

const $ = id => document.getElementById(id), q = new URLSearchParams(location.search), touch = matchMedia('(pointer:coarse)').matches || q.has('touch');
// This preview keeps its own two settings. The Afterdark save, garage and options are never opened for writing.
const store = { get: k => { try { return localStorage.getItem('afterdark:p1:' + k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('afterdark:p1:' + k, v); } catch {} } };
const tier = q.get('q') ? +(q.get('q') !== 'low') : touch || (navigator.hardwareConcurrency || 8) < 5 ? 0 : 1;
if (touch) document.documentElement.classList.add('touch');

const canvas = $('view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .92; renderer.shadowMap.enabled = true; renderer.shadowMap.type = tier ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(44, 1, .08, 1400);
let ratio = Math.min(devicePixelRatio || 1, tier ? 2 : 1.6), W = 0, H = 0;
const size = () => { W = innerWidth; H = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); camera.aspect = W / H; camera.fov = W < H ? 54 : 44; camera.updateProjectionMatrix(); };
addEventListener('resize', size); size();

// ---- input
const keys = new Set(), inp = { sx: 0, sy: 0, sprint: false }, cam = { yaw: Math.PI / 2, pitch: .13, dist: +store.get('zoom') || 3.7, d: 3.7, idle: 9, tx: 0, ty: 1.3, tz: 0, vy: 0, vp: 0 };
let walk = store.get('pace') === 'walk', moved = false;
const setPace = w => { walk = w; store.set('pace', w ? 'walk' : 'jog'); $('b-walk').setAttribute('aria-pressed', w); $('b-jog').setAttribute('aria-pressed', !w); }; setPace(walk);
$('b-walk').onclick = () => setPace(true); $('b-jog').onclick = () => setPace(false);
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const on = e.target.closest?.('button,a'); if (/^(Arrow|Space)/.test(e.code) && !on) e.preventDefault(); if (e.repeat) return; keys.add(e.code); if (e.code === 'KeyC') setPace(!walk); if (e.code === 'KeyR') spawn(); if (e.code === 'KeyF') panel(); });
addEventListener('keyup', e => keys.delete(e.code)); const drop = () => { keys.clear(); inp.sx = inp.sy = 0; inp.sprint = false; stickId = null; ptr.clear(); $('b-sprint').setAttribute('aria-pressed', false); nub(0, 0); }; addEventListener('blur', () => drop()); document.addEventListener('visibilitychange', () => document.hidden && drop());
const ptr = new Map(); let pinch = 0, stickId = null, org = [0, 0]; const nub = (x, y) => { $('nub').style.transform = `translate(${x}px,${y}px)`; };
const orbit = (dx, dy) => { const s = 2.6 / Math.min(700, H + 260); cam.vy = -dx * s; cam.vp = dy * s * .75; cam.yaw += cam.vy; cam.pitch = clamp(cam.pitch + cam.vp, -.32, 1.15); cam.idle = 0; };
const zoom = k => { cam.dist = clamp(cam.dist * k, 1.15, 7); store.set('zoom', cam.dist.toFixed(2)); };
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); if (e.pointerType === 'touch' && stickId === null && e.clientX < W * .45 && e.clientY > H * .35) { stickId = e.pointerId; org = [e.clientX, e.clientY]; const s = $('stick'); s.style.left = org[0] + 'px'; s.style.top = org[1] + 'px'; s.classList.add('on'); return; } ptr.set(e.pointerId, [e.clientX, e.clientY]); canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', e => {
  if (e.pointerId === stickId) { let x = e.clientX - org[0], y = e.clientY - org[1]; const l = Math.hypot(x, y), R = 52; if (l > R) { x *= R / l; y *= R / l; } nub(x, y); inp.sx = x / R; inp.sy = -y / R; return; }
  const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
  if (ptr.size > 1) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; } else orbit(dx, dy);
});
const up = e => { if (e.pointerId === stickId) { stickId = null; inp.sx = inp.sy = 0; nub(0, 0); $('stick').classList.remove('on'); $('stick').style.left = $('stick').style.top = ''; } ptr.delete(e.pointerId); if (ptr.size < 2) pinch = 0; if (!ptr.size) canvas.classList.remove('drag'); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -120, 120) * .0012)); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault());
$('b-sprint').addEventListener('pointerdown', e => { e.preventDefault(); inp.sprint = !inp.sprint; $('b-sprint').setAttribute('aria-pressed', inp.sprint); });
$('b-sprint').addEventListener('keydown', e => { if (e.code === 'Enter' || e.code === 'Space') { inp.sprint = !inp.sprint; $('b-sprint').setAttribute('aria-pressed', inp.sprint); } });
function wish() {
  const k = (...c) => c.some(x => keys.has(x)) ? 1 : 0; let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + inp.sx, y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') + inp.sy; const l = Math.hypot(x, y); if (l < .16) { if (inp.sprint && !inp.sx && !inp.sy) { inp.sprint = false; $('b-sprint').setAttribute('aria-pressed', false); } return { mag: 0, look: cam.yaw }; }
  const analog = Math.min(1, l), pace = inp.sprint || k('ShiftLeft', 'ShiftRight') ? PACE.sprint : walk || analog < .62 ? PACE.walk * clamp(analog * 1.7, .62, 1) : PACE.jog; return { mag: analog, dir: wrap(cam.yaw - Math.atan2(x, y)), pace, look: cam.yaw };
}

// ---- boot: two packs and three pictures, then the player is in
let hero, mover, motion, world, contact, frames = 0, last = 0, manual = q.has('step');
const stat = { control: 0, sharp: 0, kb: 0, fps: 0 };
const kb = () => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).reduce((s, r) => s + (r.encodedBodySize || 0), 0) / 1024;
const spawn = () => { mover.reset(-2, -.6, Math.PI / 2); cam.yaw = Math.PI / 2; cam.pitch = .13; cam.tx = mover.x; cam.tz = mover.z; cam.ty = 1.3; };
async function boot() {
  const wait = [loadHero(), open('assets/motion.bin'), firstTextures()]; world = new World(scene, renderer, tier); const [pack, mo, tx] = await Promise.all(wait);
  motion = decodeMotion(mo); hero = new Hero(pack, tx); mover = new Mover(motion, hero.rig); scene.add(hero.root); contact = new Contact(scene); spawn(); tick(1 / 60); renderer.render(scene, camera);
  stat.control = performance.now(); performance.mark('p1-control'); stat.kb = kb(); document.documentElement.classList.add('ready'); if (!manual) requestAnimationFrame(loop); later();
}
const rest = () => new Promise(r => setTimeout(r, manual ? 0 : 60));
async function later() { // detail, one small piece at a time, with play already going
  for (const _ of world.dressing()) await rest(); await hero.folds(); await rest(); hero.round(); await rest(); if (!q.has('light')) await hero.sharp(tier ? 8 : 4); stat.sharp = performance.now(); performance.mark('p1-detail'); stat.kbAll = kb(); api.detail = true; show();
}
function follow(dt) {
  const k = (keys.has('KeyQ') ? 1 : 0) - (keys.has('KeyE') ? 1 : 0); if (k) { cam.yaw += k * dt * 1.9; cam.idle = 0; } cam.idle += dt;
  if (!ptr.size && cam.idle > 1.6 && mover.mode === 'move') { const e = wrap(mover.yaw - cam.yaw); if (Math.abs(e) < 2.2) cam.yaw += e * (1 - Math.exp(-dt * .9 * clamp(mover.speed / 3, .3, 1.2))); }
  if (!ptr.size) { cam.vy *= Math.exp(-dt * 9); if (cam.idle > 0 && cam.idle < .6) cam.yaw += cam.vy * dt * 14; }
  const e = (a, b, r) => a + (b - a) * (1 - Math.exp(-dt * r)); cam.tx = e(cam.tx, mover.x, 14); cam.tz = e(cam.tz, mover.z, 14); cam.ty = e(cam.ty, mover.y + 1.28, 6);
  const near = clamp((cam.dist - 1.15) / 2, 0, 1), want = cam.dist + clamp(mover.speed - 2.8, 0, 3) * .16; cam.d = e(cam.d, want, 5);
  const s = Math.sin(cam.yaw), c = Math.cos(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), side = .30 * near, tx = cam.tx - c * side, tz = cam.tz + s * side, ty = cam.ty + (1 - near) * .25; let d = cam.d;
  for (let i = 1; i <= 10; i++) { const r = cam.d * i / 10, x = tx - s * cp * r, z = tz - c * cp * r, y = ty + sp * r; if (z > 13.9 || y < height(x, z) + .16 || (x > -24.4 && x < -21.6 && z > 1.4 && z < 3.6 && y < 1.2)) { d = Math.max(.7, cam.d * (i - 1) / 10); break; } }
  cam.hit = cam.hit === undefined ? d : d < cam.hit ? e(cam.hit, d, 18) : e(cam.hit, d, 4); d = Math.min(cam.hit, cam.d);
  camera.position.set(tx - s * cp * d, Math.max(ty + sp * d, height(tx - s * cp * d, tz - c * cp * d) + .14), tz - c * cp * d); camera.lookAt(tx, ty, tz);
}
function tick(dt, w = wish()) {
  const n = Math.max(1, Math.ceil(dt / .021)); for (let i = 0; i < n; i++) mover.update(dt / n, w); if (w.mag && !moved) { moved = true; document.documentElement.classList.add('moved'); }
  hero.pose(mover, motion, dt); follow(dt); contact.update(mover); world.update(dt, { x: mover.x, y: mover.y, z: mover.z });
}
let acc = 0, slow = 0, cnt = 0;
function loop(t) {
  requestAnimationFrame(loop); const raw = last ? (t - last) / 1000 : 1 / 60; last = t; tick(clamp(raw, .001, .1)); renderer.render(scene, camera); frames++;
  acc += raw; cnt++; if (acc > .5) { stat.fps = cnt / acc; acc = cnt = 0; show(); slow = stat.fps < 45 ? slow + 1 : 0; if (slow > 3 && ratio > .8 && !q.has('q')) { ratio = Math.max(.75, ratio * .85); slow = 0; size(); } }
}
// ---- figures anyone can read off on their own phone
const panel = () => { const p = $('stats'); p.hidden = !p.hidden; $('b-stats').setAttribute('aria-expanded', !p.hidden); show(); }; $('b-stats').onclick = panel; $('b-reset').onclick = () => spawn();
function show() { if ($('stats').hidden) return; const i = renderer.info.render; $('s-ctl').textContent = (stat.control / 1000).toFixed(2) + ' s'; $('s-kb').textContent = Math.round(stat.kb) + ' KB'; $('s-all').textContent = stat.kbAll ? Math.round(stat.kbAll) + ' KB' : 'arriving'; $('s-fps').textContent = Math.round(stat.fps) + ' fps'; $('s-tri').textContent = Math.round(i.triangles / 1000) + 'k in ' + i.calls + ' draws'; $('s-res').textContent = Math.round(W * ratio) + ' × ' + Math.round(H * ratio); }
if (q.has('stats')) panel();
const api = window.__p1 = { stat, cam, camera, scene, renderer, keys, step: (dt, w) => { tick(dt, w); renderer.render(scene, camera); }, draw: () => renderer.render(scene, camera), sim: (n, w) => { for (let i = 0; i < n; i++) tick(1 / 60, w); }, get mover() { return mover; }, get hero() { return hero; }, get frames() { return frames; }, collide, detail: false };
boot().catch(e => { console.error(e); $('fail').hidden = false; });
