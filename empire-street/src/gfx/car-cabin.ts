// The room inside a car. A vehicle is made as a closed shell with painted windows; for the ones somebody
// can sit in, this cuts real openings behind every pane, hangs clear glass in them, hollows the shell out
// and lines it: roof, pillars, sills and all. `car-interior.ts` puts the furniture in.

import * as THREE from 'three';
import type { DriveKind, VehicleSpec } from '../valley/vehicles';
import type { CarCabin } from './car-body';
import type { WheelPart } from './builder';
import { cabin as easy, steeringWheel } from './car-seats';
import { KIND, glaze } from './finish';

/** Clear glass that still catches the sky. */
export const CAR_GLASS = new THREE.MeshLambertMaterial({ color: 0x9fb9bd, transparent: true, opacity: 0.3, depthWrite: false });
glaze(CAR_GLASS, 'car');

/** Where everything stands in the cabin, in the vehicle's own space. */
export interface CabinPlan {
  kind: DriveKind; open: boolean;
  /** How far the seats are from the middle, the hips of whoever drives, and how large people are drawn in here. */
  side: number; hip: number; z: number; scale: number;
  /** The top of the seat cushion, the carpet, the inside of the walls and the ends of the room. */
  cushion: number; floor: number; wide: number; front: number; back: number;
  /** The top of the dashboard and the face of it, and the lining of the roof. */
  dash: number; face: number; roof: number;
  wheel: { radius: number; y: number; z: number; tilt: number };
  /** The hips of whoever sits in each row behind. */
  rows: number[];
}

