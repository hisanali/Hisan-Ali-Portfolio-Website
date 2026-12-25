import * as THREE from 'three';
import {Builder} from './builder';

const blades=new Builder();
{
  const x=0;
  blades.box(.022,.36,.018,0x263138,x,0,0);
  blades.box(.035,.34,.023,0x152131,x,.14,0);
}
const geometry=blades.geometry(),rubber=new THREE.MeshLambertMaterial({vertexColors:true});
// Both blades sweep in the plane of the windscreen. Allocate only on first rain.
export function sweepGlass(car:THREE.Mesh,on:boolean,t:number){
  let pivot=car.userData.wipers as THREE.Group | undefined;
  if(!on){if(pivot)pivot.visible=false;return;}
  if(!pivot){
    pivot=new THREE.Group();
    const own=car.userData.screen as [number,number,number]|undefined,slope=own?.[2]??car.userData.glassSlope??-.27;
    if(own)pivot.position.set(0,own[0],own[1]);
    else pivot.position.set(0,.84,car.userData.openCar?.65:1.018+.05*Math.tan(slope));
    pivot.rotation.x=slope;
    for(const x of [-.12,.45]){
      const blade=new THREE.Mesh(geometry,rubber);
      blade.position.x=x;
      pivot.add(blade);
    }
    car.add(pivot);
    car.userData.wipers=pivot;
  }
  pivot.visible=true;
  for(const blade of pivot.children)blade.rotation.z=1.38*(.5+.5*Math.cos(t*6.4));
}
