// The neighbours are at home. Nearly every house in the city has a front door that opens when somebody
// walks up to it, with lived-in rooms behind it: the painter's, the baker's, the old sailor's. One house
// at a time is furnished, the one whose door the player is nearest to, a little every frame.

import * as THREE from 'three';
import { Builder, MAT, shade } from '../gfx/builder';
import { randomLook, type CharacterRenderer, type Look } from '../gfx/characters';
import { Placement } from '../world/placement';
import { ajar } from './ajar';
import { doorway, type House } from './buildings';
import type { Hollow } from './lens';
import type { RoomLook } from './looks';
import type { Perch } from './park';
import { cottage, type Cottage, type Shape } from './rooms/cottage';
import { dice } from './rooms/props';
import { pushOut, solid, type Solid, type Solids } from './solids';
import type { Terrain } from './terrain';

/** From the middle of the outer wall to its inner face, and how far outside the walls the doorway is measured. */
const THICK = 0.25, FACE = 0.05;
/** The floor above the foot of the house: level with the front step. */
const STEP = 0.12;
/** Somebody this near the door has it opened for them, and it is left open until they are this far off. */
const NEAR = 1.9, FAR = 2.7;
/** Rooms are furnished from this far. */
const READY = 11;
/** How high a house is drawn when the camera looks down into it. */
const LOW = 0.46;
const CELL = 12, BODY = 0.38;

interface Lot { o: Solid; y: number; ry: number; h: House }
interface Plan extends Lot { n: number; door: number; half: number; face: number; shape: Shape; place: Placement; /** Where the steps down from the door end, along the way out. */ foot: number }
interface Made { plan: Plan; room: Cottage; leaf: THREE.Object3D; walls: Solid[]; shut: Solid; open: Solid; look: Look; hollow: Hollow; lit: RoomLook; perches: Perch[] }
export interface Afoot { x: number; z: number }

const bays = (h: House) => Math.max(2, Math.round((h.w - 0.6) / 2.05));

export class Visits {
  readonly group = new THREE.Group();
  private plans: Plan[] = []; private cells = new Map<number, Plan[]>();
  private made: Made[] = []; private now?: Made; private work?: { plan: Plan; steps: Generator<void, Made> };
  private swing = 0; private wanted = false; private height = 20; private met = 0; private was = false;
  /** The house the player is in. */
  within?: Made;
  onEnter?: (line: string, perches: Perch[]) => void; onLeave?: (perches: Perch[]) => void; onDoor?: (opening: boolean) => void;

  constructor(private terrain: Terrain, private solids: Solids, lots: Lot[]) {
    lots.forEach((l, n) => { if (l.h.ground === 'home' || l.h.ground === 'plain' && l.h.style === 'flat') this.survey(l, n); });
    terrain.rooms = (x, z) => this.floor(x, z);
    // Only where somebody can really walk up to the door, and back.
    this.plans = this.plans.filter(p => { const ok = this.reachable(p); p.o.walk = false; if (p.o.porch?.step) p.o.porch.step.walk = ok; if (!ok) for (const c of this.cells.values()) { const i = c.indexOf(p); if (i >= 0) c.splice(i, 1); } return ok; });
  }
  get count() { return this.plans.length; }
  /** Every house that can be visited: its number, and where somebody stands before the door. */
  get doors() { return this.plans.map(p => ({ n: p.n, ...this.out(p, p.door, p.foot + 0.9), ry: p.ry, y: p.y })); }
  get inside() { return !!this.within; }
  /** The doorstep, for whoever is indoors when the game is put away. */
  get porch() { const p = this.within?.plan; return p && this.out(p, p.door, p.face + 0.5); }
  get ajar() { return this.swing > 0.03; }
  get hollows(): Hollow[] { return this.now && this.passable ? [this.now.hollow] : []; }
  /** The walls of this one are its own business while its door is open. */
  get skip() { return this.now && this.passable ? this.now.plan.o : undefined; }
  /** Is this the front door that stands open? */
  holds(x: number, z: number) { const p = this.now?.plan; if (!p || !this.ajar) return false; const q = this.out(p, p.door, p.face); return Math.hypot(q.x - x, q.z - z) < 1; }
  get look() { return this.within?.lit; }
  /** The lit room behind an open door, for somebody passing by. */
  get glimpse() { const m = this.now; if (!m || this.swing < 0.05 || this.within) return undefined; const p = m.plan; return { key: m, x: p.o.x, z: p.o.z, ry: p.ry, hw: p.shape.x1, hd: p.shape.z1, floor: p.y + STEP, high: p.shape.high, look: m.lit, toWorld: (q: { x: number; z: number }) => p.place.toWorld(q) }; }
  get dry() { const p = this.within?.plan; if (!p) return undefined; const { x0, x1, z0, z1 } = p.shape, c = p.place.toWorld({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }); return { x: c.x, z: c.z, ry: p.ry, hw: (x1 - x0) / 2, hd: (z1 - z0) / 2, floor: p.y + STEP, high: p.shape.high }; }
  covers = (x: number, z: number) => { const p = this.within?.plan; if (!p) return false; const q = this.local(p, x, z); return Math.abs(q.u) < p.h.w / 2 && Math.abs(q.w) < p.h.d / 2; };
  toWorld = (q: { x: number; z: number }) => this.within!.plan.place.toWorld(q);
  private get passable() { return this.swing > 0.62 || !!this.within; }

