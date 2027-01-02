import type { Seats } from '../gfx/car-seats';
import { mindOf, type Feeling } from '../gfx/mood';
import type { DeedName } from '../gfx/people/deeds';
import {kitStep} from './kit-motion';
import type { Paired } from './together';
import {inFlat} from '../config/east';
import { restExit, type RestSpot } from '../config/rest';
import type { BorrowedKite } from '../config/kites';
import { seatedInGarden, swingAngle } from './garden-life';
import * as THREE from 'three';
import type { WaterPose } from './swimming';
import { ECON, playerCarry, playerSpeed } from '../config/economy';
import type { ItemKind } from '../config/types';
import type { CharacterRenderer, Look, Pose } from '../gfx/characters';
import { AXLES, WHEEL_HEIGHT } from '../gfx/bicycle';
import { heldAt, PLAYER_LOOK, SERVING, TRAY_TABLE_Y } from '../gfx/characters';
import { CarryStack, ItemPool, layOf, type Lay } from '../gfx/items';
import type { Input } from '../core/input';
import { type AABB, type NavGrid, resolveCircle } from './nav';

/**
 * Turn towards a heading the way a body does: gathering speed, then settling, with no overshoot.
 * `spin` is the speed of the turn, carried from one step to the next; the result does not depend on their length.
 */
export function turnBody(who: { rot: number; spin: number }, to: number, quick: number, dt: number) {
  const x = Math.atan2(Math.sin(who.rot - to), Math.cos(who.rot - to)), fade = Math.exp(-quick * dt), push = (who.spin + quick * x) * dt;
  who.rot += (x + push) * fade - x; who.spin = (who.spin - quick * push) * fade;
}

export function angleLerp(a: number, b: number, k: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * Math.min(1, k);
}

const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };
const tmp = new THREE.Vector3();
const hub = { x: 0, z: 0 };

/** Anything that walks: customers, staff and the player share this. */
type StandingPose = { x: number; y: number; z: number; rot: number; stride: number };

export class Actor {
  umbrella=false;
  cabin?: {x:number;y:number;z:number};
  together?: Paired;
  x = 0;
  z = 0;
  y = 0;
  rot = 0;
  speed = 2.5;
  phase = Math.random() * 6;
  stride = 0;
  runBlend = 0;
  bagSwing=0;
  spin = 0;
  turnLean=0;
  strapGrip=1;
  /** What they feel about what is happening, whether they are speaking, and to whom. */
  feeling?: Feeling; moodK = 1; talk = 0; listen = false; lookAt?: { x: number; y: number; z: number };
  hop = 0;
  /** Seconds left of holding a hand out to take or give something. */
  reachTime = 0;
  protected reachAngle = 0;
  shopExit?: StandingPose;
  trainExit?: StandingPose;
  boatExit?: StandingPose;
  boatGrip?: THREE.Vector3;
  boatSide = 0;
  rowPull = 0;
  sitting = false;
  /** How high the seat is above `y`, when somebody has measured it. */
  seatHigh?: number;
  gymTowel = false;
  mealTray = false;
  groceryBasket = false;
  picnicBag = false;
  kite?: BorrowedKite;
  kiteHand?: THREE.Vector3;
  kiteLanding?: { kite: BorrowedKite; until: number };
  wiping = false;
  /** Running on the spot (a treadmill). */
  jog = false;
  waterPose?: WaterPose;
  seatIndex=0;
  /** Getting in or out of a vehicle, or astride a scooter. */
  sitIn?:{k:number;side:number;/** Moving over to the next seat, 0..1. */over?:number;/** Leaning out to one side for the door. */lean?:number};
  /** Both hands are wanted for a door, and whatever was in them is put away. */
  handsBusy=false;
  /** The rucksack has been taken off. */
  bagOff=false;
  grip?:{side:number;x:number;y:number;z:number;k:number}[];
  astride=false;
  /** The hand being waved. */
  wave?: 1 | -1;
  seatSlope=0;
  /** Nose-up angle of the car, on a hilly map only. */
  seatPitch?:number;
  /** Set on a map where high ground is not an upper floor. */
  openGround=false;
  wheelAngle=0;
  seatForward=0;
  carSeat?: 'driver' | 'guest';
  /** The seats of the car they are in, when its windows can be seen through. */
  carRoom?: Seats;
  /** Seen through their own eyes: everything but the head. */
  unseen = false;
  restSpot?: RestSpot;
  /** In a seat on a holiday flight: out of sight until the aircraft lands. */
  aboard = false;
  get onShopFloor() { return !!this.shopExit || !this.openGround && (!inFlat(this) && this.x >= 0 && this.y >= 3.75 && !this.carSeat); }
  get unavailable() { return !!(this.onShopFloor || this.trainExit || this.boatExit || this.passenger || this.carSeat || this.waterPose || this.restSpot || this.aboard); }
  passenger = false;
  rearOccupied = false;
  cycling = false;
  pedal = 0;
  wheel = 0;
  brakeLight = 0;
  steer = 0;
  bank = 0;

