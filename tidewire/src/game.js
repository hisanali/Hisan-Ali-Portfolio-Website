// Tidewire — Chapter One: "Dead Air". Main game: vehicles, traffic, patrol, mission, HUD.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildWorld, POI, Batch, rng32, SHORE_Z } from './world.js';
import { Audio } from './audio.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
const params = new URLSearchParams(location.search);
const coarse = matchMedia('(pointer: coarse)').matches;
if (coarse) document.body.classList.add('touch');

// ---------------------------------------------------------------- renderer
const canvas = $('tw-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.18;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x5a2350, 0.0026);
scene.background = new THREE.Color(0x1a0f2e);
const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 3000);
scene.add(new THREE.HemisphereLight(0x9a7fe8, 0x3a2040, 1.5));
const world = buildWorld(scene);
const sun = new THREE.DirectionalLight(0xff9a70, 1.9); sun.position.copy(world.sunDir).multiplyScalar(100); sun.position.y = 38; scene.add(sun);
const fill = new THREE.DirectionalLight(0x4fd8ff, 0.5); fill.position.set(60, 50, -80); scene.add(fill);

let composer = null;
const useFx = params.get('fx') ? params.get('fx') !== '0' : !coarse;
if (useFx) {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(512, 512), 0.34, 0.5, 0.9));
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
  coupe: { len: 4.3, w: 1.84, body: 0.46, cab: [1.5, 0.46, 1.9, -0.3], max: 37, accel: 15, brake: 26, grip: 7, name: 'Marlin GT' },
  sedan: { len: 4.5, w: 1.86, body: 0.55, cab: [1.6, 0.56, 2.3, -0.15], max: 29, accel: 10, brake: 22, grip: 7, name: 'Cresta sedan' },
  wagon: { len: 4.7, w: 1.86, body: 0.55, cab: [1.62, 0.6, 3.0, -0.6], max: 27, accel: 9, brake: 22, grip: 7, name: 'Dune wagon' },
  van: { len: 4.6, w: 1.96, body: 0.85, cab: [1.86, 0.8, 3.7, -0.35], max: 24, accel: 8, brake: 20, grip: 6.5, name: 'Pelican van' },
  patrol: { len: 4.6, w: 1.88, body: 0.55, cab: [1.6, 0.56, 2.3, -0.15], max: 34.5, accel: 14, brake: 26, grip: 7.5, name: 'Harbor Patrol cruiser' },
};
const CAR_COLORS = [0xf6a5c0, 0x7fe0d4, 0xffd28a, 0xe8e2d4, 0xd9414f, 0x6ec6ff, 0x9d6bff, 0x3b4a6b, 0xff8a4a, 0x2c2c38];
const bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true });
const lightMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
function gradTex(draw) { const c = document.createElement('canvas'); c.width = c.height = 64; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const shadowMat = new THREE.MeshBasicMaterial({ map: gradTex((g) => { const r = g.createRadialGradient(32, 32, 6, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,0.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false });
const beamMat = new THREE.MeshBasicMaterial({ map: gradTex((g) => { const r = g.createRadialGradient(32, 60, 2, 32, 34, 34); r.addColorStop(0, 'rgba(255,236,190,0.26)'); r.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });

const cars = [];
function makeCar(style, color, x, z, h, kind) {
  const S = STYLES[style], b = new Batch(), l = new Batch(), y0 = 0.3;
  const patrol = style === 'patrol';
  b.box(S.w, S.body, S.len, color, 0, y0, 0);
  const cab = new THREE.BoxGeometry(S.cab[0], S.cab[1], S.cab[2]); const p = cab.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * 0.84); p.setZ(i, p.getZ(i) * (style === 'van' ? 0.92 : 0.7) - (style === 'coupe' ? 0.15 : 0)); }
  b.add(cab, 0x141a2a, 0, y0 + S.body + S.cab[1] / 2, S.cab[3]);
  b.box(S.cab[0] * 0.8, 0.06, S.cab[2] * (style === 'van' ? 0.9 : 0.66), color, 0, y0 + S.body + S.cab[1], S.cab[3] - (style === 'coupe' ? 0.15 : 0));
  b.box(S.w + 0.06, 0.2, 0.22, 0x1a1a22, 0, y0 + 0.02, S.len / 2); b.box(S.w + 0.06, 0.2, 0.22, 0x1a1a22, 0, y0 + 0.02, -S.len / 2);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(new THREE.CylinderGeometry(0.34, 0.34, 0.26, 10), 0x0e0e14, sx * (S.w / 2 - 0.05), 0.34, sz * S.len * 0.31, 0, 0, Math.PI / 2);
  if (style === 'coupe') { b.box(S.w, 0.07, 0.34, color, 0, y0 + S.body + 0.26, -S.len / 2 + 0.2); b.box(0.1, 0.26, 0.1, 0x1a1a22, -0.7, y0 + S.body, -S.len / 2 + 0.2); b.box(0.1, 0.26, 0.1, 0x1a1a22, 0.7, y0 + S.body, -S.len / 2 + 0.2); b.box(0.34, 0.02, S.len * 0.98, 0xff2bd6, 0, y0 + S.body, 0); }
  if (patrol) { b.box(S.w + 0.03, 0.2, S.len * 0.6, 0x16a3a8, 0, y0 + 0.2, 0); b.box(1.2, 0.12, 0.3, 0x22222c, 0, y0 + S.body + S.cab[1] + 0.06, -0.1); }
  for (const sx of [-1, 1]) {
    l.box(0.42, 0.15, 0.06, 0xfff3c0, sx * (S.w / 2 - 0.36), y0 + S.body * 0.55, S.len / 2 + 0.01);
    l.box(style === 'coupe' ? 0.8 : 0.4, 0.14, 0.06, style === 'coupe' ? 0xff2bd6 : 0xff2030, sx * (S.w / 2 - (style === 'coupe' ? 0.45 : 0.34)), y0 + S.body * 0.6, -S.len / 2 - 0.01);
  }
  const g = new THREE.Group();
  const body = b.build(bodyMat), lights = l.build(lightMat);
  body.matrixAutoUpdate = true; g.add(body, lights);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(S.w + 1.4, S.len + 1.6), shadowMat); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.17; g.add(sh);
  const hb = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 12), beamMat); hb.rotation.x = -Math.PI / 2; hb.position.set(0, 0.19, S.len / 2 + 5.2); hb.renderOrder = 3; g.add(hb);
  const c = { style, spec: S, mesh: g, body, hb, x, z, h, vx: 0, vz: 0, vf: 0, vl: 0, damage: 0, kind, color, ai: null, sunk: false, hitCd: 0 };
  if (patrol) {
    c.bar = [0, 1].map((k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.26), new THREE.MeshBasicMaterial({ color: 0x00e5ff, toneMapped: false })); m.position.set(k ? 0.32 : -0.32, y0 + S.body + S.cab[1] + 0.2, -0.1); g.add(m); return m; });
  }
  g.position.set(x, 0, z); g.rotation.y = h; scene.add(g); cars.push(c); return c;
}
function removeCar(c) { scene.remove(c.mesh); c.mesh.traverse((o) => { if (o.geometry && o.material !== shadowMat && o.material !== beamMat) o.geometry.dispose(); }); const i = cars.indexOf(c); if (i >= 0) cars.splice(i, 1); }

