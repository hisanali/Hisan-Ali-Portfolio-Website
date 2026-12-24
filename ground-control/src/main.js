// Ground Control, Phase 01: Gate A01 grey-box. Walk, drive, the split loader and the debug panel.
import { Scene, PerspectiveCamera, WebGLRenderer, Color, Fog, HemisphereLight, DirectionalLight, Vector3, PCFSoftShadowMap, MeshLambertMaterial, Mesh, CapsuleGeometry, BoxGeometry, Group } from 'three';
import { buildCritical, DATA, BOUNDS, ROOM } from './world.js';
import { STEP, TRACTOR, newVehicle, stepVehicle, overlaps, pushOut, vehicleCircles } from './physics.js';
import { createInput } from './input.js';

const $ = id => document.getElementById(id), params = new URLSearchParams(location.search);
const metrics = { firstFrame: 0, control: 0, criticalBytes: 0, streamedBytes: 0, requests: 0, chunks: {}, fps: 0, frameMs: 0, worstMs: 0, calls: 0, triangles: 0, tier: '', scale: 1 };
const S = DATA.stand, cb = S.cartBox;

// ---------------------------------------------------------------- quality tiers
const coarse = matchMedia('(pointer: coarse)').matches, cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
const TIERS = { low: { ratio: 1, shadow: 0, aa: false, far: 2600 }, medium: { ratio: 1.5, shadow: 1024, aa: true, far: 4200 }, high: { ratio: 2, shadow: 2048, aa: true, far: 6000 } };
let tierName = TIERS[params.get('q')] ? params.get('q') : coarse || cores <= 4 || mem <= 4 ? 'low' : cores >= 8 && mem >= 8 ? 'high' : 'medium';
const targetMs = coarse ? 1000 / 30 : 1000 / 60, minScale = coarse ? 0.6 : 0.75;
let tier = TIERS[tierName], scale = 1;

const canvas = $('view');
let renderer;
try { renderer = new WebGLRenderer({ canvas, antialias: tier.aa, powerPreference: 'high-performance' }); }
catch (e) { $('load').innerHTML = '<b>Ground Control needs WebGL.</b><span>This browser or device could not start it.</span>'; throw e; }
renderer.shadowMap.type = PCFSoftShadowMap;
const scene = new Scene(); scene.background = new Color(0xe9d9bd); scene.fog = new Fog(0xe9d9bd, 500, tier.far);
const camera = new PerspectiveCamera(62, 1, 0.1, tier.far);
scene.add(new HemisphereLight(0xfff1dc, 0x8c8a80, 1.9));
const sun = new DirectionalLight(0xffd9a8, 2.4); scene.add(sun, sun.target); // golden hour: low sun from the west
const sunDir = new Vector3(-0.86, 0.36, 0.36).normalize();

function applyQuality() {
  tier = TIERS[tierName]; metrics.tier = tierName; metrics.scale = scale;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, tier.ratio) * scale); renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.far = tier.far; camera.updateProjectionMatrix(); scene.fog.far = tier.far;
  renderer.shadowMap.enabled = !!tier.shadow; sun.castShadow = !!tier.shadow;
  if (tier.shadow) { sun.shadow.mapSize.set(tier.shadow, tier.shadow); const c = sun.shadow.camera; c.left = c.bottom = -70; c.right = c.top = 70; c.near = 1; c.far = 400; c.updateProjectionMatrix(); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
}
addEventListener('resize', applyQuality);

// ---------------------------------------------------------------- world, player, tractor
const world = buildCritical(scene), solids = world.solids; metrics.chunks.critical = world.triangles;
const player = { x: 70, z: -322, yaw: 0, face: 0, driving: false };            // yaw: camera heading, clockwise from north
const body = new Group(); {
  const m = new MeshLambertMaterial({ color: 0x3b4247 }), v = new MeshLambertMaterial({ color: 0xff7a1a });
  const cap = new Mesh(new CapsuleGeometry(0.24, 1.24, 3, 10), m); cap.position.y = 0.86; const vest = new Mesh(new BoxGeometry(0.5, 0.5, 0.3), v); vest.position.y = 1.2;
  const nose = new Mesh(new BoxGeometry(0.1, 0.1, 0.16), v); nose.position.set(0, 1.6, -0.24); cap.castShadow = vest.castShadow = true; body.add(cap, vest, nose); scene.add(body); }
