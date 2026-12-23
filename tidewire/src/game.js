// Tidewire — Chapter One: "Dead Air". Main game: vehicles, people, traffic, patrol, mission, HUD.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { buildWorld, POI, rng32 } from './world.js';
import { loadAssets } from './assets.js';
import { Audio } from './audio.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
const params = new URLSearchParams(location.search);
const coarse = matchMedia('(pointer: coarse)').matches;
if (coarse) document.body.classList.add('touch');
const low = params.get('low') ? params.get('low') !== '0' : coarse;

async function main() {
// ---------------------------------------------------------------- renderer
const canvas = $('tw-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, low ? 1.5 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const noShadow = params.get('shadow') === '0';
renderer.shadowMap.enabled = !noShadow; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, 1, 0.4, 9000);
camera.position.set(-60, 16, 262);

const startBtn = $('btn-start'), startLabel = startBtn.textContent;
startBtn.disabled = true; startBtn.textContent = 'Loading 0%';
const A = await loadAssets(renderer, (f) => { startBtn.textContent = 'Loading ' + Math.round(f * 100) + '%'; });
const world = buildWorld(scene, A, { low, noShadow });
const TIMES = { day: 13, noon: 12, dusk: 17.5, sunset: 17.5, night: 22, dawn: 6.5 };
const tp = params.get('time');
world.setTime(tp ? (tp in TIMES ? TIMES[tp] : parseFloat(tp) || 16) : 16.2, renderer);
let timeRate = params.get('rate') !== null ? parseFloat(params.get('rate')) : (tp ? 0 : 0.011);

let composer = null, bloom = null;
const useFx = params.get('fx') ? params.get('fx') !== '0' : !low;
if (useFx) {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.2, 0.5, 1.0); composer.addPass(bloom);
  composer.addPass(new OutputPass());
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (composer) composer.setSize(w, h);
}
addEventListener('resize', resize); resize();

const audio = new Audio();
const rng = rng32(4242);
const pick = (a) => a[Math.floor(rng() * a.length)];