  /** What the hands are at, how far along, and where that work really is (see `Pose.deedAt`). */
  deed?: DeedName;
  deedK?: number;
  deedAt?: readonly [number, number, number];
  readonly deedAt0: [number, number, number] = [0, 0, 0];
  /** How many of the things carried are in that hand rather than on the pile. */
  inHand = 0;
  curling = false;
  /** Asleep on a bed: drawn flat on the back. */
  lying = false;
  stack: CarryStack;
  private path: number[] = [];
  private pathIdx = 0;
  arrived = true;
  /** Facing to settle into after arriving (optional). */
  faceAfter: number | null = null;

  constructor(pool: ItemPool, public look: Look) {
    this.stack = new CarryStack(pool);
  }

  rollBicycle(dt: number, distance: number, turn: number, effort: number) {
    if (dt <= 0) return;
    const speed = distance / dt;
    const scale = this.look.scale;
    this.wheel = (this.wheel + distance / (WHEEL_HEIGHT * scale)) % (2 * Math.PI);
    this.pedal = (this.pedal + distance * 1.5 * effort / scale) % (2 * Math.PI);
    // The wheel points into the curve. The faster the bicycle travels, the more it banks.
    const yawRate = turn / dt;
    const steer = THREE.MathUtils.clamp(Math.atan2(yawRate * Math.sign(speed) * 0.94 * scale, Math.max(1, Math.abs(speed))), -0.36, 0.36);
    const bank = THREE.MathUtils.clamp(-yawRate * speed * 0.012, -0.17, 0.17);
    this.steer = THREE.MathUtils.damp(this.steer, steer, 11, dt);
    this.bank = THREE.MathUtils.damp(this.bank, bank, 8, dt);
  }

  goTo(nav: NavGrid, x: number, z: number) {
    this.followPath(nav.findPath(this.x, this.z, x, z));
  }

  followPath(waypoints: number[]) {
    this.path = waypoints;
    this.pathIdx = 0;
    this.arrived = false;
    this.sitting = false;
  }

  /** More points to visit after the present path. */
  andThen(waypoints: number[]) { this.path = [...this.path, ...waypoints]; this.arrived = false; }

  goStraight(x: number, z: number) {
    this.path = [x, z];
    this.pathIdx = 0;
    this.arrived = false;
  }

  stop() { this.path = []; this.arrived = true; }

  reachToward(x: number, z: number, delay = 0) {
    this.reachAngle = Math.atan2(x - this.x, z - this.z);
    this.reachTime = 0.5 + delay;
  }

  /** Advance along the current path. */
  step(dt: number) {
    const fromX=this.x,fromZ=this.z;
    let moving = false;
    if (!this.arrived) {
      let budget = this.speed * dt;
      while (budget > 0 && this.pathIdx < this.path.length) {
        const tx = this.path[this.pathIdx];
        const tz = this.path[this.pathIdx + 1];
        const dx = tx - this.x;
        const dz = tz - this.z;
        const d = Math.hypot(dx, dz);
        if (d <= budget) {
          this.x = tx;
          this.z = tz;
          budget -= d;
          this.pathIdx += 2;
        } else {
          this.x += (dx / d) * budget;
          this.z += (dz / d) * budget;
          this.rot = angleLerp(this.rot, Math.atan2(dx, dz), dt * 12);
          budget = 0;
          moving = true;
        }
      }
      if (this.pathIdx >= this.path.length) this.arrived = true;
    }
    const facing = this.reachTime > 0 ? this.reachAngle : this.faceAfter;
    if (this.arrived && facing !== null) this.rot = angleLerp(this.rot, facing, dt * 12);
    this.animateTravel(dt,moving||this.jog?1:0,Math.hypot(this.x-fromX,this.z-fromZ));
  }