const car = newVehicle(S.bay[0], S.bay[1], Math.PI);                                 // T-07 in bay B2, facing south
let pitch = -0.12, camMode = 0, chaseYaw = Math.PI, prompt = '', doorMsg = '';
const input = createInput(canvas, $('touch'));
if (input.touch) document.body.classList.add('touch');

const camPos = new Vector3(), camAim = new Vector3();
const inRoom = (x, z) => x > ROOM.x0 && x < ROOM.x1 && z > ROOM.z0 && z < ROOM.z1;

function step(dt) {
  if (player.driving) {
    const prev = { ...car };
    stepVehicle(car, { throttle: input.moveY, steer: input.moveX, brake: input.brake }, TRACTOR, dt);
    const out = car.x < BOUNDS.x0 + 2 || car.x > BOUNDS.x1 - 2 || car.z < BOUNDS.z0 + 2 || car.z > S.facadeZ + 6;
    if (out || vehicleCircles(car).some(c => overlaps(c[0], c[1], TRACTOR.width / 2 + 0.05, solids, 1.9))) { Object.assign(car, prev, { v: 0 }); }
    player.x = car.x; player.z = car.z;
  } else {
    const l = Math.hypot(input.moveX, input.moveY);
    if (l > 0.05) {
      const sp = (input.run ? 3.6 : 1.6) * Math.min(1, l), fx = Math.sin(player.yaw), fz = -Math.cos(player.yaw);
      const mx = (fx * input.moveY - fz * input.moveX) / l, mz = (fz * input.moveY + fx * input.moveX) / l;
      player.x += mx * sp * dt; player.z += mz * sp * dt; player.face = Math.atan2(mx, -mz);
    }
    for (const c of vehicleCircles(car)) { const dx = player.x - c[0], dz = player.z - c[1], d = Math.hypot(dx, dz), r = 0.35 + TRACTOR.width / 2; if (d < r && d > 1e-6) { player.x = c[0] + dx / d * r; player.z = c[1] + dz / d * r; } }
    pushOut(player, 0.35, solids);
    player.x = Math.max(BOUNDS.x0, Math.min(BOUNDS.x1, player.x)); player.z = Math.max(BOUNDS.z0, Math.min(BOUNDS.z1 - 0.4, player.z));
  }
  world.door.open += Math.max(-dt * 1.2, Math.min(dt * 1.2, world.door.target - world.door.open));
}

function use() {
  if (player.driving) {
    if (Math.abs(car.v) > 0.3) return;
    const rx = Math.cos(car.heading), rz = Math.sin(car.heading);
    for (const k of [-1, 1]) { const x = car.x + rx * k * 1.35, z = car.z + rz * k * 1.35; if (!overlaps(x, z, 0.35, solids)) { player.x = x; player.z = z; player.driving = false; player.yaw = car.heading; car.v = 0; camMode = 0; return; } }
  } else if (Math.hypot(player.x - car.x, player.z - car.z) < 2.4) { player.driving = true; chaseYaw = car.heading; camMode = 0; pitch = -0.12; }
}