const P = { x: 0, z: 0 };
let shake = 0;
function impact(c, v) {
  if (c === player.car) {
    if (v > 4) { c.damage = Math.min(1, c.damage + (v - 4) * 0.012); G.stats.hits++; }
    if (v > 2.5 && c.hitCd <= 0) { audio.crash(v); shake = Math.min(0.6, v * 0.03); c.hitCd = 0.25; }
  }
}
function stepCar(c, thr, steer, hand, dt) {
  const sp = c.spec, fx = Math.sin(c.h), fz = Math.cos(c.h);
  let vf = c.vx * fx + c.vz * fz, vl = -c.vx * fz + c.vz * fx;
  const max = sp.max * (1 - 0.5 * c.damage * c.damage) * (c.damage >= 1 ? 0.25 : 1);
  if (thr > 0) { if (vf < -0.5) vf += sp.brake * dt; else vf += sp.accel * thr * dt * Math.max(0, 1 - vf / max); } else if (thr < 0) { if (vf > 0.5) vf += sp.brake * thr * dt; else vf += sp.accel * 0.7 * thr * dt * Math.max(0, 1 + vf / (max * 0.35)); } else vf -= Math.sign(vf) * Math.min(Math.abs(vf), 2.2 * dt);
  vf -= vf * 0.1 * dt;
  if (hand) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 10 * dt);
  vl *= Math.exp(-(hand ? 1.6 : sp.grip) * dt);
  c.vx = fx * vf - fz * vl; c.vz = fz * vf + fx * vl;
  c.h -= steer * (2.4 / (1 + Math.abs(vf) / 20)) * (hand ? 1.4 : 1) * clamp(vf / 5, -1, 1) * dt;
  c.x += c.vx * dt; c.z += c.vz * dt; c.vf = vf; c.vl = vl; c.hitCd -= dt;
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