// ---------------------------------------------------------------- cars
const STYLES = {
  coupe: { model: 'car_marlin', max: 37, accel: 15, brake: 26, grip: 7, name: 'Marlin GT' },
  sedan: { model: 'car_sedan', max: 29, accel: 10, brake: 22, grip: 7, name: 'Cresta sedan' },
  wagon: { model: 'car_wagon', max: 27, accel: 9, brake: 22, grip: 6.8, name: 'Dune wagon' },
  van: { model: 'car_van', max: 24, accel: 8, brake: 20, grip: 6.4, name: 'Pelican van' },
  pickup: { model: 'car_pickup', max: 27, accel: 9.5, brake: 21, grip: 6.6, name: 'Saltbox pickup' },
  convertible: { model: 'car_convertible', max: 33, accel: 12.5, brake: 24, grip: 7.2, name: 'Corsair convertible', open: true },
  hatch: { model: 'car_hatch', max: 28, accel: 10.5, brake: 23, grip: 7.4, name: 'Pico hatch' },
  patrol: { model: 'car_patrol', max: 34.5, accel: 14, brake: 26, grip: 7.5, name: 'Harbor Patrol cruiser' },
};
const TRAFFIC = ['sedan', 'sedan', 'wagon', 'van', 'pickup', 'convertible', 'hatch', 'hatch', 'coupe'];
const CAR_TINTS = [null, null, [1, 0.86, 0.82], [0.82, 0.92, 1], [1, 0.96, 0.8], [0.84, 1, 0.9], [0.72, 0.72, 0.76], [1, 0.8, 0.9]];
function gradTex(draw) { const c = document.createElement('canvas'); c.width = c.height = 64; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const glowTex = gradTex((g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const sprMat = (color) => new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
const headMat = sprMat(0xfff1cf), tailMat = sprMat(0xff2418), brakeMat = sprMat(0xff3a22), barA = sprMat(0x35b6ff), barB = sprMat(0xffa020);
const beamMat = new THREE.MeshBasicMaterial({ map: gradTex((g) => { const r = g.createRadialGradient(32, 60, 2, 32, 34, 34); r.addColorStop(0, 'rgba(255,236,190,0.5)'); r.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 });
const beamGeo = new THREE.PlaneGeometry(7, 13).rotateX(-Math.PI / 2);
const headSpot = new THREE.SpotLight(0xfff0d0, 0, 70, 0.55, 0.7, 1.4); scene.add(headSpot, headSpot.target);
const tintCache = new Map();
function tintMat(m, t) { if (!t) return m; const k = m.uuid + t.join(); let c = tintCache.get(k); if (!c) { c = m.clone(); c.color.setRGB(t[0], t[1], t[2]); tintCache.set(k, c); } return c; }
const _box = new THREE.Box3();
function carDim(S) {
  if (S.dim) return S.dim;
  const sc = A.models[S.model].scene; sc.updateMatrixWorld(true); _box.setFromObject(sc);
  let big = null, n = 0;
  sc.traverse((m) => { if (m.isMesh && m.geometry.attributes.position.count > n && !m.parent.name.startsWith('wheel') && !m.name.startsWith('wheel')) { n = m.geometry.attributes.position.count; big = m.material; } });
  return (S.dim = { len: _box.max.z - _box.min.z, w: _box.max.x - _box.min.x, h: _box.max.y, mat: big });
}

const cars = [];
function makeCar(style, tint, x, z, h, kind) {
  const S = STYLES[style], D = carDim(S), g = new THREE.Group(), hi = new THREE.Group(), chassis = new THREE.Group();
  const inst = A.models[S.model].scene.clone(true), wheels = [];
  inst.traverse((m) => { if (m.isMesh) { m.material = tintMat(m.material, tint); m.castShadow = true; m.receiveShadow = true; } });
  for (const ch of inst.children.slice()) {
    if (ch.name.startsWith('wheel_')) {
      const pv = new THREE.Group(); pv.position.copy(ch.position); ch.position.set(0, 0, 0); pv.add(ch); hi.add(pv);
      wheels.push({ pv, mesh: ch, r: ch.userData.radius || 0.35, front: ch.name[6] === 'f', x: pv.position.x, y: pv.position.y, z: pv.position.z });
    } else chassis.add(ch);
  }
  hi.add(chassis); g.add(hi);
  let lo = null; const lm = A.models[S.model + '_lod'];
  if (lm) { lo = lm.scene.clone(true); const mt = tintMat(D.mat, tint); lo.traverse((m) => { if (m.isMesh) { m.material = mt; m.castShadow = true; } }); lo.visible = false; g.add(lo); }
  const spr = (mat, px, py, pz, s) => { const p = new THREE.Sprite(mat); p.position.set(px, py, pz); p.scale.setScalar(s); chassis.add(p); return p; };
  const lx = D.w * 0.34, ly = D.h * 0.42, lz = D.len / 2;
  spr(headMat, lx, ly, lz - 0.05, 0.7); spr(headMat, -lx, ly, lz - 0.05, 0.7);
  spr(tailMat, lx, ly + 0.05, -lz + 0.02, 0.8); spr(tailMat, -lx, ly + 0.05, -lz + 0.02, 0.8);
  const brakes = [spr(brakeMat, lx, ly + 0.05, -lz + 0.02, 1.0), spr(brakeMat, -lx, ly + 0.05, -lz + 0.02, 1.0)];
  brakes.forEach((b) => { b.visible = false; });
  const hb = new THREE.Mesh(beamGeo, beamMat); hb.position.set(0, 0.06, lz + 5.6); hb.renderOrder = 3; g.add(hb);
  const fr = wheels.filter((w) => w.front), rr = wheels.filter((w) => !w.front);
  const c = { style, spec: S, dim: D, mesh: g, hi, lo, chassis, wheels, brakes, hb, x, z, h, vx: 0, vz: 0, vf: 0, vl: 0, damage: 0, kind, ai: null, sunk: false, hitCd: 0,
    y: world.groundY(x, z), roll: 0, rollV: 0, pitch: 0, pitchV: 0, heave: 0, heaveV: 0, steerVis: 0, yawRate: 0, acc: 0, thr: 0, slip: 0, soft: false,
    wb: fr.length && rr.length ? fr[0].z - rr[0].z : D.len * 0.58, track: fr.length ? Math.abs(fr[0].x) * 2 : D.w * 0.8 };
  if (style === 'patrol') c.bar = [spr(barA, -0.34, D.h + 0.08, -0.1, 1.6), spr(barB, 0.34, D.h + 0.08, -0.1, 1.6)].map((s) => { s.material = s.material.clone(); return s; });
  g.position.set(x, c.y, z); g.rotation.y = h; scene.add(g); cars.push(c); return c;
}
function removeCar(c) { scene.remove(c.mesh); if (c.bar) c.bar.forEach((s) => s.material.dispose()); const i = cars.indexOf(c); if (i >= 0) cars.splice(i, 1); if (player.seat === c) detachDriver(); }

// visual pose: ride height, body roll / pitch, wheel spin and steer, level of detail
const GY = [0, 0, 0, 0];
function poseCar(c, dt, camPos) {
  const g = c.mesh, far = Math.hypot(c.x - camPos.x, c.z - camPos.z) > (low ? 34 : 60);
  if (c.lo) { c.lo.visible = far; c.hi.visible = !far; }
  if (c.sunk) { c.y += (-1.6 - c.y) * Math.min(1, dt * 2); g.position.set(c.x, c.y, c.z); g.rotation.y = c.h; return; }
  const fx = Math.sin(c.h), fz = Math.cos(c.h);
  let base = 0, gf = 0, gr = 0, gl = 0, grt = 0;
  for (let i = 0; i < c.wheels.length; i++) { const w = c.wheels[i], y = world.groundY(c.x + fx * w.z + fz * w.x, c.z + fz * w.z - fx * w.x); GY[i] = y; base += y / c.wheels.length; if (w.front) gf += y / 2; else gr += y / 2; if (w.x > 0) gl += y / 2; else grt += y / 2; }
  c.y += (base - c.y) * Math.min(1, dt * 18);
  const k = 70, d = 9;
  const rollT = clamp(c.yawRate * c.vf * 0.0042, -0.085, 0.085), pitchT = clamp(-c.acc * 0.0034, -0.05, 0.06);
  c.rollV += ((rollT - c.roll) * k - c.rollV * d) * dt; c.roll += c.rollV * dt;
  c.pitchV += ((pitchT - c.pitch) * k - c.pitchV * d) * dt; c.pitch += c.pitchV * dt;
  c.heaveV += (-c.heave * 120 - c.heaveV * 10) * dt; c.heave = clamp(c.heave + c.heaveV * dt, -0.12, 0.1);
  g.position.set(c.x, c.y, c.z); g.rotation.y = c.h;
  if (far) return;
  c.chassis.rotation.set(c.pitch - Math.atan2(gf - gr, c.wb) , 0, c.roll + Math.atan2(gl - grt, c.track));
  c.chassis.position.y = c.heave + (Math.abs(c.vf) > 1 ? Math.sin(G.time * 31 + c.wb * 9) * 0.004 * Math.min(1, Math.abs(c.vf) / 20) * (c.soft ? 4 : 1) : 0);
  for (let i = 0; i < c.wheels.length; i++) { const w = c.wheels[i]; w.pv.position.y = w.y + (GY[i] - c.y); w.mesh.rotation.x += (c.vf / w.r) * dt; if (w.front) w.pv.rotation.y = -c.steerVis * 0.52; }
}

const P = { x: 0, z: 0 };
let shake = 0, lastCrash = null;
function impact(c, v) {
  if (v > 2.5) { c.heaveV -= Math.min(1.2, v * 0.08); c.pitchV += (Math.random() - 0.5) * v * 0.05; c.rollV += (Math.random() - 0.5) * v * 0.06; }
  if (v > 5) lastCrash = { x: c.x, z: c.z, t: G.time };
  if (c === player.car) {
    if (v > 4) { c.damage = Math.min(1, c.damage + (v - 4) * 0.012); G.stats.hits++; }
    if (v > 2.5 && c.hitCd <= 0) { audio.crash(v); shake = Math.min(0.6, v * 0.03); c.hitCd = 0.25; }
  }
}
function stepCar(c, thr, steer, hand, dt) {
  const sp = c.spec, fx = Math.sin(c.h), fz = Math.cos(c.h), h0 = c.h, v0 = c.vf;
  let vf = c.vx * fx + c.vz * fz, vl = -c.vx * fz + c.vz * fx;
  const mine = c === player.car, soft = world.surface(c.x, c.z) === 2; c.soft = soft;
  const max = sp.max * (1 - 0.5 * c.damage * c.damage) * (c.damage >= 1 ? 0.25 : 1) * (soft ? 0.62 : 1);
  if (thr > 0) { if (vf < -0.5) vf += sp.brake * dt; else vf += sp.accel * thr * dt * Math.max(0, 1 - vf / max) * (soft ? 0.75 : 1); } else if (thr < 0) { if (vf > 0.5) vf += sp.brake * thr * dt * (soft ? 0.7 : 1); else vf += sp.accel * 0.7 * thr * dt * Math.max(0, 1 + vf / (max * 0.35)); } else vf -= Math.sign(vf) * Math.min(Math.abs(vf), (soft ? 5 : 2.2) * dt);
  vf -= vf * 0.1 * dt;
  if (hand) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 10 * dt);
  // tyres let go when asked for too much sideways grip, and bite again as the slide scrubs off
  let grip = hand ? 1.6 : sp.grip; if (soft) grip *= 0.42; if (mine && !hand && Math.abs(vl) > 4.5) grip *= 0.55;
  vl *= Math.exp(-grip * dt);
  c.vx = fx * vf - fz * vl; c.vz = fz * vf + fx * vl;
  c.h -= steer * (2.4 / (1 + Math.abs(vf) / 20)) * (hand ? 1.4 : 1) * clamp(vf / 5, -1, 1) * dt;
  c.x += c.vx * dt; c.z += c.vz * dt; c.vf = vf; c.vl = vl; c.hitCd -= dt; c.slip = Math.abs(vl) + (hand && Math.abs(vf) > 6 ? 4 : 0);
  c.yawRate = (c.h - h0) / dt; c.acc += ((vf - v0) / dt - c.acc) * Math.min(1, dt * 10); c.thr = thr;
  c.steerVis += (steer - c.steerVis) * Math.min(1, dt * 9);
  for (const o of [1.25, -1.25]) {
    const ox = c.x + fx * o, oz = c.z + fz * o; P.x = ox; P.z = oz;
    const r = world.resolveCircle(P, 1.0);
    if (r.hit) {
      c.x += P.x - ox; c.z += P.z - oz;
      const vn = c.vx * r.nx + c.vz * r.nz;
      if (vn < 0) { c.vx -= 1.25 * vn * r.nx; c.vz -= 1.25 * vn * r.nz; impact(c, -vn); c.h += Math.sign(o) * (fz * r.nx - fx * r.nz) * Math.min(0.09, -vn * 0.012); }
    }
  }
  if (!c.sunk && !world.isLand(c.x, c.z)) c.sunk = true;
}
function collideCars() {
  for (let i = 0; i < cars.length; i++) {
    const a = cars[i];
    for (let j = i + 1; j < cars.length; j++) {
      const b = cars[j]; const ddx = b.x - a.x, ddz = b.z - a.z;
      if (ddx * ddx + ddz * ddz > 36) continue;
      for (const oa of [1.25, -1.25]) for (const ob of [1.25, -1.25]) {
        const ax = a.x + Math.sin(a.h) * oa, az = a.z + Math.cos(a.h) * oa, bx = b.x + Math.sin(b.h) * ob, bz = b.z + Math.cos(b.h) * ob;
        const dx = bx - ax, dz = bz - az, d2 = dx * dx + dz * dz;
        if (d2 >= 4.2 || d2 < 1e-6) continue;
        const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, pen = (2.05 - d) / 2;
        a.x -= nx * pen; a.z -= nz * pen; b.x += nx * pen; b.z += nz * pen;
        const vn = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
        if (vn < 0) {
          const jn = -1.2 * vn / 2;
          a.vx -= jn * nx; a.vz -= jn * nz; b.vx += jn * nx; b.vz += jn * nz;
          impact(a, -vn * 0.5); impact(b, -vn * 0.5);
          const pc = a === player.car ? b : b === player.car ? a : null;
          if (pc && -vn > 5) crime(pc.kind === 'police' ? (Math.abs(player.car.vf) > Math.abs(pc.vf) + 3 ? 'ram' : null) : -vn > 9 ? 'reckless' : null);
          if (a.ai) a.ai.bumped = 1.2; if (b.ai) b.ai.bumped = 1.2;
        }
      }
    }
  }
}


// ---------------------------------------------------------------- people
function makeChar(name) {
  const src = A.models['ch_' + name], obj = SkeletonUtils.clone(src.scene), mixer = new THREE.AnimationMixer(obj), acts = {};
  obj.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.frustumCulled = false; } });
  for (const clip of src.animations) { const a = mixer.clipAction(clip); acts[clip.name] = a; if (['enter', 'sit', 'handsup', 'cower'].includes(clip.name)) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } }
  const ch = { obj, mixer, acts, cur: '', play(n, fade = 0.18, scale = 1, at = -1) {
    const a = acts[n]; if (!a) return; a.timeScale = scale;
    if (ch.cur === n && at < 0) return;
    const prev = acts[ch.cur]; a.reset(); if (at >= 0) a.time = at; a.play();
    if (prev && prev !== a) a.crossFadeFrom(prev, fade, false); ch.cur = n;
  } };
  ch.play('idle', 0); scene.add(obj); return ch;
}
const player = { x: POI.spawn.x, z: POI.spawn.z, h: 0, car: null, speed: 0, vx: 0, vz: 0, lock: 0, trans: null, seat: null, ch: makeChar('juno') };
// the master tape: a reel case slung at Juno's hip once it is picked up
const tape = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.045), new THREE.MeshStandardMaterial({ color: 0xff2bd6, emissive: 0xff2bd6, emissiveIntensity: 0.7, roughness: 0.4 }));
tape.visible = false; { let hips = null; player.ch.obj.traverse((o) => { if (o.name === 'hips') hips = o; }); if (hips) { hips.add(tape); tape.position.set(0.17, 0.0, -0.02); tape.rotation.y = Math.PI / 2; } }
function setTape(on) { tape.visible = on; }
function seatDriver(c) { const o = player.ch.obj; c.chassis.add(o); o.position.set(c.dim.w * 0.2, -0.3, -0.12); o.rotation.set(0, 0, 0); o.scale.setScalar(0.9); o.visible = !!c.spec.open; player.seat = c; player.ch.play('sit', 0.1); }
function detachDriver() { const o = player.ch.obj; scene.add(o); o.scale.setScalar(1); o.visible = true; player.seat = null; }
function doorSpot(c, s = 1) { const fx = Math.sin(c.h), fz = Math.cos(c.h), off = c.dim.w / 2 + 0.75; return { x: c.x + fz * off * s, z: c.z - fx * off * s }; }

