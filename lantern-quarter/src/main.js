import * as THREE from '../vendor/three.module.js';
import { traffic } from './traffic.js';
import { row, booth, DOWN, HOUSE, UNDER, WALK, below, downFlight, fromShop, indoors, upFlight, upstairs, WICK, castCamera, onBoards, veil, walled, heightAt, moonlit, placeName, resolve, zoneOf } from './layout.js';
import { buildTextures } from './textures.js';
import { bakeVolume, CITY, DROWN, lamps, makeSky, Mirror, MOON, Post, STATION, U, useVolume, WATER_Y, WHO } from './gfx.js';
import { buildCity } from './city.js';
import { Crowd, wrap } from './crowd.js';
import { G_HERO, shootProbes } from './shops.js';
import { loadPeople, outfit, Person, PLAYER } from './person.js';
import { WIND } from './cloth.js';
import { Doors } from './doors.js';
import { Ferry } from './ferry.js';
import { Lighters } from './lighters.js';
import { employ } from './keep.js';
import { bankFolk } from './bank.js';
import { Flames } from './drowned.js';
import { Country, INNVOL } from './country.js';
import { Clearing } from './clearing.js';
import { innFolk } from './innfolk.js';
import { squareFolk } from './squarefolk.js';
import { bridgeFolk } from './bridgefolk.js';
import { harbourFolk } from './harbourfolk.js';
import { newCoats, upFolk } from './upfolk.js';
import { houseFolk } from './housefolk.js';
import { lanternFolk } from './lanternfolk.js';
import { laneFolk } from './lanefolk.js';
import { Saltgate } from './saltgate.js';
import { banks, shafts } from './hollow.js';
import { Haunt } from './haunt.js';
import { GARAGE, ROOMS, STABLE, country, landY, wood } from './land.js';
import { Night } from './night.js';
import { Ride } from './ride.js';
import { Drive, Mounts } from './drive.js';
import { Motoring } from './motoring.js';
import { Horses } from './roam.js';
import { Undertrade } from './undertrade.js';
import { Downtrade } from './downtrade.js';
import { HERE, INDOORS, makeHalos, makeMarker, makeSmoke, roomAt } from './fx.js';
import { Sound } from './audio.js';
import { Input } from './input.js';
import { KEEPS, Pastimes } from './pastimes.js';
import { drawMap, MAP_H, MAP_W } from './map.js';
import { store } from './store.js';
import { Wardrobe } from './wardrobe.js';
import { HEADS, LOOKS } from './looks.js';

const $ = id => document.getElementById(id), P = new URLSearchParams(location.search), DEV = P.has('dev');
const canvas = $('view'), V3 = THREE.Vector3, clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- quality
const TIERS = {
  low: { pr: 1.1, msaa: 2, mirror: 0, pool: 0.3, shadow: 2048, walkers: 14, bloom: true },
  medium: { pr: 1.25, msaa: 2, mirror: 0.34, pool: 0.4, shadow: 2560, walkers: 24, bloom: true },
  high: { pr: 1.75, msaa: 4, mirror: 0.5, pool: 0.5, shadow: 3072, walkers: 38, bloom: true },
};
const PHONE = matchMedia('(pointer:coarse)').matches, FINEST = PHONE ? 1.6 : 1, FRESH = PHONE ? 1.3 : 1; // a phone packs three dots into every point: it starts at 1.6 of them and climbs to 2 while the frames keep time
if (PHONE) { TIERS.low.pr = 1.25; TIERS.medium.pr = 1.75; TIERS.high.pr = 2.25; }
const saved = P.get('q') || store.get('lq.quality') || 'auto';
let choice = TIERS[saved] ? saved : 'auto', tier = choice !== 'auto' ? choice : PHONE ? 'low' : 'medium', dyn = choice === 'auto' ? FRESH : 1;

let renderer;
function fail(msg) { $('load').hidden = true; $('fatal').hidden = false; $('fatal-msg').textContent = msg; }
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch { fail('This browser could not start WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari with hardware acceleration turned on.'); throw new Error('webgl'); }
{ // twelve taps instead of five: small shadows on faces and shoulders then end softly rather than in blocks
  const C = THREE.ShaderChunk, k = 'shadowmap_pars_fragment', a = C[k].indexOf('shadow = (', C[k].indexOf('getShadow')), e = ') * 0.2;', b = C[k].indexOf(e, a); if (a > 0 && b > a) C[k] = C[k].slice(0, a) + 'shadow = 0.0; for ( int i = 0; i < 12; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) ); shadow /= 12.0;' + C[k].slice(b + e.length); { const i = C[k].indexOf('for ( int i = 0; i < 5; i ++ )', C[k].indexOf('getPointShadow')), j = C[k].indexOf('shadow *= 0.2;', i); if (i > 0 && j > i) C[k] = C[k].slice(0, i) + C[k].slice(i, j).replaceAll('i < 5', 'i < 12').replace('i, 5, phi', 'i, 12, phi') + 'shadow /= 12.0;' + C[k].slice(j + 14); }
}
renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the grade pass owns both
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.info.autoReset = false;
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail('The graphics context was lost. Reload the page to carry on.'); });

const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(52, 1, 0.08, 420), post = new Post(renderer), mirror = new Mirror(), pool = new Mirror(WATER_Y, 2, ['uReflW', 'uReflWM', 'uReflWOn']), sound = new Sound();
const input = new Input(canvas, { stick: $('stick'), nub: $('nub'), run: $('b-run'), use: $('b-use') });

const key = new THREE.DirectionalLight(0x9db6e4, 2.0); key.castShadow = true; key.shadow.camera.near = 1; key.shadow.camera.far = 70; Object.assign(key.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.024; key.shadow.radius = 3.5; scene.add(key, key.target);
const DUSKDIR = new V3(-0.42, 0.86, 0.30).normalize(), KEYDIR = DUSKDIR.clone(), DUSKLIGHT = new THREE.Color(0x9db6e4), MOONLIGHT = new THREE.Color(0xb4c8ee), MOONDIR = new V3(MOON.x, MOON.y + 0.06, MOON.z).normalize(); let moon = 0;
const skylight = new THREE.HemisphereLight(0x7d9cd6, 0x3c3836, 1.15); scene.add(skylight); scene.environmentIntensity = 1.1;
const lampLight = new THREE.PointLight(0xffb870, 0.55, 4, 1.5); scene.add(lampLight); { const s = lampLight.shadow; lampLight.castShadow = true; s.mapSize.set(PHONE ? 384 : 640, PHONE ? 384 : 640); s.camera.near = 0.15; /* outside the lantern itself */ s.bias = -0.004; s.normalBias = 0.03; s.radius = 5.5; s.intensity = 0; s.autoUpdate = false; s.needsUpdate = true; } // only throws shadows by night: see nightfall

function applyTier() {
  const t = TIERS[tier]; const w = innerWidth, h = innerHeight, pr = Math.max(0.5, Math.min(devicePixelRatio || 1, t.pr) * dyn);
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false); const W = Math.max(2, Math.floor(w * pr)), H = Math.max(2, Math.floor(h * pr));
  camera.aspect = w / h; camera.fov = w < h ? 60 : 47; camera.updateProjectionMatrix();
  post.size(W, H, t.msaa, t.bloom); post.fin.uniforms.crisp.value = Math.min(1, Math.max(0, (devicePixelRatio || 1) / pr - 1)) * 0.9; /* where the picture is stretched to fill the screen, its edges are drawn a little firmer */ if (t.mirror) mirror.size(W * t.mirror, H * t.mirror); U.uReflOn.value = t.mirror ? 1 : 0; pool.size(W * t.pool, H * t.pool); // on the lowest tier the water still holds the sky, the boats and their lanterns
  for (const m of city.statics) if (m.name !== 'sett') t.mirror ? m.layers.enable(2) : m.layers.disable(2);
  if (key.shadow.mapSize.x !== t.shadow) { key.shadow.mapSize.set(t.shadow, t.shadow); key.shadow.map?.dispose(); key.shadow.map = null; } crowd?.setCount(t.walkers); $('q').value = choice;
}

// ---------------------------------------------------------------- world state
let sky, city, crowd, hero, smoke, halos, marker, T, parcel, heroLamp;
const ROOMLIGHT = new THREE.Color(1.0, 0.80, 0.60);
const START = { x: 0.6, z: 52, yaw: Math.PI };
const pl = { pos: new V3(START.x, 0, START.z), vel: new V3(), yaw: START.yaw, y: 0, grade: 0 };
const cam = { yaw: Math.PI, pitch: 0.13, dist: 2.3, want: 2.3, zoom: 2.3, pivot: new V3(), shot: null };

