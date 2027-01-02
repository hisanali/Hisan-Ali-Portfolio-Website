import { SEAFRONT, COAST_OFFSET } from '../config/coast';
import {promenadePalms,isBoat,landing,sea,cays} from '../config/marina';
import {vessel} from './marina';
import {modelFor} from '../config/motors';
import {cabin,steeringWheel as rim} from '../gfx/car-seats';
import {carGeometry} from '../gfx/models';
import {Builder} from '../gfx/builder';
import { sweepGlass } from '../gfx/wipers';
import { westEdge,ridgeHeight, ridgeSlope } from '../config/ridge';
import { picnicFootprint } from '../config/picnic';
import { blocksMove, boxBody, type Body } from './vehicle-contact';
import * as THREE from 'three';
import type { Game } from '../core/game';
import { bus } from '../core/state';
import { gardenBay } from './maple-garden';
import { BEACH_ACCESSES, BEACH_LANE, BEACH_TURN, SHORE, tyreSandHeight, shorelineDepth, beachLaneWidth, beachRampHeight } from './beach';
import { HOME } from '../config/home';
import { ROAD } from '../config/road';
import { fleetMesh } from '../gfx/city-fleet';
import { vehicleLamps } from '../gfx/night';
import { Dashboard, fittings, drawFittings } from './driving';
import { seats, riding, changeSeat, vehicleKind, vehicleBody, visitorBay, publicBay, DRIVE, nearCar, atHome, besideCar, homeCar, homeParkingFor, HOUSE_BAYS, type HomeBay, type CarAction, type CarLocation, type HomeCarState } from '../online/home-car';
import { type Player } from './actors';
import { resolveCircle, type AABB } from './nav';
import { FAR_FRONT, SIDEWALK_Z, vehicleGround } from './street';
import { GARDEN_X } from './fountain-garden';

// One instanced draw for both axles. Derive spin from signed travel so
// braking, reversing and remote drivers all work without network messages.
function alloyWheels(sport:boolean) {
  const b=new Builder(), count=sport?6:5, metal=sport?0xe6edf0:0xe1b678;
  for(const side of [-1,1]){
    b.cyl(.19,.19,.018,0xaeb7c1,side*.115,-.009,0,{rz:Math.PI/2,seg:20});
    b.cyl(.158,.158,.014,0x212735,side*.128,-.007,0,{rz:Math.PI/2,seg:20});
    for(let i=0;i<count;i++){
      const a=i*2*Math.PI/count;
      b.box(.017,.142,.032,metal,side*.14,.099*Math.cos(a)-.071,.099*Math.sin(a),{rx:a});
    }
    b.cyl(.05,.05,.019,sport?0xc53235:0x394350,side*.147,-.0095,0,{rz:Math.PI/2,seg:10});
  }
  b.cyl(.335,.335,.22,0x272b31,0,-.11,0,{rz:Math.PI/2,seg:20});
  const wheel=b.mesh(), rims=new THREE.InstancedMesh(wheel.geometry,wheel.material,4);
  rims.name='alloy-wheels';
  const matrix=new THREE.Matrix4();
  const angles=new THREE.Euler(0,0,0,'YXZ');
  let spin=0, steering=NaN;
  function roll(distance:number, turn:number){
    if(!distance && steering===turn) return;
    steering=turn;
    spin=(spin+distance/.335)%(Math.PI*2);
    for(let i=0;i<4;i++){
      const side=i%2?1:-1, front=i>=2;
      // Inside wheel follows a tighter radius than the outside wheel.
      const angle=front?Math.atan2(2.31*Math.sin(turn),2.31*Math.cos(turn)-side*.88*Math.sin(turn)):0;
      matrix.makeRotationFromEuler(angles.set(spin,angle,0));
      rims.setMatrixAt(i,matrix.setPosition(side*.88,.335,front?1.14:-1.17));
    }
    rims.instanceMatrix.needsUpdate=true;
  }
  roll(0,0);
  return {rims,roll};
}

interface Car extends HomeCarState {
  spokes?: THREE.Mesh;
  wheels?: ReturnType<typeof alloyWheels>;
  finish?:number;
  owner: number;
  mesh: THREE.Mesh;
  lamps: THREE.Group;
  lights:number;
  trim: THREE.Group;
  label: HTMLButtonElement;
}
type SeatAction = Exclude<CarAction, 'return'>;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const projection = new THREE.Vector3();
const names = {car:'City car', taxi:'Taxi', bus:'Bus', van:'Van', truck:'Truck', pickup:'Pickup'};
const paint = [0xbd4145, 0x297780, 0xc89049, 0x526ba0, 0x716389, 0x578469];
// Use the same oriented bumper and reverse-out checks as for buildings.
// Leave the pier for pedestrians and boats. The swim area stays open on foot.
/** Backing out of a space or away from a knock, in metres a second. */
const BACKING=5.5;
const carBanks:AABB[]=[
  {x0:866,x1:910,z0:21,z1:190},
  {x0:-537,x1:-449,z0:28.3,z1:31.7},
  ...promenadePalms.map(z=>({x0:862.65,x1:863.35,z0:z-.35,z1:z+.35})),
];
for(const [x0,x1] of [[SEAFRONT.left,SHORE.left],[SHORE.right,SEAFRONT.right]])
  carBanks.push({x0,x1,z0:-135,z1:-23.35-COAST_OFFSET});