// ---------------------------------------------------------------- pedestrians
const PED_KINDS = low ? ['tourist', 'suit', 'tracksuit', 'fisher', 'skater'] : ['tourist', 'sundress', 'suit', 'tracksuit', 'fisher', 'skater'];
const PED_N = low ? 10 : 22, peds = [];
{
  const bl = world.blocks.filter((b) => b.type !== 'park');
  for (let i = 0; i < PED_N; i++) {
    const b = i < 6 ? world.blocks.filter((q) => q.type === 'strip')[i % 6] : pick(bl), v = 1.15 + rng() * 0.5;
    peds.push({ ch: makeChar(PED_KINDS[i % PED_KINDS.length]), b, t: rng() * 200, dir: rng() < 0.5 ? -1 : 1, v, state: 'walk', st: 2 + rng() * 20, dodge: 0, x: 0, z: 0, h: 0, vis: true });
  }
}
function pedPath(p, o) {
  const b = p.b, m = 1.7, w = b.x1 - b.x0 - m * 2, d = b.z1 - b.z0 - m * 2, per = 2 * (w + d), t = ((p.t % per) + per) % per;
  if (t < w) { o.x = b.x0 + m + t; o.z = b.z0 + m; o.h = Math.PI / 2; } else if (t < w + d) { o.x = b.x1 - m; o.z = b.z0 + m + t - w; o.h = 0; } else if (t < 2 * w + d) { o.x = b.x1 - m - (t - w - d); o.z = b.z1 - m; o.h = -Math.PI / 2; } else { o.x = b.x0 + m; o.z = b.z1 - m - (t - 2 * w - d); o.h = Math.PI; }
  if (p.dir < 0) o.h += Math.PI;
}
const _pp = { x: 0, z: 0, h: 0 };
function updatePeds(dt, camPos) {
  const hot = G.heat > 0 ? police() : [];
  for (const p of peds) {
    pedPath(p, _pp); let { x, z, h } = _pp;
    // what is coming at this person?
    let threat = null, td = 1e9;
    for (const c of cars) { const sp = Math.abs(c.vf); if (sp < 5) continue; const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz); if (d < 6 + sp * 0.55 && d < td && (dx * c.vx + dz * c.vz) > 0) { td = d; threat = c; } }
    const siren = hot.some((c) => Math.hypot(c.x - x, c.z - z) < 26), crash = lastCrash && G.time - lastCrash.t < 0.4 && Math.hypot(lastCrash.x - x, lastCrash.z - z) < 30;
    p.st -= dt;
    if (threat && p.state !== 'flee') { p.state = 'flee'; p.st = 2.2; const fx = Math.sin(h), fz = Math.cos(h); if ((x - threat.x) * fx + (z - threat.z) * fz < 0) p.dir = -p.dir; } else if ((crash || (siren && p.state === 'walk' && rng() < dt * 0.8)) && p.state !== 'flee') { p.state = 'cower'; p.st = 2.5 + rng() * 2; } else if (p.st <= 0) {
      if (p.state === 'walk' && rng() < 0.3) { p.state = 'idle'; p.st = 2 + rng() * 5; } else { p.state = 'walk'; p.st = 8 + rng() * 22; }
    }
    const sp = p.state === 'flee' ? 5.2 : p.state === 'walk' ? p.v : 0;
    p.t += p.dir * sp * dt;
    const near = threat && td < 9, bump = !player.car && Math.hypot(player.x - x, player.z - z) < 1.1;
    p.dodge += ((near ? 1 : bump ? 0.35 : 0) - p.dodge) * Math.min(1, dt * 5);
    const cx = (p.b.x0 + p.b.x1) / 2, cz = (p.b.z0 + p.b.z1) / 2, l = Math.hypot(cx - x, cz - z) || 1;
    x += (cx - x) / l * p.dodge * 2.4; z += (cz - z) / l * p.dodge * 2.4;
    if (p.state === 'cower' || p.state === 'idle') h = p.h; else p.h += wrap(h - p.h) * Math.min(1, dt * 8);
    p.x = x; p.z = z;
    const vis = Math.hypot(x - camPos.x, z - camPos.z) < (low ? 70 : 120); p.vis = vis; p.ch.obj.visible = vis;
    if (!vis) continue;
    p.ch.obj.position.set(x, world.groundY(x, z), z); p.ch.obj.rotation.y = p.h;
    if (p.state === 'flee') p.ch.play('run', 0.15, 1.25); else if (p.state === 'walk') p.ch.play('walk', 0.25, p.v / 1.35); else if (p.state === 'cower') p.ch.play('cower', 0.2); else p.ch.play('idle', 0.4);
  }
}

