// A walkable floor that is not land: jetties, terraces, piers, quays, pontoons and the ramps between them.

export type DeckKind = 'jetty' | 'terrace' | 'stage' | 'pier' | 'steps' | 'quay' | 'gangway' | 'pontoon' | 'finger' | 'mole' | 'raft' | 'platform';
/** Local +z is its outer edge. `y` is the height at the middle, settled once the land is known, and
 *  `fall` is how much lower the outer edge is than the inner one. A `round` deck has the radius `hw`. */
export interface Deck { key: string; kind: DeckKind; x: number; z: number; ry: number; hw: number; hd: number; y: number; c: number; s: number; from?: [number, number]; lift: number; fall: number; round: boolean }
export const deck = (key: string, kind: DeckKind, x: number, z: number, ry: number, hw: number, hd: number, o: { y?: number; from?: [number, number]; lift?: number; fall?: number; round?: boolean }): Deck =>
  ({ key, kind, x, z, ry, hw, hd, y: o.y ?? 0, from: o.from, lift: o.lift ?? 0, c: Math.cos(ry), s: Math.sin(ry), fall: o.fall ?? 0, round: o.round ?? kind === 'stage' });
/** Height of the floor at a spot on it. */
export const deckY = (d: Deck, x: number, z: number) => d.fall ? d.y - d.fall * Math.max(-0.5, Math.min(0.5, ((x - d.x) * d.s + (z - d.z) * d.c) / (2 * d.hd))) : d.y;