  private survey(l: Lot, n: number) {
    const { h } = l, at = doorway(h), home = h.ground === 'home', width = h.style === 'flat' ? 1.3 : h.style === 'alp' ? 1.04 : 1, alp = h.style === 'alp', k = bays(h), gap = (h.w - 0.6) / k;
    const x0 = -h.w / 2 + THICK, z0 = -h.d / 2 + THICK, high = h.style === 'flat' || alp ? 3.05 : 2.66, face = h.d / 2 + FACE, pane = alp ? 0.43 : home ? 0.51 : 0.59;
    const shape: Shape = { x0, x1: -x0, z0, z1: -z0, high, door: at.x, half: width / 2, face, panes: Array.from({ length: k }, (_, i) => -h.w / 2 + 0.3 + (i + 0.5) * gap).filter((_, i) => i !== at.bay), pane, sill: (alp ? 1.02 : 1) - STEP, head: (alp ? 2.14 : 2.25) - STEP, more: h.floors > 1 };
    const plan: Plan = { ...l, n, door: at.x, half: width / 2, face, shape, place: new Placement({ ax: 0, az: 0, ox: l.o.x, oz: l.o.z, turn: l.ry, floor: l.y + STEP }), foot: l.o.porch?.end ?? h.d / 2 + 0.7 };
    this.plans.push(plan); const r = l.o.r + 4;
    for (let cx = Math.floor((l.o.x - r) / CELL); cx <= Math.floor((l.o.x + r) / CELL); cx++) for (let cz = Math.floor((l.o.z - r) / CELL); cz <= Math.floor((l.o.z + r) / CELL); cz++) { const key = cx * 4096 + cz, c = this.cells.get(key); if (c) c.push(plan); else this.cells.set(key, [plan]); }
  }
  private local(p: Plan, x: number, z: number) { const dx = x - p.o.x, dz = z - p.o.z, { c, s } = p.place; return { u: dx * c - dz * s, w: dx * s + dz * c }; }
  private out(p: Plan, u: number, w: number) { return p.place.toWorld({ x: u, z: w }); }
  /** Boards indoors, the front step, and an even way down the steps to the garden. */
  private floor(x: number, z: number): number | undefined {
    const list = this.cells.get(Math.floor(x / CELL) * 4096 + Math.floor(z / CELL)); if (!list) return undefined;
    for (const p of list) {
      const { u, w } = this.local(p, x, z), hw = p.h.w / 2, hd = p.h.d / 2;
      if (Math.abs(u) < hw - 0.05 && Math.abs(w) < hd - 0.05) return p.y + STEP;
      const off = Math.abs(u - p.door); if (w < 0 || off > p.half + 0.35 || w > p.foot + 0.9) continue;
      if (w < p.face + 0.45) { if (off < p.half + 0.06 || w > p.face) return p.y + STEP; continue; }
      if (off > 0.68) continue;
      const a = p.face + 0.45, b = hd + 0.95, down = w < b ? STEP - 0.28 * (w - a) / (b - a) : -0.16 - 0.532 * (w - b); const land = this.terrain.open(x, z), up = p.y + down - land; return up > 0 ? land + up * Math.min(1, Math.max(0, (p.foot + 0.9 - w) / 0.9)) : land; // the last of it runs out level with the path
    }
    return undefined;
  }
  private reachable(p: Plan) {
    p.o.walk = true; if (p.o.porch?.step) p.o.porch.step.walk = true;
    const { solids, terrain } = this, list: [number, number][] = [], was = solids.afoot; solids.afoot = true; let ok = true;
    for (let w = p.face - 0.4; w < p.foot + 0.95; w += 0.1) { const q = this.out(p, p.door, w); list.push([q.x, q.z]); }
    for (let i = 1; i < list.length && ok; i++) { const [a, b] = list[i - 1], [x, z] = list[i], q = { x, z }; ok = terrain.canStep(a, b, x, z) && terrain.canStep(x, z, a, b) && !(solids.push(q, BODY) && Math.hypot(q.x - x, q.z - z) > 0.3); }
    solids.afoot = was; return ok;
  }

