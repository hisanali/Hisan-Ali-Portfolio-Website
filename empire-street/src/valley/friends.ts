// Friends in the city: their figures, the names over their heads, a pointer at the edge of the
// picture when they are out of it, and their marks on the maps. Whoever knows where they are (an
// online room, or the walkers used for testing) only has to move the figures.

import * as THREE from 'three';
import type { CharacterRenderer } from '../gfx/characters';
import type { ItemPool } from '../gfx/items';
import type { Stage } from '../gfx/stage';
import { cast, OUTFITS } from '../online/avatar';
import { Player } from '../world/actors';
import { metres } from './map';
import type { Marker } from './marks';
import type { Network } from './network';

/** How far off a friend's figure is still drawn. */
const SEEN = 110;
export interface Friend { /** Shown in place of the distance, such as “on the train”. */ note?: string; /** On another floor of the shop the player is in. */ unseen?: boolean; id: string; name: string; color: string; actor: Player; tag: HTMLButtonElement; far: HTMLElement; nose: HTMLElement }

export class Friends {
  readonly list: Friend[] = [];
  private spot = new THREE.Vector3(); private shown = 0;
  constructor(private stage: Stage, private items: ItemPool, private layer: HTMLElement, private meet: (f: Friend) => void) {}

  add(id: string, name: string, color: string, look = 0): Friend {
    const actor = new Player(this.items); actor.openGround = true; actor.look = { ...cast[look % cast.length].look };
    const tag = document.createElement('button'), nose = document.createElement('i'), who = document.createElement('bdi'), far = document.createElement('small');
    tag.type = 'button'; tag.className = 'vl-friend'; tag.style.setProperty('--tint', color); tag.setAttribute('aria-label', `Show me the way to ${name}`);
    who.textContent = name; tag.append(nose, who, far); tag.hidden = true; this.layer.append(tag);
    const f: Friend = { id, name, color, actor, tag, far, nose };
    tag.onclick = () => this.meet(f);
    this.list.push(f); return f;
  }
  remove(id: string) { const i = this.list.findIndex(f => f.id === id); if (i < 0) return; this.list[i].tag.remove(); this.list.splice(i, 1); }
  find(id: string) { return this.list.find(f => f.id === id); }
  markers(): Marker[] { return this.list.map(f => ({ kind: 'friend', id: f.id, x: f.actor.x, z: f.actor.z, rot: f.actor.rot, color: f.color, label: f.name })); }

  /** The steering wheel and pedals are up, so the pointers keep off those as well. */
  wheel = false;
  /** Draw whoever is near and put every name where it belongs. `hush`: no names, as during a flight. */
  draw(chars: CharacterRenderer, dt: number, me: { x: number; z: number }, hush: boolean) {
    const { stage } = this, w = stage.width, h = stage.height, cos = Math.cos(stage.yaw), sin = Math.sin(stage.yaw), small = w < 760 || h < 500;
    // The edge pointers keep clear of the menu, the till and the driving buttons.
    const box = h < 500 ? { l: 60, r: w - 290, t: 128, b: h - 26 } : small ? { l: 58, r: w - 112, t: 178, b: h - 190 } : { l: 70, r: w - 90, t: 186, b: h - 216 };
    if (this.wheel) { if (h < 500) box.l = 240; else box.b -= w >= 700 && h >= 600 ? 120 : 50; }
    const taken: number[] = []; this.shown = 0;
    for (const f of this.list) {
      const a = f.actor, dx = a.x - me.x, dz = a.z - me.z, d = Math.hypot(dx, dz);
      if (d < SEEN && !hush && !a.aboard && !f.unseen) a.draw(chars, dt);
      if (hush) { f.tag.hidden = true; continue; }
      f.tag.hidden = false; this.shown++;
      const p = this.spot.set(a.x, a.y + (a.sitting ? 1.6 : 2), a.z).project(stage.camera), sx = (p.x + 1) / 2 * w, sy = (1 - p.y) / 2 * h;
      // A name that would lie under the place label, the directions or the menu becomes a pointer too.
      const inside = p.z > 0 && p.z < 1 && sx > 24 && sx < w - 24 && sy < h - 20 && sy > box.t && (sx < box.r || sy < (h < 500 ? h - 180 : box.b));
      let x = sx, y = sy;
      if (!inside) {
        const right = dx * cos - dz * sin, down = (dx * sin + dz * cos) * (stage.chase ? 1 : Math.sin(stage.pitch)), mx = (box.l + box.r) / 2, my = (box.t + box.b) / 2;
        const k = Math.min((box.r - box.l) / 2 / Math.max(1e-3, Math.abs(right)), (box.b - box.t) / 2 / Math.max(1e-3, Math.abs(down)));
        x = mx + right * k; y = my + down * k;
        for (let i = 0; i < taken.length; i += 2) if (Math.abs(taken[i] - x) < 90 && Math.abs(taken[i + 1] - y) < 30) y = taken[i + 1] + (y > my ? -31 : 31);
        taken.push(x, y);
        f.nose.style.transform = `rotate(${Math.atan2(down, right)}rad)`;
      }
      f.tag.classList.toggle('off', !inside);
      f.tag.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${inside ? '-100%' : '-50%'})`;
      const text = f.note ?? (d > 18 ? metres(d) : ''); if (f.far.textContent !== text) f.far.textContent = text;
    }
  }
}

/** Three friends who stroll about the city by themselves, for trying all this out without a room. */
export class Strollers {
  private ways: { f: Friend; line: number[]; i: number; rest: number; seed: number }[] = [];
  constructor(friends: Friends, private net: Network, private ground: (x: number, z: number) => number, x: number, z: number) {
    const paint = Object.values(OUTFITS);
    [['Robin', 24, 9], ['Sky', -70, 58], ['Juno', 130, -90]].forEach(([name, dx, dz], i) => {
      const f = friends.add(`stroller-${i}`, name as string, [paint[0].color, '#c2553f', paint[3].color][i], 1 + i * 3), at = net.nearest(x + (dx as number), z + (dz as number), false)!, q = net.frame(at.edge, at.s, (at.edge.foot ? 0 : at.edge.hw + 1.1));
      Object.assign(f.actor, { x: q.x, z: q.z, y: ground(q.x, q.z) }); this.ways.push({ f, line: [], i: 0, rest: i * 2, seed: 7 + i * 31 });
    });
  }
  update(dt: number) {
    const nodes = [...this.net.junctions.values()];
    for (const w of this.ways) {
      const a = w.f.actor;
      if (w.rest > 0) { w.rest -= dt; a.animate(dt, 0, 1); continue; }
      if (w.i >= w.line.length / 3) {
        w.seed = (w.seed * 1103515245 + 12345) % 2147483648;
        const near = nodes.filter(n => { const d = Math.hypot(n.x - a.x, n.z - a.z); return d > 25 && d < 190; }), to = near[w.seed % near.length];
        w.line = to ? this.net.route(a.x, a.z, to.x, to.z, false)?.line ?? [] : []; w.i = 0; w.rest = 1.5; continue;
      }
      const tx = w.line[w.i * 3], tz = w.line[w.i * 3 + 2], dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz), step = 1.9 * dt;
      if (d < Math.max(0.3, step)) { w.i++; continue; }
      a.x += dx / d * step; a.z += dz / d * step; a.y = this.ground(a.x, a.z);
      const turn = Math.atan2(dx, dz) - a.rot; a.rot += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 8);
      a.animate(dt, 1, 1.9);
    }
  }
}
