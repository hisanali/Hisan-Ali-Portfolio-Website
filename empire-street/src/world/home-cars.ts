import * as THREE from 'three';
import type { Game } from '../core/game';
import { gardenBay } from './maple-garden';
import { beachLane } from './beach';
import { HOME } from '../config/home';
import { carMesh } from '../gfx/models';
import { vehicleLamps } from '../gfx/night';
import { DRIVE, nearCar, atHome, type CarAction, type CarLocation, type HomeCarState } from '../online/home-car';
import { type Player } from './actors';
import { resolveCircle, type AABB } from './nav';
import { SIDEWALK_Z, vehicleGround } from './street';
import { GARDEN_X } from './fountain-garden';

interface Car extends HomeCarState {
  owner: number;
  mesh: THREE.Mesh;
  lamps: THREE.Group;
  label: HTMLButtonElement;
}
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const projection = new THREE.Vector3();
const paint = [0xbd4145, 0x297780, 0xc89049, 0x526ba0, 0x716389, 0x578469];
const ground = (z: number) => vehicleGround(z) + .18 * THREE.MathUtils.smoothstep(z, gardenBay.front - .4, gardenBay.front + 1) + 0.1 * (1 - THREE.MathUtils.smoothstep(z, -0.35, 0.15));

// Separating axes of the car and the scenery rectangle. A nose near a wall stops before it clips.
function overlaps(x: number, z: number, rot: number, box: AABB) {
  if (x < box.x0 - 2.1 || x > box.x1 + 2.1 || z < box.z0 - 2.1 || z > box.z1 + 2.1) return false;
  const hx = (box.x1 - box.x0) / 2,
    hz = (box.z1 - box.z0) / 2;
  const dx = x - box.x0 - hx,
    dz = z - box.z0 - hz;
  const c = Math.cos(rot),
    s = Math.sin(rot),
    ac = Math.abs(c),
    as = Math.abs(s);
  return (
    Math.abs(dx) < hx + 0.92 * ac + 1.86 * as &&
    Math.abs(dz) < hz + 0.92 * as + 1.86 * ac &&
    Math.abs(dx * c - dz * s) < 0.92 + hx * ac + hz * as &&
    Math.abs(dx * s + dz * c) < 1.86 + hx * as + hz * ac
  );
}

export class HomeCars {
  private cars = new Map<number, Car>();
  private speed = 0;
  private parking = false;
  private button = document.createElement('button');
  private target?: Car;
  private action?: CarAction;
  private destination?: Car;
  private guide = document.createElement('div');
  private arrow = document.createElement('i');
  private instruction = document.createElement('bdi');
  private distance = document.createElement('span');

  constructor(
    private game: Game,
    private layer: HTMLElement,
  ) {
    this.button.className = 'bike-hop-off home-car-action';
    this.button.type = 'button';
    this.button.hidden = true;
    this.button.onclick = () => {
      if (this.action && this.target) this.request(this.action, this.target);
    };
    this.guide.className = 'car-guide';
    this.guide.hidden = true;
    this.arrow.textContent = '↑';
    this.arrow.setAttribute('aria-hidden', 'true');
    this.guide.append(this.arrow, this.instruction, this.distance);
    layer.append(this.button, this.guide);
  }

  private get me() {
    return this.game.room?.myNumber ?? 1;
  }
  private actor(n: number) {
    return n === this.me ? this.game.player : this.game.room?.actorFor(n);
  }

  occupiesBay(x: number, z: number) {
    for (const car of this.cars.values()) if (Math.hypot(car.x-x,car.z-z)<3.2) return true;
    return false;
  }

  get finding() {
    return this.destination?.owner;
  }

  private atCar(car: Car) {
    return this.game.home.level === 'ground' && nearCar(this.game.player, car);
  }

