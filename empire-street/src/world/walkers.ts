import { JOG, kitStep} from './kit-motion';
import type {Site} from './site';
import { ridgeHeight, ridgeSlope } from '../config/ridge';
import { type CharacterRenderer, type Look, type Pose, randomLook } from '../gfx/characters';

// Passers-by. They only stroll along the two pavements and are never customers, so they need
// no pathfinding: each keeps to a lane and is put back at the far end once out of sight.

/** Lanes along the shop-side pavement (clear of the lamp posts) and the park side across the road. */
const NEAR = [0.86, 1.48];
const FAR = [14.25, 14.8, 15.32];
/** How far from the player a walker may get before being recycled. */
const RANGE = 34;
function pavement(x:number,lane:number){
  const t=Math.min(1,Math.max(0,(x-620)/5));
  return lane+t*(lane<3?.22:1.05);
}

interface Walker {
  x: number;
  z: number;
  /** The lane this walker keeps to; z drifts off it to step around the player. */
  lane: number;
  dir: 1 | -1;
  speed: number;
  phase: number;
  /** Seconds left standing still (people stop to look around now and then). */
  rest: number;
  stride: number;
  look: Look;
  slot: number;
  browsing?: boolean;
  activity?: 'dog' | 'run' | 'shop';
  /** Kept off the street by the density; comes back in from the far end. */
  away?: boolean;
}

const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };

export class Walkers {
  private list: Walker[] = [];
  private centre?:number;
  /** 0..1: the share of passers-by out on the street (fewer late at night, and on low quality). */
  density = 1;
  phase: 'night' | 'morning' | 'day' = 'morning';
  wet = false;

  constructor(near = 4, far = 6, phase: Walkers['phase'] = 'morning', wet = false) {
    this.phase = phase;
    this.wet = wet;
    for (let i = 0; i < near + far; i++) {
      const lanes = i < near ? NEAR : FAR;
      const w: Walker = { slot: i, x: 0, z: lanes[i % lanes.length], lane: lanes[i % lanes.length], dir: 1, speed: 1, phase: Math.random() * 6, rest: 0, stride: 1, look: randomLook() };
      this.reset(w, 0, (Math.random() * 2 - 1) * RANGE);
      this.list.push(w);
    }
    // Keep both pavements populated even at reduced night / mobile density.
    this.list.sort((a,b)=>(a.slot<near?a.slot/near:(a.slot-near)/far)-(b.slot<near?b.slot/near:(b.slot-near)/far));
  }

  private reset(w: Walker, centre: number, offset?: number) {
    w.dir = Math.random() < 0.5 ? 1 : -1;
    w.speed = 1.15 + Math.random() * 0.75;
    w.look = randomLook();
    // Choose routines only at entry so clothes and companions never pop in mid-walk.
    w.activity = undefined;
    if (w.slot === 0 || w.slot === 5) {
      w.activity = 'dog';
      w.speed = 1.45;
    } else if (!this.wet && (w.slot === 4 || (this.phase === 'morning' && w.slot === 2))) {
      w.activity = 'run';
      w.speed = 3.15;
      Object.assign(w.look, { hat: 'cap', hatColor: w.look.shirt, shorts: true, skirt: 0, bag: 0, shoes: 0xffffff });
    } else if (this.phase !== 'night' && w.slot % 3 === 1) {
      w.activity = 'shop';
      w.look.bag = 0;
    }
    // Come in from the end they will walk away from.
    w.x = centre + (offset ?? -w.dir * (RANGE - Math.random() * 4));
    w.z = pavement(w.x,w.lane);
    w.browsing = false;
    w.rest = 0;
  }

  /** True when a passer-by who is out stands inside the box. */
  busy(x0: number, x1: number, z0: number, z1: number): boolean {
    const out = Math.round(this.list.length * this.density);
    for (let i = 0; i < out; i++) {
      const w = this.list[i];
      if (!w.away && w.x > x0 && w.x < x1 && w.z > z0 && w.z < z1) return true;
    }
    return false;
  }

