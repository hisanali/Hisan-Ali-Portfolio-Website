// The people who live here. Everybody has a home, somewhere to be and hours of their own: off to work,
// opening up the shop, errands, a bench with the dog, a run before breakfast, the square in the evening.
//
// Everyone's day goes on wherever the player is, but far away it is only a countdown. A person gets a
// real way along the pavements, over the crossings and round other people once the player is near.

import { move, senses } from '../gfx/mood';
import * as THREE from 'three';
import { roster, type Listed } from './roster';
import { randomLook, staffLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { turnBody } from '../world/actors';
import { JOG, kitStep } from '../world/kit-motion';
import { seatedDeed, strollingDeed } from '../gfx/people/deeds';
import { doorway } from './buildings';
import { LOOKING, turnOf } from './folk';
import type { Garden } from './gardens';
import type { Edge, Network } from './network';
import type { Perch } from './park';
import { PLAZAS } from './plan';
import type { Solid } from './solids';
import type { Terrain } from './terrain';
import type { Lot } from './town';
import type { Obstacle, Traffic } from './traffic';
import { Walks, type Reach, type Way } from './walks';

type Trade = 'worker' | 'keeper' | 'shopper' | 'elder' | 'jogger' | 'parent' | 'owl';
interface Door { home: boolean; shop: boolean; y: number; face: number; x: number; z: number; ry: number; wide: number; lit: number; foot: number }
/** Somewhere to be: indoors, on a seat, or standing about. */
interface Spot { kind: 'door' | 'seat' | 'stand'; x: number; z: number; ry: number; y?: number; seat?: number; door?: Door; line: { x: number; z: number }[]; reach?: Reach | null; watch?: boolean; shop?: Door }
interface Errand { to: Spot; stay: number }
export interface Resident extends Listed {
  id: number; trade: Trade; look: Look; pace: number; keep: number; brave: number; dog: boolean; child?: Look; /** Out together: a friend, or somebody whose hand they hold; and how far that one has dropped behind, where there is no room for two. */ pal?: Look; fond?: boolean; file?: number; paired?: number; /** Where the other one was, and their own footsteps: on a bend one of two has further to go. */ mark?: { x: number; z: number; phase: number; v: number };
  home: Spot; work?: Spot; from: number; till: number; left: number; day: number; stops: number;
  at?: Spot; from0?: Spot; talked?: Resident; halt?: boolean; go: Spot; run: number; far: number; way?: Way;
  x: number; z: number; rot: number; spin: number; settle: number; aside: number; want: number; v: number; phase: number; wait: number; stuck: number; back?: boolean; sit: number; hop: number; /** Which way they are getting out of a car's way. */ flee?: number; wave: number; greeted: boolean; chat: number; mate?: Resident; think: number; parcel: boolean; /** How often they have met the player, and when they were last bumped into. */ met?: number; sore?: number; d: number; foot?: number;
}

const random = (seed: number) => () => { seed |= 0; seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/** An hour here lasts ten seconds, so whoever nobody can see gets about rather quicker than on foot. */
const HASTE = 3;
const WAKE = 80, SLEEP = 112;
const DOORS = 10;

/** How far aside somebody looks for a way past what is in front of them. */
const STEPS = [0, -0.5, 0.5, -0.75, 0.75, -1, 1, -1.4, 1.4], WIDE = [...STEPS, -2, 2, -2.6, 2.6, -3.2, 3.2];

export class Life {
  readonly walks: Walks; readonly people: Resident[] = [];
  readonly homes: Spot[] = []; readonly shops: Spot[] = []; readonly works: Spot[] = []; readonly seats: Spot[] = []; readonly squares: Spot[] = [];
  readonly group = new THREE.Group();
  /** Those near enough to have a way of their own. */
  readonly near: Resident[] = [];
  /** People on the carriageway, for the traffic to stop for. */
  readonly crossing: Obstacle[] = [];
  private rand = random(41); private hour = 12; private last = { x: 1e9, z: 1e9, hour: -1 }; private turn = 0; private wet = false; private time = 0;
  private leaves: THREE.InstancedMesh; private far: number; private most: number;
  constructor(private net: Network, private terrain: Terrain, solids: ConstructorParameters<typeof Walks>[2], houses: Lot[], gardens: Garden[], perches: Perch[], private traffic: Traffic, private vehicles: (x: number, z: number, r: number) => Solid[], private taken: (x: number, z: number) => boolean, phone: boolean) {
    this.walks = new Walks(net, terrain, solids);
    this.far = phone ? 66 : 85; this.most = phone ? 18 : 32;
    const gates = new Map(gardens.map(g => [`${g.o.x.toFixed(1)},${g.o.z.toFixed(1)}`, g.gate]));
    for (const l of houses) this.settle(l, gates.get(`${l.o.x.toFixed(1)},${l.o.z.toFixed(1)}`));
    for (const p of perches) if (p.kind === 'beach' || p.kind === 'dining') this.seats.push({ kind: 'seat', x: p.x, z: p.z, y: p.y, seat: p.seat, ry: p.ry, line: [{ x: p.outX, z: p.outZ }] });
    for (const p of PLAZAS) for (let i = 0; i < 9; i++) {
      const a = i * 2.4, r = 3 + i * 1.15, x = p.cx + r * Math.cos(a), z = p.cz + r * Math.sin(a);
      this.squares.push({ kind: 'stand', x, z, ry: Math.atan2(p.cx - x, p.cz - z) + 0.4 * Math.sin(i), line: [{ x, z }], watch: true });
    }
    this.move();
    const leaf = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0), tone: number[] = [], pos = leaf.getAttribute('position');
    // Darker towards the lintel, with some light on the floor of the hall.
    for (let i = 0; i < pos.count; i++) tone.push(...(pos.getY(i) > 0.5 ? [0.5, 0.42, 0.36] : [1, 0.9, 0.78]));
    leaf.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
    this.leaves = new THREE.InstancedMesh(leaf, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), DOORS);
    this.leaves.name = 'open-doors'; this.leaves.frustumCulled = false; this.leaves.count = 0; this.leaves.setColorAt(0, new THREE.Color(1, 1, 1)); this.group.add(this.leaves);
  }

  // ---- the city's doors ----------------------------------------------------------------------------
  private settle({ o, y, h }: Lot, gate?: Garden['gate']) {
    if (h.ground === 'arcade' || h.ground === 'shop' || h.ground === 'plain' || h.ground === 'home') {
      const shop = h.ground === 'shop' || h.ground === 'arcade', dx = doorway(h).x, face = h.d / 2 + (shop || h.style === 'alp' ? 0.1 : 0.05);
      const at = (u: number, v: number) => ({ x: o.x + u * o.c + v * o.s, z: o.z - u * o.s + v * o.c }), step = at(dx, face), ry = Math.atan2(o.s, o.c);
      const within = gate && { x: gate.ix, z: gate.iz }, foot = within ? (within.x - step.x) * o.s + (within.z - step.z) * o.c : 0.8;
      const door: Door = { home: !shop && h.style !== 'works', shop, y, face, x: step.x, z: step.z, ry, wide: h.ground === 'plain' ? 1.3 : shop ? 1.02 : 1, lit: 0, foot };
      const inside = at(dx, face - 0.5), spot = (): Spot => ({ kind: 'door', ...step, ry, door, line: gate ? [{ x: gate.x, z: gate.z }, within!, at(dx, face + 0.4), inside] : [at(dx, face + 0.82), at(dx, face + 0.4), inside] });
      if (h.style === 'works') this.works.push(spot());
      else if (shop) {
        this.shops.push(spot());
        if (h.floors > 1 && h.style !== 'alp') this.homes.push(spot());
        // In front of the window, to look at what is in it.
        const u = (dx > 0 ? -1 : 1) * Math.max(0.4, h.w * 0.12), w = at(u, face + (h.ground === 'arcade' ? 0.95 : 1.15));
        this.shops[this.shops.length - 1].shop = door; this.windows.push({ kind: 'stand', ...w, ry: ry + Math.PI, line: [w], shop: door });
      } else this.homes.push(spot());
    }
  }
  readonly windows: Spot[] = [];

  /** Everybody moves in. */
  private move() {
    const { rand } = this, close = (list: Spot[], from: { x: number; z: number }, lo: number, hi: number) => {
      const found = list.filter(s => { const d = Math.hypot(s.x - from.x, s.z - from.z); return d > lo && d < hi; });
      return found.length ? found[Math.floor(rand() * found.length)] : undefined;
    };
    const add = (trade: Trade, home: Spot, work?: Spot) => {
      const look = trade === 'keeper' ? staffLook({ shirt: [0x8a4f3a, 0x4f7a6a, 0x3f5f7e, 0xa87434][this.people.length % 4], pants: 0x4a4038, hat: 'none' }, this.people.length) : { ...randomLook() }, r = rand();
      if (trade === 'jogger') Object.assign(look, { hat: 'cap', shorts: true, skirt: 0, bag: 0, costume: undefined });
      if (trade === 'elder') { look.hair = [0x9aa0a8, 0xd8d3c8, 0xbdb6aa][this.people.length % 3]; look.bag = 0; look.scale *= 0.97; }
      const child = trade === 'parent' ? { ...randomLook(), scale: 0.62 + 0.1 * rand(), bag: 0, apron: 0 } : undefined;
      this.people.push({
        id: this.people.length, trade, look, child, home, work, brave: rand(), dog: trade === 'elder' && r < 0.6,
        pace: { worker: 1.42, keeper: 1.35, shopper: 1.22, elder: 0.98, jogger: 2.75, parent: 1.08, owl: 1.3 }[trade] * (0.92 + 0.16 * rand()), keep: -0.15 - 0.7 * rand(),
        from: { worker: 6 + 3 * rand(), keeper: 5.6 + 1.4 * rand(), shopper: 8.4 + 3 * rand(), elder: 7.4 + 2.5 * rand(), jogger: rand() < 0.5 ? 5.4 + 2 * rand() : 16.6 + 2 * rand(), parent: 8.8 + 2 * rand(), owl: 16.6 + 2 * rand() }[trade],
        till: { worker: 16 + 2.6 * rand(), keeper: 17.6 + 1.6 * rand(), shopper: 16.5 + 3 * rand(), elder: 17 + 2.4 * rand(), jogger: 0, parent: 16.6 + 2 * rand(), owl: 21.6 + 4.4 * rand() ** 2 }[trade],
        left: rand() * 8, day: -1, stops: 0, at: home, go: home, run: 0, far: 1, x: home.x, z: home.z, rot: 0, spin: 0, settle: 0, aside: 0, want: 0, v: 0, phase: rand() * 9, wait: 0, stuck: 0, sit: 0, hop: 0, wave: 0, greeted: false, chat: 0, think: 0, parcel: false, d: 1e9,
      });
      const last = this.people[this.people.length - 1]; if (trade === 'jogger') last.till = last.from + 2.6;
    };
    // Every other shop has somebody of its own, who lives round the corner.
    for (const [i, s] of this.shops.entries()) if (i % 2 === 0) { const home = close(this.homes, s, 8, 70) ?? close(this.homes, s, 0, 160); if (home) add('keeper', home, s); }
    const deal: Trade[] = ['worker', 'shopper', 'elder', 'worker', 'parent', 'shopper', 'owl', 'worker', 'jogger', 'shopper', 'elder', 'owl'];
    for (const [i, home] of this.homes.entries()) {
      const trade = deal[i % deal.length], work = trade === 'worker' ? close([...this.shops, ...this.works, ...this.works], home, 20, 75) : undefined;
      add(trade === 'worker' && !work ? 'shopper' : trade, home, work);
      if (i % 3 === 2) add(i % 2 ? 'shopper' : 'owl', home); else if (i % 4 === 1) add('parent', home);
    }
    // Nearly half of those out for pleasure are out in company.
    for (const r of this.people) if (r.trade === 'owl' ? r.id % 5 < 3 : r.trade === 'shopper' ? r.id % 5 < 2 : r.trade === 'elder' && !r.dog) {
      r.pal = { ...randomLook(), bag: 0 }; r.pal.scale = r.look.scale * (0.96 + 0.08 * (r.id * 0.618 % 1)); r.fond = r.trade === 'elder' || r.id % 2 === 0; if (r.trade === 'elder') r.pal.hair = [0xd8d3c8, 0x9aa0a8, 0xe4dfd4][r.id % 3]; r.pace *= 0.94;
    }
  }

  // ---- everybody's day -----------------------------------------------------------------------------
  private some(list: Spot[], from: { x: number; z: number }, most: number, lo = 8) {
    // A few tries at random come out as well as sorting the whole city by distance.
    let best: Spot | undefined, near = most;
    for (let i = 0; i < 26; i++) { const s = list[Math.floor(this.rand() * list.length)]; if (!s || s.reach === null) continue; const d = Math.hypot(s.x - from.x, s.z - from.z); if (d > lo && d < near && !(s.kind !== 'door' && this.held(s))) { near = d * 0.6 + most * 0.4 * this.rand(); best = s; if (i > 13) break; } }
    return best;
  }
  /** Is somebody there, or on the way there? */
  private held(s: Spot) { return this.people.some(p => p.go === s || p.at === s || (s.kind !== 'door' && [p.go, p.at].some(q => q && q.kind !== 'door' && Math.abs(q.x - s.x) < 0.8 && Math.abs(q.z - s.z) < 0.8))) || (s.kind === 'seat' && this.taken(s.x, s.z)); }
  /** A resident is sitting here. */
  sits(x: number, z: number) { return this.near.some(p => p.at?.kind === 'seat' && Math.hypot(p.at.x - x, p.at.z - z) < 0.45); }

  /** A place to stand that is nobody else's: the next one along when somebody has it. */
  private apart(r: Resident, s: Spot): Spot {
    const room = (x: number, z: number) => !this.people.some(p => p !== r && [p.go, p.at].some(q => { if (!q || q.kind === 'door') return false; const e = q.line[q.line.length - 1]; return Math.hypot(e.x - x, e.z - z) < 0.75; }));
    if (room(s.x, s.z)) return s;
    for (const [side, back] of [[0.85, 0], [-0.85, 0], [0.5, -0.8], [-0.5, -0.8], [1.7, 0], [-1.7, 0]]) {
      const x = s.x + Math.cos(s.ry) * side + Math.sin(s.ry) * back, z = s.z - Math.sin(s.ry) * side + Math.cos(s.ry) * back;
      if (room(x, z) && this.stand(x, z, false)) return { ...s, x, z, line: [{ x, z }], reach: undefined };
    }
    return s;
  }

  /** What somebody does next, by the hour. */
  private next(r: Resident): Errand {
    const { rand, hour: h } = this, at = r.at!, home = { to: r.home, stay: 5 + 9 * rand() }, out = h >= r.from && h < r.till || h + 24 < r.till;
    const idle = { to: at, stay: 3 + 4 * rand() };
    if (this.wet && r.brave > 0.3 && !r.work) return at === r.home ? idle : home;
    if (!out) { r.parcel = false; return at === r.home ? idle : home; }
    switch (r.trade) {
      case 'worker': {
        if (at === r.work) {
          // Lunch on a bench, once a day and only when it is dry.
          if (h > 11.8 && h < 13.8 && r.day !== 1 && !this.wet && r.brave < 0.75) { r.day = 1; const seat = this.some(this.seats, at, 60); if (seat) return { to: seat, stay: 14 + 12 * rand() }; }
          return idle;
        }
        if (at === r.home) r.day = 0;
        return { to: r.work!, stay: 4 + 4 * rand() };
      }
      case 'keeper': {
        if (at === r.work) {
          // Out to the pavement now and again: to sweep, to set the pots straight, to see who is about.
          if (!this.wet && rand() < 0.24) return { to: this.front(r), stay: 9 + 9 * rand() };
          return idle;
        }
        return { to: r.work!, stay: 8 + 12 * rand() };
      }
      case 'shopper': {
        if (r.stops <= 0 && at !== r.home) { r.stops = 0; return { to: r.home, stay: 14 + 24 * rand() }; }
        if (at === r.home) { r.parcel = false; r.stops = 2 + Math.floor(rand() * 3); }
        r.stops--;
        // From the window into the very shop behind it, as often as not.
        if (at.kind === 'stand' && at.shop && rand() < 0.55) { const s = this.shops.find(q => q.door === at.shop); if (s) return { to: s, stay: 7 + 9 * rand() }; }
        if (at.kind === 'door' && at !== r.home) r.parcel = true;
        const to = rand() < 0.16 ? this.some(this.seats, at, 70) : rand() < 0.5 ? this.some(this.windows, at, 80) : this.some(this.shops, at, 80, 5);
        return to ? { to, stay: to.kind === 'seat' ? 16 + 14 * rand() : 5 + 8 * rand() } : at === r.home ? idle : home;
      }
      case 'elder': {
        if (at !== r.home) return { to: r.home, stay: 12 + 18 * rand() };
        const to = this.some(r.dog ? this.windows : this.seats, at, r.dog ? 120 : 85, r.dog ? 30 : 8); return to ? { to, stay: r.dog ? 4 + 5 * rand() : 26 + 30 * rand() } : idle;
      }
      case 'jogger': {
        if (at !== r.home) return { to: r.home, stay: 10 };
        const to = this.some(this.seats, at, 260, 90); return to ? { to: this.beside(to), stay: 4 + 3 * rand() } : idle;
      }
      case 'parent': {
        if (at !== r.home && rand() < 0.5) return { to: r.home, stay: 16 + 20 * rand() };
        const to = rand() < 0.6 ? this.some(this.seats, at, 100) : this.some(this.shops, at, 80); return to ? { to: to.kind === 'seat' ? this.beside(to) : to, stay: 8 + 9 * rand() } : idle;
      }
      case 'owl': {
        if (at !== r.home && rand() < 0.35) return { to: r.home, stay: 10 + 10 * rand() };
        const q = rand(), to = q < 0.5 ? this.some(this.squares, at, 170, 0) : q < 0.75 ? this.some(this.seats, at, 90) : this.some(this.windows, at, 90); return to ? { to, stay: 14 + 22 * rand() } : at === r.home ? idle : home;
      }
    }
  }
  /** Standing by a seat instead of on it. */
  private beside(s: Spot): Spot { const p = s.line[0]; return { kind: 'stand', x: p.x, z: p.z, ry: s.ry, line: [p] }; }
  /** Out in front of the shop somebody keeps, a step to the side of its door. */
  private front(r: Resident): Spot { const w = this.windows.find(q => q.shop === r.work!.door)!; return { ...w, ry: w.ry + Math.PI, shop: undefined, watch: false }; }

  /** The way to a place from the pavement: worked out the first time anybody needs it. */
  private way(s: Spot) { return s.reach === undefined ? (s.reach = this.walks.reach(s.line, s.kind === 'door' && !s.door!.shop ? 9 : 34, s.kind === 'door' ? 2 : 0) ?? null) : s.reach; }
  private routes = 0;
  private lead(r: Resident): boolean {
    this.routes++;
    const a = this.way(r.from0!), b = this.way(r.go), way = a && b ? this.walks.route(a, b) : undefined;
    if (!way) return false;
    r.run = Math.min(0.999, r.run / r.far) * way.length; r.far = way.length; r.way = way; way.at(r.run, r.keep, this.q); r.x = this.q.x; r.z = this.q.z; r.rot = Math.atan2(this.q.tx, this.q.tz); r.aside = r.want = 0; r.v = r.pace; r.wait = r.stuck = 0; r.greeted = false;
    return true;
  }
  private q = { x: 0, z: 0, tx: 1, tz: 0 };
  private begin(r: Resident, { to, stay }: Errand) {
    // Two do not share a seat: they stop beside it for the view.
    if (r.pal && to.kind === 'seat') to = this.beside(to);
    if (to.kind === 'stand' && to !== r.at) to = this.apart(r, to);
    if (to === r.at) { r.left = stay; return; }
    r.from0 = r.at!; r.go = to; r.at = undefined; r.left = stay; r.run = 0; r.sit = 0; r.way = undefined;
    r.far = Math.max(1, Math.hypot(to.x - r.from0.x, to.z - r.from0.z) * 1.3 + 3);
    if (r.d < SLEEP) { if (this.lead(r)) r.v = 0.3; else { r.at = r.from0; r.left = Math.min(stay, 6); } } // no way there on foot: nobody vanishes from one place and stands in another while somebody looks
  }
  private arrive(r: Resident) { r.at = r.go; r.way = undefined; r.run = 0; r.sit = 0; r.mate = undefined; r.chat = 0; r.x = r.at.x; r.z = r.at.z; if (r.at.kind !== 'seat') { const p = r.at.line[r.at.line.length - 1]; r.x = p.x; r.z = p.z; } }
  /** Where somebody is, roughly when nobody is near. */
  private where(r: Resident, out: { x: number; z: number }) {
    if (r.at || r.way) { out.x = r.x; out.z = r.z; return; }
    const u = r.run / r.far, a = r.from0!; out.x = a.x + (r.go.x - a.x) * u; out.z = a.z + (r.go.z - a.z) * u;
  }
  /** A step of the cheap kind: everybody, everywhere. */
  private pass(dt: number) {
    for (const r of this.people) {
      if (r.at) { if ((r.left -= dt) <= 0) this.begin(r, this.next(r)); }
      else if (!r.way && (r.run += r.pace * HASTE * dt) >= r.far) this.arrive(r);
    }
  }

  update(dt: number, hour: number, wet: boolean, x: number, z: number, player: Solid | undefined, on: boolean) {
    this.time += dt; this.hour = hour; this.wet = wet; this.routes = 0;
    const jump = Math.abs(((hour - this.last.hour + 36) % 24) - 12) > 0.6, moved = Math.hypot(x - this.last.x, z - this.last.z) > 30;
    // A clock that has been put forward, or a city just opened: let a couple of minutes go by unseen.
    if (jump) { for (const r of this.people) { r.d = 1e9; r.way = undefined; r.at = r.home; r.left = 12 * this.rand(); r.go = r.home; r.stops = 0; if (r.work && hour >= r.from + 1.5 && hour < r.till) { r.at = r.go = r.work; r.left = 30 * this.rand(); } } this.near.length = 0; for (let i = 0; i < 150; i++) this.pass(0.7); }
    this.last.x = x; this.last.z = z; this.last.hour = hour;
    this.pass(dt);
    // Who is near? A tenth of the city is looked over each step; all of it after a jump.
    const all = jump || moved, n = this.people.length, p = this.q;
    for (let i = all ? 0 : this.turn; i < n; i += all ? 1 : 10) {
      const r = this.people[i]; this.where(r, p); r.d = Math.hypot(p.x - x, p.z - z);
      if (r.at || r.way) { if (r.way && r.d > SLEEP) r.way = undefined; continue; }
      if (r.d < WAKE && (all || this.routes < 3) && !this.lead(r)) this.arrive(r);
    }
    this.turn = (this.turn + 1) % 10;
    this.near.length = 0; for (const r of this.people) if (r.d < SLEEP && (r.way || (r.at && r.at.kind !== 'door'))) this.near.push(r);
    this.crossing.length = 0; this.traffic.waiting.length = 0;
    if (!on) return;
    const wheels = this.vehicles(x, z, 62);
    for (const r of this.near) { r.d = Math.hypot(r.x - x, r.z - z); if (this.driven && this.dodge(r, dt)) continue; if (r.way) this.walk(r, dt, wheels, player); else this.stay(r, dt, x, z); }
  }

  // ---- close by ------------------------------------------------------------------------------------
  /** The player's car is coming straight at them, on the pavement or across a square: skip out of its way. */
  private dodge(r: Resident, dt: number) {
    const c = this.driven!, way = Math.sign(c.v), speed = Math.abs(c.v); r.hop = Math.max(0, r.hop - dt * 3.2); if (!r.hop && Math.abs(c.v) < 1) r.flee = 0;
    if (speed < 1 || r.at?.kind === 'seat') return false;
    const sx = Math.sin(c.rot) * way, sz = Math.cos(c.rot) * way, dx = r.x - c.x, dz = r.z - c.z, ahead = dx * sx + dz * sz, side = dx * sz - dz * sx, room = c.wide + 0.7;
    if (Math.abs(side) > room || ahead < -c.length - 0.3 || ahead - c.length > 1.5 + speed * 1.1) { if (!r.hop) r.flee = 0; return false; }
    // To whichever side is nearer, unless there is a wall there; hemmed in, on ahead of it.
    const pace = 5.2 * dt, slim = this.walks.open(r.x, r.z, 0.2) ? 0.2 : 0.03, first = r.flee ? r.flee : Math.sign(side) || 1;
    for (const [k, on] of [[first, 0], [-first, 0], [first, 1], [-first, 1], [0, 1.6]]) {
      const x = r.x + (sz * k + sx * on) * pace, z = r.z + (sz * on - sx * k) * pace; if (!this.walks.open(x, z, slim)) continue;
      if (r.hop <= 0) r.hop = 1; if (k) r.flee = k;
      turnBody(r, Math.atan2(sz * k + sx * on, sz * on - sx * k), 18, dt); r.phase += dt * 9; r.v = 0; r.x = x; r.z = z; return true;
    }
    return false;
  }
  /** Where the player's car is standing, or a step from it. */
  private underCar(p: { x: number; z: number }) {
    const c = this.driven; if (!c) return false;
    const s = Math.sin(c.rot), k = Math.cos(c.rot), dx = p.x - c.x, dz = p.z - c.z; return Math.abs(dx * k - dz * s) < c.wide + 0.4 && Math.abs(dx * s + dz * k) < c.length + 0.4;
  }
  private stay(r: Resident, dt: number, x: number, z: number) {
    const s = r.at!; r.v = 0; r.phase += dt;
    if (s.kind === 'seat') r.sit = Math.min(1, r.sit + dt * 1.6);
    turnBody(r, s.ry, 8, dt);
    // Back to where they were, once a car that made them jump has gone by.
    if (s.kind !== 'seat') { const p = s.line[s.line.length - 1], ox = p.x - r.x, oz = p.z - r.z, off = Math.hypot(ox, oz); if (off > 0.02 && !this.underCar(p) && !this.underCar({ x: r.x + ox / off * 0.15, z: r.z + oz / off * 0.15 })) { const k = Math.min(1, 1.1 * dt / off); r.x += ox * k; r.z += oz * k; r.v = off > 0.1 ? 1.1 : 0; r.phase += dt * 4; if (off > 0.1) r.rot = Math.atan2(ox, oz); } }
    this.greet(r, x, z, dt);
  }
  /** A child looks up at whoever has their hand, every now and then. */
  private up(x: number, y: number, z: number, t: number) { if (Math.sin(t * 0.7) < 0.4) return undefined; this.eyes.x = x; this.eyes.y = y; this.eyes.z = z; return this.eyes; }
  /** A wave to somebody they pass, which is not something everybody does. */
  private greet(r: Resident, x: number, z: number, dt: number) {
    r.wave = Math.max(0, r.wave - dt);
    const d = Math.hypot(r.x - x, r.z - z), now = this.time;
    // Knocked into by the player: a start, a sore word, and for a minute they would rather look away than wave.
    if (d < 0.62 && r.v > 0.1 && now > (r.sore ?? -99) + 6) { r.sore = now; move(r.look, 'surprise', 0.8, 1); }
    if (d < 3.4 && !r.greeted) { r.greeted = true; r.met = (r.met ?? 0) + 1; if (now < (r.sore ?? -99) + 60) { move(r.look, 'suspicion', 0.7, 3); return; }
      // Somebody they have passed a few times already is a familiar face.
      if (r.met > 2) move(r.look, 'happiness', 0.8, 3); if ((r.id * 0.618) % 1 < 0.45 + 0.15 * Math.min(3, r.met - 1) && Math.cos(Math.atan2(x - r.x, z - r.z) - r.rot) > 0) r.wave = 1.5; }
    if (d > 14) r.greeted = false;
  }
  /** Can the road be crossed from here, by somebody this quick? Whoever has waited a while trusts the drivers to stop. */
  private gap(r: Resident, x: number, z: number, tx: number, tz: number, long: number, edge: Edge, s: number) {
    const need = long / r.pace + 0.7;
    const near = (o: { x: number; z: number; rot: number; v: number; length: number }) => {
      const sx = Math.sin(o.rot), sz = Math.cos(o.rot), dx = x + tx * long / 2 - o.x, dz = z + tz * long / 2 - o.z, d = Math.hypot(dx, dz); if (d > 46) return false;
      const ahead = dx * sx + dz * sz, side = Math.abs(dx * sz - dz * sx), front = ahead - o.length;
      // Standing on the crossing, or passing over it.
      if (Math.abs(ahead) < o.length + 0.75 && side < long / 2 + 1.2) return true;
      if (front < 0 || side > 5 + ahead * 0.25) return false;
      if (o.v < 0.3) return front < 1.2;
      return r.wait > 3.5 ? front < o.v * o.v / 6 + 2.6 : front / Math.max(1, o.v) < need;
    };
    // One that is coming round the corner isn't facing this way yet, but will be.
    for (const c of this.traffic.cars) if (c.turn && c.turn.to.edge === edge && c.v > 0.3) {
      const to = c.turn.to, front = c.turn.length - c.t + (to.atStart ? s - edge.t0 : edge.t1 - s) - c.length;
      if (front > -c.length * 2 && (r.wait > 3.5 ? front < c.v * c.v / 6 + 2.6 : front / Math.max(1, c.v) < need)) return false;
    }
    for (const c of this.traffic.cars) if (Math.abs(c.x - x) < 46 && Math.abs(c.z - z) < 46 && near(c)) return false;
    return !this.driven || !near(this.driven);
  }
  /** The player's own car, while they are at the wheel. */
  driven?: { x: number; z: number; rot: number; v: number; length: number; wide: number };

  private walk(r: Resident, dt: number, wheels: Solid[], player: Solid | undefined) {
    const way = r.way!, q = this.q, left = way.length - r.run; way.at(r.run, r.keep, q);
    let want = Math.min(r.pace, 0.5 + left * 1.4), over: Edge | undefined;
    if (this.wet && !r.dog) want *= 1.12;
    const c = way.crossing(r.run, 0.7);
    if (c) {
      const long = c.to - c.from;
      if (r.run < c.from) {
        if (r.wait >= 0) { if (this.gap(r, q.x, q.z, q.tx, q.tz, long, c.edge, c.s)) r.wait = -1; else { want = 0; r.wait += dt; if (r.wait > 0.8) this.traffic.waiting.push({ edge: c.edge, s: c.s, since: r.wait }); } }
      } else over = c.edge;
    } else r.wait = 0;
    if (r.wait < 0 && c) { this.traffic.waiting.push({ edge: c.edge, s: c.s, since: 0 }); want = Math.max(want, 1.2); }
    // Stop for a word with somebody they know.
    if (r.chat > 0) { r.chat -= dt; const m = r.mate!; want = 0; turnBody(r, Math.atan2(m.x - r.x, m.z - r.z), 8, dt); if (r.chat <= 0) r.mate = undefined; }
    // Look where to put the next few steps.
    r.settle -= dt;
    if ((r.think -= dt) < 0) {
      r.think = 0.16 + 0.05 * (r.id % 3); let best = Infinity, side = 0;
      const others = this.near.filter(o => o !== r && Math.abs(o.x - r.x) < 3 && Math.abs(o.z - r.z) < 3), cars = wheels.filter(o => Math.abs(o.x - r.x) < 7 && Math.abs(o.z - r.z) < 7), me = player && Math.hypot(player.x - r.x, player.z - r.z) < 3.4 ? player : undefined;
      if (!others.length && !cars.length && !me) { if (r.settle <= 0) r.want = 0; r.stuck = 0; }
      else {
        const ahead = this.p2; let free = false, kept = false;
        // Shut in on a crossing by a car standing on it, they go right round its nose or its tail.
        for (const w of over && r.stuck > 2 ? WIDE : STEPS) {
          let cost = Math.abs(w) * 0.5 + Math.abs(w - r.aside) * 0.35, shut = false;
          for (const f of [0.45, 1, 1.6]) {
            way.at(r.run + f, r.keep, ahead); const nx = -ahead.tz, nz = ahead.tx, x = ahead.x + nx * w, z = ahead.z + nz * w;
            if (w && !over && !this.stand(x, z, r.stuck > 1.5)) { shut = true; break; }
            for (const o of cars) if (this.inside(o, x, z, 0.38)) { shut = true; break; }
            if (me && Math.hypot(me.x - x, me.z - z) < (r.stuck > 2 ? 0.62 : 0.72)) { shut = true; break; }
            for (const o of others) { const t = f / Math.max(0.6, r.pace), d = Math.hypot(o.x + Math.sin(o.rot) * o.v * t - x, o.z + Math.cos(o.rot) * o.v * t - z); if (d < 0.62 && r.stuck < 4) cost += (0.62 - d) * 6 / f; }
            if (shut) break;
          }
          if (shut) cost += 40; else { free = true; if (w === r.want) kept = true; }
          if (cost < best) { best = cost; side = w; }
        }
        // A side once chosen is kept for a moment, unless it turns out to be shut.
        if (side !== r.want && (!kept || r.stuck > 0 || r.settle <= 0)) { r.want = side; r.settle = 0.9; }
        r.halt = !free;
        // Having stepped off the kerb to get by, they finish getting by.
        if (!free) r.stuck += 0.2; else r.stuck = r.stuck > 1.5 && (me || cars.length) ? Math.max(1.51, r.stuck - 0.2) : 0;
      }
    }
    if (r.halt && (r.want || r.stuck)) want = 0; if (r.halt && r.stuck === 0) r.halt = false;
    // Slower while they are still stepping aside, and never into somebody's back.
    if (r.want !== r.aside && Math.abs(r.want - r.aside) > 0.25) want = Math.min(want, 0.75);
    if (player) { const dx = player.x - r.x, dz = player.z - r.z, d = Math.hypot(dx, dz); if (d < 1.05 && r.v > 0 && (dx * q.tx + dz * q.tz) > d * 0.55 && Math.abs(r.want - r.aside) > 0.2) want = 0; }
    // Face to face with something on wheels that is waiting for them: step back to the kerb and let it by.
    if (over && r.halt && r.stuck > 2.5 && wheels.some(o => Math.abs(o.x - r.x) < 6 && Math.abs(o.z - r.z) < 6)) r.back = true;
    if (r.back) {
      want = 0; if (!over) { r.back = false; r.wait = 0; r.stuck = 0; }
      else { way.at(r.run - 0.5, r.keep, this.p2); if (!wheels.some(o => this.inside(o, this.p2.x, this.p2.z, 0.3))) r.run -= 1.1 * dt; }
    }
    r.v += Math.max(-5 * dt, Math.min(2.6 * dt, want - r.v)); if (r.v < 0.02) r.v = 0;
    const drift = Math.max(-1.1 * dt, Math.min(1.1 * dt, r.want - r.aside)) * Math.min(1, 0.35 + r.v); r.aside += drift;
    r.run += r.v * dt; if (r.run >= way.length - 0.02) { this.arrive(r); return; }
    way.at(r.run, r.keep, q);
    // Up to a door or a seat everybody comes back to the middle of the way.
    const mid = Math.min(1, Math.min(r.run, way.length - r.run) / 1.6), tx = q.x - q.tz * r.aside * mid, tz = q.z + q.tx * r.aside * mid, off = Math.hypot(tx - r.x, tz - r.z), most = ((r.back ? 1.1 : r.v) * 1.5 + 0.3) * dt, near = off > most && off < 3 ? most / off : 1;
    // Round a sharp corner they cut in a little instead of swinging out.
    // Whoever has fallen behind their own next step catches up before taking another.
    if (off > 0.4 && off < 3) r.run -= r.v * dt;
    let x = r.x + (tx - r.x) * near, z = r.z + (tz - r.z) * near;
    // Nobody walks through the player: they slide round, or wait until there is another way.
    if (player && r.stuck < 6) {
      const d = Math.hypot(x - player.x, z - player.z);
      if (d < 0.6 && d > 0.01) {
        const sx = player.x + (x - player.x) * 0.6 / d, sz = player.z + (z - player.z) * 0.6 / d;
        if (Math.hypot(sx - r.x, sz - r.z) < 0.12 && this.stand(sx, sz, true)) { x = sx; z = sz; }
        else if (d < Math.hypot(player.x - r.x, player.z - r.z)) { r.run = Math.max(0, r.run - (r.v + 0.5) * dt); r.v = 0; r.think = Math.min(r.think, 0.03); return; }
      }
    }
    const dx = x - r.x, dz = z - r.z, gone = Math.hypot(dx, dz);
    if (r.v > 0.08 && gone > 1e-4 && gone < 1) {
      // They face where they are going, a step further on, and not wherever this last little step happened to lead.
      const to = this.p2; way.at(r.run + 0.8, r.keep, to); const hx = to.x - to.tz * r.want * mid - x, hz = to.z + to.tx * r.want * mid - z;
      if (hx * hx + hz * hz > 0.04) turnBody(r, Math.atan2(hx, hz), 9, dt);
    }
    r.x = x; r.z = z;
    const run = r.trade === 'jogger' ? JOG : 0; r.phase += Math.min(gone, 0.3) * Math.PI / (kitStep(run) * r.look.scale) + dt * (1 - Math.min(1, r.v)); if (r.d < 8 && r.v > 0.4 && Math.floor(r.phase / Math.PI) !== r.foot) { r.foot = Math.floor(r.phase / Math.PI); this.heel?.(x, z, run); }
    if (over || (Math.abs(r.aside) > 0.3 && (this.net.query(x, z, true)?.kerb ?? 1) < 0)) this.crossing.push({ x, z, r: 0.35, walking: true });
    if (r.chat <= 0) this.greet(r, this.last.x, this.last.z, dt);
    // Two who come face to face now and then stop to talk.
    if (!r.mate && !over && !this.wet && r.trade !== 'jogger' && left > 6 && r.run > 6 && !c) for (const o of this.near) if (o.id > r.id && o.way && !o.mate && o.trade !== 'jogger' && Math.abs(o.x - x) < 1.4 && Math.abs(o.z - z) < 1.4 && Math.cos(o.rot - r.rot) < -0.6 && !o.way.crossing(o.run, 3) && (r.id * 7 + o.id * 13 + Math.floor(this.hour)) % 4 === 0 && r.talked !== o && Math.abs(Math.hypot(o.x - x, o.z - z) - 1.1) < 0.2) { r.chat = o.chat = 5 + 5 * this.rand(); r.mate = o; o.mate = r; r.talked = o; o.talked = r; break; }
  }
  private p2 = { x: 0, z: 0, tx: 1, tz: 0 };
  private inside(o: Solid, x: number, z: number, r: number) { const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + r && Math.abs(dx * o.s + dz * o.c) < o.hd + r; }
  /** Somewhere to put a foot: nothing standing there, and off the road unless there is no other way by. */
  private stand(x: number, z: number, hard: boolean) { const q = this.net.query(x, z, true); return !(q && q.kerb < (hard ? -1.1 : 0.1)) && this.walks.open(x, z, 0.26); }

  // ---- drawing -------------------------------------------------------------------------------------
  /** A front door that stands open for real. */
  ajar?: (x: number, z: number) => boolean;
  private o3 = new THREE.Object3D(); private tint = new THREE.Color();
  /** How high the ground is for somebody on their way to a door: up its steps, and over the sill. */
  private floor(r: Resident, x = r.x, z = r.z) {
    const y = this.terrain.ground(x, z), way = r.way; if (!way) return y;
    const d = way.length - r.run < 7 ? r.go.door : r.run < 7 ? r.from0!.door : undefined; if (!d) return y;
    const v = (x - d.x) * Math.sin(d.ry) + (z - d.z) * Math.cos(d.ry), top = d.y + 0.12, foot = Math.max(0.85, d.foot); if (v > foot) return y;
    return v < 0.4 ? top : Math.max(y, top + (y - top) * (v - 0.4) / (foot - 0.4));
  }
  /** In somebody's own footsteps, `far` behind them: round the corner by a door as well, and from further inside when they have only just set out. */
  private after(r: Resident, far: number) {
    const q = this.trail; if (!r.way) { q.x = r.x - Math.sin(r.rot) * far; q.z = r.z - Math.cos(r.rot) * far; q.turn = r.rot; return q; }
    const back = r.run - far, w = this.q; r.way.at(Math.max(0, back), r.keep, w); const more = Math.min(0, back), aside = r.aside * Math.min(1, Math.max(0, Math.min(back, r.way.length - back) / 1.6));
    q.x = w.x + w.tx * more - w.tz * aside; q.z = w.z + w.tz * more + w.tx * aside; q.turn = Math.atan2(w.tx, w.tz); return q;
  }
  private trail = { x: 0, z: 0, turn: 0 };
  /** How much of a doorway they are in, from 0 to 1: one at a time there. */
  private narrow(r: Resident) { return r.way ? Math.min(1, Math.max(0, r.go.door ? 1 - (r.way.length - r.run - 1.7) / 1.1 : 0, r.from0!.door ? 1 - (r.run - 2.3) / 1.1 : 0)) : 0; }
  private flank(r: Resident) { const q = this.trail; q.x = r.x - Math.cos(r.rot) * 0.67; q.z = r.z + Math.sin(r.rot) * 0.67; q.turn = r.rot; return q; }
  /** Side by side: 1, hand in hand: 2, one behind the other: 0. */
  private along(r: Resident) { return (r.file ?? 0) > 0.3 ? 0 : r.fond && !this.wet && r.v > 0.3 ? 2 : 1; }
  /** Whoever is out with them: at their side where there is room for two, and behind them where there is not. */
  private company(chars: CharacterRenderer, r: Resident, pose: Pose, y: number) {
    const t = this.time, b = this.flank(r), bx = b.x, bz = b.z, want = this.narrow(r) || (this.walks.open(bx, bz, 0.24) && (this.net.query(bx, bz, true)?.kerb ?? 1) > 0.05 && Math.abs(this.terrain.ground(bx, bz) - this.terrain.ground(r.x, r.z)) < 0.25 || r.way?.crossing(r.run, 0.4) ? 0 : 1);
    const dt = Math.max(0.001, t - (r.paired ?? t - 0.016)), most = dt * 1.1; r.file = r.paired === undefined || t - r.paired > 1 ? want : r.file! + Math.max(-most, Math.min(most, want - r.file!)); r.paired = t;
    const u = r.file * r.file * (3 - 2 * r.file), q = this.after(r, 0.78), x = bx + (q.x - bx) * u, z = bz + (q.z - bz) * u, turn = r.rot + Math.atan2(Math.sin(q.turn - r.rot), Math.cos(q.turn - r.rot)) * u, two = r.mate || r.flee !== undefined ? 0 : this.along(r);
    this.eyes2.x = r.x; this.eyes2.z = r.z; this.eyes2.y = y + 1.35 * r.look.scale;
    const held = two > 1, m = r.mark ??= { x, z, phase: r.phase + 0.35, v: 0 }, gone = Math.hypot(x - m.x, z - m.z);
    if (gone < 1) { m.phase += gone * Math.PI / (kitStep(0) * r.pal!.scale) + dt * (1 - Math.min(1, gone / dt)); m.v += (gone / dt - m.v) * Math.min(1, dt * 8); } else m.v = r.v;
    m.x = x; m.z = z;
    chars.draw(x, r.file < 0.3 ? y : this.floor(r, x, z), z, turn, r.pal!, {
      phase: m.phase, stride: r.hop > 0 ? pose.stride : m.v < 0.08 ? 0 : Math.min(1, m.v / (r.pace * 0.7)), carrying: false, sitting: false, hop: pose.hop, lookAround: 0.25 * Math.sin(t * 0.4 + r.id * 2), umbrella: this.wet,
      link: held ? 1 : undefined, deed: held ? 'lead' : !r.v && !pose.talk && !pose.listen && !this.wet ? turnOf(LOOKING, t, r.id * 2.3 + 4) : undefined, deedAt: held ? [0.33, 0.77, 0.04] : undefined, deedK: pose.deedK,
      talk: two && pose.listen ? 1 : undefined, listen: two && pose.talk || r.mate ? true : undefined, lookAt: r.mate ? this.eyes : two && (pose.talk || pose.listen) && Math.sin(t * 1.1 + r.id * 3) > -0.4 ? this.eyes2 : undefined, mood: r.flee !== undefined ? 'fear' : 'happiness', moodK: 0.5,
    });
  }
  private eyes2 = { x: 0, y: 0, z: 0 };
  private drawn = 0; private shown: Resident[] = []; private eyes = { x: 0, y: 0, z: 0 };
  /** A footfall of somebody close by. */
  heel?: (x: number, z: number, run: number) => void;
  /** How many are in the picture at the moment. */
  get about() { return this.shown.length; }
  draw(chars: CharacterRenderer, night: number) {
    const { shown } = this, t = this.time; shown.length = 0;
    for (const r of this.near) if (r.d < this.far && r.at?.kind !== 'door') shown.push(r);
    roster(shown, r => r, r => r.d, this.most, r => r.pal || r.child ? 2 : 1, r => chars.sees(r.x, this.floor(r), r.z), this.far, Math.max(0, Math.min(0.1, t - this.drawn))); this.drawn = t;
    let open = 0;
    for (const r of shown) {
      chars.there = r.there!;
      const s = r.at, moving = Math.min(1, r.v / (r.pace * 0.7)), y = s?.kind === 'seat' ? 0 : this.floor(r), run = r.trade === 'jogger';
      const pose: Pose = { phase: r.phase, stride: r.hop > 0 ? 1 : s && !r.v ? 0 : moving, carrying: false, sitting: false, hop: 0.22 * Math.sin(Math.PI * r.hop), lookAround: moving > 0.5 ? 0.06 * Math.sin(t * 0.4 + r.id) : 0.3 * Math.sin(t * 0.45 + r.id), umbrella: this.wet && s?.kind !== 'seat' && !run && !r.dog, dog: r.dog && s?.kind !== 'seat' || undefined, jogging: run && moving > 0.4 || undefined, wave: r.wave > 0 ? Math.min(1, r.wave * 2) : undefined };
      if (r.trade === 'shopper' && r.parcel && s?.kind !== 'seat' && !this.wet) { if (r.id % 2) pose.groceryBasket = true; else pose.paperParcel = true; }
      // A doorway is for one at a time: there the little one lets go and comes along behind.
      const single = r.child ? this.narrow(r) : 0;
      if (r.child && single < 0.3) { pose.link = -1; pose.deed = 'lead'; pose.deedAt = [0.29, 0.75, 0.05]; }
      let { x, z } = r;
      if (s?.kind === 'seat') {
        const p = s.line[0], u = r.sit, k = u * u * (3 - 2 * u); x = p.x + (s.x - p.x) * k; z = p.z + (s.z - p.z) * k; pose.sitting = u > 0.35; pose.seat = s.seat; if (r.trade === 'worker') pose.picnicSnack = true; else if (u > 0.98 && r.id % 5 < 3) pose.deed = seatedDeed((r.id * 0.618034) % 1); else pose.settled = true;
        chars.draw(x, this.terrain.ground(p.x, p.z) * (1 - k) + s.y! * k, z, r.rot, r.look, pose); continue;
      }
      if (s) {
        if (r.trade === 'keeper') { pose.mood = 'concentration'; pose.moodK = 0.6; const beat = (t * 0.17 + r.id * 0.37) % 1; if (beat < 0.4) pose.sweeping = true; else if (beat < 0.65) pose.gesture = 'inspect'; }
        else if (s.watch && Math.sin(t * 0.3 + r.id) > 0.55) pose.deed = 'clap';
        else if (run) { pose.stride = 0.25; pose.phase = t * 5; }
        else if (!r.v && !r.child) pose.deed = turnOf(LOOKING, t, r.id * 1.7);
      } else if (r.mate) {
        // One speaks while the other listens, and then it is the other's turn.
        const o = r.mate, first = r.id < o.id, turn = Math.sin(t * 0.62 + Math.min(r.id, o.id)) + 0.35 * Math.sin(t * 1.7 + o.id + r.id), mine = first ? turn > 0.12 : turn < -0.12;
        this.eyes.x = o.x; this.eyes.z = o.z; this.eyes.y = y + 1.35 * o.look.scale; pose.lookAt = this.eyes; pose.lookAround = 0; pose.umbrella = false;
        if (mine) pose.talk = 1; else pose.listen = true;
        if (r.chat < 1.1) { pose.mood = 'happiness'; pose.talk = undefined; pose.wave = r.chat < 0.9 && r.id % 2 ? 0.7 : undefined; }
      } else if (r.halt && r.stuck > 1.4) { pose.mood = 'frustration'; pose.moodK = 0.5; }
      // About one walker in three has a cup, a phone or something to eat along.
      else if (!s && !run && !r.child) pose.deed = strollingDeed((r.id * 0.618034) % 1);
      if (r.flee !== undefined) { pose.mood = 'fear'; pose.deed = undefined; }
      else if (r.wave > 0) { pose.deed = undefined; pose.lookAt = senses.at; pose.lookAround = 0; pose.mood = 'happiness'; }
      else if (r.wait > 4) { pose.mood = 'boredom'; pose.moodK = 0.7; }
      const two = r.pal && !r.mate && r.flee === undefined ? this.along(r) : 0;
      if (two) {
        // One of them tells something while the other listens; in between they just walk.
        const turn = Math.sin(t * 0.4 + r.id * 1.9); pose.deed = undefined; pose.paperParcel = pose.groceryBasket = undefined;
        if (r.wave <= 0 && Math.abs(turn) > 0.25) { this.flank(r); this.eyes.x = this.trail.x; this.eyes.z = this.trail.z; this.eyes.y = y + 1.35 * r.pal!.scale; if (Math.sin(t * 1.3 + r.id) > -0.3) pose.lookAt = this.eyes; if (turn > 0) pose.talk = 1; else pose.listen = true; pose.mood = 'happiness'; pose.moodK = 0.5; }
        if (two > 1) { pose.link = -1; pose.deed = 'join'; pose.deedAt = [0.33, 0.77, 0.04]; pose.deedK = 0.16 * Math.sin(r.phase); pose.umbrella = false; }
      }
      // One umbrella for two, and the other one has it, between them.
      if (r.pal) pose.umbrella = false;
      chars.draw(x, y, z, r.rot, r.look, pose);
      if (r.child) {
        // The little one walks at their right hand, with quicker steps.
        const u = single * single * (3 - 2 * single), hand = single < 0.3; let cx = x - Math.cos(r.rot) * 0.56, cz = z + Math.sin(r.rot) * 0.56, turn = r.rot;
        if (u > 0) {
          const q = this.after(r, 0.66); cx += (q.x - cx) * u; cz += (q.z - cz) * u; turn += Math.atan2(Math.sin(q.turn - turn), Math.cos(q.turn - turn)) * u;
        }
        chars.draw(cx, hand ? y : this.floor(r, cx, cz), cz, turn, r.child, { ...pose, phase: r.phase * 1.5 + 1, link: hand ? 1 : undefined, deed: hand ? 'led' : undefined, deedAt: hand ? [0.27, 0.75, 0.05] : undefined, groceryBasket: undefined, paperParcel: undefined, wave: undefined, umbrella: false, talk: undefined, listen: undefined, lookAt: r.mate ? this.eyes : this.up(x, y + 1.35 * r.look.scale, z, t + r.id), mood: r.mate ? 'boredom' : 'curiosity' });
      }
      if (r.pal) this.company(chars, r, pose, y);
      const d = r.way && (r.way.length - r.run < 2.2 ? r.go.door : r.run < 1.7 ? r.from0!.door : undefined);
      if (d && open < DOORS && !this.ajar?.(d.x, d.z)) {
        // The door swings in: a slice of the hall grows from the side the hinges are on.
        const v = (r.x - d.x) * Math.sin(d.ry) + (r.z - d.z) * Math.cos(d.ry), k = Math.min(1, Math.max(0, (1.5 - v) / 0.9)), w = d.wide * 0.97 * k, o = this.o3; if (k < 0.03) continue;
        o.position.set(d.x + Math.sin(d.ry) * 0.215 - Math.cos(d.ry) * d.wide * 0.485, d.y + 0.05, d.z + Math.cos(d.ry) * 0.215 + Math.sin(d.ry) * d.wide * 0.485); o.rotation.set(0, d.ry, 0); o.scale.set(w, 2.14, 1); o.updateMatrix();
        this.leaves.setMatrixAt(open, o.matrix); this.leaves.setColorAt(open++, this.tint.setRGB(0.24 + 0.72 * night, 0.17 + 0.46 * night, 0.11 + 0.2 * night));
      }
    }
    chars.there = 1;
    this.leaves.count = open; this.leaves.visible = open > 0; if (open) { this.leaves.instanceMatrix.needsUpdate = true; this.leaves.instanceColor!.needsUpdate = true; }
  }
}
