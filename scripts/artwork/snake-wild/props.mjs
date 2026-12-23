// Packs the CC0 Poly Haven scans already used elsewhere on the site (ferns, mossy rocks, stump, log)
// into one small uncompressed binary, so the game needs no glTF loader or WASM decoder.
// Needs: npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions draco3dgltf meshoptimizer sharp (in a scratch folder)
// Run from the repository root: node props.mjs
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import draco from 'draco3dgltf';
import { MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import fs from 'node:fs';
const OUT = 'games/snake-wild/assets/';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.decoder': await draco.createDecoderModule(), 'meshopt.decoder': MeshoptDecoder });
await MeshoptSimplifier.ready;
const chunks = []; let offset = 0; const index = {};
const put = (array) => { const b = Buffer.from(array.buffer, array.byteOffset, array.byteLength); const at = offset; chunks.push(b); offset += b.length; const pad = (4 - offset % 4) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; } return at; };
function read(prim, matrix) {
  const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), U = prim.getAttribute('TEXCOORD_0'), I = prim.getIndices().getArray();
  const n = P.getCount(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), v = [];
  for (let i = 0; i < n; i++) { P.getElement(i, v); for (let k = 0; k < 3; k++) pos[i * 3 + k] = v[k] * matrix.s[k] + matrix.t[k]; N.getElement(i, v); nor.set(v.slice(0, 3), i * 3); U.getElement(i, v); uv.set(v.slice(0, 2), i * 2); }
  return { pos, nor, uv, idx: Uint32Array.from(I) };
}
function components({ pos, idx }) { // welds by position, then groups triangles that touch
  const n = pos.length / 3, parent = Array.from({ length: n }, (_, i) => i);
  const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const seen = new Map();
  for (let i = 0; i < n; i++) { const k = [0, 1, 2].map((a) => Math.round(pos[i * 3 + a] * 500)).join(); if (seen.has(k)) parent[find(i)] = find(seen.get(k)); else seen.set(k, i); }
  for (let i = 0; i < idx.length; i += 3) { parent[find(idx[i])] = find(idx[i + 1]); parent[find(idx[i + 1])] = find(idx[i + 2]); }
  const groups = new Map();
  for (let i = 0; i < idx.length; i += 3) { const r = find(idx[i]); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(idx[i], idx[i + 1], idx[i + 2]); }
  return [...groups.values()].map((g) => Uint32Array.from(g)).sort((a, b) => b.length - a.length);
}
function add(name, mesh, idx, target, center) {
  if (target && idx.length > target * 3) idx = MeshoptSimplifier.simplify(idx, mesh.pos, 3, target * 3, .02)[0];
  const map = new Map(), out = [];
  for (const i of idx) { if (!map.has(i)) map.set(i, map.size); out.push(map.get(i)); }
  const ids = [...map.keys()], n = ids.length, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const i of ids) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], mesh.pos[i * 3 + k]); hi[k] = Math.max(hi[k], mesh.pos[i * 3 + k]); }
  const mid = center ? [(lo[0] + hi[0]) / 2, 0, (lo[2] + hi[2]) / 2] : [0, 0, 0];
  const size = Math.max(...lo.map((v, k) => Math.max(Math.abs(v - mid[k]), Math.abs(hi[k] - mid[k]))));
  const p = new Int16Array(n * 3), q = new Int8Array(n * 3), u = new Uint16Array(n * 2);
  ids.forEach((i, j) => { for (let k = 0; k < 3; k++) { p[j * 3 + k] = Math.round((mesh.pos[i * 3 + k] - mid[k]) / size * 32767); q[j * 3 + k] = Math.round(mesh.nor[i * 3 + k] * 127); } u[j * 2] = Math.round(Math.min(1, Math.max(0, mesh.uv[i * 2])) * 65535); u[j * 2 + 1] = Math.round(Math.min(1, Math.max(0, mesh.uv[i * 2 + 1])) * 65535); });
  index[name] = { n, tris: out.length / 3, size, lo: lo.map((v, k) => +(v - mid[k]).toFixed(3)), hi: hi.map((v, k) => +(v - mid[k]).toFixed(3)), p: put(p), q: put(q), u: put(u), i: put(Uint16Array.from(out)) };
}
async function each(path, fn) { const doc = await io.read(path); let i = 0; for (const node of doc.getRoot().listNodes()) { const m = node.getMesh(); if (m) for (const prim of m.listPrimitives()) await fn(read(prim, { s: node.getScale(), t: node.getTranslation() }), i++); } return doc; }
import sharp from 'sharp';
const tex = async (doc, match, name, size, q = 78) => { const t = doc.getRoot().listTextures().find((x) => x.getName().includes(match)); await sharp(Buffer.from(t.getImage())).resize(size, size).webp({ quality: q, alphaQuality: 90 }).toFile(OUT + name + '.webp'); };
let doc = await each('tideworn/assets/scanned-fern.glb', (m, i) => add('fern' + i, m, m.idx));
await tex(doc, 'diff', 'fern_d', 1024, 82); await tex(doc, 'nor', 'fern_n', 512);
doc = await each('afterdark/assets/props/rock_moss_set_01.glb', (m) => { const c = components(m).filter((g) => g.length > 300); console.log('rock parts', c.map((g) => g.length / 3)); c.slice(0, 5).forEach((g, i) => add('rock' + i, m, g, 700, true)); });
await tex(doc, 'diff', 'rock_d', 1024); await tex(doc, 'nor', 'rock_n', 1024, 74);
doc = await each('afterdark/assets/props/tree_stump_01.glb', (m) => add('stump', m, m.idx, 2600));
await tex(doc, 'diff', 'stump_d', 512); await tex(doc, 'nor', 'stump_n', 512);
doc = await each('afterdark/assets/props/dead_tree_trunk.glb', (m) => add('log', m, m.idx, 3000));
await tex(doc, 'diff', 'log_d', 1024); await tex(doc, 'nor', 'log_n', 512);
fs.writeFileSync(OUT + 'props.bin', Buffer.concat(chunks));
fs.writeFileSync(OUT + 'props.json', JSON.stringify(index));
console.log(offset, Object.entries(index).map(([k, v]) => `${k} v${v.n} t${v.tris} y${v.lo[1]}..${v.hi[1]} x${v.lo[0]}..${v.hi[0]} z${v.lo[2]}..${v.hi[2]}`).join('\n'));