// ---------------------------------------------------------------- player character
const player = { x: POI.spawn.x, z: POI.spawn.z, h: 0, car: null, speed: 0, phase: 0, vx: 0, vz: 0 };
{
  const g = new THREE.Group(), mat = (c, e) => new THREE.MeshLambertMaterial({ color: c, emissive: e || 0, emissiveIntensity: 0.8 });
  const part = (w, h, d, c, x, y, z, parent = g, e) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c, e)); m.position.set(x, y, z); parent.add(m); return m; };
  part(0.5, 0.62, 0.28, 0x19c8c2, 0, 1.28, 0); part(0.52, 0.16, 0.3, 0xff2bd6, 0, 1.36, 0); part(0.46, 0.2, 0.26, 0x2a2440, 0, 0.9, 0);
  part(0.3, 0.3, 0.3, 0xe2a97e, 0, 1.76, 0); part(0.33, 0.14, 0.33, 0x2a1a3a, 0, 1.92, -0.02); part(0.38, 0.1, 0.1, 0xffe14d, 0, 1.86, 0); part(0.06, 0.2, 0.16, 0xffe14d, -0.19, 1.76, 0); part(0.06, 0.2, 0.16, 0xffe14d, 0.19, 1.76, 0);
  player.limbs = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.13, 0.84, 0); g.add(leg); part(0.19, 0.84, 0.21, 0x3b4a8b, 0, -0.42, 0, leg); part(0.2, 0.1, 0.3, 0xf4f1ea, 0, -0.82, 0.05, leg);
    const arm = new THREE.Group(); arm.position.set(s * 0.33, 1.55, 0); g.add(arm); part(0.14, 0.6, 0.15, 0x19c8c2, 0, -0.28, 0, arm); part(0.12, 0.12, 0.13, 0xe2a97e, 0, -0.62, 0, arm);
    player.limbs.push(leg, arm);
  }
  player.bag = part(0.34, 0.26, 0.14, 0x3a2a55, 0.1, 1.05, -0.22, g, 0x000000);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), shadowMat); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.17; g.add(sh);
  player.mesh = g; scene.add(g);
}

