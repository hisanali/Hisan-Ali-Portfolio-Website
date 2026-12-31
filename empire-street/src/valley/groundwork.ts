// The land, its streets and everything that stands on them: the longest part of opening the city. It is the
// same for everybody and needs nothing about the player, so it can begin while the start screen is showing,
// and it goes a piece at a time so that nothing on the page stands still meanwhile.

import type * as THREE from 'three';
import { sewParts } from '../gfx/characters';
import { fetchPressed, pressedReady } from '../gfx/cars/pack';
import { Ground } from './ground';
import { Network } from './network';
import { Paving } from './paving';
import { raiseScenery, type Scenery } from './scenery';
import { Terrain } from './terrain';
import { buildWater } from './water';

export interface Groundwork { net: Network; terrain: Terrain; land: THREE.Object3D[]; scenery: Scenery }

function* build(): Generator<void, Groundwork> {
  void fetchPressed().catch(() => { /* asked for again below */ });
  const net = new Network(); yield;
  const terrain = new Terrain(net, true); yield* terrain.bake();
  const paving = new Paving(net, terrain, true); yield* paving.build(); terrain.paving = paving;
  const ground = new Ground(net, terrain, true); yield* ground.build();
  const land = [ground.group, buildWater(terrain)]; yield;
  // The parked cars are among what stands there.
  let gone = false; fetchPressed().catch(() => { gone = true; }); while (!pressedReady() && !gone) yield;
  const scenery = yield* raiseScenery(net, terrain, Math.min(innerWidth, innerHeight) < 600);
  yield* sewParts();
  return { net, terrain, land, scenery };
}

/** About how many pieces there are, to tell how far along it is. */
const PIECES = 504;
/** Milliseconds of work between two breaths: little while a menu is in use, more once somebody is waiting. */
const IDLE = 10, BUSY = 28;

class Works {
  hurry = false; heard?: (share: number) => void;
  private stopped = false; private steps = 0; private readonly made = build();
  readonly done = this.work();
  stop() { this.stopped = true; }
  private breath() {
    // A message comes round sooner than a timer, but a picture has to fit in between now and then.
    return new Promise<void>(next => { if (this.hurry) { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); next(); }; c.port2.postMessage(0); } else setTimeout(next, 6); });
  }
  private async work(): Promise<Groundwork | undefined> {
    for (;;) {
      await this.breath();
      if (this.stopped) return undefined;
      for (const until = performance.now() + (this.hurry ? BUSY : IDLE); performance.now() < until;) {
        const piece = this.made.next(); this.steps++;
        if (piece.done) { this.heard?.(1); return piece.value; }
      }
      this.heard?.(Math.min(1, this.steps / PIECES));
    }
  }
}

let works: Works | undefined;
/** Begin quietly in the background. */
export function begin() { works ??= new Works(); void works.done.catch(() => { works = undefined; }); }
/** It won't be needed after all. */
export function abandon() { works?.stop(); works = undefined; }
/** Have it, finished: what has been started already, or all of it from here. */
export async function groundwork(heard?: (share: number) => void): Promise<Groundwork> {
  begin();
  const mine = works!; mine.heard = heard; mine.hurry = true;
  const ready = await mine.done; works = undefined;
  if (!ready) throw Error('The city was not finished');
  return ready;
}