  private landmark(c: Car) {
    if (c.x >= gardenBay.left && c.x <= gardenBay.right && c.z > gardenBay.front) return 'Maple Street Garden';
    if (atHome(c)) return 'Home driveway';
    if (c.x < HOME.x1) return 'By the house';
    if (Math.abs(c.x - GARDEN_X) < 5) return 'By the fountain garden';
    let name = 'Street', closest = Infinity;
    for (const site of this.game.sites) {
      const distance = Math.max(0, site.left - c.x, c.x - site.x1);
      if (distance < closest) {
        closest = distance;
        name = site.owned ? site.def.name : site.def.name + ' lot';
      }
    }
    return name;
  }

  parkedCars() {
    if (!this.game.home.has('car') || this.current()) return [];
    return [...this.cars.values()]
      .filter(c => !c.driving && c.mesh.visible)
      .sort((a, b) => Number(b.owner === this.me) - Number(a.owner === this.me) || a.owner - b.owner)
      .map(c => ({
        owner: c.owner, name: c.label.textContent!, landmark: this.landmark(c),
        nearby: this.atCar(c), distance: Math.round(Math.hypot(this.game.player.x - c.x, this.game.player.z - c.z)),
      }));
  }

  toggleFinder(owner: number) {
    const car = this.cars.get(owner);
    this.destination = car && car !== this.destination && !car.driving && car.mesh.visible
      && !this.atCar(car) && !this.current() ? car : undefined;
  }

  private updateGuide() {
    const car = this.destination;
    if (!car || car.driving || !car.mesh.visible || this.current() || this.atCar(car)) {
      this.destination = undefined;
      this.guide.hidden = true;
      return;
    }
    this.guide.hidden = !this.game.input.enabled;
    if (this.guide.hidden) return;
    const { player: p, stage, street } = this.game;
    let { x, z } = car;
    let name = car.label.textContent!;
    if (!p.bikeSelected && p.z < SIDEWALK_Z + 0.6 && z > SIDEWALK_Z + 0.6) {
      const access = street.roadAccess(p, car);
      x = access.x;
      z = Math.abs(p.x - x) < access.halfWidth - 0.5 ? SIDEWALK_Z + 1.1 : SIDEWALK_Z - 1;
      name = access.name;
    } else if (atHome(car) && p.z >= 0 && Math.abs(p.x - DRIVE.x) > 1.8) {
      x = DRIVE.x;
      z = Math.min(Math.max(p.z, 1), SIDEWALK_Z - 1);
      name = 'Driveway';
    }
    const dx = x - p.x, dz = z - p.z;
    const cos = Math.cos(stage.yaw), sin = Math.sin(stage.yaw);
    const angle = Math.atan2(dx * cos - dz * sin, -(dx * sin + dz * cos) * Math.sin(stage.pitch));
    this.arrow.style.transform = 'rotate(' + angle.toFixed(2) + 'rad)';
    const meters = Math.max(1, Math.round(Math.hypot(dx, dz))) + ' m';
    if (this.instruction.textContent !== name) this.instruction.textContent = name;
    if (this.distance.textContent !== meters) this.distance.textContent = meters;
  }

  private add(owner: number) {
    const mesh = carMesh(paint[(owner - 1) % paint.length], true);
    const lamps = vehicleLamps('car');
    mesh.name = 'personal-roadster';
    mesh.add(lamps);
    this.game.stage.scene.add(mesh);
    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'parked-car-label';
    label.textContent = this.me === owner ? 'My car' : (this.game.room?.nameFor(owner) ?? 'Friend') + '’s car';
    this.layer.append(label);
    const car = { owner, mesh, lamps, label, ...DRIVE, driving: false } as Car;
    this.game.input.bindTapTarget(label, () => {
      if (owner === this.me && !car.driving) this.request('drive', car);
    });
    this.cars.set(owner, car);
    return car;
  }