  /** Walls, furniture and the door itself, for somebody on foot. */
  push(q: Afoot, r: number) {
    const m = this.now; if (!m || Math.hypot(q.x - m.plan.o.x, q.z - m.plan.o.z) > m.plan.o.r + 2) return false;
    if (!this.passable) return false;
    const p = m.plan, s = p.shape, was = this.local(p, q.x, q.z), indoors = was.u > s.x0 && was.u < s.x1 && was.w > s.z0 && was.w < s.z1 && (this.swing <= 0.62 || Math.abs(was.u - p.door) > p.half || was.w < s.z1 - r);
    let hit = pushOut(q, r, this.swing > 0.62 ? m.open : m.shut); for (const o of m.walls) hit = pushOut(q, r, o) || hit;
    // Whoever is indoors is never squeezed out through a wall by the furniture.
    if (indoors && hit) { const n = this.local(p, q.x, q.z), u = Math.min(s.x1 - r, Math.max(s.x0 + r, n.u)), w = Math.min(s.z1 - r, Math.max(s.z0 + r, n.w)); if (u !== n.u || w !== n.w) { const t = this.out(p, u, w); q.x = t.x; q.z = t.z; } }
    return hit;
  }

  /** Opens and furnishes the nearest house. `you` is the player, when they are on their own two feet here. */
  update(dt: number, you: Afoot | undefined, others: readonly Afoot[]) {
    let best: Plan | undefined, near = READY; const on = this.now?.plan;
    if (you) for (const p of this.cells.get(Math.floor(you.x / CELL) * 4096 + Math.floor(you.z / CELL)) ?? []) { const q = this.out(p, p.door, p.face + 0.4), d = Math.hypot(q.x - you.x, q.z - you.z) - (p === on ? 1.2 : 0); if (d < near) { near = d; best = p; } }
    const q = you && on && this.local(on, you.x, you.z), inside = !!q && Math.abs(q.u) < on!.h.w / 2 && q.w > -on!.h.d / 2 && q.w < on!.face && this.passable;
    if (!inside && this.swing === 0 && best && best !== on) this.turnTo(best);
    if (this.work) this.build();
    const m = this.now; if (!m) { this.leave(); return; }
    const p = m.plan, door = this.out(p, p.door, p.face), reach = this.wanted ? FAR : NEAR, at = (o: Afoot) => Math.hypot(o.x - door.x, o.z - door.z) < reach;
    const wanted = !!you && at(you) || others.some(at), before = this.swing;
    if (wanted !== this.wanted) { this.wanted = wanted; if (wanted || this.swing > 0.5) this.onDoor?.(wanted); }
    this.swing = wanted ? Math.min(1, this.swing + dt * 2.1) : Math.max(0, this.swing - dt * 1.7);
    // It never shuts on somebody who is standing in it.
    if (this.swing < before && q && Math.abs(q.u - p.door) < p.half + 0.3 && Math.abs(q.w - p.face) < 1.25) this.swing = before;
    m.leaf.rotation.y = ease(this.swing) * 1.55; m.room.group.visible = this.swing > 0 || inside;
    if (inside && this.within !== m) { this.within = m; this.met = 0; this.onEnter?.(m.room.line, m.perches); } else if (!inside) this.leave();
    this.met += dt;
  }
  private leave() { const m = this.within; if (!m) return; this.within = undefined; this.onLeave?.(m.perches); }
  private turnTo(p: Plan) {
    if (this.work?.plan === p) return;
    const ready = this.made.find(m => m.plan === p);
    if (ready) { this.work = undefined; this.show(ready); return; }
    this.work = { plan: p, steps: this.raise(p) };
  }
  private build() {
    const r = this.work!.steps.next(); if (!r.done) return;
    this.work = undefined; this.made.push(r.value); this.show(r.value);
    while (this.made.length > 3) { const old = this.made.shift()!; for (const g of [old.room.group, old.leaf]) g.traverse(o => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); }
  }
  private show(m: Made) {
    this.group.clear(); this.now = m; this.swing = 0; this.wanted = false; this.height = 20;
    const { plan: p } = m, { shape: s, h } = p, w = p.h.w; this.group.position.set(p.o.x, p.y + STEP, p.o.z); this.group.rotation.y = p.ry; this.group.add(m.leaf, m.room.group); m.room.group.visible = false; m.leaf.rotation.y = 0; this.group.updateMatrixWorld(true);
    const k = bays(h), gap = (w - 0.6) / k;
    ajar.uAjarAt.value.set(p.o.x, p.o.z, p.place.c, p.place.s); ajar.uAjarBox.value.set(w / 2 - 0.12, h.d / 2 - 0.12, p.y, 99); ajar.uAjarDoor.value.set(p.door, p.half, p.face, s.high + STEP);
    ajar.uAjarPanes.value.set(-w / 2 + 0.3 + gap / 2, gap, s.pane, k); ajar.uAjarSill.value.set(s.sill + STEP, s.head + STEP);
  }
  /** Lifts the roof off for somebody looking down, and hides what hangs on the walls they look over. */
  view(dt: number, over: boolean, yaw: number) {
    const m = this.now; if (!m) return; const down = over && !!this.within, to = down ? LOW : 7;
    if (!down && this.height > 7.5 && !this.was) return;
    this.height = Math.min(this.height, 7); this.height += (to - this.height) * (1 - Math.exp(-dt * 9)); this.was = down; if (!down && this.height > 6.9) this.height = 99;
    const p = m.plan; ajar.uAjarBox.value.w = this.height; m.room.lid.visible = m.leaf.visible = this.height > 3; m.leaf.visible = true;
    const a = yaw - p.ry, x = Math.sin(a), z = Math.cos(a), t = m.room.trim, low = this.height < 3;
    t.front.visible = !low || z < 0.15; t.back.visible = !low || z > -0.15; t.east.visible = !low || x < 0.15; t.west.visible = !low || x > -0.15;
  }
  /** Whoever lives here, busy with what they love, and glad of company. */
  draw(chars: CharacterRenderer, t: number, you: { x: number; y: number; z: number }) {
    const m = this.now; if (!m || !this.ajar && !this.within) return;
    const { host } = m.room, p = m.plan, q = this.out(p, host.x, host.z), hello = !!this.within && this.met > 0.3 && this.met < 3.4, d = Math.hypot(you.x - q.x, you.z - q.z), watch = hello || this.within && d < 2.2 && Math.sin(t * 0.7) > 0.2;
    chars.draw(q.x, p.y + STEP, q.z, host.ry + p.ry, m.look, { phase: t * 1.1 + p.n, stride: 0, carrying: false, sitting: host.seat !== undefined, hop: 0, lookAround: watch ? 0 : 0.5, seat: host.seat, deed: hello ? undefined : host.deed, wave: hello ? 1 : undefined, mood: hello || watch ? 'happiness' : undefined, lookAt: watch ? { x: you.x, y: you.y + 1.4, z: you.z } : undefined } as Parameters<CharacterRenderer['draw']>[5]);
  }

