import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { carMesh, truckMesh, vanMesh } from './models';
import { pickupMesh } from './furniture-pickup';
import { signMesh } from './labels';
import { carGroundShadow } from './car-shadow';
import type { VehicleKind } from '../online/home-car';

function minibus(color:number) {
  const b=new Builder(), glass=0x21394b, ivory=0xfff4da;
  b.box(2.04,2.02,5.32,ivory,0,.38,0,{r:.16});
  b.box(2.07,.68,5.36,color,0,.4,0,{r:.09});
  b.box(2.11,.15,5.29,color,0,2.35,0,{r:.065});
  b.box(1.38,.14,1.75,0xd5dada,0,2.5,-.58,{r:.05});
  for(let i=0;i<6;i++) b.box(1,.016,.062,0x657280,0,2.641,-1.1+.2*i);
  for(const side of [-1,1]){
    for(let i=0;i<5;i++) b.box(.045,.93,.91,glass,side*1.023,1.23,-2+i,{r:.02});
    b.box(.058,.073,5.04,0xffb83c,side*1.02,1.11,0);
    b.box(1.78,.92,.055,glass,0,1.23,side*2.652,{r:.026});
    b.box(2.08,.17,.14,0x374552,0,.32,side*2.65,{r:.05});
    for(const z of [-1.65,1.65]){
      b.cyl(.41,.41,.24,0x212431,side*.987,.29,z,{rz:Math.PI/2});
      b.cyl(.23,.23,.045,0xcbd0c9,side*1.114,.386,z,{rz:Math.PI/2});
    }
    b.box(.36,.19,.04,0xffefbb,side*.71,.69,2.69);
    b.box(.2,.42,.04,0xe74940,side*.83,.58,-2.69);
    b.box(.15,.33,.19,glass,side*1.115,1.6,2.22,{r:.04});
  }
  for(let i=-1;i<=1;i++) b.box(.82,.045,.036,glass,0,.65+i*.104,2.69);
  // Rear destination panel and louvred engine hatch.
  b.box(1.92,.10,.25,color,0,2.31,-2.61,{r:.045});
  b.box(.38,.065,.06,0xff6241,0,2.2,-2.67);
  b.box(.5,.14,.05,0xffdf91,0,.57,-2.7);
  for(let i=0;i<4;i++) b.box(1.18,.033,.05,glass,0,.80+i*.076,-2.695);
  for(const side of [-1,1]){
    b.box(.18,.085,.055,0xffb633,side*.83,1.01,-2.695);
    b.box(.19,.05,4.65,ivory,side*.73,2.495,0,{r:.02});
    for(let i=0;i<5;i++) b.box(.047,.064,.79,0x56768b,side*1.035,2,-2+i);
  }
  const bus=b.mesh(MAT.solid,true);
  const route=signMesh('01  CITY LOOP','#182c3d','#ffcf67',1.52,.28);
  route.position.set(0,2.23,2.7);
  const shadow=carGroundShadow();
  shadow.scale.set(1.18,1,1.45);
  const rear=signMesh('01  CITY LOOP','#182c3d','#ffcf67',1.2,.24);
  rear.position.set(0,1.95,-2.70);
  rear.rotation.y=Math.PI;
  bus.add(route,rear,shadow);
  return bus;
}

export function fleetMesh(kind:VehicleKind,color:number):THREE.Mesh {
  if(kind==='bus') return minibus(color);
  if(kind==='pickup') return pickupMesh(color);
  if(kind==='van') return vanMesh(color);
  if(kind==='truck') return truckMesh(color);
  if(kind!=='taxi') return carMesh(color,true);
  const taxi=carMesh(0xf4b840,true), b=new Builder();
  for(const side of [-1,1]){
    for(let i=0;i<14;i++) for(let j=0;j<2;j++)
      b.box(.026,.085,.105,(i+j)%2?0x222637:0xfff5cf,side*.895,.57+j*.085,-.72+i*.105);
    b.box(.056,1.06,.065,0x283542,side*.73,.74,-.49);
  }
  b.box(1.59,.085,.59,0xf4b840,0,1.74,-.49,{r:.04});
  b.box(.74,.24,.25,0xffeeae,0,1.82,-.49,{r:.04});
  taxi.add(b.mesh(MAT.solid,true));
  for(const side of [-1,1]){
    const sign=signMesh('TAXI','#ffefac','#302924',.68,.21);
    sign.position.set(0,1.94,-.49+side*.13);
    sign.rotation.y=side<0?Math.PI:0;
    taxi.add(sign);
  }
  return taxi;
}
