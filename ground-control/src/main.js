// Ground Control, Phase 03: Mission 01 at Gate A01 with the first art and light pass.
import { Scene, PerspectiveCamera, WebGLRenderer, Color, Fog, HemisphereLight, DirectionalLight, Vector3, PCFSoftShadowMap, MeshLambertMaterial, MeshBasicMaterial, Mesh, BoxGeometry, CylinderGeometry, OctahedronGeometry, Group, ACESFilmicToneMapping } from 'three';
import { params, coarse, TIERS, startTier } from './quality.js';
import { createSky, TIMES, ORDER } from './sky.js';
import { rigMesh, poseRig } from './art.js';
import { loadSurfaces } from './materials.js';
import { buildCritical, DATA, BOUNDS, ROOM } from './world.js';
import { STEP, TRACTOR, newVehicle, newCart, driveStep, couple, overlaps, pushOut, vehicleCircles, cartCircles, drawbarTip, hitchPoint } from './physics.js';
import { createMission, STEPS, RULES } from './mission.js';
import { createInput } from './input.js';

const $ = id => document.getElementById(id);
const metrics = { firstFrame: 0, control: 0, criticalBytes: 0, streamedBytes: 0, bytesKnown: false, requests: 0, chunks: {}, fps: 0, frameMs: 0, worstMs: 0, physicsMs: 0, calls: 0, triangles: 0, tier: '', scale: 1 };
const S = DATA.stand, cb = S.cartBox, boxZ = (cb.z[0] + cb.z[1]) / 2;

// ---------------------------------------------------------------- quality tiers
let tierName = startTier;
const targetMs = coarse ? 1000 / 30 : 1000 / 60, minScale = coarse ? 0.6 : 0.75;
let tier = TIERS[tierName], scale = 1;

const canvas = $('view');
let renderer;
try { renderer = new WebGLRenderer({ canvas, antialias: tier.aa, powerPreference: 'high-performance' }); }
catch (e) { $('load').innerHTML = '<b>Ground Control needs WebGL.</b><span>This browser or device could not start it.</span>'; throw e; }
renderer.shadowMap.type = PCFSoftShadowMap; renderer.toneMapping = ACESFilmicToneMapping; renderer.info.autoReset = false;
let post = null;
const scene = new Scene(); scene.background = new Color(0xe9d9bd); scene.fog = new Fog(0xe9d9bd, 500, tier.far);
const camera = new PerspectiveCamera(62, 1, 0.1, tier.far);
const hemi = new HemisphereLight(0xfff1dc, 0x8c8a80, 1); scene.add(hemi);
const sun = new DirectionalLight(0xffd9a8, 2.4); scene.add(sun, sun.target);
const sky = createSky(renderer, scene, sun, hemi, DATA.stand.masts, [68, 2.7, -321]), sunDir = sky.dir;
let timeName = TIMES[params.get('time')] ? params.get('time') : 'day';

function applyQuality() {
  tier = TIERS[tierName]; metrics.tier = tierName; metrics.scale = scale;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, tier.ratio) * scale); renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.far = tier.far; camera.updateProjectionMatrix(); scene.fog.far = tier.far;
  renderer.shadowMap.enabled = !!tier.shadow; sun.castShadow = !!tier.shadow;
  if (tier.shadow) { sun.shadow.mapSize.set(tier.shadow, tier.shadow); const c = sun.shadow.camera; c.left = c.bottom = -70; c.right = c.top = 70; c.near = 1; c.far = 400; c.updateProjectionMatrix(); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
  if (post) post.resize();
}
addEventListener('resize', applyQuality);

// ---------------------------------------------------------------- world, player, tractor, carts, mission
const world = buildCritical(scene), solids = world.solids; metrics.chunks.critical = world.triangles;
const player = { x: 70, z: -322, yaw: 0, face: 0, driving: false };            // yaw: camera heading, clockwise from north
const body = rigMesh(), vest = body.userData.vest; scene.add(body);
const car = newVehicle(S.bay[0], S.bay[1], Math.PI);                                 // T-07 in bay B2, facing the road
const carts = S.dock.carts.map(c => newCart(c[0], c[1], Math.PI / 2));               // on the dock, drawbars pointing east
const mission = createMission(DATA), snapshot = { player, car, carts };
let photo = null, pitch = -0.12, camMode = 0, chaseYaw = Math.PI, doorMsg = '', tabletOpen = false, orbit = 0;
const input = createInput(canvas, $('touch'));
if (input.touch) document.body.classList.add('touch');

// markers: a beacon over the current target, diamonds on the tractor check points, the charger cable
const gold = new MeshBasicMaterial({ color: 0xf2c230, transparent: true, opacity: 0.55, depthWrite: false });
const beacon = new Group(); { const col = new Mesh(new CylinderGeometry(0.07, 0.07, 9, 6), gold); col.position.y = 5.2; const ring = new Mesh(new CylinderGeometry(0.75, 0.75, 0.04, 20, 1, true), gold); ring.position.y = 0.05; const tip = new Mesh(new OctahedronGeometry(0.32), gold); tip.position.y = 2.5; beacon.add(col, ring, tip); beacon.userData.tip = tip; scene.add(beacon); }
const diamonds = [0, 1, 2, 3].map(() => { const d = new Mesh(new OctahedronGeometry(0.16), new MeshBasicMaterial({ color: 0xf2c230 })); scene.add(d); return d; });
const cable = new Mesh(new BoxGeometry(0.06, 0.06, 1), new MeshLambertMaterial({ color: 0x2f9d57 })); scene.add(cable);