// ---------------------------------------------------------------- the errand
const PEOPLE = {
  marrow: { name: 'Marrow', at: [-4.95, 40.65], yaw: 1.7, work: 'write', look: { who: 'otto', apron: 0x9a8a70, hat: 'cap', hatColor: 0x35504a, girth: 1.12, act: 'talk' } },
  quill: { name: 'Warden Quill', at: [-28.3, -2.6], yaw: 1.4, work: 'read', look: { who: 'tess', coat: 0x36465c, skin: 0xa8978a, hat: 'felt', hatColor: 0x20262c, height: 1.03, act: 'talk' } },
  ilya: { name: 'Ilya Venn', at: [34.95, 16.35], yaw: -1.9, work: 'lamp', look: { who: 'bram', apron: 0x4a3a30, tint: 0xd8c8b0, act: 'work' } },
  oona: { name: 'Oona, bell-keeper', at: [1.9, -42.6], yaw: 0.2, work: 'sew', look: { who: 'nadia', skin: 0x847468, tint: 0xc08a78, height: 0.96, act: 'talk' } },
};
const MISSION = [
  { who: 'marrow', text: 'Collect the waybill from Marrow', hint: 'Post counter, Tallow Row', say: ['There you are. The great lamp in Bellstair tower has gone dark, and there are boats still out in the fog.', 'A new glass mantle came in on the last tide. Take this waybill to Warden Quill on the quay and she will release it.'] },
  { who: 'quill', text: 'Claim the lamp mantle from Warden Quill', hint: 'Slackwater Quay, west of Lamp Court', gain: true, say: ['Marrow’s seal, good. One lamp mantle, blown thin as breath. Carry it on your back and mind the crowd.', 'It needs a wick before it will hold a flame. Ilya Venn keeps a shop down Needle Lane, on the far side of the court.'] },
  { who: 'ilya', text: 'Have Ilya fit the wick', hint: 'Lampwright’s shop, Needle Lane, east of Lamp Court', say: ['Hold it to the light… not a crack. You have careful feet, courier.', 'There. Trimmed and seated. Up the Bellstair with you, quick, before the dusk is gone.'] },
  { who: 'oona', text: 'Deliver the mantle to the bell-keeper', hint: 'Top of the Bellstair, north of Lamp Court', say: ['You made it. Stand back now and shade your eyes.'] },
];
const g = { mode: 'load', step: 0, time: 0, line: 0, talk: null, fin: 0, near: null };
let past, noteT = 0;
function note(a, b = '') { $('note').hidden = false; $('note-a').textContent = a; $('note-b').textContent = b; $('note').classList.remove('new'); void $('note').offsetWidth; $('note').classList.add('new'); noteT = b ? 5 : 2.6; }
const errand = () => sunken.on && dark?.letter.goal ? dark.letter : null; // by night it is the letter
const goal = () => errand()?.goal ?? MISSION[g.step], npc = () => { const e = errand(); return e ? { at: e.target } : PEOPLE[goal()?.who]; };

function setObjective(pulse) {
  const m = goal(); $('obj').hidden = !m; if (!m) { marker.visible = false; return; }
  $('obj-n').textContent = errand() ? 'By night' : `${g.step + 1} of ${MISSION.length}`; $('obj').classList.toggle('night', !!errand()); $('obj-t').textContent = m.text; $('obj-h').textContent = m.hint;
  const n = npc(); marker.position.set(n.at[0], heightAt(...n.at), n.at[1]); marker.visible = true;
  if (pulse) { $('obj').classList.remove('new'); void $('obj').offsetWidth; $('obj').classList.add('new'); }
}
function reset() {
  ride?.reset(); wardrobe.reset(); veiled(0); doors.reset(); ferry.reset(); dark.letter.reset(); dark.dread.reset(); haunt?.reset(); g.last = false; tight = 0; ask(false); told = false;
  Object.assign(g, { step: 0, time: 0, line: 0, talk: null, fin: 0, near: null }); pl.pos.set(START.x, 0, START.z); pl.vel.set(0, 0, 0); pl.yaw = START.yaw; pl.y = 0; cam.yaw = Math.PI; cam.pitch = 0.13; cam.shot = null; cam.pivot.set(START.x, 1.5, START.z); cam.dist = cam.want = cam.zoom = 2.3;
  parcel.visible = false; hero.reach = 0; lit(0); $('talk').hidden = true; $('done').hidden = true; setObjective(true); input.reset(); $('b-run').setAttribute('aria-pressed', input.run);
}
function lit(k) { city.beacon.material.color.setRGB(0.12 + k * 16, 0.08 + k * 10.5, 0.05 + k * 5.2); beaconGlow.material.uniforms.k.value = k; U.uLamp.value = 1 + k * 0.22; }
function play() { document.body.dataset.mode = 'play'; g.mode = 'play'; input.enabled = true; $('title').hidden = $('pause').hidden = $('done').hidden = true; $('hud').hidden = false; canvas.focus({ preventScroll: true }); }
function begin() { sound.start(); reset(); play(); if (!input.touch) lock(); }
function lock() { try { canvas.requestPointerLock?.()?.catch?.(() => { }); } catch { /* optional */ } }
function pause(on = g.mode !== 'pause') {
  if (on && g.mode === 'play') { g.mode = 'pause'; document.body.dataset.mode = 'pause'; input.enabled = false; input.reset(); input.k.clear(); $('pause').hidden = false; atlas(); document.exitPointerLock?.(); $('p-resume').focus({ preventScroll: true }); $('pause').scrollTop = 0; sound.pause(true); }
  else if (!on && g.mode === 'pause') { sound.pause(false); play(); if (!input.touch) lock(); }
}
function atlas() { const n = goal() && npc(), W = Math.min(innerWidth - 80, 380), H = innerHeight - (innerWidth > 760 ? 110 : 330), s = Math.max(1.9, Math.min(W / MAP_W, H / MAP_H)); $('map').style.width = MAP_W * s + 'px'; drawMap($('map'), s, { dpr: Math.min(3, devicePixelRatio || 1), player: [pl.pos.x, pl.pos.z, pl.yaw], goal: n && n.at }); $('keeps').replaceChildren(...Object.entries(KEEPS).map(([k, v]) => { const li = document.createElement('li'), b = document.createElement('b'); li.className = past.got.has(k) ? 'got' : ''; b.textContent = v.name; li.append(b, past.got.has(k) ? 'Found' : v.how); return li; })); }
function talk() { const m = goal(), n = npc(); g.talk = m; g.line = 0; pl.vel.set(0, 0, 0); $('talk').hidden = false; $('talk-n').textContent = n.name; say(); sound.page(); }
function say() { $('talk-t').textContent = g.talk.say[g.line]; $('talk-c').textContent = g.line < g.talk.say.length - 1 ? 'Next' : g.talk.last || 'Take it'; if (g.talk === MISSION[3]) $('talk-c').textContent = 'Hand it over'; }
function advance() {
  if (!g.talk) return false; if (++g.line < g.talk.say.length) { say(); sound.page(); return true; }
  const m = g.talk; g.talk = null; $('talk').hidden = true; if (m.end) { m.end(); return true; } if (m.gain) parcel.visible = true; g.step++; sound.chime();
  if (g.step === MISSION.length) finale(); else setObjective(true); return true;
}
function finale() { g.fin = 0.001; parcel.visible = false; marker.visible = false; $('obj').hidden = true; g.mode = 'fin'; document.body.dataset.mode = 'fin'; input.enabled = false; input.reset(); document.exitPointerLock?.(); sound.bell(); }
function results(night) {
  const L = night !== undefined, key = L ? 'lq.best2' : 'lq.best'; g.last = L; if (L) { input.enabled = false; input.reset(); document.exitPointerLock?.(); marker.visible = false; $('obj').hidden = true; } $('done').querySelector('h2').textContent = L ? 'The letter is answered' : 'The great lamp is lit';
  g.mode = 'done'; document.body.dataset.mode = 'done'; const t = L ? night : g.time, best = +store.get(key) || Infinity, rec = t < best; if (rec) store.set(key, t.toFixed(2));
  $('d-time').textContent = clock(t); $('d-best').textContent = clock(Math.min(t, best)); $('d-rank').textContent = t < 100 ? 'Lightning in a long coat' : t < 160 ? 'A steady, trusted hand' : 'Unhurried, and nothing broken';
  if (L) $('d-rank').textContent = t < 150 ? 'Did not wait about' : t < 260 ? 'Steady hands in the dark' : 'Stopped to listen to the bell';
  $('d-note').textContent = L ? 'Behind you, out over the water, a lamp is still burning.' : rec && best < Infinity ? 'A new best for this errand.' : t < 100 ? 'Marrow will be telling this one for weeks.' : 'Under 1:40 earns the top courier’s mark.'; $('hud').hidden = true; $('done').hidden = false; $('d-again').focus();
}
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

