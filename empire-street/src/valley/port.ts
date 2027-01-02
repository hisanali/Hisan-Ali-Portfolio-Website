// Harbour Wharf at work, and the makers behind it. A crane moves containers between a moored coaster, a slot on
// the quay and lorries that really come and go by Cargo Road. Nothing is conjured up: what a lorry brings goes
// aboard, and what it takes away was there to be taken.

import * as THREE from 'three';
import { Builder, MAT, crafted, finished, shade, unfurnished } from '../gfx/builder';
import { randomLook, staffLook, type CharacterRenderer, type Look } from '../gfx/characters';
import { flatbedMesh } from '../gfx/models';
import { nightLens } from '../gfx/night';
import type { Player } from '../world/actors';
import { HALF, type Merge } from './access';
import { festoon } from './details';
import * as F from './furniture';
import type { Network } from './network';
import type { Perch } from './park';
import * as K from './port-kit';
import { placer } from './placer';
import { SEA_LEVEL } from './plan';
import { solid, type Solid, type Solids } from './solids';
import type { Town } from './town';
import type { Traffic } from './traffic';
import { BAY, BOX, COOPER_AT, CRANE, GATE_IN, GATE_OUT, JOINERY_AT, PAD_Z, PORT_DECKS, ROWS_Z, SHIP, STORE_AT, TIMBER_AT, WHARF, YARD_IN, YARD_OUT } from './wharf';
import { DECK, turnOf } from './folk';

export interface Harbour { perches: Perch[]; missed: string[] }

