// A door that really opens. The piece of bodywork is cut out of the vehicle's own shape, hung on its
// hinge and lined on the inside; once it is shut again the vehicle gets its whole body back.

import * as THREE from 'three';
import type { VehicleSpec } from '../valley/vehicles';
import { Builder, MAT, isSolid } from './builder';
import { CAR_GLASS } from './car-cabin';
import type { Cabin } from './car-interior';
import type { Kind } from './finish';

type Cut = { inside?: THREE.BufferGeometry; outside: THREE.BufferGeometry };
/** Shapes kept for the next time the same vehicle opens. */
const kept = new WeakSet<THREE.BufferGeometry>();
const cuts = new WeakMap<THREE.BufferGeometry, Map<string, Cut | null>>();

/** Split a shape along the sides of a box. `null` when nothing of it is in the box. */
function cut(geo: THREE.BufferGeometry, box: THREE.Box3, place: THREE.Matrix4): Cut | null {
  const names = Object.keys(geo.attributes), attrs = names.map(n => geo.attributes[n] as THREE.BufferAttribute), sizes = attrs.map(a => a.itemSize), width = sizes.reduce((a, b) => a + b, 0);
  const at = sizes.slice(0, names.indexOf('position')).reduce((a, b) => a + b, 0), n = geo.index ? geo.index.count : attrs[0].count, straight = place.equals(new THREE.Matrix4());
  const turn = new THREE.Matrix3().getNormalMatrix(place), v = new THREE.Vector3(), lo = box.min.toArray(), hi = box.max.toArray(), inn: number[] = [], out: number[] = [];
  const read = (i: number) => {
    const row: number[] = []; const k = geo.index ? geo.index.getX(i) : i;
    attrs.forEach((a, j) => {
      if (!straight && names[j] === 'position') { v.fromBufferAttribute(a, k).applyMatrix4(place); row.push(v.x, v.y, v.z); }
      else if (!straight && names[j] === 'normal') { v.fromBufferAttribute(a, k).applyMatrix3(turn).normalize(); row.push(v.x, v.y, v.z); }
      else for (let c = 0; c < sizes[j]; c++) row.push(a.getComponent(k, c));
    });
    return row;
  };
  const fan = (poly: number[][], to: number[]) => { for (let i = 2; i < poly.length; i++) for (const q of [poly[0], poly[i - 1], poly[i]]) for (const c of q) to.push(c); };
  for (let i = 0; i < n; i += 3) {
    const tri = [read(i), read(i + 1), read(i + 2)];
    let clear = false;
    for (let c = 0; c < 3 && !clear; c++) { const a = tri[0][at + c], b = tri[1][at + c], d = tri[2][at + c]; clear = Math.max(a, b, d) <= lo[c] || Math.min(a, b, d) >= hi[c]; }
    if (clear) { fan(tri, out); continue; }
    let rest = tri;
    for (let c = 0; c < 3 && rest.length; c++) for (const [edge, sign] of [[lo[c], 1], [hi[c], -1]]) {
      const keep: number[][] = [], shed: number[][] = [];
      for (let j = 0; j < rest.length; j++) {
        const p = rest[j], q = rest[(j + 1) % rest.length], a = (p[at + c] - edge) * sign, b = (q[at + c] - edge) * sign;
        (a >= 0 ? keep : shed).push(p);
        if (a >= 0 !== b >= 0) { const t = a / (a - b), m = p.map((w, k) => w + (q[k] - w) * t); keep.push(m); shed.push(m); }
      }
      if (shed.length > 2) fan(shed, out);
      rest = keep;
      if (rest.length < 3) { rest = []; break; }
    }
    if (rest.length > 2) fan(rest, inn);
  }
  if (!inn.length) return null;
  const make = (rows: number[]) => {
    const g = new THREE.BufferGeometry(), count = rows.length / width; let from = 0;
    names.forEach((name, j) => { const a = new Float32Array(count * sizes[j]); for (let i = 0; i < count; i++) for (let c = 0; c < sizes[j]; c++) a[i * sizes[j] + c] = rows[i * width + from + c]; g.setAttribute(name, new THREE.BufferAttribute(a, sizes[j])); from += sizes[j]; });
    kept.add(g); return g;
  };
  return { inside: make(inn), outside: make(out) };
}