input.on.use = () => { if (g.mode !== 'play') return; if (g.pick) g.pick.go(g.pick.i); else if (wardrobe.busy) wardrobe.skip(); else if (g.talk) advance(); else if (g.near) g.near.use ? g.near.use() : talk(); };
input.on.click = () => g.pick ? (g.pick.go(g.pick.i), true) : g.talk ? advance() : false;
input.on.pause = () => { if (g.pick) shut(); else if (g.mode === 'play') pause(true); else if (g.mode === 'pause') pause(false); };
input.on.unlock = () => pause(true); input.on.zoom = d => { cam.zoom = clamp(cam.zoom + d * 0.3, 1.5, 5.2); };
$('start').onclick = begin; $('p-resume').onclick = () => pause(false); $('d-again').onclick = () => { if (g.last) { dark.letter.reset(); pl.pos.set(-66.5, 0, -96); pl.vel.set(0, 0, 0); pl.yaw = Math.PI; pl.y = heightAt(-66.5, -96); cam.yaw = Math.PI; cam.shot = null; setObjective(true); } else reset(); play(); if (!input.touch) lock(); }; $('p-restart').onclick = () => { sound.pause(false); reset(); play(); }; $('b-pause').onclick = () => pause(true); $('talk').onclick = () => advance(); $('r-load').onclick = () => location.reload();
$('d-stay').onclick = () => { play(); setObjective(); if (!input.touch) lock(); };
$('q').onchange = e => { choice = e.target.value; store.set('lq.quality', choice); if (choice !== 'auto') tier = choice; else if (PHONE) tier = 'low'; dyn = choice === 'auto' ? FRESH : 1; roof = 9; applyTier(); };
$('sens').value = input.sens; $('sens').oninput = e => { input.sens = +e.target.value; store.set('lq.sens', input.sens); };
$('snd').checked = sound.on; $('snd').onchange = e => sound.set(e.target.checked);
addEventListener('resize', () => { if (g.mode !== 'load') applyTier(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

// ---------------------------------------------------------------- player and camera
const tmp = new V3();
/** The lantern on the road: hardly wanted under the moon, a good deal under the trees. */
const torch = () => pl.pos.x < -99 || pl.y < 1 && pl.pos.x < -95.4 ? 0.42 + 0.58 * wild : 0;
function movePlayer(dt) {
  const m = g.talk || g.pick || g.mode !== 'play' ? { x: 0, y: 0, run: false } : input.move(), mag = Math.min(1, Math.hypot(m.x, m.y));
  const on = ferry.ride(dt, pl, { ...m, mag }, cam) ?? ride?.step(dt, pl, m, mag, cam), lead = on ? null : ride?.drive(dt, pl) ?? dark.letter.drive(dt, pl) ?? wardrobe.drive(dt, pl) ?? saltgate.drive(pl) ?? doors.drive(dt, pl, { ...m, mag }, cam.yaw); if (lead) pl.lead = 1;
  const top = (m.run ? 5.0 : 2.35) * (1 - 0.32 * doors.k * (m.run ? 1.35 : 0.6)), s = Math.sin(cam.yaw), c = Math.cos(cam.yaw); // camera looks along (s, c)
  const wx = lead ? lead.vx : (-m.y * s - m.x * c) * top, wz = lead ? lead.vz : (-m.y * c + m.x * s) * top, k = 1 - Math.exp(-(mag > 0.05 || lead ? 9 : 12) * dt); pl.vel.x += (wx - pl.vel.x) * k; pl.vel.z += (wz - pl.vel.z) * k;
  if (mag > 0.05 && !lead) { tmp.set(pl.vel.x, 0, pl.vel.z); doors.funnel(pl.pos, tmp); drift.set(tmp.x - pl.vel.x, 0, tmp.z - pl.vel.z); } else drift.set(0, 0, 0);
  const ox = pl.pos.x, oz = pl.pos.z, d = Math.hypot(pl.vel.x, pl.vel.z) * dt, n = Math.max(1, Math.ceil(d / 0.12)); // sub-step so nothing tunnels
  if (!on) for (let i = 0; i < n; i++) { pl.pos.x += (pl.vel.x + drift.x) * dt / n; pl.pos.z += (pl.vel.z + drift.z) * dt / n; crowd.push(pl.pos, 0.28, pl.vel, dt / n); horses?.push(pl.pos, 0.26); ride?.push(pl.pos, 0.26); doors.push(pl.pos, 0.26); saltgate.push(pl.pos, 0.26); if (sunken.on) dark.letter.push(pl.pos, 0.30); resolve(pl.pos, 0.30, true); }
  const v = on ? on.v : Math.hypot(pl.pos.x - ox, pl.pos.z - oz) / Math.max(dt, 1e-4); let tr = on ? on.tr : 0;
  const face = on ? null : lead ? lead.yaw : g.talk ? Math.atan2(npc().at[0] - pl.pos.x, npc().at[1] - pl.pos.z) : mag > 0.05 ? Math.atan2(pl.vel.x, pl.vel.z) : null; if (face !== null) { const w = wrap(face - pl.yaw); tr = w * (1 - Math.exp(-(g.talk ? 6 : 10) * dt)); pl.yaw += tr; }
  const h = on?.mount ? pl.y : on?.y ?? heightAt(pl.pos.x, pl.pos.z, pl.pos.y), oy = pl.pos.y; pl.pos.y = h; { const y = damp(pl.y, h, 16, dt), m = on ? 2.6 * dt : 1e9; pl.y += clamp(y - pl.y, -m, m); } /* over the boat's side in a step, not a drop */ pl.grade = damp(pl.grade, v > 0.4 ? clamp((h - oy) / Math.max(v * dt, 1e-4), -0.5, 0.5) : 0, 8, dt);
  if (!on?.mount) { hero.mesh.position.set(pl.pos.x, pl.y, pl.pos.z); hero.mesh.rotation.y = pl.yaw; } hero.reach = damp(hero.reach, g.talk && g.line === g.talk.say.length - 1 ? 0.85 : 0, 6, dt); hero.look = damp(hero.look, mag > 0.05 ? 0 : wrap(cam.yaw - pl.yaw) * 0.35, 4, dt);
  wardrobe.aim(dt, pl); hero.pose(dt, on?.mount ? 0 : Math.min(v, 5.2), on?.mount ? 0 : tr / Math.max(dt, 1e-4), pl.grade); ride?.after(dt); wardrobe.after(dt); if (hero.stepped && !on?.mount && g.mode === 'play') sound.step(v > 3, !!on || onBoards(pl.pos.x, pl.pos.z, pl.pos.y));
  G_HERO.foot.set(pl.pos.x, pl.y, pl.pos.z); G_HERO.lamp.copy(hero.gear.at); hero.gear.hang(hero, dt); lampLight.intensity = dark.letter.gutter * dark.dread.gut * ((0.55 - 0.25 * doors.k) * (1 - night) + 5.0 * Math.max(night, moon * torch() * (0.62 + 0.40 * wild))) * (1 - 0.6 * doors.hand.k) * (1 - 0.35 * dark.letter.hand.k) * (1 + night * 0.035 * Math.sin(hero.t * 13) * Math.sin(hero.t * 7.1)); const dk = Math.max(night, moon * torch()); lampLight.distance = 4 + 10 * dk; lampLight.decay = 1.5 - 0.75 * dk; hero.gear.up = damp(hero.gear.up, (night > 0.55 || wild > 0.35) && g.mode === 'play' ? 1 : 0, 2.6, dt); lampLight.position.copy(hero.gear.at).addScaledVector(tmp.set(Math.cos(pl.yaw), 0, -Math.sin(pl.yaw)), 0.28 - 0.16 * hero.gear.up); return { v, mag, x: m.x };
}
// the boom also feels a little to either side, so an edge about to swing across the view draws the camera in beforehand instead of all at once
let aside = 1; // but not while going in at a door, where the frame is meant to pass close by
/** On the stair up through a shop the boom lies along the flight, looking up it or down. */
function rise({ s: S, x, u, a }, s, c) { const o = fromShop(S, 0, 0), e = fromShop(S, 1, 0), k = s * (e[0] - o[0]) + c * (e[1] - o[1]), at = x + k * 0.8; return -k * a * clamp((at - u.foot + 0.9) / 0.9, 0, 1) * clamp((u.top + 0.5 - at) / 0.9, 0, 1); }
function feel(x, y, z, yaw, cp, sp, want, slim, dt) {
  aside = damp(aside, (doors.job ? doors.job.out : doors.brink(pl.pos) > 0.05) ? 0 : 1, 7, dt); let best = want;
  for (let i = -4; i <= 4; i++) { const a = yaw + i * 0.1, ease = i ? Math.abs(i) * 0.17 + (1 - aside) * 2.4 : 0; if (ease < best) best = Math.min(best, castCamera(x, y, z, -Math.sin(a) * cp, sp, -Math.cos(a) * cp, want, slim) + ease); }
  return best;
}
function moveCamera(dt, mv) {
  if (cam.shot) { cam.shot(dt); return; }
  cam.yaw = wrap(cam.yaw - input.mx); cam.pitch = clamp(cam.pitch + input.my, -0.42, 0.72); input.mx = input.my = 0;
  cam.sky = pl.pos.x < -95.4 && pl.pos.z > -1.4 && pl.pos.z < 8.6 && pl.pos.x > -98 ? 1 : 0;
  if (mv.v > 0.8 && performance.now() - input.lastLook > 1400) { cam.yaw = wrap(cam.yaw - mv.x * Math.min(1, mv.v / 2.4) * dt * 1.15); cam.pitch = damp(cam.pitch, 0.13 - 0.15 * cam.sky, 0.8, dt); } else if (cam.sky > 0.5 && performance.now() - input.lastLook > 1400) cam.pitch = damp(cam.pitch, -0.02, 0.8, dt); // out on the gallery the eye lifts to the moon
  if (g.talk) { const n = npc(), a = Math.atan2(n.at[0] - pl.pos.x, n.at[1] - pl.pos.z) + 0.72; cam.yaw = wrap(cam.yaw + wrap(a - cam.yaw) * (1 - Math.exp(-3 * dt))); cam.pitch = damp(cam.pitch, 0.08, 3, dt); }
  const job = doors.job, mine = performance.now() - input.lastLook > 700, line = !mine ? null : job ? doors.yaw(job.d, 0, job.out ? -1 : 1) + 0.34 * doors.show : mv.v > 0.5 ? doors.line(pl) : null; if (line != null) cam.yaw = wrap(cam.yaw + wrap(line - cam.yaw) * (1 - Math.exp(-4 * dt)));
  const p = cam.pivot, fy = pl.y + 1.50 - 0.42 * (ride?.on ? ride.k : 0); /* from the saddle the horse is in the picture too */ p.x = damp(p.x, pl.pos.x, 16, dt); p.z = damp(p.z, pl.pos.z, 16, dt); p.y = damp(p.y, fy, 9, dt);
  const s = Math.sin(cam.yaw), c = Math.cos(cam.yaw), bx = p.x - s * 0.8, stair = p.z < UNDER.z1 && p.z > UNDER.z0 && p.x < -61 ? clamp((bx - UNDER.x0 + 0.5) / 0.9, 0, 1) * clamp((-61.5 - bx) / 0.9, 0, 1) : 0; /* under the sloping vault of the stair the boom lies along the slope */ const fl = downFlight(p.x, p.z), uf = row(p.x) || p.x > 20.8 && p.x < 22.9 && p.z < 5 && p.z > -1.2 || p.x > 11.8 && p.x < 15.9 && p.z < -22.9 && p.z > -24.8 ? upFlight(p.x, p.z, pl.pos.y) : null, dip = uf ? rise(uf, s, c) : fl === 1 ? c * clamp((p.z + c * 0.8 - 44.2) / 0.9, 0, 1) * clamp((53.2 - p.z - c * 0.8) / 0.9, 0, 1) * Math.atan((0.022 - DOWN.gal) / (DOWN.an * DOWN.ago)) : fl === 2 ? s * clamp((p.x + s * 0.8 - 36.8) / 0.9, 0, 1) * clamp((43.6 - p.x - s * 0.8) / 0.9, 0, 1) * Math.atan((DOWN.gal - DOWN.y) / (DOWN.bn * DOWN.bgo)) : 0;
  cam.stair = damp(cam.stair ?? 0, Math.max(stair, Math.min(1, Math.abs(dip) * 1.6)), 5, dt); cam.tip = damp(cam.tip ?? 0, dip + stair * Math.atan(-UNDER.y / (UNDER.n * UNDER.go) * s), 5, dt); const top = moon > 0.5 ? horses?.veil(p.x, p.z, -s, -c, 3) ?? (p.x < -200 ? veil(p.x, p.z, -s, -c, 4) : null) : null, up = top ? clamp(Math.atan((top.y + 0.25 - p.y) / Math.max(0.3, top.d)) - cam.pitch, 0, 0.75) : 0; cam.over = damp(cam.over ?? 0, up, up > (cam.over || 0) ? 7 : 2.5, dt); /* with a hedge at one's back the eye goes up and looks over it */ const pitch = clamp(cam.pitch * (1 - 0.6 * cam.stair) + cam.tip + cam.over, -0.72, 0.8), cp = Math.cos(pitch), sp = Math.sin(pitch);
  // shoulder offset first, itself collision-checked, then the boom
  const near = tight = damp(tight, Math.max(doors.k, tavernK(), boothK(), doors.brink(pl.pos), doors.brink(camera.position, 9, 3.6)), 5, dt), slim = 0.22 - 0.12 * near; let off = (innerWidth < innerHeight ? 0.30 : 0.50) * (1 - 0.8 * near) * (1 - doors.pass) * (1 - 0.45 * cam.stair); off += ((innerWidth < innerHeight ? 0.42 : 0.66) - off) * doors.show; /* over the right shoulder while the hand is on a door */ const so = castCamera(p.x, p.y, p.z, -c, 0, s, off + 0.01, 0.2); off = Math.min(off, so); cam.off = damp(cam.off ?? off, off, 10, dt); const ox = p.x - c * Math.min(cam.off, off), oz = p.z + s * Math.min(cam.off, off);
  const want = Math.max(0.95, (g.talk ? 2.4 : (ferry.on ? Math.min(cam.zoom, 2.6) : ride?.on ? cam.zoom + (Math.max(cam.zoom, ride.far) - cam.zoom) * ride.k : cam.zoom) + Math.min(mv.v, 5) * 0.10 * (1 - near)) * (1 - 0.30 * near) * (1 - 0.5 * doors.squeeze) * (1 - 0.14 * doors.pass)), hit0 = ferry.boom(ox, oz, -s * cp, -c * cp, doors.cast(ox, p.y, oz, -s * cp, -c * cp, feel(ox, p.y, oz, cam.yaw, cp, sp, want, slim, dt), 0.10)), hit1 = ride ? ride.boom(ox, p.y, oz, -s * cp, sp, -c * cp, hit0) : hit0, hit = horses ? horses.boom(ox, p.y, oz, -s * cp, sp, -c * cp, hit1, dt) : hit1; cam.dist = hit < cam.dist ? Math.min(damp(cam.dist, hit, 16, dt), hit + slim * 0.6) : damp(cam.dist, hit, 3.2, dt); // in quickly and never past the wall itself, out gently
  camera.position.set(ox - s * cp * cam.dist, p.y + sp * cam.dist, oz - c * cp * cam.dist); { const C = camera.position, X = pl.pos.x, Z = pl.pos.z, dx = C.x - X, dy = C.y - fy, dz = C.z - Z, l = Math.hypot(dx, dy, dz); if (l > 0.01 && walled(C.x, C.y, C.z)) { const h = castCamera(X, fy, Z, dx / l, dy / l, dz / l, l, 0.05); C.set(X + dx / l * h, fy + dy / l * h, Z + dz / l * h); } } /* the pivot trails the player, so on a tight corner the last word is the line from the head */ if (moon > 0.5 && camera.position.x < -96) { const C = camera.position, lo = landY(C.x, C.z) + 0.34; if (C.y < lo) C.y = lo; horses?.lift(C, dt); } /* nor into a bank or a hillside */ camera.lookAt(ox + s * 4 * cp, p.y - sp * 4, oz + c * 4 * cp); hero.mesh.visible = hero.gear.lamp.visible = cam.dist > 0.75; const fov = (innerWidth < innerHeight ? 60 : 47) + near * 7; if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- HUD marker
const proj = new V3();
function hud() {
  const n = goal() && g.mode === 'play' && !g.talk ? npc() : null, W = $('way'); $('place').textContent = placeName(pl.pos.x, pl.pos.z, pl.pos.y); $('time').textContent = clock(errand()?.time ?? g.time); if (g.ern !== !!errand()) { g.ern = !!errand(); setObjective(true); }
  if (!n) { W.hidden = true; } else {
    const y = heightAt(...n.at), d = Math.hypot(n.at[0] - pl.pos.x, n.at[1] - pl.pos.z); proj.set(n.at[0], y + 2.35, n.at[1]).applyMatrix4(camera.matrixWorldInverse); const behind = proj.z > -0.1; proj.applyMatrix4(camera.projectionMatrix);
    let x = proj.x, yy = proj.y; if (behind) { x = x > 0 ? -1 : 1; yy = -0.2; } const mx = 1 - 70 / innerWidth, my = 1 - 150 / innerHeight, edge = Math.abs(x) > mx || Math.abs(yy) > my; x = clamp(x, -mx, mx); yy = clamp(yy, -my, my); W.hidden = d < 3; W.classList.toggle('edge', edge); W.style.transform = `translate(${((x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - yy) / 2 * innerHeight).toFixed(1)}px)`; $('way-d').textContent = Math.round(d) + ' m';
  }
  const E = errand(), near = E ? (g.mode === 'play' && !g.talk && !ferry.on && !g.pick ? E.near(pl.pos) ?? ferry.near(pl.pos) : null) : n && Math.hypot(n.at[0] - pl.pos.x, n.at[1] - pl.pos.z) < 2.3 ? n : g.mode === 'play' && !g.talk && !g.pick && !ferry.on ? ride?.busy ? ride.near(pl) : ferry.near(pl.pos) ?? past.near(pl.pos) ?? ride?.near(pl) ?? wardrobe.near(pl.pos, pl.yaw) ?? doors.near(pl.pos, pl.yaw) : null; if (near !== g.near) { g.near = near; $('prompt').hidden = !near; $('b-use').hidden = !near; if (near) $('b-use').textContent = near.verb || 'Speak'; } if (near) { const t = near.text ? near.text() : `Speak with ${near.name}`; if ($('prompt-t').textContent !== t) $('prompt-t').textContent = t; } if (g.talk && !$('prompt').hidden) { $('prompt').hidden = true; g.near = null; $('b-use').hidden = true; }
}

// ---------------------------------------------------------------- cinematic shots
const TITLE = [[1.9, 1.75, 49.5], [-0.8, 2.6, 30]]; let tt = 0;
function titleShot(dt) { tt += reduce ? 0 : dt; const w = Math.sin(tt * 0.07); camera.position.set(TITLE[0][0] + w * 0.9, TITLE[0][1] + Math.sin(tt * 0.11) * 0.12, TITLE[0][2] - (1 - Math.cos(tt * 0.05)) * 1.6); camera.lookAt(TITLE[1][0] - w * 0.6, TITLE[1][1], TITLE[1][2]); }
function finShot(dt) { g.fin += dt; const t = Math.min(1, g.fin / 7.5), e = t * t * (3 - 2 * t); lit(clamp((g.fin - 1.1) / 1.6, 0, 1)); camera.position.set(-1.6 + e * 3.4, 5.6 + e * 2.0, -9 - e * 4.5); camera.lookAt(innerWidth > 900 ? e * 3.2 : 0, 9 + e * 3.6, -45); if (g.fin > 7.6 && g.mode === 'fin') results(); }

const drift = new V3(); const tavernK = () => pl.pos.z > -7 && pl.pos.z < -1.2 ? clamp((-87.8 - pl.pos.x) / 1.4, 0, 1) : 0; /* how far into the Dry Anchor */ const boothK = () => booth(pl.pos.x, pl.pos.z) ? clamp((Math.abs(pl.pos.z - 76) - 4.4) / 0.9, 0, 1) : 0; /* or into one of the shops on the bridge */ let doors, ferry, river, tight = 0, beaconGlow, mirrorHide = [], poolHide = [];
function makeBeaconGlow() { beaconGlow = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, uTime: U.uTime }, vertexShader: 'varying vec2 q; void main(){ q=position.xy; vec4 v=modelViewMatrix*vec4(0.0,0.0,0.0,1.0); v.z+=2.0; v.xy+=position.xy*8.0; gl_Position=projectionMatrix*v; }', fragmentShader: 'varying vec2 q; uniform float k,uTime; void main(){ float r=length(q); if(r>1.0||k<=0.0) discard; float a=atan(q.y,q.x); float ray=0.75+0.25*sin(a*9.0+uTime*0.3)*sin(a*5.0-uTime*0.2); gl_FragColor=vec4(vec3(1.0,0.66,0.34)*pow(max(1.0-r,0.0),3.0)*ray*0.9*k,1.0); }' })); beaconGlow.position.copy(city.beacon.position); beaconGlow.frustumCulled = false; scene.add(beaconGlow); }