const camPos = new Vector3(), camAim = new Vector3();
let chaseT = 1, people = null, standCrew = null; const grip = [new Vector3(), new Vector3(), new Vector3()], SEAT_Y = 0.3;

// ---------------------------------------------------------------- motion: crew rig, wheels, body rock, beacon
const anim = { seat: 0, px: player.x, pz: player.z, face: 0, vPrev: 0, pitch: 0, pitchV: 0, lean: 0, brace: 0, cart: carts.map(c => ({ x: c.x, z: c.z, pitch: 0, pitchV: 0, a: 0 })), time: 0, stand: null };
function animate(dt) {
  dt = Math.min(0.05, Math.max(1e-4, dt)); anim.time += dt;
  const T = world.tractor, tu = T.userData, f = [Math.sin(car.heading), -Math.cos(car.heading)];
  T.position.set(car.x, 0, car.z); T.rotation.y = -car.heading;
  // wheels roll with the ground they cover and the front pair steers
  for (const w of tu.wheels) { w.spin.rotation.x -= car.v * dt / w.r; if (w.front) w.steer.rotation.y = -car.steer; }
  tu.hand.rotation.y = -car.steer * 2.2; tu.beacon.visible = player.driving && Math.abs(car.v) > 0.05 ? anim.time * 1.6 % 1 < 0.5 : true;
  // the body rocks on its springs under drive and braking; each cart answers a little later than the one ahead
  const acc = Math.max(-8, Math.min(8, (car.v - anim.vPrev) / dt)); anim.vPrev = car.v;
  const spring = (o, target, k = 90, d = 11) => { o.pitchV += ((target - o.pitch) * k - o.pitchV * d) * dt; o.pitch += o.pitchV * dt; };
  spring(anim, acc * 0.006); tu.body.rotation.x = anim.pitch;
  const latAcc = car.v * car.v * Math.tan(car.steer) / 1.9; anim.lean += (Math.max(-1, Math.min(1, latAcc / 3)) - anim.lean) * Math.min(1, dt * 6); anim.brace += (Math.max(0, Math.min(1, -acc * Math.sign(car.v || 1) / 4)) - anim.brace) * Math.min(1, dt * 6);
  carts.forEach((c, i) => { const m = world.carts[i], a = anim.cart[i], cf = [Math.sin(c.heading), -Math.cos(c.heading)], moved = (c.x - a.x) * cf[0] + (c.z - a.z) * cf[1]; a.x = c.x; a.z = c.z;
    m.position.set(c.x, 0, c.z); m.rotation.y = -c.heading; for (const w of m.userData.wheels) w.spin.rotation.x -= moved / w.r;
    a.a += ((mission.coupled ? acc : 0) - a.a) * Math.min(1, dt / (0.09 * (i + 1))); spring(a, a.a * 0.009, 70, 7); m.userData.body.rotation.x = a.pitch; });
  // the crew member: walk and run cycle from distance covered, a blended move on to and off the seat
  anim.seat += ((player.driving ? 1 : 0) - anim.seat) * Math.min(1, dt * 7); const e = anim.seat * anim.seat * (3 - 2 * anim.seat);
  const moved = player.driving ? 0 : Math.hypot(player.x - anim.px, player.z - anim.pz); if (!player.driving) { anim.px = player.x; anim.pz = player.z; anim.face = player.face; }
  const sx = car.x - f[0] * 0.42, sz = car.z - f[1] * 0.42;
  body.position.set(anim.px + (sx - anim.px) * e, e * -0.02, anim.pz + (sz - anim.pz) * e);
  let dh = -car.heading - -anim.face; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); body.rotation.y = -anim.face + dh * e;
  poseRig(body, { moved: moved > 1 ? 0 : moved, run: input.run ? 1 : 0, seat: e, lean: anim.lean, brace: anim.brace, steer: car.steer / 0.76, time: anim.time, dt });
  if (people) { // real people, once streamed: the built rig above still supplies position, facing and visibility
    const h = people.hero, hand = world.tractor.userData.hand; h.root.position.set(body.position.x + f[0] * 0.1 * e, e * SEAT_Y, body.position.z + f[1] * 0.1 * e); h.root.rotation.y = body.rotation.y + Math.PI; h.vest.value = mission.kit ? 1 : 0;
    let hands = null; if (e > 0.02) { hand.updateWorldMatrix(true, false); hands = [grip[0].set(0.16, 0.05, 0.03).applyMatrix4(hand.matrixWorld), grip[1].set(-0.16, 0.05, 0.03).applyMatrix4(hand.matrixWorld), grip[2].set(0, -1, 0)]; }
    h.move(dt, moved > 1 ? 0 : moved, e, hands); people.crew.forEach((p, i) => p.wait(dt, i));
  }
  if (anim.stand) anim.stand(anim.time, dt);
}
// How far a camera can pull back from (ax, ay, az) toward (bx, by, bz) before it would sit inside a wall, the dock
// canopy, a ceiling or a parked vehicle: 0..1 of the way.
const inBoxOf = (o, x, z, halfW, halfL) => { const dx = x - o.x, dz = z - o.z, f0 = Math.sin(o.heading), f1 = -Math.cos(o.heading); return Math.abs(dx * f0 + dz * f1) < halfL && Math.abs(-dx * f1 + dz * f0) < halfW; };
function clearTo(ax, ay, az, bx, by, bz, vehicles) {
  const hit = (b, x, y, z) => !b.off && x > b.x0 - 0.3 && x < b.x1 + 0.3 && z > b.z0 - 0.3 && z < b.z1 + 0.3 && y > b.y0 - 0.15 && y < b.y1 + 0.3;
  for (let i = 1; i <= 20; i++) { const k = i / 20, x = ax + (bx - ax) * k, y = Math.max(0.3, ay + (by - ay) * k), z = az + (bz - az) * k;
    if (solids.some(b => hit(b, x, y, z)) || world.blockers.some(b => hit(b, x, y, z)) || (vehicles && ((y < 2.25 && inBoxOf(car, x, z, 1.0, 1.95)) || (y < 2.1 && carts.some(c => inBoxOf(c, x, z, 0.95, 1.75)))))) return (i - 1) / 20; }
  return 1;
}
const inRoom = (x, z) => x > ROOM.x0 && x < ROOM.x1 && z > ROOM.z0 && z < ROOM.z1;
const inBounds = c => !(c.x < BOUNDS.x0 + 2 || c.x > BOUNDS.x1 - 2 || c.z < BOUNDS.z0 + 2 || c.z > S.facadeZ + 6);