  private request(action: CarAction, car: Car) {
    if (!this.game.input.enabled) return;
    const p = this.game.player;
    if (action === 'drive' || action === 'join') {
      if (p.unavailable || !nearCar(p, car) || !car.mesh.visible) return;
      if (p.rearOccupied) this.game.room?.leaveBicycle();
    }
    if (action === 'park' && Math.abs(this.speed) > 0.12) {
      this.parking = true;
      return;
    }
    if (this.game.room) this.game.room.carAction(action, car.owner);
    else this.apply(this.me, { x: car.x, z: car.z, rot: car.rot, driving: action === 'drive' });
  }

  tap(x: number, y: number) {
    if (this.game.player.unavailable) return false;
    const stage = this.game.stage;
    const rect = stage.renderer.domElement.getBoundingClientRect();
    pointer.set((2 * (x - rect.left)) / rect.width - 1, 1 - (2 * (y - rect.top)) / rect.height);
    raycaster.setFromCamera(pointer, stage.camera);
    for (const c of this.cars.values()) {
      if (!c.mesh.visible || !nearCar(this.game.player, c) || !raycaster.intersectObject(c.mesh, false).length)
        continue;
      if (c.owner === this.me && !c.driving) {
        this.request('drive', c);
        return true;
      }
      if (c.driving && !c.guest) {
        this.request('join', c);
        return true;
      }
    }
    return false;
  }

  join(owner: number) {
    const car = this.cars.get(owner);
    if (!car?.driving || car.guest) return false;
    this.request('join', car);
    return true;
  }

  /** Leave a car before map travel or switching transport. Release locally before teleporting. */
  leave() {
    const c = this.current();
    if (!c) return;
    const driving = c.owner === this.me;
    this.game.room?.carAction(driving ? 'park' : 'exit', c.owner);
    this.apply(c.owner, { x: c.x, z: c.z, rot: c.rot, driving: c.driving && !driving });
  }

  private current() {
    for (const c of this.cars.values()) if ((c.driving && c.owner === this.me) || c.guest === this.me) return c;
  }

  apply(owner: number, state: HomeCarState) {
    const c = this.cars.get(owner) ?? this.add(owner);
    const lastGuest = c.guest,
      wasDriving = c.driving;
    const driver = this.actor(owner);
    Object.assign(c, state, { guest: state.guest });
    if (owner === this.me && !c.driving) this.parking = false;
    if (wasDriving && !c.driving && driver) this.stepOut(driver, c, -1);
    if (lastGuest && lastGuest !== c.guest) {
      const guest = this.actor(lastGuest);
      if (guest) this.stepOut(guest, c, 1);
    }
    if (c.driving && driver && !wasDriving) {
      this.place(driver, c, 'driver');
      if (owner === this.me) this.speed = 0;
    }
    if (c.guest) {
      const guest = this.actor(c.guest);
      if (guest) this.place(guest, c, 'guest');
    }
  }

  remove(owner: number) {
    const c = this.cars.get(owner);
    if (!c) return;
    this.apply(owner, { ...c, driving: false, guest: undefined });
    if (this.destination === c) this.destination = undefined;
    c.label.remove();
    c.mesh.removeFromParent();
    this.cars.delete(owner);
  }

  private place(p: Player, c: CarLocation, seat: 'driver' | 'guest') {
    p.x = c.x;
    p.z = c.z;
    p.rot = c.rot;
    p.y = ground(c.z);
    p.carSeat = seat;
    p.cycling = false;
    p.waterPose = undefined;
    p.vx = p.vz = p.stride = 0;
  }

  private stepOut(p: Player, c: Car, preferred: number) {
    p.carSeat = undefined;
    p.vx = p.vz = p.stride = 0;
    const solid = this.game.roadObstacles();
    for (const [side, end] of [
      [preferred * 1.46, 0],
      [-preferred * 1.46, 0],
      [preferred * 1.5, -0.9],
      [-preferred * 1.5, -0.9],
      [0, -2.4],
      [0, 2.4],
    ]) {
      const spot = {
        x: c.x + Math.cos(c.rot) * side + Math.sin(c.rot) * end,
        z: c.z - Math.sin(c.rot) * side + Math.cos(c.rot) * end,
      };
      if (
        resolveCircle(spot, 0.38, solid) ||
        resolveCircle(spot, 0.38, this.game.street.vehiclesNear(spot)) ||
        this.pushWalker(spot, c)
      )
        continue;
      p.x = spot.x;
      p.z = spot.z;
      break;
    }
    p.y = vehicleGround(p.z);
  }

