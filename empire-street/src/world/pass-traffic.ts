import * as THREE from 'three';
import {ridgeHeight,ridgeSlope,scenicRoad} from '../config/ridge';
import {fleetMesh} from '../gfx/city-fleet';
import {carMesh,CAR_COLORS} from '../gfx/models';
import {setCarSignals,vehicleLamps} from '../gfx/night';
import type {Street} from './street';

type Point={x:number;z:number};
type Blocked=(mesh:THREE.Mesh,x:number,z:number,rot:number)=>boolean;

// Arc-length parametrisation keeps the coach from accelerating on long straights.
// Round off both main-road junctions and return via the eastbound carriageway.
function circuit(){
  const points=scenicRoad().slice(1,-1).map(([x,z])=>new THREE.Vector2(x,z));
  for(const x of [-605,-251])for(let i=0;i<=12;i++){
    const a=(i/12+(x===-251?1:0))*Math.PI/2;
    points.push(new THREE.Vector2(x-7*Math.cos(a),1.85+7*Math.sin(a)));
  }
  points.push(points[0]);
  const distances=[0];
  for(let i=1;i<points.length;i++)distances.push(distances[i-1]+points[i].distanceTo(points[i-1]));
  const total=distances[distances.length-1];
  function sample(d:number){
    d=(d+total)%total;
    let lo=0,hi=points.length-1;
    while(hi>lo+1){
      const m=(lo+hi)>>1;
      if(distances[m]<=d)lo=m;else hi=m;
    }
    return points[lo].clone().lerp(points[hi],(d-distances[lo])/(distances[hi]-distances[lo]));
  }
  function at(d:number,offset=2.05){
    const p=sample(d),t=sample(d+1.6).sub(sample(d-1.6)).normalize();
    const x=p.x+offset*t.y,z=p.y-offset*t.x;
    const y=ridgeHeight(x,z)-.12*THREE.MathUtils.smoothstep(z,2,2.65);
    return {x,y,z,rot:Math.atan2(t.x,t.y)};
  }
  return {at,total};
}
const route=circuit();
export function tourTraffic(scene:THREE.Scene,street:Street){
  const {at,total}=route;
  const tours=Array.from({length:13},(_,i)=>{
    const bus=i%5===0,mesh=bus?fleetMesh('bus',0x188779):carMesh(CAR_COLORS[i%CAR_COLORS.length]);
    mesh.add(vehicleLamps(bus?'bus':'car',.02,mesh));
    mesh.name=bus?'Cloud Peak shuttle':'Mountain traffic';
    mesh.visible=false;scene.add(mesh);street.trackRoadVehicle(mesh);
    return {d:total*(i+.46)/13,speed:0,mesh,bus};
  });
  return (dt:number,player:Point,blocked:Blocked)=>{
    for(const car of tours){
      const {mesh,d,bus}=car;
      const p=at(d);
      if(Math.abs(p.x-player.x)>96||Math.abs(p.z-player.z)>94){
        mesh.visible=false;car.d=(d+dt*6)%total;continue;
      }
      if(!mesh.visible){
        mesh.position.set(p.x,p.y,p.z);mesh.rotation.set(0,p.rot,ridgeSlope(p.x,p.z),'ZXY');
        if(blocked(mesh,p.x,p.z,p.rot)||Math.hypot(p.x-player.x,p.z-player.z)<9)continue;
        mesh.visible=true;car.speed=3;
      }
      const ahead=at(d+4+car.speed*.42),near=at(d+1.2);
      const occupied=(q:typeof p)=>Math.hypot(player.x-q.x,player.z-q.z)<(bus?3.5:2.75)||blocked(mesh,q.x,q.z,q.rot);
      const slow=Math.cos(ahead.rot-p.rot)<.961;
      const desired=occupied(ahead)||occupied(near)?0:slow?3.4:bus?6.1:7.4;
      car.speed+=THREE.MathUtils.clamp(desired-car.speed,-10*dt,2.6*dt);
      const next=at(d+dt*car.speed);
      if(occupied(next))car.speed=0;
      else{
        car.d=(d+car.speed*dt)%total;
        mesh.position.set(next.x,next.y,next.z);
        mesh.rotation.set(0,next.rot,ridgeSlope(next.x,next.z),'ZXY');
      }
      setCarSignals(mesh,false,car.speed>desired||!car.speed?1:0);
    }
  };
}
export function passCyclist(t:number,index:number){return route.at(t*4.6+index*route.total/9,3.84)}
