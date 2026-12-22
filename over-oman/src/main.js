// Over Oman: a flight over the real country.

import { Drive, roadStart } from './drive.js?v=1';
import * as THREE from '/evermile/vendor/three.module.js';
import { Atmosphere } from './atmosphere.js?v=12';
import { Terrain } from './terrain.js?v=35';
import { Built } from './world.js?v=36';
import { Landmarks } from './landmarks.js?v=33';
import { Flight, ChaseCamera, V_MIN, V_MAX } from './flight.js?v=12';
import { AircraftStage } from './aircraft.js?v=12';
import { Hud } from './hud.js?v=33';
import { Sound } from './audio.js?v=12';
import { PLACES, FLIGHTS, STARTS, LIGHTS } from './places.js?v=33';
import { sunPosition, sunTimes, sunVector, MUSCAT, lonToX, latToZ } from './geo.js?v=12';

const $ = (s) => document.querySelector(s);
const body = document.body;
const query = new URLSearchParams(location.search);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DATA = 'data/v1/';
const EXAG = 1;

const saved = (() => { try { return JSON.parse(localStorage.getItem('over-oman') || '{}'); } catch (_) { return {}; } })();
const save = () => { try { localStorage.setItem('over-oman', JSON.stringify(saved)); } catch (_) {} };
saved.seen = saved.seen || [];
const settings = Object.assign({ invert: false, assist: true, labels: true, sharp: false, sound: true }, saved.settings);
const touch = matchMedia('(pointer: coarse)').matches;
body.classList.toggle('is-touch', touch);
const hasPad = touch || navigator.maxTouchPoints > 0;
body.classList.toggle('has-pad',hasPad);

// ---------- renderer ----------
const canvas = $('#scene');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  $('#ld-msg').textContent = 'This needs WebGL 2, which this browser or device does not offer.';
  throw err;
}
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.autoClear = false;
const dpr = () => Math.min(window.devicePixelRatio || 1, settings.sharp ? 2 : (touch ? 1.6 : 1.5));
let scale = 1;
const camera = new THREE.PerspectiveCamera(56, 1, 4, 1600000);
function resize() {
  renderer.setPixelRatio(dpr() * scale);
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

const atmosphere = new Atmosphere(renderer);
const terrain = new Terrain(renderer, atmosphere, { exaggeration: EXAG, split: touch ? 2.0 : 2.4, maxTiles: touch ? 150 : 260 });
terrain.setTowns([
  ...PLACES.filter(p => p.kind === 'city' || p.kind === 'town').map(p => ({ x: lonToX(p.lon), z: latToZ(p.lat), r: [0, 4200, 2600, 1700][p.rank], w: [0, 0.85, 0.65, 0.5][p.rank] })),
  ...LIGHTS.map(([lat, lon, km, w]) => ({ x: lonToX(lon), z: latToZ(lat), r: km * 1000, w })),
]);
const world = new THREE.Scene();
// Roads, towns and airfields ride on the terrain.
const built = new Built(renderer, terrain, atmosphere, { base: DATA + 'w2/', size: touch ? 512 : 1024, range: touch ? 4200 : 7000, detailRange: touch ? 220 : 330, traceSize: touch ? 512 : 1024, anisotropy: touch ? 4 : 8 });
const landmarks = new Landmarks(renderer, terrain, atmosphere, built, { url: DATA + 'lm2/landmarks.json', range: touch ? 5500 : 9000, heroRange: touch ? 12000 : 20000, shadow: touch ? 1024 : 2048 });
built.claimed = (x, z) => landmarks.claimed(x, z);
world.add(atmosphere.dome, terrain.group, built.group, landmarks.group);

const stage = new AircraftStage(renderer, atmosphere, { mapSize: touch ? 1024 : 2048 });
const plane = stage.plane;
// Sunlight on the aircraft is cut off when a mountain stands between it and the sun.
const SAND = new THREE.Color(0.33, 0.27, 0.2), SEA = new THREE.Color(0.035, 0.06, 0.085);
let sunReach = 1;
function sunReaches(sun) {
  if (sun.y <= 0) return 0;
  const p = flight.pos;
  for (let i = 0, d = 60; i < 22; i++, d *= 1.32) {
    const y = p.y + sun.y * d;
    if (y > 3300) break;
    if (terrain.heightAt(p.x + sun.x * d, p.z + sun.z * d) > y) return 0;
  }
  return 1;
}
// A little weather: the air is never perfectly still, least of all low over hot hills.
function bump(t, seed) { return Math.sin(t * 1.7 + seed) * 0.5 + Math.sin(t * 2.9 + seed * 2.3) * 0.3 + Math.sin(t * 5.3 + seed * 4.1) * 0.2; }

const flight = new Flight(terrain);
const rig = new ChaseCamera(camera);
const hud = new Hud(terrain);
const sound = new Sound();
for (const id of saved.seen) hud.markVisited(id);

// ---------- time of day ----------
const clock = (() => {
  const now = new Date(), local = new Date(now.getTime() + MUSCAT.utcOffset * 3600000);
  const dayStart = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - MUSCAT.utcOffset * 3600000;
  const t = sunTimes(new Date(dayStart + 12 * 3600000), MUSCAT.lat, MUSCAT.lon);
  const toLocal = (m) => ((m + MUSCAT.utcOffset * 60) % 1440 + 1440) % 1440;
  const c = {
    dayStart, sunrise: toLocal(t.sunrise), sunset: toLocal(t.sunset), noon: toLocal(t.noon),
    now: () => ((Date.now() - dayStart) / 60000) % 1440,
    minutes: 0, live: false,
    date: (m) => new Date(dayStart + m * 60000),
    label: (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); },
  };
  c.presets = { morning: c.sunrise + 75, midday: c.noon, evening: c.sunset - 55, dusk: c.sunset + 12, night: 23 * 60 };
  c.minutes = c.presets.evening;
  return c;
})();
const sun = new THREE.Vector3();
let sunElevation = 0;
function phaseName() {
  const e = sunElevation * 180 / Math.PI, am = clock.minutes < clock.noon;
  if (e < -12) return 'Night';
  if (e < -0.6) return am ? 'Dawn' : 'Dusk';
  if (e < 13) return am ? 'Sunrise' : 'Golden hour';
  if (e < 38) return am ? 'Morning' : 'Afternoon';
  return 'Midday';
}
function setTime(m, live) {
  clock.minutes = ((m % 1440) + 1440) % 1440;
  clock.live = !!live;
  syncClock(true);
}
let clockShown = '';
function syncClock(force) {
  const label = clock.label(clock.minutes), phase = phaseName();
  if (!force && clockShown === label + phase) return;
  clockShown = label + phase;
  $('#clock-time').textContent = label; $('#clock-phase').textContent = phase;
  $('#time-big').textContent = label; $('#time-phase').textContent = phase;
  const range = $('#time-range');
  if (document.activeElement !== range) range.value = Math.round(clock.minutes);
}

