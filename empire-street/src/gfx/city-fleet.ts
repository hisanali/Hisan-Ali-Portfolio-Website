import { crown, rod } from './car-styles';
import { BOARDS, cityBus, litSaloon } from './heavy';
import { apartmentLights } from './night';
import * as THREE from 'three';
import { Builder, MAT, crafting } from './builder';
import { CAB_PAINT, carMesh, truckMesh, vanMesh } from './models';
import { pickupMesh } from './furniture-pickup';
import { signMesh } from './labels';
import { carGroundShadow } from './car-shadow';
import type { VehicleKind } from '../online/home-car';

let inside:THREE.BufferGeometry|undefined;
function minibus(color:number) {
  const b=new Builder(); cityBus(b,color);
  const bus=b.mesh(MAT.solid,true);
  const route=signMesh('01  CITY LOOP','#182c3d','#ffcf67',1.2,.2);
  route.position.set(0,BOARDS.front.y,BOARDS.front.z); route.rotation.x=BOARDS.front.lean;
  const shadow=carGroundShadow();
  shadow.scale.set(1.18,1,1.45);
  const rear=signMesh('01  CITY LOOP','#182c3d','#ffcf67',1.0,.17);
  rear.position.set(0,BOARDS.rear.y,BOARDS.rear.z);
  rear.rotation.set(-BOARDS.rear.lean,Math.PI,0);
  if(!inside) { const l=new Builder(); litSaloon(l,true); inside=l.geometry(); }
  bus.add(route,rear,shadow,new THREE.Mesh(inside,apartmentLights[0]));
  return bus;
}

type Spot=[number,number,number];
/** Four corners of clear glass, seen from both sides. */
function pane(c:Spot[]){
  const g=new THREE.BufferGeometry(), u=new THREE.Vector3(...c[1]).sub(new THREE.Vector3(...c[0])), n=u.cross(new THREE.Vector3(...c[3]).sub(new THREE.Vector3(...c[0]))).normalize();
  g.setAttribute('position',new THREE.Float32BufferAttribute(c.flat(),3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(c.flatMap(()=>[n.x,n.y,n.z]),3)); g.setAttribute('color',new THREE.Float32BufferAttribute(c.flatMap(()=>[.7,.85,.88]),3));
  g.setIndex([0,1,2,0,2,3,2,1,0,3,2,0]); return g;
}
/** The city's taxi: the street saloon in cab yellow, a checkered band along its flanks and a lit sign on the roof. */
function cab():THREE.Mesh {
  const taxi=carMesh(CAB_PAINT), b=new Builder(), trim=0x202933;
  for(const side of [-1,1]) for(let i=0;i<22;i++) for(let j=0;j<2;j++) if((i+j)%2) b.box(.007,.045,.075,0x15171b,side*.9005,.6+j*.045,-.87+i*.075,{k:'lacquer'});
  b.box(.52,.022,.17,trim,0,1.348,-.28,{r:.01}); b.box(.46,.135,.125,0xffeeae,0,1.366,-.28,{r:.03,k:'plain'});
  taxi.add(b.mesh(MAT.solid,true));
  for(const side of [-1,1]){ const sign=signMesh('TAXI','#ffefac','#302924',.4,.115); sign.position.set(0,1.434,-.28+side*.0645); sign.rotation.y=side<0?Math.PI:0; taxi.add(sign); }
  return taxi;
}
export function fleetMesh(kind:VehicleKind,color:number):THREE.Mesh {
  if(kind==='bus') return minibus(color);
  if(kind==='pickup') return pickupMesh(color);
  if(kind==='van') return vanMesh(color);
  if(kind==='truck') return truckMesh(color);
  if(kind!=='taxi') return carMesh(color,true);
  if(crafting()) return cab();
  const taxi=carMesh(CAB_PAINT,true), b=new Builder(),trim=0x202933,CHROME=0xd8d1be;
  // One frame runs up from the windscreen, along the roof and down to the boot on either side, so the driver
  // and the fare can still be seen through the glass between.
  const windshield=taxi.children.find(o=>o instanceof THREE.Mesh && o.material===MAT.glass) as THREE.Mesh;
  windshield.geometry=pane([[-.75,.87,.65],[.75,.87,.65],[.665,1.7,.31],[-.665,1.7,.31]]);
  windshield.scale.set(1,1,1); windshield.position.set(0,0,0); windshield.rotation.x=0;
  const panes=new Builder(), ROOF=1.76, EDGE=.69;
  for(const side of [-1,1]){
    const path=new THREE.CatmullRomCurve3(([[.795,.86,.68],[.75,1.28,.5],[.705,1.65,.335],[EDGE,ROOF,.2],[EDGE,ROOF+.012,-.35],[EDGE,ROOF,-.95],[.705,1.65,-1.1],[.75,1.28,-1.25],[.795,.86,-1.4]] as const).map(([x,y,z])=>new THREE.Vector3(side*x,y,z)));
    const rail=new THREE.TubeGeometry(path,44,.034,8); rail.deleteAttribute('uv'); b.custom(rail,CAB_PAINT,0,0,0,{k:'coat'});
    rod(b,[side*.795,.88,-.42],[side*(EDGE+.005),ROOF,-.4],.026,trim);
    rod(b,[side*.8,.895,.62],[side*.8,.895,-1.34],.012,CHROME);
    panes.custom(pane([[.79,.89,.62],[.79,.89,-1.34],[.71,1.7,-1.04],[.71,1.7,.28]].map(([x,y,z])=>[side*x,y,z]) as Spot[]),0xb1d8df,0,0,0);
    for(let i=0;i<12;i++)for(let j=0;j<2;j++)b.box(.012,.058,.1,(i+j)%2?0x15171b:0xffedbd,side*.899,.585+j*.058,-.6+i*.1);
  }
  panes.custom(pane([[-.75,.89,-1.36],[.75,.89,-1.36],[.665,1.7,-1.07],[-.665,1.7,-1.07]]),0x95c1ce,0,0,0);
  taxi.add(panes.mesh(MAT.glass,false));
  b.custom(crown(1.44,1.36,.075),CAB_PAINT,0,ROOF+.008,-.375); b.box(1.36,.03,1.24,0xd9cfba,0,ROOF-.02,-.375,{r:.012});
  b.box(.66,.04,.2,trim,0,ROOF+.064,-.31,{r:.018});
  b.box(.6,.19,.17,0xffeeae,0,ROOF+.095,-.31,{r:.035});
  taxi.add(b.mesh(MAT.solid,true));
  for(const side of [-1,1]){
    const sign=signMesh('TAXI','#ffefac','#302924',.54,.165);
    sign.position.set(0,ROOF+.19,-.31+side*.089);
    sign.rotation.y=side<0?Math.PI:0;
    taxi.add(sign);
  }
  return taxi;
}
