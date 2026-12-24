// Brings the street to life after play has begun: loads the people and the traffic, runs them, and draws the signals.
import * as THREE from 'three';
import { open } from './unpack.js';
import { texture } from './hero.js';
import { Crowd, clipsOf } from './crowd.js';
import { Fleet } from './fleet.js';
import { Traffic } from './traffic.js';
import { People } from './people.js';
import { MOVING } from './ground.js';
import { city, gather } from './city.js';
import { Build, place } from './build.js';
import { audio } from './audio.js';

export class Life {
  constructor(world, tier) { this.world = world; this.tier = tier; this.net = city(); this.heads = []; this.fr = new THREE.Frustum(); this.pv = new THREE.Matrix4(); this.ball = new THREE.Sphere(new THREE.Vector3(), 2); this.on = 1; }
  async load(motion) {
    const t = this.tier, S = this.world.scene, [pp, cc, pt] = await Promise.all([open('assets/people.bin'), open('assets/crowd.bin'), texture(t ? 'people.webp' : 'people-1024.webp', 1, 4)]); this.crowd = new Crowd(S, pp, clipsOf(cc, motion), pt, t ? 38 : 22, t); this.people = new People(this.net, this.crowd, t ? 38 : 22); gather(this.people);
    const [tb, tt] = await Promise.all([open('assets/traffic.bin'), texture('traffic.webp', 1, 4, 'none')]); this.fleet = new Fleet(S, tb, tt, 40, t); this.traffic = new Traffic(this.net, this.fleet, t ? 20 : 13); this.signals(); this.ready = 1;
  }
  /** two poles at each controlled crossing, a lamp head for drivers and a small one for walkers */
  signals() {
    const b = new Build(), lamp = [], W = this.world; const head = (x, z, yaw, c, ped) => { const m = place(x, 0, z, yaw); b.at(m); const y = ped ? 2.1 : 2.55, h = ped ? .52 : .86; b.box('metal', -.15, .15, y, y + h, -.02, .16, 0x15191c); b.at(null); for (let i = 0; i < (ped ? 2 : 3); i++) { const o = new THREE.Vector3(0, y + h - .15 - i * (ped ? .23 : .27), .168).applyMatrix4(m); lamp.push({ m: place(o.x, o.y, o.z, yaw, ped ? .085 : .1), c, ped, i }); } };
    for (const c of this.net.crossings) if (c.kind === 'signal') { const s = Math.sin(c.yaw), k = Math.cos(c.yaw), P = (al, ac) => [c.x + s * al + k * ac, c.z + k * al - s * ac]; for (const q of [1, -1]) { // q 1: the lane going the road's own way, on its right
      const [x, z] = P(-2.7 * q, -(c.w + .55) * q); b.cyl('metal', x, 0, z, .07, .06, 3.5, 8, 0x2c3338); b.box('metal', x - .07, x + .07, 1.0, 1.22, z - .09, z + .09, 0xc79a2a); head(x, z, c.yaw + (q > 0 ? Math.PI : 0), c, 0); const [x2, z2] = P(2.7 * q, -(c.w + .55) * q); b.cyl('metal', x2, 0, z2, .055, .05, 2.75, 8, 0x2c3338); head(x2, z2, c.yaw + (q > 0 ? Math.PI / 2 : -Math.PI / 2), c, 1); } }
    for (const n of this.net.nodes.values()) if (n.signal) for (const l of n.in) { const e = l.p.at(-1), a = l.p.at(-2), d = Math.hypot(e[0] - a[0], e[1] - a[1]), dx = (e[0] - a[0]) / d, dz = (e[1] - a[1]) / d, o = l.road.w - (l.road.lane || 1.75) + .6, x = e[0] - dz * o, z = e[1] + dx * o, net = this.net, c = { walk: 0, get state() { const k = net.allowed(l); return k === 1 ? 'go' : k ? 'amber' : 'stop'; } }; b.cyl('metal', x, 0, z, .08, .07, 3.6, 8, 0x2c3338); b.box('metal', x - .08, x + .08, 1.0, 1.22, z - .09, z + .09, 0xc79a2a); head(x, z, Math.atan2(dx, dz) + Math.PI, c, 0); }
    b.done(W.scene, W.m, { cell: 160 }); const o = this.lamps = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), new THREE.MeshBasicMaterial({ toneMapped: false }), lamp.length); lamp.forEach((l, i) => { o.setMatrixAt(i, l.m); o.setColorAt(i, OFF[0]); }); o.frustumCulled = false; W.scene.add(o); this.heads = lamp;
  }
  shine() { let ch = 0; this.heads.forEach((l, i) => { const c = l.c, w = c.walk === 1 || c.walk === 2 && (c.t * 2.4) % 1 < .5, k = l.ped ? (l.i === 1) === !!w && !(c.walk === 2 && !w) : c.state === 'stop' ? l.i === 0 : c.state === 'amber' ? l.i === 1 : l.i === 2; if (l.was === k) return; l.was = k; ch = 1; const n = l.ped ? l.i * 2 : l.i; this.lamps.setColorAt(i, k ? ON[n] : OFF[n]); }); if (ch) this.lamps.instanceColor.needsUpdate = true; }
  update(dt, camera, player, rides, driving) {
    if (!this.ready || !this.on) return; this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); const seen = (x, z) => { this.ball.center.set(x, 1, z); return this.fr.intersectsSphere(this.ball); }, W = this.world, h = W.hour, quiet = h > 1 && h < 5.5 ? .25 : h < 7 || h > 23 ? .55 : 1;
    const P0 = { x: player.x, z: player.z, r: .26, v: player.speed, yaw: player.yaw, foot: player.mode === 'foot' }, T = this.traffic, F = this.people; T.density = quiet; F.density = quiet * (1 - .55 * W.w.rain); if (!this.begun) { this.begun = 1; T.fill(P0, T.max * .7); F.hour = h; F.fill(P0, this.tier ? 14 : 8); }
    const things = F.onRoad(); if (P0.foot) things.push(P0); for (const r of rides) { r.drive.body.v = r.drive.u; things.push(r.drive.body); } const cars = []; for (const m of MOVING) if (m.hl) cars.push(m);
    this.net.lights(dt); T.clock = (T.clock || 0) + dt; T.stock(dt, P0, seen); T.update(dt, things, W.lit > .35 ? 1 : 0); for (const c of T.cars.filter(c => c.gone)) T.drop(c); F.stock(dt, P0, seen, h); F.update(dt, P0, cars); this.shine();
    if (T.horn) { const d = Math.hypot(T.horn.x - P0.x, T.horn.z - P0.z); if (d < 60) audio.beep(1 - d / 60); T.horn = 0; } let hum = 0; for (const c of T.cars) { const d = Math.hypot(c.x - camera.position.x, c.z - camera.position.z); hum += (c.v / 13) / (1 + (d / 7) ** 2); } this.hum = Math.min(1.4, hum); void driving;
  }
  /** after the camera has moved for this frame */
  draw(dt, camera) { if (!this.ready) return; this.crowd.update(dt, camera); this.fleet.draw(this.traffic.cars, camera); }
}
const col = (r, g, b) => new THREE.Color(r, g, b), ON = [col(1.6, .06, .03), col(1.6, .75, .05), col(.05, 1.3, .45)], OFF = [col(.05, .008, .006), col(.05, .028, .005), col(.004, .04, .018)];