// ---------------------------------------------------------------- traffic
function laneExit(a, b) { const dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z); return { x: b.x - dx * 13 - dz * 3.2, z: b.z - dz * 13 + dx * 3.2 }; }
function laneEntry(a, b) { const dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z); return { x: a.x + dx * 13 - dz * 3.2, z: a.z + dz * 13 + dx * 3.2 }; }
function spawnTraffic(minDist = 0) {
  for (let tries = 0; tries < 40; tries++) {
    const a = pick(world.nodes), b = world.nodes[pick(a.nb)];
    const t = 0.25 + rng() * 0.5, dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z);
    const x = a.x + (b.x - a.x) * t - dz * 3.2, z = a.z + (b.z - a.z) * t + dx * 3.2;
    if (Math.hypot(x - player.x, z - player.z) < minDist) continue;
    if (cars.some((c) => Math.hypot(c.x - x, c.z - z) < 12)) continue;
    const c = makeCar(pick(TRAFFIC), pick(CAR_TINTS), x, z, Math.atan2(dx, dz), 'traffic');
    c.ai = { from: a, to: b, phase: 'lane', wp: laneExit(a, b), cruise: 9 + rng() * 4, wait: 0, ghost: 0, bumped: 0 };
    return c;
  }
  return null;
}
function trafficAI(c, dt) {
  const ai = c.ai, fx = Math.sin(c.h), fz = Math.cos(c.h);
  let dx = ai.wp.x - c.x, dz = ai.wp.z - c.z, dist = Math.hypot(dx, dz);
  if (dist < 4.5 || (dist < 9 && dx * fx + dz * fz < 0)) {
    if (ai.phase === 'lane') {
      const opts = ai.to.nb.filter((n) => n !== ai.from.id); const next = world.nodes[opts.length ? pick(opts) : ai.from.id];
      ai.wp = laneEntry(ai.to, next); ai.from = ai.to; ai.to = next; ai.phase = 'turn';
    } else { ai.wp = laneExit(ai.from, ai.to); ai.phase = 'lane'; }
    dx = ai.wp.x - c.x; dz = ai.wp.z - c.z; dist = Math.hypot(dx, dz);
  }
  let want = ai.phase === 'turn' || dist < 16 ? 5.5 : ai.cruise;
  ai.bumped -= dt; ai.ghost -= dt;
  if (ai.ghost <= 0) {
    const look = 9 + c.vf * 0.9;
    const chk = (ox, oz, wide) => { const rx = ox - c.x, rz = oz - c.z, ah = rx * fx + rz * fz, sd = -rx * fz + rz * fx; if (ah > 1.5 && ah < look && Math.abs(sd) < wide) want = Math.min(want, Math.max(0, (ah - 6.5) * 0.9)); };
    for (const o of cars) if (o !== c) chk(o.x, o.z, 2.3);
    if (!player.car) chk(player.x, player.z, 2);
  }
  if (c.vf < 0.6) ai.wait += dt; else ai.wait = 0;
  if (ai.wait > 5) { ai.ghost = 2.2; ai.wait = 0; }
  const diff = wrap(Math.atan2(dx, dz) - c.h);
  stepCar(c, clamp((want - c.vf) * 0.6, -1, 0.7), clamp(-diff * 2.6, -1, 1), false, dt);
}
const PARKED = [];
function spawnParked() {
  const spots = [[-120, 166.4, Math.PI / 2], [34, 166.4, Math.PI / 2], [150, 153.6, -Math.PI / 2], [-73.6, 40, 0], [86.4, -120, Math.PI], [200, -73.6, -Math.PI / 2], [-166.4, -40, Math.PI], [-110, -86.4, Math.PI / 2], [120, 86.4, Math.PI / 2], [6.4, 118, Math.PI], [233.6, 30, 0], [-246.4, -200, Math.PI]];
  spots.forEach(([x, z, h], i) => PARKED.push(makeCar(['convertible', 'sedan', 'hatch', 'pickup', 'wagon', 'van', 'coupe'][i % 7], pick(CAR_TINTS), x, z, h, 'parked')));
}

// ---------------------------------------------------------------- patrol
const field = new Array(world.nodes.length).fill(0);
let fieldT = 0;
function updateField() {
  const s = world.nearestNode(player.x, player.z); field.fill(99); field[s.id] = 0; const q = [s.id];
  while (q.length) { const n = q.shift(); for (const m of world.nodes[n].nb) if (field[m] > field[n] + 1) { field[m] = field[n] + 1; q.push(m); } }
}
function spawnPolice() {
  const px = player.x, pz = player.z; let cand = world.nodes.filter((n) => { const d = Math.hypot(n.x - px, n.z - pz); return d > 110 && d < 210; });
  if (!cand.length) cand = world.nodes.filter((n) => Math.hypot(n.x - px, n.z - pz) > 70);
  const n = pick(cand); const c = makeCar('patrol', null, n.x, n.z, Math.atan2(px - n.x, pz - n.z), 'police');
  c.ai = { stuck: 0, rev: 0, flash: rng() };
  return c;
}
function policeAI(c, dt) {
  const ai = c.ai, tx0 = player.car ? player.car.x : player.x, tz0 = player.car ? player.car.z : player.z;
  const d = Math.hypot(tx0 - c.x, tz0 - c.z), pspd = player.car ? Math.abs(player.car.vf) : player.speed;
  let tx = tx0, tz = tz0;
  const los = d < 75 && world.lineOfSight(c.x, c.z, tx0, tz0);
  ai.los = los; ai.d = d;
  if (!los) {
    const A = world.nearestNode(c.x, c.z), dA = Math.hypot(c.x - A.x, c.z - A.z);
    let best = A, bs = field[A.id] * 80 + dA;
    if (dA < 12) { if (field[A.id] > 0) { bs = 1e9; for (const m of A.nb) if (field[m] < bs) { bs = field[m]; best = world.nodes[m]; } tx = best.x; tz = best.z; } } else {
      for (const m of A.nb) { const n = world.nodes[m], ex = n.x - A.x, ez = n.z - A.z, el = Math.hypot(ex, ez), rx = c.x - A.x, rz = c.z - A.z; const dot = (rx * ex + rz * ez) / el, perp = Math.abs(rx * ez - rz * ex) / el; if (dot > 0 && perp < 11) { const s = field[m] * 80 + Math.hypot(c.x - n.x, c.z - n.z); if (s < bs) { bs = s; best = n; } } }
      tx = best.x; tz = best.z;
    }
  } else if (player.car) { tx += player.car.vx * 0.3; tz += player.car.vz * 0.3; }
  const diff = wrap(Math.atan2(tx - c.x, tz - c.z) - c.h);
  let thr = 1, steer = clamp(-diff * 2.4, -1, 1), hand = false;
  if (Math.abs(diff) > 0.65 && c.vf > 12) { thr = -0.7; hand = Math.abs(diff) > 1.2; }
  if (d < 8 && pspd < 4) thr = c.vf > 1 ? -1 : 0;
  else {
    if (Math.abs(c.vf) < 1.2) ai.stuck += dt; else ai.stuck = Math.max(0, ai.stuck - dt * 2);
    if (ai.stuck > 1.3) { ai.rev = 1.1; ai.stuck = 0; }
    if (ai.rev > 0) { ai.rev -= dt; thr = -1; steer = -steer; }
  }
  c.spec = G.heat >= 3 ? PATROL_HOT : STYLES.patrol;
  stepCar(c, thr, steer, hand, dt);
  ai.flash += dt * 5; const on = Math.floor(ai.flash) % 2;
  c.bar[0].material.opacity = on ? 1 : 0.05; c.bar[1].material.opacity = on ? 0.05 : 1;
}
const PATROL_HOT = { ...STYLES.patrol, max: 36, accel: 16 };

function crime(type) {
  if (!type || G.stage === 3) return;
  if (type === 'ram') setHeat(Math.min(3, G.heat + 1), 'Ramming a patrol cruiser');
  else if (G.heat < 1) setHeat(1, type === 'jack' ? 'Borrowed without asking' : 'Reckless driving');
}
function setHeat(n, why) {
  if (n > G.heat && why) flash('PATROL ALERT', why, 1800);
  G.heat = n; G.evade = 0;
}
function police() { return cars.filter((c) => c.kind === 'police'); }
function clearPolice() { for (const c of police()) removeCar(c); }

// ---------------------------------------------------------------- game state
const G = { mode: 'title', stage: 0, timer: 0, timerOn: false, heat: 0, evade: 0, bust: 0, hasTape: false, time: 0, spawnCd: 0, stats: { hits: 0, top: 0, time: 0 }, said: {}, courier: null, free: false };
const STAGES = [
  { text: 'Get in the Marlin GT parked outside the bait shop', short: 'THE MARLIN' },
  { text: 'Drive to Wax Lagoon Records, then walk to the door', short: 'WAX LAGOON' },
  { text: 'Outrun Harbor Patrol to Beacon Causeway', short: 'CAUSEWAY' },
  { text: 'Carry the master tape to the lighthouse door', short: 'LIGHTHOUSE' },
  { text: 'Free roam — the Reach is yours', short: '' },
];
const marker = new THREE.Group();
{
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 60, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); beam.position.y = 35;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.07, 6, 36), new THREE.MeshBasicMaterial({ color: 0xffe14d, toneMapped: false })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.3;
  marker.add(beam, ring); marker.userData.ring = ring; scene.add(marker);
}
function target() {
  if (G.stage === 0) return G.courier;
  if (G.stage === 1) return POI.shopDoor;
  if (G.stage === 2) return POI.gate;
  if (G.stage === 3) return POI.lampDoor;
  return null;
}