const nearBox = () => Math.hypot(car.x - cb.centre, car.z - (cb.z[0] + cb.z[1]) / 2) < 20;
function updateCamera(dt, look) {
  if (!player.driving || camMode === 1) { player.yaw += look[0] * 0.0024; pitch = Math.max(-1.1, Math.min(0.7, pitch - look[1] * 0.002)); }
  body.visible = player.driving ? camMode !== 1 : camMode === 0;
  if (player.driving) {
    body.position.set(car.x - Math.sin(car.heading) * -0.5, 0.32, car.z + Math.cos(car.heading) * -0.5); body.rotation.y = -car.heading; body.scale.set(1, 0.72, 1);
    const fx = Math.sin(car.heading), fz = -Math.cos(car.heading);
    if (camMode === 2 && !nearBox()) camMode = 0;
    if (camMode === 0) { // C2 tractor chase
      let d = car.heading - chaseYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); chaseYaw += d * Math.min(1, dt * 3.2);
      const back = 7 + Math.abs(car.v) * 0.25; camera.fov = 68; camPos.set(car.x - Math.sin(chaseYaw) * back, 3.2, car.z + Math.cos(chaseYaw) * back); camAim.set(car.x + fx * 2, 1.1, car.z + fz * 2); camera.up.set(0, 1, 0);
    } else if (camMode === 1) { // C3 seat view
      if (!updateCamera.seat) { player.yaw = car.heading; updateCamera.seat = true; }
      camera.fov = 78; camPos.set(car.x - fx * 0.5, 1.45, car.z - fz * 0.5); const y = player.yaw; camAim.set(camPos.x + Math.sin(y) * Math.cos(pitch), 1.45 + Math.sin(pitch), camPos.z - Math.cos(y) * Math.cos(pitch)); camera.up.set(0, 1, 0);
    } else { // C4 parking overhead, north up
      camera.fov = 40; camPos.set(cb.centre, 22, (cb.z[0] + cb.z[1]) / 2); camAim.set(cb.centre, 0, (cb.z[0] + cb.z[1]) / 2); camera.up.set(0, 0, -1);
    }
    if (camMode !== 1) updateCamera.seat = false;
  } else {
    body.position.set(player.x, 0, player.z); body.rotation.y = -player.face; body.scale.set(1, 1, 1);
    const fx = Math.sin(player.yaw), fz = -Math.cos(player.yaw), rx = -fz, rz = fx; camera.fov = 62; camera.up.set(0, 1, 0);
    const hx = player.x, hy = 1.62, hz = player.z;
    if (camMode === 1) { camPos.set(hx, hy, hz); }
    else { // C1 shoulder follow, pulled in when a wall is in the way
      const tx = -fx * 2.4 * Math.cos(pitch) + rx * 0.7, ty = 0.12 - Math.sin(pitch) * 2.4, tz = -fz * 2.4 * Math.cos(pitch) + rz * 0.7; let t = 1;
      for (let i = 1; i <= 12; i++) { const k = i / 12, x = hx + tx * k, y = Math.max(0.3, hy + ty * k), z = hz + tz * k; const ceil = inRoom(hx, hz) ? ROOM.h - 0.15 : 99;
        if (y > ceil || solids.some(b => !b.off && x > b.x0 - 0.2 && x < b.x1 + 0.2 && z > b.z0 - 0.2 && z < b.z1 + 0.2 && y > b.y0 - 0.1 && y < b.y1 + 0.2)) { t = Math.max(0, (i - 1) / 12); break; } }
      body.visible = t > 0.2; camPos.set(hx + tx * t, Math.max(0.3, hy + ty * t), hz + tz * t);
    }
    camAim.set(camPos.x + fx * Math.cos(pitch) * 10, camPos.y + Math.sin(pitch) * 10, camPos.z + fz * Math.cos(pitch) * 10);
  }
  camera.position.copy(camPos); camera.lookAt(camAim); camera.updateProjectionMatrix();
  world.tractor.position.set(car.x, 0, car.z); world.tractor.rotation.y = -car.heading;
  world.door.leaf.rotation.y = world.door.open * 1.75;
  if (tier.shadow) { const fx = player.x, fz = player.z; sun.target.position.set(fx, 0, fz); sun.position.set(fx + sunDir.x * 200, sunDir.y * 200, fz + sunDir.z * 200); }
  else sun.position.copy(sunDir).multiplyScalar(200);
}