// ---------- modes and messages ----------
const state = { mode: 'boot', paused: false, tour: null, demo: 0, photo: false, time: 0, frame: 0, ready: false };
function setMode(m) { state.mode = m; body.dataset.mode = m; }
let toastTimer = 0;
function toast(html, ms = 3600) {
  const el = $('#toast');
  el.innerHTML = html; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}
let captionTimer = 0;
function caption(id) {
  const p = PLACES.find(p => p.id === id);
  if (!p) return;
  logPlace(p, true);
  if (state.mode !== 'tour' || !p.note) return;
  const el = $('#caption');
  el.hidden = true; void el.offsetWidth;
  $('#cap-name').textContent = p.name; $('#cap-ar').textContent = p.ar; $('#cap-note').textContent = p.note;
  el.hidden = false;
  clearTimeout(captionTimer); captionTimer = setTimeout(() => { el.hidden = true; }, 11000);
}
function logPlace(p, quiet) {
  if (hud.visited.has(p.id)) return;
  hud.markVisited(p.id);
  saved.seen = [...hud.visited]; save();
  refreshLog();
  if (!quiet) toast(`Logged <b>${p.name}</b><span lang="ar" dir="rtl">${p.ar}</span> · ${hud.visited.size} of ${PLACES.length}`);
}

async function settle(maxMs) {
  const until = performance.now() + maxMs;
  let calm = 0;
  while (performance.now() < until) {
    await sleep(120);
    calm = terrain.stats.pending === 0 ? calm + 1 : 0;
    if (calm >= 3) return;
  }
}
async function jump(action) {
  body.classList.add('is-veiled');
  await sleep(460);
  action();
  rig.first = true;
  await settle(3500);
  body.classList.remove('is-veiled');
}