// subtitles
const subQ = []; let subT = 0;
function say(who, text, dur = 5.2) { subQ.push({ who, text, dur }); }
function updateSubs(dt) {
  subT -= dt;
  if (subT <= 0) {
    const el = $('sub');
    if (subQ.length) { const s = subQ.shift(); el.innerHTML = `<b>${s.who}</b>${s.text}`; el.classList.add('on'); subT = s.dur; audio.blip(); } else el.classList.remove('on');
  }
}
let flashT = 0;
function flash(big, small, ms = 2400) { $('flash-big').textContent = big; $('flash-small').textContent = small || ''; $('flash').classList.add('on'); flashT = ms / 1000; }

function placePlayer(x, z, h) { if (player.seat) detachDriver(); player.x = x; player.z = z; player.h = h; player.car = null; player.trans = null; player.lock = 0; player.ch.obj.visible = true; player.ch.play('idle', 0.1); cam.yaw = h; }
function startStage(n) {
  G.stage = n; $('obj-text').textContent = STAGES[n].text; $('objective').classList.toggle('free', n === 4);
  if (n === 4) $('obj-dist').textContent = '';
}
const COURIER_TINT = [0.78, 1, 0.98];
function resetMission(fromCheckpoint) {
  clearPolice(); subQ.length = 0; subT = 0; G.heat = 0; G.evade = 0; G.bust = 0; G.timerOn = false; G.said = {}; G.free = false;
  world.setGate(false); G.stats = { hits: 0, top: 0, time: 0 };
  if (G.courier) removeCar(G.courier);
  for (const c of cars.slice()) if (c.kind === 'abandoned' || c.sunk) removeCar(c);
  if (fromCheckpoint) {
    G.courier = makeCar('coupe', COURIER_TINT, POI.shopCar.x, POI.shopCar.z, POI.shopCar.h, 'parked');
    placePlayer(POI.shopDoor.x, POI.shopDoor.z + 0.6, 0); beginChase();
  } else {
    G.courier = makeCar('coupe', COURIER_TINT, POI.carStart.x, POI.carStart.z, POI.carStart.h, 'parked');
    placePlayer(POI.spawn.x, POI.spawn.z, 0); G.hasTape = false; startStage(0);
    say('MARA STATIC · on air', 'Good evening, Halcyon Reach. This is Tidewire ninety-nine point one, broadcasting from somewhere the Harbor Commission can\u2019t spell.', 6);
    say('MARA · private band', 'Juno, you up? Patrol torched our backup reels. The only clean master of tonight\u2019s show is at Wax Lagoon Records. Take the Marlin.', 6.5);
  }
  setTape(G.hasTape);
}
function beginChase() {
  G.hasTape = true; G.timer = 105; G.timerOn = true; G.heat = 2; G.spawnCd = 0; startStage(2);
  setTape(true);
  audio.pickup(); flash('MASTER TAPE SECURED', 'Checkpoint saved · Harbor Patrol is onto you');
  say('OZZIE · Wax Lagoon', 'One master reel, still warm. Somebody\u2019s been watching the shop, kid. Drive like the tide\u2019s behind you.', 5);
  say('MARA · private band', 'Scanner just lit up. Their spotter\u2019s on the ridge, so forget hiding — just outrun them to Beacon Causeway. We drop the gate behind you.', 6.5);
}
function fail(reason) {
  if (G.mode !== 'play') return;
  if (G.stage === 4) { // free roam: no game over, just a reset
    flash(reason === 'busted' ? 'BUSTED' : 'WASHED UP', 'Back to the bait shop', 2200); clearPolice(); G.heat = 0; G.bust = 0;
    if (player.car && player.car.sunk) removeCar(player.car);
    placePlayer(POI.spawn.x, POI.spawn.z, 0); return;
  }
  G.mode = 'result'; audio.fail(); subQ.length = 0; subT = 0;
  const T = { busted: ['BUSTED', 'Harbor Patrol has the tape. Tomorrow the Commission plays it backwards at your hearing.'], time: ['DEAD AIR', 'Midnight came and went. Mara read the tide tables for an hour.'], water: ['SIGNAL LOST', 'Saltwater and magnetic tape do not mix.'] }[reason];
  showResult(false, T[0], T[1]);
}
function win() {
  G.mode = 'result'; audio.win(); G.timerOn = false; subQ.length = 0; subT = 0;
  say('MARA STATIC · on air', 'Halcyon Reach\u2026 you\u2019re listening to the tape they didn\u2019t want you to hear. This is Tidewire. We\u2019re on.', 8);
  showResult(true, 'ON AIR', 'The master tape is spinning. Every radio on the waterfront just found 99.1.');
}
function showResult(ok, title, text) {
  const r = $('result'); r.className = 'overlay on ' + (ok ? 'win' : 'lose');
  $('res-title').textContent = title; $('res-text').textContent = text;
  const s = G.stats;
  $('res-stats').innerHTML = ok ? `<span>Run time <b>${fmt(s.time)}</b></span><span>Air time left <b>${fmt(G.timer)}</b></span><span>Top speed <b>${Math.round(s.top * 2.237)} mph</b></span><span>Dents <b>${s.hits}</b></span>` : '';
  $('btn-retry').textContent = ok ? 'Replay chapter' : G.hasTape ? 'Retry from checkpoint' : 'Retry';
  $('btn-free').style.display = ok ? '' : 'none'; $('btn-restart').style.display = !ok && G.hasTape ? '' : 'none';
}
const fmt = (t) => { t = Math.max(0, t); return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); };

// ---------------------------------------------------------------- input
const keys = {}; const touch = { jx: 0, jy: 0, gas: false, brake: false, hand: false, run: false };
const cam = { yaw: 0, pitch: 0.24, off: 0, idle: 9, dist: 6, x: player.x, y: 1.5, z: player.z, look: 0 };
let override = null; // test hook
function act() {
  if (G.mode !== 'play' || player.lock > 0.25) return;
  if (player.car) {
    const c = player.car; if (Math.abs(c.vf) > 5) return;
    for (const s of [1, -1]) {
      const d = doorSpot(c, s); // s=1: driver side (left)
      if (!world.blocked(d.x, d.z) && world.isLand(d.x, d.z)) {
        detachDriver(); player.car = null; player.x = d.x; player.z = d.z; player.h = c.h + s * Math.PI / 2; c.kind = c === G.courier ? 'parked' : 'abandoned'; cam.yaw = c.h + cam.off; cam.off = 0; audio.door();
        player.trans = { type: 'exit', t: 0, dur: 0.55, car: c, s }; player.lock = 0.55; player.ch.play('enter', 0.05, -1.5, 0.85); return;
      }
    }
  } else {
    const c = nearestCar(); if (!c) return;
    if (c.kind === 'traffic') { crime('jack'); spawnTraffic(150); }
    const fx = Math.sin(c.h), fz = Math.cos(c.h), s = (player.x - c.x) * fz - (player.z - c.z) * fx > 0 ? 1 : -1;
    player.trans = { type: 'enter', t: 0, dur: 0.8, car: c, s, x: player.x, z: player.z, h: player.h }; player.lock = 0.8;
    c.kind = 'player'; c.ai = null; player.car = c; cam.off = wrap(cam.yaw - c.h); cam.idle = 9; audio.door();
    if (G.stage === 0) { startStage(1); say('MARA · private band', 'Dial stays on 99.1 — courier\u2019s privilege. Head up into Palmetto Heights. Ozzie doesn\u2019t open the door for engines, so park it and knock.', 6.5); }
  }
}
// plays the walk-up / climb-in (and the reverse) while the simulation carries on
function updateTransition(dt) {
  const tr = player.trans; if (!tr) return;
  tr.t += dt; const k = clamp(tr.t / tr.dur, 0, 1), c = tr.car, o = player.ch.obj, d = doorSpot(c, tr.s), fx = Math.sin(c.h), fz = Math.cos(c.h);
  const sx = c.x + fz * c.dim.w * 0.2 - fx * 0.18, sz = c.z - fx * c.dim.w * 0.2 - fz * 0.18, face = c.h - tr.s * Math.PI / 2;
  if (tr.type === 'enter') {
    const a = clamp(k / 0.4, 0, 1), b = clamp((k - 0.4) / 0.6, 0, 1), e = b * b * (3 - 2 * b);
    const x = tr.x + (d.x - tr.x) * a + (sx - d.x) * e, z = tr.z + (d.z - tr.z) * a + (sz - d.z) * e;
    o.position.set(x, world.groundY(d.x, d.z) * (1 - e) + (c.y - 0.3) * e, z); o.rotation.y = tr.h + wrap(face - tr.h) * a + wrap(c.h - face) * e; o.scale.setScalar(1 - 0.08 * e);
    if (k < 0.4) player.ch.play('walk', 0.1, 1.6); else player.ch.play('enter', 0.12, 1.7);
    if (k >= 1) { player.trans = null; seatDriver(c); }
  } else {
    const e = 1 - k * k;
    o.position.set(d.x + (sx - d.x) * e * 0.8, world.groundY(d.x, d.z), d.z + (sz - d.z) * e * 0.8); o.rotation.y = face + Math.PI + wrap(c.h - face - Math.PI) * e * 0.5;
    if (k >= 1) { player.trans = null; player.h = o.rotation.y; player.ch.play('idle', 0.2); }
  }
}
function nearestCar() { let best = null, bd = 3.7; for (const c of cars) { if (c.kind === 'police' || Math.abs(c.vf) > 5 || c.sunk) continue; const d = Math.hypot(c.x - player.x, c.z - player.z); if (d < bd) { bd = d; best = c; } } return best; }
function radio() { const s = audio.nextStation(); showRadio(s); }
function showRadio(s) { $('radio-name').textContent = s.name; $('radio-tag').textContent = s.tag; $('radio').classList.add('pop'); setTimeout(() => $('radio').classList.remove('pop'), 1800); }
function togglePause() { if (G.mode === 'play') { G.mode = 'pause'; $('pause').classList.add('on'); } else if (G.mode === 'pause') { G.mode = 'play'; $('pause').classList.remove('on'); } }
addEventListener('keydown', (e) => {
  if (e.repeat) return; keys[e.code] = true;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (G.mode === 'title' && (e.code === 'Enter' || e.code === 'Space')) return begin();
  if (e.code === 'KeyE' || e.code === 'KeyF') act();
  if (e.code === 'KeyR') radio();
  if (e.code === 'KeyM') $('btn-mute').textContent = audio.toggleMute() ? 'Sound off' : 'Sound on';
  if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; if (G.mode === 'play' && !override) togglePause(); });