for(let x=SHORE.left;x<SHORE.right;x++){
  carBanks.push({x0:x,x1:Math.min(x+1,SHORE.right),z0:-26-COAST_OFFSET,z1:-shorelineDepth(x+.5)+.12});
}
// Support both axles over kerbs and crests, accounting for the existing
// world-X tilt. Riders and the body must always use the same reference.
function chassisHeight(c:Car) {
  const {x,z,rot}=c;
  const base=ground(x,z);
  if (isBoat(c.bay) || x>=624) return base;
  const body=vehicleBody(c), sin=Math.sin(rot), cos=Math.cos(rot);
  const grade=Math.tan(ridgeSlope(x,z));
  let y=base;
  for(const axle of [-1,1]) for(const side of [-1,1]){
    const along=axle*body.length*.65, across=side*body.width*.82;
    const dx=along*sin+across*cos, dz=along*cos-across*sin;
    y=Math.max(y,ground(x+dx,z+dz)-grade*dx);
  }
  return y;
}
function ground(x: number, z: number) {
  if (x >= 620) return -.12;
  if (x < westEdge+20) return ridgeHeight(x)-.03;
  if (x < -208 && z < 0) return ridgeHeight(x,z);
  if (x <= -80) return ridgeHeight(x) + vehicleGround(z);
  const {left, right, front, back} = gardenBay;
  if (x >= left && x <= right && z >= front && z <= back) return .057;
  if (z > FAR_FRONT) return -.15;
  if (z < 0 && x>=SEAFRONT.left && x<=SEAFRONT.right) {
    const sand=tyreSandHeight(x,z);
    if (sand!==undefined) return sand;
  }
  if (z < 0 && x >= HOME.driveway.x0 && x <= HOME.driveway.x1 && z >= HOME.garage.z0)
    return .10 * (1 - THREE.MathUtils.smoothstep(z, -.35, .15));
  if (x >= BEACH_TURN.left && x <= BEACH_TURN.right && z >= BEACH_TURN.back && z <= BEACH_TURN.front) return .052;
  const ramp = beachRampHeight(x,z);
  if (ramp !== undefined) return ramp;
  if (Math.abs(x-BEACH_LANE) <= beachLaneWidth(0) && z >= BEACH_TURN.front && z <= 0) return .045;
  return vehicleGround(z);
}