function step(dt) {
  const events = [];
  if (player.driving) {
    const e = driveStep(car, carts, mission.coupled, window.__gc.pilot ? window.__gc.pilot() : { throttle: input.moveY, steer: input.moveX, brake: input.brake }, solids, inBounds, dt); if (e) events.push(e);
    player.x = car.x; player.z = car.z;
  } else {
    const l = Math.hypot(input.moveX, input.moveY);
    if (l > 0.05) {
      const sp = (input.run ? 3.6 : 1.6) * Math.min(1, l), fx = Math.sin(player.yaw), fz = -Math.cos(player.yaw);
      const mx = (fx * input.moveY - fz * input.moveX) / l, mz = (fz * input.moveY + fx * input.moveX) / l;
      player.x += mx * sp * dt; player.z += mz * sp * dt; player.face = Math.atan2(mx, -mz);
    }
    for (const c of [...vehicleCircles(car), ...carts.flatMap(cartCircles)]) { const dx = player.x - c[0], dz = player.z - c[1], d = Math.hypot(dx, dz), r = 0.35 + TRACTOR.width / 2; if (d < r && d > 1e-6) { player.x = c[0] + dx / d * r; player.z = c[1] + dz / d * r; } }
    pushOut(player, 0.35, solids);
    player.x = Math.max(BOUNDS.x0, Math.min(BOUNDS.x1, player.x)); player.z = Math.max(BOUNDS.z0, Math.min(BOUNDS.z1 - 0.4, player.z));
  }
  mission.update(snapshot, dt, events);
  world.door.target = standReady && mission.kit ? 1 : 0; world.door.solid.off = world.door.target === 1;
  world.door.open += Math.max(-dt * 1.2, Math.min(dt * 1.2, world.door.target - world.door.open));
}

function use() {
  const a = mission.action(snapshot);
  if (a) { if (a.act() === 'couple') couple(car, carts); return; }
  if (player.driving) {
    if (Math.abs(car.v) > 0.3) return;
    const rx = Math.cos(car.heading), rz = Math.sin(car.heading);
    for (const k of [-1, 1]) { const x = car.x + rx * k * 1.35, z = car.z + rz * k * 1.35; if (!overlaps(x, z, 0.35, solids)) { player.x = x; player.z = z; anim.px = x; anim.pz = z; anim.face = car.heading; player.driving = false; player.yaw = car.heading; car.v = 0; camMode = 0; return; } }
  } else if (Math.hypot(player.x - car.x, player.z - car.z) < 2.4) {
    if (!mission.canSit()) { mission.note = 'Finish the walk-round and unplug the charger first.'; mission.noteFor = 3; return; }
    player.driving = true; chaseYaw = car.heading; camMode = 0; pitch = -0.12;
  }
}