const p0 = new THREE.Vector3(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3();
const VAN = new Set<DriveKind>(['van', 'ambulance', 'truck', 'flatbed', 'pickup']);
/** Vehicles that carry their people behind a plain shell for now. */
export const SHELLS = new Set<DriveKind>(['bus', 'engine', 'scooter']);

export function planCabin(kind: DriveKind, spec: VehicleSpec, g?: CarCabin): CabinPlan | undefined {
  const d = spec.door; if (SHELLS.has(kind) || !d) return undefined;
  if (spec.open) return { kind, open: true, side: easy.side, hip: easy.hip, z: easy.front, scale: easy.scale, cushion: easy.cushion, floor: 0.42, wide: d.x + 0.03, front: 0.62, back: kind === 'buggy' ? -0.6 : -1.26, dash: 0.945, face: 0.5, roof: 9, wheel: { ...steeringWheel }, rows: kind === 'buggy' ? [] : [easy.rear] };
  if (!g) return undefined;
  const c = d.cab, wide = d.x + 0.02, floor = c.y0 + 0.03, roof = g.c.y - 0.06, foot = (u: number) => g.skin(u, 0, p0);
  const front = foot(g.nose(wide)).z - 0.05, back = VAN.has(kind) ? Math.max(foot(g.tail(wide)).z + 0.05, c.z0) : foot(g.tail(wide)).z + 0.05;
  // Tall people in a low car sit deep, with their legs out in front.
  const hip = Math.max(floor + 0.15, Math.min(Math.max(c.seat + 0.12, floor + 0.25), roof - 0.96)), scale = THREE.MathUtils.clamp((roof - hip) / 1.13, 0.6, 1), s = scale / easy.scale;
  const z = spec.seat.z, dash = foot(g.nose(-spec.seat.x)).y + 0.045, r = 0.165 * THREE.MathUtils.clamp(scale + 0.12, 0.8, 1),
    // High enough for the bottom of the rim to clear the knees.
    y = Math.max(hip + 0.18 * s + 0.87 * r, dash - 0.09), wz = z + 0.375 * s;
  const rows: number[] = []; for (let r = z - 0.8; !VAN.has(kind) && r - 0.24 > back && rows.length < (kind === 'camper' ? 2 : 1); r -= 0.82) rows.push(r);
  // The column runs from the middle of the wheel down into the dashboard, just under the dials; the wheel stands square to it.
  const face = Math.min(front - 0.08, wz + 0.17), tilt = THREE.MathUtils.clamp(Math.atan2(y - (dash - 0.165), face + 0.03 - wz), 0.3, 0.62);
  return { kind, open: false, side: -spec.seat.x, hip, z, scale, cushion: hip - 0.1 * scale, floor, wide, front, back, dash, face, roof, wheel: { radius: r, y, z: wz, tilt }, rows };
}

// ---- cutting ------------------------------------------------------------------------------------------

/** One facet of a pane, as the hole it asks for: planes [x, y, z, d] with the inside positive. */
interface Hole { planes: [number, number, number, number][]; lo: THREE.Vector3; hi: THREE.Vector3 }
type Row = number[];

class Sheet {
  readonly names: string[]; readonly attrs: THREE.BufferAttribute[]; readonly sizes: number[]; readonly at: number;
  constructor(readonly geo: THREE.BufferGeometry) { this.names = Object.keys(geo.attributes); this.attrs = this.names.map(n => geo.attributes[n] as THREE.BufferAttribute); this.sizes = this.attrs.map(a => a.itemSize); this.at = this.sizes.slice(0, this.names.indexOf('position')).reduce((a, b) => a + b, 0); }
  row(i: number): Row { const r: Row = []; this.attrs.forEach((a, j) => { for (let c = 0; c < this.sizes[j]; c++) r.push(a.getComponent(i, c)); }); return r; }
}
/** What is left of a flat piece outside a set of planes. `null` when none of it is inside. */
function without(poly: Row[], at: number, planes: Hole['planes']): Row[][] | null {
  const out: Row[][] = []; let rest = poly;
  for (const [a, b, c, d] of planes) {
    const s = rest.map(q => q[at] * a + q[at + 1] * b + q[at + 2] * c + d); if (s.every(v => v <= 1e-6)) return null; if (s.every(v => v >= -1e-6)) continue;
    const keep: Row[] = [], shed: Row[] = [];
    rest.forEach((q, i) => {
      const n = (i + 1) % rest.length, w = rest[n], u = s[i], v = s[n]; (u >= 0 ? keep : shed).push(q);
      if (u >= 0 !== v >= 0) { const t = u / (u - v), m = q.map((x, k) => x + (w[k] - x) * t); keep.push(m); shed.push(m); }
    });
    if (shed.length > 2) out.push(shed); if (keep.length < 3) return null; rest = keep;
  }
  return out;
}
/** Cut every hole out of a shape. Points keep their places in the lists, so whatever refers to them still finds them; new ones follow after. */
/** Carry a piece of slow work through to its end at one go. */
export function whole<T>(work: Generator<void, T>): T { for (;;) { const r = work.next(); if (r.done) return r.value; } }
function* pierce(geo: THREE.BufferGeometry, order: number[], test: (tri: number, at: THREE.Vector3[]) => 'keep' | 'drop' | 'cut', holes: Hole[]) {
  const sheet = new Sheet(geo), pos = geo.attributes.position, xyz = pos.array, fresh: Row[] = [], source: number[] = [], index: number[] = [], base = pos.count, moved = new Map<number, number>(), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], lo = new THREE.Vector3(), hi = new THREE.Vector3();
  // The holes along the length of the car, a hand's breadth at a time, so that a facet is only asked about those beside it.
  const SPAN = 0.08, from0 = Math.min(...holes.map(h => h.lo.z)), bin = (z: number) => Math.floor((z - from0) / SPAN), near: Hole[][] = []; for (const h of holes) for (let k = bin(h.lo.z); k <= bin(h.hi.z); k++) (near[k] ??= []).push(h);
  const asked = new Map<Hole, number>();
  for (let i = 0; i < order.length; i += 3) {
    if (i % 1500 === 0) yield; moved.set(i, index.length); for (let k = 0; k < 3; k++) { const o = order[i + k] * 3; v[k].set(xyz[o], xyz[o + 1], xyz[o + 2]); } const what = test(i, v); if (what === 'drop') continue;
    const whole = () => index.push(order[i], order[i + 1], order[i + 2]); if (what === 'keep') { whole(); continue; }
    lo.copy(v[0]).min(v[1]).min(v[2]); hi.copy(v[0]).max(v[1]).max(v[2]); let parts: Row[][] | undefined;
    around: for (let k = Math.max(0, bin(lo.z)), end = Math.min(near.length - 1, bin(hi.z)); k <= end; k++) for (const h of near[k] ?? []) {
      if (hi.x < h.lo.x || lo.x > h.hi.x || hi.y < h.lo.y || lo.y > h.hi.y || hi.z < h.lo.z || lo.z > h.hi.z || asked.get(h) === i) continue; asked.set(h, i);
      const was = parts ?? [[sheet.row(order[i]), sheet.row(order[i + 1]), sheet.row(order[i + 2])]]; let hit = false; const now: Row[][] = [];
      for (const q of was) { const left = without(q, sheet.at, h.planes); if (left) { hit = true; now.push(...left); } else now.push(q); }
      if (hit) parts = now; if (parts && !parts.length) break around;
    }
    if (!parts) { whole(); continue; }
    for (const q of parts) { const f = base + fresh.length; fresh.push(...q); for (let k = 0; k < q.length; k++) source.push(order[i]); for (let k = 2; k < q.length; k++) index.push(f, f + k - 1, f + k); }
  }
  moved.set(order.length, index.length);
  const out = new THREE.BufferGeometry(); let from = 0;
  for (const [j, n] of sheet.names.entries()) {
    yield; const a = sheet.attrs[j], size = sheet.sizes[j], w = new Float32Array((base + fresh.length) * size); if (a.array instanceof Float32Array) w.set(a.array.subarray(0, base * size)); else for (let i = 0; i < base; i++) for (let c = 0; c < size; c++) w[i * size + c] = a.getComponent(i, c);
    fresh.forEach((r, i) => { for (let c = 0; c < size; c++) w[(base + i) * size + c] = r[from + c]; }); out.setAttribute(n, new THREE.BufferAttribute(w, size)); from += size;
  }
  out.setIndex(index); return { geo: out, moved, source };
}

