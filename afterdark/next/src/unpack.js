// Both packs are gzip streams of delta + zigzag planes: small on the wire, a few milliseconds to open.
export async function open(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status);
  let b = new Uint8Array(await r.arrayBuffer());
  if (b[0] === 31 && b[1] === 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  return read(b);
}
export function read(b) {
  const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n)));
  let o = 4 + n;
  return {
    head,
    /** rows × cols of 16-bit values, stored column by column as differences */
    i16(rows, cols) { const m = rows * cols, out = new Int32Array(m); for (let c = 0, k = 0; c < cols; c++) for (let r = 0, v = 0; r < rows; r++, k++) { const z = b[o + k] | b[o + m + k] << 8; v += z >>> 1 ^ -(z & 1); out[r * cols + c] = v; } o += m * 2; return out; },
    i8(rows, cols) { const m = rows * cols, out = new Int16Array(m); for (let c = 0, k = 0; c < cols; c++) for (let r = 0, v = 0; r < rows; r++, k++) { const z = b[o + k]; v += z >>> 1 ^ -(z & 1); out[r * cols + c] = v; } o += m; return out; },
    raw(m) { const s = b.slice(o, o + m); o += m; return s; },
  };
}
