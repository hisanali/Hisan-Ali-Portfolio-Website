// Adds simplified index lists to the squad model and writes the final file. Usage: node lod.mjs <dir>
import fs from 'fs'; import { MeshoptSimplifier as M } from 'meshoptimizer';
await M.ready; const d = process.argv[2], h = JSON.parse(fs.readFileSync(d + '/raw.json')), raw = fs.readFileSync(d + '/raw.bin'), A = h.arrays;
const get = n => { const [o, t, s] = A[n], C = { f4: Float32Array, u4: Uint32Array, u2: Uint16Array, i2: Int16Array, u1: Uint8Array, i1: Int8Array }[t], len = s.reduce((a, b) => a * b, 1); return new C(raw.buffer.slice(raw.byteOffset + o, raw.byteOffset + o + len * C.BYTES_PER_ELEMENT)); };
const out = [], H = {}; let at = 0; const put = (n, a, s) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), pad = (4 - b.length % 4) % 4; H[n] = [at, a.constructor.name, s]; out.push(b, Buffer.alloc(pad)); at += b.length + pad; };
const simp = (idx, pos, tris, err = 0.05) => { if (idx.length / 3 <= tris) return idx; const nor = undefined, [r, e] = M.simplify(idx, pos, 3, tris * 3, err, ['Prune']); return r; };
const BUD = { skin: [17313, 4200, 1250], shirt: [16768, 3000, 900], shorts_socks: [5072, 1700, 560], boots: [2560, 1100, 320], studs: [480, 0, 0], eyes: [172, 172, 0], teeth: [1095, 0, 0] };
const pres = [...new Set(Object.keys(A).map(k => k.split('_')[0]))];
for (const p of pres) { const pos = get(p + '_pos'), tri = get(p + '_tri'), n = pos.length / 3, lods = [[], [], []];
  // weld by position so uv seams simplify together
  if (p === 'b') for (const [name, [o, c]] of Object.entries(h.parts)) { const t = tri.slice(o, o + c), v = pos, inf = get('b_inf'); BUD[name].forEach((q, l) => { if (!q) return; let r;
      if (name === 'skin' && l) { // keep relatively more of the face and hands
        const head = [], body = []; for (let i = 0; i < t.length; i += 3) (pos[t[i] * 3 + 1] > 0.66 ? head : body).push(t[i], t[i + 1], t[i + 2]); r = [...simp(new Uint32Array(head), v, l === 1 ? 2000 : 420), ...simp(new Uint32Array(body), v, l === 1 ? 2300 : 800)];
      } else r = simp(t, v, q); for (const x of r) lods[l].push(x); }); }
  else { const T = tri.length / 3; lods[0] = [...tri]; lods[1] = p === 't' ? [] : [...simp(tri, pos, Math.min(T, 1500), 0.3)]; lods[2] = p === 't' ? [] : [...simp(tri, pos, 420, 0.5)]; }
  for (const k of ['pos', 'nor', 'uv', 'ji', 'jw', 'inf', 'fi', 'fd']) if (A[p + '_' + k]) put(p + '_' + k, k === 'fi' ? Uint16Array.from(get(p + '_fi')) : get(p + '_' + k), A[p + '_' + k][2]);
  lods.forEach((l, i) => put(`${p}_lod${i}`, Uint16Array.from(l), [l.length])); console.log(p, n, lods.map(l => l.length / 3).join(' / ')); }
const j = Buffer.from(JSON.stringify({ names: h.names, parent: h.parent, bones: h.bones, SC: h.SC, styles: h.styles, arrays: H })), pad = Buffer.alloc((4 - j.length % 4) % 4, 32), head = Buffer.alloc(4); head.writeUInt32LE(j.length + pad.length); fs.writeFileSync(d + '/squad.bin', Buffer.concat([head, j, pad, ...out])); fs.unlinkSync(d + '/raw.json'); fs.unlinkSync(d + '/raw.bin'); console.log(at);
