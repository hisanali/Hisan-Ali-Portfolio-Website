import {ridgeHeight, ridgeSlope} from '../config/ridge';
import { ROAD } from '../config/road';
import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { PLAYER_LOOK, type CharacterRenderer } from '../gfx/characters';
import { carMesh } from '../gfx/models';
import { setCarSignals, vehicleLamps } from '../gfx/night';

type Point = [number, number];
const vec = (p: Point) => new THREE.Vector3(p[0], 0, p[1]);
const smooth = THREE.MathUtils.smoothstep;
const clamp = THREE.MathUtils.clamp;

export class ParkingVisit {
  parked=false;
  taken=false;
  readonly car: THREE.Mesh;
  private door = new THREE.Group();
  private arrival: THREE.CatmullRomCurve3;
  private departure: THREE.CatmullRomCurve3;
  private walk: THREE.CurvePath<THREE.Vector3>;
  private look = { ...PLAYER_LOOK, bag: 0, scale: 0.99 };
  private point = new THREE.Vector3();
  private tangent = new THREE.Vector3();
  private cycle = -1;
  private skip = false;
  private delayMs = 0;
  private lastTime = 0;
  private leaving = false;

  constructor(scene: THREE.Scene, private garden: boolean, private bayX: number) {
    const x = bayX;
    const color = garden ? 0x528f89 : 0xc97645;
    this.car = carMesh(color, true);
    this.car.name = garden ? 'Garden visitor car' : 'Bakery visitor car';
    this.car.visible = false;
    this.car.add(vehicleLamps('car', 0.02, this.car));
    const panel = new Builder();
    panel.box(.09, .43, .96, color, 0, .33, -.48, { r: .04 });
    panel.box(.1, .047, .18, 0x444749, -.025, .68, -.72);
    this.door.add(panel.mesh());
    // The left door faces the sidewalk when the bakery car is parked nose-east.
    const side = garden ? -1 : 1;
    this.door.position.set(side * .89, 0, .53);
    this.car.add(this.door);
    scene.add(this.car);
    this.look.shirt = garden ? 0xe4aa6a : 0x65a8a1;
    this.look.hatColor = garden ? 0x416b67 : 0x865344;
    const arrival: Point[] = garden
      ? [[x+44,ROAD.westbound],[x+10,ROAD.westbound],[x+4,10.4],[x+1,12.1],[x,15.2],[x,18.9]]
      : [[x-42,ROAD.eastbound],[x-10,ROAD.eastbound],[x-5,6.2],[x-2,4.5],[x-.55,ROAD.parking],[x,ROAD.parking]];
    const departure: Point[] = garden
      ? [[x+4,ROAD.westbound],[x,ROAD.westbound],[x-8,ROAD.westbound],[x-43,ROAD.westbound]]
      : [[x-1.9,ROAD.parking],[x-1.45,ROAD.parking],[x+.4,5.35],[x+2,6.57],[x+4,ROAD.eastbound],[x+44,ROAD.eastbound]];
    this.arrival = new THREE.CatmullRomCurve3(arrival.map(vec));
    this.departure = new THREE.CatmullRomCurve3(departure.map(vec));
    const route: Point[] = garden
      ? [[x-.45,18.8],[x-1.35,18.8],[x-1.35,21.95],[x,23],[x,27.15],[79,27.15],[81.7,26.35]]
      : [[x-.12,ROAD.parking-.49],[x-.12,ROAD.near+.25],[x,2.1],[68.4,2.1],[68.4,-1.5]];
    this.walk = new THREE.CurvePath();
    for (let i=1;i<route.length;i++) this.walk.add(new THREE.LineCurve3(vec(route[i-1]),vec(route[i])));
  }

