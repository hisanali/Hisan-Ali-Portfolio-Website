// Reads the compact player file: channels stored as planes of small differences, gzipped once more on top.
import { Motion } from '../../football/training/motion.js';
export async function unzip(buf) {
  const b = new Uint8Array(buf); if (b[0] !== 31 || b[1] !== 139) return b; // a server may already have unpacked it
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
export function readPack(raw) {
  const hl = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + hl))), base = 4 + hl;
  const ints = name => { const [at, n, dim, bytes] = H.A[name], o = new Int32Array(n * dim), sh = 32 - bytes * 8; let k = base + at; for (let c = 0; c < dim; c++) { const lo = k, hi = k + n; k += n * bytes; let p = 0; for (let i = 0; i < n; i++) { const z = bytes === 2 ? raw[lo + i] | raw[hi + i] << 8 : raw[lo + i]; p += z & 1 ? -(z + 1) / 2 : z / 2; o[i * dim + c] = p << sh >> sh; } } return o; };
  const index = name => { const [at, n] = H.A[name], o = new Uint16Array(n), lo = base + at, hi = lo + n; let top = 0; for (let i = 0; i < n; i++) { const z = raw[lo + i] | raw[hi + i] << 8, v = top - (z & 1 ? -(z + 1) / 2 : z / 2); o[i] = v; if (v === top) top++; } return o; };
  return { H, ints, index };
}
const b64 = i16 => { const u = new Uint8Array(i16.buffer); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
export function readMotion({ H, ints }) { const m = H.motion, clips = {}; for (const [k, c] of Object.entries(m.clips)) clips[k] = { ...c, q: b64(Int16Array.from(ints(k + '_q'))), r: b64(Int16Array.from(ints(k + '_r'))) }; return new Motion({ ...m, clips }); }