function startDemo() {
  const f = FLIGHTS[state.demo++ % FLIGHTS.length];
  flight.fly(Object.assign({}, f, { speed: Math.min(f.speed, 120) }));
  rig.mode = 3; rig.first = true;
}
let drive = null, driving = false, findingRoad = false;
function vehicleMode(on) {
  releasePads();
  driving = on;
  body.classList.toggle('driving',on);
  $('#vehicle').textContent = on ? 'Switch to aircraft' : 'Car · Test drive';
  $('#menu .primary span').textContent = on ? 'Resume drive' : 'Back to the flight';
  $('#pc-go span').textContent = on ? 'Drive here' : 'Fly here';
  rig.yaw = rig.tilt = rig.mode = 0;
  rig.first = true;
  keys.clear();
  if (!on && drive) drive.model.visible = false;
}
function flyAgain() {
  vehicleMode(false);
  flight.place(flight.lat, flight.lon, 500, flight.heading*180/Math.PI,130);
  closeSheets();
  takeControls();
}
async function driveHere(place) {
  if (findingRoad) return;
  closeSheets();
  findingRoad = true;
  flight.cancelRoute();
  state.tour = null;
  $('#caption').hidden = $('#tourbar').hidden = true;
  setMode('fly');
  drive ??= new Drive(world);
  vehicleMode(true);
  if (place) flight.place(place.lat,place.lon,0,place.bearing || 0,130);
  drive.start(flight,{x:flight.pos.x,z:flight.pos.z,h:flight.heading});
  body.classList.add('is-veiled');
  let road;
  for (let i=0; i<50; i++) {
    await sleep(100);
    road = roadStart(built,flight.pos,flight.heading);
    if (i>=7 && road && Math.hypot(road.x-flight.pos.x,road.z-flight.pos.z)<250) break;
  }
  findingRoad = false;
  body.classList.remove('is-veiled');
  if (!road) {
    flyAgain();
    toast('No mapped road nearby. Choose a town and try again.');
    return;
  }
  drive.start(flight,road);
  toast(hasPad ? 'Hold Drive and steer with ◀ ▶. Brake to stop. Hold Rev to reverse.' :
    '<b>W / S</b> Drive and reverse · <b>A / D</b> Steer · <b>Space</b> Brake · <b>C</b> View',6500);
}
function cycleView() {
  if (!driving) return rig.cycle();
  drive.firstPerson = !drive.firstPerson;
  rig.yaw = rig.tilt = 0;
  return drive.firstPerson ? 'Driver' : 'Chase';
}
async function startTour(f) {
  if (driving) vehicleMode(false);
  closeSheets();
  $('#title').hidden = true;
  await jump(() => {
    flight.fly(f);
    setTime(clock.presets[f.time] || clock.presets.evening);
    rig.mode = 0;
    state.tour = f;
    setMode('tour');
    $('#tour-name').textContent = f.name;
    $('#tourbar').hidden = false;
  });
  sound.set(settings.sound);
}
function takeControls(message) {
  flight.cancelRoute();
  state.tour = null;
  $('#tourbar').hidden = true; $('#caption').hidden = true; $('#title').hidden = true;
  if (rig.mode === 3) { rig.mode = 0; rig.first = true; }
  setMode('fly');
  sound.set(settings.sound);
  toast(message || (touch ? 'Left pad steers. Slide <b>Power</b> for speed. Drag the sky to look around.' : '<b>A D</b> to bank, <b>S</b> to climb, <b>W</b> to dive, <b>E Q</b> for power. Drag to look around.'), 6500);
}
async function goPlace(p) {
  if (driving) return driveHere(p);
  closeSheets();
  $('#title').hidden = true;
  const [bearing, agl] = STARTS[p.id] || (p.bearing ? [p.bearing,115] : [Math.round(Math.random() * 360), p.kind === 'peak' ? 900 : 700]);
  await jump(() => {
    flight.cancelRoute(); state.tour = null; $('#tourbar').hidden = true; $('#caption').hidden = true;
    // Start a few kilometres short, facing the place.
    const back = p.bearing ? 1250 : p.kind === 'landmark' ? 2600 : 7000, rad = bearing * Math.PI / 180;
    const x = lonToX(p.lon) - Math.sin(rad) * back, z = latToZ(p.lat) + Math.cos(rad) * back;
    flight.place(0, 0, agl, bearing, 130);
    flight.pos.x = x; flight.pos.z = z;
    flight.ground = terrain.heightAt(x, z);
    flight.pos.y = Math.max(flight.ground, terrain.heightAt(lonToX(p.lon), latToZ(p.lat))) + agl;
    if (rig.mode === 3) rig.mode = 0;
    setMode('fly');
  });
  sound.set(settings.sound);
  toast(`<b>${p.name}</b><span lang="ar" dir="rtl">${p.ar}</span> is dead ahead.`);
}

flight.onCaption = caption;
flight.onRouteEnd = () => {
  if (state.mode === 'title') { jump(startDemo); return; }
  takeControls('End of the guided flight. <b>You have the controls.</b>');
};
let crashing = false;
flight.onCrash = () => {
  if (crashing) return;
  crashing = true;
  body.classList.add('is-veiled');
  setTimeout(() => { flight.recover(); rig.first = true; body.classList.remove('is-veiled'); crashing = false; toast('That was the ground. Back up to a safe height.'); }, 420);
};

// ---------- sheets ----------
const sheets = ['#flights', '#map-panel', '#time-panel', '#menu'];
function openSheet(id) {
  if (findingRoad) return;
  releasePads();
  for (const s of sheets) $(s).hidden = s !== id;
  state.paused = id !== '#time-panel';
  if (id === '#map-panel') {
    $('#place-search').value='';
    $('#place-search').dispatchEvent(new Event('input'));
    refreshMap();
  }
  const first = $(id).querySelector('button, input');
  if (first && id !== '#time-panel') first.focus({ preventScroll: true });
}
function closeSheets() { for (const s of sheets) $(s).hidden = true; state.paused = false; canvas.focus({ preventScroll: true }); }
const sheetOpen = () => sheets.some(s => !$(s).hidden);
const modalOpen = () => sheets.some(s => s !== '#time-panel' && !$(s).hidden);
const toggleTime = () => $('#time-panel').hidden ? openSheet('#time-panel') : closeSheets();
for (const s of sheets) {
  const el = $(s);
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('[data-close]')) closeSheets(); });
}

