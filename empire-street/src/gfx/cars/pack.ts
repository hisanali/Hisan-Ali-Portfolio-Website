// Cars pressed panel by panel in tools/cars and written down by bake.py: this fetches one, unfolds it and puts it into a vehicle being built.
import * as THREE from 'three';
import { LAMP, type Builder } from '../builder';
import type { Kind } from '../finish';

interface Group { level: number; wheel: boolean; mat: number; both: boolean; pos: Float32Array; nor: Float32Array; tri: Uint32Array }
const FILES = { grandee: new URL('./grandee.bin', import.meta.url).href };
export type Pressed = keyof typeof FILES;
const pressed = new Map<Pressed, Group[]>(); let asked: Promise<void> | null = null;
export const pressedReady = () => pressed.size === Object.keys(FILES).length;

async function open(packed: ArrayBuffer) {
  if (typeof DecompressionStream !== 'undefined') return new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const { gunzipSync } = await import('three/examples/jsm/libs/fflate.module.js'); return gunzipSync(new Uint8Array(packed));
}
/** Fetches every car once. A connection that drops is tried again, a little later each time; without the file a car keeps its simpler shape. */
export function fetchPressed(): Promise<void> {
  return asked ??= Promise.all((Object.keys(FILES) as Pressed[]).map(async name => {
    for (let go = 0; !pressed.has(name); go++) try {
      const answer = await fetch(FILES[name]); if (!answer.ok) throw new Error(String(answer.status)); pressed.set(name, unfold(await open(await answer.arrayBuffer())));
    } catch (error) { if (go > 5) { asked = null; throw error; } await new Promise(done => setTimeout(done, 400 * (go + 1))); }
  })).then(() => undefined);
}
function unfold(raw: Uint8Array): Group[] {
  const view = new DataView(raw.buffer, raw.byteOffset), headed = view.getUint32(0, true), many = view.getUint32(4, true), table = JSON.parse(new TextDecoder().decode(raw.subarray(8, 8 + headed))) as number[][];
  let low = 8 + headed, high = low + many, tris = high + many;
  return table.map(([level, wheel, mat, both, n, count]) => {
    const cols: Int32Array[] = []; for (let c = 0; c < 5; c++) { const col = new Int32Array(n); let last = 0; for (let k = 0; k < n; k++) { const z = raw[low++] | raw[high++] << 8; last = (last + (z >>> 1 ^ -(z & 1))) << 16 >> 16; col[k] = last; } cols.push(col); }
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), tri = new Uint32Array(count);
    for (let k = 0; k < n; k++) {
      let a = cols[3][k] / 127, b = cols[4][k] / 127; const up = 1 - Math.abs(a) - Math.abs(b); if (up < 0) { const s = (1 - Math.abs(b)) * (a < 0 ? -1 : 1); b = (1 - Math.abs(a)) * (b < 0 ? -1 : 1); a = s; }
      const l = 1 / (Math.hypot(a, b, up) || 1); nor.set([a * l, b * l, up * l], k * 3); pos.set([cols[0][k] / 1e4, cols[1][k] / 1e4, cols[2][k] / 1e4], k * 3);
    }
    let top = 0; for (let k = 0; k < count; k++) { let d = 0, by = 0, b: number; do { b = raw[tris++]; d |= (b & 127) << by; by += 7; } while (b & 128); tri[k] = top - d; if (!d) top++; }
    return { level, wheel: !!wheel, mat, both: !!both, pos, nor, tri };
  });
}
function shape(g: Group, side: 1 | -1) {
  const pos = g.pos.slice(), nor = g.nor.slice(), tri = g.tri.slice(); if (side < 0) { for (let i = 0; i < pos.length; i += 3) { pos[i] = -pos[i]; nor[i] = -nor[i]; } for (let i = 0; i < tri.length; i += 3) { const k = tri[i + 1]; tri[i + 1] = tri[i + 2]; tri[i + 2] = k; } }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); out.setIndex(new THREE.BufferAttribute(tri, 1)); out.userData.still = true; return out;
}
/** What each of the materials in tools/cars/metal.py is here: PAINT, GLOSS, GLASS, CHROME, SATIN, RUBBER, RIM, CLEAR, RED, AMBER, GLOW, VOID, PLATE, STEEL, TRIM, HOT. */
const AS: [number | null, Kind?][] = [[null, 'coat'], [0x101215, 'coat'], [0x3a4d58, 'window'], [0xdcdcd8, 'chrome'], [0xa9adb0, 'steel'], [0x17181a, 'rubber'], [0x4d5157, 'steel'], [LAMP.bowl], [LAMP.stop], [LAMP.turn], [LAMP.head], [0x08090a, 'plain'], [0xe9e7de, 'plain'], [0x84888c, 'steel'], [0x1c1e21, 'plain'], [LAMP.tail]];
/** Put the car into `b`, painted `paint`, on wheels at (±x, y) and at each of `axles`. False while there is nothing to put. */
export function press(b: Builder, name: Pressed, paint: number, level: 0 | 1, wheel: { x: number; r: number; axles: number[] }): boolean {
  const car = pressed.get(name)?.filter(g => g.level === level); if (!car) return false;
  const put = (g: Group, side: 1 | -1, x = 0, y = 0, z = 0) => { const [color, k] = AS[g.mat]; b.custom(shape(g, side), color ?? paint, x, y, z, k && { k }); };
  for (const g of car) if (!g.wheel) { put(g, 1); if (g.both) put(g, -1); }
  for (const z of wheel.axles) for (const s of [1, -1] as const) b.wheel(s * wheel.x, z, wheel.r, () => { for (const g of car) if (g.wheel) put(g, s, s * wheel.x, wheel.r, z); });
  return true;
}
