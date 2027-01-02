// The valley railway in the world: two stations, the track and its fences, the train itself, the people who
// use it, and the player's own seat in the open coach.

import * as THREE from 'three';
import { Builder, MAT } from '../gfx/builder';
import { randomLook, staffLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { COACH_SEATS, type RestSpot } from '../config/rest';
import type { Player } from '../world/actors';
import { nightLens } from '../gfx/night';
import { luggage, planterBox, streetClock } from './furniture';
import type { Perch } from './park';
import { railing } from './park-kit';
import { placer } from './placer';
import { RAILS, railY } from './plan';
import * as K from './rail-kit';
import { Bore, hollow } from './bore';
import { AHEAD, EDGE, FACE, HALF, LEG, RAIL_DECKS, RAMP, WIDE, due, seam, stationName, trainAt, type Train } from './rails';
import { solid } from './solids';
import type { Town } from './town';
import { RIDING, WAITING, turnOf } from './folk';

export interface Stations { perches: Perch[]; missed: string[] }
/** The doorway of each station's building, on the platform, and where a member of staff stands. */
const HOUSES = [{ x: RAILS[0].x + EDGE + 2 * WIDE + K.HALL.hd + 0.06, z: -3 }, { x: RAILS[1].x + EDGE + 2 * WIDE + K.HALT.hd + 0.04, z: -8 }];
const DOOR = [{ x: RAILS[0].x + EDGE + 2 * WIDE + 0.1, z: -3 }, { x: RAILS[1].x + EDGE + 2 * WIDE + 0.1, z: -8 }];
const GUARD = [{ x: RAILS[0].x + EDGE + 1.4, z: 11.4 }, { x: RAILS[1].x + EDGE + 1.4, z: 1.6 }];

export function stations(t: Town, statics: Builder, glow: Builder): Stations {
  const missed: string[] = [], perches: Perch[] = [], { put, who, bench, land } = placer(t, missed, perches), { clutter, solids, night, signs } = t;
  const both = (x: number, y: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void) => { statics.push(x, y, z, ry); glow.push(x, y, z, ry); f(statics, glow); statics.pop(); glow.pop(); };
  const wall = (x0: number, z0: number, x1: number, z1: number, thick = 0.08, tall = false) => solids.add(solid((x0 + x1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, z1 - z0) / 2, thick, Math.atan2(z0 - z1, x1 - x0), tall));
  /** Railings between two points at one height. */
  const bar = (x0: number, z0: number, x1: number, z1: number, y: number, color: number) => { const l = Math.hypot(x1 - x0, z1 - z0); clutter.put((x0 + x1) / 2, y, (z0 + z1) / 2, Math.atan2(z0 - z1, x1 - x0), b => railing(b, -l / 2, l / 2, 0, color)); wall(x0, z0, x1, z1); };
  /** Post and rail along the line, following the ground. */
  const fence = (x: number, z0: number, z1: number) => { for (let z = z0, n = Math.max(1, Math.round((z1 - z0) / 5)), l = (z1 - z0) / n, i = 0; i < n; i++, z += l) clutter.put(x, land(x, z + l / 2), z + l / 2, Math.PI / 2, b => K.fence(b, l)); wall(x, z0, x, z1); };
  RAILS.forEach((r, i) => {
    const air = i === 0, [d, ramp] = [RAIL_DECKS[i * 2], RAIL_DECKS[i * 2 + 1]], [z0, z1] = r.platform, edge = r.x + EDGE, back = edge + 2 * WIDE, y = d.y, bed = railY(r, z1), house = HOUSES[i], trim = air ? 0x2f6f6c : 0xf0e4c6;
    K.track(statics, r);
    both(r.x, bed, r.buffers, 0, b => K.stops(b)); wall(r.x - 1.6, r.buffers + 0.3, r.x + 1.6, r.buffers + 0.3, 0.4);
    both(r.x, railY(r, r.portal), FACE[i], 0, b => K.portal(b, i + 1)); wall(r.x - 5.6, FACE[i] - 0.2, r.x + 5.6, FACE[i] - 0.2, 0.7, true);
    for (const s of [-1, 1]) wall(r.x + s * 5.6, FACE[i], r.x + s * 5.8, FACE[i] + 6.4, 0.45, true);
    both(d.x, y, d.z, 0, b => K.platform(b, d.hw, d.hd, -1, !air, 1.1));
    // The ramp at the end, its top laid along the slope.
    both(ramp.x, ramp.y, ramp.z, 0, b => { const a = Math.atan2(ramp.fall, 2 * RAMP), l = 2 * RAMP / Math.cos(a); b.box(2 * WIDE, 0.1, l, air ? 0xc9bda3 : 0xb08a5e, 0, -0.1, 0, { rx: a }); b.box(2 * WIDE - 0.12, 0.7, l - 0.1, air ? 0xa85f45 : 0x5d4030, 0, -0.8, 0, { rx: a }); });
    // Nobody steps off the edge: the way on is through the doors.
    wall(edge + 0.12, z0, edge + 0.12, z1 + 2 * RAMP, 0.1);
    fence(r.x - 3, FACE[i] + 6.6, r.buffers + 2); fence(r.x + 3, FACE[i] + 6.6, z0 - 0.2);
    { const z = r.buffers + 2, l = edge - r.x + 3; clutter.put(r.x - 3 + l / 2, land(r.x, z), z, 0, b => K.fence(b, l)); wall(r.x - 3, z, edge, z); }
    bar(edge + 0.2, z0 + 0.12, back, z0 + 0.12, y, trim);
    const hw = air ? K.HALL.hw : K.HALT.hw, hd = air ? K.HALL.hd : K.HALT.hd;
    bar(back - 0.1, z0 + 0.12, back - 0.1, house.z - hw - 0.05, y, trim); if (air) bar(back - 0.1, house.z + hw + 0.05, back - 0.1, 6.6, y, trim);
    both(house.x, y, house.z, -Math.PI / 2, (b, lit) => air ? K.hall(b, lit) : K.halt(b, lit)); solids.add(solid(house.x, house.z, hw, hd, -Math.PI / 2, true));
    t.lots.push(solid(house.x, house.z, hw, hd, -Math.PI / 2));
    // Names, facing the building and the train.
    for (const z of air ? [-10.4, 9.4] : [-17.2, 0.4]) { const x = back - (air ? 0.62 : 0.55); put('name board', x, z, -Math.PI / 2, 1.5, 0.08, b => K.nameBoard(b, air ? 0x2f6f6c : 0x7a4632), { y }); for (const s of [-1, 1]) signs.add('rail', i, x + s * 0.052, y + 1.49, z, s * Math.PI / 2, 2.5, 0.4, true); }
    signs.add('rail', i, back - (air ? 0.22 : 0.02), y + (air ? 3.02 : 2.62), house.z + (air ? 2.9 : 0), -Math.PI / 2, air ? 3 : 2.6, 0.4, true);
    both(back - (air ? 0.16 : 0.0), y + (air ? 2.76 : 2.4), house.z + (air ? 2.9 : 0), -Math.PI / 2, b => { b.box(air ? 3.2 : 2.8, 0.5, 0.05, air ? 0x2f6f6c : 0x7a4632, 0, 0, -0.03, { r: 0.02 }); });
    if (air) {
      const l = 9.6; both(d.x + 0.3, y, d.z + 0.2, 0, (b, lit) => K.canopy(b, lit, l)); for (let k = 0; k < 5; k++) solids.add(solid(d.x + 0.3, d.z + 0.2 - l + 0.9 + k * (2 * l - 1.8) / 4, 0.16, 0.16));
      for (let k = 0; k < 4; k++) night.fixture(d.x + 0.3, y + 2.8, d.z + 0.2 - l + 0.9 + (k + 0.5) * (2 * l - 1.8) / 4, 0.3, 0xffd592, 5.5, 0.9);
      put('station clock', back + 1.4, 15.4, 0, 0.36, 0.36, streetClock); night.fixture(back + 1.4, land(back + 1.4, 15.4) + 3.9, 15.4, 0.4, 0xffe0a0, 4, 0.6);
      put('cases', d.x + 1.5, 4.1, -Math.PI / 2, 0.7, 0.3, b => luggage(b, 4), { y }); put('barrow', back + 1.0, 9.4, 0.5, 0.5, 0.95, b => K.barrow(b));
      for (const z of [-9.1, 6.4]) if (bench('platform bench', back - 0.62, z + (z < 0 ? 0 : 0.6), -Math.PI / 2, z > 0)) { /* seats people and player */ }
      put('tubs', back - 0.5, 13.1, -Math.PI / 2, 0.7, 0.2, b => planterBox(b, 1.4, 3), { y }); put('tubs', edge + 3.1, 17.9, 0, 0.7, 0.2, b => planterBox(b, 1.4, 5), { y: land(edge + 3.1, 17.9), must: false });
    } else {
      put('churns', back - 0.78, -13.1, 0, 0.35, 0.35, b => K.churns(b), { y }); put('barrow', back + 1.3, -1.9, 2.2, 0.5, 0.95, b => K.barrow(b));
      bench('halt bench', back - 0.55, -10.6, -Math.PI / 2, true); bench('halt bench', back - 0.55, -3.2, -Math.PI / 2, false);
      for (const z of [-19, -15.7]) put('tubs', back - 0.5, z, -Math.PI / 2, 0.6, 0.2, b => planterBox(b, 1.2, Math.round(-z)), { y, must: false });
      for (const s of [-1, 1]) night.fixture(back - 1.1 + 0, y + 1.86, house.z + s * 1.5, 0.28, 0xffc878, 4.2, 0.9);
      for (const z of [-14.4, 3.2]) { put('lamp', back - 0.54, z, -Math.PI / 2, 0.12, 0.12, (b, lit) => { b.cyl(0.05, 0.08, 2.5, 0x5d4030, 0, 0, 0, { seg: 7 }); b.box(0.05, 0.05, 0.5, 0x34393c, 0, 2.4, 0.2); b.box(0.2, 0.26, 0.2, 0x34393c, 0, 2.1, 0.42, { r: 0.02 }); lit.box(0.16, 0.18, 0.22, 0xffd592, 0, 2.14, 0.42); }, { y }); night.fixture(back - 0.96, y + 2.22, z, 0.26, 0xffc878, 4.4, 0.85); }
      who(back + 2.2, 3.4, -2.2, 'talk'); who(back + 3.1, 2.9, 0.9, 'talk');
    }
    // The signal stands past the end of the platform, on the side of the building.
    both(r.x + 2.1, railY(r, z0 - 3), z0 - 3, 0, b => K.signalPost(b)); solids.add(solid(r.x + 2.1, z0 - 3, 0.1, 0.1));
  });
  return { perches, missed };
}

const TAU = Math.PI * 2, PUFFS = 22, GAP = 0.34;
interface Traveller { look: Look; line: number; from: { x: number; z: number }; door: number }

export class Railway {
  readonly group = new THREE.Group(); readonly train: Train = trainAt(0);
  /** The player has a seat in the open coach. */
  riding = false;
  private t = 0; private cars: { g: THREE.Group; off: number; doors: THREE.Group[] }[] = []; private axles: THREE.Object3D[] = []; private rods!: THREE.Object3D; private arms: THREE.Object3D[] = [];
  private puffs: THREE.InstancedMesh; private then: Train = trainAt(0); private m = new THREE.Matrix4(); private rolled = 0; private last = 0;
  private roof!: THREE.Object3D; private folk: { going: Traveller[]; coming: Traveller[]; riders: Look[] }[] = []; private guards: Look[];
  private told = -1; private under = false; private bores: Bore[]; private deep = 0;
  readonly veil = document.createElement('div');
  constructor(private player: Player, private relocated: (x: number, z: number) => void, private say: (t: string, s?: number) => void, private ground: (x: number, z: number) => number, layer: HTMLElement) {
    const part = (f: (b: Builder, lit: Builder) => void, off: number) => {
      const g = new THREE.Group(), b = new Builder(), lit = new Builder(); f(b, lit); g.add(b.mesh(MAT.solid, true));
      if (!lit.empty) { const m = new THREE.Mesh(lit.geometry(), nightLens); m.renderOrder = 2; g.add(m); }
      const car = { g, off, doors: [] as THREE.Group[] }; this.cars.push(car); this.group.add(g); return car;
    };
    const e = part(K.engine, K.ENGINE), s = part(K.saloon, K.SALOON); part(K.openCoach, K.OPEN); this.roof = part(K.openRoof, K.OPEN).g;
    const ax = new Builder(); K.axle(ax); const one = ax.mesh(MAT.solid, false);
    for (const z of K.AXLES) { const a = one.clone(); a.position.set(0, K.WHEEL, z); e.g.add(a); this.axles.push(a); }
    const rd = new Builder(); K.rods(rd); this.rods = rd.mesh(MAT.solid, false); e.g.add(this.rods);
    const db = new Builder(), dl = new Builder(); K.door(db, dl); const leaf = db.geometry(), pane = dl.geometry();
    for (const x of [-1, 1]) for (const z of [-2.3, 2.3]) { const g = new THREE.Group(), a = new THREE.Mesh(leaf, MAT.solid), c = new THREE.Mesh(pane, nightLens); c.renderOrder = 2; g.add(a, c); g.position.set(x * 1.1, 0, z); s.g.add(g); s.doors.push(g); }
    for (const r of RAILS) { const b = new Builder(); K.signalArm(b); const a = b.mesh(MAT.solid, false); a.position.set(r.x + 2.1, railY(r, r.platform[0] - 3) + 3.75, r.platform[0] - 3); this.arms.push(a); this.group.add(a); }
    this.puffs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.42, 1), new THREE.MeshLambertMaterial({ color: 0xf3eee2 }), PUFFS); this.puffs.frustumCulled = false; this.group.add(this.puffs);
    this.guards = [0, 1].map(i => ({ ...staffLook({ shirt: i ? 0x4f7a6b : 0x2f4f6f, pants: 0x2b2f3a, hat: 'cap', hatColor: i ? 0x3f6b4c : 0x26364a }, i * 3 + 1), apron: 0 }));
    for (let k = 0; k < 6; k++) { const crowd = (n: number, line: number): Traveller[] => Array.from({ length: n }, (_, i) => ({ look: { ...randomLook(), bag: 0 }, line, from: { x: RAILS[line].x + EDGE + 1.3 + 0.7 * (i % 2), z: 0 }, door: i })); this.folk.push({ going: crowd(3, k % 2), coming: crowd(3, k % 2), riders: Array.from({ length: 3 }, () => ({ ...randomLook(), bag: 0 })) }); }
    this.bores = RAILS.map((r, i) => new Bore(r, FACE[i], i ? 62 : 108)); for (const b of this.bores) this.group.add(b.group);
    this.veil.className = 'vl-veil'; layer.prepend(this.veil);
  }
  /** Which platform the player stands on, if any. */
  private get platform() { const p = this.player; return RAILS.findIndex((r, i) => p.x > r.x + EDGE - 0.2 && p.x < r.x + EDGE + 2 * WIDE + 0.2 && p.z > r.platform[0] && p.z < r.platform[1] + 1 && Math.abs(p.y - RAIL_DECKS[i * 2].y) < 0.5); }
  /** The gap in the side of the open coach, on the platform. */
  private gate(at: number) { return { x: RAILS[at].x + EDGE + 0.62, z: this.train.z + AHEAD[at] * K.OPEN }; }
  private get canBoard() { const p = this.player, g = this.gate(this.train.at); return !this.riding && this.train.doors > 0.5 && this.platform === this.train.at && Math.hypot(p.x - g.x, p.z - g.z) < 4.2 && !p.unavailable && !p.stack.count; }
  /** What the button offers here. */
  spot(): { label: string } | undefined {
    if (this.riding) return { label: this.train.doors > 0.5 ? 'Get off' : 'Next stop' };
    return this.canBoard ? { label: 'Board the train' } : undefined;
  }
  use() {
    if (this.riding) {
      if (this.train.doors > 0.5) this.alight(this.train.at); else { const to = 1 - this.train.trip % 2; this.say(`Next stop ${stationName(this.train.phase < LEG.dwell ? this.train.at : to)}`); }
      return true;
    }
    if (!this.canBoard) return false;
    const p = this.player; this.riding = true; p.vx = p.vz = 0; p.bikeSelected = p.cycling = false;
    p.restAt({ id: 'train', group: 'train', kind: 'dining', label: 'Get off', x: p.x, y: p.y, z: p.z, rot: p.rot, exitX: p.x, exitZ: p.z, seat: COACH_SEATS.train } as RestSpot);
    // The view turns round with them, to look along the train.
    this.seat(); this.relocated(p.x, p.z); this.say(`All aboard for ${stationName(1 - this.train.at)}`); return true;
  }
  private alight(at: number) { const p = this.player, g = this.gate(at); this.riding = false; p.restAt(undefined); p.x = g.x + 0.4; p.z = g.z; p.y = this.ground(p.x, p.z); this.relocated(p.x, p.z); }
  /** Where the player would be if the game were closed now: on the platform the train last left or stands at. */
  exit() { if (!this.riding) return undefined; const i = this.train.phase < LEG.dwell + LEG.out ? this.train.trip % 2 : 1 - this.train.trip % 2; return { x: RAILS[i].x + EDGE + 1.6, z: (RAILS[i].platform[0] + RAILS[i].platform[1]) / 2 + 4 }; }
  /** Put the player on the last bench, which looks along the whole train. */
  private seat() {
    const p = this.player, { at, z } = this.train, a = AHEAD[at], [u, f] = K.BENCHES[0], v = K.OPEN + u, wz = z + a * v;
    p.x = RAILS[at].x + a * -0.45; p.z = wz; p.y = railY(RAILS[at], wz) + K.RAIL_TOP + K.FLOOR - 0.03; p.rot = a * f > 0 ? 0 : Math.PI; p.vx = p.vz = 0;
  }
  update(dt: number, seconds: number, eye?: { z: number }) {
    this.t = seconds; const was = this.train.at; trainAt(seconds, this.train);
    this.rolled += this.train.speed * dt;
    if (this.riding) {
      this.seat(); this.player.animate(dt, 0, 1);
      if (this.train.at !== was) this.relocated(this.player.x, this.player.z);
      const face = FACE[this.train.at], z = this.player.z; this.under = this.train.under || z < face + 2.5 || (!!eye && eye.z < face + 1.2 && z < face + 16);
      const in_ = Math.max(0, Math.min(1, (face - (eye && Math.abs(eye.z - z) < 12 ? (eye.z + z) / 2 : z)) / 9)); this.deep = this.train.under ? 1 : in_;
    } else { this.under = false; this.deep = 0; }
    // A word about the next train, once each time the player walks on to a platform.
    const on = this.riding ? -1 : this.platform;
    if (on >= 0 && this.told !== on) { const s = Math.round(due(seconds, on)); this.say(s ? `Next train for ${stationName(1 - on)} in ${Math.max(5, Math.round(s / 5) * 5)} seconds` : `This train is for ${stationName(1 - on)}`, 4); }
    this.told = on;
  }
  get dark() { return this.under; }
  /** What a passenger sees in the tunnel: the lining, the train they sit in, and how much of it the steam hides. */
  get sight() { return { lined: this.bores[this.train.at].lined, train: this.cars.every(c => c.g.visible), steam: Number(this.veil.style.opacity) }; }
  /** What the tunnel does to the picture: how dark it is round the passenger, the light of the lamp they pass, and the room there is for the eye. */
  get tunnel() { const b = this.bores[this.train.at]; return this.under ? { deep: this.deep, lamp: b.lamplight(this.player.z), ...b.room } : undefined; }
  /** How near the engine is, how fast it runs, and whether it should whistle: for the ear. */
  sound() {
    const { at, z, phase, speed, under } = this.train, p = this.player, d = Math.hypot(RAILS[at].x - p.x, z + AHEAD[at] * K.ENGINE - p.z);
    return { near: under ? this.riding ? 0.7 : 0 : Math.max(0, 1 - d / 95), speed, whistle: (phase > LEG.dwell - 1.4 && phase < LEG.dwell - 0.6) || (phase > HALF - LEG.in + 1 && phase < HALF - LEG.in + 1.8) };
  }
  private chimney(tr: Train, out: { x: number; y: number; z: number }) { const r = RAILS[tr.at], z = tr.z + AHEAD[tr.at] * (K.ENGINE + 2.6); out.x = r.x; out.z = z; out.y = railY(r, z) + K.RAIL_TOP + 2.95; return !tr.under && z > FACE[tr.at] + 1; }
  draw(chars: CharacterRenderer, time: number, behind: boolean, night = 0) {
    const { train } = this, r = RAILS[train.at], a = AHEAD[train.at], p = this.player, face = FACE[train.at];
    for (const c of this.cars) {
      const z = train.z + a * c.off, y0 = railY(r, z - 2.4), y1 = railY(r, z + 2.4);
      c.g.visible = this.riding || !train.under && z > face - 5; if (!c.g.visible) continue;
      c.g.position.set(r.x, (y0 + y1) / 2 + K.RAIL_TOP, z); c.g.rotation.set(0, a > 0 ? 0 : Math.PI, 0); c.g.rotateX(-a * Math.atan2(y1 - y0, 4.8));
      if (train.speed > 0.3) c.g.position.y += 0.008 * Math.sin(this.rolled * 3 + c.off);
      c.doors.forEach((d, i) => { const side = i < 2 ? -1 : 1, open = side * a > 0 ? train.doors : 0, k = Math.min(1, open * 3); d.position.x = side * (1.1 + 0.085 * k); d.position.z = (i % 2 ? 2.3 : -2.3) + (i % 2 ? -1 : 1) * 0.96 * open; });
    }
    this.roof.visible &&= !this.riding || behind;
    const spin = this.rolled / K.WHEEL; for (const x of this.axles) x.rotation.x = spin;
    this.rods.position.set(0, K.WHEEL + 0.2 * Math.cos(spin), 0.2 * Math.sin(spin));
    this.arms.forEach((arm, i) => { const go = train.at === i && !train.under ? Math.max(0, Math.min(1, train.phase < HALF - LEG.in ? (train.phase - LEG.dwell + 5) / 0.8 : (HALF - 3 - train.phase) / 0.8)) : 0; arm.rotation.z = 0.7 * go; });
    // Cotton-wool smoke: each puff belongs to a moment, and drifts from where the chimney was then.
    const q = { x: 0, y: 0, z: 0 }, first = Math.floor(this.t / GAP); let n = 0;
    if (Math.abs(p.x - r.x) < 220) for (let i = 0; i < PUFFS; i++) {
      const born = (first - i) * GAP, age = (this.t - born) / (PUFFS * GAP); trainAt(born, this.then);
      if (this.then.at !== train.at || !this.chimney(this.then, q) || (this.then.speed < 0.2 && (first - i) % 3)) continue;
      const w = first - i, k = (0.5 + 1.5 * Math.sqrt(age)) * (this.then.speed < 0.2 ? 0.55 : 0.85) * Math.min(1, (1 - age) * 3);
      this.m.makeScale(k * 1.12, k, k * 1.05); this.m.setPosition(q.x + 0.25 * Math.sin(w * 2.4) * age + 2.2 * age * age, q.y + 3.6 * Math.sqrt(age) * (0.8 + 0.2 * Math.sin(w * 1.7)), q.z + 0.3 * Math.cos(w * 3.1) * age); this.puffs.setMatrixAt(n++, this.m);
    }
    this.puffs.count = n; this.puffs.visible = n > 0; this.puffs.instanceMatrix.needsUpdate = true;
    if (Math.hypot(p.x - r.x, p.z - train.z) < 80 || RAILS.some(o => Math.hypot(p.x - o.x, p.z) < 70)) this.people(chars, time);
    hollow.uBore.value.w = 0; this.bores.forEach((b, i) => b.open(this.riding && i === train.at, p.z, night));
    // A cloud of the engine's own steam rolls over the coach where the line joins the other side.
    this.veil.style.opacity = this.riding ? String(Math.max(0, Math.min(1, 1.35 - seam(train) / 0.75))) : '0';
  }
  private pose = (phase: number, stride = 0): Pose => ({ phase, stride, carrying: false, sitting: false, hop: 0, lookAround: stride ? 0 : 0.4 * Math.sin(phase * 0.23) });
  private people(chars: CharacterRenderer, time: number) {
    const { train } = this, { phase, trip } = train;
    GUARD.forEach((g, i) => {
      if (Math.hypot(g.x - this.player.x, g.z - this.player.z) > 70) return;
      const wave = train.at === i && phase > LEG.dwell - 4 && phase < LEG.dwell + 1.5;
      chars.draw(g.x, RAIL_DECKS[i * 2].y, g.z, wave ? -Math.PI / 2 - 0.7 : -Math.PI / 2 + 0.5 * Math.sin(time * 0.13 + i * 2), this.guards[i], { ...this.pose(time * 1.5 + i), deed: wave ? 'signal' : 'behind' });
    });
    // Three people come out of the station before each train and get on; three get off and walk in.
    const walk = (t: Traveller, way: { x: number; z: number }[], u: number, y: number) => {
      let left = u * 1.35; if (left < 0) return false;
      for (let i = 1; i < way.length; i++) { const a = way[i - 1], b = way[i], l = Math.hypot(b.x - a.x, b.z - a.z); if (left < l) { const k = left / l; chars.draw(a.x + (b.x - a.x) * k, y, a.z + (b.z - a.z) * k, Math.atan2(b.x - a.x, b.z - a.z), t.look, this.pose(left * 4.4, 1)); return true; } left -= l; }
      return false;
    };
    const length = (way: { x: number; z: number }[]) => { let l = 0; for (let i = 1; i < way.length; i++) l += Math.hypot(way[i].x - way[i - 1].x, way[i].z - way[i - 1].z); return l; };
    for (const at of [0, 1]) {
      const door = DOOR[at], y = RAIL_DECKS[at * 2].y, r = RAILS[at], n = trip % 2 === at ? trip : trip + 1, clock = trip % 2 === at ? phase : phase - HALF, crowd = this.folk[((n % 6) + 6) % 6], a = AHEAD[at], rest = [1, -6.6][at];
      if (Math.hypot(r.x - this.player.x, this.player.z) > 80) continue;
      const inside = { x: door.x + 1.15, z: door.z }, step = { x: door.x - 0.7, z: door.z };
      crowd.going.forEach((t, i) => {
        const dz = rest + a * (i % 2 ? 2.3 : -2.3), wait = { x: r.x + EDGE + 1.5 + 0.55 * (i % 3), z: dz + (i - 1) * 0.75 }, sill = { x: r.x + EDGE - 0.2, z: dz }, coach = { x: r.x + 0.3, z: dz };
        const out = [inside, step, wait], from = -17 + i * 2.2, l = length(out) / 1.35, on = 10 + i * 1.7;
        if (clock < from) return; if (clock < from + l) { walk(t, out, clock - from, y); return; }
        if (clock < on) { chars.draw(wait.x, y, wait.z, -Math.PI / 2 + 0.3 * (i - 1), t.look, { ...this.pose(time * 1.5 + i * 2), deed: turnOf(WAITING, time, i * 4.1) }); return; }
        walk(t, [wait, { x: sill.x + 0.6, z: dz }, sill, coach], clock - on, y);
      });
      crowd.coming.forEach((t, i) => { const dz = rest + a * (i % 2 ? 2.3 : -2.3); walk(t, [{ x: r.x + 0.3, z: dz }, { x: r.x + EDGE + 0.9, z: dz }, { x: step.x - 0.3 * i, z: step.z + 0.3 * (i - 1) }, inside], clock - 2.2 - i * 1.5, y); });
    }
    // Company in the open coach, all the way.
    if ((this.riding || !train.under) && Math.hypot(RAILS[train.at].x - this.player.x, train.z - this.player.z) < 80) {
      const r = RAILS[train.at], a = AHEAD[train.at], crowd = this.folk[((Math.floor((trip + (phase > LEG.dwell / 2 ? 1 : 0)) / 2) % 6) + 6) % 6];
      crowd.riders.forEach((look, i) => { const [u, f] = K.BENCHES[[1, 2, 3][i]], z = train.z + a * (K.OPEN + u); if (!this.riding && z < FACE[train.at] - 1) return; chars.draw(r.x + a * [0.5, -0.4, 0.45][i], railY(r, z) + K.RAIL_TOP + K.FLOOR - 0.03, z, a * f > 0 ? 0 : Math.PI, look, { ...this.pose(time * 1.6 + i * 2), deed: turnOf(RIDING, time, i * 5.9), sitting: true, seat: COACH_SEATS.train, wave: i === 1 && train.speed > 1 ? 0.8 : 0 }); });
    }
  }
}