const nearBox = () => Math.hypot(car.x - cb.centre, car.z - boxZ) < 20;
function updateCamera(dt, look) {
  
  if (!player.driving || camMode === 1) { player.yaw += look[0] * 0.0024; pitch = Math.max(-1.1, Math.min(0.7, pitch - look[1] * 0.002)); }
  body.visible = player.driving ? camMode !== 1 : camMode === 0; vest.visible = mission.kit;
  if (mission.done) { // C5 stand establishing: slow orbit that shows aircraft, bridge and facade together
    orbit += dt * 0.12; const [nx, nz] = DATA.gate.nose; camera.fov = 50; camera.up.set(0, 1, 0);
    camPos.set(nx + Math.sin(orbit - 0.9) * 62, 9, nz - 14 - Math.cos(orbit - 0.9) * 62); camAim.set(nx, 3, nz - 14);
    body.visible = true;
  } else if (player.driving) {
    const fx = Math.sin(car.heading), fz = -Math.cos(car.heading);
    if (camMode === 2 && !nearBox()) camMode = 0;
    if (camMode === 0) { // C2 tractor chase: pulls back and up with the train on, so every cart stays in frame
      let d = car.heading - chaseYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); chaseYaw += d * Math.min(1, dt * 3.2);
      const tow = mission.coupled ? 1 : 0, back = 7 + Math.abs(car.v) * 0.25 + tow * 2 + Math.abs(d) * tow * 6; camera.fov = 68;
      camPos.set(car.x - Math.sin(chaseYaw) * back, 3.2 + tow * 2.6, car.z + Math.cos(chaseYaw) * back); camAim.set(car.x + fx * (2 - tow * 3), 1.1, car.z + fz * (2 - tow * 3)); camera.up.set(0, 1, 0);
      // under the dock canopy or a ceiling the camera drops below it instead of pushing into the tractor's roof
      for (const k of [1, 0.66, 0.33]) { const x = car.x + (camPos.x - car.x) * k, z = car.z + (camPos.z - car.z) * k; for (const b of world.blockers) if (x > b.x0 - 0.4 && x < b.x1 + 0.4 && z > b.z0 - 0.4 && z < b.z1 + 0.4) camPos.y = Math.min(camPos.y, b.y0 - 0.7); }
      const want = Math.max(0.5, clearTo(car.x, 2.5, car.z, camPos.x, camPos.y, camPos.z, false)); chaseT = want < chaseT ? want : chaseT + (want - chaseT) * Math.min(1, dt * 2.5);
      camPos.set(car.x + (camPos.x - car.x) * chaseT, 2.5 + (camPos.y - 2.5) * chaseT, car.z + (camPos.z - car.z) * chaseT);
    } else if (camMode === 1) { // C3 seat view
      if (!updateCamera.seat) { player.yaw = car.heading; pitch = -0.05; updateCamera.seat = true; }
      camera.fov = 78; camPos.set(car.x - fx * 0.5, 1.45, car.z - fz * 0.5); const y = player.yaw; camAim.set(camPos.x + Math.sin(y) * Math.cos(pitch), 1.45 + Math.sin(pitch), camPos.z - Math.cos(y) * Math.cos(pitch)); camera.up.set(0, 1, 0);
    } else { // C4 parking overhead, north up
      camera.fov = 40; camPos.set(cb.centre, 30, boxZ - 2); camAim.set(cb.centre, 0, boxZ - 2); camera.up.set(0, 0, -1);
    }
    if (camMode !== 1) updateCamera.seat = false;
  } else {
    const fx = Math.sin(player.yaw), fz = -Math.cos(player.yaw), rx = -fz, rz = fx; camera.fov = 62; camera.up.set(0, 1, 0);
    const hx = player.x, hy = 1.62, hz = player.z;
    if (camMode === 1) { camPos.set(hx, hy, hz); }
    else { // C1 shoulder follow, pulled in when a wall is in the way
      const tx = -fx * 2.4 * Math.cos(pitch) + rx * 0.7, ty = 0.12 - Math.sin(pitch) * 2.4, tz = -fz * 2.4 * Math.cos(pitch) + rz * 0.7, t = clearTo(hx, hy, hz, hx + tx, hy + ty, hz + tz, true);
      body.visible = t > 0.2; camPos.set(hx + tx * t, Math.max(0.3, hy + ty * t), hz + tz * t);
    }
    camAim.set(camPos.x + fx * Math.cos(pitch) * 10, camPos.y + Math.sin(pitch) * 10, camPos.z + fz * Math.cos(pitch) * 10);
  }
  if (photo) { camPos.set(photo[0], photo[1], photo[2]); camAim.set(photo[3], photo[4], photo[5]); camera.fov = photo[6] || 50; camera.up.set(0, 1, 0); body.visible = true; }
  camera.position.copy(camPos); camera.lookAt(camAim); camera.updateProjectionMatrix();
  animate(dt);
  world.door.leaf.rotation.y = world.door.open * 1.75;
  // markers
  const t = mission.target(snapshot), time = performance.now() / 1000;
  beacon.visible = !!t; if (t) { beacon.position.set(t.x, 0, t.z); beacon.userData.tip.position.y = 2.5 + Math.sin(time * 3) * 0.2; beacon.userData.tip.rotation.y = time; }
  const pts = mission.step === 3 ? mission.checkPoints(car) : [];
  diamonds.forEach((d, i) => { const p = pts[i]; d.visible = !!p && !p.done; if (p) { d.position.set(p.x, 1.15 + Math.sin(time * 3 + i) * 0.06, p.z); d.rotation.y = time * 1.5; } });
  cable.visible = !mission.unplugged;
  if (cable.visible) { const h = hitchPoint(car), c = mission.chargerAt, dx = c[0] - h[0], dz = c[1] - h[1], l = Math.hypot(dx, dz); cable.position.set((h[0] + c[0]) / 2, 0.8, (h[1] + c[1]) / 2); cable.scale.z = l; cable.rotation.y = Math.atan2(dx, dz); }
  if (tier.shadow) { const fx = player.x, fz = player.z; sun.target.position.set(fx, 0, fz); sun.position.set(fx + sunDir.x * 200, sunDir.y * 200, fz + sunDir.z * 200); }
  else sun.position.copy(sunDir).multiplyScalar(200);
}