  animateTravel(dt:number,target:number,distance:number){
    const phase=this.phase;
    this.animate(dt,target,this.speed);
    const speed=distance/Math.max(.001,dt);
    this.runBlend=THREE.MathUtils.damp(this.runBlend,THREE.MathUtils.smoothstep(speed,2.15,4.55),10,dt);
    this.phase=phase+Math.PI*Math.min(distance,dt*8)/(kitStep(this.runBlend)*this.look.scale)+dt*(1-this.stride);
  }

  animate(dt: number, target: number, speed: number) {
    this.stride += (target - this.stride) * (1-Math.exp(-dt*12));
    this.phase += dt * (4.2 + speed * 1.9) * (0.25 + this.stride);
    this.hop = Math.max(0, this.hop - dt * 4);
    this.reachTime = Math.max(0, this.reachTime - dt);
  }

  /** Walking or standing with both hands free for what is carried. */
  private get free() { return !this.handsBusy && this.stack.real && this.stack.count > 0 && !this.sitting && !this.lying && !this.cycling && !this.passenger && !this.carSeat && !this.groceryBasket && !this.umbrella && !this.waterPose; }
  /** Several small things go on a serving tray. */
  get onTray() { return this.free && this.stack.way === 'tray' && (this.mealTray || this.stack.count > 1); }

  stackBase(out: THREE.Vector3): THREE.Vector3 {
    const s = this.look.scale;
    // Level with the hands; a seated customer's food sits on the table instead.
    const tray = this.onTray;
    if (this.mealTray && this.sitting) return out.set(this.x + Math.sin(this.rot) * 0.68, TRAY_TABLE_Y, this.z + Math.cos(this.rot) * 0.68);
    if (this.passenger) return out.set(this.x, this.y + 0.81*s, this.z);
    if (this.cycling && this.rearOccupied) return out.set(this.x + Math.sin(this.rot)*.50*s, this.y+.94*s, this.z + Math.cos(this.rot)*.50*s);
    if (this.cycling) return out.set(this.x - Math.sin(this.rot)*0.43*s, this.y + 0.64*s, this.z - Math.cos(this.rot)*0.43*s);
    const { up, front } = heldAt(tray ? { mealTray: SERVING } : this, this.stack.real ? undefined : this.stack.items[0]?.kind);
    return out.set(this.x + Math.sin(this.rot) * front * s, this.y + up * s, this.z + Math.cos(this.rot) * front * s);
  }

  /** Where a newly received item should land (top of the carried stack). */
  stackTop(out: THREE.Vector3): THREE.Vector3 {
    this.stackBase(out);
    return this.groceryBasket ? out : this.stack.top(out.x, out.y, out.z, out);
  }

  restAt(spot: RestSpot | undefined) {
    const old = this.restSpot;
    this.cabin = undefined;
    this.restSpot = spot;
    this.lying = spot?.kind === 'bed';
    this.sitting = !!spot && !this.lying && spot.kind !== 'portrait';
    this.seatHigh = spot?.seat;
    if (spot) {
      this.x = spot.x; this.y = spot.y; this.z = spot.z; this.rot = spot.rot;
      this.stride = this.hop = 0;
      this.cycling = false;
    } else if (old) {
      Object.assign(this,restExit(old));
    }
  }