export function harbour(t: Town, statics: Builder, glow: Builder): Harbour {
  const missed: string[] = [], perches: Perch[] = [], { put, who, perch, bench, table, rail, land, local } = placer(t, missed, perches), { solids, night, signs, terrain, net } = t, d = PORT_DECKS[0], y = d.y;
  const both = (x: number, h: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void) => { statics.push(x, h, z, ry); glow.push(x, h, z, ry); f(statics, glow); statics.pop(); glow.pop(); };
  const block = (o: { x: number; z: number; ry: number }, u: number, v: number, hw: number, hd: number, tall = true) => { const p = local(o, o.ry, u, v); solids.add(solid(p.x, p.z, hw, hd, o.ry, tall)); };

  // ---- the quay -----------------------------------------------------------------------------------
  const deep = y - Math.min(...[-1, 1].map(u => terrain.landHeight(d.x + u * d.hw, d.z + d.hd))) + 0.6, front = WHARF.z + WHARF.hd;
  both(d.x, y, d.z, 0, b => { K.apron(b, d.hw, d.hd, deep); K.markings(b); });
  // A step along the edge stops wheels, and people too.
  both(d.x, y, front - 0.3, 0, b => b.box(d.hw * 2 - 0.4, 0.2, 0.26, 0x8a6444, 0, 0, 0, { r: 0.04 })); solids.add(solid(d.x, front - 0.2, d.hw, 0.16));
  for (let x = WHARF.x - WHARF.hw + 3; x < WHARF.x + WHARF.hw; x += 8.3) { put('bollard', x, front - 0.95, 0, 0.3, 0.3, b => K.bollard(b), { y }); if (x + 4 < WHARF.x + WHARF.hw - 1.5) both(x + 4, y, front, 0, b => K.fender(b)); }
  // The side walls fall away towards the water, so they are railed from where the drop begins.
  for (const s of [-1, 1]) { let v = d.hd; while (v > -d.hd && y - terrain.landHeight(d.x + s * (d.hw + 0.7), d.z + v) > 0.45) v -= 0.5; rail(d, s > 0 ? 'right' : 'left', s > 0 ? -d.hd + 0.4 : v, s > 0 ? -v : d.hd - 0.4, 0x3f7a78); }
  both(CRANE.x, y, CRANE.z, 0, (b, lit) => K.crane(b, lit)); for (const u of [-1, 1]) for (const v of [-1, 1]) solids.add(solid(CRANE.x + u * CRANE.halfX, CRANE.z + v * CRANE.halfZ, 0.5, 1.15));
  night.fixture(CRANE.x, y + 0.3, CRANE.z + 1, 0.2, 0xffe6b0, 9, 0.8);
  // Stacked containers make lanes along the back, and one row at the far end.
  const stack = (x: number, z: number, ry: number, n: number, seed: number) => { for (let k = 0; k < n; k++) both(x, y + k * BOX.h, z, ry, b => K.container(b, K.PAINT[(seed * 3 + k * 2) % 7])); solids.add(solid(x, z, BOX.l / 2, BOX.w / 2, ry, true)); };
  [[238.4, 3], [243.6, 2], [248.8, 3], [254, 1]].forEach(([x, n], i) => { stack(x, 171.1, 0, n, i); if (i !== 2) stack(x, 173.6, 0, Math.max(1, n - 1), i + 5); });
  for (let i = 0; i < 3; i++) { stack(267.8, 175 + i * 5.3, Math.PI / 2, [2, 3, 1][i], i + 2); if (i < 2) stack(265.3, 175 + i * 5.3, Math.PI / 2, [1, 2][i], i + 4); }
  [[234.4, 180.6, 0], [236.2, 180.2, 1], [235.2, 182.2, 2], [247.4, 179.6, 1], [249.1, 180.2, 0], [258.2, 181.4, 2], [259.6, 180.2, 0]].forEach(([x, z, k], i) => put('pallet', x, z, 0.2 * Math.sin(i * 2), 0.58, 0.56, b => K.pallet(b, k), { y, must: false }));
  put('casks', 253.6, 180.4, 0, 0.8, 1.3, b => K.casks(b), { y });
  for (const [x, z] of [[232.6, 177.6], [251, 177.4], [262.2, 187.6], [213.6, 173.4]]) { put('yard lamp', x, z, 0, 0.26, 0.26, (b, lit) => K.mast(b, lit), { y }); night.fixture(x, y + 6.0, z, 0.5, 0xffe4ac, 11, 1); }
  // The harbour office watches both ways in, with a bench and flowers by its door.
  { const o = { x: 220.2, z: 172, ry: 0 }; both(o.x, y, o.z, 0, (b, lit) => K.office(b, lit)); solids.add(solid(o.x, o.z, 1.65, 1.25, 0, true)); night.fixture(o.x + 0.75, y + 2.35, o.z + 1.5, 0.24, 0xffcf8c, 4, 0.8);
    put('tubs', o.x - 0.9, o.z + 1.75, 0, 0.6, 0.2, b => F.planterBox(b, 1.2, 3), { y }); bench('office bench', o.x + 3.1, o.z + 0.4, 0, true); put('clock', o.x - 3.2, o.z + 0.9, 0, 0.3, 0.3, F.streetClock, { y }); who(o.x + 0.7, o.z + 2.2, 0.2, 'stand'); }
  // At the quiet end, a table and seats that look out to sea past the crane.
  bench('quay seat', 246, front - 2, 0, false); bench('quay seat', 256.5, front - 2, 0, true); table('mess table', 262.8, 191, 0.4, 4, 0x3f7a78, true, 2);
  who(243.2, 180.9, 0.5, 'talk'); who(243.7, 182, 3.5, 'talk'); who(231.9, 182.4, 1.1, 'tend', { deed: 'note' }); who(213.6, 191.6, 0.4, 'gaze'); who(266, 191.8, 0.2, 'gaze');

  // Where a yard road meets Cargo Road the kerb is lowered and laid with setts.
  for (const [key, last] of [['wharf-in', false], ['wharf-out', true], ['store-yard', false], ['store-yard', true], ['timber-yard', false]] as const) {
    const e = net.edge('path:' + key)!, i = last ? e.n - 1 : 0, q = net.nearest(e.x[i], e.z[i], true)!, r = q.edge, side = net.frame(r, q.s, 3), s = Math.hypot(side.x - e.x[i], side.z - e.z[i]) < Math.hypot(net.frame(r, q.s, -3).x - e.x[i], net.frame(r, q.s, -3).z - e.z[i]) ? 1 : -1;
    const f = net.frame(r, q.s, s * (r.hw + 0.92)), ry = Math.atan2(s * f.tz, -s * f.tx);
    both(f.x, f.y, f.z, ry, b => { for (let k = 0; k < 9; k++) for (let j = 0; j < 4; j++) b.box(0.62, 0.24, 0.5, shade(0x928b80, [0, -0.07, 0.05, -0.03, 0.08][(k * 2 + j * 3) % 5]), (k - 4) * 0.66 + (j % 2) * 0.14, j === 3 ? -0.135 : -0.095, (j - 1.5) * 0.53, { rx: j === 3 ? 0.16 : 0 }); });
  }

  // ---- the warehouse ------------------------------------------------------------------------------
  {
    const o = STORE_AT, g = land(o.x, o.z), f = g + 1.05, front = local(o, o.ry, 0, K.STORE.hd + 1.5);
    both(o.x, g + 0.05, o.z, o.ry, (b, lit) => K.store(b, lit)); block(o, 0, 0, K.STORE.hw, K.STORE.hd); t.lots.push(solid(o.x, o.z, K.STORE.hw, K.STORE.hd, o.ry));
    both(front.x, f, front.z, o.ry, (b, lit) => K.dock(b, lit, K.STORE.hw - 0.4, 1.4, 1.4)); block(o, 0, K.STORE.hd + 1.5, K.STORE.hw - 0.4, 1.4, false);
    signs.add('works', 0, local(o, o.ry, 0, K.STORE.hd + 0.1).x, g + 7.41, o.z, o.ry, 5.4, 0.68, true); { const p = local(o, o.ry, 0, K.STORE.hd + 0.04); both(p.x, g + 6.98, p.z, o.ry, b => b.box(5.7, 0.86, 0.07, 0x2f4f4d, 0, 0, 0, { r: 0.03 })); }
    for (let k = -1; k <= 1; k++) { const p = local(o, o.ry, k * K.STORE.hw * 0.65, K.STORE.hd + 1.6); night.fixture(p.x, f + 2.6, p.z, 0.3, 0xffd592, 6, 0.9); }
    [[-10.6, 0], [-6.4, 2], [-2.2, 1], [2.6, 0], [7.4, 1], [10.9, 2]].forEach(([u, k]) => { const p = local(o, o.ry, u, K.STORE.hd + 1.7); both(p.x, f, p.z, o.ry + 0.06 * u, b => K.pallet(b, k)); });
    for (const [u, q] of [[-4.4, 'sell'], [5.0, 'stand']] as const) { const p = local(o, o.ry, u, K.STORE.hd + 2.1); who(p.x, p.z, o.ry, q, { y: f, raised: true }); }
    for (const [u, v] of [[-9, 5.1], [1.6, 5.4]]) { const p = local(o, o.ry, u, K.STORE.hd + v - 0.4); put('sack truck', p.x, p.z, o.ry, 0.58, 0.56, b => K.pallet(b, u < 0 ? 1 : 0), { must: false }); }
    { const p = local(o, o.ry, 4.4, K.STORE.hd + 3.9); who(p.x, p.z, o.ry + Math.PI, 'talk'); }
  }

  // ---- the timber yard ----------------------------------------------------------------------------
  {
    const o = TIMBER_AT, g = land(o.x, o.z); both(o.x, g, o.z, o.ry, (b, lit) => K.timberShed(b, lit)); for (let i = 0; i <= 4; i++) for (const v of [-1, 1]) block(o, -K.TIMBER.hw + 0.2 + i * (K.TIMBER.hw * 2 - 0.4) / 4, v * (K.TIMBER.hd - 0.2), 0.2, 0.2, false);
    block(o, 0, -K.TIMBER.hd + 0.1, K.TIMBER.hw, 0.1); t.lots.push(solid(o.x, o.z, K.TIMBER.hw, K.TIMBER.hd, o.ry));
    [[-6.2, -2.3, 3.6, 8, 0], [-6.2, -0.7, 3.6, 5, 1], [-2, -2.3, 3.6, 10, 2], [2.2, -2.3, 3.6, 6, 1], [6.3, -2.3, 3.4, 9, 0], [6.3, -0.7, 3.4, 4, 2]].forEach(([u, v, l, n, seed]) => { const p = local(o, o.ry, u, v); both(p.x, g + 0.02, p.z, o.ry, b => K.boards(b, l, n, seed)); block(o, u, v, l / 2, 0.66, false); });
    for (const u of [-5.6, 0, 5.6]) { const p = local(o, o.ry, u, 1.2); night.fixture(p.x, g + 3.6, p.z, 0.3, 0xffd592, 6, 0.9); }
    put('sawhorse', ...at(o, 0.4, 1.6), o.ry + 0.2, 1.2, 0.36, b => K.sawhorse(b)); who(...at(o, 0.5, 1.13), o.ry, 'tend', { deed: 'plane', at: [0.03, 0.92, 0.47] }); who(...at(o, -3.4, 1.9), o.ry + 0.6, 'browse', { deed: 'behind' });
    put('logs', 251.8, 144.2, 0.05, 3.2, 1.4, b => K.logs(b, 5.8, 4)); put('logs', 246.4, 125.4, -0.12, 2.8, 1.1, b => K.logs(b, 5, 3)); put('boards', 253.4, 126.2, 0.04, 1.8, 0.7, b => K.boards(b, 3.4, 6, 4));
    // The yard's own arch over the way in.
    const gate = { x: 241.6, z: 131.2, ry: -Math.PI / 2 + 0.12 }, gy = land(gate.x, gate.z);
    both(gate.x, gy, gate.z, gate.ry, b => { for (const s of [-1, 1]) { b.cyl(0.17, 0.2, 4.7, 0x7a5640, s * 3.1, -0.3, 0, { seg: 9 }); b.box(0.13, 1.2, 0.13, 0x7a5640, s * 2.66, 3.2, 0, { rz: s * 0.75 }); } b.cyl(0.17, 0.17, 7.4, 0x8a6444, 0, 4.4 - 3.7, 0, { rz: Math.PI / 2, seg: 9 }); b.box(4.9, 0.74, 0.1, 0x3f4a34, 0, 3.42, 0, { r: 0.03 }); });
    for (const s of [-1, 1]) block(gate, s * 3.1, 0, 0.22, 0.22, false); for (const s of [0, 1]) { const p = local(gate, gate.ry, 0, s ? -0.06 : 0.06); signs.add('works', 1, p.x, gy + 3.79, p.z, gate.ry + s * Math.PI, 4.6, 0.575, true); }
  }

  // ---- the makers ---------------------------------------------------------------------------------
  {
    const o = JOINERY_AT, g = Math.max(land(o.x - 6, o.z), land(o.x + 6, o.z), land(o.x, o.z - 4)) - 0.28; both(o.x, g, o.z, o.ry, (b, lit) => K.joinery(b, lit)); block(o, 0, 0, K.JOINERY.hw, K.JOINERY.hd); t.lots.push(solid(o.x, o.z, K.JOINERY.hw, K.JOINERY.hd, o.ry));
    const s = local(o, o.ry, 0, K.JOINERY.hd + 0.3); both(s.x, g + 3.0, s.z, o.ry, b => { b.box(4.8, 0.72, 0.08, 0x3f5a50, 0, 0.18, -0.12, { r: 0.03 }); }); { const p = local(o, o.ry, 0, K.JOINERY.hd + 0.235); signs.add('works', 2, p.x, g + 3.54, p.z, o.ry, 4.5, 0.56, true); }
    const l = local(o, o.ry, 0, K.JOINERY.hd - 1); night.fixture(l.x, g + 2.6, l.z, 0.4, 0xffc070, 6.5, 1);
    put('sawhorse', ...at(o, 3.2, K.JOINERY.hd + 1.2), o.ry, 1.2, 0.36, b => K.sawhorse(b)); who(...at(o, 3.3, K.JOINERY.hd + 1.86), o.ry + Math.PI, 'tend', { deed: 'polish', at: [0.10, 0.91, 0.66] }); put('boards', ...at(o, -4.6, K.JOINERY.hd + 1), o.ry, 1.7, 0.66, b => K.boards(b, 3.2, 4, 1)); who(...at(o, -1.1, K.JOINERY.hd + 1.4), o.ry + 0.4, 'stand');
    put('new chairs', ...at(o, 6.2, K.JOINERY.hd + 0.8), o.ry, 0.82, 0.3, F.seat, { must: false });
  }
  {
    const o = COOPER_AT, g = Math.max(land(o.x - 4, o.z + 3), land(o.x + 4, o.z + 3), land(o.x, o.z)) - 0.1; both(o.x, g, o.z, o.ry, (b, lit) => K.cooperage(b, lit)); block(o, 0, 0, K.COOPER.hw, K.COOPER.hd); t.lots.push(solid(o.x, o.z, K.COOPER.hw, K.COOPER.hd, o.ry));
    both(o.x - 2.5, g + 1.3, o.z + K.COOPER.hd + 0.09, 0, b => { b.box(2.4, 0.5, 0.07, 0x5a3d2c, 0, 0, 0, { r: 0.03 }); }); signs.add('works', 4, o.x - 2.5, g + 1.55, o.z + K.COOPER.hd + 0.14, 0, 2.3, 0.29, true);
    night.fixture(o.x - 0.2, g + 1.9, o.z + K.COOPER.hd + 0.4, 0.4, 0xffae5c, 5.5, 1);
    put('coopering', o.x - 3.2, o.z + K.COOPER.hd + 1.5, 0.3, 0.95, 0.5, b => K.coopering(b)); who(o.x - 3.2, o.z + K.COOPER.hd + 2.28, Math.PI + 0.08, 'tend', { deed: 'hammer', at: [0.02, 0.99, 0.50] }); put('casks', o.x + 5.7, o.z + 1.2, 0, 0.8, 1.35, b => K.casks(b));
    [[2.2, 1.0], [3.4, 0.85]].forEach(([u, v]) => put('barrel', o.x + u, o.z + K.COOPER.hd + v, 0, 0.32, 0.32, b => K.barrel(b, 0, 0, 0))); bench('yard bench', o.x + 5.4, o.z + K.COOPER.hd + 1.4, 0, false);
    // Lights strung between the two shops over the passage.
    const a = { x: o.x + 1, y: g + 3, z: o.z + K.COOPER.hd }, c = { x: o.x + 1.6, y: land(o.x, 122.6) + 3.4, z: JOINERY_AT.z - K.JOINERY.hd }; festoon(statics, glow, a.x, a.y, a.z, c.x, c.y, c.z); night.fixture((a.x + c.x) / 2, (a.y + c.y) / 2 - 0.5, (a.z + c.z) / 2, 0.3, 0xffcf8c, 6, 0.7);
  }
  if (put('quay bench', 208.6, front - 1.3, 0.2, 0.82, 0.28, F.seat, { y, must: false })) perch(208.6, front - 1.28, 0.2, 'Look out to sea', 'beach', -0.8, y, F.BENCH);
  return { perches, missed };
  function at(o: { x: number; z: number; ry: number }, u: number, v: number): [number, number] { const p = local(o, o.ry, u, v); return [p.x, p.z]; }
}