  private *raise(p: Plan): Generator<void, Made> {
    const { shape: s, h } = p, room = yield* cottage(s, p.n * 7 + h.seed % 97);
    const leaf = frontDoor(h, p); yield;
    const near = (o: { x0: number; x1: number; z0: number; z1: number }) => { const q = this.out(p, (o.x0 + o.x1) / 2, (o.z0 + o.z1) / 2); return solid(q.x, q.z, (o.x1 - o.x0) / 2, (o.z1 - o.z0) / 2, p.ry); }, X = h.w / 2 + FACE, Z = p.face, a = p.door - p.half, b = p.door + p.half;
    const walls = [{ x0: -X, x1: X, z0: -Z, z1: s.z0 }, { x0: -X, x1: s.x0, z0: -Z, z1: Z }, { x0: s.x1, x1: X, z0: -Z, z1: Z }, { x0: -X, x1: a, z0: s.z1, z1: Z }, { x0: b, x1: X, z0: s.z1, z1: Z }, ...room.solid].filter(o => o.x1 - o.x0 > 0.01).map(near);
    const was = Math.random, seeded = dice(p.n * 131 + 17); let look: Look; try { Math.random = seeded; look = { ...randomLook(), bag: 0 } as Look; } finally { Math.random = was; }
    return {
      plan: p, room, leaf, walls, look, shut: near({ x0: a, x1: b, z0: Z - 0.1, z1: Z }), open: near({ x0: a - 0.02, x1: a + 0.06, z0: Z - p.half * 2, z1: Z }),
      hollow: { place: p.place, floor: p.y + STEP, room: { x0: s.x0, x1: s.x1, z0: s.z0, z1: s.z1 }, hull: { x0: -X, x1: X, z0: -Z, z1: Z }, doors: [{ along: 'x', face: Z, back: s.z1, a, b, top: 2.1 }], storeys: [[0, s.high]], inner: [room.solid.filter(o => o.tall)] },
      lit: { lamps: room.lamps, wall: room.wall, floor: room.floor },
      perches: room.seats.map(q => { const at = this.out(p, q.x, q.z), o = this.out(p, ...q.out); return { x: at.x, y: p.y + STEP, z: at.z, ry: q.ry + p.ry, label: q.label, kind: 'terrace' as const, seat: q.high, outX: o.x, outZ: o.z }; }),
    };
  }
}
const ease = (v: number) => v * v * (3 - 2 * v);