// ---------------------------------------------------------------- heads-up display and debug panel
const hud = { prompt: $('prompt'), pos: $('pos'), dial: $('dial'), speed: $('speed'), limit: $('limit'), cam: $('cam'), dbg: $('dbg') };
let dbgOpen = params.get('debug') !== '0';
const fmt = n => (n < 0 ? '\u2212' : '+') + Math.abs(n).toFixed(1), kb = n => (n / 1024).toFixed(0) + ' KB';
function limitAt(z) { return z > S.roadZ[0] && z < S.roadZ[1] ? 25 : 5; }
function drawHud() {
  const near = !player.driving && Math.hypot(player.x - car.x, player.z - car.z) < 2.4;
  const atDoor = !player.driving && Math.abs(player.x - 70) < 1.6 && Math.abs(player.z - S.facadeZ) < 2.2;
  const text = player.driving ? (Math.abs(car.v) < 0.3 ? (input.touch ? 'Use: step off' : 'E: step off the tractor') : '') : near ? (input.touch ? 'Use: take the seat of T-07' : 'E: take the seat of tractor T-07') : atDoor && world.door.target === 0 ? doorMsg : '';
  if (text !== prompt) { prompt = text; hud.prompt.textContent = text; hud.prompt.hidden = !text; }
  const px = player.driving ? car.x : player.x, pz = player.driving ? car.z : player.z;
  hud.pos.textContent = `X ${fmt(px)}  Z ${fmt(pz)}`;
  hud.dial.hidden = !player.driving;
  if (player.driving) { const kmh = Math.abs(car.v) * 3.6, lim = limitAt(car.z); hud.speed.textContent = kmh.toFixed(0); hud.limit.textContent = lim; hud.dial.classList.toggle('over', kmh > lim + 0.5); }
  hud.cam.textContent = player.driving ? ['C2 Tractor chase', 'C3 Seat view', 'C4 Parking overhead'][camMode] : ['C1 Shoulder follow', 'First person'][camMode];
  if (dbgOpen) {
    const ok = (v, max) => `<i class="${v <= max ? 'ok' : 'bad'}">${v <= max ? 'within' : 'over'}</i>`;
    hud.dbg.innerHTML = `<b>Debug · Phase 01 grey-box</b>
<span>Frame rate</span><span>${metrics.fps.toFixed(0)} fps · ${metrics.frameMs.toFixed(1)} ms avg · ${metrics.worstMs.toFixed(0)} ms worst</span>
<span>Target</span><span>${(1000 / targetMs).toFixed(0)} fps ${ok(metrics.frameMs, targetMs * 1.08)}${Math.abs(metrics.frameMs - 33.3) < 0.6 && metrics.worstMs < 40 ? ' · display capped at 30' : ''}</span>
<span>Tier</span><span>${tierName} · render scale ${scale.toFixed(2)} · ${renderer.domElement.width}×${renderer.domElement.height}</span>
<span>Draw calls</span><span>${metrics.calls} ${ok(metrics.calls, coarse ? 120 : 250)}</span>
<span>Triangles</span><span>${metrics.triangles.toLocaleString('en')} ${ok(metrics.triangles, coarse ? 350000 : 1200000)}</span>
<span>First frame</span><span>${(metrics.firstFrame / 1000).toFixed(2)} s</span>
<span>Time to control</span><span>${(metrics.control / 1000).toFixed(2)} s ${ok(metrics.control, 5000)}</span>
<span>Critical transfer</span><span>${metrics.bytesKnown ? `${kb(metrics.criticalBytes)} ${ok(metrics.criticalBytes, 5 * 1048576)}` : 'not reported by this viewer'}</span>
<span>Streamed after</span><span>${metrics.bytesKnown ? kb(metrics.streamedBytes) + ' · ' : ''}${Object.keys(metrics.chunks).join(', ')}</span>
<em>Grey boxes only. Sizes and frame rate will rise with real art in Phase 03.</em>`;
  }
  hud.dbg.hidden = !dbgOpen;
}
$('dbg-toggle').addEventListener('click', () => { dbgOpen = !dbgOpen; drawHud(); });

