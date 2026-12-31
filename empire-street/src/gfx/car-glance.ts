// The inside of every other car: what can be seen through the glass from the pavement. The shell is opened as
// it is for a car somebody gets into, but the room behind it is a plain one, a tenth of the work to draw, and
// shared by every car of the same shape. Opening a shell is slow, so it is done a few milliseconds a frame.

import * as THREE from 'three';
import type { DriveKind, VehicleSpec } from '../valley/vehicles';
import type { CarCabin } from './car-body';
import type { Seats } from './car-seats';
import { openSeats } from './car-seats';
import { Builder, MAT, crafted, shade } from './builder';
import { CAR_GLASS, SHELLS, opening, planCabin, type CabinPlan, type Shell } from './car-cabin';
import { pad, sheet, trimOf } from './car-interior';
import { randomLook, type CharacterRenderer, type Look, type Pose } from './characters';

const BLACK = 0x17191c, v = new THREE.Vector3(), lerp = THREE.MathUtils.lerp, smooth = THREE.MathUtils.smoothstep;

/** What one shape of car looks like inside. */
interface Room { plan: CabinPlan; seats: Seats; shell?: Shell; count: number; room?: THREE.BufferGeometry; wheel?: THREE.BufferGeometry; sitters: THREE.BufferGeometry[] }

/** The way in from the glass down to the carpet, all round, with the lining of the roof over it. */
function lining(b: Builder, g: CarCabin, P: CabinPlan, shell: Shell, liner: number, card: number, strip: number) {
  const X = P.wide - 0.02, us = Array.from({ length: 25 }, (_, i) => i / 24), inward = (p: THREE.Vector3, d: number) => { p.x = Math.max(0, p.x - d); p.z -= Math.sign(p.z - P.z) * d; return p; };
  for (const side of [1, -1]) {
    const at = (p: THREE.Vector3) => { p.x *= side; return p; };
    const roof = sheet(us.map(u => [...[0, 0.35, 0.7, 0.97].map(k => at(inward(g.skin(u, k, new THREE.Vector3()), 0.03 + 0.01 * k))), ...[0.4, 1].map(q => { const p = g.lid(u, q, new THREE.Vector3()); p.y -= 0.036; return at(p); })]), side > 0);
    const cut = shell.line(roof); if (cut.index!.count) b.custom(cut, liner, 0, 0, 0, { k: 'plain' });
    // Sills, then the doors and what closes the room off fore and aft.
    const foot = (u: number, d: number, y?: number) => { const p = inward(g.skin(u, 0.01, new THREE.Vector3()), d); p.x = Math.min(p.x, y === undefined ? 9 : X); p.z = THREE.MathUtils.clamp(p.z, P.back, P.front); if (y !== undefined) p.y = y; return at(p); };
    b.custom(sheet(us.map(u => { const y = g.skin(u, 0, v).y; return [foot(u, 0.004), foot(u, 0.05, y + 0.004), foot(u, 0.06, y - 0.05)]; }), side < 0), strip, 0, 0, 0, { k: 'plain' });
    b.custom(sheet(us.map(u => { const y = g.skin(u, 0, v).y; return [foot(u, 0.055, y - 0.03), foot(u, 0.05, lerp(y, P.floor, 0.45)), foot(u, 0.07, P.floor - 0.01)]; }), side < 0), card, 0, 0, 0, { k: 'plain' });
  }
  const e = shell.edges, pos: number[] = [], ix: number[] = []; for (let i = 0; i < e.length; i += 12) { const o = pos.length / 3; for (const [q, far] of [[0, 0], [3, 0], [3, 0.046], [0, 0.046]]) pos.push(e[i + q] - e[i + 6 + q] * far, e[i + q + 1] - e[i + 7 + q] * far, e[i + q + 2] - e[i + 8 + q] * far); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  if (ix.length) { const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); r.setIndex(ix); r.computeVertexNormals(); b.custom(r, 0x222428, 0, 0, 0, { k: 'rubber' }); }
}