/** How far out the metal of a leaf is at `z`, from the bottom to the top of the door. */
function section(from: THREE.Object3D[], z: number, side: number, y0: number, y1: number, steps: number, least: number, most: number, plain: number): number[] {
  const out = new Array<number>(steps + 1).fill(-1), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], h = (y1 - y0) / steps;
  for (const o of from) {
    const m = o as THREE.Mesh, p = m.geometry?.attributes.position; if (!p || !isSolid(m.material as THREE.Material) || m !== from[0]) continue; const n = m.geometry.index?.count ?? p.count;
    for (let i = 0; i < n; i += 3) {
      for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, m.geometry.index ? m.geometry.index.getX(i + k) : i + k); if (Math.min(v[0].z, v[1].z, v[2].z) > z || Math.max(v[0].z, v[1].z, v[2].z) < z) continue;
      const hit: [number, number][] = []; for (let k = 0; k < 3; k++) { const a = v[k], b = v[(k + 1) % 3]; if ((a.z - z) * (b.z - z) > 0 || a.z === b.z) continue; const t = (z - a.z) / (b.z - a.z); hit.push([a.y + (b.y - a.y) * t, side * (a.x + (b.x - a.x) * t)]); } if (hit.length < 2) continue;
      const [a, b] = hit[0][0] < hit[1][0] ? hit : [hit[1], hit[0]]; for (let j = Math.max(0, Math.ceil((a[0] - y0 - 0.002) / h)); j <= Math.min(steps, Math.floor((b[0] - y0 + 0.002) / h)); j++) { const t = b[0] - a[0] < 1e-6 ? 0 : THREE.MathUtils.clamp((y0 + j * h - a[0]) / (b[0] - a[0]), 0, 1), x = a[1] + (b[1] - a[1]) * t; if (x > out[j] && x < most) out[j] = x; }
    }
  }
  // Whatever stands off the skin near the top, such as the foot of a mirror, is not part of it.
  for (let j = 0; j <= steps; j++) { if (out[j] < least) out[j] = j && out[j - 1] > 0 ? out[j - 1] : plain; if (j > steps * 0.6) out[j] = Math.min(out[j], out[j - 1] + 0.006); out[j] = Math.max(least, out[j] - 0.003); } return out;
}

/** Parts of a fitted cabin that no door takes with it. */
const FITTINGS = new Set(['panes', 'cabin', 'card', 'steering', 'dials', 'needle']);
const DARK = 0x23262b, RUBBER = 0x15181c, CHROME = 0xc9ced1, CLOTH = 0x9a7650, LEATHER = 0x5d4531;

export interface OpenDoor {
  /** 0 shut, 1 wide open. */
  set(open: number): void;
  /** The outside handle and the inside pull, where they are now, in the vehicle's own space. */
  handle(out: THREE.Vector3): THREE.Vector3; pull(out: THREE.Vector3): THREE.Vector3;
  /** Give the vehicle its own body back. */
  shut(): void;
}