// Guided flights list.
for (const f of FLIGHTS) {
  const b = document.createElement('button');
  b.className = 'flight'; b.type = 'button';
  let km = 0;
  for (let i = 1; i < f.legs.length; i++) km += Math.hypot(lonToX(f.legs[i][1]) - lonToX(f.legs[i - 1][1]), latToZ(f.legs[i][0]) - latToZ(f.legs[i - 1][0])) / 1000;
  b.innerHTML = `<b>${f.name}</b><em>${Math.max(1, Math.round(km * 1000 / f.speed / 60))} min</em><span>${f.blurb}</span>`;
  b.addEventListener('click', () => startTour(f));
  $('#flight-list').appendChild(b);
}

// Map and logbook.
let picked = null;
const KINDS = { city: 'City', town: 'Town', peak: 'Mountain', coast: 'Coast', desert: 'Desert', island: 'Island', sea: 'Sea', canyon: 'Canyon', landmark: 'Landmark' };
function pick(p) {
  picked = p;
  $('#place-card').hidden=false;
  if($('#map-panel').classList.contains('searching')){
    $('#place-search').blur();
    $('#place-card').scrollIntoView({block:'nearest'});
  }
  for (const el of document.querySelectorAll('.pin')) el.classList.toggle('on', el.dataset.id === p.id);
  $('#pc-kind').textContent = KINDS[p.kind] + (p.elev ? ` · ${p.elev.toLocaleString('en')} m` : '') + (hud.visited.has(p.id) ? ' · in your logbook' : '');
  $('#pc-name').textContent = p.name; $('#pc-ar').textContent = p.ar;
  $('#pc-note').textContent = p.note || `${Math.abs(p.lat).toFixed(2)}°N, ${p.lon.toFixed(2)}°E`;
  $('#pc-go').hidden = false;
}
function searchKey(value) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u0640\u064b-\u065f'’]/g,'')
    .replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[^a-z0-9\u0621-\u064a\u0660-\u0669]/g,'')
    .replace(/gh(u|o)brah?/g,'gobra').replace(/mab[ei]ll?ah?/g,'mabela')
    .replace(/bo[uw]?sh[ae]r|bawshar/g,'bausher').replace(/lu+lu+/g,'lulu');
}
function buildMap() {
  const m = hud.mapMeta;
  $('#map-img').src = DATA + 'map.webp';
  const svg = $('#map-border');
  svg.setAttribute('viewBox', `0 0 ${m.width} ${m.height}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.innerHTML = m.border.map(r => `<path vector-effect="non-scaling-stroke" d="M${r.map(p => p.join(' ')).join('L')}Z"/>`).join('');
  const pins = $('#map-pins'), list = $('#place-list');
  const search=$('#place-search'), status=$('#search-status'), entries=[];
  for (const p of PLACES) {
    const [x, y] = hud.mapXY(lonToX(p.lon), latToZ(p.lat));
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pin r' + p.rank; b.dataset.id = p.id;
    b.style.left = (x / m.width * 100) + '%'; b.style.top = (y / m.height * 100) + '%';
    b.setAttribute('aria-label', p.name); b.title = p.name;
    b.addEventListener('click', () => pick(p));
    b.addEventListener('dblclick', () => goPlace(p));
    pins.appendChild(b);
    const li = document.createElement('li'), lb = document.createElement('button');
    lb.type = 'button'; lb.textContent = p.name; lb.dataset.id = p.id;
    lb.addEventListener('click', () => pick(p));
    li.appendChild(lb); list.appendChild(li);
    entries.push({p,b,li,lb,key:searchKey([p.name,p.ar,p.aliases||''].join(' '))});
  }
  function filter(){
    const terms=search.value.split(/\s+/).map(searchKey).filter(Boolean);
    const active=terms.length>0;
    let count=0;
    for(const {p,b,li,key} of entries){
      const match=active?terms.every(t=>key.includes(t)):!p.searchOnly;
      li.hidden=b.hidden=!match;
      b.classList.remove('on');
      if(match) count++;
    }
    picked=null;
    $('#place-card').hidden=active;
    $('#pc-go').hidden=true;
    $('#pc-kind').textContent='Pick a pin';
    $('#pc-name').textContent='Where to?';
    $('#pc-ar').textContent='';
    $('#pc-note').textContent='Choose a place on the map or in the list.';
    status.hidden=!active;
    status.textContent=count?count+(count===1?' result':' results'):'No places found. Try another name.';
    $('#map-panel').classList.toggle('searching',active);
    list.scrollTop=0;
  }
  search.addEventListener('input',filter);
  search.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing) entries.find(r=>!r.li.hidden)?.lb.click();
  });
  filter();
  $('#pc-go').addEventListener('click', () => picked && goPlace(picked));
  refreshLog();
}
function refreshLog() {
  $('#logged').textContent = `${hud.visited.size} of ${PLACES.length} in your logbook`;
  for (const el of document.querySelectorAll('.pin, .place-list button')) el.classList.toggle('seen', hud.visited.has(el.dataset.id));
}
function refreshMap() {
  const m = hud.mapMeta; if (!m) return;
  const [x, y] = hud.mapXY(flight.pos.x, flight.pos.z), me = $('#map-me');
  me.style.left = (x / m.width * 100) + '%'; me.style.top = (y / m.height * 100) + '%';
  me.style.transform = `rotate(${flight.heading}rad)`;
}

// Time panel.
{
  const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', day: 'numeric', month: 'long' }).format(new Date());
  $('#time-lede').textContent = `Muscat, ${day}. The sun rose at ${clock.label(clock.sunrise)} and sets at ${clock.label(clock.sunset)}; drag to move it.`;
  const pc = (m) => (m / 1439 * 100).toFixed(1) + '%';
  for (const [id, m, text] of [['#tm-rise', clock.sunrise, '↑ ' + clock.label(clock.sunrise)], ['#tm-noon', clock.noon, 'noon'], ['#tm-set', clock.sunset, clock.label(clock.sunset) + ' ↓']]) { $(id).textContent = text; $(id).style.left = pc(m); }
  const r = clock.sunrise, n = clock.noon, t = clock.sunset;
  $('#time-range').style.setProperty('--track', `linear-gradient(to right, #1b2740 0, #1b2740 ${pc(r - 75)}, #d9814a ${pc(r)}, #8fc3e8 ${pc(r + 80)}, #d6ebf7 ${pc(n)}, #8fc3e8 ${pc(t - 80)}, #e08a4c ${pc(t)}, #1b2740 ${pc(t + 75)}, #1b2740 100%)`);
  $('#time-range').addEventListener('input', (e) => setTime(+e.target.value));
  const chips = [['Right now', () => setTime(clock.now(), true)], ['Morning', () => setTime(clock.presets.morning)], ['Midday', () => setTime(clock.presets.midday)], ['Golden hour', () => setTime(clock.presets.evening)], ['Dusk', () => setTime(clock.presets.dusk)], ['Night', () => setTime(clock.presets.night)]];
  for (const [name, fn] of chips) { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.addEventListener('click', fn); $('#time-chips').appendChild(b); }
}

// Settings.
function applySettings() {
  flight.assist = settings.assist;
  body.classList.toggle('no-labels', !settings.labels);
  body.classList.toggle('is-sound', settings.sound);
  saved.settings = settings; save();
}
for (const [id, key] of [['#set-invert', 'invert'], ['#set-assist', 'assist'], ['#set-labels', 'labels'], ['#set-sharp', 'sharp']]) {
  const el = $(id); el.checked = settings[key];
  el.addEventListener('change', () => { settings[key] = el.checked; applySettings(); if (key === 'sharp') { scale = 1; resize(); } });
}
applySettings();
$('#keys').innerHTML = [['A D', 'Bank left and right'], ['W S', 'Nose down, nose up'], ['E Q', 'More power, less power'], ['Shift', 'Hold for a burst of speed'], ['Drag', 'Look around'], ['C', 'Change the camera'], ['M', 'Map'], ['T', 'Time of day'], ['H', 'Hide everything but the view'], ['P', 'Save a photo']].map(([k, v]) => `<kbd>${k}</kbd><span>${v}</span>`).join('');
$('#title-keys').innerHTML = touch ? 'Best in landscape. Sound on for the full effect.' : 'Fly with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> or the arrow keys. Sound on for the full effect.';

// ---------- buttons ----------
$('#go-fly').addEventListener('click', () => takeControls());
$('#go-flights').addEventListener('click', () => openSheet('#flights'));
$('#go-map').addEventListener('click', () => openSheet('#map-panel'));
$('#vehicle').onclick = () => driving ? flyAgain() : driveHere();
$('#road-reset').onclick = () => driveHere();
$('#menu-flights').addEventListener('click', () => openSheet('#flights'));
$('#menu-map').addEventListener('click', () => openSheet('#map-panel'));
$('#btn-menu').addEventListener('click', () => openSheet('#menu'));
$('#btn-map').addEventListener('click', () => openSheet('#map-panel'));
$('#mini').addEventListener('click', () => openSheet('#map-panel'));
$('#btn-time').addEventListener('click', toggleTime);
$('#btn-cam').addEventListener('click', () => toast('Camera: <b>' + cycleView() + '</b>', 1600));
$('#btn-photo').addEventListener('click', () => { state.photo = true; });
$('#btn-sound').addEventListener('click', () => { settings.sound = !settings.sound; applySettings(); sound.set(settings.sound && state.mode !== 'title'); });
$('#btn-full').addEventListener('click', fullscreen);
$('#tour-take').addEventListener('click', () => takeControls('<b>You have the controls.</b>'));
function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen || (() => {})).call(document.documentElement);
}