// ---------------------------------------------------------------- loop
let last = 0, slow = 0, fast = 0, ema = 16, hold = 0, roof = 9, roofT = 0;
function tick(now) { requestAnimationFrame(tick); const raw = now - last; last = now; if (g.mode === 'pause') return; const dt = Math.min(0.05, Math.max(0.001, raw / 1000)); adapt(Math.max(0, raw)); // the first frame can be stamped before `last`
  frame(dt); }
function frame(dt) {
  U.uTime.value += dt; U.uWind.value = WIND.k; marker.visible = g.mode === 'play' && !g.talk && !!goal() && !(errand()?.busy); if (g.mode === 'play' && !g.talk && g.step < MISSION.length && !errand()) g.time += dt; // reading is free
  ferry.step(dt); river.step(dt); city.boats.update(dt); ferry.sit(dt, pl.pos); river.sit(dt, pl.pos, pl.y); // the river first, so whoever stands in the boat stands where it is now
  const mv = movePlayer(dt); if (g.mode === 'title') titleShot(dt); else if ((g.mode === 'fin' || g.mode === 'done') && !g.last) finShot(dt); else { moveCamera(dt, mv); const k = wardrobe.eye(dt, camera, innerWidth < innerHeight); if (k > 0.25) hero.mesh.visible = hero.gear.lamp.visible = true; veiled(wardrobe.fade); }
  for (const k in PEOPLE) { const n = PEOPLE[k], b = n.body, to = g.talk && goal()?.who === k ? Math.atan2(pl.pos.x - b.pos.x, pl.pos.z - b.pos.z) : n.yaw; b.yaw += wrap(to - b.yaw) * (1 - Math.exp(-5 * dt)); b.mesh.rotation.y = b.yaw; b.speak = !!g.talk && !g.talk.end && goal()?.who === k; b.heed = b.speak ? (b.heed || new THREE.Vector3()).copy(pl.pos).setY(pl.y + 1.58) : null; }
  DT = dt; nightfall(dt); metro.trade.update(dt, pl.pos, metro.on, metro.door, doors.job); crowd.porch = metro.near; city.bank.tavern.fire.update(dt, camera.position); for (const f of city.bank.far.room.fires) f.update(dt, camera.position); city.shops.update(camera.position, tier === 'low' ? 34 : 46, tier === 'low' ? 17 : 25); zones(camera.position); if (zone.square) crowd.square.update(dt, camera.position); haunt.update(dt, pl.pos, camera, land, g.mode === 'play' && zone.wood, { v: mv.v, stepped: hero.stepped, foot: !ride?.on, lamp: G_HERO.lamp, up: hero.gear.up, wild, high: renderer.domElement.height }); doors.update(dt, pl, crowd, camera.position); saltgate.update(dt); city.square.tick(U.uTime.value); { const t = tavernK(); if (t > doors.k) sound.room(dt, t, 1, 'tavern'); else sound.room(dt, doors.k, doors.open, doors.shop?.id ?? doors.last); } if (doors.shop) doors.last = doors.shop.id; past.update(dt, pl.pos, zone); if (noteT > 0 && (noteT -= dt) <= 0) $('note').hidden = true; { const b = sunken.on && sunken.at < 4 ? sunken.at === 2 ? 2 : 1 : 0; crowd.deep = b; trade.update(dt, pl.pos, b > 0); } crowd.update(dt, pl.pos, camera.position, zone, camera); horses?.update(dt, pl.pos, mv.v, camera.position, !sunken.on && !metro.on); ride?.tail(dt, camera, pl); dark.update(dt, pl.pos, camera, Math.hypot(pl.vel.x, pl.vel.z), sunken.on && g.mode === 'play', pl); hero.hold = wardrobe.busy ? wardrobe.hand : dark.letter.act || dark.letter.hand.k > 0 ? dark.letter.hand : doors.hand; camera.updateMatrixWorld(); if (g.mode !== 'title') hud(); sound.place(pl.pos.x, pl.pos.z, camera); if (g.mode === 'play') sound.life(dt, zoneOf(pl.pos.x, pl.pos.z), past.lit.every(Boolean));
  render();
}
// ---------------------------------------------------------------- upriver, night comes down
let night = 0, told = false, dark = null, trade = null; const sunken = { on: false, near: [], far: [], um: [], was: null, at: -1 }, step01 = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
/** Dusk goes with the ferry: by the time the first posts show it is dark, and the fog has closed behind. */
let beat = false, beams = null, mist = null, clearing = null, haunt = null, wild = 0, land = null, away = null, horses = null, ride = null; // wild: how deep in the wood; land: the country behind the Far Bank; away: what of the city is put by once it is far behind
function nightfall(dt) {
  if (pl.pos.x < -30 && g.mode === 'play') wardrobe.load(renderer, camera, scene);
  const p = g.mode === 'title' || g.mode === 'fin' || g.mode === 'done' ? camera.position : pl.pos, out = country(p.x, p.z), n = out ? 0 : p.x < -30 ? step01(16, 54, -p.z) : p.x > 31 && p.z > 41.4 ? metro.on ? 1 : step01(43, 47.5, p.z) : 0, b = p.x < -30 && !out ? Math.exp(-(((camera.position.z + 62) / 10) ** 2)) : 0; night = Math.abs(n - night) > 0.3 && !(p.x > 26 && p.z > 38 && p.z < 46) ? n : damp(night, n, 3, dt); const d = U.uDeep.value = sunken.on && below(camera.position.x, camera.position.z) ? step01(1.2, -1.5, camera.position.y) : metro.on || camera.position.x > 31 && camera.position.z > 41.5 ? Math.max(metro.on ? night : 0, 0.8 * step01(31, 32.2, camera.position.x), step01(43, 47.5, camera.position.z)) : 0; /* under the houses there is neither moon nor sky */
  U.uNight.value = night; U.uFog.value = metro.on ? 0.030 * d : night * (0.045 + 0.007 * Math.sin(U.uTime.value * 0.11) + 0.012 * dark.dread.haze) + b * 0.075 + d * 0.004; key.intensity = (1.35 - 1.03 * night) * (1 - d); key.shadow.intensity = 1 - 0.4 * night; skylight.intensity = (1.05 - 0.80 * night) * (1 - 0.55 * d); scene.environmentIntensity = 0.95 - 0.72 * night; const far = night > 0.98 ? 84 : out ? 640 : 420; if (camera.far !== far) { camera.far = far; camera.updateProjectionMatrix(); }
  { const m = g.mode === 'play' ? moonlit(pl.pos.x, pl.pos.z) : 0; moon = Math.abs(m - moon) > 0.7 ? m : damp(moon, m, 3, dt); if (moon < 0.002) moon = 0; if (moon > 0.998) moon = 1; sound.moon = moon; U.uMoon.value = moon; { const w = moon && pl.pos.x < -240 ? step01(0.15, 0.8, wood(pl.pos.x, pl.pos.z)) : 0; wild = Math.abs(w - wild) > 0.6 ? w : damp(wild, w, 0.9, dt); if (wild < 0.002) wild = 0; U.uWild.value = wild; if (beams) { beams.visible = wild > 0; mist.set(pl.pos, wild, tier); } sound.wild = wild; } const e = sky.envs[moon > 0.5 ? 1 : 0]; if (scene.environment !== e) scene.environment = e; /* up the stair the dusk is left behind for a clear night */
    if (moon) { const k = step01(0, 1, moon); KEYDIR.lerpVectors(DUSKDIR, MOONDIR, k).normalize(); key.color.lerpColors(DUSKLIGHT, MOONLIGHT, k); key.intensity += (3.2 - key.intensity) * k; skylight.intensity += (1.9 - skylight.intensity) * k; scene.environmentIntensity *= moon > 0.5 ? 0.35 + 1.0 * (moon - 0.5) * 2 : 1 - 1.3 * moon; key.intensity *= 1 - 0.25 * wild; skylight.intensity *= 1 - 0.62 * wild; scene.environmentIntensity *= 1 - 0.55 * wild; } else if (key.color.r !== DUSKLIGHT.r || KEYDIR.y !== DUSKDIR.y) { KEYDIR.copy(DUSKDIR); key.color.copy(DUSKLIGHT); } }
  const s = lampLight.shadow; s.intensity = 0.80 * step01(0.3, 0.8, Math.max(night, 0.8 * moon * torch(), wild)); /* pale stone and pale cloth throw some of it back */ s.autoUpdate = false; if ((night > 0.3 || moon > 0.3 && torch() > 0.3) && (tier === 'high' || (beat = !beat))) s.needsUpdate = true; /* once for all the views of a frame, and every other frame will do on a phone */ city.drowned.flames.update(dt); city.drowned.low.update(dt); if (metro.near) city.down.porch.update(dt); if (metro.on) city.down.flames.update(dt);
  if (ferry.on && ferry.side + ferry.to === 2 && ferry.to === 2 && ferry.state === 'row' && pl.pos.z < -72 && !told) { told = true; note('“Keep your lantern up, and keep to the boards.”', 'The ferryman does not get out here'); }
}
/** The two cities are never seen together: whichever the eye is not in is put away while the fog is thickest. */
function under(c) {
  const on = c.x < -30 && c.z < -62 && !country(c.x, c.z); if (on !== sunken.on) { sunken.on = on; useVolume(on ? DROWN : CITY); for (const m of sunken.near) m.visible = on; if (!on) for (const m of sunken.um) m.visible = false; if (on) { sunken.was = sunken.far.map(m => m.visible); for (const m of sunken.far) m.visible = false; } else sunken.far.forEach((m, i) => { m.visible = sunken.was[i]; }); sunken.at = -1; }
  if (on) { const at = below(c.x, c.z) && c.y < -1.1 ? c.x < -61.4 ? 1 : 2 : c.x > -76 && c.x < -61 && c.z < -124 ? 3 : 4; /* on the stair, down there, near the door, elsewhere */ if (at !== sunken.at) { sunken.at = at; for (const m of sunken.near) m.visible = at > 2 || at === 1 && String(m.userData.tag) === 'dr3'; for (const m of sunken.um) m.visible = at < 4; } } return on;
}
/** The old station. Its door and stair stand in the city; from the first turn of the stair the city is put away. */
const metro = { on: false, near: null, porch: [], hall: [], was: null };
function station(c) {
  const near = c.x > 16 && c.z > 30, door = metro.door ||= doors.list.find(d => d.s.key === 'gate'), on = c.x > 31 && c.z > 47 || c.x > 31.4 && c.z > 41.4 && !!door && door.state === 'shut'; /* with its door open the lobby still has a street outside it */
  if (near !== metro.near) { metro.near = near; for (const m of metro.porch) m.visible = near; }
  if (on === metro.on) return on; metro.on = on; crowd.low = on; useVolume(on ? STATION : CITY); for (const m of metro.hall) m.visible = on;
  if (on) { metro.was = sunken.far.map(m => m.visible); for (const m of sunken.far) m.visible = false; } else sunken.far.forEach((m, i) => { m.visible = metro.was[i]; });
  sky.visible = !on; mirror.y = on ? DOWN.y : 0; mirror.clip = on; pool.y = on ? DOWN.water : WATER_Y; return on;
}
// ---- where to, at the quay
const TRIPS = [1, 2];
function offer(box, go, i = 0) { g.pick = { i, box, go, list: [...box.querySelectorAll('button')] }; box.hidden = false; pl.vel.set(0, 0, 0); mark(i); sound.page?.(); }
function shut() { if (g.pick) g.pick.box.hidden = true; g.pick = null; }
function ask(on = true) { shut(); if (on) offer($('pick'), sail); }
function mark(i) { g.pick.i = i; for (const [k, b] of g.pick.list.entries()) b.classList.toggle('sel', k === i); }
function sail(i) { ask(false); if (i < TRIPS.length) ferry.board(TRIPS[i]); }
addEventListener('keydown', e => { if (!g.pick || e.repeat) return; const n = g.pick.list.length, d = /^(?:Digit|Numpad)([1-9])$/.exec(e.code); if (d && d[1] <= n) g.pick.go(d[1] - 1); else if (['ArrowUp', 'KeyW', 'ArrowLeft', 'KeyA'].includes(e.code)) mark((g.pick.i + n - 1) % n); else if (['ArrowDown', 'KeyS', 'ArrowRight', 'KeyD'].includes(e.code)) mark((g.pick.i + 1) % n); });
for (const [k, b] of [...$('pick').querySelectorAll('button')].entries()) b.onclick = () => { if (g.pick) sail(k); };
// ---- and what to wear, by the pegs upstairs
let wardrobe = null, saltgate; const CHOICES = [...LOOKS.map(l => ['look', l]), ...HEADS.map(h => ['hat', h])], veiled = k => { $('veil').style.opacity = k ? k.toFixed(3) : 0; };
for (const [k, [kind, o]] of CHOICES.entries()) { const b = document.createElement('button'), n = document.createElement('kbd'), t = document.createElement('span'); n.textContent = k + 1; t.textContent = o.name; b.append(n, t); if (o.note) { const i = document.createElement('i'); i.textContent = o.note; b.append(i); } $(kind === 'look' ? 'wear-looks' : 'wear-hats').append(b); }
for (const [k, b] of [...$('wear').querySelectorAll('button')].entries()) b.onclick = () => { if (g.pick) wear(k); };
function wear(i) { shut(); const c = CHOICES[i]; if (c && wardrobe.choose(c[0], c[1].id)) sound.page?.(); }
function closet() { const l = [...$('wear').querySelectorAll('button')]; CHOICES.forEach(([kind, o], k) => l[k].classList.toggle('on', o.id === (kind === 'look' ? wardrobe.worn : wardrobe.head))); offer($('wear'), wear, LOOKS.findIndex(l => l.id === wardrobe.worn)); }
// The garden and the weighhouse are only reachable by sight through their gateways, so they are drawn only from there.
const zone = { hall: true, garden: true, bank: true, bankfine: true, face: true, farm: true, square: true };
let DT = 0;
function zones(c) {
  HERE.value = roomAt(c.x, c.z);
  { const f = moon > 0 || c.x < -96 || c.z > 57 && c.x < 18 && c.y < 9 || c.z > 57 && c.x < -30; if (f !== zone.farm) { zone.farm = f; for (const m of city.bank.farm.list) m.visible = f; for (const m of city.bank.farm.skyline) m.visible = !f; } city.bank.farm.tend(c, f); city.bank.stable.tend(c, f); } { const m = sunken.on || metro.on ? false : moon > 0 && country(c.x, c.z) || moon > 0.5, near = c.x < -60 && !sunken.on && g.mode === 'play'; land.update(DT, c, near, m, tier); clearing.update(DT, pl.pos, wild, m && land.done); zone.wood = m && wild > 0; const w = m && c.x < -215, hill = w && c.y > (zone.hill ? 11 : 12.5); if (w !== !!away) { if (w) { away = sunken.far.filter(o => o !== halos && o !== smoke && !city.bank.farm.list.includes(o) && !city.bank.farm.skyline.includes(o) && o.userData.tag !== 'bank').map(o => [o, o.visible, o.isMesh && !o.isInstancedMesh && (o.userData.tag === 'face' || /^(null|0)$/.test(o.userData.tag))]); for (const [o] of away) o.visible = false; for (const o of city.bank.farm.skyline) o.visible = true; } else { for (const [o, v] of away) o.visible = v; away = null; zone.hill = false; for (const o of city.bank.farm.skyline) o.visible = !zone.farm; } } /* from the hill the whole town is seen again, small and shining */ if (w && hill !== !!zone.hill) { zone.hill = hill; for (const [o, v, t] of away) if (t) o.visible = hill && v; } if (m && c.x < -300) { useVolume(INNVOL); } else if (!sunken.on && !metro.on) useVolume(CITY); if (away) return; }
  if (under(c) || station(c)) return;
  const garden = c.y > 9 || (c.x < -13 && c.z > 12 && c.z < 56) || (c.x < 6.6 && c.z > 13.5 && c.z < 28.5) || (c.x < -18 && c.z > -22) || (c.x < -5.5 && c.z > 18 && c.z < 56), hall = c.y > 9 || (c.x > 12 && c.z > 24 && c.z < 56), bank = c.y > 9 || c.x < -12 || (c.z > -20 && c.z < 12 && c.x < 17), bankfine = c.x < -31, face = c.y > 9 || c.x < -26.5;
  if (garden !== zone.garden) { zone.garden = garden; for (const m of city.places.zones.garden) m.visible = garden; } if (hall !== zone.hall) { zone.hall = hall; for (const m of city.places.zones.hall) m.visible = hall; }
  if (bank !== zone.bank) { zone.bank = bank; for (const m of city.places.zones.bank) m.visible = bank; } if (face !== zone.face) { zone.face = face; for (const m of city.places.zones.face) m.visible = face; } if (bankfine !== zone.bankfine) { zone.bankfine = bankfine; for (const m of city.places.zones.bankfine) m.visible = bankfine; }
  { const f = c.y > 9 || c.z > 55 || c.x < -26.5 && c.z > -10 || saltgate.a > 0 && c.z > -8 && Math.abs(c.x) < 9; if (f !== zone.square) { zone.square = f; for (const m of city.square.list) m.visible = f; } }
  { const f = c.z > 91.5 || c.y > 9 || c.x < -26.5 && c.z > 40 || c.z > 60 && Math.abs(c.x) < 15, n = c.z > 88 && c.x < 6; if (f !== zone.harbour) { zone.harbour = f; for (const m of city.harbour.list) m.visible = f; } if (zone.square !== zone.ship) { zone.ship = zone.square; for (const m of city.harbour.ship) m.visible = zone.ship; } if (n !== zone.deck) { zone.deck = n; for (const m of city.harbour.fine) m.visible = n; } }
  for (const t of afar) if (t.on !== c.x > t.x) { t.on = !t.on; for (const m of t.list) m.visible = t.on; }
}
/** Fruit, jars and other small wares of the quarter, by size: not drawn from so far across the river that each is a speck. */
const afar = [[0, 0.1, -50], [0.1, 0.2, -62], [0.2, 0.4, -72]].map(([a, b, x]) => ({ a, b, x, on: true, list: [] }));
function wares() { scene.traverse(m => { if (!m.isInstancedMesh || !m.material.isMeshStandardMaterial) return; const e = m.instanceMatrix.array; let s = 0, x = 1e9; for (let i = 0; i < m.count * 16; i += 16) { s = Math.max(s, Math.hypot(e[i], e[i + 1], e[i + 2]), Math.hypot(e[i + 4], e[i + 5], e[i + 6]), Math.hypot(e[i + 8], e[i + 9], e[i + 10])); x = Math.min(x, e[i + 12]); } m.geometry.computeBoundingSphere(); const r = m.geometry.boundingSphere.radius * s; if (x > -30) afar.find(t => r >= t.a && r < t.b)?.list.push(m); }); }
/** Whose shadows the lamps throw: the eight nearest the eye, and the last of them fading out before another takes the place. */
function shadowed() {
  const c = camera.position, W = U.uWho.value, l = []; if (g.mode === 'play') l.push({ p: pl.pos, y: pl.y, d: 0, h: 178 });
  for (const p of crowd.list) { if (p.off || !p.mesh.visible || p.shop || p.afloat) continue; const d = Math.hypot(p.pos.x - c.x, p.pos.z - c.z); if (d < 17) l.push({ p: p.pos, y: p.mesh.position.y, d, h: p.act === 'sit' ? 128 : 172 }); }
  l.sort((a, b) => a.d - b.d); const edge = Math.min(17, l[WHO]?.d ?? 17); for (let i = 0; i < WHO; i++) { const e = l[i]; if (!e) { W[i].w = 0; continue; } W[i].set(e.p.x, e.y, e.p.z, e.h + 0.98 * Math.min(1, Math.max(0.001, (edge - e.d) / 2.5))); }
}
const sh = new V3();
function render() {
  shadowed();
  // the shadow box leads the view and snaps to texels
  const f = camera.getWorldDirection(sh), tx = camera.position.x + f.x * 11, tz = camera.position.z + f.z * 11, q = 34 / key.shadow.mapSize.x * 4; key.target.position.set(Math.round(tx / q) * q, heightAt(tx, tz, camera.position.y - 1.6), Math.round(tz / q) * q); key.position.copy(key.target.position).addScaledVector(KEYDIR, 35); key.target.updateMatrixWorld();
  renderer.info.reset(); renderer.shadowMap.needsUpdate = true;
  const dry = sunken.on && sunken.at < 3 || camera.position.x < -110 && !(camera.position.z > 24 && camera.position.x > -138) && !sunken.on, shine = U.uReflOn.value, over = camera.position.y > 3.6 && !!upstairs(camera.position.x, camera.position.z, camera.position.y - 1.5) && !!indoors(camera.position.x, camera.position.z, camera.position.y - 1.5); if (dry || over && f.x < -0.7) U.uReflOn.value = 0; /* no puddles of sky, and no river, where the river is overhead */
  if (U.uReflOn.value && camera.position.y < 9) mirror.render(renderer, scene, camera, metro.on ? metro.hide : mirrorHide);
  const wet = !dry && !over && (metro.on || camera.position.y < 9 && camera.position.x < -4 && (zone.garden || camera.position.x < -12)); U.uReflWOn.value = wet ? 1 : 0;
  if (wet) { renderer.shadowMap.needsUpdate = false; pool.render(renderer, scene, camera, metro.on ? metro.hide : poolHide); renderer.shadowMap.needsUpdate = true; }
  post.render(scene, camera); U.uReflOn.value = shine;
}
function adapt(ms) { // resolution first, then tier; only in auto
  if (choice !== 'auto' || DEV || g.mode !== 'play' || ms > 400) return; ema += (ms - ema) * 0.05; if ((hold -= ms) > 0) return;
  if (roof < 9 && (roofT -= ms) < 0) roof = 9;
  if (ema > 24) { slow += ms; fast = 0; } else if (ema < 14 || ema < 17.6 && dyn < Math.min(FINEST, roof) - 0.01) { fast += ms; slow = 0; } else slow = fast = 0; // a screen that shows sixty a second can never read faster than 16.7: try a step finer, and if that was too much remember it
  if (slow > 1500) { slow = 0; hold = 1500; roof = dyn - 0.13; roofT = 90000; if (dyn > 0.72) dyn -= 0.14; else if (tier !== 'low') { tier = tier === 'high' ? 'medium' : 'low'; dyn = 1; } else return; applyTier(); }
  else if (fast > 6000) { fast = 0; hold = 2500; if (dyn < Math.min(FINEST, roof) - 0.01) dyn = Math.min(FINEST, roof, dyn + 0.14); else if (tier === 'medium' && !PHONE && ema < 14) { tier = 'high'; hold = 8000; } else return; applyTier(); }
}