  private canDrive(x: number, z: number, rot: number, owner: number) {
    const co = Math.cos(rot),
      si = Math.sin(rot),
      g = HOME.garage;
    for (const side of [-0.92, 0.92])
      for (const end of [-1.86, 1.86]) {
        const px = x + side * co + end * si,
          pz = z - side * si + end * co;
        if (pz > 12.55 && (px < gardenBay.left || px > gardenBay.right || pz > gardenBay.back - .35)) return false;
        if (pz < 2.85 && !beachLane(px, pz) && (px < g.x0 + 0.16 || px > g.x1 - 0.16 || pz < g.z1 + 0.1)) return false;
      }
    const nearby = this.game.street.vehiclesNear({ x, z });
    for (const boxes of [this.game.roadObstacles(), nearby])
      for (const b of boxes) if (overlaps(x, z, rot, b)) return false;
    for (const c of this.cars.values()) {
      if (c.owner === owner || !c.mesh.visible || !nearCar({ x, z }, c, 4.5)) continue;
      // Project both bodies onto each car's axes.
      const dc = Math.abs(Math.cos(rot - c.rot)),
        ds = Math.abs(Math.sin(rot - c.rot));
      const dx = x - c.x,
        dz = z - c.z;
      const separated = (a: number) =>
        Math.abs(dx * Math.cos(a) - dz * Math.sin(a)) >= 0.92 * (1 + dc) + 1.86 * ds ||
        Math.abs(dx * Math.sin(a) + dz * Math.cos(a)) >= 1.86 * (1 + dc) + 0.92 * ds;
      if (!separated(rot) && !separated(c.rot)) return false;
    }
    return true;
  }

  move(dt: number) {
    const c = this.current(),
      p = this.game.player;
    if (!c) return false;
    if (c.owner !== this.me) return true;
    const input = this.game.input,
      yaw = this.game.stage.yaw;
    const dx = input.x * Math.cos(yaw) - input.y * Math.sin(yaw),
      dz = -input.x * Math.sin(yaw) - input.y * Math.cos(yaw);
    const strength = Math.min(1, Math.hypot(dx, dz));
    let target = 0,
      heading = c.rot;
    if (!this.parking && strength > 0.025) {
      let delta = Math.atan2(dx, dz) - c.rot;
      delta = Math.atan2(Math.sin(delta), Math.cos(delta));
      const reverse = Math.abs(delta) > 2.38;
      if (reverse) delta -= Math.sign(delta) * Math.PI;
      const turn = Math.min(1, Math.abs(this.speed) / 1.4) * 2.05 * dt;
      heading += THREE.MathUtils.clamp(delta, -turn, turn);
      target = (reverse ? -3.7 : 10.7) * strength * (0.32 + 0.68 * Math.max(0, Math.cos(delta)));
    }
    const braking = this.speed * target < 0 || Math.abs(target) < Math.abs(this.speed);
    this.speed += THREE.MathUtils.clamp(
      target - this.speed,
      -dt * (braking ? 10 : 5.5),
      dt * (braking ? 10 : 5.5),
    );
    if (this.parking && Math.abs(this.speed) < 0.12) {
      this.parking = false;
      this.speed = 0;
      this.request('park', c);
      return true;
    }
    const distance = this.speed * dt;
    if (Math.abs(distance) > 0.00001) {
      const x = c.x + Math.sin(heading) * distance,
        z = c.z + Math.cos(heading) * distance;
      if (this.canDrive(x, z, heading, c.owner)) {
        c.x = x;
        c.z = z;
        c.rot = Math.atan2(Math.sin(heading), Math.cos(heading));
      } else this.speed = 0;
    }
    this.place(p, c, 'driver');
    p.vx = Math.sin(c.rot) * this.speed;
    p.vz = Math.cos(c.rot) * this.speed;
    return true;
  }