// camera drag (mouse + touch on the canvas)
let drag = null;
canvas.addEventListener('pointerdown', (e) => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
  if (player.car) cam.off -= dx * 0.006; else cam.yaw -= dx * 0.006;
  cam.pitch = clamp(cam.pitch + dy * 0.004, 0.08, 0.95); cam.idle = 0;
});
const endDrag = (e) => { if (drag && drag.id === e.pointerId) drag = null; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
// touch controls
{
  const joy = $('joy'), nub = $('joy-nub'); let jid = null, jc = null;
  const move = (e) => { const R = 46; let dx = e.clientX - jc.x, dy = e.clientY - jc.y; const l = Math.hypot(dx, dy); if (l > R) { dx *= R / l; dy *= R / l; } touch.jx = dx / R; touch.jy = dy / R; nub.style.transform = `translate(${dx}px,${dy}px)`; };
  joy.addEventListener('pointerdown', (e) => { e.preventDefault(); document.body.classList.add('touch'); jid = e.pointerId; const r = joy.getBoundingClientRect(); jc = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; joy.setPointerCapture(jid); move(e); });
  joy.addEventListener('pointermove', (e) => { if (e.pointerId === jid) move(e); });
  const up = (e) => { if (e.pointerId === jid) { jid = null; touch.jx = touch.jy = 0; nub.style.transform = ''; } };
  joy.addEventListener('pointerup', up); joy.addEventListener('pointercancel', up);
  document.querySelectorAll('[data-btn]').forEach((el) => {
    const k = el.dataset.btn;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.classList.add('down'); el.setPointerCapture(e.pointerId); if (k === 'act') act(); else if (k === 'radio') radio(); else if (k === 'pause') togglePause(); else touch[k] = true; });
    const rel = () => { el.classList.remove('down'); if (k in touch) touch[k] = false; };
    el.addEventListener('pointerup', rel); el.addEventListener('pointercancel', rel);
  });
  addEventListener('touchstart', () => document.body.classList.add('touch'), { once: true, passive: true });
}
function controls() {
  if (override) return override;
  const k = keys, ax = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), ay = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0);
  const jx = Math.abs(touch.jx) > 0.12 ? touch.jx : 0, jy = Math.abs(touch.jy) > 0.12 ? touch.jy : 0;
  let thr = -ay; if (touch.gas) thr = 1; else if (touch.brake) thr = -1; else if (!ay && Math.abs(jy) > 0.4) thr = -Math.sign(jy);
  return { mx: clamp(ax + jx, -1, 1), my: clamp(ay + jy, -1, 1), thr, steer: clamp(ax + jx * 1.15, -1, 1), hand: !!k.Space || touch.hand, run: !!(k.ShiftLeft || k.ShiftRight) || touch.run || Math.hypot(jx, jy) > 0.92 };
}

// ---------------------------------------------------------------- simulation
let stepSnd = 0;
function update(dt) {
  G.time += dt; const C = controls();
  player.lock = Math.max(0, player.lock - dt);
  // --- player
  if (player.car) {
    const c = player.car, busy = player.lock > 0;
    stepCar(c, busy ? 0 : c.damage >= 1 && C.thr > 0 ? C.thr * 0.5 : C.thr, C.steer, busy || C.hand, dt);
    player.x = c.x; player.z = c.z; player.h = c.h; player.speed = Math.abs(c.vf); player.vx = c.vx; player.vz = c.vz;
    G.stats.top = Math.max(G.stats.top, player.speed);
    if (c.sunk) { audio.splash(); if (G.stage !== 4 && G.stage !== 0 && G.stage !== 1) return fail('water'); const dead = c; player.car = null; removeCar(dead); if (dead === G.courier) G.courier = makeCar('coupe', COURIER_TINT, POI.carStart.x, POI.carStart.z, POI.carStart.h, 'parked'); placePlayer(POI.spawn.x, POI.spawn.z, 0); flash('WASHED UP', 'The Marlin is back at the bait shop', 2200); }
  } else {
    const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw);
    let mvx = fx * -C.my - fz * C.mx, mvz = fz * -C.my + fx * C.mx; const l = Math.hypot(mvx, mvz);
    let tvx = 0, tvz = 0;
    if (l > 0.05 && player.lock <= 0) { const sp = (C.run ? 6.8 : 2.5) * Math.min(1, l); tvx = mvx / l * sp; tvz = mvz / l * sp; }
    const k = Math.min(1, dt * (l > 0.05 ? 11 : 14)); player.vx += (tvx - player.vx) * k; player.vz += (tvz - player.vz) * k;
    const sp = Math.hypot(player.vx, player.vz); player.speed = sp;
    if (sp > 0.25) {
      player.h += wrap(Math.atan2(player.vx, player.vz) - player.h) * Math.min(1, dt * 13);
      const nx = player.x + player.vx * dt, nz = player.z + player.vz * dt;
      if (world.isLand(nx, nz)) { player.x = nx; player.z = nz; } else { player.vx = player.vz = 0; }
      stepSnd -= dt * sp; if (stepSnd <= 0) { audio.step_(); stepSnd = sp > 4 ? 2.1 : 1.5; }
    }
    P.x = player.x; P.z = player.z; world.resolveCircle(P, 0.42); player.x = P.x; player.z = P.z;
    for (const c of cars) { const dx = player.x - c.x, dz = player.z - c.z, d = Math.hypot(dx, dz), r = c.dim.w / 2 + 0.55; if (d < r && d > 0.01) { player.x = c.x + dx / d * r; player.z = c.z + dz / d * r; } for (const o of [1.3, -1.3]) { const ex = player.x - (c.x + Math.sin(c.h) * o), ez = player.z - (c.z + Math.cos(c.h) * o), e = Math.hypot(ex, ez); if (e < r && e > 0.01) { player.x += ex / e * (r - e); player.z += ez / e * (r - e); } } }
    if (!player.trans) {
      const o = player.ch.obj; o.position.set(player.x, world.groundY(player.x, player.z), player.z); o.rotation.y = player.h;
      const cops = G.bust > 0.3;
      if (cops && sp < 0.5) player.ch.play('handsup', 0.25); else if (sp > 4) player.ch.play('run', 0.16, sp / 5.4); else if (sp > 0.35) player.ch.play('walk', 0.18, sp / 1.45); else player.ch.play('idle', 0.22);
    }
  }
  // --- AI cars
  fieldT -= dt; if (fieldT <= 0) { updateField(); fieldT = 0.4; }
  let sirenDist = 999, seen = false, minD = 999;
  for (let i = cars.length - 1; i >= 0; i--) {
    const c = cars[i];
    if (c.kind === 'traffic') { trafficAI(c, dt); if (c.sunk) { removeCar(c); spawnTraffic(120); continue; } } else if (c.kind === 'police') {
      policeAI(c, dt); const d = c.ai.d; sirenDist = Math.min(sirenDist, d); minD = Math.min(minD, d); if (d < 60 || (c.ai.los && d < 130)) seen = true;
      if (c.sunk || d > 330) { removeCar(c); continue; }
    } else if (c !== player.car) stepCar(c, 0, 0, true, dt);
  }
  collideCars();
  for (const c of cars) { const lit = c.kind !== 'parked' && c.kind !== 'abandoned'; c.hb.visible = lit; const br = lit && c.thr < -0.1 && c.vf > 1; c.brakes[0].visible = c.brakes[1].visible = br; }
  updatePeds(dt, camera.position);
  // --- heat
  const pol = police(); const want = G.stage === 3 ? 0 : G.heat;
  G.spawnCd -= dt;
  if (pol.length < want && G.spawnCd <= 0) { spawnPolice(); G.spawnCd = 2.5; }
  if (G.heat > 0 && G.stage !== 2) {
    if (!seen && pol.length >= want) G.evade += dt; else if (seen) G.evade = 0;
    if (G.evade > 9) { G.heat--; G.evade = 0; if (G.heat === 0) { flash('PATROL LOST', 'You slipped the net', 1600); clearPolice(); } else if (pol.length) removeCar(pol[0]); }
  }
  if (G.stage === 2 && G.timer < 60 && G.heat < 3) setHeat(3);
  // busted meter
  const slow = player.car ? player.speed < 3 && minD < 8 : minD < 4.6;
  G.bust = clamp(G.bust + (slow && pol.length ? dt / (player.car ? 2.6 : 1.7) : -dt * 0.6), 0, 1);
  if (G.bust >= 1) return fail('busted');
  // --- mission
  G.stats.time += dt;
  if (G.timerOn) { G.timer -= dt; if (G.timer <= 0) return fail('time'); if (G.timer < 50 && !G.said.t50) { G.said.t50 = 1; say('MARA · private band', 'Fifty seconds of dead air left in me, Juno. Don\u2019t make me read the tide tables.', 4.5); } }
  const T = target();
  if (T) {
    const d = Math.hypot(T.x - player.x, T.z - player.z);
    if (G.stage === 1) {
      if (d < 45 && !G.said.shop) { G.said.shop = 1; say('MARA · private band', 'Pink building, big record on the roof. Park and walk up to the door.', 4.5); }
      if (!player.car && d < 3) beginChase();
    } else if (G.stage === 2) {
      if (player.x > 301 && Math.abs(player.z - 160) < 9) {
        world.setGate(true); clearPolice(); G.heat = 0; G.bust = 0; startStage(3); audio.pickup(); flash('CAUSEWAY SEALED', 'Harbor Patrol can idle out there all night');
        say('MARA · private band', 'Gate\u2019s down! Bring it up to the lamp room, Juno — the door on the west side of the light.', 5.5);
      }
    } else if (G.stage === 3) { if (!player.car && d < 3) win(); }
  }
  if (G.stage === 3 && player.x < 298) { world.setGate(false); } // never trap the player outside
}

