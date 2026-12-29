// People who are simply here: at café tables, in conversation, listening to a guitar. They are drawn
// near the player only, and more of them come out as the lamps are lit.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { randomLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { guitar } from '../gfx/garden-promenade';
import { wallMaterial } from './flock';
import { SEESAW_LONG, SWING_LONG, rod } from './park-kit';
import { VOLLEY, playtime, rowing, seesawTilt, sliding, stroke, swingAngle, volleyAt } from './motion';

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
  /** How far a stroll goes, in metres, straight ahead and back. */
  reach?: number;
  /** How keen they are to be out: 0 always, 1 only on the busiest evening. Left out, it is dealt round. */
  from?: number }
interface Person extends Place { look: Look; from: number; beat: number; mate?: Person }
const DAYTIME = new Set<Doing>(['picnic', 'paint', 'fish', 'row', 'ride', 'swing', 'seesaw', 'dig', 'slide', 'kite', 'sun', 'volley', 'bathe', 'float']);
const NEAR = 72, rodKey = (p: Place) => `${p.seat ?? 0} ${p.rod!.toFixed(1)}`;

export class Folk {
  readonly people: Person[];
  private eyes = { x: 0, y: 0, z: 0 };
  private instruments?: THREE.InstancedMesh; private rods = new Map<string, THREE.InstancedMesh>();
  constructor(scene: THREE.Object3D, places: Place[], private most: number) {
    this.people = places.map((p, i) => ({ ...p, look: { ...randomLook(), bag: 0 }, beat: i * 1.7, from: p.from ?? (p.doing === 'play' || p.doing === 'sell' || p.doing === 'sing' ? 0 : ((i * 0.618034) % 1)) }));
    for (const p of this.people) if (p.child) { p.look.scale = 0.66 + 0.07 * ((p.beat * 0.37) % 1); p.look.apron = 0; }
    const players = this.people.filter(p => p.doing === 'play').length;
    if (players) {
      const b = new Builder(); guitar(b);
      this.instruments = new THREE.InstancedMesh(b.geometry(), wallMaterial, players); this.instruments.castShadow = true; this.instruments.frustumCulled = false; this.instruments.count = 0; scene.add(this.instruments);
    }
    for (const p of this.people) if (p.rod !== undefined && !this.rods.has(rodKey(p))) {
      const b = new Builder(); rod(b, p.seat, p.rod); const mesh = new THREE.InstancedMesh(b.geometry(), wallMaterial, this.people.filter(q => q.rod !== undefined && rodKey(q) === rodKey(p)).length);
      mesh.castShadow = true; mesh.frustumCulled = false; mesh.count = 0; mesh.visible = false; scene.add(mesh); this.rods.set(rodKey(p), mesh);
    }
  }
  private near: { p: Person; d: number }[] = [];
  private ball = { x: 0, y: 0, z: 0, from: 0, to: 0, u: 0 }; private spot = { x: 0, y: 0, z: 0, ry: 0, sit: false, walk: false }; private pose3 = new THREE.Object3D();

