// People who are simply here: at café tables, in conversation, listening to a guitar. They are drawn
// near the player only, and more of them come out as the lamps are lit.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { randomLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { guitar } from '../gfx/garden-promenade';
import { wallMaterial } from './flock';

export type Doing = 'sit' | 'talk' | 'listen' | 'play' | 'browse' | 'sell' | 'tend' | 'water' | 'jump' | 'swim' | 'stand' | 'grill';
export interface Place { x: number; y: number; z: number; ry: number; doing: Doing; seat?: number; raised?: boolean }
interface Person extends Place { look: Look; from: number; beat: number }
const NEAR = 46;

export class Folk {
  readonly people: Person[];
  private instrument?: THREE.Mesh; private player?: Person;
  constructor(scene: THREE.Object3D, places: Place[], private most: number) {
    this.people = places.map((p, i) => ({ ...p, look: { ...randomLook(), bag: 0 }, beat: i * 1.7, from: p.doing === 'play' || p.doing === 'sell' ? 0 : ((i * 0.618034) % 1) }));
    this.player = this.people.find(p => p.doing === 'play');
    if (this.player) {
      const b = new Builder(); guitar(b);
      this.instrument = new THREE.Mesh(b.geometry(), wallMaterial); this.instrument.castShadow = true; this.instrument.scale.set(-1.16, 1.14, 1.05); scene.add(this.instrument);
    }
  }
  private near: { p: Person; d: number }[] = [];

  /** `evening` runs from 0 by day to 1 at night; rain sends most people home. */
  draw(chars: CharacterRenderer, t: number, x: number, z: number, evening: number, wet: boolean) {
    const share = wet ? 0.16 : 0.52 + 0.4 * evening;
    this.near.length = 0;
    for (const p of this.people) { const d = Math.hypot(p.x - x, p.z - z); if (d < NEAR && p.from < share) this.near.push({ p, d }); }
    this.near.sort((a, b) => a.d - b.d);
    if (this.instrument) this.instrument.visible = this.near.slice(0, this.most).some(q => q.p === this.player);
    for (const { p } of this.near.slice(0, this.most)) {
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
      if (p.doing === 'water' || p.doing === 'grill') { pose.gesture = 'pour'; ry += 0.3 * Math.sin(t * 0.4 + p.beat); }
      if (p.doing === 'tend') { pose.gesture = Math.sin(t * 0.3 + p.beat) > -0.5 ? 'inspect' : undefined; ry += 0.25 * Math.sin(t * 0.23 + p.beat); }
      if (p.doing === 'stand') pose.reach = 0.5 + 0.5 * Math.sin(t * 0.8 + p.beat);
      if (p.doing === 'play') {
        const phase = t * Math.PI * 3.2, bob = Math.cos(phase), m = this.instrument!;
        chars.draw(p.x, p.y, p.z, ry, p.look, { ...pose, phase, gesture: 'strum' });
        m.position.set(p.x + 0.005 * Math.cos(ry) + 0.32 * Math.sin(ry), p.y + 0.975 + 0.015 * bob, p.z - 0.005 * Math.sin(ry) + 0.32 * Math.cos(ry));
        m.rotation.set(-0.34, ry, 0.2 + 0.023 * bob, 'YXZ');
        continue;
      }
      if (p.doing === 'listen' && Math.sin(t * 0.21 + p.beat) > 0.1) pose.gesture = 'clap';
      if (p.doing === 'talk') { ry += 0.12 * Math.sin(t * 0.5 + p.beat); if (Math.sin(t * 0.33 + p.beat * 3) > 0.72) pose.wave = 1; }
      chars.draw(p.x, p.y + (p.seat ?? 0), p.z, ry, p.look, pose);
    }
  }
}