  pushWalker(p: { x: number; z: number }, ignore?: Car) {
    let pushed = false;
    for (const c of this.cars.values()) {
      if (c === ignore || !c.mesh.visible || !nearCar(p, c, 2.65)) continue;
      const co = Math.cos(c.rot),
        si = Math.sin(c.rot),
        dx = p.x - c.x,
        dz = p.z - c.z;
      const local = { x: dx * co - dz * si, z: dx * si + dz * co };
      if (resolveCircle(local, 0.38, [{ x0: -0.92, x1: 0.92, z0: -1.86, z1: 1.86 }])) {
        p.x = c.x + co * local.x + si * local.z;
        p.z = c.z - si * local.x + co * local.z;
        pushed = true;
      }
    }
    return pushed;
  }

  follow() {
    for (const c of this.cars.values()) {
      if (!c.driving) continue;
      const driver = this.actor(c.owner);
      if (driver && c.owner !== this.me) {
        c.x = driver.x;
        c.z = driver.z;
        c.rot = driver.rot;
      }
      const guest = c.guest && this.actor(c.guest);
      if (guest) this.place(guest, c, 'guest');
    }
  }

  trafficLimit(x: number) {
    let limit = -Infinity;
    for (const c of this.cars.values()) {
      if (c.mesh.visible && Math.abs(c.z - 10.25) < 2.45 && c.x <= x)
        limit = Math.max(limit, Math.min(x, c.x + 4.2));
    }
    return limit;
  }

  render() {
    const { player: p, stage } = this.game;
    if (!this.game.home.has('car')) {
      this.destination = undefined;
      this.guide.hidden = true;
      this.button.hidden = true;
      return;
    }
    const mine = this.cars.get(this.me) ?? this.add(this.me);
    // Only the local owner's unused car is on display. A friend's car can occupy the drive.
    let drivewayBusy = false;
    for (const c of this.cars.values())
      if (c !== mine && !atHome(c) && nearCar(c, DRIVE, 3.5)) drivewayBusy = true;
    const current = this.current();
    this.action = undefined;
    this.target = undefined;
    let best = Infinity;
    for (const c of this.cars.values()) {
      c.mesh.visible = !(atHome(c) && (c !== mine || drivewayBusy));
      c.mesh.position.set(c.x, ground(c.z), c.z);
      c.mesh.rotation.y = c.rot;
      c.lamps.visible = c.driving;
      projection.set(c.x, ground(c.z) + 1.54, c.z).project(stage.camera);
      c.label.hidden =
        !c.mesh.visible ||
        c.driving ||
        Math.abs(projection.x) > 0.98 ||
        Math.abs(projection.y) > 0.95 ||
        projection.z < 0 ||
        projection.z > 1;
      if (!c.label.hidden)
        c.label.style.transform =
          'translate(' +
          ((projection.x + 1) * stage.width) / 2 +
          'px,' +
          ((1 - projection.y) * stage.height) / 2 +
          'px) translate(-50%,-100%)';
      if (current || p.unavailable || !c.mesh.visible) continue;
      const d = Math.hypot(p.x - c.x, p.z - c.z);
      if (d >= best || !nearCar(p, c)) continue;
      if (c === mine || (c.driving && !c.guest)) {
        this.action = c === mine ? 'drive' : 'join';
        this.target = c;
        best = d;
      }
    }
    this.updateGuide();
    if (current) {
      this.target = current;
      this.action = current.owner === this.me ? 'park' : 'exit';
    }
    this.button.hidden = !this.action;
    if (this.action) {
      const title = this.parking
        ? 'Parking…'
        : { drive: 'Drive my car', park: 'Park & get out', join: 'Ride along', exit: 'Get out' }[this.action];
      if (this.button.textContent !== title) this.button.textContent = title;
    }
  }
}
