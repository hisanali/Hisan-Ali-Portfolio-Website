import * as THREE from 'three';
import {carMesh,CAR_COLORS} from '../gfx/models';
import {vehicleLamps,setCarSignals} from '../gfx/night';
import {sweepGlass} from '../gfx/wipers';
import type {Street} from './street';
import {eastRoutes} from '../config/east';

type Point={x:number;z:number};

// Sample the painted perimeter once. Distance along each lane drives wheel speed through bends.
function lane(direction:number){
  const road=document.createElementNS('http://www.w3.org/2000/svg','path');
  road.setAttribute('d',eastRoutes[1]);
  const length=road.getTotalLength(),curve=new THREE.CatmullRomCurve3([],true);
  for(let i=0;i<Math.ceil(length/3);i++){
    const distance=length*i/Math.ceil(length/3);
    const p=road.getPointAtLength(distance);
    const ahead=road.getPointAtLength((distance+.4)%length);
    const angle=Math.atan2(ahead.y-p.y,ahead.x-p.x);
    // Take the outside of the fountain island on the north approach.
    const offset=direction*(2.5+(p.x<670?3.6*Math.exp(-((p.y+34)**2)/76):0));
    curve.points.push(new THREE.Vector3(p.x+Math.sin(angle)*offset,-.12,p.y-Math.cos(angle)*offset));
  }
  if(direction<0)curve.points.reverse();
  curve.arcLengthDivisions=1200;
  return curve;
}

export function bayTraffic(scene:THREE.Scene,street:Street,blocked:(mesh:THREE.Mesh,x:number,z:number,rot:number)=>boolean){
  const lanes=[lane(1),lane(-1)];
  const cars=Array.from({length:8},(_,i)=>{
    const route=lanes[i%2],length=route.getLength(),u=(i+.3)/8;
    const mesh=carMesh(CAR_COLORS[i%CAR_COLORS.length]);
    mesh.add(vehicleLamps('car',.01,mesh));
    route.getPointAt(u,mesh.position);
    const v=route.getTangentAt(u);
    mesh.rotation.y=Math.atan2(v.x,v.z);
    scene.add(mesh);
    street.trackRoadVehicle(mesh);
    return {mesh,route,length,u,speed:6.5};
  });
  const next=new THREE.Vector3(),ahead=new THREE.Vector3();
  return (dt:number,playerX:number,player:Point|undefined,friends:readonly Point[]|undefined,time:number,rain:boolean)=>{
    if(playerX<500&&!friends?.some(p=>p.x>500))return;
    for(const car of cars){
      const {mesh,route,length,u}=car;
      const p=mesh.position;
      route.getPointAt((u+5/length)%1,ahead);
      const rot=Math.atan2(ahead.x-p.x,ahead.z-p.z);
      const crossing=(q:Point)=>{
        const dx=q.x-p.x,dz=q.z-p.z;
        const along=dx*Math.sin(rot)+dz*Math.cos(rot);
        return along>0&&along<6&&Math.abs(dx*Math.cos(rot)-dz*Math.sin(rot))<1.65;
      };
      const stop=!!(player&&crossing(player))||friends?.some(crossing)||
        blocked(mesh,ahead.x,ahead.z,rot);
      const junction=Math.abs(p.z-8.5)<10||Math.abs(p.z+34)<10&&p.x<680;
      const clearance=(car.speed===0?1.35:.74)+car.speed*dt;
      route.getPointAt((u+clearance/length)%1,next);
      const close=blocked(mesh,next.x,next.z,rot);
      const target=stop?0:junction?4:7;
      car.speed+=THREE.MathUtils.clamp(target-car.speed,-10*dt,3*dt);
      const progress=(u+car.speed*dt/length)%1;
      route.getPointAt(progress,next);
      const heading=Math.atan2(ahead.x-next.x,ahead.z-next.z);
      if(close||blocked(mesh,next.x,next.z,heading)){
        car.speed=0;
      }else{
        car.u=progress;
        p.copy(next);
        mesh.rotation.y=heading;
      }
      setCarSignals(mesh,false,stop||car.speed===0?1:car.speed>target ? .5 : 0);
      sweepGlass(mesh,rain&&Math.abs(playerX-p.x)<45,time);
    }
  };
}