// ---------------------------------------------------------------- heads-up display
const hud = { prompt: $('prompt'), pos: $('pos'), dial: $('dial'), speed: $('speed'), limit: $('limit'), cam: $('cam'), dbg: $('dbg'), task: $('task'), assist: $('assist'), tablet: $('tablet'), result: $('result'), map: $('map') };
let dbgOpen = params.get('debug') === '1', lastPrompt = null, lastTask = '', shownResult = false;
const fmt = n => (n < 0 ? '\u2212' : '+') + Math.abs(n).toFixed(1), kb = n => (n / 1024).toFixed(0) + ' KB', signed = (n, d = 2) => (n < 0 ? '\u2212' : '+') + Math.abs(n).toFixed(d);
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, key = input.touch ? 'Use' : 'E';
function limitAt(z) { return z > S.roadZ[0] && z < S.roadZ[1] ? RULES.roadLimit : RULES.standLimit; }

function promptText() {
  if (mission.done || mission.failed) return '';
  if (mission.noteFor > 0 && mission.note) return mission.note;
  const a = mission.action(snapshot); if (a) return `${key}: ${a.label}`;
  if (player.driving) {
    if (mission.step === 4) { const c = mission.canCouple(snapshot); if (c.reach < 8) return c.angle > RULES.coupleAngle ? 'Too sharp an angle to the drawbar. Straighten up.' : `Reverse to the drawbar: ${c.reach.toFixed(1)} m`; }
    return Math.abs(car.v) < 0.3 && mission.step < 5 ? `${key}: step off the tractor` : '';
  }
  if (Math.hypot(player.x - car.x, player.z - car.z) < 2.4 && mission.step >= 3) return mission.canSit() ? `${key}: take the seat of tractor T-07` : '';
  if (Math.abs(player.x - 70) < 1.6 && Math.abs(player.z - S.facadeZ) < 2.2 && world.door.target === 0) return mission.kit ? doorMsg : 'Take your kit from the charging dock first.';
  return '';
}

function drawMap() {
  const c = hud.map, g = c.getContext('2d'), x0 = S.detail.x[0], z0 = S.detail.z[0], k = c.width / (S.detail.x[1] - x0), X = x => (x - x0) * k, Z = z => (z - z0) * k;
  const rect = (a, b, c2, d, fill) => { g.fillStyle = fill; g.fillRect(X(a), Z(b), (c2 - a) * k, (d - b) * k); }, line = (pts, col, w = 1, dash = []) => { g.strokeStyle = col; g.lineWidth = w; g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Z(p[1])) : g.moveTo(X(p[0]), Z(p[1]))); g.stroke(); };
  rect(x0, z0, S.detail.x[1], -306, '#c9cac4'); rect(x0, S.roadZ[0], S.detail.x[1], S.roadZ[1], '#62676c'); rect(x0, S.facadeZ, S.detail.x[1], -306, '#e8e5db'); rect(ROOM.x0, ROOM.z0, ROOM.x1, ROOM.z1, '#f4f1e6'); rect(S.dock.x[0], S.dock.z[0], S.dock.x[1], S.dock.z[1], '#bdbeb8');
  for (let z = -339.5; z < -332.5; z += 1) rect(68, z, 72, z + 0.5, '#fff');
  line([[119, -396], [161, -396], [161, -346], [119, -346], [119, -396]], '#d8402f', 1); line([[S.lane[0], -340], [S.lane[0], -394]], '#fff', 1, [3, 2]); line([[S.lane[1], -340], [S.lane[1], -388]], '#fff', 1, [3, 2]);
  rect(cb.x[0], cb.z[0], cb.x[1], cb.z[1], 'rgba(255,255,255,.55)'); line([[cb.x[0] - 1, mission.stopZ], [cb.x[1] + 1, mission.stopZ]], '#f2c230', 2); line([[cb.x[0] - 2, mission.wingZ], [cb.x[1] + 2, mission.wingZ]], '#d8402f', 2);
  const [nx, nz] = DATA.gate.nose; g.fillStyle = '#fff'; g.strokeStyle = '#59636a'; g.lineWidth = 1; g.setLineDash([]); g.beginPath();
  for (const [dx, t] of [[0, 0], [1.95, 5], [1.95, 14.2], [17.7, 24], [6.5, 22.4], [1.95, 22.8], [1.95, 33], [6.2, 38.3], [0.3, 38.6], [-0.3, 38.6], [-6.2, 38.3], [-1.95, 33], [-1.95, 22.8], [-6.5, 22.4], [-17.7, 24], [-1.95, 14.2], [-1.95, 5]]) g.lineTo(X(nx + dx), Z(nz - t)); g.closePath(); g.fill(); g.stroke();
  const walk = DATA.mission.walk, tow = DATA.mission.tow.map(p => [p[0], p[1]]); line(walk, '#d6247a', 1.5, [2, 2]); line(tow, '#d6247a', 1.5, [5, 3]);
  const veh = (o, l, w, col) => { g.save(); g.translate(X(o.x), Z(o.z)); g.rotate(o.heading); g.fillStyle = col; g.fillRect(-w * k / 2, -l * k / 2, w * k, l * k); g.restore(); };
  carts.forEach(o => veh(o, 3, 1.5, '#0f7c82')); veh(car, 3.2, 1.5, '#12303a');
  const t = mission.target(snapshot); if (t) { g.strokeStyle = '#f2c230'; g.lineWidth = 2.5; g.beginPath(); g.arc(X(t.x), Z(t.z), 6, 0, 7); g.stroke(); }
  g.fillStyle = '#ff7a1a'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(X(player.x), Z(player.z), 4, 0, 7); g.fill(); g.stroke();
}