  draw(chars: CharacterRenderer, dt: number, visible = true) {
    let held: Lay = 'pile'; const main = (mindOf(this.look)?.seed ?? 0) > .88 ? 1 : -1;
    // Closed fleet cabs have opaque glazing. Keep both occupants inside.
    const drawn = visible && !this.aboard && !(this.carSeat && this.seatForward > 0 && !this.carRoom);
    if (drawn) {
      const atPicnic = this.restSpot?.kind === 'picnic';
      if (this.restSpot?.kind === 'portrait') this.phase += dt * 2.1;
      pose.wave = this.restSpot?.kind === 'portrait' ? -Math.sign(this.restSpot.rot) : this.wave;
      if (atPicnic || this.restSpot?.kind === 'dining' || (this.sitting && this.onShopFloor)) this.phase += dt*1.55;
      pose.groundSit = pose.picnicSnack = atPicnic || undefined;
      pose.picnicBag = (this.picnicBag && !this.unavailable && !this.cycling && !this.sitting) || undefined;
      pose.umbrella=!this.carSeat && this.umbrella;
      pose.phase = this.phase;
      pose.mood = this.feeling; pose.moodK = this.moodK; pose.talk = this.talk || undefined; pose.listen = this.listen || undefined; pose.lookAt = this.lookAt;
      pose.water = this.waterPose;
      pose.carSeat = this.astride ? undefined : this.carSeat;
      pose.riding = this.astride && !!this.carSeat || undefined;
      pose.sitIn = this.sitIn; pose.bagOff = this.bagOff; pose.handsBusy = this.handsBusy || undefined; pose.grip = this.grip;
      pose.unseen=this.unseen&&!!this.carSeat; pose.carSlot=this.seatIndex; pose.carRoom=this.carSeat||this.sitIn?this.carRoom:undefined;
      pose.carSlope=this.seatSlope;
      pose.carPitch=this.seatPitch;
      pose.wheelAngle=this.wheelAngle;
      pose.passenger = this.passenger || undefined;
      pose.wheel = this.cycling ? this.wheel : undefined;
      pose.steer = this.cycling ? this.steer : undefined;
      pose.bank = this.cycling || this.passenger ? this.bank : undefined;
      pose.brakeLight = this.cycling && this.brakeLight > .01 ? this.brakeLight : undefined;
      pose.pedal = this.cycling ? this.pedal : undefined;
      pose.groceryBasket = !this.carSeat && this.groceryBasket || undefined;
      pose.gymTowel = this.gymTowel || undefined;
      pose.mealTray = this.mealTray || undefined;
      pose.curling = this.curling || undefined;
      pose.wiping = this.wiping && !this.deed || undefined;
      pose.deed = this.deed; pose.deedK = this.deedK; pose.deedAt = this.deed && this.deedAt;
      pose.stride = this.stride;
      pose.run = this.look.kit ? this.runBlend : this.runBlend * this.stride;
      pose.bagSwing=this.bagSwing;
      pose.turnLean=this.turnLean;
      pose.strapGrip=this.strapGrip;
      pose.carrying = !this.carSeat && !this.handsBusy && (this.groceryBasket || this.stack.count > 0);
      pose.reach = this.reachTime > 0 && this.reachTime < 0.5 ? Math.sin(this.reachTime * Math.PI * 2) : undefined;
      // One small thing is in one hand, several stand on a tray, and bags hang from their handles.
      const alone = this.free && !this.mealTray ? this.stack.alone : undefined, bags = this.free && alone === undefined && this.stack.way === 'bags';
      if (this.stack.real && this.mealTray || this.onTray) pose.mealTray = SERVING;
      else if (alone !== undefined || bags) {
        pose.carrying = false;
        if (!this.deed) { pose.deed = bags ? this.stack.count > 1 ? 'bags' : 'bag' : alone! > 0 ? 'bring' : alone! < 0 ? 'show' : 'offer'; pose.deedK = alone! > 0 ? alone : 0; pose.deedAt = undefined; }
      }
      if (this.stack.real) {
        held = layOf(pose);
        pose.goods = chars.recording && !this.handsBusy && this.stack.count && !this.trainExit && !this.boatExit && !this.carSeat && !this.waterPose && !this.restSpot ? this.stack.items.slice(0, Math.min(12, this.stack.count - (this.deed ? this.inHand : 0))).map(i => i.kind) : undefined;
      }
      if (this.kiteLanding && Date.now() >= this.kiteLanding.until) this.kiteLanding = undefined;
      const holdingReel = !!(this.kite || this.kiteLanding);
      if (holdingReel) {
        pose.reach = 0.78 + 0.07 * Math.sin(this.phase);
        this.kiteHand ??= new THREE.Vector3();
      }
      pose.heldItem = this.stack.real || this.handsBusy ? undefined : chars.recording || this.stack.items[0]?.kind==="burger" ? this.stack.items[this.groceryBasket ? this.stack.count - 1 : 0]?.kind : undefined;
      pose.sitting = this.sitting && !this.lying;
      pose.seat = pose.sitting && !atPicnic ? this.seatHigh : undefined;
      pose.recline = pose.seat !== undefined && !!this.restSpot?.recline || undefined;
      pose.lying = this.lying;
      pose.lap = this.restSpot?.kind === 'fishing' || this.restSpot?.kind === 'lake' || !!this.cabin || !!this.trainExit || this.restSpot?.kind === 'toilet';
      pose.settled = pose.sitting && (this.restSpot?.kind === 'beach' || this.restSpot?.kind === 'ridge' || this.restSpot?.kind === 'living') || undefined;
      pose.row = this.boatExit ? this.rowPull : undefined;
      pose.rowSide = this.boatSide;
      pose.hop = this.hop;
      const t = this.together;
      pose.hug = t?.hug && t.k > .001 ? t.hug : undefined;
      pose.link = t?.kind === 'hands' && t.k > .001 ? t.side : 0;
      if (pose.link) { pose.deedAt = t!.meet; pose.deedK = t!.swing; }
      if (t) { pose.stride = Math.max(this.stride, t.stride); pose.phase = this.phase + t.step; if (t.k > .3) pose.mood ??= 'happiness'; }

      const swing = this.sitting ? seatedInGarden(this.x,this.z)?.swing : undefined;
      const angle = swing === undefined ? 0 : swingAngle(swing);
      chars.draw(
        (this.cabin?.x ?? this.together?.x ?? this.x),
        (this.cabin?.y ?? this.y) + (atPicnic ? .01 : 0) + 2.25*(1-Math.cos(angle)),
        (this.cabin?.z ?? this.together?.z ?? this.z) - 2.25*Math.sin(angle),
        this.together?.rot ?? this.rot, this.look, pose,
        holdingReel ? this.kiteHand : this.boatSide === 1 ? this.boatGrip : held === 'hand' || held === 'bags' ? this.stack.hands[main > 0 ? 0 : 1] : undefined,
        this.boatSide === -1 ? this.boatGrip : held === 'hand' || held === 'bags' ? this.stack.hands[main > 0 ? 1 : 0] : undefined,
      );
    }
    this.stackBase(tmp);
    if (drawn && chars.elbows) { const { on, off } = chars.aside, a = this.rot; tmp.x += on * Math.sin(a) + off * Math.cos(a); tmp.z += on * Math.cos(a) - off * Math.sin(a); }
    if (held === 'tray') this.stack.hands[0].copy(tmp);
    this.stack.update(dt, tmp.x, tmp.y, tmp.z, this.rot, visible && !this.aboard && !this.trainExit && !this.boatExit && !this.carSeat && !this.waterPose && !this.restSpot, this.groceryBasket, this.deed ? this.inHand : 0, held);
  }