// ---------------------------------------------------------------- camera + hud
const _v = new THREE.Vector3();
function updateCamera(dt) {
  let tx, tz, ty, dist, yaw, lift;
  if (player.car) {
    const c = player.car; cam.idle += dt;
    if (cam.idle > 1.2) cam.off += wrap((c.vf < -2 ? Math.PI : 0) - cam.off) * Math.min(1, dt * 3.5);
    // swing with the car, and lead slightly into the turn
    const want = c.h + cam.off - clamp(c.yawRate * 0.12, -0.2, 0.2) * (cam.idle > 1.2 ? 1 : 0); cam.yaw += wrap(want - cam.yaw) * Math.min(1, dt * 7);
    tx = c.x; tz = c.z; ty = c.y + c.dim.h * 0.72; dist = c.dim.len * 1.25 + 1.6 + player.speed * 0.075; yaw = cam.yaw; lift = 0.55;
    camera.fov += (58 + player.speed * 0.5 - camera.fov) * Math.min(1, dt * 3);
  } else {
    cam.idle += dt;
    if (cam.idle > 1.4 && player.speed > 0.5) { const df = wrap(player.h - cam.yaw); if (Math.abs(df) < 2.3) cam.yaw += df * Math.min(1, dt * 1.8); }
    const o = player.ch.obj.position; tx = o.x; tz = o.z; ty = world.groundY(tx, tz) + 1.42; dist = 3.9 + player.speed * 0.12; yaw = cam.yaw; lift = 0.25;
    camera.fov += (58 + player.speed * 0.6 - camera.fov) * Math.min(1, dt * 3);
  }
  camera.updateProjectionMatrix();
  // follow point eases a touch so starts and stops have weight without lag
  const f = Math.min(1, dt * 16); cam.x += (tx - cam.x) * f; cam.z += (tz - cam.z) * f; cam.y += (ty - cam.y) * Math.min(1, dt * 10);
  if (Math.hypot(tx - cam.x, tz - cam.z) > 6) { cam.x = tx; cam.z = tz; cam.y = ty; }
  const cp = Math.cos(cam.pitch), sx = -Math.sin(yaw) * cp, sz = -Math.cos(yaw) * cp;
  let ok = dist;
  for (let i = 1; i <= 12; i++) { const t = (i / 12) * dist; if (world.blocked(cam.x + sx * t, cam.z + sz * t)) { ok = Math.max(0.9, t - dist / 12 - 0.3); break; } }
  cam.dist += (ok - cam.dist) * Math.min(1, dt * (ok < cam.dist ? 22 : 4));
  const sh = shake > 0 ? shake : 0; shake -= dt * 1.5;
  const px = cam.x + sx * cam.dist + (Math.random() - 0.5) * sh, pz = cam.z + sz * cam.dist;
  camera.position.set(px, Math.max(world.groundY(px, pz) + 0.35, cam.y + Math.sin(cam.pitch) * cam.dist + lift + Math.max(0, dist - cam.dist) * 0.4 + (Math.random() - 0.5) * sh), pz);
  camera.lookAt(_v.set(cam.x, cam.y + 0.28, cam.z));
}
const mapImg = world.drawMap(), mm = $('minimap'), mctx = mm.getContext('2d');
const last = {};
function setText(id, v) { if (last[id] !== v) { last[id] = v; $(id).textContent = v; } }
function updateHud(dt) {
  const T = target();
  if (T) {
    marker.visible = true; marker.position.set(T.x, 0, T.z); marker.userData.ring.scale.setScalar(1 + Math.sin(G.time * 4) * 0.12);
    setText('obj-dist', Math.round(Math.hypot(T.x - player.x, T.z - player.z)) + ' m');
  } else marker.visible = false;
  $('timer').classList.toggle('on', G.timerOn); if (G.timerOn) { setText('timer-val', fmt(G.timer)); $('timer').classList.toggle('hot', G.timer < 30); }
  for (let i = 1; i <= 3; i++) $('heat' + i).classList.toggle('on', G.heat >= i);
  $('heat').classList.toggle('active', G.heat > 0); $('heat').classList.toggle('evading', G.evade > 1.5);
  const inCar = !!player.car; $('dash').classList.toggle('on', inCar);
  if (inCar) { setText('speed', String(Math.round(player.speed * 2.237))); $('dmg-fill').style.width = Math.round((1 - player.car.damage) * 100) + '%'; setText('car-name', player.car.spec.name + (player.car.damage >= 1 ? ' — WRECKED' : '')); }
  document.body.classList.toggle('driving', inCar);
  let pr = '';
  if (inCar) { if (player.speed < 5 && (G.stage === 1 && Math.hypot(POI.shopDoor.x - player.x, POI.shopDoor.z - player.z) < 30 || G.stage === 3 && Math.hypot(POI.lampDoor.x - player.x, POI.lampDoor.z - player.z) < 40 || player.car.damage >= 1)) pr = 'Exit car'; } else { const c = nearestCar(); if (c) pr = 'Drive ' + c.spec.name; }
  if (last.pr !== pr) { last.pr = pr; $('prompt').classList.toggle('on', !!pr); $('prompt-text').textContent = pr; $('btn-act').classList.toggle('hint', !!pr); }
  $('btn-act').textContent = inCar ? 'EXIT' : 'ENTER';
  $('bust').classList.toggle('on', G.bust > 0.05); $('bust-fill').style.width = Math.round(G.bust * 100) + '%';
  if (flashT > 0) { flashT -= dt; if (flashT <= 0) $('flash').classList.remove('on'); }
  // minimap
  const W = mm.width, R = W / 2, s = W / 250;
  mctx.save(); mctx.clearRect(0, 0, W, W); mctx.beginPath(); mctx.arc(R, R, R, 0, 7); mctx.clip();
  mctx.fillStyle = '#0d1030'; mctx.fillRect(0, 0, W, W);
  mctx.translate(R, R); mctx.scale(s, s); mctx.translate(-(player.x + world.MAP.ox), -(player.z + world.MAP.oz)); mctx.drawImage(mapImg, 0, 0);
  mctx.translate(world.MAP.ox, world.MAP.oz);
  for (const c of cars) { if (c === player.car) continue; const pol = c.kind === 'police'; mctx.fillStyle = pol ? (Math.floor(G.time * 5) % 2 ? '#00e5ff' : '#ffb020') : c === G.courier ? '#19e0d8' : '#b9b3d6'; mctx.beginPath(); mctx.arc(c.x, c.z, pol ? 5 : 3, 0, 7); mctx.fill(); }
  mctx.restore();
  if (T) {
    let dx = (T.x - player.x) * s, dz = (T.z - player.z) * s; const l = Math.hypot(dx, dz), lim = R - 9; if (l > lim) { dx *= lim / l; dz *= lim / l; }
    mctx.save(); mctx.translate(R + dx, R + dz); mctx.rotate(Math.PI / 4); mctx.fillStyle = '#ffe14d'; mctx.strokeStyle = '#1a0f2e'; mctx.lineWidth = 2; const q = W * 0.035; mctx.fillRect(-q, -q, q * 2, q * 2); mctx.strokeRect(-q, -q, q * 2, q * 2); mctx.restore();
  }
  mctx.save(); mctx.translate(R, R); mctx.rotate(Math.PI - player.h); const a = W * 0.05; mctx.beginPath(); mctx.moveTo(0, -a * 1.3); mctx.lineTo(a * 0.85, a); mctx.lineTo(0, a * 0.5); mctx.lineTo(-a * 0.85, a); mctx.closePath(); mctx.fillStyle = '#fff'; mctx.strokeStyle = '#ff2bd6'; mctx.lineWidth = 2; mctx.fill(); mctx.stroke(); mctx.restore();
}

