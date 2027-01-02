// Brings the street to life after play has begun: loads the people and the traffic, runs them, and draws the signals.
import * as THREE from 'three';
import { open } from './unpack.js';
import { texture } from './hero.js';
import { Crowd, clipsOf } from './crowd.js';
import { Fleet } from './fleet.js';
import { Traffic } from './traffic.js';
import { People } from './people.js';
import { Crew } from './crew.js';
import { MOVING, BAYS, height } from './ground.js';
import { YARD } from './map.js';
import { PARKED, KERB, YARDCARS } from './venues.js';
import { Match } from './match.js';
import { Sport, LAB } from './sport.js';
import { Smoke } from './smoke.js';
import { Birds } from './birds.js';
import { Beasts } from './beasts.js';
import { rng } from './build-rng.js';
import { city, gather } from './city.js';
import { Build, place } from './build.js';
import { audio } from './audio.js';

import { Trades } from './craft.js';
import { SEASIDE } from './start.js';
export class Life {
  constructor(world, tier) { this.world = world; this.tier = tier; this.net = city(); this.heads = []; this.fr = new THREE.Frustum(); this.pv = new THREE.Matrix4(); this.ball = new THREE.Sphere(new THREE.Vector3(), 2); this.on = 1; }
  async load(motion) {
    const t = this.tier, S = this.world.scene, [pp, cc, pt, pf] = await Promise.all([open('assets/people.bin'), open('assets/crowd.bin'), texture(t ? 'people.webp' : 'people-1024.webp', 1, 4), texture(t ? 'folds.webp' : 'folds-1024.webp', 0, 4)]); this.crowd = new Crowd(S, pp, clipsOf(cc, motion), pt, t ? 84 : 54, t, pf); this.crew = new Crew(this.crowd, t ? 26 : 14, t); this.people = new People(this.net, this.crowd, t ? 58 : 40); gather(this.people, this.world.shops); this.lab = LAB; this.sport = new Sport(this.people, S, t); this.trades = new Trades(this.people, this.world); this.match = new Match(this.people, S, t); this.smoke = new Smoke(S, this.world.u.t);
    const [tb, tt] = await Promise.all([open('assets/traffic.bin'), texture('traffic.webp', 1, 4, 'none')]); this.fleet = new Fleet(S, tb, tt, 64, t); this.traffic = new Traffic(this.net, this.fleet, t ? 24 : 17); this.traffic.gone = c => this.crew.leave(c); this.park(); this.birds = new Birds(S, t); this.beasts = new Beasts(S, t); this.signals(); this.ready = 1;
  }
  /** cars left in the bays along the front, nose to tail; the space by the flat and the ones by the café stay free for you */
  park() { const r = rng(41), F = this.fleet, C = [[.86, .87, .87], [.80, .80, .78], [.55, .57, .59], [.30, .32, .34], [.03, .033, .037], [.42, .05, .045], [.06, .11, .24], [.62, .55, .42], [.86, .87, .87]]; this.still = []; for (const [a, b] of BAYS) for (let x = a + 3.4 + r.r(0, .8); x < b - 3; x += r.r(5.8, 7.3)) { if (Math.abs(x + 9) < 8.5 || x > 82 && x < 104) continue; if (r() < .3) { x += r.r(0, 3); continue; } const back = r() < .22, type = F.type(r.pick(['sedan', 'suv', 'suv', 'hatch', 'pickup', 'wagon', 'sedan', 'van'])), T = F.types[type], c = { type, x, y: 0, z: 13.4 + r.r(-.12, .1), yaw: (back ? -1 : 1) * Math.PI / 2 + r.r(-.055, .055), col: r.pick(C), lit: [0, 0, 0, 0], steer: r() < .4 ? 0 : r.r(-.42, .42), spin: r() * 6 }; c.y = height(c.x, c.z); c.body = { x: c.x, z: c.z, yaw: c.yaw, hw: T.hw, hl: T.len / 2, v: 0, still: 1 }; this.still.push(c); } this.homes = YARD.map(([x, z, yaw, s]) => { const q = rng(s); return { type: F.type(q.pick(['suv', 'sedan', 'suv', 'wagon', 'hatch'])), x, y: 0, z, yaw, col: q.pick(C), lit: [0, 0, 0, 0], steer: 0, spin: 1 }; }); this.calls = [...PARKED, ...KERB, ...YARDCARS].map(([x, z, yaw, k, paint], i) => { const q = rng(i * 7919 + 13); q(); q(); const type = F.type(k), T = F.types[type]; return { type, x, y: 0, z, yaw, col: paint || q.pick(C), lit: [0, 0, 0, 0], steer: q.r(-.3, .3), spin: 1, body: { x, z, yaw, hw: T.hw, hl: T.len / 2, v: 0, still: 1 } }; }); this.homes.push(...this.calls); }
  /** what you hear of the people and the water around you */
  sounds(dt, P, h) { this.ear = (this.ear || 0) - dt; if (this.ear > 0) return; this.ear = .09 + Math.random() * .16; let k = 0, who = null; for (const a of this.people.list) { if (a.act !== 'talk' && a.act !== 'call') continue; const d = Math.hypot(a.p.x - P.x, a.p.z - P.z); if (d < 22 && Math.random() < .5) { const v = 1 / (1 + (d / 3.2) ** 2); if (v > k) { k = v; who = a; } } } if (who && Math.sin(this.traffic.clock * .9 + who.seed * 20) > -.3) audio.voice(k, who.m); const q = Math.random(); if (SEASIDE && P.z < 12 && P.z > -45 && q < .10) audio.lap(1 / (1 + ((P.z + 5) / 9) ** 2)); if ((h > 19.5 || h < 5) && q > .72) audio.cricket(.4 + .6 * Math.random()); if (SEASIDE && q > .9988 && h > 6) audio.ship(); this.strum = (this.strum ?? 4) - .17; if (SEASIDE && this.strum < 0 && h > 8) { const d = Math.min(Math.hypot(P.x + 310, P.z - 243), Math.hypot(P.x + 97.6, P.z - 1.3) + 9); this.strum = 3; if (d < 34) this.strum = audio.oud(1 / (1 + (d / 9) ** 2)) + .6 + Math.random() * 2.5; } }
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
    const P0 = { x: player.x, z: player.z, r: .26, v: player.speed, yaw: player.yaw, foot: player.mode === 'foot' }, T = this.traffic, F = this.people; T.density = quiet; F.density = quiet * (1 - .55 * W.w.rain); if (!this.begun) { this.begun = 1; T.fill(P0, T.max * .7); F.hour = h; F.fill(P0, this.tier ? 26 : 17); this.still = this.still.filter(c => !rides.some(r => Math.hypot(r.drive.body.x - c.x, r.drive.body.z - c.z) < 5.6)); for (const c of [...this.still, ...this.calls]) MOVING.add(c.body); }
    const things = F.onRoad(); if (P0.foot) things.push(P0); for (const r of rides) { r.drive.body.v = r.drive.u; things.push(r.drive.body); } const cars = []; for (const m of MOVING) if (m.hl) cars.push(m);
    this.net.lights(dt); T.clock = (T.clock || 0) + dt; T.stock(dt, P0, seen); T.update(dt, things, W.lit > .35 ? 1 : 0); for (const c of T.cars.filter(c => c.gone)) T.drop(c); F.stock(dt, P0, seen, h); F.update(dt, P0, cars); this.match.update(dt, P0, h); this.trades.update(dt, P0); this.sport.update(dt, P0, h); this.shine(); this.birds.update(dt, P0, T.cars, W.lit); this.beasts.update(dt, P0, h); this.sounds(dt, P0, h);
    if (T.horn) { const d = Math.hypot(T.horn.x - P0.x, T.horn.z - P0.z); if (d < 60) audio.beep(1 - d / 60); T.horn = 0; } let hum = 0; for (const c of T.cars) { const d = Math.hypot(c.x - camera.position.x, c.z - camera.position.z); hum += (c.v / 13) / (1 + (d / 7) ** 2); } this.hum = Math.min(1.4, hum); void driving;
  }
  /** after the camera has moved for this frame */
  draw(dt, camera) { if (!this.ready) return; this.crew.update(this.traffic.cars, this.fleet.types, camera.position); this.crowd.update(dt, camera); this.smoke.update(camera, 1 - this.world.lit, this.world.hour, innerHeight * (window.devicePixelRatio || 1)); const p = camera.position; this.fleet.draw(this.traffic.cars.concat(this.still, this.homes.filter(c => Math.abs(c.x - p.x) < 90 && Math.abs(c.z - p.z) < 90)), camera); }
}
const col = (r, g, b) => new THREE.Color(r, g, b), ON = [col(1.6, .06, .03), col(1.6, .75, .05), col(.05, 1.3, .45)], OFF = [col(.05, .008, .006), col(.05, .028, .005), col(.004, .04, .018)];
