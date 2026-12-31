import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {randomLook,PLAYER_LOOK,type CharacterRenderer,type Pose} from '../gfx/characters';
import {carMesh} from '../gfx/models';
import {vehicleLamps,setCarSignals} from '../gfx/night';
import {sweepGlass} from '../gfx/wipers';
import {signMesh} from '../gfx/labels';
import {tourTraffic,passCyclist} from './pass-traffic';
import {ridgeHeight} from '../config/ridge';
import {ROAD} from '../config/road';
import type {Site} from './site';
import type {Street} from './street';

type Point={x:number;z:number};
type Blocked=(mesh:THREE.Mesh,x:number,z:number,rot:number,spawn?:boolean)=>boolean;
const still:Pose={phase:0,stride:0,hop:0,sitting:false,carrying:false};
const courier={...PLAYER_LOOK,shirt:0x188778,bag:0xf16b35,hatColor:0x168973};
const crew={...PLAYER_LOOK,shirt:0xff932b,hatColor:0xffcd35,bag:0};
const seller={...PLAYER_LOOK,shirt:0xf4e6d2,apron:0x19796f,bag:0};
const smooth=THREE.MathUtils.smoothstep;

// A neighbourhood schedule uses game hours. Cars wait when another vehicle occupies
// the street, keeping the same resident and the same journey after the obstruction.
function commute(from:number,to:number){
  const dir=Math.sign(to-from);
  const lane=dir>0?ROAD.eastbound:ROAD.westbound;
  // Both curb bays face into the road. A shallow S at each end keeps the car
  // aligned with the route as it leaves the bay and turns back toward the shop.
  const path=[[from,.68],[from,2.4],[from+dir*5,lane-.6],[from+dir*10,lane],
    [to-dir*10,lane],[to-dir*5,lane-.6],[to,2.4],[to,.68]];
  return new THREE.CatmullRomCurve3(path.map(([x,z])=>new THREE.Vector3(x,0,z)));
}
class Resident{
  private routes=[commute(0,58),commute(58,29),commute(29,0)];
  private point=new THREE.Vector3();
  private tangent=new THREE.Vector3();
  car:THREE.Mesh;
  lamps!:THREE.Group;
  delay=0;
  previous?:number;
  look={...PLAYER_LOOK,bag:0,scale:.91};
  constructor(private home:number,private offset:number,scene:THREE.Scene,street:Street){
    this.look.shirt=offset?0xc96447:0x4299af;
    this.car=carMesh(offset?0x477994:0xbf6748,true);
    this.lamps=vehicleLamps('car',.02,this.car);this.car.add(this.lamps);
    this.car.visible=false;
    scene.add(this.car);
    street.trackRoadVehicle(this.car);
    const b=new Builder();
    for(const [dx,title] of [[0,''],[29,'FARM SHOP'],[58,'SAWMILL']] as const){
      const x=home+dx;
      b.push(x,26,-7);
      b.box(9,3.5,6,title?0xc59b69:0xb86f48,0,0,0);
      for(let j=0;j<11;j++)b.box(9,.038,.06,0x79442c,0,.2+j*.29,3);
      for(const s of [-1,1]){
        b.box(5.18,.23,7.1,0x31474b,2.32*s,4,0,{rz:-s*.4});
        b.box(2,1.52,.19,0x533e36,s*2.6,.83,3);
        for(const d of [-.44,.44])b.box(.8,1.29,.12,0xffdc95,s*2.6+d,.95,3.1);
      }
      b.fin([[-4.5,0],[4.5,0],[0,1.94]],6,0x8d5034,0,3.45,0);
      b.box(1.55,2.45,.18,0x30464b,0,0,3.11);
      b.box(1.1,1.23,.05,0x89aeaa,0,.94,3.23);
      b.box(2.4,.06,6,0xd7bd96,0,-.04,6);
      b.box(6,.06,3.4,0x91928b,0,-.04,7.35);
      for(const s of [-1,1]){
        b.box(2.5,.37,.56,0x734434,s*2.6,.42,3.4);
        for(let i=0;i<7;i++){
          b.sphere(.23,0x488351,s*2.6+i*.32-.96,.86,3.4,{seg:6,rings:4});
          b.sphere(.105,i%2?0xffab45:0xdd5241,s*2.6+i*.32-.96,1,3.53,{seg:5,rings:4});
        }
        for(let j=0;j<4;j++)b.box(.13,.96,.13,0xe5c494,s*(5+j*1.5),0,4);
        for(const h of [.25,.69])b.box(4.6,.12,.1,0xc39868,s*7.25,h,4);
        b.cyl(.24,.32,2.1,0x5f4631,s*6.3,0,1,{seg:7});
        for(let j=0;j<3;j++)b.cyl(.08,1.8-j*.3,2.5,0x29664a,s*6.3,1+j*1.18,1,{seg:7});
        street.obstacles.push({x0:x+s*7.25-2.3,x1:x+s*7.25+2.3,z0:-3.12,z1:-2.9});
      }
      b.pop();
      street.obstacles.push({x0:x-4.5,x1:x+4.5,z0:-10,z1:-3.73});
      if(title){
        const label=signMesh(title,'#243d40','#ffe5ba',4,.84);
        label.position.set(x,29.08,-3.7);scene.add(label);
      }
    }
    b.addSpatialMeshes(scene,28);
  }
  draw(chars:CharacterRenderer,clock:number,time:number,dt:number,rain:boolean,blocked:Blocked){
    const t=(clock*240-this.offset-this.delay+2400)%240;
    const jump=this.previous===undefined||Math.abs(t-this.previous)>1;
    // Leave for the mill, stop for groceries on the return leg, then park at home.
    const [index,start,end]=t<158?[0,69,84]:t<187?[1,162,173]:[2,192,203];
    const u=THREE.MathUtils.clamp((t-start)/(end-start),0,1);
    const path=this.routes[index];
    path.getPointAt(u,this.point);
    path.getTangentAt(u,this.tangent);
    const x=this.home+this.point.x,z=this.point.z;
    const angle=Math.atan2(this.tangent.x,this.tangent.z);
    // Reverse from the bay, then steer through the turn. Both parked poses face the curb.
    const heading=angle+(index===0?-1:1)*Math.PI*(1-smooth(u,.02,.23));
    if(blocked(this.car,x,z,heading,jump)){
      if(jump)this.car.visible=false;
      else this.delay=(this.delay+dt)%240;
      return;
    }
    this.previous=t;this.car.visible=true;
    this.car.position.set(x,ridgeHeight(x)-.12*smooth(z,2,2.52),z);
    this.car.rotation.y=heading;
    const driving=t>=start&&t<end;
    this.lamps.visible=driving;
    setCarSignals(this.car,driving&&(u<.23||u>.72)&&time%1<.5,driving?smooth(u,.8,1):0);
    sweepGlass(this.car,driving&&rain,time);
    if(driving){
      chars.draw(x,this.car.position.y,z,heading,this.look,{...still,sitting:true,carSeat:'driver'});
    }else{
      const leaving=t<start;
      const walk=leaving?smooth(t,start-3,start):1-smooth(t,end,end+3);
      if(walk>0)chars.draw(x+1.2*walk,26,-3.7+4.3*walk,leaving?0:Math.PI,this.look,{...still,phase:time*9,stride:1,umbrella:rain,groceryBasket:t>180});
    }
  }
}