function drawHud() {
  const text = promptText(); if (text !== lastPrompt) { lastPrompt = text; hud.prompt.textContent = text; hud.prompt.hidden = !text; }
  const px = player.driving ? car.x : player.x, pz = player.driving ? car.z : player.z; hud.pos.textContent = `X ${fmt(px)}  Z ${fmt(pz)}`;
  hud.dial.hidden = !player.driving || mission.done;
  if (player.driving) { const kmh = Math.abs(car.v) * 3.6, lim = limitAt(car.z); hud.speed.textContent = kmh.toFixed(0); hud.limit.textContent = lim; hud.dial.classList.toggle('over', kmh > lim + 1.5); }
  hud.cam.textContent = TIMES[timeName].label + ' · ' + (mission.done ? 'C5 Stand establishing' : player.driving ? ['C2 Tractor chase', 'C3 Seat view', 'C4 Parking overhead'][camMode] : ['C1 Shoulder follow', 'First person'][camMode]);
  const s = STEPS[mission.step - 1], task = mission.done ? 'Mission complete' : mission.failed ? 'Attempt ended' : `<b>${mission.step}/8</b> ${s.t}<span>${s.hint}</span><em>${clock(mission.time)} · par ${clock(RULES.par)}</em>`;
  if (task !== lastTask) { lastTask = task; hud.task.innerHTML = task; }
  // parking assist: distance to the stop line, side offset and angle
  const assist = player.driving && mission.step >= 7 && !mission.done && !mission.failed && nearBox(); hud.assist.hidden = !assist;
  if (assist) { const r = mission.reading(car), ok = (v, lim) => Math.abs(v) <= lim ? 'ok' : 'bad';
    hud.assist.innerHTML = `<span class="${ok(r.stop, RULES.stop)}">Stop line <b>${signed(r.stop)} m</b></span><span class="${ok(r.side, RULES.side)}">Side <b>${signed(r.side)} m</b></span><span class="${ok(r.angle, RULES.angle)}">Angle <b>${r.angle.toFixed(1)}°</b></span><i>${mission.inTolerance(r) ? 'Inside tolerance. Stop and press ' + key + '.' : r.stop < -RULES.stop ? 'Roll forward to the yellow line.' : r.stop > RULES.stop ? 'Past the line. Reverse a little.' : 'Straighten up inside the box.'}</i>`; }
  hud.tablet.hidden = !tabletOpen;
  if (tabletOpen) { $('steps').innerHTML = STEPS.map((q, i) => `<li class="${i + 1 < mission.step || mission.done ? 'done' : i + 1 === mission.step ? 'now' : ''}"><b>${i + 1}</b><span><strong>${q.t}</strong>${q.hint}</span></li>`).join('');
    $('fines').innerHTML = `Time ${clock(mission.time)} of ${clock(RULES.par)} par` + (mission.penalties.length ? ' · ' + mission.penalties.map(p => `${p.why} \u2212${p.points}`).join(' · ') : ' · no penalties so far'); drawMap(); }
  if ((mission.done || mission.failed) && !shownResult) { shownResult = true; tabletOpen = false; hud.tablet.hidden = true; const r = mission.result;
    hud.result.innerHTML = r ? `<h2>Mission 01 complete</h2><p class="grade">${r.grade}<span>${r.total} of 100</span></p>
<dl><dt>Time</dt><dd>${clock(r.time)} · par ${clock(RULES.par)}</dd><dt>Stop line</dt><dd>${signed(r.reading.stop)} m · limit ±${RULES.stop.toFixed(2)}</dd><dt>Side offset</dt><dd>${signed(r.reading.side)} m · limit ±${RULES.side.toFixed(2)}</dd><dt>Angle</dt><dd>${r.reading.angle.toFixed(1)}° · limit ${RULES.angle}°</dd>
${r.penalties.map(p => `<dt>${p.why}${p.count > 1 ? ' ×' + p.count : ''}</dt><dd>\u2212${p.points}</dd>`).join('') || '<dt>Penalties</dt><dd>none</dd>'}</dl><button type="button" id="again">Run it again</button><small>Scoring rules are invented for this game. They are not real airport procedure.</small>`
      : `<h2>Attempt ended</h2><p>${mission.failed}</p><button type="button" id="again">Start again</button><small>Scoring rules are invented for this game. They are not real airport procedure.</small>`;
    hud.result.hidden = false; $('again').addEventListener('click', () => location.reload()); if (document.pointerLockElement) document.exitPointerLock(); }
  if (dbgOpen) {
    const ok = (v, max) => `<i class="${v <= max ? 'ok' : 'bad'}">${v <= max ? 'within' : 'over'}</i>`;
    hud.dbg.innerHTML = `<b>Debug · Phase 03 art pass 1</b>
<span>Frame rate</span><span>${metrics.fps.toFixed(0)} fps · ${metrics.frameMs.toFixed(1)} ms avg · ${metrics.worstMs.toFixed(0)} ms worst</span>
<span>Target</span><span>${(1000 / targetMs).toFixed(0)} fps ${ok(metrics.frameMs, targetMs * 1.08)}${Math.abs(metrics.frameMs - 33.3) < 0.6 && metrics.worstMs < 40 ? ' · display capped at 30' : ''}</span>
<span>Physics</span><span>${metrics.physicsMs.toFixed(2)} ms per frame ${ok(metrics.physicsMs, 1)}</span>
<span>Tier</span><span>${tierName} · render scale ${scale.toFixed(2)} · ${renderer.domElement.width}×${renderer.domElement.height}</span>
<span>Draw calls</span><span>${metrics.calls} ${ok(metrics.calls, coarse ? 120 : 250)}</span>
<span>Triangles</span><span>${metrics.triangles.toLocaleString('en')} ${ok(metrics.triangles, coarse ? 350000 : 1200000)}</span>
<span>Time to control</span><span>${(metrics.control / 1000).toFixed(2)} s ${ok(metrics.control, 5000)}</span>
<span>Critical transfer</span><span>${metrics.bytesKnown ? `${kb(metrics.criticalBytes)} ${ok(metrics.criticalBytes, 5 * 1048576)}` : 'not reported by this viewer'}</span>
<span>Streamed after</span><span>${metrics.bytesKnown ? kb(metrics.streamedBytes) + ' · ' : ''}${Object.keys(metrics.chunks).join(', ')}</span>
<em>First art pass, built in code with no texture or model files yet.</em>`;
  }
  hud.dbg.hidden = !dbgOpen;
}
$('dbg-toggle').addEventListener('click', () => { dbgOpen = !dbgOpen; drawHud(); });
$('tab-toggle').addEventListener('click', () => { tabletOpen = !tabletOpen; drawHud(); });
const nextTime = () => { timeName = ORDER[(ORDER.indexOf(timeName) + 1) % ORDER.length]; sky.set(timeName); drawHud(); };
$('time-toggle').addEventListener('click', nextTime);