// ---------- input ----------
const keys = new Set();
const held = new Map();
function releasePads() {
  for (const button of held.values()) button.classList.remove('down');
  held.clear();
  if (driving) smooth.x = smooth.y = 0;
}
function pressed(key) {
  if (keys.has(key)) return true;
  for (const button of held.values()) if (button.dataset.key === key) return true;
  return false;
}
for (const button of document.querySelectorAll('#pedals button')) {
  button.oncontextmenu = e => e.preventDefault();
  button.onpointerdown = e => {
    if (!driving || findingRoad || sheetOpen()) return;
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    held.set(e.pointerId,button);
    button.classList.add('down');
  };
  button.onpointerup = button.onpointercancel = button.onlostpointercapture = e => {
    if (held.get(e.pointerId) !== button) return;
    held.delete(e.pointerId);
    if (!pressed(button.dataset.key)) button.classList.remove('down');
  };
}
addEventListener('blur',releasePads);
addEventListener('resize',releasePads);
document.addEventListener('visibilitychange',releasePads);
const stick = { x: 0, y: 0, tx: 0, ty: 0 };
let wheel = 0;
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target instanceof HTMLInputElement && e.target.type === 'range') return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (findingRoad) return;
  if (k === 'Escape') { if (sheetOpen()) closeSheets(); else if (body.classList.contains('is-clean')) body.classList.remove('is-clean'); else if (state.mode !== 'title' && state.mode !== 'boot') openSheet('#menu'); return; }
  if (modalOpen() || state.mode === 'boot') return;
  if (state.mode === 'title') { if (k === 'Enter' || k === ' ') { e.preventDefault(); takeControls(); } return; }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(k)) e.preventDefault();
  if (e.repeat) return;
  keys.add(k);
  if (k === 'c') toast('Camera: <b>' + cycleView() + '</b>', 1600);
  else if (k === 'm') openSheet('#map-panel');
  else if (k === 't') toggleTime();
  else if (k === 'h') body.classList.toggle('is-clean');
  else if (k === 'p') state.photo = true;
  else if (k === 'f') fullscreen();
  else if (state.mode === 'tour' && ['w', 'a', 's', 'd', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) takeControls('<b>You have the controls.</b>');
});
addEventListener('keyup', (e) => keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key));
addEventListener('blur', () => keys.clear());
canvas.addEventListener('wheel', (e) => { e.preventDefault(); wheel -= Math.sign(e.deltaY) * 0.06; }, { passive: false });