  draw(chars: CharacterRenderer, dt: number, playerX: number, playerZ: number, shops:readonly Site[] = []) {
    // A new save position or long fast-travel jump would otherwise put
    // everyone at the two recycling boundaries for the first 20 seconds.
    if(this.centre===undefined||Math.abs(playerX-this.centre)>RANGE){
      for(const far of [false,true]){
        const group=this.list.filter(w=>(w.lane>3)===far);
        group.forEach((w,i)=>{
          const sign=i%2===0?1:-1;
          const radius=3.5+Math.floor(i/2)*8.5+Math.random()*3.5;
          this.reset(w,playerX,sign*(radius+(far?2:0)));
          w.away=false;
        });
      }
    }
    this.centre=playerX;
    // Walkers past the density cut are simply not out tonight; they keep their place for later.
    const out = Math.round(this.list.length * this.density);
    for (let i = out; i < this.list.length; i++) this.list[i].away = true;
    for (let i = 0; i < out; i++) {
      const w = this.list[i];
      if (w.away) { w.away = false; this.reset(w, playerX); }
      const prevX=w.x,prevZ=w.z;
      if (w.rest > 0) {
        w.rest -= dt;
      } else {
        w.x += w.dir * w.speed * dt;
        // Only pause on the window side of the pavement, clear of the
        // doorway, queue and purchase pad. Resume if the player approaches.
        if(w.lane<3 && !this.wet && w.activity!=='dog' && w.activity!=='run' && Math.random()<dt*.18){
          for(const shop of shops){
            const dx=w.x-shop.x0;
            if(shop.south||dx<1.5||dx>shop.width-1.5)continue;
            const [left,right]=shop.def.shell.door;
            if(dx>left-1.65&&dx<right+1.65)continue;
            if(shop.def.buy && Math.abs(dx-shop.def.buy.pad[0])<1.8)continue;
            w.rest=1.7+Math.random()*1.6;
            w.browsing=true;
            break;
          }
        }else if (w.activity !== 'run' && Math.random() < dt * 0.03) {
          w.rest = 1.5 + Math.random() * 3;
          w.browsing=false;
        }
      }
      if (Math.abs(w.x - playerX) > RANGE) this.reset(w, playerX);
      // Step around the player rather than through them.
      let aim = pavement(w.x,w.browsing && w.rest>0 ? NEAR[0] : w.lane);
      const ahead = (playerX - w.x) * w.dir;
      if (ahead > -0.9 && ahead < 2.6 && Math.abs(playerZ - aim) < 0.85) {
        const mid = pavement(w.x,w.lane < 3 ? 1.1 : 14.8);
        aim = mid + (playerZ >= mid ? -.66 : .66);
      }
      // The rear lane crosses bench seats and the curb lane crosses tree pits.
      // Blend into the gap between the two before reaching street furniture.
      if(w.lane>3&&w.x>=-80&&w.x<620){
        const tree=Math.abs(w.x-9*Math.round(w.x/9));
        const seat=Math.abs(w.x-14.2-24*Math.round((w.x-14.2)/24));
        if(aim<14.89)aim+=(14.89-aim)*Math.max(0,Math.min(1,(2.9-tree)/1.7));
        if(aim>14.69)aim-=(aim-14.69)*Math.max(0,Math.min(1,(4.4-seat)/1.5));
      }
      const dz = aim - w.z;
      w.z += dz * Math.min(1, dt * 3.5);
      if(w.browsing && Math.hypot(w.x-playerX,w.z-playerZ)<2)w.rest=0;
      const target = w.rest > 0 ? 0 : 1;
      w.stride += (target - w.stride) * Math.min(1, dt * 10);
      const travel=Math.min(dt*w.speed*1.5,Math.hypot(w.x-prevX,w.z-prevZ));
      w.phase+=travel*Math.PI/(kitStep(w.activity==='run'?JOG:0)*w.look.scale)+dt*(1-w.stride);
      pose.jogging = w.activity === 'run';
      pose.groceryBasket = w.activity === 'shop';
      pose.dog = w.activity === 'dog';
      pose.phase = w.phase;
      pose.stride = w.stride;
      pose.umbrella=this.wet;
      const turn=w.browsing?1-w.stride:0;
      const heading=Math.atan2(w.dir,Math.max(-.7,Math.min(.7,dz*.9)));
      pose.lookAround=.18*Math.sin(w.phase*.41)*turn;
      chars.draw(w.x,w.x>=620?-.12:ridgeHeight(w.x),w.z,heading+(w.dir*Math.PI-heading)*turn,w.look,pose);
    }
  }
}
