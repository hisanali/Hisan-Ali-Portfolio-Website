import { COUNTERS } from './venues.js';
import * as THREE from 'three';
import { trim } from './build.js';
import { open } from './unpack.js';
import { loadHero, firstTextures, Hero } from './hero.js';
import { decodeMotion, Mover, PACE } from './motion.js';
import { World, Contact } from './world.js';
import { core, goods, dressing, animate } from './street.js';
import { land, Stream } from './districts.js';
import { Shops } from './shopfit.js';
import { height, collide, MOVING } from './ground.js';
import { warehouseGuide, START, TILT, HOME, inside, sea, PLACE } from './start.js';
import { places } from './trip.js';
import { clamp, wrap } from './math.js';
import { Drive, SUV } from './drive.js';
import { Car } from './car.js';
import { Mirror } from './reflect.js';
import { Mirrors } from './mirrors.js';
import { Player, world as out } from './player.js';
import { Cam } from './camera.js';
import { Life } from './life.js';
import { audio } from './audio.js';
import { Game, rial } from './game.js';
import { Use } from './use.js';
import { Deeds } from './deeds.js';
import { sheet } from './ui.js';
import { Scatter, Motes } from './scatter.js';
import { Lens } from './lens.js';

const $ = id => document.getElementById(id), q = new URLSearchParams(location.search), touch = matchMedia('(pointer:coarse)').matches || q.has('touch'), root = document.documentElement;
// This preview keeps its own settings. The Afterdark save, garage and options are never opened for writing.
const store = { get: k => { try { return localStorage.getItem('afterdark:p1:' + k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('afterdark:p1:' + k, v); } catch {} } };
const tier = q.get('q') ? +(q.get('q') !== 'low') : touch || (navigator.hardwareConcurrency || 8) < 5 ? 0 : 1; if (touch) root.classList.add('touch');

const canvas = $('view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.CustomToneMapping; renderer.toneMappingExposure = .92; renderer.shadowMap.enabled = true; renderer.shadowMap.type = tier ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(44, 1, .08, 2600), cam = (camera.layers.enableAll(), new Cam(camera, +store.get('zoom')));
const lens = new Lens(renderer, tier); const goal = q.has('level') ? +q.get('level') : lens.level; lens.set(q.has('step') ? goal : 0); const paint = () => { const e = camera.matrixWorld.elements, n = Math.hypot(e[8], e[10]) || 1; world.look = { fx: -e[8] / n, fz: -e[10] / n }; lens.snap = manual; lens.draw(scene, camera, world); };
let ratio = Math.min(devicePixelRatio || 1, tier ? 2 : 1.6), W = 0, H = 0;
// A full Retina window can start Ma'bela above 6 MP. Keep the initial
// render near 1080p while loading the street, then let pace() adapt it.
// Explicit quality settings and deterministic captures keep native resolution.
if (PLACE === 'mabela' && !q.has('q') && !q.has('step')) {
  ratio = Math.min(ratio, Math.max(.75, Math.sqrt(1920 * 1080 / (innerWidth * innerHeight))));
}
const size = () => { W = innerWidth; H = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }; let sized = 0; addEventListener('resize', () => { sized = 1; }); size();

// ---- input
const keys = new Set(), inp = { sx: 0, sy: 0, sprint: false, gas: 0, brake: 0 }; let walk = store.get('pace') === 'walk', moved = false, player, lights = 0, auto = 1;
const press = (id, v) => $(id).setAttribute('aria-pressed', v), setPace = w => { walk = w; store.set('pace', w ? 'walk' : 'jog'); press('b-walk', w); press('b-jog', !w); }; setPace(walk); $('b-walk').onclick = () => setPace(true); $('b-jog').onclick = () => setPace(false);
const sprint = v => { inp.sprint = v; press('b-sprint', v); }, view = () => { cam.view ^= 1; press('b-view', !!cam.view); }, sound = () => { audio.on = !audio.on; press('b-sound', audio.on); }, lamp = () => { auto = 0; lights = lights ? 0 : 1; press('b-lights', !!lights); audio.tick(); };
let game, use, deeds; const KEY = { KeyC: () => setPace(!walk), KeyR: () => spawn(), KeyF: () => panel(), KeyE: () => action(), KeyX: () => deeds?.second(), KeyV: () => player.mode === 'drive' && view(), KeyL: () => player.mode === 'drive' && lamp(), KeyM: sound, KeyH: () => player.mode === 'drive' && audio.horn(1) };
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (sheet.open) { if (e.code === 'Escape') sheet.close(); return; } const on = e.target.closest?.('button,a'); if (/^(Arrow|Space)/.test(e.code) && !on) e.preventDefault(); if (e.repeat) return; audio.start(); if (e.code === 'Space' && on) return; keys.add(e.code); if (player) KEY[e.code]?.(); });
addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'KeyH') audio.horn(0); });
const drop = () => { keys.clear(); inp.sx = inp.sy = inp.gas = inp.brake = 0; stickId = null; ptr.clear(); sprint(false); nub(0, 0); audio.horn(0); }; addEventListener('blur', () => drop()); document.addEventListener('visibilitychange', () => document.hidden && drop());
const ptr = new Map(); let pinch = 0, stickId = null, org = [0, 0]; const nub = (x, y) => { $('nub').style.transform = `translate(${x}px,${y}px)`; };
const zoom = k => { const d = player?.mode === 'drive'; cam.zoom(k, d); if (!d) store.set('zoom', cam.dist.toFixed(2)); };
canvas.addEventListener('pointerdown', e => { audio.start(); canvas.setPointerCapture(e.pointerId); if (e.pointerType === 'touch' && stickId === null && e.clientX < W * .45 && e.clientY > H * .35) { stickId = e.pointerId; org = [e.clientX, e.clientY]; const s = $('stick'); s.style.left = org[0] + 'px'; s.style.top = org[1] + 'px'; s.classList.add('on'); return; } ptr.set(e.pointerId, [e.clientX, e.clientY]); canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', e => {
  if (e.pointerId === stickId) { let x = e.clientX - org[0], y = e.clientY - org[1]; const l = Math.hypot(x, y), R = 52; if (l > R) { x *= R / l; y *= R / l; } nub(x, y); inp.sx = x / R; inp.sy = -y / R; return; }
  const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
  if (ptr.size > 1) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; } else cam.orbit(dx, dy, H);
});
const up = e => { if (e.pointerId === stickId) { stickId = null; inp.sx = inp.sy = 0; nub(0, 0); $('stick').classList.remove('on'); $('stick').style.left = $('stick').style.top = ''; } ptr.delete(e.pointerId); if (ptr.size < 2) pinch = 0; if (!ptr.size) canvas.classList.remove('drag'); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -120, 120) * .0012)); }, { passive: false }); canvas.addEventListener('contextmenu', e => e.preventDefault());
const tap = (id, f) => { $(id).addEventListener('pointerdown', e => { e.preventDefault(); audio.start(); f(); }); $(id).addEventListener('keydown', e => { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); f(); } }); }; tap('b-sprint', () => sprint(!inp.sprint)); tap('b-act', () => action()); tap('b-item', () => deeds?.second()); tap('b-view', view); tap('b-lights', lamp); tap('b-sound', sound);
for (const [id, k] of [['b-gas', 'gas'], ['b-brake', 'brake']]) { const el = $(id), set = v => e => { e.preventDefault(); inp[k] = v; el.classList.toggle('on', !!v); }; el.addEventListener('pointerdown', e => { audio.start(); el.setPointerCapture(e.pointerId); set(1)(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, set(0)); }
const k = (...c) => c.some(x => keys.has(x)) ? 1 : 0;
function wish() {
  let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + inp.sx, y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') + inp.sy; const l = Math.hypot(x, y); if (l < .16) { if (inp.sprint && !inp.sx && !inp.sy) sprint(false); return { mag: 0, look: cam.yaw }; }
  const analog = Math.min(1, l), pace = inp.sprint || k('ShiftLeft', 'ShiftRight') ? PACE.sprint : walk || analog < .62 ? PACE.walk * clamp(analog * 1.7, .62, 1) : PACE.jog; return { mag: analog, dir: wrap(cam.yaw - Math.atan2(x, y)), pace, look: cam.yaw };
}
const pedals = () => ({ steer: clamp(k('KeyA', 'ArrowLeft') - k('KeyD', 'ArrowRight') - Math.sign(inp.sx) * Math.abs(inp.sx) ** 1.4, -1, 1), gas: Math.max(k('KeyW', 'ArrowUp'), inp.gas), brake: Math.max(k('KeyS', 'ArrowDown'), inp.brake), hand: k('Space') });

// ---- boot: two packs and three pictures, then the player is in
let loose, motes, mirror, rear, stream, shops, life, hero, mover, motion, world, contact, frames = 0, last = 0, manual = q.has('step'); const rides = [], stat = { control: 0, sharp: 0, kb: 0, fps: 0 };
const kb = () => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).reduce((s, r) => s + (r.encodedBodySize || 0), 0) / 1024;
const spawn = () => { deeds.reset(); player.act.done = null; player.root(null); player.mode = 'foot'; player.ride = player.auto = null; mover.reset(...START); for (const r of rides) if (r.home) { r.drive.reset(...r.home); r.car.setDoor(0); } cam.yaw = START[2] + (camera.aspect < 1 ? .34 : .28); cam.pitch = TILT; cam.idle = -2; cam.open = 1; cam.snap(player); mode(); };
const shine = now => { const r = player.ride || rides[0]; if (!r) return; const own = [hero.root, ...rides.flatMap(r => [r.car.root, r.slab])]; mirror.update(r.car, world.hour, own, now, tier && !world.indoors ? player : null); if (!rear && r.car.high && (now || mirror.on)) rear = new Mirrors(renderer, scene, r.car, tier); if (rear) { rear.eye = camera.position; rear.update(cam.inside && r === player.ride, own, now); } };
const beam = lens.beam = new THREE.SpotLight(0xfff0d8, 0, 60, .52, .7, 1.1); scene.add(beam, beam.target);
function garage(car) { const drive = new Drive(SUV), home = HOME, r = { ready: false, drive, car, home, slab: contact.slab(scene, 2.75, 6.1) }; drive.reset(...home); scene.add(car.root); MOVING.add(drive.body); rides.push(r); return r; }
// rooms, far hills and shop lettering have shaders of their own. The first frame does without them; they come in together once ready
const late = []; const hold = () => scene.traverse(o => { if (o.isMesh && /^in|^sc|rock|neon/.test([o.material].flat()[0].customProgramCacheKey())) { o.userData.was = o.layers.mask; o.layers.disableAll(); late.push(o); } });
// one kind of surface per frame, so play never waits for the whole lot
const reveal = async () => { const kinds = new Map(); for (const o of late) { const k = [o.material].flat()[0]; (kinds.get(k) || kinds.set(k, []).get(k)).push(o); } for (const l of kinds.values()) { if (!manual) await lens.ready(l[0], camera, scene); for (const o of l) o.layers.mask = o.userData.was; if (!manual) await drawn(); } late.length = 0; };
const guide = warehouseGuide();
async function boot() {
  const wait = [loadHero(), open('assets/motion.bin'), firstTextures()], car = new Car(tier), first = car.far(); first.catch(() => {}); world = new World(scene, renderer, tier); core(world); for (const _ of dressing(world, tier)); if (world.signs) wait.push(world.signs); loose = new Scatter(scene, tier); hold(); mirror = new Mirror(renderer, scene, tier); motes = tier && new Motes(scene); if (tier) mirror.shown = t => world.street(t); life = new Life(world, tier); stream = new Stream(world, tier); shops = new Shops(world, tier); shops.cells = stream.up; scene.onBeforeRender = (_, __, c) => { trim(c.position, (tier ? 46 : 28) * (55 / (c.fov || 55)), tier ? 0 : 5); for (const r of rides) r.car.lod(r.car.root.position.distanceTo(c.position)); }; const [pack, mo, tx] = await Promise.all(wait);
  motion = decodeMotion(mo); hero = new Hero(pack, tx); mover = new Mover(motion, hero.rig); scene.add(hero.root); contact = new Contact(scene); player = new Player(mover, hero); player.motion = motion; game = new Game(store); use = new Use(player, scene); deeds = new Deeds({ people: () => life?.people, game, use, player, world, hero, audio, say: t => say(t), rides, cam }); player.on = { use: () => drop(), seated: () => {}, asleep: () => deeds.night(), lost: () => say('Something is in the way.'), latch: o => audio.door(o), enter: mode, drive: mode, exit: mode, foot: s => { mode(); deeds.left(s); }, blocked: () => say('There is something right beside the door. Move the car a little.') }; await first; garage(car).ready = true; spawn(); if (!manual) world.rate = 40; tick(1 / 60); paint();
  stat.control = performance.now(); performance.mark('p1-control'); stat.kb = kb(); root.classList.add('ready'); if (!manual) requestAnimationFrame(loop); later().catch(e => console.error(e));
}
const rest = () => new Promise(r => setTimeout(r, manual ? 0 : 40));
// waits until a picture has really been drawn since, or a second when the page is hidden
const drawn = async () => { const f = frames, t = performance.now(); do await rest(); while (!manual && frames < f + 2 && performance.now() - t < 1000); };
// small pieces share a pause: each batch may use up to about a third of the frame time this machine is managing
const bits = async pieces => { let t = performance.now(), f = frames, n = 16; for (const _ of pieces) { const now = performance.now(); if (now - t < Math.min(90, Math.max(8, n * .35))) continue; await (n < 40 && !manual ? new Promise(r => setTimeout(r, 12)) : rest()); t = performance.now(); if (frames > f) n = (t - now) / (frames - f); f = frames; } await rest(); };
async function later() { // detail, one small piece at a time, with play already going. The people and the traffic come before anything far away
  const r = rides[0]; await drawn(); await reveal(); if (!manual) await lens.wake(goal, drawn); if (!q.has('light')) await r.car.near(); await rest(); if (!q.has('empty')) await life.load(motion); await drawn(); await bits(goods(world)); if (!manual) { await mirror.ready(drawn); await rest(); } await bits(land(world, tier)); stream.ready = 1; await shops.warm(lens, camera); await rest(); shops.ready = 1; await hero.folds(); await rest(); hero.round(); await rest(); if (!q.has('light')) await hero.sharp(tier ? 8 : 4);
  stat.sharp = performance.now(); performance.mark('p1-detail'); stat.kbAll = kb(); api.detail = true; show();
}
// ---- what the action button does here
let label = '', label2 = '', sayT = 0, hudT = 0, hudS = ''; const hud = dt => { if ((hudT -= dt) > 0) return; hudT = .3; const g = game.s, t = `${clock()}, day ${g.day}\n${rial(g.money)}\nEnergy ${Math.round(g.energy)}`; if (t !== hudS) $('hud').textContent = hudS = t; }; const say = t => { $('say').textContent = t; $('say').classList.add('on'); document.documentElement.classList.add('saying'); sayT = 3.2; };
function offer() { if (player.mode === 'drive') return player.stopping || Math.abs(player.ride.drive.u) > 2 ? '' : 'Get out'; if (player.mode === 'use') return deeds.canRise() ? 'Get up' : ''; if (player.mode !== 'foot' || player.auto) return ''; return deeds.near() || (player.near(rides) ? 'Get in' : ''); }
function action() { if (sheet.open) return; if (player.mode === 'drive') { player.exit(); return; } if (player.mode === 'use') { deeds.rise(); return; } if (player.mode !== 'foot') return; if (player.auto) { player.cancel(); return; } if (deeds.near()) { deeds.go(); return; } const r = player.near(rides); if (r) player.approach(r); }
function mode() { const m = player.mode; root.classList.toggle('drive', m === 'drive'); drop(); }
let wasHit = 0, foot = [0, 0];
function tick(dt, w = wish(), pd = pedals()) {
  const driving = player.mode === 'drive'; if (sheet.open) { w = { mag: 0, look: cam.yaw }; pd = { steer: 0, gas: 0, brake: driving ? 1 : 0, hand: 1 }; } [w, pd] = deeds.limit(w, pd); for (const r of rides) { const mine = r === player.ride && driving; r.drive.update(dt, mine ? player.stopping ? { steer: pd.steer, gas: 0, brake: .7, hand: 0, still: 1 } : pd : { steer: 0, gas: 0, brake: 0, hand: 1, still: 1 }); r.drive.lights = mine || r === player.ride ? (auto ? +(world.lit > .35) : lights) : 0; }
  if ((w.mag || pd.gas) && !moved) { moved = true; root.classList.add('moved'); }
  player.update(dt, w, pd); guide?.(player); for (const r of rides) { r.car.update(r.drive); r.car.courtesy(world.lit, r === player.ride, dt); const d = r.drive; r.slab.position.set(d.x, height(d.x, d.z) + .022, d.z); r.slab.rotation.y = d.yaw; if (r === player.ride) r.car.instruments({ kmh: d.kmh, gear: player.mode === 'drive' ? d.gear < 0 ? 'R' : 'D' : 'P', clock: clock(), fuel: Math.round(game.s.fuel) + ' L' }); }
  life.update(dt, camera, player, rides, driving); cam.drag = ptr.size > 0; cam.update(dt, player, k('KeyQ', 'Comma') - k('Period')); const onFoot = player.mode === 'foot'; contact.show(onFoot); for (const r of rides) r.car.mats[2].opacity = r === player.ride && cam.inside ? .1 : .4; if (onFoot) contact.update(mover); world.shadowSize(driving ? 24 : 12); const P = { x: player.x, y: player.y, z: player.z }; world.indoors = inside(P); world.eye = camera.position; animate(world, dt, life.ready ? [P, ...life.people.list.map(a => a.p)] : [P]); world.update(dt, P, camera.position); life.draw(dt, camera); if (loose) { loose.update(dt, P, world.indoors || driving && player.ride.drive.kmh > 45); motes && motes.update(dt, camera.position, world, world.indoors, renderer.domElement.height); } { const d = player.ride?.drive, v = driving ? d.u : 0; stream.update(dt, P.x, P.z, v ? Math.sin(d.yaw) * v : 0, v ? Math.cos(d.yaw) * v : 0, tier ? 6 : 4); if (shops.ready) shops.update(dt, driving || !onFoot ? P : camera.position); } noise(dt, driving, pd); deeds.tick(dt); game.clock(world.hour);
  const t = offer(); if (t !== label) { label = t; $('b-act').hidden = !t; $('b-act').firstChild.textContent = t; } const i2 = deeds.item(); if (i2 !== label2) { label2 = i2; $('b-item').hidden = !i2; $('b-item').firstChild.textContent = i2; } hud(dt); if (sayT > 0 && (sayT -= dt) <= 0) ($('say').classList.remove('on'), document.documentElement.classList.remove('saying')); if (driving) { const v = String(Math.round(player.ride.drive.kmh)); if ($('v').textContent !== v) $('v').textContent = v; }
}
const clock = () => { const h = world.hour, m = Math.floor(h % 1 * 60); return `${Math.floor(h)}:${String(m).padStart(2, '0')}`; };
function noise(dt, driving) {
  const r = player.ride, d = r?.drive; if (d) { const [x, z] = out(d, 0, 2.6), [tx, tz] = out(d, 0, 18); beam.position.set(x, d.y + .95, z); beam.target.position.set(tx, d.y - .2, tz); beam.intensity = d.lights ? 60 : 0; if (d.hit > 1.2 && wasHit < .1) audio.crash(d.hit); wasHit = d.hit; } else beam.intensity = 0;
  if (player.mode === 'foot') mover.feet.forEach((f, i) => { const on = +f.lock; if (on && !foot[i] && mover.speed > .4) audio.step(clamp(mover.speed / 2.5, .4, 1.6)); foot[i] = on; });
  audio.update({ rpm: d ? d.rpm : 0, thr: d ? d.thr : 0, v: d ? Math.abs(d.u) : 0, skid: d ? clamp(d.skid || 0, 0, 1) : 0, car: driving, cabin: driving && cam.view, sea: sea(player), rain: world.w.rain, city: 1, hum: life.hum || 0 });
}
let acc = 0, slow = 0, good = 0, cnt = 0, roof = lens.max;
// every half second: when frames come late, first give up the dearest effects one at a time, then sharpness; after a long steady spell try one step back up, and never retry a step that failed
function pace() {
  if (q.has('q') || document.hidden || !lens.awake) return; const f = stat.fps; slow = f < 50 ? slow + (f < 32 ? 2 : 1) : 0; good = f > 56 ? good + 1 : 0;
  if (slow > 3) { slow = good = 0; if (lens.level > 0) { if (api.detail) roof = Math.min(roof, lens.level - 1); lens.set(lens.level - 1); } else if (ratio > (api.detail ? .8 : 1.05)) { ratio = Math.max(.75, ratio * .85); sized = 1; } }
  else if (good > 24 && lens.level < roof) { good = 0; lens.set(lens.level + 1); }
}
function loop(t) {
  requestAnimationFrame(loop); if (sized) { sized = 0; size(); } // resizing wipes the picture, so it only ever happens just before a frame is drawn
  const raw = last ? (t - last) / 1000 : 1 / 60; last = t; tick(clamp(raw, .001, .1)); shine(); paint(); frames++;
  acc += raw; cnt++; if (acc > .5) { stat.fps = cnt / acc; acc = cnt = 0; show(); pace(); }
}
// ---- figures anyone can read off on their own phone
const panel = () => { const p = $('stats'); p.hidden = !p.hidden; $('b-stats').setAttribute('aria-expanded', !p.hidden); show(); }; $('b-stats').onclick = panel; $('b-reset').onclick = () => spawn(); $('b-place').onclick = () => { if (game) places({ here: PLACE, game, world }); };
function show() { if ($('stats').hidden) return; const i = { triangles: lens.tris ?? renderer.info.render.triangles, calls: lens.calls ?? renderer.info.render.calls }; $('s-ctl').textContent = (stat.control / 1000).toFixed(2) + ' s'; $('s-kb').textContent = Math.round(stat.kb) + ' KB'; $('s-all').textContent = stat.kbAll ? Math.round(stat.kbAll) + ' KB' : 'arriving'; $('s-fps').textContent = Math.round(stat.fps) + ' fps'; $('s-tri').textContent = Math.round(i.triangles / 1000) + 'k in ' + i.calls + ' draws'; $('s-res').textContent = Math.round(W * ratio) + ' × ' + Math.round(H * ratio); }
if (q.has('stats')) panel();
const api = window.__p1 = { stat, get mirror() { return mirror; }, cam, camera, scene, renderer, keys, inp, rides, audio, action, spawn, shine, step: (dt, w, p) => { tick(dt, w, p); shine(); paint(); }, lens, draw: paint, sim: (n, w, p) => { for (let i = 0; i < n; i++) tick(1 / 60, w, p); }, get player() { return player; }, get world() { return world; }, get mover() { return mover; }, get hero() { return hero; }, get life() { return life; }, get stream() { return stream; }, get shops() { return shops; }, get game() { return game; }, get use() { return use; }, get deeds() { return deeds; }, counters: COUNTERS, sheet, get frames() { return frames; }, collide, detail: false };
boot().catch(e => { console.error(e); $('fail').hidden = false; });
