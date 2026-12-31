// Opens the file with every head, hairstyle and garment in it (made by tools/people/bake.mjs) and gets each one ready to be worn.
import * as THREE from 'three';
import { TAIL, TIE, bind, type Cloth } from './frame';

const SKIRTS = new Set(['skirt', 'longSkirt', 'parka', 'overcoat', 'chef', 'bib', 'bibTucked', 'waistApron', 'blouse']), ONHEAD = new Set(['cap', 'beanie', 'swimcap', 'chefHat', 'sunhat', 'beret', 'glasses', 'shades']);
const SKIN = new Set(['head', 'arm', 'leg']), SHOES = new Set(['sneaker', 'boot']), LEGS = new Set(['trousers', 'shorts', 'swim']);
export const HAIRS = ['short', 'bob', 'ponytail', 'bun', 'curly', 'quiff', 'plaits'] as const;
const kindOf = (name: string): Cloth => SKIN.has(name) ? 'skin' : ONHEAD.has(name) ? 'head' : (HAIRS as readonly string[]).includes(name) ? 'hair' : SHOES.has(name) ? 'shoe' : LEGS.has(name) ? 'leg' : SKIRTS.has(name) ? 'drape' : name === 'backpack' ? 'pack' : 'fitted';
/** What somebody looking out of their own eyes sees of themselves: neither head and hair nor what is worn on them. */
export const offHead = (parts: readonly string[]) => { let own = below.get(parts); if (!own) below.set(parts, own = parts.filter(p => { const k = kindOf(p); return p !== 'head' && p !== 'scarf' && k !== 'head' && k !== 'hair' && k !== 'tail'; })); return own; };
const below = new WeakMap<readonly string[], string[]>();

/** Which of a person's colours each of the six materials of a piece takes. */
export const COLOURS = 20;
const TINTS: Record<string, number[]> = { head: [0, 0, 1, 0, 0, 0], arm: [0, 0, 0, 0, 0, 0], leg: [0, 0, 0, 0, 0, 0], hair: [1, 1, 1, 1, 1, 1], top: [2, 3, 4, 0, 18, 19], legs: [5, 6, 7, 0, 18, 19], shoe: [8, 9, 10, 0, 18, 19], hat: [11, 12, 12, 0, 18, 19], pack: [13, 14, 14, 0, 18, 19], apron: [15, 16, 16, 0, 18, 19], extra: [17, 17, 17, 0, 18, 19], glass: [18, 19, 19, 0, 18, 19] };
const place: Record<string, string> = { head: 'head', arm: 'arm', leg: 'leg', trousers: 'legs', shorts: 'legs', skirt: 'legs', longSkirt: 'legs', sneaker: 'shoe', boot: 'shoe', backpack: 'pack', bib: 'apron', bibTucked: 'apron', waistApron: 'apron', vest: 'apron', scarf: 'extra', tie: 'extra', glasses: 'glass', shades: 'glass' };
const tints = (name: string) => TINTS[place[name] ?? (kindOf(name) === 'hair' ? 'hair' : ONHEAD.has(name) ? 'hat' : 'top')];

interface Sheet { n: number; tri: Uint32Array; w: number; cols: Int16Array[] }
export interface Piece { name: string; kind: Cloth; levels: (THREE.BufferAttribute | null)[][]; index: THREE.BufferAttribute[] }
let sheets: Map<string, (Sheet | null)[]> | null = null, asked: Promise<void> | null = null;
export const peopleReady = () => !!sheets;
export const garments = () => sheets ? [...sheets.keys()] : [];

async function open(packed: ArrayBuffer) {
  if (typeof DecompressionStream !== 'undefined') return new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const { gunzipSync } = await import('three/examples/jsm/libs/fflate.module.js'); return gunzipSync(new Uint8Array(packed));
}
/** Fetches the file once. A connection that drops is tried again, a little later each time. */
export function fetchPeople(): Promise<void> {
  return asked ??= (async () => {
    for (let go = 0; !sheets; go++) try {
      const answer = await fetch(new URL('./people.bin', import.meta.url).href); if (!answer.ok) throw new Error(String(answer.status));
      sheets = unfold(await open(await answer.arrayBuffer()));
    } catch (error) { if (go > 8) { asked = null; throw error; } await new Promise(done => setTimeout(done, 400 * (go + 1))); }
  })();
}
function unfold(raw: Uint8Array) {
  const view = new DataView(raw.buffer, raw.byteOffset), headed = view.getUint32(0, true), many = view.getUint32(4, true), table = JSON.parse(new TextDecoder().decode(raw.subarray(12, 12 + headed))) as (string | number)[][];
  let low = 12 + headed, high = low + many, tris = high + many; const out = new Map<string, (Sheet | null)[]>();
  for (const [name, ...sizes] of table) {
    const list: (Sheet | null)[] = [];
    for (let i = 0; i < sizes.length; i += 3) {
      const n = sizes[i] as number, count = sizes[i + 1] as number, w = sizes[i + 2] as number; if (!n) { list.push(null); continue; }
      const cols: Int16Array[] = []; for (let c = 0; c < w; c++) { const col = new Int16Array(n); let last = 0; for (let k = 0; k < n; k++) { const z = raw[low++] | raw[high++] << 8; col[k] = last += z >>> 1 ^ -(z & 1); last = col[k]; } cols.push(col); }
      const tri = new Uint32Array(count); let top = 0; for (let k = 0; k < count; k++) { let d = 0, by = 0, b: number; do { b = raw[tris++]; d |= (b & 127) << by; by += 7; } while (b & 128); tri[k] = top - d; if (!d) top++; }
      list.push({ n, tri, w, cols });
    }
    out.set(name as string, list);
  }
  return out;
}

