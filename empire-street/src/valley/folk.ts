// People who are simply here: at café tables, in conversation, listening to a guitar. They are drawn
// near the player only, and more of them come out as the lamps are lit.

import * as THREE from 'three';
import { roster, type Listed } from './roster';
import { Builder } from '../gfx/builder';
import { randomLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import type { DeedName } from '../gfx/people/deeds';
import { wallMaterial } from './flock';
import { SEESAW_LONG, SWING_LONG, floatAndLine } from './park-kit';
import { GRIP, OARLOCK, VOLLEY, oars, playtime, rowing, seesawTilt, sliding, swingAngle, volleyAt } from './motion';

export type Doing = 'sit' | 'talk' | 'listen' | 'play' | 'browse' | 'sell' | 'tend' | 'water' | 'jump' | 'swim' | 'stand' | 'grill'
  | 'picnic' | 'paint' | 'fish' | 'row' | 'ride' | 'swing' | 'seesaw' | 'dig' | 'slide' | 'kite' | 'sing'
  | 'sun' | 'volley' | 'bathe' | 'gaze' | 'stroll' | 'float';
export interface Place { x: number; y: number; z: number; ry: number; doing: Doing; raised?: boolean;
  /** How high what they sit on is above `y`: 0 for an edge with the legs over it. */
  seat?: number; recline?: boolean;
  /** A child. Children, and everybody at a game, go home at dusk and in the rain. */
  child?: boolean;
  /** Which of two swings, or which end of the see-saw. */
  index?: number;
  /** Fishing: where the water is, in metres above `y`. The rod is in their hands, and goes home with them. */
  rod?: number;
  /** What their hands do, where the kind of person does not say enough, and where the thing they do it to is: out to the side, up, and ahead. */
  deed?: DeedName; at?: readonly [number, number, number];
  /** How far a stroll goes, in metres, straight ahead and back. */
  reach?: number;
  /** How keen they are to be out: 0 always, 1 only on the busiest evening. Left out, it is dealt round. */
  from?: number }
interface Person extends Place, Listed { look: Look; from: number; beat: number; mate?: Person }
const DAYTIME = new Set<Doing>(['picnic', 'paint', 'fish', 'row', 'ride', 'swing', 'seesaw', 'dig', 'slide', 'kite', 'sun', 'volley', 'bathe', 'float']);
const NEAR = 72, ROD = 1.90;
/** What somebody does with a while to look at the view, and what a gardener or a net mender does with an hour. */
export const LOOKING: readonly (DeedName | undefined)[] = ['shade', undefined, 'photo', 'behind', undefined, 'phone', 'behind', 'sip'], IDLING: readonly (DeedName | undefined)[] = ['phone', undefined, 'sip', 'behind', undefined, 'boba', 'call'];
/** One of a list for some seconds, then the next: a person's own order, and never two neighbours at once. */
type Turns = readonly (DeedName | undefined)[];
/** What the hands do at a stop, on the bench there, aboard, in a small boat, on a ship's deck, and when somebody has come to help. */
export const WAITING: Turns = ['phone', undefined, 'news', 'sip', undefined, 'call', 'behind'], WAITING_SEATED: Turns = ['book', 'phone', undefined, 'news', 'sip'], RIDING: Turns = ['phone', undefined, 'book', undefined],
  AFLOAT: Turns = ['shade', undefined, 'photo', 'sip', 'phone'], DECK: Turns = ['shade', undefined, 'sip', 'behind'], HELPING: Turns = ['call', undefined];
export const turnOf = <T>(list: readonly T[], t: number, beat: number, long = 14) => list[(Math.floor(t / long + beat * 0.37) + Math.floor(beat * 1.3)) % list.length];

export class Folk {
  readonly people: Person[];
  private eyes = { x: 0, y: 0, z: 0 };
  private lines?: THREE.InstancedMesh; private floats?: THREE.InstancedMesh; private hands = [new THREE.Vector3(), new THREE.Vector3()] as const; private pull = { pull: 0, yaw: 0, dip: 0 };
  constructor(scene: THREE.Object3D, places: Place[], private most: number) {
    this.people = places.map((p, i) => ({ ...p, look: { ...randomLook(), bag: 0 }, beat: i * 1.7, from: p.from ?? (p.doing === 'play' || p.doing === 'sell' || p.doing === 'sing' ? 0 : ((i * 0.618034) % 1)) }));
    for (const p of this.people) if (p.child) { p.look.scale = 0.66 + 0.07 * ((p.beat * 0.37) % 1); p.look.apron = 0; }
    const anglers = this.people.filter(p => p.rod !== undefined).length;
    if (anglers) [this.lines, this.floats] = floatAndLine().map(b => { const m = new THREE.InstancedMesh(b.geometry(), wallMaterial, anglers); m.frustumCulled = false; m.count = 0; m.visible = false; scene.add(m); return m; });
  }
  private near: { p: Person; d: number }[] = [];
  private ball = { x: 0, y: 0, z: 0, from: 0, to: 0, u: 0, low: false, was: false }; private spot = { x: 0, y: 0, z: 0, ry: 0, sit: false, walk: false }; private pose3 = new THREE.Object3D();

  /** `evening` runs from 0 by day to 1 at night; rain sends most people home. */
  private drawn = 0; private shown: Person[] = [];
  /** Is somebody already in this seat? */
  at(x: number, z: number) { return this.shown.some(p => Math.hypot(p.x - x, p.z - z) < 0.45); }
  draw(chars: CharacterRenderer, t: number, x: number, z: number, evening: number, wet: boolean, sitting = false) {
    this.shown.length = 0;
    const share = wet ? 0.16 : 0.52 + 0.4 * evening, games = playtime(evening, wet), at = this.spot;
    let fishing = 0;
    this.near.length = 0;
    for (const p of this.people) { const d = Math.hypot(p.x - x, p.z - z); if (d < NEAR && p.from < share && !(sitting && d < 0.5) && (games || !(p.child || DAYTIME.has(p.doing)))) this.near.push({ p, d }); }
    roster(this.near, o => o.p, o => o.d, this.most, () => 1, o => chars.sees(o.p.x, o.p.y, o.p.z), NEAR, Math.max(0, Math.min(0.1, t - this.drawn))); this.drawn = t;
    for (const { p } of this.near) {
      chars.there = p.there!;
      this.shown.push(p);
      const slow = t * 1.6 + p.beat, pose: Pose = { phase: slow, stride: 0, carrying: false, sitting: p.doing === 'sit', hop: 0, lookAround: 0.35 * Math.sin(t * 0.37 + p.beat * 2) };
      let ry = p.ry;
      if (p.doing === 'swim') {
        // Slow lengths of the pool, turning at each end.
        const u = t * 0.32 + p.beat, a = 0.95 * Math.sin(u), way = Math.cos(u) >= 0 ? 0 : Math.PI, c = Math.cos(p.ry), s = Math.sin(p.ry);
        chars.draw(p.x + a * s, p.y, p.z + a * c, p.ry + way, p.look, { ...pose, phase: t * 4 + p.beat, water: 'swim' });
        continue;
      }
      if (p.doing === 'jump') {
        const u = (t * 0.95 + p.beat) % 1, up = 0.85 * 4 * u * (1 - u);
        chars.draw(p.x, p.y + up, p.z, p.ry + Math.sin(t * 0.4) * 1.2, p.look, { ...pose, hop: 0.3 * (1 - u), deed: up > 0.3 ? 'cheer' : undefined, lookAround: 0 });
        continue;
      }
      if (p.doing === 'swing') {
        const a = swingAngle(t, p.index ?? 0), r = SWING_LONG - 0.02, k = p.look.scale;
        chars.draw(p.x - Math.sin(a) * r * Math.sin(p.ry), p.y - Math.cos(a) * r, p.z - Math.sin(a) * r * Math.cos(p.ry), p.ry, p.look, { ...pose, sitting: true, seat: 0, lap: true, deed: 'ropes', deedK: a, deedAt: [0.21, 0.80 * k * Math.cos(a), 0.80 * k * Math.sin(a) + 0.02] });
        continue;
      }
      if (p.doing === 'seesaw') {
        const side = p.index ? -1 : 1, a = seesawTilt(t) * side;
        chars.draw(p.x + Math.sin(p.ry) * side * SEESAW_LONG, p.y + 0.12 + Math.sin(a) * SEESAW_LONG, p.z + Math.cos(p.ry) * side * SEESAW_LONG, p.ry + (side > 0 ? Math.PI : 0), p.look, { ...pose, sitting: true, seat: 0, lap: true, deed: 'handle', deedAt: [0.13, 0.44 * Math.cos(a) - 0.36 * Math.sin(a) - 0.12, 0.36 * Math.cos(a) + 0.44 * Math.sin(a) + SEESAW_LONG * (1 - Math.cos(a))] });
        continue;
      }
      if (p.doing === 'slide') {
        sliding(t, at);
        chars.draw(p.x + at.x, p.y + at.y, p.z + at.z, at.ry, p.look, { ...pose, sitting: at.sit, seat: at.sit ? 0 : undefined, recline: at.sit, stride: at.walk ? 0.7 : 0, phase: at.walk ? t * 7 : slow, deed: at.sit ? 'cheer' : undefined, lookAround: 0 });
        continue;
      }
      if (p.doing === 'row' || p.doing === 'ride') {
        // The rower faces the stern, and the guest there looks where they are going.
        rowing(t, at); const row = p.doing === 'row', v = row ? 0.1 : -1.0, o = oars(t, this.pull), c = GRIP * Math.cos(o.dip);
        chars.draw(at.x + Math.sin(at.ry) * v, at.y + 0.05, at.z + Math.cos(at.ry) * v, at.ry + (row ? Math.PI : 0), p.look, { ...pose, sitting: true, seat: 0.24, ...(row ? { deed: 'row', deedK: o.pull, deedAt: [OARLOCK.x - c * Math.cos(o.yaw), OARLOCK.y - 0.05 + GRIP * Math.sin(o.dip), v - OARLOCK.z - c * Math.sin(o.yaw)], lookAround: 0 } : { deed: turnOf(AFLOAT, t, p.beat) }) });
        continue;
      }
      if (p.doing === 'bathe' || p.doing === 'float') {
        // Somebody swimming an easy oval off the beach, or just treading water and looking about.
        const u = t * 0.21 + p.beat, r = p.doing === 'bathe' ? 3.2 : 0.35, x = p.x + r * Math.cos(u), z = p.z + r * 0.6 * Math.sin(u), swims = p.doing === 'bathe';
        chars.draw(x, p.y + 0.04 * Math.sin(t * 1.4 + p.beat), z, swims ? Math.atan2(-Math.sin(u), 0.6 * Math.cos(u)) : p.ry + 0.5 * Math.sin(u), p.look, { ...pose, phase: t * (swims ? 4 : 1.8) + p.beat, stride: swims ? 0.8 : 0.1, water: 'swim' });
        continue;
      }
      if (p.doing === 'volley') {
        volleyAt(t, this.ball); const k = p.index ?? 0, due = this.ball.to === k ? this.ball.u : 0, just = this.ball.from === k ? 1 - this.ball.u : 0, up = Math.max(0, due - 0.8) / 0.2, down = Math.max(0, just - 0.8) / 0.2, side = Math.sin(t * 0.9 + k * 2) * 0.25, low = due ? this.ball.low : this.ball.was, near = due > 0.62 || just > 0.8;
        chars.draw(p.x + side, p.y + (low ? 0 : 0.12) * Math.max(up, down), p.z, Math.atan2(this.ball.x - VOLLEY[k][0], this.ball.z - VOLLEY[k][1]), p.look, { ...pose, stride: 0.2, phase: t * 6 + k, deed: near ? low ? 'bump' : 'set' : 'ready', deedK: due ? 0.5 * up : 1 - 0.5 * down, lookAt: this.ball, lookAround: 0 });
        continue;
      }
      if (p.doing === 'stroll') {
        // There and back, with a pause at each end to look at the view.
        const l = p.reach ?? 10, turn = l / 1.15 + 3.5, u = (t + p.beat * 9) % (turn * 2), k = Math.min(1, (u % turn) * 1.15 / l), back = u > turn, d = back ? l * (1 - k) : l * k, walking = k < 1;
        chars.draw(p.x + Math.sin(p.ry) * d, p.y, p.z + Math.cos(p.ry) * d, p.ry + (back ? Math.PI : 0), p.look, { ...pose, phase: walking ? t * 5.4 + p.beat : slow, stride: walking ? 0.55 : 0 });
        continue;
      }
      if (p.doing === 'picnic' || p.doing === 'dig' || p.doing === 'sun') {
        chars.draw(p.x, p.y + 0.01, p.z, p.ry, p.look, { ...pose, groundSit: true, picnicSnack: p.doing === 'picnic' || undefined, deed: p.doing === 'dig' ? 'dig' : undefined });
        continue;
      }
      if (p.doing === 'fish') { pose.sitting = pose.lap = true; pose.lookAround = 0.12 * Math.sin(t * 0.3 + p.beat); }
      if (p.doing === 'paint') { pose.deed = 'paint'; pose.deedAt = [0.04, 1.10, 0.70]; }
      if (p.doing === 'kite') { pose.deed = 'kite'; pose.lookAround = 0; ry += 0.12 * Math.sin(t * 0.43); }
      if (p.doing === 'sing') { pose.deed = 'sing'; pose.lookAround = 0; ry += 0.2 * Math.sin(t * 0.6); }
      if (p.doing === 'water') { pose.deed = 'water'; ry += 0.3 * Math.sin(t * 0.4 + p.beat); }
      if (p.doing === 'grill') { pose.deed = 'grill'; pose.deedAt = p.at ?? [0.06, 0.98, 0.63]; }
      if (p.doing === 'tend') { pose.deed = 'tend'; if (!p.at) ry += 0.25 * Math.sin(t * 0.23 + p.beat); }
      if (p.doing === 'stand') pose.deed = p.child ? undefined : turnOf(IDLING, t, p.beat);
      if (p.doing === 'gaze') pose.deed = p.child ? undefined : turnOf(LOOKING, t, p.beat);
      if (p.doing === 'sell' || p.doing === 'browse') { pose.deed = p.doing; pose.deedAt = [p.doing === 'sell' ? 0.12 : 0.10, 1.07, p.doing === 'sell' ? 0.62 : 0.68]; }
      if (p.doing === 'play') { pose.deed = 'strum'; pose.mood = 'happiness'; }
      if (p.doing === 'listen' && Math.sin(t * 0.21 + p.beat) > 0.35) pose.deed = 'clap';
      if (p.doing === 'talk') { ry += 0.12 * Math.sin(t * 0.5 + p.beat); 
        // Whoever they are with: they take turns, and look at each other while they do.
        const o = p.mate ??= this.people.filter(q => q !== p && q.doing === 'talk' && Math.hypot(q.x - p.x, q.z - p.z) < 2.6).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0] ?? p;
        const pair = p.beat + o.beat, turn = Math.sin(t * 0.55 + pair) + 0.4 * Math.sin(t * 1.43 + pair * 2);
        if (o !== p) { pose.lookAround = 0; this.eyes.x = o.x; this.eyes.y = o.y + 1.35 * o.look.scale; this.eyes.z = o.z; pose.lookAt = this.eyes; if (p.beat < o.beat ? turn > 0.1 : turn < -0.1) pose.talk = 1; else pose.listen = true; if (Math.sin(t * 0.21 + pair) > 0.86) { pose.mood = 'happiness'; pose.moodK = 0.9; } }
      }
      if (p.doing === 'listen') pose.mood = 'happiness'; else if (p.doing === 'gaze') pose.mood = 'relaxation'; else if (p.doing === 'paint' || p.doing === 'fish') { pose.mood = 'concentration'; pose.moodK = 0.6; }
      if (p.deed) { pose.deed = p.deed; pose.deedAt = p.at; }
      pose.seat = p.seat; pose.recline = p.recline;
      if (p.rod === undefined || !this.lines) { chars.draw(p.x, p.y, p.z, ry, p.look, pose); continue; }
      // The rod lies through both fists; the line hangs from its tip to a float on the water.
      const [a, b] = this.hands, o = this.pose3; pose.deed = 'fish'; chars.draw(p.x, p.y, p.z, ry, p.look, pose, a, b);
      const s = Math.sin(ry), c = Math.cos(ry), first = (a.x - b.x) * s + (a.z - b.z) * c > 0 ? a : b, last = first === a ? b : a, k = p.look.scale * ROD / Math.max(0.01, first.distanceTo(last)), water = p.y + p.rod + 0.02 * Math.sin(t * 1.9 + p.beat);
      const x1 = first.x + (first.x - last.x) * k, y1 = first.y + (first.y - last.y) * k, z1 = first.z + (first.z - last.z) * k;
      o.rotation.set(0, 0, 0); o.position.set(x1, water, z1); o.scale.set(1, 1, 1); o.updateMatrix(); this.floats!.setMatrixAt(fishing, o.matrix); o.scale.set(1, Math.max(0.05, y1 - water), 1); o.updateMatrix(); this.lines.setMatrixAt(fishing++, o.matrix);
    }
    chars.there = 1;
    for (const m of [this.lines, this.floats]) if (m) { m.count = fishing; m.visible = fishing > 0; m.instanceMatrix.needsUpdate = true; }
  }
}