function furnish(kind: DriveKind, P: CabinPlan, g: CarCabin, shell: Shell): THREE.BufferGeometry {
  const T = trimOf(kind), b = new Builder(), s = P.scale, X = P.wide - 0.02, W = Math.min(0.52 * Math.max(s, 0.86), 2 * P.side - 0.13), top = P.cushion;
  lining(b, g, P, shell, T.liner, T.lower, T.dash);
  b.box(2 * X, 0.014, P.front - P.back, T.carpet, 0, P.floor - 0.012, (P.front + P.back) / 2, { k: 'cloth' });
  const seat = (x: number, z: number, w: number, heads: number[]) => {
    b.box(w * 0.86, Math.max(0.04, top - 0.12 * s - P.floor), 0.4 * s, BLACK, x, P.floor, z + 0.06 * s, { k: 'plain' });
    pad(b, w, 0.15 * s, 0.52 * s, T.seat, x, top - 0.075 * s, z + 0.09 * s, T.hide, { r: 0.05 * s, n: [6, 3, 4], form: p => { if (p.y > 0) p.y += 0.03 * s * smooth(Math.abs(p.x) / w * 2, 0.55, 0.92); } });
    pad(b, w * 0.97, 0.6 * s, 0.13 * s, T.seat, x, top + 0.25 * s, z - 0.235 * s, T.hide, { r: 0.05 * s, rx: -0.2, n: [6, 5, 3], form: p => { if (heads.length === 1) p.x *= 1 - 0.2 * smooth(p.y / (0.6 * s) + 0.5, 0.55, 1.05); if (p.z > 0) p.z += 0.036 * s * smooth(Math.abs(p.x) / w * 2, 0.55, 0.92); } });
    for (const h of heads) {
      const iw = w / heads.length * 0.54; pad(b, iw, 0.03 * s, 0.4 * s, T.insert, x + h, top - 0.004 * s, z + 0.1 * s, T.hide, { r: 0.012 * s, n: [2, 1, 2] }); pad(b, iw, 0.42 * s, 0.03 * s, T.insert, x + h, top + 0.24 * s, z - 0.17 * s, T.hide, { r: 0.012 * s, rx: -0.2, n: [2, 2, 1] });
      pad(b, 0.25 * s, 0.14 * s, 0.075 * s, T.seat, x + h, top + 0.62 * s, z - 0.31 * s, T.hide, { r: 0.035 * s, rx: -0.2, n: [4, 3, 2] });
    }
  };
  for (const q of [-1, 1]) seat(q * P.side, P.z, W, [0]);
  for (const r of P.rows) { const w = Math.min(2 * X - 0.05, 2 * P.side + W); seat(0, r, w, [-w / 4, w / 4]); }
  // Dashboard: a soft top that runs up to the screen, a strip of trim, the hood over the dials, and a screen in the middle.
  const deep = Math.max(0.12, P.front - P.face), mid = P.face + deep / 2, D = P.dash;
  pad(b, 2 * X - 0.02, 0.2, deep, T.dash, 0, D - 0.115, mid, 'plain', { r: 0.05, n: [6, 4, 4], form: p => { if (p.y > 0) p.y -= 0.02 * smooth(-p.z, 0, deep / 2); } });
  pad(b, 2 * X - 0.06, 0.24, deep * 0.8, T.lower, 0, D - 0.31, mid + 0.03, 'plain', { r: 0.04, n: [4, 3, 3] }); b.box(2 * X - 0.12, 0.022, 0.014, T.strip, 0, D - 0.15, P.face - 0.003, { k: T.stripK });
  pad(b, 0.34 * Math.max(0.8, s), 0.1, 0.13, T.dash, -P.side, D - 0.02, P.face + 0.06, 'plain', { r: 0.045, n: [6, 4, 3] }); b.box(0.24 * s, 0.05, 0.006, 0x0f1418, -P.side, D - 0.055, P.face - 0.008, { k: 'lacquer', rx: -0.2 }); b.box(0.2, 0.11, 0.014, 0x10161b, 0, D - 0.07, P.face - 0.012, { r: 0.006, k: 'lacquer' });
  // Between the seats, and the mirror.
  const cw = Math.max(0.08, Math.min(0.24, 2 * P.side - W - 0.02)); pad(b, cw, Math.max(0.12, top - P.floor - 0.02), Math.max(0.3, P.face - P.z + 0.28), T.lower, 0, (P.floor + top) / 2, (P.face + P.z) / 2 - 0.1, 'plain', { r: 0.03, n: [3, 3, 4] }); b.cyl(0.014, 0.018, 0.09, BLACK, 0, top - 0.02, P.face - 0.16, { seg: 8, k: 'plain' }); b.sphere(0.022, T.strip, 0, top + 0.075, P.face - 0.16, { seg: 8, k: T.stripK });
  const head = g.skin(0, 0.86, v); pad(b, 0.21, 0.06, 0.026, BLACK, 0, head.y - 0.05, head.z - 0.1, 'plain', { r: 0.02, n: [4, 3, 2] });
  for (const q of [-1, 1]) pad(b, 0.05, 0.05, 0.34 * s, T.dash, q * (X - 0.035), top + 0.13 * s, P.z + 0.1, 'plain', { r: 0.02, n: [2, 2, 3] });
  // The column, from the back of the wheel into the dashboard.
  const R = P.wheel, far = Math.max(0.06, (P.face + 0.05 - R.z) / Math.cos(R.tilt)); b.cyl(0.03, 0.036, far, BLACK, -P.side, R.y - Math.sin(R.tilt) * far / 2 - far / 2, R.z + Math.cos(R.tilt) * far / 2, { rx: Math.PI / 2 + R.tilt, seg: 10, k: 'plain' });
  return b.geometry();
}
function rim(kind: DriveKind, r: number) {
  const T = trimOf(kind), b = new Builder(); b.torus(r, 0.0155, 0x202225, 0, 0, 0, { seg: 22, rings: 6, k: 'rubber' }); pad(b, 0.14, 0.1, 0.04, 0x2a2c30, 0, 0, 0, 'rubber', { r: 0.03, n: [4, 4, 2] });
  for (const q of [-1, 1]) b.box(r * 0.7, 0.03, 0.016, T.strip, q * r * 0.64, -0.012, 0.004, { k: 'steel' }); b.box(0.03, r * 0.7, 0.016, 0x25272b, 0, -r * 0.95, 0.004, { k: 'rubber' }); return b.geometry();
}