// Dragging the view swings the camera.
let drag = null;
canvas.addEventListener('pointerdown', (e) => { if (state.mode === 'title' || state.mode === 'boot') return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => { if (!drag || drag.id !== e.pointerId) return; rig.swing(e.clientX - drag.x, e.clientY - drag.y, state.time); drag.x = e.clientX; drag.y = e.clientY; });
const endDrag = (e) => { if (drag && drag.id === e.pointerId) drag = null; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('dblclick', () => { rig.yaw = 0; rig.tilt = 0; });

// Touch pad on the left.
{
  const pad = $('#stick'), knob = pad.firstElementChild;
  let id = null;
  const move = (e) => {
    const r = pad.getBoundingClientRect(), half = r.width / 2;
    let x = (e.clientX - r.left - half) / (half * 0.72), y = (e.clientY - r.top - half) / (half * 0.72);
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    stick.tx = x; stick.ty = y;
    knob.style.transform = `translate(${x * half * 0.6}px, ${y * half * 0.6}px)`;
  };
  pad.addEventListener('pointerdown', (e) => { id = e.pointerId; pad.setPointerCapture(id); move(e); });
  pad.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  const up = (e) => { if (e.pointerId !== id) return; id = null; stick.tx = stick.ty = 0; knob.style.transform = ''; };
  pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
}
// Power slider.
{
  const el = $('#throttle'), rail = el.querySelector('.rail');
  let id = null;
  const move = (e) => { const r = rail.getBoundingClientRect(); flight.throttle = clamp(1 - (e.clientY - r.top) / r.height, 0, 1); if (state.mode === 'tour') takeControls('<b>You have the controls.</b>'); };
  el.addEventListener('pointerdown', (e) => { id = e.pointerId; el.setPointerCapture(id); move(e); });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  const up = (e) => { if (e.pointerId === id) id = null; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}

const input = { x: 0, y: 0, throttle: 0, boost: false };
const smooth = { x: 0, y: 0 };
function readInput(dt) {
  const has = (...k) => k.some(pressed);
  let x = (has('d', 'ArrowRight') ? 1 : 0) - (has('a', 'ArrowLeft') ? 1 : 0);
  let y = (has('s', 'ArrowDown') ? 1 : 0) - (has('w', 'ArrowUp') ? 1 : 0);
  if (!driving && settings.invert) y = -y;
  const k = Math.min(1, dt * 10);
  smooth.x += (x - smooth.x) * k; smooth.y += (y - smooth.y) * k;
  stick.x += (stick.tx - stick.x) * Math.min(1, dt * 12); stick.y += (stick.ty - stick.y) * Math.min(1, dt * 12);
  let thr = (has('e', '=', '+') ? 1 : 0) - (has('q', '-', '_') ? 1 : 0);
  let boost = has('Shift');
  let gx = 0, gy = 0;
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const p of pads) {
    if (!p || !p.connected) continue;
    const dz = (v) => Math.abs(v) < 0.14 ? 0 : v;
    gx = dz(p.axes[0] || 0); gy = dz(p.axes[1] || 0);
    thr += (p.buttons[7] ? p.buttons[7].value : 0) - (p.buttons[6] ? p.buttons[6].value : 0);
    boost = boost || !!(p.buttons[0] && p.buttons[0].pressed);
    break;
  }
  input.x = clamp(smooth.x + stick.x + gx, -1, 1);
  input.y = clamp(smooth.y + stick.y * (settings.invert ? -1 : 1) + gy, -1, 1);
  input.throttle = clamp(thr, -1, 1) + wheel / Math.max(dt, 0.001) / 0.45;
  wheel = 0;
  input.boost = boost;
  if (state.mode === 'tour' && (Math.abs(stick.tx) + Math.abs(stick.ty) + Math.abs(gx) + Math.abs(gy) > 0.5)) takeControls('<b>You have the controls.</b>');
}

// ---------- photo ----------
function savePhoto() {
  const w = canvas.width, h = canvas.height, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.drawImage(canvas, 0, 0);
  const u = Math.max(w, h) / 100, grad = g.createLinearGradient(0, h - u * 9, 0, h);
  grad.addColorStop(0, 'rgba(6,10,15,0)'); grad.addColorStop(1, 'rgba(6,10,15,.72)');
  g.fillStyle = grad; g.fillRect(0, h - u * 9, w, u * 9);
  g.fillStyle = '#f7f2e8'; g.textBaseline = 'alphabetic';
  g.font = `600 ${u * 2.1}px "Funnel Display", sans-serif`;
  g.fillText('Over Oman', u * 2, h - u * 3.6);
  g.font = `400 ${u * 1.15}px Geist, sans-serif`; g.fillStyle = 'rgba(247,242,232,.8)';
  const where = $('#whereabouts').textContent;
  g.fillText(`${where}  ·  ${clock.label(clock.minutes)} in Muscat`, u * 2, h - u * 1.7);
  g.textAlign = 'right'; g.fillText('hisanali.com/over-oman', w - u * 2, h - u * 1.7);
  c.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'over-oman.jpg';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Photo saved.', 1800);
  }, 'image/jpeg', 0.92);
}