  give(product: string, kind: ItemKind, from: THREE.Vector3) {
    this.stack.push(product, kind, from.x, from.y, from.z);
  }
}

export class Player extends Actor {
  vx = 0;
  vz = 0;
  transferTimer = 0;
  bikeSelected = false;
  braking = false;
  private brakeHold = 0;
  private stepDist = 0;
  private swingSpeed=0;
  onStep: (() => void) | null = null;
  /** Keeps the player on walkable ground, on maps that check more than boxes. */
  constrain?: (p: Player) => void;

  constructor(pool: ItemPool) {
    super(pool, {...PLAYER_LOOK,kit:true});
  }

  capacity(level: number) { return playerCarry(level); }

  /** In the new city everybody walks at a person's real pace, whoever they chose to be, and runs when asked to. */
  strolls = false;
  /** How fast somebody on foot goes with the stick all the way over. Faster shoes make a runner quicker, and a walker only a little. */
  footPace(speedLevel: number, sprint = false) {
    const walking=playerSpeed(speedLevel),quicker=walking/playerSpeed(0);
    if(this.strolls)return sprint?4.8*quicker:Math.min(1.75,1.55+.45*(quicker-1));
    return this.look.kit ? (sprint?4.8:2.02)*quicker : walking*(sprint?1.65:1);
  }