/** Somebody at the wheel, for when they are too far off to make out: head, hair, shoulders and both arms up to the rim. */
const HAIR = [0x2c211c, 0x5a3a26, 0x8f6a3f, 0x1d1a1a], SKIN = [0xe2b08c, 0xa66f4a, 0xc98f68, 0x6f4a35], COAT = [0x4b6a88, 0xa65243, 0x5d7a54, 0xb79a5e];
function sitter(P: CabinPlan, n: number) {
  const b = new Builder(), s = P.scale, x = -P.side, y = P.hip, z = P.z - 0.05 * s, coat = COAT[n], skin = SKIN[n], R = P.wheel;
  pad(b, 0.4 * s, 0.5 * s, 0.24 * s, coat, x, y + 0.24 * s, z - 0.02 * s, 'cloth', { r: 0.1 * s, rx: -0.12, n: [5, 5, 4] }); b.capsule(0.05 * s, 0.05 * s, skin, x, y + 0.53 * s, z - 0.03 * s, { seg: 8, k: 'plain' });
  b.sphere(0.135 * s, skin, x, y + 0.7 * s, z + 0.0, { sx: 0.92, sy: 1.12, seg: 12, rings: 8, k: 'plain' }); b.sphere(0.15 * s, HAIR[n], x, y + 0.745 * s, z - 0.028 * s, { sx: 0.95, sy: 1.0, seg: 12, rings: 8, k: 'cloth' });
  const limb = (a: THREE.Vector3, c: THREE.Vector3, r: number, color: number) => { const d = c.clone().sub(a), g = new THREE.CapsuleGeometry(r, d.length(), 2, 7); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); b.custom(g, color, (a.x + c.x) / 2, (a.y + c.y) / 2, (a.z + c.z) / 2, { k: 'cloth' }); };
  for (const q of [-1, 1]) {
    const sh = new THREE.Vector3(x + q * 0.19 * s, y + 0.42 * s, z), hand = new THREE.Vector3(x + q * R.radius, R.y, R.z - 0.01), elbow = sh.clone().lerp(hand, 0.5); elbow.y -= 0.1 * s; elbow.x += q * 0.05 * s; limb(sh, elbow, 0.05 * s, coat); limb(elbow, hand, 0.04 * s, coat); b.sphere(0.042 * s, skin, hand.x, hand.y, hand.z, { seg: 8, rings: 6, k: 'plain' });
    limb(new THREE.Vector3(x + q * 0.09 * s, y + 0.02, z + 0.06 * s), new THREE.Vector3(x + q * 0.11 * s, Math.min(y + 0.08, P.dash - 0.3), z + 0.42 * s), 0.07 * s, shade(coat, -0.55));
  }
  return b.geometry();
}