/** Somewhere a box can be: on the lorry, on the marked slot, or in a row and tier aboard. */
type Slot = 'lorry' | 'pad' | `${0 | 1 | 2}${0 | 1}`;
const ABOARD = [0, 1, 2].flatMap(r => [0, 1].map(k => `${r}${k}` as Slot)), HATCH = SHIP.deck + 0.47, HIGH = 9.95, LIFT = 1.9, RUN = 2.5;
interface Lorry { mesh: THREE.Mesh; way: 'coming' | 'in' | 'load' | 'out' | 'merge' | 'pull'; brings: boolean; done: boolean; s: number; v: number; at: number; line: THREE.CatmullRomCurve3; long: number; x: number; z: number; rot: number; stuck: number }

/** A lorry of the port's own, made as well as any other on the road. */
const lorryMesh = (color: number) => finished(crafted('body', () => unfurnished(() => flatbedMesh(color))));

const LORRIES = [0x3f7a78, 0xb95a40, 0xd19a45];
export class Port {
  readonly group = new THREE.Group();
  readonly slots = new Map<Slot, THREE.Mesh>();
  lorry?: Lorry; loads = 0; private turn = false; private rest = 3;
  private vessel = new THREE.Group(); private trolley = new THREE.Group(); private hook: THREE.Mesh; private ropes: THREE.Mesh[] = [];
  /** Where the trolley is along the boom and how high the grip hangs, in the world. */
  private z = 193; private y = HIGH; private job?: { from: Slot; to: Slot; step: number; t: number }; private carried?: THREE.Mesh;
  private pause = 4; private t = 0; private thump = false; private moving = false; private signaller: Look = { ...staffLook({ shirt: 0xe28a3c, pants: 0x39434f, hat: 'cap', hatColor: 0xf3e6c8 }, 5), apron: 0 };
  private hands: Look[] = [0, 1].map(() => ({ ...randomLook(), bag: 0 }));
  private pad: Solid = solid(CRANE.x, PAD_Z, BOX.l / 2, BOX.w / 2, 0, true);
  constructor(private player: Player, private net: Network, private traffic: Traffic, private merge: Merge, private ground: (x: number, z: number) => number, private solids: Solids,
    private yard: { mind(m: THREE.Mesh): void; blocked(m: THREE.Mesh, x: number, z: number, rot: number): boolean }) {
    for (const color of LORRIES) lorryMesh(color);
    this.group.name = 'port';
    const part = (parent: THREE.Object3D, f: (b: Builder, lit: Builder) => void) => { const b = new Builder(), lit = new Builder(); f(b, lit); const m = b.mesh(MAT.solid, true); parent.add(m); if (!lit.empty) { const g = new THREE.Mesh(lit.geometry(), nightLens); g.renderOrder = 2; parent.add(g); } return m; };
    part(this.vessel, (b, lit) => { K.ship(b, lit, SEA_LEVEL); [225.1, 230.5, 235.9].forEach((x, i) => { b.push(x - SHIP.x, 0, 0); K.cargo(b, i, HATCH - SEA_LEVEL); b.pop(); }); });
    this.vessel.position.set(SHIP.x, SEA_LEVEL, SHIP.z); this.group.add(this.vessel);
    part(this.trolley, (b, lit) => K.trolley(b, lit)); this.trolley.position.set(CRANE.x, WHARF.y + CRANE.boom, 0); this.group.add(this.trolley);
    this.hook = part(this.group, b => K.spreader(b));
    for (const x of [-0.6, 0.6]) for (const z of [-0.35, 0.35]) { const r = new THREE.Mesh(ROPE, STEEL); r.position.set(x, -0.45, z); this.trolley.add(r); this.ropes.push(r); }
    (['00', '01', '10', '20'] as Slot[]).forEach((s, i) => this.put(s, this.box(i)));
    this.put('pad', this.box(5)); this.pose();
  }
  /** How many boxes there are in the crane's charge altogether. */
  get boxes() { return this.slots.size + (this.carried ? 1 : 0); }
  private box(i: number) { const c = K.PAINT[i % 7]; let g = SHELLS.get(c); if (!g) { const b = new Builder(); K.container(b, c); SHELLS.set(c, g = b.geometry()); } const m = new THREE.Mesh(g, MAT.solid); m.castShadow = m.receiveShadow = true; return m; }
  private put(s: Slot, m: THREE.Mesh) {
    this.slots.set(s, m); m.rotation.set(0, 0, 0);
    if (s === 'lorry') { m.userData.cargo = true; this.lorry!.mesh.add(m); m.rotation.y = Math.PI / 2; m.position.set(0, K.BED, -0.92); }
    else if (s === 'pad') { this.group.add(m); m.position.set(CRANE.x, WHARF.y + 0.01, PAD_Z); this.solids.add(this.pad); }
    else { this.vessel.add(m); m.position.set(CRANE.x - SHIP.x, this.floor(s) - SEA_LEVEL, ROWS_Z[+s[0]] - SHIP.z); }
  }
  private take(s: Slot) { const m = this.slots.get(s)!; this.slots.delete(s); if (s === 'pad') this.solids.remove(this.pad); m.removeFromParent(); m.rotation.set(0, 0, 0); this.group.add(m); this.carried = m; }
  private where(s: Slot) { return s === 'lorry' ? BAY.z : s === 'pad' ? PAD_Z : ROWS_Z[+s[0]]; }
  /** The height a box in this place stands at. */
  private floor(s: Slot) { return s === 'lorry' ? WHARF.y + K.BED + 0.01 : s === 'pad' ? WHARF.y + 0.01 : HATCH + +s[1] * BOX.h; }
  private top() { return ABOARD.filter(s => this.slots.has(s) && (s[1] === '1' || !this.slots.has(`${s[0]}1` as Slot)))[this.loads % 3] ?? ABOARD.find(s => s[1] === '1' && this.slots.has(s)) ?? ABOARD.find(s => this.slots.has(s)); }
  private room() { return ABOARD.find(s => !this.slots.has(s) && (s[1] === '0' || this.slots.has(`${s[0]}0` as Slot))); }
  private next(): { from: Slot; to: Slot } | undefined {
    const l = this.lorry, room = this.room(), top = this.top();
    if (l?.way === 'load' && !l.done) {
      if (l.brings && this.slots.has('lorry')) return room ? { from: 'lorry', to: room } : undefined;
      if (!l.brings && !this.slots.has('lorry')) return this.slots.has('pad') ? { from: 'pad', to: 'lorry' } : top ? { from: top, to: 'lorry' } : undefined;
    }
    if (l && l.way !== 'coming') return undefined;
    return this.slots.has('pad') ? room && { from: 'pad', to: room } : top && { from: top, to: 'pad' };
  }

