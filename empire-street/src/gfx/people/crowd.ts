// Everybody in the city at once. Each garment is one shape drawn for all who wear it; a person is one line
// in a table: how their bones lie, their colours, and what their face is doing.
import * as THREE from 'three';
import { garments, peopleReady, piece, type Piece } from './pack';
import { ROOT, SHAPE, TINT, WIDTH, peopleMaterial, peopleShadow } from './paint';
import type { Outfit } from './wardrobe';
import { rig } from './rig';

const USED = SHAPE + 8, LINE = WIDTH * 4;
interface Cell { mesh: THREE.Mesh; rows: THREE.InstancedBufferAttribute; count: number }
export interface Mood { lid: number; jaw: number; smile: number; brow: number; gazeX: number; gazeY: number }

export class Crowd {
  private data: Float32Array<ArrayBuffer>; private table: { value: THREE.DataTexture }; private cells = new Map<string, Cell[]>(); private people = 0; private paints: Record<string, THREE.Material>; private shade: THREE.Material;
  readonly group = new THREE.Group();
  constructor(scene: THREE.Object3D, private capacity: number, ink?: THREE.Material) {
    this.data = new Float32Array(LINE * capacity); const t = new THREE.DataTexture(this.data, WIDTH, capacity, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; this.table = { value: t };
    this.paints = Object.fromEntries((['face', 'limb', 'hair', 'cloth'] as const).map(k => [k, peopleMaterial(k, this.table, ink)])); this.shade = peopleShadow(this.table); this.group.name = 'people'; this.group.matrixAutoUpdate = false; scene.add(this.group);
  }
  get ready() { return peopleReady(); }
  /** Makes the shapes for everything anybody can wear, so that nothing has to be made while playing. */
  build() { for (const name of garments()) this.cell(name, 0); }
  private cell(name: string, level: number) {
    let list = this.cells.get(name);
    if (!list) { const p = piece(name); if (!p) return null; list = p.levels.map((_, i) => this.make(p, i)); this.cells.set(name, list); }
    return list[level];
  }
  private make(p: Piece, level: number): Cell {
    const at = p.levels[level], geo = new THREE.InstancedBufferGeometry(), rows = new THREE.InstancedBufferAttribute(new Float32Array(this.capacity * 2), 1); rows.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('aRow', rows);
    const names = ['position', 'normal', 'aBone', 'aShare', 'aMark', 'aMan', 'aMove']; names.forEach((n, i) => { const a = at?.[i]; if (a) geo.setAttribute(n, a); }); const lit = at?.[1]; if (lit) geo.setAttribute('aLit', lit); if (at?.[0]) geo.setIndex(p.index[level]); geo.instanceCount = 0; geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const paint = this.paints[p.name === 'head' ? 'face' : p.kind === 'skin' ? 'limb' : p.kind === 'hair' || p.kind === 'tail' ? 'hair' : 'cloth'], mesh = new THREE.Mesh(geo, paint); mesh.name = `people-${p.name}-${level}`; mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.receiveShadow = true; mesh.castShadow = level > 0; mesh.customDepthMaterial = this.shade; mesh.visible = false; if (at?.[0]) this.group.add(mesh); return { mesh, rows, count: 0 };
  }
  /** How much there is of whoever is put in next: below 1 they are thinned out, pixel by pixel. */
  there = 1;
  begin() { this.people = 0; this.cells.forEach(list => { for (const c of list) c.count = 0; }); }
  /** Puts whoever the skeleton is standing as into the picture. */
  add(o: Outfit, parts: string[], pack: boolean, level: number, bulk: number, mood: Mood) {
    if (this.people >= this.capacity) return; const row = this.people++, d = this.data; let i = row * LINE; rig.write(d, i); i += ROOT * 4; d[i] = rig.root[0]; d[i + 1] = rig.root[1]; d[i + 2] = rig.root[2]; d[i + 3] = rig.size; d.set(o.tints, row * LINE + TINT * 4);
    i = row * LINE + SHAPE * 4; const put = (a: number, b: number, c: number, e: number) => { d[i++] = a; d[i++] = b; d[i++] = c; d[i++] = e; };
    put(o.man, o.heavy, mood.lid, mood.jaw); put(mood.smile, mood.brow, mood.gazeX, mood.gazeY); const swim = parts === o.swim; const bed = parts === o.bed; put(swim ? .204 : bed ? .172 : o.sleeve, swim ? .056 : bed ? .061 : o.neck, swim || bed ? .064 : o.deep, bulk); put(o.stubble, o.self, o.blush, o.eye); const b = o.brim; if (bed) put(9, 0, 1, 0); else put(b[0], b[1], b[2], b[3]); const f = o.face; put(f[0], f[1], f[2], f[3]); const u = o.tuck; if (swim || bed) put(0, 0, 0, 0); else put(u[0], u[1], u[2], u[3]); put(this.there, 0, 0, 0);
    for (const name of parts) this.wear(name, level, row); if (pack) this.wear('backpack', level, row);
  }
  private wear(name: string, level: number, row: number) {
    const c = this.cell(name, level); if (c) c.rows.array[c.count++] = row + 1;
    // Close to, the shadow is thrown by the simpler shape.
    if (level === 0) { const s = this.cell(name, 1); if (s) s.rows.array[s.count++] = -(row + 1); }
  }
  end() {
    this.cells.forEach(list => { for (const c of list) { const geo = c.mesh.geometry as THREE.InstancedBufferGeometry; geo.instanceCount = c.count; c.mesh.visible = c.count > 0; if (c.count) { c.rows.clearUpdateRanges(); c.rows.addUpdateRange(0, c.count); c.rows.needsUpdate = true; } } });
    if (!this.people) return; const t = this.table.value; t.clearUpdateRanges(); for (let r = 0; r < this.people; r++) t.addUpdateRange(r * LINE, USED * 4); t.needsUpdate = true;
  }
  get count() { return this.people; }
}