/** Cut a door in the vehicle, on `side`. */
export function openDoor(mesh: THREE.Mesh, spec: VehicleSpec, side: 1 | -1, paint: number, fitted?: Cabin): OpenDoor | undefined {
  const d = spec.door; if (!d) return undefined;
  const wide = d.leaves ?? 1, body = mesh.geometry, hidden: THREE.Object3D[] = [], added: THREE.Object3D[] = [], far = spec.hw + 0.35;
  const long = (d.z1 - d.z0) / wide, skin = spec.hw - d.skin, hinge = skin - 0.02;
  // A window of its own means that the pillars and the roof stay where they are, and the metal ends at the glass.
  const pane = fitted?.made.leaf[side], brim = pane?.top ?? d.belt, upto = pane?.top ?? d.y1;
  const paintDark = new THREE.Color(paint).multiplyScalar(0.72).getHex();
  // The leaves: one hung at its front edge, or a pair hung at the outer edges.
  const leaves = Array.from({ length: wide }, (_, i) => {
    const z1 = d.z1 - i * long, z0 = z1 - long, front = i === 0, pivot = new THREE.Group();
    pivot.position.set(side * hinge, 0, front ? z1 : z0); mesh.add(pivot); added.push(pivot);
    return { z0, z1, front, pivot, box: new THREE.Box3(new THREE.Vector3(side > 0 ? d.x : -far, d.y0, z0), new THREE.Vector3(side > 0 ? far : -d.x, upto, z1)) };
  });
  const carve = (m: THREE.Mesh) => {
    m.updateMatrix(); const place = m === mesh ? new THREE.Matrix4() : m.matrix, key = side + ':' + (m === mesh ? '' : m.matrix.elements.map(e => e.toFixed(3)).join());
    let byKey = cuts.get(m.geometry); if (!byKey) cuts.set(m.geometry, byKey = new Map());
    let left: THREE.BufferGeometry | undefined; const from = m.geometry;
    leaves.forEach((l, i) => {
      const k = key + ':' + i + ':' + upto; let c = byKey!.get(k); if (c === undefined) byKey!.set(k, c = cut(left ?? from, l.box, left ? new THREE.Matrix4() : place));
      if (!c) return;
      left = c.outside;
      const part = new THREE.Mesh(c.inside!, m.material); part.castShadow = m.castShadow; part.receiveShadow = m.receiveShadow; part.renderOrder = m.renderOrder; part.position.copy(l.pivot.position).negate(); l.pivot.add(part);
    });
    if (!left) return;
    if (m === mesh) { mesh.geometry = left; return; }
    const rest = new THREE.Mesh(left, m.material); rest.castShadow = m.castShadow; rest.receiveShadow = m.receiveShadow; rest.renderOrder = m.renderOrder; mesh.add(rest); added.push(rest); m.visible = false; hidden.push(m);
  };
  if (!fitted && !spec.open && !d.cab.roof) {
    // Closed cabs are solid shapes: hollow this one out.
    const c = d.cab, key = 'cab'; let byKey = cuts.get(mesh.geometry); if (!byKey) cuts.set(mesh.geometry, byKey = new Map());
    let room = byKey.get(key); if (room === undefined) byKey.set(key, room = cut(mesh.geometry, new THREE.Box3(new THREE.Vector3(-d.x - 0.01, c.y0, c.z0), new THREE.Vector3(d.x + 0.01, c.y1, c.z1)), new THREE.Matrix4()));
    if (room) mesh.geometry = room.outside;
  }
  const parts = mesh.children.filter((o): o is THREE.Mesh => o instanceof THREE.Mesh && o.visible && !FITTINGS.has(o.name) && (isSolid(o.material) || o.material === MAT.glass || o.material === CAR_GLASS));
  const bounds = new THREE.Box3();
  carve(mesh);
  // Doors belong to one side; the windscreen and the roof reach right across and stay.
  for (const m of parts) { m.geometry.computeBoundingBox(); bounds.copy(m.geometry.boundingBox!).applyMatrix4(m.matrix); if (isSolid(m.material) || bounds.max.x * bounds.min.x > 0 || spec.open && m.material === MAT.glass && bounds.max.z - bounds.min.z > 1.5 || !spec.open) carve(m); }

  if (pane) {
    const whole = mesh.children.find((o): o is THREE.Mesh => o instanceof THREE.Mesh && o.name === 'panes');
    if (whole) { whole.visible = false; hidden.push(whole); const l = leaves[0]; for (const [g, to] of [[pane.rest, mesh], [pane.glass, l.pivot]] as const) { kept.add(g); const m = new THREE.Mesh(g, whole.material); m.renderOrder = whole.renderOrder; if (to === l.pivot) m.position.copy(l.pivot.position).negate(); else added.push(m); to.add(m); } }
  }
  // How far out the skin is at each height, at either edge: the edges of the door and of its opening follow it.
  const STEPS = 14, across = leaves.map(l => [l.z0 + 0.004, l.z1 - 0.004].map(z => section(l.pivot.children, z + 0, side, d.y0, brim, STEPS, d.x + 0.05, spec.hw + 0.01, skin - 0.012)));
  /** The edge of a door or of its opening: from the lining to just inside the skin. */
  const edge = (b: Builder, z: number, way: number, i: number, end: number, color: number, k: Kind = 'coat') => {
    const p: number[] = [], ix: number[] = [], xs = across[i][end]; for (let j = 0; j <= STEPS; j++) { const y = d.y0 + (brim - d.y0) * j / STEPS; p.push(side * (d.x + 0.004), y, z, side * xs[j], y, z); if (j) { const o = j * 2 - 2; if (way * side > 0) ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); else ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); b.custom(g, color, 0, 0, 0, { k });
  };
  /** The foot of a door, or the sill under it. */
  const foot = (b: Builder, y: number, way: number, i: number, color: number) => { const [a, c] = across[i], l = leaves[i], p = [side * d.x, y, l.z0, side * a[0], y, l.z0, side * c[0], y, l.z1, side * d.x, y, l.z1], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(way * side > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); b.custom(g, color, 0, 0, 0, { k: 'plain' }); };

  // ---- the inside of the door ---------------------------------------------------------------------
  const belt = d.belt, deep = skin - d.x;
  leaves.forEach((l, li) => {
    const b = new Builder(), X = side * (d.x + 0.03), mid = (l.z0 + l.z1) / 2, latch = l.front ? l.z0 : l.z1, inward = l.front ? 1 : -1, w = l.z1 - l.z0;
    // Edges between the outer skin and the lining, a rubber seal round them, and the lock.
    ([[l.z0, 1], [l.z1, -1]] as const).forEach(([z, k], e) => { edge(b, z + k * 0.002, -k, li, e, paint); b.box(0.014, brim - d.y0 - 0.05, 0.012, RUBBER, side * (d.x + 0.02), d.y0 + 0.03, z + k * 0.001, { r: 0.005, k: 'rubber' }); });
    foot(b, d.y0 + 0.002, -1, li, paintDark); if (!d.tall && !fitted) b.box(deep - 0.035, 0.022, w - 0.02, paint, side * (d.x + deep / 2), belt - 0.024, mid, { r: 0.008 });
    b.box(0.045, 0.085, 0.026, CHROME, side * (d.x + deep / 2), d.y0 + (belt - d.y0) * 0.55, latch + inward * 0.004); b.box(0.02, 0.04, 0.03, DARK, side * (d.x + deep / 2), d.y0 + (belt - d.y0) * 0.55 + 0.022, latch + inward * 0.002);
    // The lining: a padded card, a stitched panel, an armrest that is also the pull, the lever and the winder.
    if (!fitted) {
    const card = spec.open ? CLOTH : 0x4a4f57, trim = spec.open ? LEATHER : DARK, tall = belt - d.y0;
    b.box(0.045, tall - 0.03, w - 0.03, card, X, d.y0 + 0.015, mid, { r: 0.018 });
    b.box(0.03, tall * 0.4, w - 0.14, trim, X - side * 0.028, d.y0 + tall * 0.1, mid, { r: 0.012 });
    b.box(0.03, 0.014, w - 0.1, CHROME, X - side * 0.026, d.y0 + tall * 0.56, mid);
    if (wide === 1) {
      b.box(0.085, 0.05, w * 0.48, trim, X - side * 0.055, d.y0 + tall * 0.6, mid - w * 0.08, { r: 0.02 });
      b.box(0.024, 0.022, 0.12, CHROME, X - side * 0.045, d.y0 + tall * 0.83, mid + w * 0.22, { r: 0.008 });
      b.cyl(0.03, 0.03, 0.02, CHROME, X - side * 0.035, d.y0 + tall * 0.36, mid + w * 0.16, { rz: Math.PI / 2, seg: 14 }); b.box(0.018, 0.018, 0.105, CHROME, X - side * 0.05, d.y0 + tall * 0.36, mid + w * 0.12, { r: 0.006 }); b.sphere(0.019, DARK, X - side * 0.064, d.y0 + tall * 0.36 + 0.009, mid + w * 0.07, { seg: 10 });
    } else b.box(0.035, 0.9, 0.035, 0xf4b942, X - side * 0.05, d.y0 + 0.5, latch + inward * 0.09, { r: 0.015 });
    if (d.tall) {
      // Window frame and pane, seen from inside.
      const top = d.y1 - 0.05;
      b.box(0.03, top - belt - 0.06, w - 0.12, 0x9fc4cf, X, belt + 0.02, mid); for (const z of [l.z0 + 0.03, l.z1 - 0.03]) b.box(0.05, top - belt, 0.05, DARK, X, belt - 0.01, z, { r: 0.012 }); b.box(0.05, 0.05, w - 0.02, DARK, X, top - 0.03, mid, { r: 0.012 }); b.box(0.055, 0.035, w - 0.02, RUBBER, X, belt - 0.018, mid, { r: 0.01 });
    }
    }
    // Hinges.
    for (const y of [0.18, 0.72]) b.cyl(0.02, 0.02, 0.09, 0x6d747b, side * (hinge - 0.045), d.y0 + (belt - d.y0) * y, (l.front ? l.z1 : l.z0) - inward * 0.012, { seg: 10 });
    const m = b.mesh(); m.position.copy(l.pivot.position).negate(); l.pivot.add(m);
  });

  // ---- the opening it leaves ----------------------------------------------------------------------
  {
    const b = new Builder(), tall = (d.tall && !d.cab.roof ? d.y1 : belt) - d.y0, mid = (d.z0 + d.z1) / 2, w = d.z1 - d.z0;
    if (d.tall && !d.cab.roof && !pane) { for (const [z, k] of [[d.z0, -1], [d.z1, 1]]) b.box(deep - 0.01, tall, 0.016, paintDark, side * (d.x + deep / 2), d.y0, z + k * 0.008); }
    else ([[d.z0, -1, leaves.length - 1, 0], [d.z1, 1, 0, 1]] as const).forEach(([z, k, i, e]) => edge(b, z + k * 0.002, -k, i, e, paint));
    for (const [z, k] of [[d.z0, -1], [d.z1, 1]]) b.box(0.016, brim - d.y0, 0.014, RUBBER, side * (d.x + 0.012), d.y0, z + k * 0.002, { r: 0.006, k: 'rubber' });
    leaves.forEach((_l, i) => foot(b, d.y0 - 0.002, 1, i, paint)); b.box(deep * 0.5, 0.008, w * 0.8, CHROME, side * (d.x + deep * 0.42), d.y0 - 0.004, mid, { r: 0.003, k: 'steel' }); for (let i = 0; i < 4; i++) b.box(0.006, 0.003, w * 0.74, RUBBER, side * (d.x + deep * (0.24 + i * 0.12)), d.y0 + 0.003, mid, { k: 'rubber' });
    b.box(0.035, 0.06, 0.03, CHROME, side * (d.x + deep / 2), d.y0 + (belt - d.y0) * 0.55, d.z0 - 0.002);
    if (!spec.open && !fitted) cab(b, spec);
    const m = b.mesh(); m.castShadow = false; mesh.add(m); added.push(m);
    if (!spec.open && !fitted) {
      const c = d.cab, x = d.x + 0.02, g = new THREE.BoxGeometry(2 * x, c.y1 - c.y0, c.z1 - c.z0), room = new THREE.Mesh(g, INSIDE); room.position.set(0, (c.y0 + c.y1) / 2, (c.z0 + c.z1) / 2);
      if (c.roof) {
        // A tapering upper half under the pillars.
        g.scale(1, (c.roof.y - c.y0) / (c.y1 - c.y0), 1); room.position.y = (c.y0 + c.roof.y) / 2; const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setXYZ(i, Math.sign(p.getX(i)) * c.roof.x, p.getY(i), (p.getZ(i) > 0 ? c.roof.z1 : c.roof.z0) - room.position.z);
      }
      mesh.add(room); added.push(room);
    }
  }

  // The lining of a fitted door goes out with it.
  const lining = fitted?.cards.find(c => c.side === side)?.mesh; if (lining) { lining.position.copy(leaves[0].pivot.position).negate(); leaves[0].pivot.add(lining); }
  const first = leaves[0], tall = belt - d.y0;
  const onLeaf = (x: number, y: number, z: number, out: THREE.Vector3) => { first.pivot.updateMatrix(); return out.set(x, y, z).sub(first.pivot.position).applyEuler(first.pivot.rotation).add(first.pivot.position); };
  return {
    set(open) { for (const l of leaves) l.pivot.rotation.y = -side * (l.front ? 1 : -1) * open * (d.swing ?? 1.15); },
    handle: out => onLeaf(side * (skin + 0.03), d.y0 + tall * 0.72, first.z0 + 0.1, out),
    pull: out => onLeaf(side * (d.x - 0.05), d.y0 + tall * 0.68, Math.max(first.z0 + 0.2, d.z1 - 0.33), out),
    shut() {
      if (lining) { lining.position.set(0, 0, 0); mesh.add(lining); }
      mesh.geometry = body; for (const o of hidden) o.visible = true;
      for (const o of added) { o.removeFromParent(); o.traverse(q => { const m = q as THREE.Mesh; if (m.geometry && !kept.has(m.geometry)) m.geometry.dispose(); }); }
    },
  };
}
const INSIDE = new THREE.MeshLambertMaterial({ color: 0x3a3f46, side: THREE.BackSide });
/** Seat, wheel, dash and mat for a cab that is otherwise never seen into. */
function cab(b: Builder, spec: VehicleSpec) {
  const c = spec.door!.cab, x = spec.seat.x, z = spec.seat.z, y = c.seat;
  b.box(2 * spec.door!.x, 0.02, c.z1 - c.z0 - 0.02, 0x2b2f35, 0, c.y0 + 0.004, (c.z0 + c.z1) / 2);
  for (const q of [x, -x]) { b.box(0.5, y - c.y0, 0.46, DARK, q, c.y0, z - 0.02); b.box(0.52, 0.13, 0.52, LEATHER, q, y, z, { r: 0.05 }); b.box(0.5, c.roof ? 0.46 : 0.62, 0.13, LEATHER, q, y + 0.1, z - 0.27, { r: 0.05, rx: -0.12 }); if (!c.roof) b.box(0.3, 0.18, 0.09, CLOTH, q, y + 0.74, z - 0.33, { r: 0.04 }); }
  const dash = Math.min(c.z1 - 0.13, z + 0.72);
  b.box(2 * spec.door!.x - 0.02, 0.3, 0.24, DARK, 0, y + 0.2, dash, { r: 0.05 }); b.box(0.34, 0.12, 0.02, 0xf0b35a, x, y + 0.34, dash - 0.125);
  b.cyl(0.02, 0.02, 0.3, DARK, x, y + 0.2, dash - 0.17, { rx: -0.9, seg: 8 });
  b.torus(0.17, 0.018, 0x14171b, x, y + 0.43, dash - 0.27, { rx: -0.5 });
}