  private crane(dt: number) {
    this.moving = false;
    if (!this.job) { if ((this.pause -= dt) > 0) return; const n = this.next(); if (!n) { this.pause = 1; return; } this.job = { ...n, step: 0, t: 0 }; }
    const j = this.job, go = (z: number, y: number) => {
      const dz = z - this.z, dy = y - this.y, ease = (d: number, v: number) => Math.sign(d) * Math.min(Math.abs(d), dt * Math.max(0.12, Math.min(v, Math.abs(d) * 1.5)));
      this.z += ease(dz, RUN); this.y += ease(dy, LIFT); this.moving = Math.abs(dz) + Math.abs(dy) > 0.01; return !this.moving;
    };
    // Nobody works a load over someone's head: it waits until they have moved on.
    const p = this.player, under = (s: Slot) => (s === 'lorry' || s === 'pad') && Math.abs(p.x - CRANE.x) < BOX.l / 2 + 1 && Math.abs(p.z - this.where(s)) < BOX.w / 2 + 0.9, hold = (s: Slot) => under(s) && !p.carSeat;
    const s = j.step < 4 ? j.from : j.to, reach = this.floor(s) + BOX.h, done = () => { j.step++; j.t = 0; };
    if (j.step === 0) { if (go(this.z, HIGH)) done(); }
    else if (j.step === 1 || j.step === 5) { if (go(this.where(s), HIGH)) done(); }
    else if (j.step === 2 || j.step === 6) { if (hold(s) && this.y > reach + 1.6) { go(this.z, Math.max(reach + 1.6, this.y)); return; } if (go(this.where(s), reach)) { if (j.step === 6) this.thump = true; done(); } }
    else if (j.step === 3) { if ((j.t += dt) > 0.8) { this.take(j.from); done(); } }
    else if (j.step === 4) { if (go(this.z, HIGH)) done(); }
    else if ((j.t += dt) > 0.7) {
      const m = this.carried!; this.carried = undefined; m.removeFromParent(); this.put(j.to, m); this.loads++;
      if (j.from === 'lorry' || j.to === 'lorry') this.lorry!.done = true;
      this.job = undefined; this.pause = this.lorry && this.lorry.way !== 'coming' ? 0.5 : 9;
    }
  }