const AT_WHEEL: Pose = { phase: 0, stride: 0, carrying: false, sitting: true, carSeat: 'driver', hop: 0 };
const rooms = new Map<string, Room>(), painted = new Map<string, WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>>();
/** The opened body in the colours of another car of the same shape. Everything but the colour is shared. */
function repaint(key: string, room: Room, geo: THREE.BufferGeometry) {
  let known = painted.get(key); if (!known) painted.set(key, known = new WeakMap()); const was = known.get(geo); if (was) return was;
  const shell = room.shell!, from = geo.getAttribute('color'), old = shell.body.getAttribute('color'), n = from.count, c = new Float32Array(old.count * 3), out = new THREE.BufferGeometry();
  for (let i = 0; i < old.count; i++) { const j = i < n ? i : shell.source[i - n]; c[i * 3] = from.getX(j); c[i * 3 + 1] = from.getY(j); c[i * 3 + 2] = from.getZ(j); }
  for (const [k, a] of Object.entries(shell.body.attributes)) out.setAttribute(k, k === 'color' ? new THREE.BufferAttribute(c, 3) : a);
  out.setIndex(shell.body.index); out.userData = shell.body.userData; out.boundingSphere = shell.body.boundingSphere; known.set(geo, out); return out;
}

/** What hangs in one car. */
export class Glance {
  private wheel?: THREE.Mesh; private figure: THREE.Mesh; readonly seats: Seats;
  /** Whoever drives it. */ look?: Look; near = false;
  constructor(room: Room, mesh: THREE.Mesh, n: number) {
    const hang = (g: THREE.BufferGeometry, m: THREE.Material, name: string) => { const o = new THREE.Mesh(g, m); o.name = name; o.receiveShadow = m === MAT.craft; mesh.add(o); return o; }, P = room.plan; this.seats = room.seats;
    if (room.shell) { hang(room.room!, MAT.craft, 'cabin'); hang(room.shell.glass, CAR_GLASS, 'panes').renderOrder = 3; this.wheel = hang(room.wheel!, MAT.craft, 'steering'); this.wheel.position.set(-P.side, P.wheel.y, P.wheel.z); this.wheel.rotation.x = P.wheel.tilt; }
    this.figure = hang(room.sitters[n % 4] ??= crafted('body', () => sitter(P, n % 4)), MAT.craft, 'sitter'); this.figure.visible = false;
  }
  /** `steer` is where the front wheels point; `figure` says whether the plain driver sits there. */
  show(steer: number, figure: boolean, near: boolean) { if (this.wheel) { this.wheel.visible = near; this.wheel.rotation.z = -steer * 3.4; } this.figure.visible = figure; }
}