  /** `evening` runs from 0 by day to 1 at night; rain sends most people home. */
  private shown: Person[] = [];
  /** Is somebody already in this seat? */
  at(x: number, z: number) { return this.shown.some(p => Math.hypot(p.x - x, p.z - z) < 0.45); }
  draw(chars: CharacterRenderer, t: number, x: number, z: number, evening: number, wet: boolean, sitting = false) {
    this.shown.length = 0;
    const share = wet ? 0.16 : 0.52 + 0.4 * evening, games = playtime(evening, wet), at = this.spot;
    let playing = 0; for (const m of this.rods.values()) m.count = 0;
    this.near.length = 0;
    for (const p of this.people) { const d = Math.hypot(p.x - x, p.z - z); if (d < NEAR && p.from < share && !(sitting && d < 0.5) && (games || !(p.child || DAYTIME.has(p.doing)))) this.near.push({ p, d }); }
    this.near.sort((a, b) => a.d - b.d);
    for (const { p } of this.near.slice(0, this.most)) {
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
        chars.draw(p.x, p.y + up, p.z, p.ry + Math.sin(t * 0.4) * 1.2, p.look, { ...pose, hop: 0.3 * (1 - u), wave: up > 0.5 ? 1 : 0, lookAround: 0 });
        continue;
      }
      if (p.doing === 'swing') {
        const a = swingAngle(t, p.index ?? 0), r = SWING_LONG - 0.02;
        chars.draw(p.x - Math.sin(a) * r * Math.sin(p.ry), p.y - Math.cos(a) * r, p.z - Math.sin(a) * r * Math.cos(p.ry), p.ry, p.look, { ...pose, sitting: true, seat: 0, lap: true });
        continue;
      }
      if (p.doing === 'seesaw') {
        const side = p.index ? -1 : 1, a = seesawTilt(t) * side;
        chars.draw(p.x + Math.sin(p.ry) * side * SEESAW_LONG, p.y + 0.12 + Math.sin(a) * SEESAW_LONG, p.z + Math.cos(p.ry) * side * SEESAW_LONG, p.ry + (side > 0 ? Math.PI : 0), p.look, { ...pose, sitting: true, seat: 0, lap: true });
        continue;
      }
      if (p.doing === 'slide') {
        sliding(t, at);
        chars.draw(p.x + at.x, p.y + at.y, p.z + at.z, at.ry, p.look, { ...pose, sitting: at.sit, seat: at.sit ? 0 : undefined, recline: at.sit, stride: at.walk ? 0.7 : 0, phase: at.walk ? t * 7 : slow, wave: at.sit ? 1 : 0, lookAround: 0 });
        continue;
      }
      if (p.doing === 'row' || p.doing === 'ride') {
        // The rower faces the stern, and the guest there looks where they are going.
        rowing(t, at); const row = p.doing === 'row', v = row ? 0.0 : -0.92, k = p.look.scale;
        chars.draw(at.x + Math.sin(at.ry) * v, at.y + 0.29 - 0.45 * k, at.z + Math.cos(at.ry) * v, at.ry + (row ? Math.PI : 0), p.look, { ...pose, sitting: true, ...(row ? { row: stroke(t), lookAround: 0 } : { lap: true }) });
        continue;
      }
      if (p.doing === 'bathe' || p.doing === 'float') {
        // Somebody swimming an easy oval off the beach, or just treading water and looking about.
        const u = t * 0.21 + p.beat, r = p.doing === 'bathe' ? 3.2 : 0.35, x = p.x + r * Math.cos(u), z = p.z + r * 0.6 * Math.sin(u), swims = p.doing === 'bathe';
        chars.draw(x, p.y + 0.04 * Math.sin(t * 1.4 + p.beat), z, swims ? Math.atan2(-Math.sin(u), 0.6 * Math.cos(u)) : p.ry + 0.5 * Math.sin(u), p.look, { ...pose, phase: t * (swims ? 4 : 1.8) + p.beat, stride: swims ? 0.8 : 0.1, water: 'swim' });
        continue;
      }
      if (p.doing === 'volley') {
        volleyAt(t, this.ball); const k = p.index ?? 0, due = this.ball.to === k ? this.ball.u : 0, just = this.ball.from === k ? 1 - this.ball.u : 0, up = Math.max(0, due - 0.8) / 0.2, down = Math.max(0, just - 0.8) / 0.2, side = Math.sin(t * 0.9 + k * 2) * 0.25;
        chars.draw(p.x + side, p.y + 0.28 * Math.max(up, down), p.z, Math.atan2(this.ball.x - VOLLEY[k][0], this.ball.z - VOLLEY[k][1]), p.look, { ...pose, stride: 0.2, phase: t * 6 + k, reach: 0.25 + 0.75 * Math.max(up, down), wave: Math.max(up, down) > 0.4 ? 1 : 0, lookAround: 0 });
        continue;
      }
      if (p.doing === 'stroll') {
        // There and back, with a pause at each end to look at the view.
        const l = p.reach ?? 10, turn = l / 1.15 + 3.5, u = (t + p.beat * 9) % (turn * 2), k = Math.min(1, (u % turn) * 1.15 / l), back = u > turn, d = back ? l * (1 - k) : l * k, walking = k < 1;
        chars.draw(p.x + Math.sin(p.ry) * d, p.y, p.z + Math.cos(p.ry) * d, p.ry + (back ? Math.PI : 0), p.look, { ...pose, phase: walking ? t * 5.4 + p.beat : slow, stride: walking ? 0.55 : 0 });
        continue;
      }
      if (p.doing === 'picnic' || p.doing === 'dig' || p.doing === 'sun') {
        chars.draw(p.x, p.y + 0.01, p.z, p.ry, p.look, { ...pose, groundSit: true, picnicSnack: p.doing === 'picnic' || undefined, reach: p.doing === 'dig' ? 0.45 + 0.4 * Math.sin(t * 2.6 + p.beat) : undefined });
        continue;
      }
      if (p.doing === 'fish') { pose.sitting = pose.lap = true; pose.lookAround = 0.12 * Math.sin(t * 0.3 + p.beat); }
      if (p.doing === 'paint') pose.reach = 0.55 + 0.25 * Math.sin(t * 1.9 + p.beat);
      if (p.doing === 'kite') { pose.reach = 0.8 + 0.08 * Math.sin(t * 1.3); pose.lookAround = 0; ry += 0.12 * Math.sin(t * 0.43); }
      if (p.doing === 'sing') { pose.gesture = Math.sin(t * 0.9) > 0.3 ? 'clap' : undefined; pose.reach = 0.35 + 0.3 * Math.sin(t * 1.6); ry += 0.2 * Math.sin(t * 0.6); }
      if (p.doing === 'water' || p.doing === 'grill') { pose.gesture = 'pour'; ry += 0.3 * Math.sin(t * 0.4 + p.beat); }
      if (p.doing === 'tend') { pose.gesture = Math.sin(t * 0.3 + p.beat) > -0.5 ? 'inspect' : undefined; ry += 0.25 * Math.sin(t * 0.23 + p.beat); }
      if (p.doing === 'stand') pose.reach = 0.5 + 0.5 * Math.sin(t * 0.8 + p.beat);
      if (p.doing === 'play') {
        const phase = t * Math.PI * 3.2 + p.beat, bob = Math.cos(phase), o = this.pose3;
        chars.draw(p.x, p.y, p.z, ry, p.look, { ...pose, phase, gesture: 'strum' });
        o.position.set(p.x + 0.005 * Math.cos(ry) + 0.32 * Math.sin(ry), p.y + 0.975 + 0.015 * bob, p.z - 0.005 * Math.sin(ry) + 0.32 * Math.cos(ry));
        o.rotation.set(-0.34, ry, 0.2 + 0.023 * bob, 'YXZ'); o.scale.set(-1.16, 1.14, 1.05); o.updateMatrix();
        this.instruments!.setMatrixAt(playing++, o.matrix);
        continue;
      }
      if (p.doing === 'listen' && Math.sin(t * 0.21 + p.beat) > 0.1) pose.gesture = 'clap';
      if (p.doing === 'talk') { ry += 0.12 * Math.sin(t * 0.5 + p.beat); 
        // Whoever they are with: they take turns, and look at each other while they do.
        const o = p.mate ??= this.people.filter(q => q !== p && q.doing === 'talk' && Math.hypot(q.x - p.x, q.z - p.z) < 2.6).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0] ?? p;
        const pair = p.beat + o.beat, turn = Math.sin(t * 0.55 + pair) + 0.4 * Math.sin(t * 1.43 + pair * 2);
        if (o !== p) { pose.lookAround = 0; this.eyes.x = o.x; this.eyes.y = o.y + 1.35 * o.look.scale; this.eyes.z = o.z; pose.lookAt = this.eyes; if (p.beat < o.beat ? turn > 0.1 : turn < -0.1) pose.talk = 1; else pose.listen = true; if (Math.sin(t * 0.21 + pair) > 0.86) { pose.mood = 'happiness'; pose.moodK = 0.9; } }
      }
      if (p.doing === 'listen') pose.mood = 'happiness'; else if (p.doing === 'gaze') pose.mood = 'relaxation'; else if (p.doing === 'paint' || p.doing === 'fish') { pose.mood = 'concentration'; pose.moodK = 0.6; }
      if (p.rod !== undefined) {
        const m = this.rods.get(rodKey(p))!, o = this.pose3; pose.lap = true;
        o.position.set(p.x, p.y, p.z); o.rotation.set(0, ry, 0, 'YXZ'); o.scale.set(1, 1, 1); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix);
      }
      pose.seat = p.seat; pose.recline = p.recline;
      chars.draw(p.x, p.y, p.z, ry, p.look, pose);
    }
    for (const m of this.rods.values()) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; }
    if (this.instruments) { this.instruments.count = playing; this.instruments.visible = playing > 0; this.instruments.instanceMatrix.needsUpdate = true; }
  }
}