// ---------------------------------------------------------------- loop
function begin() {
  if (G.mode !== 'title' || startBtn.disabled) return;
  audio.init(); $('title').classList.remove('on'); document.body.classList.add('playing'); G.mode = 'play'; resetMission(false); showRadio(audio.stationInfo());
}
$('btn-start').addEventListener('click', begin);
$('btn-resume').addEventListener('click', togglePause);
$('btn-mute').addEventListener('click', () => { $('btn-mute').textContent = audio.toggleMute() ? 'Sound off' : 'Sound on'; });
$('btn-quit').addEventListener('click', () => { $('pause').classList.remove('on'); G.mode = 'play'; resetMission(false); });
$('btn-retry').addEventListener('click', () => { const cp = $('res-title').textContent !== 'ON AIR' && G.hasTape; $('result').classList.remove('on'); G.mode = 'play'; resetMission(cp); });
$('btn-restart').addEventListener('click', () => { $('result').classList.remove('on'); G.mode = 'play'; resetMission(false); });
$('btn-free').addEventListener('click', () => { $('result').classList.remove('on'); G.mode = 'play'; G.free = true; world.setGate(false); startStage(4); });
addEventListener('keydown', (e) => { if (e.code === 'KeyT' && !e.repeat && G.mode === 'play') { world.st.hour = (world.st.hour + 4) % 24; flash(world.st.hour >= 19.5 || world.st.hour < 5.5 ? 'NIGHT' : world.st.hour < 9 ? 'MORNING' : world.st.hour < 17 ? 'DAY' : 'SUNSET', 'Time of day', 1100); } });

for (let i = 0; i < (low ? 11 : 16); i++) spawnTraffic(0);
spawnParked();
G.courier = makeCar('coupe', COURIER_TINT, POI.carStart.x, POI.carStart.z, POI.carStart.h, 'parked');
player.ch.obj.position.set(player.x, world.groundY(player.x, player.z), player.z);
cam.yaw = 0;
startBtn.disabled = false; startBtn.textContent = startLabel;

let prev = performance.now(), acc = 0, manual = false, titleA = 0, fps = 60;
const STEP = 1 / 60;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - prev) / 1000); prev = now; if (dt > 0) fps += (1 / dt - fps) * 0.05;
  if (G.mode === 'play' && !manual) { acc += dt; let n = 0; while (acc >= STEP && n < 6) { update(STEP); acc -= STEP; n++; if (G.mode !== 'play') break; } if (n === 6) acc = 0; }
  if (G.mode === 'play' || G.mode === 'result') updateSubs(dt);
  const live = G.mode !== 'pause', adt = live ? dt : 0;
  if (G.mode === 'title') {
    titleA += dt * 0.05; G.time += dt;
    camera.position.set(-60 + Math.sin(titleA) * 150, 9 + Math.sin(titleA * 2) * 3, 214 + Math.cos(titleA) * 22); camera.lookAt(_v.set(-40 + Math.sin(titleA) * 70, 9, 120));
    for (const c of cars) if (c.kind === 'traffic') trafficAI(c, STEP);
    updatePeds(dt, camera.position);
  } else { updateTransition(adt); updateCamera(dt); updateHud(dt); }
  for (const c of cars) poseCar(c, Math.max(adt, 1e-4), camera.position);
  player.ch.mixer.update(adt); for (const p of peds) if (p.vis) p.ch.mixer.update(adt);
  const foc = player.car || player;
  world.update(adt, camera, renderer, G.mode === 'title' ? null : foc, timeRate);
  // night: headlights, tail lights and the player's real headlamp
  const night = world.st.night; headMat.opacity = night; tailMat.opacity = 0.12 + night * 0.7; brakeMat.opacity = 0.75 + night * 0.25; beamMat.opacity = night * 0.4;
  if (player.car && night > 0.05) { const c = player.car, fx = Math.sin(c.h), fz = Math.cos(c.h); headSpot.position.set(c.x + fx * c.dim.len * 0.4, c.y + 0.8, c.z + fz * c.dim.len * 0.4); headSpot.target.position.set(c.x + fx * 24, c.y - 0.6, c.z + fz * 24); headSpot.intensity = night * 900; } else headSpot.intensity = 0;
  renderer.toneMappingExposure = world.st.exposure; if (bloom) bloom.strength = world.st.bloom;
  const pc = player.car && G.mode !== 'title' ? player.car : null;
  audio.update({ inCar: !!pc, speed: pc ? pc.vf : 0, throttle: pc && Math.abs(controls().thr) > 0.1, slip: pc ? pc.slip : 0, soft: pc ? pc.soft : false, sirenDist: G.mode === 'play' ? police().reduce((m, c) => Math.min(m, c.ai.d || 999), 999) : 999, z: camera.position.z, paused: G.mode === 'pause' });
  renderer.info.reset();
  if (composer) composer.render(); else renderer.render(scene, camera);
}
requestAnimationFrame(frame);

// test / debug hooks (used by tidewire/tests)
window.__tw = {
  G, player, cars, peds, world, POI, cam, audio, renderer, camera, scene,
  setManual(v) { manual = v; }, setInput(o) { override = o; }, act, radio, begin,
  step(sec) { let n = Math.round(sec / STEP); while (n-- > 0 && G.mode === 'play') { update(STEP); updateTransition(STEP); } updateSubs(sec); },
  setTime(h, rate) { world.setTime(h, renderer); if (rate !== undefined) timeRate = rate; }, fps: () => fps, info: () => ({ ...renderer.info.render, ...world.stats, cars: cars.length, peds: peds.length }),
  police, nearestCar,
};
}
main().catch((e) => { console.error(e); const b = document.getElementById('btn-start'); if (b) b.textContent = 'Could not load — ' + (e && e.message || e); });