  /** Ask for a lorry. It sets out where nobody is looking and drives here by the ordinary roads. */
  private send() {
    const e = this.net.edge('cargo')!, brings = ABOARD.filter(s => this.slots.has(s)).length < 3 || (this.turn && !!this.room()), mesh = lorryMesh(LORRIES[this.loads % 3]);
    mesh.userData.vehicle = { kind: 'truck', flat: true, color: LORRIES[this.loads % 3] };
    const l = this.lorry = { mesh, way: 'coming', brings, done: false, s: 0, v: 0, at: 0, x: 0, z: 0, rot: 0, stuck: 0 } as unknown as Lorry;
    if (brings) this.put('lorry', this.box(this.loads * 2 + 1));
    const ok = this.traffic.send({ key: 'port', edge: e, dir: -1, mesh, kind: 'truck', gate: () => GATE_IN, ready: () => true, arrive: car => {
      l.line = new THREE.CatmullRomCurve3([[car.x, car.z], ...YARD_IN, [BAY.x, BAY.z], ...YARD_OUT].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'); l.line.arcLengthDivisions = 300;
      l.long = l.line.getLength(); let best = 1e9; for (let i = 0; i <= 600; i++) { const q = l.line.getPointAt(i / 600), d = Math.hypot(q.x - BAY.x, q.z - BAY.z); if (d < best) { best = d; l.at = i / 600 * l.long; } }
      l.way = 'in'; l.v = car.v; l.x = car.x; l.z = car.z; l.rot = car.rot; this.group.add(mesh); this.yard.mind(mesh);
    } }, this.traffic.hidden);
    if (!ok) { this.slots.delete('lorry'); this.lorry = undefined; this.rest = 4; } else this.turn = !this.turn;
  }
  /** The lorry in the yard, unless the crane is over it, and how to hand it to the player. */
  borrowable() {
    const l = this.lorry; if (!l || l.way === 'coming' || this.job) return undefined;
    return { mesh: l.mesh, x: l.x, z: l.z, rot: l.rot, color: l.mesh.userData.vehicle.color as number, take: () => { this.merge.release(l.mesh); l.mesh.removeFromParent(); this.slots.delete('lorry'); this.lorry = undefined; this.rest = 25; } };
  }
  private drive(dt: number) {
    const l = this.lorry;
    if (!l) { const p = this.player; if ((this.rest -= dt) <= 0) { if (Math.hypot(p.x - CRANE.x, p.z - 160) < 190) this.send(); else this.rest = 3; } return; }
    if (l.way === 'coming') { if (!l.mesh.parent) { this.slots.delete('lorry'); this.lorry = undefined; this.rest = 12; } return; }
    const e = this.net.edge('cargo')!, lane = (s: number) => this.net.frame(e, s, e.spec.lane);
    if (l.way === 'load') { l.v = 0; if (l.done && !this.job) l.way = 'out'; }
    else if (l.way === 'in' || l.way === 'out') {
      const stop = l.way === 'in' ? l.at : l.long, left = stop - l.s; if (left < 0.06) { l.way = l.way === 'in' ? 'load' : 'merge'; l.v = 0; return; }
      const q = l.line.getPointAt(Math.min(1, (l.s + 2) / l.long)), bend = Math.abs(turnTo(Math.atan2(q.x - l.x, q.z - l.z), l.rot)), want = Math.min(4.4 - 2.2 * Math.min(1, bend / 0.6), Math.sqrt(2 * 1.5 * left) + 0.1);
      this.roll(l, dt, want, l.line.getPointAt(Math.min(1, (l.s + Math.max(0.01, l.v * dt)) / l.long)), l.line.getTangentAt(Math.min(1, (l.s + l.v * dt) / l.long)));
    } else {
      const a = lane(GATE_OUT + 5.4), b = lane(GATE_OUT);
      if (l.way === 'merge') {
        if (!this.merge.claim(l.mesh, 'truck', l.x, l.z, l.rot, [a.x, a.z, b.x, b.z], dt, { edge: e, dir: -1 }, GATE_OUT + 7, GATE_OUT)) return;
        l.line = new THREE.CatmullRomCurve3([new THREE.Vector3(l.x, 0, l.z), new THREE.Vector3(l.x + Math.sin(l.rot) * 2, 0, l.z + Math.cos(l.rot) * 2), new THREE.Vector3(a.x, 0, a.z), new THREE.Vector3(b.x, 0, b.z)], false, 'centripetal'); l.long = l.line.getLength(); l.s = 0; l.way = 'pull';
      }
      if (l.s > l.long - 0.1) {
        this.merge.release(l.mesh); this.traffic.join(l.mesh, 'truck', e, -1, GATE_OUT, l.x, l.z, l.rot, l.v); this.slots.delete('lorry'); this.lorry = undefined; this.rest = 16 + Math.random() * 16; return;
      }
      this.roll(l, dt, Math.min(3.2, this.traffic.pace(l.x, l.z, l.rot, HALF.truck[0])), l.line.getPointAt(Math.min(1, (l.s + Math.max(0.01, l.v * dt)) / l.long)), l.line.getTangentAt(Math.min(1, (l.s + l.v * dt) / l.long)));
    }
  }
  private roll(l: Lorry, dt: number, want: number, q: THREE.Vector3, dir: THREE.Vector3) {
    const rot = Math.atan2(dir.x, dir.z);
    if (this.yard.blocked(l.mesh, q.x + dir.x * 0.5, q.z + dir.z * 0.5, rot)) { l.v = Math.max(0, l.v - 9 * dt); l.stuck += dt; if (l.v < 0.4) { l.v = 0; return; } } else { l.stuck = 0; l.v += Math.max(-4 * dt, Math.min(1.5 * dt, want - l.v)); }
    l.s += l.v * dt; l.x = q.x; l.z = q.z; l.rot = rot; this.stand(l);
  }
  private stand(l: Lorry) { const r = 1.9, sx = Math.sin(l.rot), sz = Math.cos(l.rot), f = this.ground(l.x + sx * r, l.z + sz * r), b = this.ground(l.x - sx * r, l.z - sz * r); l.mesh.position.set(l.x, (f + b) / 2 + 0.012, l.z); l.mesh.rotation.set(-Math.atan2(f - b, 2 * r), l.rot, 0, 'YXZ'); }

  update(dt: number) {
    this.t += dt; this.drive(dt); this.crane(dt); this.pose();
  }
  private pose() {
    const far = Math.hypot(this.player.x - SHIP.x, this.player.z - SHIP.z) > 330; this.group.visible = !far; if (far) return;
    this.trolley.position.z = this.z; const top = WHARF.y + CRANE.boom - 0.45, sway = this.moving ? 0.02 * Math.sin(this.t * 1.7) : 0;
    this.hook.position.set(CRANE.x + sway, this.y, this.z); for (const r of this.ropes) r.scale.y = Math.max(0.1, top - this.y - 0.4);
    if (this.carried) this.carried.position.set(CRANE.x + sway, this.y - BOX.h, this.z);
    // Moored tight, she only breathes with the swell.
    this.vessel.position.y = SEA_LEVEL + 0.018 * Math.sin(this.t * 0.7); this.vessel.rotation.z = 0.0008 * Math.sin(this.t * 0.45);
  }
  sound() { const near = 1 - Math.hypot(this.player.x - CRANE.x, this.player.z - CRANE.z) / 70, landed = this.thump; this.thump = false; return { near: this.moving || landed ? near : 0, landed }; }
  draw(chars: CharacterRenderer, time: number) {
    if (Math.hypot(this.player.x - CRANE.x, this.player.z - CRANE.z) > 80) return;
    // The signaller watches the load and waves it down.
    const s = this.job ? this.job.step < 4 ? this.job.from : this.job.to : undefined, low = !!s && (s === 'lorry' || s === 'pad') && (this.job!.step === 2 || this.job!.step === 6), x = CRANE.x + 6.2, z = 188.4;
    chars.draw(x, WHARF.y, z, Math.atan2(CRANE.x - x, this.z - z), this.signaller, { phase: time * 1.2, stride: 0, carrying: false, sitting: false, hop: 0, deed: low ? 'marshal' : 'lookout' });
    // Two of the crew look down from the ship's rail.
    this.hands.forEach((look, i) => chars.draw(SHIP.x + 11.2 + i * 0.9, SHIP.deck + 0.06, SHIP.z - 3.72, Math.PI + 0.3 * Math.sin(time * 0.3 + i * 2), look, { phase: time * 0.9 + i, stride: 0, carrying: false, sitting: false, hop: 0, lookAround: .4 * Math.sin(time * .33 + i * 2), deed: turnOf(DECK, time, i * 6.1) }));
  }
}
const SHELLS = new Map<number, THREE.BufferGeometry>(), ROPE = K.rope(), STEEL = new THREE.MeshLambertMaterial({ color: 0x4a4f50 });
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