  draw(chars: CharacterRenderer, playerX: number, opened: boolean, bayOccupied: boolean, now: number,
    blocked?: (mesh: THREE.Mesh, x: number, z: number, rot: number, spawning: boolean) => boolean,
    inView?: (x: number) => boolean) {
    if(this.taken){this.parked=false;this.car.visible=false;this.lastTime=now;return;}
    if(this.parked) this.car.visible=true;
    this.parked=false;
    const populated = this.lastTime !== 0;
    const elapsed = populated ? Math.max(0,now-this.lastTime) : 0;
    this.lastTime = now;
    const wasVisible = this.car.visible;
    // A suspended tab resumes from the last visible position.
    if (wasVisible) this.delayMs += Math.max(0,elapsed-150);
    const stepMs = Math.min(elapsed,150), visitTime = now-this.delayMs;
    const phase = (visitTime/1000 + (this.garden ? 0 : 48)) % 112;
    if (wasVisible && phase >= 87 && inView?.(this.car.position.x)) this.leaving = true;
    if (this.leaving) {
      if (inView?.(this.car.position.x)) {
        const dir = this.garden ? -1 : 1, angle = dir*Math.PI/2, z = this.car.position.z;
        const next = this.car.position.x + dir*6*stepMs/1000;
        if (!blocked?.(this.car,next,z,angle,false)) this.car.position.x = next;
        const x = this.car.position.x;
        this.car.position.y = ridgeHeight(x)-.12;
        this.car.rotation.set(0,angle,ridgeSlope(x),'ZXY');
        this.point.copy(this.car.position);
        chars.draw(this.point.x,this.point.y,this.point.z,angle,this.look,{phase:0,stride:0,carrying:false,sitting:true,carSeat:'driver',hop:0});
        return;
      }
      this.leaving = false;
      this.car.visible = false;
    }
    const starting = !this.car.visible;
    this.drawAt(chars,playerX,opened,bayOccupied,visitTime,(x,z,rot) => {
      if (populated && starting && inView?.(x)) { this.car.visible = false; return true; }
      // Yield while still parallel to the curb. Once angled across the lane
      // the visitor and an approaching driver could both be waiting to move.
      let yieldLane = false;
      if (!this.garden && !starting && phase >= 74 && phase - stepMs/1000 < 74 && blocked) {
        for (let offset = -10; offset <= 5; offset += 3) {
          if (blocked(this.car,this.bayX+offset,ROAD.eastbound,Math.PI/2,true)) {
            yieldLane = true;
            break;
          }
        }
      }
      if (!yieldLane && !blocked?.(this.car,x,z,rot,starting)) return false;
      if (!starting) {
        this.delayMs += stepMs;
        this.drawAt(chars,playerX,opened,bayOccupied,now-this.delayMs);
      } else this.car.visible = false;
      return true;
    });
  }

  private drawAt(chars: CharacterRenderer, playerX: number, opened: boolean, bayOccupied: boolean, now: number,
    wait?: (x: number,z: number,rot: number) => boolean) {
    const clock = now / 1000 + (this.garden ? 0 : 48);
    const cycle = Math.floor(clock / 112);
    const t = clock % 112;
    if (cycle !== this.cycle) { this.cycle = cycle; this.skip = false; }
    if (bayOccupied && !this.car.visible) this.skip = true;
    const visible = opened && !this.skip && t < 87;
    this.car.visible = visible;
    if (!visible) return;
    const garden = this.garden;
    let angle = garden ? 0 : Math.PI / 2;
    if (t < 14 || t >= 74) {
      const arriving = t < 14;
      const u = arriving ? 1 - (1 - t / 14) ** 1.55 : ((t - 74) / 13) ** 1.45;
      const path = arriving ? this.arrival : this.departure;
      path.getPointAt(clamp(u,0,1),this.point);
      path.getTangentAt(clamp(u,0,1),this.tangent);
      angle = Math.atan2(this.tangent.x,this.tangent.z);
    } else {
      this.point.set(this.bayX,0,garden ? 18.9 : ROAD.parking);
      // Back up after the driver closes the door to clear the adjacent bus.
      if (!garden && t >= 72) this.point.x -= 1.9 * smooth(t,72,74);
      if (garden && t >= 69) {
        const turn = smooth(t,69,74) * Math.PI / 2;
        this.point.x += 4 * (1 - Math.cos(turn));
        this.point.z -= 8.65 * Math.sin(turn);
        angle = Math.atan2(-4 * Math.sin(turn), 8.65 * Math.cos(turn));
      }
    }
    if (wait?.(this.point.x,this.point.z,angle)) return;
    this.parked=t>=18 && t<65;
    this.car.position.set(this.point.x, garden ? -.12 + .18 * smooth(this.point.z,ROAD.far-.25,16) : -.12, this.point.z);
    this.car.rotation.set(0,angle,0,'ZXY');
    const open = smooth(t,14,15)-smooth(t,16.8,17.8)+smooth(t,65,66)-smooth(t,68,69);
    this.door.rotation.y = (garden ? 1 : -1) * open * 1.12;
    setCarSignals(this.car, (t>7 && t<14 || t>69 && t<78) && Math.floor(t*2)%2===0, t>11 && t<15 ? 1 : 0);
    // The vehicle stays on its route even when its driver is too far away to draw.
    if (Math.abs(playerX-this.car.position.x) > 85 && Math.abs(playerX-this.bayX) > 85) return;
    const inCar = t < 15 || t >= 68;
    const progress = t < 44 ? clamp((t-15)/16,0,1) : clamp((68-t)/16,0,1);
    let facing = angle;
    let y = 0;
    if (inCar) {
      this.point.copy(this.car.position);
      y = this.point.y;
    } else {
      this.walk.getPoint(progress,this.point);
      this.walk.getTangent(progress,this.tangent);
      facing = Math.atan2(this.tangent.x,this.tangent.z) + (t>=52 ? Math.PI : 0);
      if (progress===1 && garden) facing = Math.PI;
    }
    chars.draw(this.point.x,y,this.point.z,facing,this.look,{
      phase:t*7, stride: !inCar && progress>0 && progress<1 ? 1 : 0,
      paperParcel: !garden && !inCar && t >= 52,
      carrying:false, sitting:inCar, carSeat:inCar?'driver':undefined, hop:0,
    });
  }
}