/** The same door that every house wears, on hinges. Heights are above the floor. */
function frontDoor(h: House, p: Plan) {
  const b = new Builder(), g = new THREE.Group(), w = p.half * 2, W = w - 0.02, c = h.accent, y = -STEP, x = w / 2;
  b.box(W, 2.09, 0.08, c, x, y + 0.125, 0, { r: 0.02 });
  for (const f of [1, -1]) {
    for (const e of [-1, 1]) b.box(w * 0.34, 0.72, 0.03, shade(c, -0.2), x + e * w * 0.22, y + 0.24, f * 0.045, { r: 0.01 });
    b.box(w * 0.7, 0.66, 0.03, 0x5e7f86, x, y + 1.28, f * 0.045); for (const e of [-1, 1]) b.box(0.05, 0.74, 0.04, shade(c, -0.1), x + e * w * 0.36, y + 1.24, f * 0.045); for (const q of [1.24, 1.93]) b.box(w * 0.76, 0.05, 0.04, shade(c, -0.1), x, y + q, f * 0.045);
    b.sphere(0.05, 0xd9ad58, x + w * 0.38, y + 1.05, f * 0.085, { seg: 9, rings: 7 }); b.cyl(0.018, 0.018, 0.07, 0xb98d40, x + w * 0.38, y + 1.05, f * 0.045, { rx: Math.PI / 2, seg: 7 });
  }
  for (const q of [0.35, 1.05, 1.85]) b.cyl(0.018, 0.018, 0.12, 0xb98d40, 0.005, y + q, 0.03, { seg: 7 });
  const m = b.mesh(MAT.solid, true); m.receiveShadow = true; g.add(m); g.position.set(p.door - p.half, 0, p.face + 0.03); return g;
}