export interface Shell { body: THREE.BufferGeometry; glass: THREE.BufferGeometry; /** The edge of every opening: two points on the glass and which way is out, twelve numbers each. */ edges: number[]; /** For every point the cutting added, one it took its colour from. */ source: number[]; line(geo: THREE.BufferGeometry): THREE.BufferGeometry }
const shells = new WeakMap<THREE.BufferGeometry, Shell>();

/** Open the shell of a closed car up. */
export const openShell = (geo: THREE.BufferGeometry, g: CarCabin, plan: CabinPlan): Shell => shells.get(geo) ?? whole(opening(geo, g, plan));
/** The same, a little at a time. */
export function* opening(geo: THREE.BufferGeometry, g: CarCabin, plan: CabinPlan): Generator<void, Shell> {
  const was = shells.get(geo); if (was) return was;
  const pos = geo.attributes.position, nor = geo.attributes.normal, part = geo.attributes.aPart, col = geo.attributes.color, ix = [...(geo.index!.array as Uint32Array)];
  const wheels = (geo.userData.wheels ?? []) as WheelPart[], lamps = geo.userData.lamps as Record<string, unknown> | undefined, lit = new Set<number>(); for (const k of ['head', 'tail', 'stop', 'left', 'right']) for (const i of (lamps?.[k] as number[]) ?? []) lit.add(i);
  const round = [0.08, 0.26, 0.45, 0.64, 0.8, 0.9].flatMap(k => Array.from({ length: 81 }, (_, i) => { const at = g.skin(i / 80, k, new THREE.Vector3()), t = g.skin(Math.min(1, i / 80 + 0.01), k, p1).clone().sub(g.skin(Math.max(0, i / 80 - 0.01), k, p2)), u = g.skin(i / 80, k + 0.05, p1).clone().sub(g.skin(i / 80, k - 0.05, p2)); return { at, out: t.cross(u).normalize() }; }));
  /** Which way the skin of the cabin faces nearest to a point, and how far off it is. */
  const facing = (q: THREE.Vector3) => { let best = round[0], d = Infinity; for (const r of round) { const e = (Math.abs(q.x) - r.at.x) ** 2 + (q.y - r.at.y) ** 2 + (q.z - r.at.z) ** 2; if (e < d) { d = e; best = r; } } return { d: Math.sqrt(d), x: Math.sign(q.x || 1) * best.out.x, y: best.out.y, z: best.out.z }; };
  const holes: Hole[] = [], deep: Hole[] = [], panes: number[] = [], gone = new Set<number>(), edge = new Map<string, number[]>(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Vector3(), e = new THREE.Vector3();
  const name = (v: THREE.Vector3) => `${Math.round(v.x * 2e3)},${Math.round(v.y * 2e3)},${Math.round(v.z * 2e3)}`;
  const facets: { i: number; n: THREE.Vector3 }[] = [], lean = new Map<string, THREE.Vector3>();
  let seen = 0; for (let i = 0; i < ix.length; i += 3) {
    if (part.getW(ix[i]) % 32 !== KIND.window) continue; if (++seen % 24 === 0) yield; a.fromBufferAttribute(pos, ix[i]); b.fromBufferAttribute(pos, ix[i + 1]); c.fromBufferAttribute(pos, ix[i + 2]); q.copy(a).add(b).add(c).divideScalar(3);
    const f = facing(q); if (f.d > 0.45 || q.z < plan.back - 0.12 || Math.abs(q.x) > g.c.wb + 0.05) continue;
    // The dark shapes painted on the glass stood for what was not there.
    if (Math.max(col.getX(ix[i]), col.getY(ix[i]), col.getZ(ix[i])) < 0.02) { gone.add(i); continue; }
    gone.add(i); panes.push(ix[i], ix[i + 1], ix[i + 2]); const m = new THREE.Vector3().crossVectors(p0.copy(b).sub(a), p1.copy(c).sub(a)); if (m.lengthSq() < 1e-14 || m.x * f.x + m.y * f.y + m.z * f.z < 0.5 * m.length()) continue;
    // The glass itself says which way out is at each of its points: the wider a facet, the more it counts.
    for (const v of [a, b, c]) { const k = name(v), l = lean.get(k); if (l) l.add(m); else lean.set(k, m.clone()); } facets.push({ i, n: m.clone().normalize() });
  }
  for (const l of lean.values()) l.normalize();
  for (const f of facets) {
    if (++seen % 60 === 0) yield;
    const i = f.i; n.copy(f.n); a.fromBufferAttribute(pos, ix[i]); b.fromBufferAttribute(pos, ix[i + 1]); c.fromBufferAttribute(pos, ix[i + 2]);
    const corners = [a, b, c], ups = corners.map(v => lean.get(name(v))!);
    const sides = corners.map((v, k) => { const w = corners[(k + 1) % 3], up = p0.copy(ups[k]).add(ups[(k + 1) % 3]); e.copy(up).cross(p1.copy(w).sub(v)).normalize(); return [e.x, e.y, e.z, -e.dot(v)] as [number, number, number, number]; });
    for (const [list, far] of [[holes, 0.05], [deep, 0.11]] as const) {
      const lo = a.clone().min(b).min(c), hi = a.clone().max(b).max(c); for (const v of corners) { p0.copy(v).addScaledVector(n, -far); lo.min(p0); hi.max(p0); p0.copy(v).addScaledVector(n, 0.03); lo.min(p0); hi.max(p0); }
      list.push({ planes: [...sides, [n.x, n.y, n.z, far - n.dot(a)], [-n.x, -n.y, -n.z, 0.03 + n.dot(a)]], lo, hi });
    }
    for (let k = 0; k < 3; k++) { const v = corners[k], w = corners[(k + 1) % 3], s = name(v), t = name(w); if (s === t) continue; const back = edge.get(t + '|' + s); if (back) edge.delete(t + '|' + s); else edge.set(s + '|' + t, [v.x, v.y, v.z, w.x, w.y, w.z, ups[k].x, ups[k].y, ups[k].z, ups[(k + 1) % 3].x, ups[(k + 1) % 3].y, ups[(k + 1) % 3].z]); }
  }
  // The deck under the glasshouse goes, as far as the lining reaches.
  const waist = Math.max(...Array.from({ length: 13 }, (_, i) => g.waist(i % 2 ? 0 : plan.wide * 0.6, plan.back + (plan.front - plan.back) * i / 12)), g.skin(0.5, 0, p0).y), box = [new THREE.Vector3(-plan.wide, plan.floor - 0.04, plan.back - 0.005), new THREE.Vector3(plan.wide, waist + 0.05, plan.front + 0.005)];
  const room: Hole = { planes: [[1, 0, 0, plan.wide], [-1, 0, 0, plan.wide], [0, 1, 0, -box[0].y], [0, -1, 0, box[1].y], [0, 0, 1, -box[0].z], [0, 0, -1, box[1].z]], lo: box[0], hi: box[1] };
  const spin = (i: number) => wheels.some(w => i >= w.from && i < w.to), low = plan.floor - 0.05;
  const cut = yield* pierce(geo, ix, (i, v) => gone.has(i) ? 'drop' : spin(i) || lit.has(ix[i]) || Math.max(v[0].y, v[1].y, v[2].y) < low || Math.min(v[0].z, v[1].z, v[2].z) > g.c.foot[0] + 0.1 || Math.max(v[0].z, v[1].z, v[2].z) < plan.back - 0.3 ? 'keep' : 'cut', [room, ...holes]);
  const body = cut.geo; body.userData = { ...geo.userData, wheels: wheels.map(w => ({ ...w, from: cut.moved.get(w.from)!, to: cut.moved.get(w.to)! })) };
  const glass = new THREE.BufferGeometry(), P = new Float32Array(panes.length * 3), N = new Float32Array(panes.length * 3); panes.forEach((v, i) => { for (let k = 0; k < 3; k++) { P[i * 3 + k] = pos.getComponent(v, k); N[i * 3 + k] = nor.getComponent(v, k); } }); glass.setAttribute('position', new THREE.BufferAttribute(P, 3)); glass.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  const shell: Shell = { body, glass, edges: [...edge.values()].flat(), source: cut.source, line: l => whole(pierce(l, [...(l.index!.array as Uint32Array)], () => 'cut', deep)).geo };
  shells.set(geo, shell); return shell;
}

// ---- what goes with the door --------------------------------------------------------------------------

/** The window of a door: its glass, the frame it runs in, the post left standing where a pane is longer than the door, and how high the metal of the door reaches. */
export interface Leaf { glass: THREE.BufferGeometry; rest: THREE.BufferGeometry; frame: THREE.BufferGeometry; post?: THREE.BufferGeometry; top: number }

/** A slim frame along pieces of edge, on the side `toward` lies. */
function framed(segs: number[][], toward: THREE.Vector3): THREE.BufferGeometry {
  const key = (x: number, y: number, z: number) => `${Math.round(x * 500)},${Math.round(y * 500)},${Math.round(z * 500)}`, inn = new Map<string, { v: THREE.Vector3; one: THREE.Vector3 }>(), pos: number[] = [], ix: number[] = [], a = new THREE.Vector3(), b = new THREE.Vector3(), m = new THREE.Vector3(), i = new THREE.Vector3();
  for (const s of segs) {
    a.set(s[0], s[1], s[2]); b.set(s[3], s[4], s[5]); m.set(s[6] + s[9], s[7] + s[10], s[8] + s[11]).normalize(); i.copy(b).sub(a).cross(m).normalize(); if (i.dot(m.copy(a).add(b).multiplyScalar(0.5).sub(toward)) > 0) i.negate();
    for (const k of [key(a.x, a.y, a.z), key(b.x, b.y, b.z)]) { const w = inn.get(k); if (w) w.v.add(i); else inn.set(k, { v: i.clone(), one: i.clone() }); }
  }
  for (const w of inn.values()) { w.v.normalize(); w.v.multiplyScalar(1 / Math.max(0.6, w.v.dot(w.one))); }
  // Round the section: along the face, down the inside, across the back and up again where it shuts.
  const ring = (s: number[], o: number) => { const w = inn.get(key(s[o], s[o + 1], s[o + 2]))!.v, at = (q: number, n: number) => new THREE.Vector3(s[o] + w.x * q + s[o + 6] * n, s[o + 1] + w.y * q + s[o + 7] * n, s[o + 2] + w.z * q + s[o + 8] * n); return [at(0.003, 0.004), at(0.02, 0.004), at(0.022, -0.03), at(0.003, -0.034)]; };
  const n = new THREE.Vector3(), mid = new THREE.Vector3();
  for (const s of segs) {
    const p = ring(s, 0), q = ring(s, 3); mid.set(0, 0, 0); for (const c of [...p, ...q]) mid.add(c); mid.divideScalar(8);
    for (let k = 0; k < 4; k++) { const l = (k + 1) % 4, c = [p[k], q[k], q[l], p[l]], o = pos.length / 3; n.copy(c[1]).sub(c[0]).cross(m.copy(c[3]).sub(c[0])); const out = n.dot(m.copy(c[0]).add(c[2]).multiplyScalar(0.5).sub(mid)) > 0; for (const e of c) pos.push(e.x, e.y, e.z); if (out) ix.push(o, o + 1, o + 2, o, o + 2, o + 3); else ix.push(o, o + 2, o + 1, o, o + 3, o + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

/** Part the glass of the door on one side from the rest. */
export function doorWindow(shell: Shell, side: 1 | -1, d: { z0: number; z1: number; belt: number }): Leaf | undefined {
  const P = shell.glass.attributes.position.array, N = shell.glass.attributes.normal.array, count = P.length / 3, id = new Map<string, number>(), par: number[] = [], own: number[] = [];
  const name = (x: number, y: number, z: number) => `${Math.round(x * 500)},${Math.round(y * 500)},${Math.round(z * 500)}`, find = (i: number): number => par[i] === i ? i : par[i] = find(par[i]);
  for (let i = 0; i < count; i++) { const k = name(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); let o = id.get(k); if (o === undefined) { o = par.length; id.set(k, o); par.push(o); } own.push(o); if (i % 3 === 2) { par[find(own[i - 1])] = find(o); par[find(own[i - 2])] = find(o); } }
  const span = new Map<number, number[]>(); for (let i = 0; i < count; i++) { const f = find(own[i]), s = span.get(f) ?? [9, -9, 9, -9]; s[0] = Math.min(s[0], P[i * 3 + 2]); s[1] = Math.max(s[1], P[i * 3 + 2]); s[2] = Math.min(s[2], P[i * 3] * side); s[3] = Math.max(s[3], P[i * 3 + 1]); span.set(f, s); }
  let best = -1, most = 0.2, ends = [0, 0]; for (const [f, s] of span) { const o = Math.min(s[1], d.z1) - Math.max(s[0], d.z0); if (s[2] > 0 && s[3] > d.belt + 0.1 && o > most) { most = o; best = f; ends = [s[0], s[1]]; } } if (best < 0) return undefined;
  const za = ends[0] < d.z0 - 0.045 ? d.z0 : -9, zb = ends[1] > d.z1 + 0.045 ? d.z1 : 9, inn: Row[] = [], out: Row[] = [], planes: Hole['planes'] = [[0, 0, 1, -za], [0, 0, -1, zb]];
  const fan = (q: Row[], to: Row[]) => { for (let k = 2; k < q.length; k++) to.push(q[0], q[k - 1], q[k]); };
  for (let i = 0; i < count; i += 3) {
    const tri = [0, 1, 2].map(k => { const o = (i + k) * 3; return [P[o], P[o + 1], P[o + 2], N[o], N[o + 1], N[o + 2]]; }); if (find(own[i]) !== best) { fan(tri, out); continue; }
    let rest: Row[] = tri; for (const [, , c, e] of planes) { const s = rest.map(q => q[2] * c + e), keep: Row[] = [], shed: Row[] = []; rest.forEach((q, k) => { const l = (k + 1) % rest.length, w = rest[l]; (s[k] >= 0 ? keep : shed).push(q); if (s[k] >= 0 !== s[l] >= 0) { const t = s[k] / (s[k] - s[l]), m = q.map((x, j) => x + (w[j] - x) * t); keep.push(m); shed.push(m); } }); if (shed.length > 2) fan(shed, out); rest = keep; if (rest.length < 3) break; }
    if (rest.length > 2) fan(rest, inn);
  }
  const make = (r: Row[]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(r.flatMap(q => q.slice(0, 3)), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(r.flatMap(q => q.slice(3)), 3)); return g; };
  // The edge of it, cut off where the door ends, and closed there again.
  const segs: number[][] = [], cross: [Row[], Row[]] = [[], []], e = shell.edges; for (let i = 0; i < e.length; i += 12) {
    const f = id.get(name(e[i], e[i + 1], e[i + 2])); if (f === undefined || find(f) !== best) continue; let p = [e[i], e[i + 1], e[i + 2], e[i + 6], e[i + 7], e[i + 8]], q = [e[i + 3], e[i + 4], e[i + 5], e[i + 9], e[i + 10], e[i + 11]], gone = false;
    ([[za, 1], [zb, -1]] as const).forEach(([z, s], j) => { const a = (p[2] - z) * s, b = (q[2] - z) * s; if (gone || a >= 0 && b >= 0) return; if (a < 0 && b < 0) { gone = true; return; } const t = a / (a - b), m = p.map((x, k) => x + (q[k] - x) * t); cross[j].push(m); if (a < 0) p = m; else q = m; });
    if (!gone) segs.push([p[0], p[1], p[2], q[0], q[1], q[2], p[3], p[4], p[5], q[3], q[4], q[5]]);
  }
  const mid = new THREE.Vector3(), posts: number[][] = []; for (const s of segs) mid.add(p0.set(s[0], s[1], s[2])); mid.divideScalar(segs.length || 1);
  for (const c of cross) if (c.length > 1) { c.sort((a, b) => a[1] - b[1]); const l = c[0], h = c[c.length - 1], s = [l[0], l[1], l[2], h[0], h[1], h[2], l[3], l[4], l[5], h[3], h[4], h[5]]; segs.push(s); posts.push(s); }
  let top = d.belt; for (let k = 0; k <= 8; k++) { const z = lerpIn(Math.max(ends[0], d.z0), Math.min(ends[1], d.z1), 0.12 + k / 8 * 0.76); let low = 9; for (const s of segs) if ((s[2] - z) * (s[5] - z) <= 0 && s[2] !== s[5]) low = Math.min(low, s[1] + (s[4] - s[1]) * (z - s[2]) / (s[5] - s[2])); if (low < 9) top = Math.max(top, low); }
  const post = posts.map(s => framed([s], p0.set(s[0], (s[1] + s[4]) / 2, s[2] + Math.sign(s[2] - mid.z))));
  return { glass: make(inn), rest: make(out), frame: framed(segs, mid), post: post.length ? joined(post) : undefined, top: top + 0.012 };
}
const lerpIn = THREE.MathUtils.lerp;
function joined(l: THREE.BufferGeometry[]) { const pos: number[] = [], nor: number[] = [], ix: number[] = []; for (const g of l) { const o = pos.length / 3; pos.push(...(g.attributes.position.array as Float32Array)); nor.push(...(g.attributes.normal.array as Float32Array)); for (const i of g.index!.array as Uint16Array) ix.push(o + i); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(ix); return g; }
