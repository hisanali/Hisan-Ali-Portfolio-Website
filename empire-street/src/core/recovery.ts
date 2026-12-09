import { migrate, SAVE_VERSION, type SaveData } from './state';

// Recovery codes. There is no server, so a code is the save itself: the JSON is compressed,
// written in URL-safe base64 and given a short checksum so a clipped paste is caught.
//
//   ES1.<deflate-raw of the JSON, base64url>.<checksum>     compressed
//   ES0.<the JSON as UTF-8, base64url>.<checksum>           for browsers without CompressionStream

/** Thrown with a message that can be shown to the player as it is. */
export class RecoveryError extends Error {}

type Codec = 'deflate-raw';

function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(text: string): Uint8Array {
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** FNV-1a over the payload text, as seven base-36 characters. */
function checksum(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36).padStart(7, '0');
}

async function through(bytes: Uint8Array, stream: { readable: ReadableStream; writable: WritableStream }): Promise<Uint8Array> {
  const piped = new Blob([bytes as BlobPart]).stream().pipeThrough(stream as any);
  return new Uint8Array(await new Response(piped).arrayBuffer());
}

const g = globalThis as any;

export async function encodeRecovery(save: SaveData): Promise<string> {
  const raw = new TextEncoder().encode(JSON.stringify(save));
  let tag = 'ES0';
  let bytes: Uint8Array = raw;
  if (typeof g.CompressionStream === 'function') {
    try {
      bytes = await through(raw, new g.CompressionStream('deflate-raw' satisfies Codec));
      tag = 'ES1';
    } catch {
      bytes = raw;
    }
  }
  const payload = toBase64Url(bytes);
  return `${tag}.${payload}.${checksum(payload)}`;
}

export async function decodeRecovery(code: string): Promise<SaveData> {
  // Messaging apps like to add line breaks, spaces and quote marks around long strings.
  const clean = code.replace(/[\s"'`]+/g, '');
  if (!clean) throw new RecoveryError('Paste a recovery code first.');
  const parts = clean.split('.');
  if (parts.length !== 3 || !/^ES[01]$/.test(parts[0]) || !/^[A-Za-z0-9_-]+$/.test(parts[1])) {
    throw new RecoveryError('That does not look like an Empire Street recovery code.');
  }
  const [tag, payload, check] = parts;
  if (checksum(payload) !== check) throw new RecoveryError('Part of the code is missing or changed. Copy the whole code and try again.');

  let data: any;
  try {
    let bytes: Uint8Array = fromBase64Url(payload);
    if (tag === 'ES1') {
      if (typeof g.DecompressionStream !== 'function') throw new RecoveryError('This browser is too old to read that code.');
      bytes = await through(bytes, new g.DecompressionStream('deflate-raw' satisfies Codec));
    }
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch (err) {
    if (err instanceof RecoveryError) throw err;
    throw new RecoveryError('That code could not be read. Copy the whole code and try again.');
  }

  if (typeof data !== 'object' || data === null || typeof data.v !== 'number' || typeof data.cash !== 'number' || typeof data.sites !== 'object' || data.sites === null) {
    throw new RecoveryError('That code does not hold a saved game.');
  }
  if (data.v > SAVE_VERSION) throw new RecoveryError('That code comes from a newer version of the game. Update the game, then try again.');
  if (data.v < 1) throw new RecoveryError('That code does not hold a saved game.');
  return migrate(data);
}