// ---------- the frame ----------
let prev = performance.now(), ema = 16, nearPlace = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const raw = (now - prev) / 1000; prev = now;
  const dt = Math.min(raw, 0.05);
  state.frame++;
  ema += (raw * 1000 - ema) * 0.05;
  if (state.ready && state.frame % 50 === 0 && document.visibilityState === 'visible') {
    if (ema > 26 && scale > 0.6) { scale = Math.max(0.6, scale - 0.1); resize(); }
    else if (ema < 13.5 && scale < 1) { scale = Math.min(1, scale + 0.05); resize(); }
  }
  const live = state.ready && !state.paused && !crashing;
  if (live) {
    state.time += dt;
    readInput(dt);
    if (driving) { if (!findingRoad) drive.update(flight,input,pressed(' '),dt); }
    else flight.update(dt, state.mode === 'fly' ? input : { x: 0, y: 0, throttle: 0 });
    clock.minutes = clock.live ? clock.now() : (clock.minutes + dt / 60) % 1440;
  }
  // Aircraft attitude: the nose sits a touch above the flight path, lifts a little more in a banked
  // turn, and the whole airframe rides the bumps in the air.
  const rough = clamp(flight.speed / 220, 0.4, 1.2) * (0.35 + 0.65 * clamp(1 - flight.agl / 1500, 0, 1));
  const t = state.time;
  plane.position.copy(flight.pos);
  plane.position.y += bump(t * 0.9, 1.3) * 0.22 * rough;
  plane.rotation.set(
    flight.pitch + 0.035 + flight.pitchRate * 0.07 + (1 - Math.cos(flight.roll)) * 0.05 + bump(t, 4.1) * 0.006 * rough,
    -flight.heading - flight.rollRate * 0.02 + bump(t * 0.8, 7.7) * 0.004 * rough,
    -flight.roll - flight.rollRate * 0.03 + bump(t * 1.1, 2.2) * 0.014 * rough, 'YXZ');
  plane.userData.setControls(flight.ctl.roll, flight.ctl.pitch, flight.ctl.yaw);
  plane.updateMatrixWorld(true);
  if (driving) drive.view(flight,camera,rig);
  else rig.update(dt, flight, terrain, state.time, !!drag);

  // Sun for this place and minute.
  if (state.frame % 6 === 1) {
    const s = sunPosition(clock.date(clock.minutes), flight.lat, flight.lon);
    sunElevation = s.elevation;
    sunVector(s.elevation, s.azimuth, sun);
    syncClock(false);
  }
  atmosphere.update(sun, camera.position.y, state.time);
  renderer.toneMappingExposure = atmosphere.exposure;
  if (state.frame % 4 === 2) sunReach = sunReaches(sun);
  stage.update(dt, state.time, sun, {
    lit: sunReach, ground: terrain.isWater(flight.pos.x, flight.pos.z) ? SEA : SAND, load: live ? flight.load : 0,
    camera, power: flight.throttle,
  });
  terrain.setPlaneShadow(stage.shadowMatrix, stage.outline.texture, driving ? 0 : stage.lit * 0.9);   // the parked aircraft must not shade the road in front of the car

  // The land, then the aircraft on a depth range of its own.
  const agl = camera.position.y - terrain.heightAt(camera.position.x, camera.position.z);
  camera.near = driving ? .22 : clamp(agl * 0.2, 4, 120); camera.far = 1600000; camera.updateProjectionMatrix();
  terrain.update(camera, state.time);
  built.update(camera, dt, state.time);
  landmarks.update(camera);
  renderer.clear();
  renderer.render(world, camera);
  if (!driving && rig.mode !== 2) {
    renderer.clearDepth();
    camera.near = 1.5; camera.far = 3000; camera.updateProjectionMatrix();
    renderer.render(stage.scene, camera);
  }
  if (state.photo) { state.photo = false; savePhoto(); }

  if (state.mode === 'fly' || state.mode === 'tour') {
    hud.update(flight, camera, EXAG, innerWidth, innerHeight);
    if (state.tour) $('#tour-fill').style.width = (flight.routeProgress() * 100).toFixed(1) + '%';
    if (live && !driving && state.mode === 'fly' && state.frame % 20 === 0) {
      for (const l of hud.labels) {
        if (hud.visited.has(l.p.id)) continue;
        if (Math.hypot(l.x - flight.pos.x, l.z - flight.pos.z) < (l.p.rank === 1 ? 7000 : 4500)) { logPlace(l.p); break; }
      }
      if (flight.edge > 0.2 && state.time - nearPlace > 12) { nearPlace = state.time; toast('The map ends here. Turning back toward Oman.'); }
      if (state.frame % 200 === 0) { saved.at = [flight.lat, flight.lon, flight.agl, flight.heading * 180 / Math.PI]; save(); }
    }
  }
  sound.update(clamp((flight.speed - V_MIN) / (V_MAX - V_MIN), 0, 1.6), flight.throttle, Math.abs(flight.roll) + Math.abs(flight.pitchRate), driving || state.mode === 'title' || state.paused);
  window.__idle = state.ready && terrain.stats.pending === 0;
}