  move(dt: number, input: Pick<Input,'x'|'y'|'sprinting'>&Partial<Input>, speedLevel: number, obstacles: AABB[], yaw = 0, roadVehicles: AABB[] = [], riding = false, bikeScale = 1) {
    this.cycling = !this.passenger && this.bikeSelected && riding;
    if (!this.cycling) {
      this.bikeTurn=0;
      this.brakeHold = 0;
      this.updateBrakeLight(dt, false);
    }
    if (this.passenger) return;
    const walking=playerSpeed(speedLevel);
    const sprint=!this.cycling && input.sprinting;
    const footSpeed=this.footPace(speedLevel,sprint);
    const max=this.cycling ? Math.min(16,walking*2.8)*bikeScale : footSpeed;
    if(this.cycling)this.runBlend=0;
    // "Up" on the stick walks into the screen whichever way the camera is turned.
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const tx = (input.x * cos - input.y * sin) * max;
    const tz = (-input.x * sin - input.y * cos) * max;
    if (this.cycling) {
      this.ride(dt, tx, tz, max, obstacles, roadVehicles, input as Input);
      return;
    }
    // Snappy acceleration, slightly softer stop: feels responsive under a thumb.
    const accel = (tx !== 0 || tz !== 0) ? 16 : 13;
    const beforeX=this.x,beforeZ=this.z,heading=this.rot;
    const k = 1-Math.exp(-dt*accel);
    this.vx += (tx - this.vx) * k;
    this.vz += (tz - this.vz) * k;
    const sp = Math.hypot(this.vx, this.vz);

    if (sp > 0.05) {
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      resolveCircle(this, 0.38, obstacles);
      resolveCircle(this, 0.38, roadVehicles);
      this.constrain?.(this);
      if (sp > 0.6) turnBody(this, Math.atan2(this.vx, this.vz), 22, dt);

    } else {
      this.vx = 0;
      this.vz = 0;
      if (this.reachTime > 0) turnBody(this, this.reachAngle, 22, dt); else this.spin = 0;
    }
    this.speed = max;
    const travelled=Math.hypot(this.x-beforeX,this.z-beforeZ);
    const motion=Math.min(1,travelled/Math.max(.0001,dt*max));
    // Drive the gait by displacement, including partial movement along walls.
    // Keep idle breathing separate from the rapid leg cycle.
    const phase=this.phase;
    this.animate(dt,motion,Math.min(4.2,max));
    if(this.look.kit||this.strolls||this.look.portrait!==undefined){
      const speed=travelled/Math.max(dt,.0001);
      this.runBlend=THREE.MathUtils.damp(this.runBlend,THREE.MathUtils.smoothstep(speed,2.15,4.55),14,dt);
      this.strapGrip=THREE.MathUtils.damp(this.strapGrip,motion>.3?0:1,motion>.3?3:2.4,dt);
      const step=kitStep(this.runBlend)*this.look.scale;
      this.phase=phase+Math.PI*Math.min(travelled,max*dt)/step+dt*(1-this.stride);
      if(motion>.02&&Math.floor(phase/Math.PI)!==Math.floor(this.phase/Math.PI))this.onStep?.();
      const yawRate=Math.sin(this.rot-heading)/Math.max(dt,.001);
      this.turnLean=THREE.MathUtils.damp(this.turnLean,THREE.MathUtils.clamp(-yawRate*.03,-.18,.18)*motion,9,dt);
      // Damped pendulum driven by the shoulder, substepped for slow devices.
      const target=this.stride*(.12+.15*this.runBlend)*Math.sin(this.phase);
      const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps;
      for(let i=0;i<steps;i++){
        this.swingSpeed+=((target-this.bagSwing)*112-13*this.swingSpeed)*h;
        this.bagSwing+=this.swingSpeed*h;
      }
      return;
    }
    this.runBlend=THREE.MathUtils.damp(this.runBlend,sprint?motion:0,14,dt);
    const stepLength=1.23+.32*this.runBlend;
    this.phase=phase+Math.min(travelled*Math.PI/stepLength,dt*(12+4*this.runBlend))+dt*(1-this.stride);
    this.stepDist+=travelled;
    if(this.stepDist>=stepLength){this.stepDist%=stepLength;this.onStep?.();}
  }