function measureBytes() {
  let crit = 0, later = 0, n = 0, unknown = 0;
  for (const e of [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]) {
    if (e.entryType === 'resource' && !/\.(js|webp|glb|hdr)(\?|$)/.test(e.name) && !e.name.startsWith(location.origin)) continue; // fonts and other off-site files are not game payload
    const size = e.transferSize || e.encodedBodySize || 0; n++; if (!size) unknown++;
    if (e.responseEnd <= metrics.control + 1) crit += size; else later += size;
  }
  // Some hosts serve the scripts from another origin and hide their sizes. Say so instead of showing a wrong total.
  metrics.bytesKnown = unknown === 0 && n >= 4; metrics.criticalBytes = crit; metrics.streamedBytes = later; metrics.requests = n;
}

// ---------------------------------------------------------------- streaming after control
let standReady = false;
async function stream() {
  const wait = +params.get('stream') || 0; // ?stream=3000 holds the stand back to show the crew room airlock
  doorMsg = 'Stand A01 is loading. The door opens when it is ready.';
  if (wait) await new Promise(r => setTimeout(r, wait));
  try {
    const stand = await import('./stream-stand.js'); const built = stand.build(scene, solids); metrics.chunks.stand = built.triangles; anim.stand = built.update; standCrew = built.crew; standReady = true; doorMsg = '';
    const far = await import('./stream-far.js'); metrics.chunks.far = far.build(scene).triangles;
    sky.start().then(() => { metrics.chunks.sky = 1; setTimeout(measureBytes, 300); }, e => console.warn('Sky photograph did not load; the painted sky stays.', e));
    if (TIERS[startTier].post && params.get('post') !== '0') import('./stream-post.js').then(m => { post = m.create(renderer, scene, camera, TIERS[startTier].post); metrics.chunks.post = TIERS[startTier].post; }, e => console.warn('Finishing passes did not load; the plain picture stays.', e));
    import('./stream-people.js').then(m => m.load()).then(p => {
      const spots = standCrew || []; p.crew.forEach((c, i) => { const s = spots[i]; if (!s) return; c.root.position.copy(s.position); c.root.rotation.y = s.rotation.y + Math.PI; s.visible = false; scene.add(c.root); });
      body.traverse(m => { if (m.isMesh) m.layers.set(1); }); scene.add(p.hero.root); people = p; metrics.chunks.people = p.triangles; setTimeout(measureBytes, 300);
    }, e => console.warn('People did not load; the built figures stay.', e));
    loadSurfaces(renderer).then(n => { metrics.chunks.scans = n; setTimeout(measureBytes, 300); }, e => console.warn('Scanned surfaces did not load; the built-in grain stays.', e));
  } catch (e) { doorMsg = 'The stand could not load. Check the connection and reload.'; console.error(e); }
  setTimeout(measureBytes, 300);
}