// ---------------------------------------------------------------- pedestrians
const PED_N = 26, peds = [];
const pedMesh = (() => {
  const b = new Batch(); b.box(0.36, 0.8, 0.24, 0x555566, 0, 0.14, 0); b.box(0.46, 0.62, 0.28, 0xffffff, 0, 0.94, 0); b.box(0.27, 0.27, 0.27, 0xe2b08e, 0, 1.6, 0);
  const m = new THREE.InstancedMesh(b.build(bodyMat).geometry, new THREE.MeshLambertMaterial({ vertexColors: true }), PED_N);
  m.frustumCulled = false; scene.add(m); return m;
})();
{
  const bl = world.blocks.filter((b) => b.type !== 'cannery'), c = new THREE.Color();
  for (let i = 0; i < PED_N; i++) { const b = pick(bl); peds.push({ b, t: rng() * 200, v: (rng() < 0.5 ? -1 : 1) * (1 + rng() * 0.7), dodge: 0 }); c.set(pick(CAR_COLORS)); pedMesh.setColorAt(i, c); }
}
const _d = new THREE.Object3D();
function updatePeds(dt) {
  const pc = player.car;
  peds.forEach((p, i) => {
    p.t += p.v * dt;
    const b = p.b, w = b.x1 - b.x0 - 3.2, d = b.z1 - b.z0 - 3.2, per = 2 * (w + d); let t = ((p.t % per) + per) % per, x, z, h;
    if (t < w) { x = b.x0 + 1.6 + t; z = b.z0 + 1.6; h = Math.PI / 2; } else if (t < w + d) { x = b.x1 - 1.6; z = b.z0 + 1.6 + t - w; h = 0; } else if (t < 2 * w + d) { x = b.x1 - 1.6 - (t - w - d); z = b.z1 - 1.6; h = -Math.PI / 2; } else { x = b.x0 + 1.6; z = b.z1 - 1.6 - (t - 2 * w - d); h = Math.PI; }
    if (p.v < 0) h += Math.PI;
    const near = pc && Math.abs(pc.vf) > 3 && Math.hypot(pc.x - x, pc.z - z) < 8;
    p.dodge += ((near ? 1 : 0) - p.dodge) * Math.min(1, dt * 6);
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, l = Math.hypot(cx - x, cz - z) || 1;
    x += (cx - x) / l * p.dodge * 2.6; z += (cz - z) / l * p.dodge * 2.6;
    _d.position.set(x, 0.14 + Math.abs(Math.sin(p.t * 3.2)) * 0.07, z); _d.rotation.set(0, h, 0); _d.updateMatrix(); pedMesh.setMatrixAt(i, _d.matrix);
  });
  pedMesh.instanceMatrix.needsUpdate = true;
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
    const c = makeCar(pick(['sedan', 'sedan', 'wagon', 'van', 'coupe']), pick(CAR_COLORS), x, z, Math.atan2(dx, dz), 'traffic');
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
  for (const [x, z, h] of spots) PARKED.push(makeCar(pick(['sedan', 'wagon', 'van', 'coupe']), pick(CAR_COLORS), x, z, h, 'parked'));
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
  const n = pick(cand); const c = makeCar('patrol', 0xf4f1ea, n.x, n.z, Math.atan2(px - n.x, pz - n.z), 'police');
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
  c.bar[0].material.color.setHex(on ? 0x00e5ff : 0x102030); c.bar[1].material.color.setHex(on ? 0x302010 : 0xffb020);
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
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 70, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); beam.position.y = 35;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.14, 6, 28), new THREE.MeshBasicMaterial({ color: 0xffe14d, toneMapped: false })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.3;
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