  private bikeTurn=0;
  private ride(dt: number, tx: number, tz: number, max: number, obstacles: AABB[], roadVehicles: AABB[], input:Input) {
    const inputSpeed = Math.hypot(tx, tz);
    const speed = Math.hypot(this.vx, this.vz);
    const oldHeading = this.rot;
    const signed=this.vx*Math.sin(oldHeading)+this.vz*Math.cos(oldHeading);
    const keyboard=input.bikeSteering||input.reversing;
    const backing=input.reversing||(keyboard&&input.y<0);
    const brake=input.braking;
    const pedaling = keyboard ? input.y>0 : inputSpeed > 0.05;
    let target = 0;
    // Steering is relative to the front wheel. Camera lag must never feed
    // back into the handlebars when the rider releases a turn.
    this.bikeTurn=keyboard ? THREE.MathUtils.damp(this.bikeTurn,Math.sign(input.x),input.x?10:22,dt) : 0;
    if(keyboard){
      this.rot-=Math.sign(signed)*Math.min(1,speed/.65)*this.bikeTurn*(2.32-1.04*Math.min(1,speed/max))*dt;
      if(backing)target=-Math.min(max*.35,2.9);
      else if(pedaling)target=max;
    }else if (pedaling) {
      const desired = Math.atan2(tx, tz);
      const delta = Math.atan2(Math.sin(desired - this.rot), Math.cos(desired - this.rot));
      // Tight manoeuvres at walking pace, broader arcs at speed. Opposite input brakes into a U-turn.
      const maxTurn = (5.8 - 3.5 * Math.min(1, speed / max)) * dt;
      this.rot += THREE.MathUtils.clamp(delta, -maxTurn, maxTurn);
      target = inputSpeed * (0.20 + 0.80 * Math.max(0, Math.cos(delta)));
    }
    if(brake||signed*target<0)target=0;
    const rate = brake || (target===0 && (backing||pedaling)) ? 21 : backing||!pedaling ? 5.5 : target < speed ? 14 : 10.5;
    const next = signed + THREE.MathUtils.clamp(target - signed, -rate * dt, rate * dt);
    const startX = this.x, startZ = this.z;
    const dx = Math.sin(this.rot), dz = Math.cos(this.rot);
    this.x += dx * next * dt;
    this.z += dz * next * dt;
    resolveCircle(this, .38, obstacles);
    if (roadVehicles.length) {
      // Keep the tyres, including their overhang in a turn, clear of car bodywork.
      let hitCar = false;
      for (const axle of AXLES) {
        const offset = axle * this.look.scale;
        hub.x = this.x + dx * offset;
        hub.z = this.z + dz * offset;
        if (resolveCircle(hub, .32, roadVehicles)) {
          hitCar = true;
          this.x = hub.x - dx * offset;
          this.z = hub.z - dz * offset;
        }
      }
      if (hitCar) resolveCircle(this, .38, obstacles);
    }
    this.constrain?.(this);
    const distance = THREE.MathUtils.clamp((this.x-startX)*dx+(this.z-startZ)*dz,Math.min(0,next*dt),Math.max(0,next*dt));
    const velocity = dt > 0 ? distance / dt : 0;
    const actual=Math.abs(velocity);
    this.vx = velocity * dx;
    this.vz = velocity * dz;
    // Sense actual deceleration, including slowing at an obstruction. Hold through the last part of a stop.
    if (speed > .75 && speed - actual > 2.5 * dt) this.brakeHold = .55;
    else if (actual > .75 && actual - speed > 1.5 * dt) this.brakeHold = 0;
    else this.brakeHold = Math.max(0, this.brakeHold - dt);
    this.updateBrakeLight(dt, this.brakeHold > 0);
    const effort = backing && distance<0 ? 1 : pedaling && target >= speed - .12 ? 1 : 0;
    this.rollBicycle(dt, distance, this.rot - oldHeading, effort);
    this.rot = Math.atan2(Math.sin(this.rot), Math.cos(this.rot));
    this.speed = max;
    this.animate(dt, effort * Math.min(1, actual / max), max);
  }

  updateBrakeLight(dt: number, applied: boolean) {
    this.braking = this.cycling && !this.passenger && applied;
    if (!this.cycling || this.passenger) this.brakeLight = 0;
    else this.brakeLight = THREE.MathUtils.damp(this.brakeLight, this.braking ? 1 : 0, this.braking ? 24 : 10, dt);
  }

  get moving() { return Math.hypot(this.vx, this.vz) > 0.8; }
}

export const TRANSFER = ECON.player.transferInterval;