export class HomeCars {
  private cars = new Map<number, Car>();
  private baysDirty = true;
  private speed = 0;
  private stoppedDirection = 0;
  dashboard:Dashboard;
  private steering = 0;
  private reversing = false;
  private parking = false;
  private button = document.createElement('button');
  private target?: Car;
  private action?: SeatAction;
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
    this.button.setAttribute('aria-keyshortcuts','F E');
    this.button.title = 'F or E to enter or leave · Hold Space to brake';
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
    this.dashboard=new Dashboard(game,layer);
  }

  private get me() {
    return this.game.room?.myNumber ?? 1;
  }
  private mine(n: number) { return !this.game.room || n === this.me; }
  private canTake(c:Car) {
    return !c.driving && !c.guest && (this.mine(c.owner) || !!this.game.room?.houseBays);
  }
  private actor(n: number) {
    return this.mine(n) ? this.game.player : this.game.room?.actorFor(n);
  }

  inGarageDoor() {
    const garage = HOME.garage;
    const door = boxBody({x0: garage.x0+.35, x1: garage.x1-.35, z0: garage.z1-.15, z1: garage.z1+.15});
    return this.blocksVehicle(door);
  }

  occupiesBay(x: number, z: number) {
    for (const car of this.cars.values()) if (car.mesh.visible && !(visitorBay(car.bay) && atHome(car)) && Math.hypot(car.x-x,car.z-z)<3.2) return true;
    return false;
  }

  get finding() {
    return this.destination?.owner;
  }

  parked(state:HomeCarState) {
    if(state.bay) this.apply(-1-HOUSE_BAYS.indexOf(state.bay),state);
  }

  private atCar(car: Car) {
    return this.game.home.level === 'ground' && besideCar(this.game.player, car);
  }

  private landmark(c: Car) {
    if(isBoat(c.bay))return 'Azure Marina';
    if (c.x >= SHORE.left && c.x <= SHORE.right && c.z < BEACH_TURN.front) return 'Beachfront';
    const approach = BEACH_ACCESSES.find(lane => Math.abs(c.x - lane.x) <= lane.halfWidth);
    if (approach && c.z >= BEACH_TURN.front && c.z < ROAD.parking)
      return approach.x === BEACH_LANE ? 'Beach entrance' : approach.name;
    if (c.x >= gardenBay.left && c.x <= gardenBay.right && c.z > gardenBay.front) return 'Maple Street Garden';
    if(c.x>=620)return 'East Bay';
    if (c.x < -80) return 'Pine Ridge';
    if (c.x < -58) return 'Sunset Wheel';
    if (atHome(c)) return c.bay === 'garage' ? 'Home garage' : 'Home driveway';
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
    if (this.current()) return [];
    return [...this.cars.values()]
      .filter(c => !c.driving && c.mesh.visible && (!publicBay(c.bay) || !atHome(c) || modelFor(c.bay)?.bay===c.bay) && (!this.game.room || c.owner > 0))
      .sort((a, b) => Number(b.owner === this.me) - Number(a.owner === this.me) || a.owner - b.owner)
      .map(c => ({
        owner: c.owner, name: c.label.textContent!, landmark: this.landmark(c),
        nearby: this.atCar(c), distance: Math.round(Math.hypot(this.game.player.x - c.x, this.game.player.z - c.z)),
        canReturn: this.mine(c.owner) && !c.guest && !atHome(c) && (!this.game.room || this.game.room.carRecovery),
      }));
  }

  toggleFinder(owner: number) {
    const car = this.cars.get(owner);
    this.destination = car && car !== this.destination && !car.driving && car.mesh.visible
      && !this.atCar(car) && !this.current() ? car : undefined;
  }

  returnIslandBoat(){
    const p=this.game.player;
    for(const c of this.cars.values()){
      if(!c.mesh.visible||!isBoat(c.bay)||!this.mine(c.owner))continue;
      if(cays.some(([x,z,r])=>Math.hypot(x-p.x,z-p.z)<=r && Math.hypot(x-c.x,z-c.z)<r+3.6))
        this.returnParked(c.owner);
    }
  }

  returnParked(owner: number) {
    const car = this.cars.get(owner);
    if (!car || !this.mine(owner) || this.current() || car.driving || car.guest || atHome(car) || (!publicBay(car.bay) && !this.game.home.has('car'))) return;
    if (this.game.room) {
      if (this.game.room.carRecovery) this.game.room.carAction('return', owner);
      return;
    }
    const home = homeParkingFor(car);
    if (this.blocksVehicle(vehicleBody(home), undefined, owner)) {
      bus.emit('toast', { text: 'Another car is in your home parking space.', kind: 'blue' });
      return;
    }
    this.apply(owner, home);
    bus.emit('toast', { text: isBoat(car.bay)?'Boat returned to Azure Marina.':'Your car is back at home.', kind: 'blue' });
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
    } else if (atHome(car) && p.z >= 0 && Math.abs(p.x - car.x) > 1.8) {
      x = car.x;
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

  private add(owner: number, bay?: HomeBay) {
    const color = bay ? paint[HOUSE_BAYS.indexOf(bay)%paint.length] : paint[(owner - 1) % paint.length];
    const kind=vehicleKind(bay);
    const mesh=isBoat(bay)?vessel(bay==='yacht'):fleetMesh(kind,bay==='gardenVisitor'?0x528f89:bay==='bakeryVisitor'?0xc97645:color);
    mesh.visible = false;
    const lamps = vehicleLamps(kind==='taxi'?'car':kind, 0.02, mesh);
    const model=modelFor(bay);
    if(model){
      const b=new Builder(),sport=model.bay==='veloRS',accent=sport?0x202731:0xe1b678;
      for(const side of [-1,1]){
        b.box(.062,.10,1.55,accent,side*.9,.30,0);
        b.box(.10,.022,.84,accent,side*.18,.85,1.31);
        if(sport)b.box(.075,.36,.13,accent,side*.54,.92,-1.55);
      }
      if(sport)b.box(1.83,.08,.34,accent,0,1.25,-1.55,{r:.03});
      else for(let i=-4;i<=4;i++)b.box(.035,.22,.038,accent,i*.085,.42,1.89);
      mesh.add(b.mesh());
    }
    mesh.name = 'personal-roadster';
    mesh.add(lamps);
    this.game.stage.scene.add(mesh);
    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'parked-car-label';
    label.textContent = bay==='yacht'?'Azure yacht':bay==='speedboat'?'Speedboat':model ? model.name : publicBay(bay) ? names[kind] : owner < 0 || (!this.game.room && bay)
      ? (bay === 'garage' ? 'Garage car' : 'Driveway car')
      : this.me === owner ? 'My car' : (this.game.room?.nameFor(owner) ?? 'Friend') + '’s car';
    label.hidden = true;
    this.layer.append(label);
    const car = { owner, mesh, lamps, label, ...(bay ? homeCar(bay) : { ...DRIVE, driving: false }) } as Car;
    if(model){
      car.wheels=alloyWheels(model.bay==='veloRS');
      mesh.add(car.wheels.rims);
    }
    if(!isBoat(bay)&&(kind==='car'||kind==='taxi')){
      const b=new Builder();
      b.box(.319,.033,.028,0x252833,0,-.016,0,{r:.009});
      b.box(.041,.155,.027,0x252833,0,-.155,0,{r:.01});
      for(const side of [-1,1]) b.box(.068,.012,.006,0xb5bcc3,side*.094,-.006,-.015);
      b.box(.031,.009,.005,0xf4c758,0,.133,-.022);
      car.spokes=b.mesh();
      car.spokes.name='steering-spokes';
      car.spokes.position.set(-cabin.side,rim.y,rim.z);
      car.spokes.rotation.x=rim.tilt;
      mesh.add(car.spokes);
    }
    car.lights=0;
    car.trim=fittings(car);
    if(!isBoat(bay))mesh.add(car.trim);
    this.game.input.bindTapTarget(label, () => {
      if (this.canTake(car) && !car.driving) this.request('drive', car);
    });
    this.cars.set(owner, car);
    this.baysDirty = true;
    return car;
  }

  private request(action: SeatAction, car: Car) {
    if (!this.game.input.enabled) return;
    const p = this.game.player;
    if (action === 'drive' && !this.canTake(car)) return;
    if (action === 'drive' || action === 'join') {
      if (p.unavailable || !this.atCar(car) || !car.mesh.visible) return;
      if (p.rearOccupied) this.game.room?.leaveBicycle();
    }
    if (action === 'park' && Math.abs(this.speed) > 0.12) {
      this.parking = true;
      return;
    }
    if(isBoat(car.bay) && (action==='park'||action==='exit') && landing(car.x,car.z).distance>3.48){
      bus.emit('toast',{text:'Move closer to the pier or an island to step ashore',kind:'blue'});
      return;
    }
    if(action==='park'&&!isBoat(car.bay)) this.dashboard.sync(car,false,true);
    if (this.game.room) this.game.room.carAction(action, car.owner);
    else this.apply(car.owner, { x: car.x, z: car.z, rot: car.rot, driving: action === 'drive' });
  }

  useVehicle(allowBike=false) {
    const g=this.game,p=g.player;
    if(this.parking || !g.input.enabled)return;
    // A second press can arrive before the next HUD render.
    const occupied=this.current();
    if(occupied){
      this.request(this.mine(occupied.owner)?'park':'exit',occupied);
      return;
    }
    if(allowBike && (p.passenger || p.cycling)){
      g.selectBicycle(false);
      return;
    }
    if(!this.button.hidden){
      this.button.click();
      return;
    }
    if(allowBike && !p.unavailable && !p.sitting && !p.kite && !p.cabin &&
       g.canCycleHere())g.mountPersonalBike();
  }

  tap(x: number, y: number) {
    if (this.game.player.unavailable) return false;
    const stage = this.game.stage;
    const rect = stage.renderer.domElement.getBoundingClientRect();
    pointer.set((2 * (x - rect.left)) / rect.width - 1, 1 - (2 * (y - rect.top)) / rect.height);
    raycaster.setFromCamera(pointer, stage.camera);
    for (const c of this.cars.values()) {
      if (!c.mesh.visible || !this.atCar(c) || !raycaster.intersectObject(c.mesh, false).length)
        continue;
      if (this.canTake(c) && !c.driving) {
        this.request('drive', c);
        return true;
      }
      if (c.driving && seats(c).includes(0)) {
        this.request('join', c);
        return true;
      }
    }
    return false;
  }

  join(owner: number) {
    const car = this.cars.get(owner);
    if (!car?.driving || !seats(car).includes(0)) return false;
    this.request('join', car);
    return true;
  }

  /** Leave a car before map travel or switching transport. Release locally before teleporting. */
  leave() {
    const c = this.current();
    if (!c) return;
    const driving = this.mine(c.owner);
    if(driving&&!isBoat(c.bay)) this.dashboard.sync(c,false,true);
    this.game.room?.carAction(driving ? 'park' : 'exit', c.owner);
    this.apply(c.owner, driving ? {...c,driving:false,guest:undefined,riders:undefined} : changeSeat(c,this.me,false)!);
  }

  private current() {
    for (const c of this.cars.values()) if ((c.driving && this.mine(c.owner)) || riding(c,this.me)) return c;
  }

  apply(owner: number, state: HomeCarState) {
    const old = this.cars.get(owner);
    if (old && state.bay && old.bay !== state.bay) {
      this.remove(owner);
      this.baysDirty=true;
    }
    const c = this.cars.get(owner) ?? this.add(owner,state.bay);
    if (state.bay && state.bay !== c.bay) this.baysDirty = true;
    const previous = seats(c),
      wasDriving = c.driving;
    const driver = this.actor(owner);
    const fuel=c.fuel,dirt=c.dirt;
    Object.assign(c, state, { guest: state.guest, riders:state.riders });
    if(wasDriving && c.driving && this.mine(owner)) Object.assign(c,{fuel,dirt});
    if(!c.driving) c.lights=0;
    if (this.mine(owner) && !c.driving) this.parking = false;
    if (wasDriving && !c.driving && driver) this.stepOut(driver, c, -1);
    previous.forEach((n,i)=>{
      const guest=n && !riding(c,n) && this.actor(n);
      if(guest) this.stepOut(guest,c,i%2?-1:1);
    });
    if (c.driving && driver && !wasDriving) {
      this.place(driver, c, 'driver');
      if (this.mine(owner)) {
        this.speed = 0;
        this.stoppedDirection = 0;
        this.steering = 0;
        this.reversing = false;
      }
    }
    this.placeGuests(c);
    if(!this.game.room && wasDriving && !c.driving && (c.bay?.endsWith('Demo') || isBoat(c.bay)&&landing(c.x,c.z).distance>3.48)){
      const start=homeParkingFor(c);
      if(!this.blocksVehicle(vehicleBody(start),undefined,owner))Object.assign(c,start);
    }
  }

  receiveDrive(owner:number,lights:number,fuel:number,dirt:number,horn:boolean){
    const c=this.cars.get(owner);
    if(!c?.driving) return;
    Object.assign(c,{lights,fuel,dirt});
    const p=this.game.player;
    if(horn) this.game.audio.horn(Math.max(0,1-Math.hypot(c.x-p.x,c.z-p.z)/32));
  }

  private placeGuests(c:Car){
    if(!c.guest && !c.riders) return;
    seats(c).forEach((n,i)=>{
      const guest=n && this.actor(n);
      if(guest) this.place(guest,c,'guest',i+1);
    });
  }

  remove(owner: number) {
    const c = this.cars.get(owner);
    if (!c) return;
    this.apply(owner, { ...c, driving: false, guest: undefined, riders:undefined });
    if (this.destination === c) this.destination = undefined;
    c.label.remove();
    c.mesh.removeFromParent();
    this.cars.delete(owner);
    this.baysDirty = true;
  }

  private place(p: Player, c: Car, seat: 'driver' | 'guest',index=0) {
    p.x = c.x;
    p.z = c.z;
    p.rot = c.rot;
    p.y = chassisHeight(c);
    p.carSeat = seat;
    p.seatIndex=index;
    p.seatSlope=ridgeSlope(c.x,c.z);
    if(seat==='driver' && c.spokes){
      const travel=(c.x-c.mesh.position.x)*Math.sin(c.rot)+(c.z-c.mesh.position.z)*Math.cos(c.rot);
      const keyboard=this.mine(c.owner)&&this.game.stage.behind&&(this.game.input.keyboardTravel||this.steering!==0);
      const curvature=Math.abs(travel)>.001&&Math.abs(travel)<5?Math.sin(c.rot-c.mesh.rotation.y)/travel:0;
      const turn=keyboard?-this.steering*.34:THREE.MathUtils.clamp(Math.atan(2.31*curvature),-.34,.34);
      p.wheelAngle=c.spokes.rotation.z=-turn*1.85;
    }else p.wheelAngle=0;
    const kind = vehicleKind(c.bay);
    p.seatForward = {car:0, taxi:0, bus:1.78, truck:2.17, van:1.28, pickup:.75}[kind];
    p.cycling = false;
    p.waterPose = undefined;
    p.vx = p.vz = p.stride = 0;
  }

  private stepOut(p: Player, c: Car, preferred: number) {
    p.carSeat = undefined;
    p.seatForward = 0;
    p.vx = p.vz = p.stride = 0;
    if(isBoat(c.bay)){
      const at=landing(c.x,c.z);
      const side=p.seatIndex%2?1:-1;
      const x=at.x+side*.38*Math.cos(c.rot),z=at.z-side*.38*Math.sin(c.rot);
      const offset=!sea(x,z,-.12)&&Math.hypot(x-c.x,z-c.z)<3.6;
      p.x=offset?x:at.x;p.z=offset?z:at.z;p.y=-.12;
      return;
    }
    const solid = this.game.groundObstacles();
    const {width,length}=vehicleBody(c);
    const gap=width+.56;
    for (const [side, end] of [
      [preferred * gap, -Math.floor(p.seatIndex/2)*.91],
      [-preferred * gap, 0],
      [preferred * gap, -0.9],
      [-preferred * gap, -0.9],
      [preferred * gap, length-.55],
      [-preferred * gap, length-.55],
      [preferred * gap, .9],
      [-preferred * gap, .9],
      [preferred * gap, -length+.55],
      [-preferred * gap, -length+.55],
      [0, -length-.55],
      [0, length+.55],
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
    p.y = ground(p.x,p.z);
  }

  private canDrive(x: number, z: number, rot: number, owner: number) {
    const current = this.cars.get(owner);
    const next = vehicleBody({x,z,rot,bay:current?.bay});
    if(isBoat(current?.bay)){
      for(const d of [-next.length+1,0,next.length-1])
        if(!sea(x+Math.sin(rot)*d,z+Math.cos(rot)*d,1))return false;
      return !this.blocksVehicle(next,current && vehicleBody(current),owner);
    }
    const from = current && vehicleBody(current);
    if (this.game.railway.blocksCar(next,from)) return false;
    if (this.game.boating.blocksCar(next,from)) return false;
    if (this.game.picnic.served && blocksMove(next,picnicFootprint,from)) return false;
    const reach = Math.hypot(next.length,next.width);
    for (const boxes of [carBanks,this.game.street.carTrees,this.game.roadObstacles()])
    for (const box of boxes) {
      if (x < box.x0-reach || x > box.x1+reach || z < box.z0-reach || z > box.z1+reach) continue;
      if (blocksMove(next,boxBody(box),from)) return false;
    }
    return !this.game.street.blocksVehicle(next,from) && !this.blocksVehicle(next,from,owner);
  }

  blocksVehicle(next: Body, from?: Body, ignoreOwner?: number, source?:THREE.Mesh) {
    for (const c of this.cars.values()) {
      if (source && atHome(c) && ((c.bay==='gardenVisitor' && source===this.game.street.gardenVisit.car) ||
          (c.bay==='bakeryVisitor' && source===this.game.street.bakeryVisit.car))) continue;
      if (c.owner === ignoreOwner || !c.mesh.visible) continue;
      if (blocksMove(next,vehicleBody(c),from)) return true;
    }
    return false;
  }

  private easeBackOntoBeachLane(c: Car, dz: number, distance: number, dt: number) {
    if (c.z >= 3.5 || c.z < BEACH_TURN.back || c.x < BEACH_TURN.left || c.x > BEACH_TURN.right) return false;
    const inPocket = c.z <= BEACH_TURN.front + .5;
    // In the narrow lane this is only needed for an existing overlap with the old edge or wall.
    if (!inPocket && this.canDrive(c.x, c.z, c.rot, c.owner)) return false;
    const axis = (dz < 0) !== this.reversing ? Math.PI : 0;
    const angle = Math.atan2(Math.sin(axis - c.rot), Math.cos(axis - c.rot));
    let heading = c.rot + THREE.MathUtils.clamp(angle, -dt, dt);
    const x = c.x + THREE.MathUtils.clamp(BEACH_LANE - c.x, -.7 * dt, .7 * dt);
    let z = c.z + Math.sign(dz) * Math.min(Math.abs(distance), dt);
    if (!this.canDrive(x, z, heading, c.owner)) {
      // A corner can block the bumper before it swings round. Use the clear turning space.
      if (!inPocket) return false;
      const mid = (BEACH_TURN.front + BEACH_TURN.back) / 2;
      z = c.z + THREE.MathUtils.clamp(mid - c.z, -dt, dt);
      if (!this.canDrive(x, z, heading, c.owner)) {
        heading = c.rot;
        if ((x === c.x && z === c.z) || !this.canDrive(x, z, heading, c.owner)) return false;
      }
    }
    c.x = x;
    c.z = z;
    c.rot = heading;
    this.speed = THREE.MathUtils.clamp(this.speed, -1, 1);
    return true;
  }

  /** A knock is never the end of the drive: slide along what was hit, and work the nose or tail free of it. */
  private slideOff(c: Car, heading: number, distance: number) {
    if (isBoat(c.bay)) return false;
    for (const a of [.3, -.3, .7, -.7, 1.15, -1.15]) {
      const step = distance * Math.cos(a), x = c.x + Math.sin(heading + a) * step, z = c.z + Math.cos(heading + a) * step;
      const nudge = Math.sign(a) * Math.min(.03, Math.abs(distance) * .25);
      for (const rot of [heading + nudge, heading, c.rot]) if (this.canDrive(x, z, rot, c.owner)) {
        c.x = x; c.z = z; c.rot = Math.atan2(Math.sin(rot), Math.cos(rot));
        this.speed *= 1 - .1 * Math.abs(a);
        return true;
      }
    }
    return false;
  }

  move(dt: number) {
    const c = this.current(),
      p = this.game.player;
    if (!c) return false;
    if (!this.mine(c.owner)) return true;
    const input = this.game.input,
      yaw = this.game.stage.behind && !this.game.stage.manualLook ? c.rot + Math.PI : this.game.stage.yaw;
    const dx = input.x * Math.cos(yaw) - input.y * Math.sin(yaw),
      dz = -input.x * Math.sin(yaw) - input.y * Math.cos(yaw);
    const strength = Math.min(1, Math.hypot(dx, dz));
    let target = 0,
      heading = c.rot;
    // Keyboard driving in rear view has separate pedals and steering. A held
    // steering key can turn the wheels at rest without rolling the vehicle.
    const keyboard = input.reversing || (this.game.stage.behind && input.keyboardTravel);
    const heavy = vehicleBody(c).length > 2.5;
    const topSpeed=c.bay==='speedboat'?17:c.bay==='yacht'?11:modelFor(c.bay)?.speed ?? (heavy?11.5:15);
    const steer = keyboard && !this.parking ? Math.sign(input.x) : 0;
    this.steering += (steer-this.steering)*(1-Math.exp(-dt*(steer ? 9 : 21)));
    if (Math.abs(this.steering)<.001) this.steering=0;
    if (keyboard && !this.parking) {
      if (!input.braking) target = input.reversing || input.y < 0 ? -BACKING : input.y > 0 ? topSpeed : 0;
      const grip = Math.min(1, Math.abs(this.speed)/2);
      const rate = (heavy ? 1.5 : 2.05) / (1 + .035*Math.abs(this.speed));
      heading -= Math.sign(this.speed)*this.steering*grip*rate*dt;
    } else if (!this.parking && !input.braking && strength > 0.025) {
      let delta = Math.atan2(dx, dz) - c.rot;
      delta = Math.atan2(Math.sin(delta), Math.cos(delta));
      const reverseAngle = this.reversing ? Math.PI / 2 - 0.12 : Math.abs(this.speed) < 0.45 ? Math.PI / 2 + 0.12 : 2.38;
      this.reversing = Math.abs(delta) > reverseAngle;
      if (this.reversing) delta -= Math.sign(delta) * Math.PI;
      const turn = Math.min(1, 0.35 + Math.abs(this.speed) / 1.4) * (heavy?1.5:2.05) * dt;
      heading += this.game.stage.behind ? turn * Math.sin(delta) : THREE.MathUtils.clamp(delta, -turn, turn);
      target = (this.reversing ? -BACKING : topSpeed) * strength * (0.32 + 0.68 * Math.max(0, Math.cos(delta)));
    }
    target *= this.game.save.settings.vehicleSpeed/100;
    if(c.x< -210 && c.z< -48 && target!==0){
      const grade=Math.tan(ridgeSlope(c.x,c.z))*Math.sin(c.rot)*Math.sign(target);
      target*=THREE.MathUtils.clamp(1-grade*1.65,.65,1.16);
    }
    if(c.fuel===0) target=THREE.MathUtils.clamp(target,-2,2);
    const startX=c.x,startZ=c.z,startRot=c.rot;
    const braking = this.speed * target < 0 || Math.abs(target) < Math.abs(this.speed);
    const change = dt * (input.braking ? 18 : braking ? 11 : 7);
    this.speed += THREE.MathUtils.clamp(target - this.speed, -change, change);
    if (this.parking && Math.abs(this.speed) < 0.12) {
      this.parking = false;
      this.speed = 0;
      this.request('park', c);
      return true;
    }
    // A held pedal must not keep restarting the motor against the same bumper.
    // Probe ahead only in the blocked direction so reverse remains immediate.
    if (this.stoppedDirection && Math.sign(target)!==this.stoppedDirection) this.stoppedDirection=0;
    if (!isBoat(c.bay) && Math.abs(this.speed)>.0001) {
      const direction=Math.sign(this.speed);
      const probe=direction*(Math.abs(this.speed)*dt+(this.stoppedDirection?.68:.24));
      const next=vehicleBody({...c,x:c.x+Math.sin(heading)*probe,z:c.z+Math.cos(heading)*probe,rot:heading});
      const from=vehicleBody(c);
      if(this.game.street.blocksVehicle(next,from)||this.blocksVehicle(next,from,c.owner)){
        this.stoppedDirection=direction;
        this.speed=0;
      }else this.stoppedDirection=0;
    }
    const distance = this.speed * dt;
    if (Math.abs(distance) > 0.00001) {
      const x = c.x + Math.sin(heading) * distance,
        z = c.z + Math.cos(heading) * distance;
      if (this.canDrive(x, z, heading, c.owner)) {
        c.x = x;
        c.z = z;
        c.rot = Math.atan2(Math.sin(heading), Math.cos(heading));
      } else {
        // Steering can swing the nose into a wall while the wheels still have a clear
        // way backward. Try rolling with the current heading before turning in place.
        const straightX = c.x + Math.sin(c.rot) * distance, straightZ = c.z + Math.cos(c.rot) * distance;
        if (heading !== c.rot && this.canDrive(straightX, straightZ, c.rot, c.owner)) {
          c.x = straightX;
          c.z = straightZ;
        } else {
          const aimingAlongLane = target !== 0 && Math.abs(dz) > Math.abs(dx);
          if (!(aimingAlongLane && this.easeBackOntoBeachLane(c, dz, distance, dt)) && !this.slideOff(c, heading, distance)) {
            if (heading !== c.rot && this.canDrive(c.x, c.z, heading, c.owner)) c.rot = heading;
            this.speed = 0;
          }
        }
      }
    }
    const turn=steer || Math.sin(startRot-c.rot)/dt*Math.sign(this.speed);
    if(!isBoat(c.bay))this.dashboard.tick(c,dt,Math.hypot(c.x-startX,c.z-startZ),this.speed,turn,!!this.stoppedDirection || input.braking || braking && Math.abs(this.speed)>.2);
    this.place(p, c, 'driver');
    p.vx = Math.sin(c.rot) * this.speed;
    p.vz = Math.cos(c.rot) * this.speed;
    return true;
  }

  /** Intersect the view line in each vehicle's own axes, even when parked diagonally. */
  clearSightline() {
    const {stage,player}=this.game;
    for(const c of this.cars.values()){
      if(!c.driving && c.mesh.visible && nearCar(c,player,14) && stage.cutVehicle(c.mesh,player))c.label.hidden=true;
    }
  }

  pushWalker(p: { x: number; z: number }, ignore?: Car) {
    let pushed = false;
    for (const c of this.cars.values()) {
      if (c === ignore || !c.mesh.visible || !nearCar(p, c, 4.2)) continue;
      const co = Math.cos(c.rot),
        si = Math.sin(c.rot),
        dx = p.x - c.x,
        dz = p.z - c.z;
      const local = { x: dx * co - dz * si, z: dx * si + dz * co };
      const {width,length}=vehicleBody(c);
      if (resolveCircle(local, 0.38, [{ x0: -width, x1: width, z0: -length, z1: length }])) {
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
      if (driver && !this.mine(c.owner)) {
        c.x = driver.x;
        c.z = driver.z;
        c.rot = driver.rot;
        this.place(driver,c,'driver');
      }
      this.placeGuests(c);
    }
  }

  trafficLimit(x: number) {
    let limit = -Infinity;
    for (const c of this.cars.values()) {
      if (!c.mesh.visible || isBoat(c.bay) || c.x>x || x-c.x>24) continue;
      const {length,width,rot}=vehicleBody(c);
      const sin=Math.abs(Math.sin(rot)),cos=Math.abs(Math.cos(rot));
      if (Math.abs(c.z-ROAD.westbound)<.99+width*cos+length*sin)
        limit=Math.max(limit,c.x+length*sin+width*cos+2.75);
    }
    return limit;
  }

  render(time?: number) {
    const { player: p, stage } = this.game;
    const houseReady = this.game.home.has('car');
    // A player taking a vehicle replaces the spare at that bay, never both at once.
    const sharedBays = !this.game.room || this.game.room.houseBays;
    if (sharedBays && this.baysDirty) {
      for (const [i,bay] of HOUSE_BAYS.entries()) {
        const spare = -1 - i;
        const assigned = [...this.cars.values()].some(c => c.owner > 0 && c.bay === bay);
        if (assigned && this.cars.has(spare)) this.remove(spare);
        if (!assigned && !this.cars.has(spare)) {
          const owner = !this.game.room && bay === 'garage' ? this.me : spare;
          this.add(owner,bay);
        }
      }
      this.baysDirty = false;
    } else if (!sharedBays && !this.cars.has(this.me)) this.add(this.me);
    const current = this.current();
    this.dashboard.show(current && !isBoat(current.bay) && this.mine(current.owner)?current:undefined);
    this.action = undefined;
    this.target = undefined;
    let best = Infinity;
    for (const c of this.cars.values()) {
      if(c.bay==='yacht'&&!this.game.save.home.built.yacht){c.mesh.visible=false;c.label.hidden=true;continue;}
      const model=modelFor(c.bay);
      if(model){
        const demo=c.bay===model.demo;
        if(!demo&&!this.game.home.has(model.bay)){c.mesh.visible=false;c.label.hidden=true;continue;}
        const color=this.game.motors.color(model,demo&&atHome(c));
        if(c.finish!==color){c.mesh.geometry=carGeometry(color,true,true);c.finish=color;}
      }
      if (!houseReady && !publicBay(c.bay)) {
        c.mesh.visible=false;
        c.label.hidden=true;
        continue;
      }
      if(visitorBay(c.bay)){
        const visit=c.bay==='gardenVisitor'?this.game.street.gardenVisit:this.game.street.bakeryVisit;
        visit.taken=!atHome(c);
        if(visit.taken || visit.parked) visit.car.visible=false;
        if(!visit.taken && !visit.parked){ c.mesh.visible=false; c.label.hidden=true; continue; }
      }
      c.mesh.visible = !atHome(c) || (sharedBays || c.owner === this.me);
      if (c.mesh.visible && atHome(c) && Math.abs(p.x-c.x)<90) {
        // A car returning home on re-entry waits for a bay a friend has actually parked in.
        for (const other of this.cars.values()) {
          if (other === c || atHome(other) || !nearCar(other,c,7.6)) continue;
          if (sharedBays ? blocksMove(vehicleBody(c),vehicleBody(other))
                         : nearCar(other,c,3.5)) {
            c.mesh.visible = false;
            break;
          }
        }
      }
      if(!c.driving&&c.spokes)c.spokes.rotation.z=0;
      if(c.wheels){
        const dx=c.x-c.mesh.position.x, dz=c.z-c.mesh.position.z;
        const travel=dx*Math.sin(c.rot)+dz*Math.cos(c.rot);
        const distance=c.driving && dx*dx+dz*dz<25 ? travel : 0;
        const keyboard=c===current && this.mine(c.owner) && this.game.stage.behind &&
          (this.game.input.keyboardTravel || this.steering!==0);
        const curvature=Math.abs(distance)>.001 ? Math.sin(c.rot-c.mesh.rotation.y)/distance : 0;
        const turn=keyboard ? -this.steering*.34 : THREE.MathUtils.clamp(Math.atan(2.31*curvature),-.34,.34);
        c.wheels.roll(distance,c.driving?turn:0);
      }
      c.mesh.position.set(c.x, chassisHeight(c), c.z);
      c.mesh.rotation.set(0,c.rot,ridgeSlope(c.x,c.z),'ZXY');
      c.lamps.visible = c.driving && !isBoat(c.bay);
      if(isBoat(c.bay)){
        const wake=c.mesh.getObjectByName('wake')!;
        wake.visible=c.driving && (this.mine(c.owner)?Math.abs(this.speed)>1:!!this.actor(c.owner)?.stride);
        wake.scale.x=1+.07*Math.sin((time??0)*.012);
      }else{
      const kind=vehicleKind(c.bay);
      if(kind==='car'||kind==='taxi')sweepGlass(c.mesh,c.driving && this.game.street.raining,time??0);
      drawFittings(c.trim,c,time??0);
      }
      if (publicBay(c.bay) && !nearCar(p,c,4.6)) {
        c.label.hidden=true;
        continue;
      }
      const top=vehicleBody(c).length>2.5 ? 3.15 : 1.78;
      projection.set(c.x, c.mesh.position.y + top, c.z).project(stage.camera);
      c.label.hidden =
        (!!c.bay?.endsWith('Demo') && atHome(c)) || !c.mesh.visible ||
        c.driving ||
        (c.owner < 0 && !!this.game.room && !publicBay(c.bay)) ||
        (atHome(c) && c.bay === 'garage' && !this.game.home.garageRevealed) ||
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
      if (d >= best || !this.atCar(c)) continue;
      if (this.canTake(c) || (c.driving && seats(c).includes(0))) {
        this.action = this.canTake(c) ? 'drive' : 'join';
        this.target = c;
        best = d;
      }
    }
    if (time !== undefined) this.game.street.beachLife?.tyreTracks.update(this.cars.values(), time);
    this.updateGuide();
    if (current) {
      this.target = current;
      this.action = this.mine(current.owner) ? 'park' : 'exit';
    }
    this.button.hidden = !this.action;
    if (this.action) {
      const title = this.parking
        ? 'Parking…'
        : isBoat(this.target?.bay) ? (this.action==='drive'?(this.target?.bay==='yacht'?'Pilot yacht':'Drive speedboat'):this.action==='join'?'Ride along':'Step ashore')
        : this.action==='park' && this.target?.bay?.endsWith('Demo') ? 'End test drive'
        : this.action==='drive' && this.target?.bay?.endsWith('Demo') ? 'Test drive'
        : this.action==='drive' && publicBay(this.target?.bay) ? 'Drive '+names[vehicleKind(this.target?.bay)].toLowerCase()
        : { drive: 'Drive my car', park: 'Park & get out', join: 'Ride along', exit: 'Get out' }[this.action];
      if (this.button.textContent !== title) this.button.textContent = title;
    }
  }
}
