// Makes src/gfx/people/people.bin: every part of a person and their wardrobe at three levels of detail.
//   node tools/people/bake.mjs            everything
//   node tools/people/bake.mjs tee head   only these, the rest from the last run (`missing`: what is not there yet)
import { fork } from 'node:child_process';
import fs from 'node:fs';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { MeshoptEncoder } from 'meshoptimizer';

const here = p => fileURLToPath(new URL(p, import.meta.url)), store = here('../../node_modules/.cache/people/'), target = here('../../src/gfx/people/people.bin');
const HAIR = { short: true, quiff: true, bob: true, ponytail: false, bun: false, curly: false, plaits: false };
const SKIN = ['head', 'arm', 'leg'], names = async () => [...SKIN, ...Object.keys(HAIR), ...Object.keys((await import('./clothes.mjs')).GARMENTS), ...Object.keys((await import('./extras.mjs')).EXTRAS)];

/** One part at one level: what is made for one side only (`half`, to be mirrored) and what is whole. */
async function make(name) {
  const T = await import('./tailor.mjs'); let pieces, strands = false;
  if (SKIN.includes(name)) { const s = await import('./skin.mjs'); pieces = s[name + 'Part'](); }
  else if (name in HAIR) {
    strands = true; const { cut, HAIR_BOX } = await import('./hair.mjs'), { head } = await import('./head.mjs'), { HEAD_AT } = await import('./body.mjs'), f = cut(name), skull = head(0), all = HAIR[name], b = HAIR_BOX;
    const inFigure = (ax, y, z, x) => f(all ? x : ax, y - HEAD_AT[1], z - HEAD_AT[2]), solid = all ? inFigure : inFigure;
    const c = T.cloth({ f: solid, cuts: [], box: [all ? b[0] : -10, b[1] + HEAD_AT[1], b[2] + HEAD_AT[2], b[3], b[4] + HEAD_AT[1], b[5] + HEAD_AT[2]], h: 2.4, hem: 0, whole: all, fine: 2, error: 0.03, normal: 0.3 });
    const under = m => { const keep = []; for (let i = 0; i < m.tri.length; i += 3) { let deep = 0; for (let k = 0; k < 3; k++) { const v = m.tri[i + k] * 3; if (skull(m.pos[v], m.pos[v + 1] - HEAD_AT[1], m.pos[v + 2] - HEAD_AT[2]) < -3) deep++; } if (deep < 3) keep.push(m.tri[i], m.tri[i + 1], m.tri[i + 2]); } return packed({ ...m, tri: new Uint32Array(keep) }); };
    const tone = m => { const n = m.pos.length / 3, strand = new Uint8Array(n), light = new Float32Array(n); for (let i = 0; i < n; i++) { const s = f.strand(m.pos[i * 3], m.pos[i * 3 + 1] - HEAD_AT[1], m.pos[i * 3 + 2] - HEAD_AT[2]); strand[i] = 255 * hash(Math.floor(s[1] * 3)); light[i] = 0.42 + 0.58 * Math.min(1, Math.max(0, s[2] * 0.5 + 0.5)); } return { ...m, strand, light }; };
    const { pack: packed, only } = await import('./mesh.mjs'), hash = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
    pieces = [{ zone: 0, whole: all, at: async k => tone(under(await c.at(Math.round((all ? 1 : 0.55) * [2600, 680, 170][k]), false))) }];
    if (f.ropes) pieces.push({ zone: 0, whole: name !== 'plaits', at: k => { const list = f.ropes([1, 0.55, 0.25][k]), take = name === 'plaits' ? list.slice(0, list.length / 2) : list; const parts = take.map(r => { const n = r.pos.length / 3, pos = r.pos.map((v, i) => v + HEAD_AT[i % 3]), strand = new Uint8Array(n), light = new Float32Array(n); for (let i = 0; i < n; i++) { strand[i] = 255 * hash(Math.floor(r.hair[i * 3 + 1] * 2.2)); light[i] = 0.5 + 0.5 * Math.max(0, r.hair[i * 3 + 2]); } return { pos, tri: r.tri, strand, light, zone: 0 }; }); const m = join_(parts); m.nor = T.facing(m); return m; } });
  }
  else { const list = { ...(await import('./clothes.mjs')).GARMENTS, ...(await import('./extras.mjs')).EXTRAS }; pieces = list[name](); }
  const out = [];
  for (let k = 0; k < 3; k++) {
    const sides = { half: [], whole: [] };
    for (const p of pieces) { const m = await p.at(k); if (!m || !m.tri.length) continue; const n = m.pos.length / 3; m.zoneOf = new Uint8Array(n).fill((p.zone ?? 0) | (p.strap ? 16 : 0)); m.light ??= p.f ? T.shade(m, p.f) : new Float32Array(n).fill(1); (p.whole ? sides.whole : sides.half).push(m); }
    out.push({ half: sides.half.length ? order(join_(sides.half), strands) : null, whole: sides.whole.length ? order(join_(sides.whole), strands) : null });
  }
  return out;
}
/** Several meshes as one, with everything known about their points. */
function join_(list) {
  const n = list.reduce((s, m) => s + m.pos.length / 3, 0), keys = { pos: 3, nor: 3, zoneOf: 1, light: 1, move: 4, man: 3, strand: 1 }, out = { tri: new Uint32Array(list.reduce((s, m) => s + m.tri.length, 0)) }; let a = 0, b = 0;
  for (const [k, w] of Object.entries(keys)) if (list.some(m => m[k])) out[k] = new (list.find(m => m[k])[k].constructor)(n * w);
  for (const m of list) { for (const [k, w] of Object.entries(keys)) if (m[k] && out[k]) out[k].set(m[k], a * w); for (let i = 0; i < m.tri.length; i++) out.tri[b + i] = m.tri[i] + a; a += m.pos.length / 3; b += m.tri.length; }
  return out;
}
/** Quantised, with points in the order they are drawn. */
function order(m) {
  const n = m.pos.length / 3, [to, count] = MeshoptEncoder.reorderMesh(m.tri, true, true), w = m.move ? 14 : m.strand ? 8 : 7, rows = new Int16Array(count * w);
  const oct = (x, y, z) => { const s = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; let u = x / s, v = y / s; if (z < 0) { const a = (1 - Math.abs(v)) * (u < 0 ? -1 : 1), b = (1 - Math.abs(u)) * (v < 0 ? -1 : 1); u = a; v = b; } return [Math.round(u * 127), Math.round(v * 127)]; };
  for (let i = 0; i < n; i++) { const r = to[i]; if (r === 0xffffffff) continue; const o = r * w, [u, v] = oct(m.nor[i * 3], m.nor[i * 3 + 1], m.nor[i * 3 + 2]); rows.set([Math.round(m.pos[i * 3] * 10), Math.round(m.pos[i * 3 + 1] * 10), Math.round(m.pos[i * 3 + 2] * 10), u, v, Math.round(Math.min(1, Math.max(0, m.light[i])) * 60), m.zoneOf[i]], o); if (m.move) rows.set([...m.move.slice(i * 4, i * 4 + 4), ...[0, 1, 2].map(k => Math.round(m.man[i * 3 + k] * 8))], o + 7); else if (m.strand) rows[o + 7] = m.strand[i] >> 4; }
  return { w, rows: Array.from(rows), tri: Array.from(m.tri) };
}
await MeshoptEncoder.ready;
if (process.send) { process.on('message', async name => { const t = Date.now(); let wrong = ''; try { fs.writeFileSync(store + name + '.json', JSON.stringify(await make(name))); } catch (e) { wrong = String(e.stack).split('\n').slice(0, 3).join(' '); } process.send({ name, wrong, s: (Date.now() - t) / 1000 }); }); }
else {
  fs.mkdirSync(store, { recursive: true }); const all = await names(), asked = process.argv.slice(2), todo = all.filter(n => !asked.length || asked.includes(n) || !fs.existsSync(store + n + '.json')), slow = ['head', 'curly', 'varsity', 'overcoat', 'parka', 'overshirt', 'hoodie', 'bob']; todo.sort((a, b) => slow.includes(b) - slow.includes(a));
  await Promise.all(Array.from({ length: Math.min(3, todo.length) }, () => new Promise((done, bad) => { const c = fork(here('./bake.mjs')), next = () => { const n = todo.shift(); if (n) c.send(n); else { c.disconnect(); done(); } }; c.on('message', m => { console.log(m.name, m.s.toFixed(1), 's', m.wrong); if (m.wrong) process.exitCode = 1; next(); }); c.on('exit', code => code && bad(new Error('a piece could not be made'))); next(); })));
  if (process.exitCode) process.exit();
  // One stream of low bytes, one of high bytes, one of triangles; every value as the step from the one before.
  const table = [], low = [], high = [], tris = [];
  const put = v => { const z = (v << 1 ^ v >> 31) & 0xffff; low.push(z & 255); high.push(z >> 8); };
  for (const name of all) { const levels = JSON.parse(fs.readFileSync(store + name + '.json')); const row = [name]; for (const l of levels) for (const side of ['half', 'whole']) { const m = l[side]; if (!m) { row.push(0, 0, 0); continue; } const n = m.rows.length / m.w; row.push(n, m.tri.length, m.w); for (let c = 0; c < m.w; c++) { let last = 0; for (let i = 0; i < n; i++) { const v = m.rows[i * m.w + c]; put(v - last); last = v; } } let top = 0; for (const v of m.tri) { let d = top - v; if (v === top) top++; while (d > 127) { tris.push(d & 127 | 128); d >>= 7; } tris.push(d); } } table.push(row); }
  const head = Buffer.from(JSON.stringify(table)), size = Buffer.alloc(12); size.writeUInt32LE(head.length, 0); size.writeUInt32LE(low.length, 4); size.writeUInt32LE(tris.length, 8);
  const raw = Buffer.concat([size, head, Buffer.from(low), Buffer.from(high), Buffer.from(tris)]), out = gzipSync(raw, { level: 9 }); fs.writeFileSync(target, out);
  const sum = k => table.reduce((s, r) => s + (r[1 + k * 6 + 1] + r[1 + k * 6 + 4]) / 3, 0); console.log(all.length, 'parts,', (out.length / 1024).toFixed(0), 'KB; triangles stored near/mid/far', sum(0), sum(1), sum(2));
}