export class CityLife{
  private tours:ReturnType<typeof tourTraffic>;
  private residents:Resident[]=[];
  private neighbours=Array.from({length:16},()=>({...randomLook(),bag:0}));
  private shutters=new Map<Site,THREE.Mesh>();
  private stalls=[-40.8,-228,-460,-575];
  constructor(private street:Street,private scene:THREE.Scene){
    this.tours=tourTraffic(scene,street);
    for(const [x,offset] of [[-591,0],[-511,9]])this.residents.push(new Resident(x,offset,scene,street));
    const b=new Builder();
    for(const x of this.stalls){
      const y=ridgeHeight(x);
      const z=x> -80?-1.45:17.8;
      b.push(x,y,z,x> -80?Math.PI:0);
      b.box(2.52,.79,1,0x995935,0,0,0);
      for(const side of [-1,1])b.cyl(.05,.05,2.26,0x594534,side*1.18,0,0);
      for(let i=-4;i<=4;i++)b.box(.32,.12,2, i%2?0xffe1aa:0xdb5335,i*.32,2.14,0,{rx:-.19});
      for(let i=-4;i<=4;i++)for(let j=-1;j<=1;j++)b.sphere(.14,i<0?0xf7b337:0x81b348,i*.26,.9,j*.26,{seg:6,rings:4});
      b.pop();
      street.obstacles.push({x0:x-1.3,x1:x+1.3,z0:z-.55,z1:z+.55});
    }
    for(const x of [-220,-549]){
      const y=ridgeHeight(x);
      for(let i=0;i<5;i++){
        const px=x-3+i*1.5;
        b.box(.44,.06,.44,0x343a40,px,y,14.65);
        b.cyl(.04,.2,.62,0xff6123,px,y+.06,14.65,{seg:8});
        b.cyl(.094,.129,.13,0xfff6df,px,y+.34,14.65,{seg:8});
        b.box(1.3,.17,.6,0x9c9686,px,y,16.9);
      }
      b.box(3,.085,.7,0x4f5553,x,y,16);
      street.obstacles.push({x0:x-3.3,x1:x+3.3,z0:14.4,z1:17.2});
    }
    b.addSpatialMeshes(scene,32);
  }
  draw(chars:CharacterRenderer,sites:Site[],player:Point,clock:number,time:number,dt:number,blocked:Blocked){
    const rain=this.street.raining;
    if(player.x< -130){
      this.tours(dt,player,blocked);
      if(clock>.24&&clock<.85){
        for(let i=0;i<9;i++){
          const q=passCyclist(time,i);
          if(q.z>0||Math.hypot(q.x-player.x,q.z-player.z)>53)continue;
          chars.draw(q.x,q.y,q.z,q.rot,this.neighbours[i],{...still,phase:time,pedal:time*6.9,wheel:time*15.23});
        }
        if(Math.hypot(player.x+445,player.z+215)<45){
          chars.draw(-447,84,-215.5,0,seller,{...still,gesture:'pour',phase:time*2});
          for(let k=0;k<3;k++)chars.draw(-439+k*5,84,-215+Math.sin(time*.6+k),.45*k,this.neighbours[k],{...still,phase:time*4,lookAround:.45*Math.cos(time+k)});
        }
      }
    }
    // Only use seats actually built in the unlocked districts.
    if(Math.abs(player.z-15)<31)for(const [index,seat] of this.street.streetSeats.entries()){
      if(Math.abs(seat.x-player.x)>39||(!seat.stop&&(rain||clock<.247||clock>.86)))continue;
      const pair=!seat.stop&&index%2===0;
      for(let i=0;i<(pair?2:1);i++){
        const side=i?1:-1,t=time+index*2.4;
        const listening=pair&&Math.sin(t*.91)*side>0;
        const look=this.neighbours[(2*index+i)%this.neighbours.length];
        chars.draw(seat.x+(pair?side*.435:0),.195,15.22,Math.PI+(pair?side*.51:0),look,
          {...still,sitting:true,phase:t*1.7+i,lookAround:pair?side*.38:.36*Math.sin(t*.63),
            gesture:listening?'watch':undefined,wave:pair&&!listening&&Math.sin(t*1.82)>.78?side:undefined});
      }
    }
    for(const visit of [this.street.gardenVisit,this.street.bakeryVisit])
      sweepGlass(visit.car,rain&&visit.car.visible&&!visit.parked&&!visit.taken,time);
    for(const r of this.residents)r.draw(chars,clock,time,dt,rain,blocked);
    for(const x of this.stalls)if(Math.abs(player.x-x)<65&&clock>.24&&clock<.87){
      const local=x> -80;
      chars.draw(x,ridgeHeight(x),local?-2.34:18.7,local?0:Math.PI,seller,{...still,phase:time*2,gesture:'pour'});
      chars.draw(x+.52,ridgeHeight(x+.52),local?-.38:16.68,local?Math.PI:0,courier,{...still,phase:time,groceryBasket:true,umbrella:rain});
    }
    if(clock>.25&&clock<.76)for(const x of [-220,-549])if(Math.abs(player.x-x)<64){
      chars.draw(x,ridgeHeight(x),15.65,0,crew,{...still,phase:time*5,gesture:'inspect'});
      chars.draw(x+2,ridgeHeight(x+2),15.7,Math.PI,crew,{...still,phase:time*2,gesture:'marshal'});
    }
    if(clock>.23&&clock<.91){
      const x=((time*5.8+680)%1200)-680;
      for(let i=0;i<12;i++){
        const px=((x+680+i*100)%1200)-680;
        if(Math.abs(px-player.x)<65)chars.draw(px,ridgeHeight(px)-.12,ROAD.cycle,Math.PI/2,courier,{...still,phase:time,pedal:time*8,wheel:time*18});
      }
    }
    for(const site of sites){
      const p=site.doorFront(),side=site.south?-1:1,z=p.z-side*1.7;
      let panel=this.shutters.get(site);
      if(!site.owned||Math.abs(player.x-p.x)>68||site.def.departures){if(panel)panel.visible=false;continue;}
      const closed=(clock>.95||clock<.225)&&Math.hypot(player.x-p.x,player.z-z)>4&&!site.doorBusy();
      if(!panel&&!closed)continue;
      if(!panel){
        const b=new Builder(),w=site.def.shell.door[1]-site.def.shell.door[0];
        for(let i=0;i<16;i++)b.box(w,.153,.075,i===15?0x364247:0x748591,0,-(i+1)*.16,0);
        panel=b.mesh();panel.position.set(p.x,2.6,z+.135*side);
        panel.scale.y=.001;this.scene.add(panel);this.shutters.set(site,panel);
      }
      panel.scale.y=THREE.MathUtils.clamp(panel.scale.y+dt*(closed?.55:-3),.001,1);
      panel.visible=panel.scale.y>.002;
    }
  }
}