function placePlayer(x, z, h) { player.x = x; player.z = z; player.h = h; player.car = null; player.mesh.visible = true; cam.yaw = h; }
function startStage(n) {
  G.stage = n; $('obj-text').textContent = STAGES[n].text; $('objective').classList.toggle('free', n === 4);
  if (n === 4) $('obj-dist').textContent = '';
}
function resetMission(fromCheckpoint) {
  clearPolice(); subQ.length = 0; subT = 0; G.heat = 0; G.evade = 0; G.bust = 0; G.timerOn = false; G.said = {}; G.free = false;
  world.setGate(false); G.stats = { hits: 0, top: 0, time: 0 };
  if (G.courier) removeCar(G.courier);
  for (const c of cars.slice()) if (c.kind === 'abandoned' || c.sunk) removeCar(c);
  if (fromCheckpoint) {
    G.courier = makeCar('coupe', 0x12b5b0, POI.shopCar.x, POI.shopCar.z, POI.shopCar.h, 'parked');
    placePlayer(POI.shopDoor.x, POI.shopDoor.z + 0.6, 0); beginChase();
  } else {
    G.courier = makeCar('coupe', 0x12b5b0, POI.carStart.x, POI.carStart.z, POI.carStart.h, 'parked');
    placePlayer(POI.spawn.x, POI.spawn.z, 0); G.hasTape = false; startStage(0);
    say('MARA STATIC · on air', 'Good evening, Halcyon Reach. This is Tidewire ninety-nine point one, broadcasting from somewhere the Harbor Commission can\u2019t spell.', 6);
    say('MARA · private band', 'Juno, you up? Patrol torched our backup reels. The only clean master of tonight\u2019s show is at Wax Lagoon Records. Take the Marlin.', 6.5);
  }
  player.bag.material.emissive.setHex(G.hasTape ? 0xff2bd6 : 0);
  player.bag.material.color.setHex(G.hasTape ? 0xff2bd6 : 0x3a2a55);
}
function beginChase() {
  G.hasTape = true; G.timer = 105; G.timerOn = true; G.heat = 2; G.spawnCd = 0; startStage(2);
  player.bag.material.emissive.setHex(0xff2bd6); player.bag.material.color.setHex(0xff2bd6);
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
const cam = { yaw: 0, pitch: 0.3, off: 0, idle: 9, dist: 6 };
let override = null; // test hook
function act() {
  if (G.mode !== 'play') return;
  if (player.car) {
    const c = player.car; if (Math.abs(c.vf) > 5) return;
    const fx = Math.sin(c.h), fz = Math.cos(c.h);
    for (const s of [1, -1]) {
      const x = c.x + fz * 1.9 * s, z = c.z - fx * 1.9 * s; // s=1: driver side (left)
      if (!world.blocked(x, z) && world.isLand(x, z)) { player.car = null; player.x = x; player.z = z; player.h = c.h; player.mesh.visible = true; c.kind = c === G.courier ? 'parked' : 'abandoned'; cam.yaw = c.h + cam.off; cam.off = 0; audio.door(); return; }
    }
  } else {
    const c = nearestCar(); if (!c) return;
    if (c.kind === 'traffic') { crime('jack'); spawnTraffic(150); }
    c.kind = 'player'; c.ai = null; player.car = c; player.mesh.visible = false; cam.off = wrap(cam.yaw - c.h); cam.idle = 9; audio.door();
    if (G.stage === 0) { startStage(1); say('MARA · private band', 'Dial stays on 99.1 — courier\u2019s privilege. Head up into Palmetto Heights. Ozzie doesn\u2019t open the door for engines, so park it and knock.', 6.5); }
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
  // --- player
  if (player.car) {
    const c = player.car;
    stepCar(c, c.damage >= 1 && C.thr > 0 ? C.thr * 0.5 : C.thr, C.steer, C.hand, dt);
    player.x = c.x; player.z = c.z; player.h = c.h; player.speed = Math.abs(c.vf); player.vx = c.vx; player.vz = c.vz;
    G.stats.top = Math.max(G.stats.top, player.speed);
    c.body.rotation.z += (clamp(c.vl * 0.03, -0.12, 0.12) - c.body.rotation.z) * Math.min(1, dt * 8);
    if (c.sunk) { audio.splash(); if (G.stage !== 4 && G.stage !== 0 && G.stage !== 1) return fail('water'); const dead = c; player.car = null; removeCar(dead); if (dead === G.courier) G.courier = makeCar('coupe', 0x12b5b0, POI.carStart.x, POI.carStart.z, POI.carStart.h, 'parked'); placePlayer(POI.spawn.x, POI.spawn.z, 0); flash('WASHED UP', 'The Marlin is back at the bait shop', 2200); }
  } else {
    const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw);
    let mvx = fx * -C.my - fz * C.mx, mvz = fz * -C.my + fx * C.mx; const l = Math.hypot(mvx, mvz);
    if (l > 0.05) {
      const sp = (C.run ? 8.2 : 4.6) * Math.min(1, l); mvx /= l; mvz /= l;
      player.h += wrap(Math.atan2(mvx, mvz) - player.h) * Math.min(1, dt * 12);
      const nx = player.x + mvx * sp * dt, nz = player.z + mvz * sp * dt;
      if (world.isLand(nx, nz)) { player.x = nx; player.z = nz; }
      player.speed = sp; player.phase += dt * sp * 1.9; player.vx = mvx * sp; player.vz = mvz * sp;
      stepSnd -= dt * sp; if (stepSnd <= 0) { audio.step_(); stepSnd = 2.6; }
    } else { player.speed = 0; player.vx = player.vz = 0; player.phase += (Math.round(player.phase / Math.PI) * Math.PI - player.phase) * Math.min(1, dt * 10); }
    P.x = player.x; P.z = player.z; world.resolveCircle(P, 0.45); player.x = P.x; player.z = P.z;
    for (const c of cars) { const dx = player.x - c.x, dz = player.z - c.z, d = Math.hypot(dx, dz); if (d < 1.9 && d > 0.01) { player.x = c.x + dx / d * 1.9; player.z = c.z + dz / d * 1.9; } }
    const sw = Math.sin(player.phase) * Math.min(1, player.speed / 4) * 0.85;
    player.limbs[0].rotation.x = sw; player.limbs[2].rotation.x = -sw; player.limbs[1].rotation.x = -sw * 0.8; player.limbs[3].rotation.x = sw * 0.8;
    player.mesh.position.set(player.x, 0.14 + Math.abs(Math.cos(player.phase)) * 0.05 * Math.min(1, player.speed / 4), player.z); player.mesh.rotation.y = player.h;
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
  for (const c of cars) { c.mesh.position.set(c.x, c.sunk ? -1.2 : 0, c.z); c.mesh.rotation.y = c.h; c.hb.visible = c.kind !== 'parked' && c.kind !== 'abandoned'; }
  updatePeds(dt);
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
  let tx, tz, ty, dist, yaw;
  if (player.car) {
    const c = player.car; cam.idle += dt;
    if (cam.idle > 1.4) cam.off += wrap((c.vf < -2 ? Math.PI : 0) - cam.off) * Math.min(1, dt * 3);
    const want = c.h + cam.off; cam.yaw += wrap(want - cam.yaw) * Math.min(1, dt * 6);
    tx = c.x; tz = c.z; ty = 1.5; dist = 8.2 + player.speed * 0.07; yaw = cam.yaw;
    camera.fov += (60 + player.speed * 0.42 - camera.fov) * Math.min(1, dt * 3);
  } else {
    cam.idle += dt;
    if (cam.idle > 1.6 && player.speed > 0.5) { const df = wrap(player.h - cam.yaw); if (Math.abs(df) < 2.3) cam.yaw += df * Math.min(1, dt * 1.6); }
    tx = player.x; tz = player.z; ty = 1.65; dist = 5.4; yaw = cam.yaw;
    camera.fov += (60 - camera.fov) * Math.min(1, dt * 3);
  }
  camera.updateProjectionMatrix();
  const cp = Math.cos(cam.pitch), sx = -Math.sin(yaw) * cp, sz = -Math.cos(yaw) * cp;
  let ok = dist;
  for (let i = 1; i <= 10; i++) { const t = (i / 10) * dist; if (world.blocked(tx + sx * t, tz + sz * t)) { ok = Math.max(1.1, t - dist / 10 - 0.3); break; } }
  cam.dist += (ok - cam.dist) * Math.min(1, dt * (ok < cam.dist ? 20 : 4));
  const sh = shake > 0 ? shake : 0; shake -= dt * 1.5;
  camera.position.set(tx + sx * cam.dist + (Math.random() - 0.5) * sh, ty + Math.sin(cam.pitch) * cam.dist + 0.4 + Math.max(0, dist - cam.dist) * 0.45 + (Math.random() - 0.5) * sh, tz + sz * cam.dist);
  camera.lookAt(_v.set(tx, ty + 0.5, tz));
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
  if (G.mode !== 'title') return;
  audio.init(); $('title').classList.remove('on'); document.body.classList.add('playing'); G.mode = 'play'; resetMission(false); showRadio(audio.stationInfo());
}
$('btn-start').addEventListener('click', begin);
$('btn-resume').addEventListener('click', togglePause);
$('btn-mute').addEventListener('click', () => { $('btn-mute').textContent = audio.toggleMute() ? 'Sound off' : 'Sound on'; });
$('btn-quit').addEventListener('click', () => { $('pause').classList.remove('on'); G.mode = 'play'; resetMission(false); });
$('btn-retry').addEventListener('click', () => { const cp = $('res-title').textContent !== 'ON AIR' && G.hasTape; $('result').classList.remove('on'); G.mode = 'play'; resetMission(cp); });
$('btn-restart').addEventListener('click', () => { $('result').classList.remove('on'); G.mode = 'play'; resetMission(false); });
$('btn-free').addEventListener('click', () => { $('result').classList.remove('on'); G.mode = 'play'; G.free = true; world.setGate(false); startStage(4); });

for (let i = 0; i < 16; i++) spawnTraffic(0);
spawnParked();
G.courier = makeCar('coupe', 0x12b5b0, POI.carStart.x, POI.carStart.z, POI.carStart.h, 'parked');
for (const c of cars) c.hb.visible = c.kind === 'traffic';
player.mesh.position.set(player.x, 0.14, player.z);
cam.yaw = 0;

let prev = performance.now(), acc = 0, manual = false, titleA = 0;
const STEP = 1 / 60;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - prev) / 1000); prev = now;
  if (G.mode === 'play' && !manual) { acc += dt; let n = 0; while (acc >= STEP && n < 6) { update(STEP); acc -= STEP; n++; if (G.mode !== 'play') break; } if (n === 6) acc = 0; }
  if (G.mode === 'play' || G.mode === 'result') updateSubs(dt);
  if (G.mode === 'title') {
    titleA += dt * 0.06; camera.position.set(-60 + Math.sin(titleA) * 150, 16 + Math.sin(titleA * 2) * 4, 236 + Math.cos(titleA) * 26); camera.lookAt(_v.set(-40 + Math.sin(titleA) * 60, 14, 120));
    for (const c of cars) if (c.kind === 'traffic') { trafficAI(c, STEP); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h; }
    updatePeds(dt);
  } else { updateCamera(dt); updateHud(dt); }
  world.update(G.mode === 'pause' ? 0 : dt, camera);
  audio.update({ inCar: !!player.car && G.mode !== 'title', speed: player.car ? player.car.vf : 0, throttle: player.car && Math.abs(controls().thr) > 0.1, sirenDist: G.mode === 'play' ? police().reduce((m, c) => Math.min(m, c.ai.d || 999), 999) : 999, z: camera.position.z, paused: G.mode === 'pause' });
  if (composer) composer.render(); else renderer.render(scene, camera);
}
requestAnimationFrame(frame);

// test / debug hooks (used by tidewire/tests)
window.__tw = {
  G, player, cars, world, POI, cam, audio,
  setManual(v) { manual = v; }, setInput(o) { override = o; }, act, radio, begin,
  step(sec) { let n = Math.round(sec / STEP); while (n-- > 0 && G.mode === 'play') update(STEP); updateSubs(sec); },
  police, nearestCar,
};