const made = new Map<string, Piece>();
/** The names under which a level's points are kept, in the order they are made. */
export const ATTRIBUTES = ['position', 'normal', 'aBone', 'aShare', 'aMark', 'aMan', 'aMove'] as const;
/** A garment ready to be drawn: both sides of it, with every point tied to its bones. */
export function piece(name: string): Piece | null {
  const old = made.get(name); if (old) return old; const parts = sheets?.get(name); if (!parts) return null;
  const kind = kindOf(name), tint = tints(name), out: Piece = { name, kind, levels: [], index: [] };
  for (let level = 0; level < 3; level++) {
    const half = parts[level * 2], whole = parts[level * 2 + 1], n = (half ? half.n * 2 : 0) + (whole?.n ?? 0), count = (half ? half.tri.length * 2 : 0) + (whole?.tri.length ?? 0), face = name === 'head', hair = kind === 'hair';
    const pos = new Int16Array(n * 4), nor = new Int8Array(n * 4), bone = new Uint8Array(n * 4), share = new Uint8Array(n * 4), mark = new Uint8Array(n * 4), man = face ? new Int8Array(n * 4) : null, move = face ? new Uint8Array(n * 4) : null, tri = n > 65535 ? new Uint32Array(count) : new Uint16Array(count); let at = 0, to = 0;
    for (const [sheet, side] of [[half, 1], [half, -1], [whole, 1]] as const) {
      if (!sheet) continue; const c = sheet.cols, isWhole = sheet === whole; let root: [number, number, number] | undefined;
      if (hair && isWhole && name === 'ponytail') root = [...TIE];
      for (let i = 0; i < sheet.n; i++) {
        const v = at + i, o = v * 4; let x = c[0][i]; const seam = !isWhole && Math.abs(x) <= 6; if (seam) x = 0; pos[o] = x * side; pos[o + 1] = c[1][i]; pos[o + 2] = c[2][i];
        let a = c[3][i] / 127, b = c[4][i] / 127; const up = 1 - Math.abs(a) - Math.abs(b); if (up < 0) { const s = (1 - Math.abs(b)) * (a < 0 ? -1 : 1); b = (1 - Math.abs(a)) * (b < 0 ? -1 : 1); a = s; } if (seam) a = 0; const l = 127 / (Math.hypot(a, b, up) || 1);
        nor[o] = a * l * side; nor[o + 1] = b * l; nor[o + 2] = up * l; nor[o + 3] = Math.min(127, c[5][i] * 127 / 60);
        const zone = c[6][i]; mark[o] = tint[Math.min(5, zone & 15)]; mark[o + 1] = hair ? c[7][i] * 17 : tint[0]; mark[o + 2] = zone & 16 ? 1 : 0; mark[o + 3] = face ? zone & 15 : side < 0 ? 0 : 1;
        if (man && move) { for (let k = 0; k < 4; k++) move[o + k] = c[7 + k][i]; man[o] = c[11][i] * side; man[o + 1] = c[12][i]; man[o + 2] = c[13][i]; }
        bind(pos[o] / 10, pos[o + 1] / 10, pos[o + 2] / 10, face && zone ? 'head' : root ? 'tail' : kind === 'pack' && zone & 16 ? 'fitted' : kind, bone, share, o, root);
      }
      for (let i = 0; i < sheet.tri.length; i += 3) { tri[to + i] = at + sheet.tri[i]; tri[to + i + 1] = at + sheet.tri[i + (side < 0 ? 2 : 1)]; tri[to + i + 2] = at + sheet.tri[i + (side < 0 ? 1 : 2)]; }
      at += sheet.n; to += sheet.tri.length;
    }
    const as = (a: THREE.TypedArray | null, normal = false) => a && new THREE.BufferAttribute(a, 4, normal);
    out.levels.push([as(pos), as(nor, true), as(bone), as(share, true), as(mark), as(man), as(move, true)]); out.index.push(new THREE.BufferAttribute(tri, 1));
  }
  made.set(name, out); return out;
}
/** Everything, one piece at a time, while the city loads. */
export function* makePieces(): Generator<void> { for (const name of garments()) { piece(name); yield; } sheets?.forEach((_, name) => sheets!.set(name, [])); }
export const hasTail = (bone: number) => bone >= TAIL;