interface Ride { mesh: THREE.Mesh; glance: Glance; d: number; steer: number; pitch: number; roll: number }
interface Wait { mesh: THREE.Mesh; kind: DriveKind; geo: THREE.BufferGeometry; done: (g: Glance, body?: THREE.BufferGeometry) => void }
/** Cars waiting to be opened up, and the one being worked on. */
export class Glances {
  private queue: Wait[] = []; private work?: { key: string; gen: Generator<void, Room | undefined> }; private none = new Set<string>(); private n = 0;
  constructor(private specs: Record<DriveKind, VehicleSpec>) {}
  private key(kind: DriveKind, geo: THREE.BufferGeometry) { return `${kind}|${geo.getAttribute('position').count}|${geo.index?.count}`; }
  /** Ask for the inside of a car: at once if its shape is known. */
  want(mesh: THREE.Mesh, kind: DriveKind, done: Wait['done']) {
    /* Nothing says which part of a plain shape is glass, so it stays shut. */ if (SHELLS.has(kind) || !mesh.geometry.getAttribute('aPart')) return; const w = { mesh, kind, geo: mesh.geometry, done }; if (!this.fit(w)) this.queue.push(w);
  }
  private fit(w: Wait) {
    const key = this.key(w.kind, w.geo), room = rooms.get(key); if (this.none.has(key)) return true; if (!room) return false;
    w.done(new Glance(room, w.mesh, this.n++), room.shell && repaint(key, room, w.geo)); return true;
  }
  private *make(w: Wait): Generator<void, Room | undefined> {
    const g = w.geo.userData.cabin as CarCabin | undefined, P = planCabin(w.kind, this.specs[w.kind], g); if (!P) return undefined;
    const seats: Seats = P.open ? openSeats : { side: P.side, hip: P.hip, front: P.z, rear: P.rows[0] ?? P.z, scale: P.scale, floor: P.floor, wheel: P.wheel };
    if (P.open || !g) return { plan: P, seats, count: 0, sitters: [] };
    const shell = yield* opening(w.geo, g, P); yield; const room = crafted('body', () => furnish(w.kind, P, g, shell)); yield;
    return { plan: P, seats, shell, room, count: shell.body.getAttribute('position').count, wheel: crafted('body', () => rim(w.kind, P.wheel.radius)), sitters: [] };
  }
  get busy() { return this.queue.length; }
  private rides: Ride[] = []; private drawn = false;
  /** Every frame, for every car in sight: where its wheels point, and whether anybody is at the wheel. */
  ride(mesh: THREE.Mesh, d: number, steer: number, aboard: boolean, pitch = 0, roll = 0) {
    const glance = mesh.userData.glance as Glance | undefined; if (!glance) return;
    if (this.drawn) { this.rides.length = 0; this.drawn = false; }
    if (!aboard || !mesh.visible || d > 70) { glance.near = false; glance.show(steer, false, d < 45); return; }
    this.rides.push({ mesh, glance, d, steer, pitch, roll });
  }
  /** People at the wheel: the nearest are drawn as everybody else is, the rest are a plain figure behind the glass. */
  draw(chars: CharacterRenderer, most: number, reach: number) {
    this.rides.sort((a, b) => a.d - (a.glance.near ? 3 : 0) - b.d + (b.glance.near ? 3 : 0));
    this.rides.forEach((r, i) => {
      const g = r.glance; g.near = i < most && r.d < reach + (g.near ? 3 : 0); g.show(r.steer, !g.near, r.d < 45); if (!g.near) return;
      const p = r.mesh.position, look = g.look ??= { ...randomLook(), bag: 0 }, pose = AT_WHEEL as Pose; pose.carRoom = g.seats; pose.wheelAngle = -r.steer * 3.4; pose.carPitch = r.pitch; pose.carSlope = r.roll; chars.draw(p.x, p.y, p.z, r.mesh.rotation.y, look, pose);
    }); this.drawn = true; // Kept until the city moves on: a quick screen draws more often than that.
  }
  /** Get on with it for so many milliseconds. */
  step(ms: number, far: (m: THREE.Mesh) => number) {
    if (!this.queue.length) return; const until = performance.now() + ms;
    do {
      if (!this.work) { let best = this.queue[0], d = Infinity; if (!best) return; for (const w of this.queue) { const e = far(w.mesh); if (e < d) { d = e; best = w; } } this.work = { key: this.key(best.kind, best.geo), gen: this.make(best) }; }
      const r = this.work.gen.next(); if (!r.done) continue;
      if (r.value) rooms.set(this.work.key, r.value); else this.none.add(this.work.key); this.work = undefined; this.queue = this.queue.filter(w => !this.fit(w));
    } while (performance.now() < until && this.queue.length);
  }
}