// ---------- start ----------
(async function boot() {
  const bar = $('#ld-fill');
  bar.style.width = '18%';
  try {
    await Promise.all([terrain.init(), hud.loadMap(DATA)]);
    // The landmarks come first so the town knows which of its boxes they replace; either can fail and the land still flies.
    landmarks.init().catch(() => {}).then(() => built.init()).catch(() => {});
  } catch (err) {
    $('#ld-msg').textContent = 'The map could not be loaded. Check the connection and reload.';
    throw err;
  }
  bar.style.width = '55%'; $('#ld-msg').textContent = 'Raising the mountains';
  buildMap();
  const at = (query.get('at') || '').split(',').map(Number);
  const tour = FLIGHTS.find(f => f.id === query.get('flight'));
  if (query.has('time')) setTime(+query.get('time'));
  if (at.length >= 2 && at.every(Number.isFinite)) flight.place(at[0], at[1], at[2] || 800, at[3] || 0, 130);
  else if (tour) flight.fly(tour);
  else startDemo();
  if (query.has('cam')) rig.mode = +query.get('cam') % 4;
  requestAnimationFrame(frame);
  state.ready = true;
  await settle(9000);
  if (at.length >= 2 && at.every(Number.isFinite)) flight.place(at[0], at[1], at[2] || 800, at[3] || 0, 130);
  bar.style.width = '100%';
  if (at.length >= 2 && at.every(Number.isFinite)) { setMode('fly'); if (query.has('clean')) body.classList.add('is-clean'); }
  else if (tour) { state.tour = tour; setMode('tour'); $('#tour-name').textContent = tour.name; $('#tourbar').hidden = false; setTime(clock.presets[tour.time]); }
  else { $('#title').hidden = false; setMode('title'); }
  syncClock(true);
  window.__oo = { stage, flight, terrain, built, landmarks, rig, clock, state, setTime, takeControls, atmosphere };
})();