// ---------------------------------------------------------------- boot
const bar = k => { $('bar').style.transform = `scaleX(${k})`; }, rest = () => new Promise(r => setTimeout(r));
async function boot() {
  const t0 = performance.now(); let got = 0; const people = loadPeople(k => { got = k; }); people.catch(() => { }); T = await buildTextures(k => bar(k * 0.75)); $('load-t').textContent = 'Raising the market'; await rest();
  city = buildCity(scene, T); bar(0.82); for (const s of new Set([...city.shops.list, ...city.bank.rooms, ...city.drowned.rooms, city.bank.far.room])) if (s.light?.isColor) s.light.lerp(ROOMLIGHT, 0.62); /* lamplight on a wall at home reads as warm, not as orange */ await rest(); await bakeVolume(CITY, [...city.shops.list, ...city.bank.rooms]); await rest(); await bakeVolume(DROWN, city.drowned.rooms); await rest(); await bakeVolume(STATION, []); await bakeVolume(INNVOL, [city.bank.far.room]); useVolume(CITY); bar(0.9); await rest();
  for (const w of WALK) if (/^(hall|inn|shed|stairhall|lodge)$/.test(w.id)) INDOORS.push([w.x0, w.z0, w.x1, w.z1]); INDOORS.push([STABLE.x0, STABLE.z0, STABLE.x1, STABLE.z1], [GARAGE.x0, GARAGE.z0, GARAGE.x1, GARAGE.z1], [ROOMS.x0, ROOMS.z0, ROOMS.x1 - 0.4, ROOMS.z1]); INDOORS.push([WICK.ox + WICK.x0, WICK.oz + WICK.z1, WICK.ox + WICK.x1, WICK.oz - 0.3]); INDOORS.push([HOUSE.ox + 0.28, HOUSE.oz + 0.35, HOUSE.ox + 6.75, HOUSE.oz + 6.4]); for (const s of city.shops.list) if (s.walk) { const [a, b] = [[s.walk.x0, -s.D], [s.walk.x1, -0.3]].map(([x, z]) => new THREE.Vector3(x, 0, z).applyMatrix4(s.frame)); INDOORS.push([Math.min(a.x, b.x), Math.min(a.z, b.z), Math.max(a.x, b.x), Math.max(a.z, b.z)]); }
  sky = makeSky(renderer, scene); halos = makeHalos(scene, lamps.filter(l => !city.drowned.lamps.includes(l) && !city.down.lamps.includes(l) && !city.down.near.includes(l))); city.drowned.flames = new Flames(scene); const low = city.drowned.low = new Flames(scene); /* those under the houses */ for (const l of city.drowned.lamps) (l.deep === 1 ? low : city.drowned.flames).add(l, l.body.k); for (const [o, k, d] of city.drowned.wicks) (d ? low : city.drowned.flames).add(o, k, false); city.down.flames = new Flames(scene); city.down.porch = new Flames(scene); for (const l of city.down.lamps) city.down.flames.add(l, l.body.k); for (const l of city.down.near) city.down.porch.add(l, l.body.k); city.down.mist = makeSmoke(scene, city.down.smoke, true); smoke = makeSmoke(scene, city.smoke); marker = makeMarker(scene); marker.visible = false;
  $('load-t').textContent = 'Calling the stallholders'; for (let k = 0.9; got < 1 && !(await Promise.race([people.then(() => true), new Promise(r => setTimeout(r, 120))]));) bar(k + got * 0.04); await people;
  crowd = traffic.folk = new Crowd(scene, city, TIERS.high.walkers); crowd.heard = (x, z) => { if (!metro.on) sound.other(x, z); }; crowd.trades.heard = (n, v, x, z, rate = 1) => !metro.on && sound.play(n, v, { pos: [x, z], rate, bus: sound.street, wet: 1.5 }); crowd.habits.sound = sound; let i = 60; for (const k in PEOPLE) { const n = PEOPLE[k], p = crowd.add(n.look, n.at[0], n.at[1], n.yaw); p.fixed = p.solid = true; n.body = p; employ(crowd.habits, p, n.work, i++); }
  hero = new Person(PLAYER); scene.add(hero.mesh);
  doors = new Doors(scene, city, sound); pl.feet = hero.feet; const folk = bankFolk(crowd); dark = new Night(scene, city, crowd, sound, hero); trade = new Undertrade(scene, city, crowd, sound, city.boats.rope); metro.trade = new Downtrade(scene, city, crowd, sound); ferry = new Ferry(scene, city.boats, sound, folk.man, crowd.habits); river = new Lighters(scene, city.boats, crowd, sound); hero.hold = doors.hand; G_HERO.on = true; { const L = dark.letter; L.onSpeak = (t, end) => { g.talk = { ...t, end }; g.line = 0; pl.vel.set(0, 0, 0); $('talk').hidden = false; $('talk-n').textContent = t.name; say(); sound.page(); }; L.onStep = () => { sound.chime(); setObjective(true); }; L.onDone = t => { sound.chime(); results(t); }; }
  { const l = doors.list.find(d => d.room.id === 'lodge').room; wardrobe = new Wardrobe(scene, l, hero, { wood: city.mats.wood, metal: city.mats.metal, cloth: city.mats.cloth }, doors, sound); wardrobe.open = closet; newCoats(city.shops.list, { wood: city.mats.wood, metal: city.mats.metal, cloth: city.mats.cloth }); wardrobe.done = () => { cam.yaw = Math.atan2(Math.sin(pl.yaw), Math.cos(pl.yaw)); cam.pitch = 0.13; }; }
  const gear = outfit(hero, city.mats); dark.dread.light(gear.lamp); parcel = { set visible(v) { gear.carry(v); } };
  { const seen = new Set(); scene.traverse(m => { const n = m.geometry?.attributes.normal; if (!n?.array || seen.has(n) || !(m.isInstancedMesh || m.isSkinnedMesh)) return; seen.add(n); for (let i = 0; i < n.count; i++) if (!n.getX(i) && !n.getY(i) && !n.getZ(i)) n.setXYZ(i, 0, 1, 0); }); } // sliver triangles in the scans carry no normal
  wares(); land = new Country(scene, city.bank.far.mats, ['cloth', 'leaf', 'blade', 'bush', 'frond'], renderer, camera); land.inn = city.bank.far.list; land.list.push(...land.inn); clearing = new Clearing(scene, { ...city.bank.far.mats, ...land.mats }); clearing.keeper(crowd, crowd.habits); innFolk(crowd); squareFolk(crowd, city); bridgeFolk(crowd); harbourFolk(crowd); upFolk(crowd, city.shops.list); houseFolk(crowd, city.shops.list); saltgate = new Saltgate(scene, city, crowd, sound); clearing.light(gear.lamp); beams = shafts(scene, MOONDIR); mist = banks(scene, G_HERO.lamp); haunt = new Haunt(scene, dark.dread, sound); lanternFolk(crowd, city.shops.list); laneFolk(crowd, city.shops.list);
  if (store.get('lq.wear') && store.get('lq.wear') !== 'coat/felt') await wardrobe.load();
  makeBeaconGlow(); mirrorHide = [city.water, city.drowned.water, city.places.canal, city.places.pool, city.down.water, city.down.mist, smoke, marker, ...city.statics.filter(m => m.name === 'sett'), ...city.panes.map(p => p.m), ...doors.list.map(d => d.room.doorPane).filter(Boolean), ...city.shops.list.map(s => s.stock)]; ferry.ask = ask; city.drowned.flames.group.traverse(o => o.layers.enable(2)); sunken.um = city.statics.filter(m => String(m.userData.tag).startsWith('um')); sunken.um.push(city.drowned.low.group); for (const m of sunken.um) m.visible = false; sunken.far = [...city.statics.filter(m => !/^(dr|um|dm|inn)/.test(String(m.userData.tag))), ...city.parts.filter(Boolean), ...city.panes.map(p => p.m), ...city.bank.plates, halos, smoke, city.water, city.places.canal, city.places.pool]; sunken.near = [...city.statics.filter(m => String(m.userData.tag).startsWith('dr')), city.drowned.water, city.drowned.flames.group]; for (const m of sunken.near) m.visible = false; { const tag = t => city.statics.filter(m => m.userData.tag === t), D = city.down; metro.porch = [...tag('dm0'), D.porch.group]; metro.hall = [...tag('dm1'), D.flames.group, D.water, D.mist]; metro.hide = [D.water, D.mist, marker, ...tag('dm1').filter(m => m.name === 'sett')]; for (const f of [D.flames, D.porch]) f.group.traverse(o => o.layers.enable(2)); for (const m of [...metro.porch, ...metro.hall]) m.visible = false; } past = new Pastimes(scene, city, sound, note); city.places.zones = { hall: [...city.statics.filter(m => m.userData.tag === 'hall'), ...city.places.groups.hall], garden: [...city.statics.filter(m => m.userData.tag === 'garden'), ...city.places.groups.garden], bank: [...city.statics.filter(m => m.userData.tag === 'bank'), ...city.bank.plates], face: city.statics.filter(m => m.userData.tag === 'face'), bankfine: city.statics.filter(m => m.userData.tag === 'bankfine') }; city.square.list = [...city.statics.filter(m => m.userData.tag === 'square' || m.userData.tag === 'long'), ...city.square.fine]; poolHide = [city.water, city.drowned.water, city.places.canal, city.places.pool, ...ferry.rings.list.map(r => r.m)]; folk.man.mesh.traverse(o => o.layers.enable(2)); for (const o of [...city.boats.list.map(b => b.g), ...city.parts.filter(Boolean)]) o.traverse(m => m.layers.enable(2)); scene.traverse(o => { if (o.isLight || o.renderOrder === -10) o.layers.enable(2); }); hero.mesh.traverse(o => o.layers.enable(2)); applyTier(); reset(); marker.visible = false; bar(0.95); await rest();
  g.mode = 'title'; document.body.dataset.mode = 'title'; titleShot(0); camera.updateMatrixWorld(); frame(0.016); bar(1); if (!P.has('noprobe')) shootProbes(renderer, scene, city.probes, city.panes, [marker, smoke, hero.mesh]); $('load').hidden = true; $('title').hidden = false; $('start').focus();
  document.documentElement.dataset.ready = '1'; console.info(`Lantern Quarter ready in ${Math.round(performance.now() - t0)} ms, ${lamps.length} lamps, ${Math.round(city.tris / 1000)}k static triangles`);
  if (DEV) window.LQ = { land, get river() { return river; }, get saltgate() { return saltgate; }, get haunt() { return haunt; }, get wardrobe() { return wardrobe; }, closet, wear, get ride() { return ride; }, get horses() { return horses; }, get bay() { return horses?.bay; }, get cart() { return ride?.list[1]; }, get car() { return ride?.list[2]; }, get wild() { return wild; }, metro, trade, dark, sunken, sail, nightfall, lampLight, skylight, ferry, past, doors, sound, zone, zones, drawMap, wind: WIND, g, pl, cam, camera, crowd, hero, input, renderer, scene, frame, render, begin, reset, play, talk, advance, applyTier, U, key, PEOPLE, MISSION, city, results, lit, setTier: t => { tier = choice = t; applyTier(); } };
  horses = new Horses(scene, renderer, camera, sound); // it comes after everything else, while one is still reading the title
  horses.ready.then(async () => { const o = horses.bay, y = horses.grey; if (!o.h || !y.h) return; const M = city.bank.mats, mats = { leather: M.leather, cloth: city.mats.cloth, metal: city.mats.metal, wood: city.mats.wood, rope: M.rope }; ride = new Mounts(new Ride(o, hero, scene, mats, sound, note), new Drive(y, hero, scene, mats, sound, note), new Motoring(hero, scene, { ...mats, brass: M.brass, plain: city.mats.plain, still: M.still, enamel: M.enamel }, sound, note)); await renderer.compileAsync(o.h.group, camera, scene).catch(() => { }); });
  last = performance.now(); if (!P.has('manual')) requestAnimationFrame(tick);
}
boot().catch(e => { console.error(e); fail('Something went wrong while building the district. Reload to try again.'); });