function measureBytes() {
  let crit = 0, later = 0, n = 0, unknown = 0;
  for (const e of [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]) {
    if (e.entryType === 'resource' && !/\.js(\?|$)/.test(e.name) && !e.name.startsWith(location.origin)) continue; // fonts and other off-site files are not game payload
    const size = e.transferSize || e.encodedBodySize || 0; n++; if (!size) unknown++;
    if (e.responseEnd <= metrics.control + 1) crit += size; else later += size;
  }
  // Some hosts serve the scripts from another origin and hide their sizes. Say so instead of showing a wrong total.
  metrics.bytesKnown = unknown === 0 && n >= 4; metrics.criticalBytes = crit; metrics.streamedBytes = later; metrics.requests = n;
}

// ---------------------------------------------------------------- streaming after control
async function stream() {
  const wait = +params.get('stream') || 0; // ?stream=3000 holds the stand back to show the crew room airlock
  doorMsg = 'Stand A01 is loading. The door opens when it is ready.';
  if (wait) await new Promise(r => setTimeout(r, wait));
  try {
    const stand = await import('./stream-stand.js'); metrics.chunks.stand = stand.build(scene, solids).triangles;
    world.door.solid.off = true; world.door.target = 1; doorMsg = '';
    const far = await import('./stream-far.js'); metrics.chunks.far = far.build(scene).triangles;
  } catch (e) { doorMsg = 'The stand could not load. Check the connection and reload.'; console.error(e); }
  setTimeout(measureBytes, 300);
}

// ---------------------------------------------------------------- loop
let last = 0, acc = 0, frames = 0, sum = 0, worst = 0, windowStart = 0, slowFor = 0, fastFor = 0, started = false;
function frame(now) {
  requestAnimationFrame(frame);
  const dtMs = Math.min(100, now - (last || now)); last = now;
  const look = input.read();
  if (started) {
    if (input.pressed('KeyE')) use();
    if (input.pressed('KeyC')) camMode = (camMode + 1) % (player.driving ? (nearBox() ? 3 : 2) : 2);
    if (input.pressed('Backquote') || input.pressed('F3')) dbgOpen = !dbgOpen;
    acc += dtMs / 1000; let n = 0; while (acc >= STEP && n++ < 24) { step(STEP); acc -= STEP; } if (n >= 24) acc = 0;
  }
  updateCamera(dtMs / 1000, started ? look : [0, 0]);
  renderer.render(scene, camera);
  metrics.calls = renderer.info.render.calls; metrics.triangles = renderer.info.render.triangles;
  if (!started) { // the first rendered frame hands over control
    metrics.firstFrame = performance.now(); started = true; metrics.control = performance.now(); measureBytes();
    $('load').classList.add('gone'); document.body.classList.add('live'); windowStart = now; stream(); return;
  }
  frames++; sum += dtMs; worst = Math.max(worst, dtMs);
  if (now - windowStart >= 500) {
    metrics.frameMs = sum / frames; metrics.fps = 1000 / metrics.frameMs; metrics.worstMs = worst; frames = 0; sum = 0; worst = 0; windowStart = now;
    // adaptive detail: resolution first, then shadows, then the tier
    if (!params.get('q') || params.get('adapt') === '1') {
      if (metrics.frameMs > targetMs * 1.18) { slowFor++; fastFor = 0; } else if (metrics.frameMs < targetMs * 0.8) { fastFor++; slowFor = 0; } else slowFor = fastFor = 0;
      if (slowFor >= 4) { slowFor = 0; if (scale > minScale + 0.01) scale = Math.max(minScale, scale - 0.1); else if (tierName === 'high') tierName = 'medium'; else if (tierName === 'medium') tierName = 'low'; applyQuality(); }
      if (fastFor >= 10 && scale < 1) { fastFor = 0; scale = Math.min(1, scale + 0.1); applyQuality(); }
    }
    drawHud();
  } else if (frames % 6 === 0) drawHud();
}

applyQuality();
window.__gc = { metrics, player, car, world, solids, DATA, get camMode() { return camMode; }, get tier() { return tierName; } };
requestAnimationFrame(frame);