// Development aid: put the mission at the start of a step.  ?step=4  or  __gc.jump(4)
function jump(n) {
  n = Math.max(1, Math.min(8, n | 0)); if (n >= 2) mission.kit = true; if (n >= 2) { player.x = 70; player.z = -331.5; mission.timing = true; }
  if (n >= 3) { player.x = S.bay[0] + 1.6; player.z = S.bay[1] + 3; }
  if (n >= 4) { ['tyres', 'pin', 'charge', 'beacon'].forEach(c => mission.checks.add(c)); mission.unplugged = true; player.driving = true; chaseYaw = car.heading; }
  if (n >= 5) { Object.assign(car, { x: 93.7, z: -329.7, heading: Math.PI / 6, v: 0, steer: 0 }); mission.coupled = true; couple(car, carts); }
  const line = (x, z, h) => { Object.assign(car, { x, z, heading: h, v: 0, steer: 0 }); const f = [Math.sin(h), -Math.cos(h)]; carts.forEach((c, i) => Object.assign(c, { x: x - f[0] * (4 + i * 3.9), z: z - f[1] * (4 + i * 3.9), heading: h, link: 2.2 })); chaseYaw = h; };
  if (n === 6) line(113.25, -343, 0); if (n === 7) line(113.25, -392.2, 0); if (n === 8) line(cb.centre, -390, Math.PI);
  mission.step = n; player.x = player.driving ? car.x : player.x; player.z = player.driving ? car.z : player.z;
}

// ---------------------------------------------------------------- loop
let last = 0, acc = 0, frames = 0, sum = 0, worst = 0, phys = 0, windowStart = 0, slowFor = 0, fastFor = 0, started = false;
function frame(now) {
  requestAnimationFrame(frame);
  const dtMs = Math.min(100, now - (last || now)); last = now;
  const look = input.read();
  if (started) {
    if (input.pressed('KeyE')) use();
    if (input.pressed('KeyC')) camMode = (camMode + 1) % (player.driving ? (nearBox() ? 3 : 2) : 2);
    if (input.pressed('Backquote') || input.pressed('F3')) dbgOpen = !dbgOpen;
    if (input.pressed('Tab') || input.pressed('KeyT')) tabletOpen = !tabletOpen;
    if (input.pressed('KeyL')) nextTime();
    const t0 = performance.now();
    acc += dtMs / 1000; let n = 0; while (acc >= STEP && n++ < 24) { step(STEP); acc -= STEP; } if (n >= 24) acc = 0;
    phys += performance.now() - t0;
  }
  updateCamera(dtMs / 1000, started ? look : [0, 0]);
  if (people) people.hero.root.visible = body.visible;
  renderer.info.reset(); if (post && tier.post) post.render(anim.time); else renderer.render(scene, camera);
  metrics.calls = renderer.info.render.calls; metrics.triangles = renderer.info.render.triangles;
  if (!started) { // the first rendered frame hands over control
    metrics.firstFrame = performance.now(); started = true; metrics.control = performance.now(); measureBytes();
    $('load').classList.add('gone'); document.body.classList.add('live'); windowStart = now; stream(); if (params.get('step')) jump(+params.get('step')); return;
  }
  frames++; sum += dtMs; worst = Math.max(worst, dtMs);
  if (now - windowStart >= 500) {
    metrics.frameMs = sum / frames; metrics.fps = 1000 / metrics.frameMs; metrics.worstMs = worst; metrics.physicsMs = phys / frames; frames = 0; sum = 0; worst = 0; phys = 0; windowStart = now;
    // adaptive detail: resolution first, then shadows, then the tier
    if (!params.get('q') || params.get('adapt') === '1') {
      if (metrics.frameMs > targetMs * 1.18) { slowFor++; fastFor = 0; } else if (metrics.frameMs < targetMs * 0.8) { fastFor++; slowFor = 0; } else slowFor = fastFor = 0;
      if (slowFor >= 4) { slowFor = 0; if (scale > minScale + 0.01) scale = Math.max(minScale, scale - 0.1); else if (tierName === 'high') tierName = 'medium'; else if (tierName === 'medium') tierName = 'low'; applyQuality(); }
      if (fastFor >= 10 && scale < 1) { fastFor = 0; scale = Math.min(1, scale + 0.1); applyQuality(); }
    }
    drawHud();
  } else if (frames % 6 === 0) drawHud();
}

applyQuality(); sky.set(timeName);
window.__gc = { sky, photo: (...v) => { photo = v.length ? v : null; }, setTime: n => { timeName = n; sky.set(n); }, metrics, player, car, carts, mission, world, solids, DATA, jump, input, get camMode() { return camMode; }, get tier() { return tierName; }, get standReady() { return standReady; } };
requestAnimationFrame(frame);
