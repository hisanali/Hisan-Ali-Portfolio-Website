import {runningGear,headlamps,grille} from './coach-trim';
import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { CAB_PAINT, carMesh, truckMesh, vanMesh } from './models';
import { pickupMesh } from './furniture-pickup';
import { signMesh } from './labels';
import { carGroundShadow } from './car-shadow';
import type { VehicleKind } from '../online/home-car';

function minibus(color:number) {
  const b=new Builder(), glass=0x21394b, ivory=0xfff4da;
  b.box(2.04,2.02,5.32,ivory,0,.38,0,{r:.16});
  b.box(2.07,.68,5.36,color,0,.4,0,{r:.09});
  b.box(2.105,.239,5.323,color,0,2.301,0,{r:.113});
  b.sphere(1,ivory,0,2.433,0,{sx:1.045,sy:.272,sz:2.654,seg:20,rings:10});
  b.box(2.03,.074,.352,color,0,2.385,2.594,{r:.035});
  b.box(.064,1.038,.045,ivory,0,1.139,2.703);
  runningGear(b,color,1.119,.41,[-1.65,1.65]);
  headlamps(b,.712,.779,2.685,.165);
  grille(b,2.686,.798,.85,.368);
  for(let j=-2;j<=2;j++)b.sphere(.047,0xffbb46,j*.355,2.489,2.624,{seg:8});
  for(const side of [-1,1]){
    for(let i=0;i<5;i++) b.box(.045,.93,.91,glass,side*1.023,1.23,-2+i,{r:.02});
    b.box(.058,.073,5.04,0xffb83c,side*1.02,1.11,0);
    b.box(1.78,.92,.055,glass,0,1.23,side*2.652,{r:.026});
    b.box(2.08,.17,.14,0x374552,0,.32,side*2.65,{r:.05});
    for(const z of [-2,-1,0,1,2]){
      if(side===1&&(z===0||z===1))continue;
      b.box(.093,.101,.884,ivory,side*1.023,1.212,z,{r:.044});
      b.box(.062,.051,.782,0x8c5b38,side*1.049,1.225,z,{r:.025});
    }
    b.box(.2,.42,.04,0xe74940,side*.83,.58,-2.69);
    b.box(.15,.33,.19,glass,side*1.115,1.6,2.22,{r:.04});
  }

  // Rear destination panel and louvred engine hatch.
  b.box(1.92,.10,.25,color,0,2.31,-2.61,{r:.045});
  b.box(.38,.065,.06,0xff6241,0,2.2,-2.67);
  b.box(.5,.14,.05,0xffdf91,0,.57,-2.7);
  for(let i=0;i<4;i++) b.box(1.18,.033,.05,glass,0,.80+i*.076,-2.695);
  for(const side of [-1,1]){
    b.box(.18,.085,.055,0xffb633,side*.83,1.01,-2.695);

    for(let i=0;i<5;i++) b.box(.047,.064,.79,0x56768b,side*1.035,2,-2+i);
  }
  // Low-floor entrance, split glazing and a contrasting step edge.
  for(const z of [.08,.68]){
    b.box(.048,1.87,.59,0x182732,1.058,.36,z);
    b.box(.028,1.45,.48,0x416273,1.086,.6,z);
    b.box(.026,.19,.48,0x72949c,1.105,1.78,z);
    b.box(.03,.035,.49,0xffc060,1.108,.53,z);
  }
  b.box(.14,.09,1.34,0x384751,1.054,.32,.38);
  for(const s of [-1,1]){
    b.box(.04,.75,.05,0x152736,s*.43,1.29,2.7,{rz:s*.53});
    b.box(.44,.045,.05,0xd0d9d7,s*.69,.61,2.69);
    b.box(.24,.046,.07,0x22343b,s*1.016,1.9,2.22);
    b.box(.04,.13,4.83,glass,s*1.047,2.17,0);
    for(const z of [-2,-1,0,1,2]){
      if(s===1&&(z===0||z===1))continue;
      b.box(.024,.17,.87,0x4c7182,s*1.052,1.78,z);
      b.box(.025,.053,.87,0x14242e,s*1.053,1.55,z);
    }
    for(const z of [-1.65,1.65]){

      b.box(.04,.065,.2,0xffb74b,s*1.044,.62,z*.56);
    }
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
  const taxi=carMesh(CAB_PAINT,true), b=new Builder(),trim=0x202933;
  const windshield=taxi.children.find(o=>o instanceof THREE.Mesh && o.material===MAT.glass)!;
  windshield.scale.y=2.14;
  windshield.position.set(0,1.398,.48);
  const panes=new Builder();
  for(const side of [-1,1]){
    const x=side*.735;
    b.box(.07,1.15,.07,CAB_PAINT,x,.82,.48,{rx:-.27});
    b.box(.09,1.11,.085,trim,x,.84,-.44);
    b.box(.13,1.19,.15,CAB_PAINT,x,.81,-1.22,{rx:.37});
    b.box(.084,.068,2.03,trim,x,.85,-.395,{r:.022});
    b.box(.075,.07,1.42,trim,x,1.895,-.36);
    panes.fin([[-1.41,.91],[.61,.91],[.335,1.92],[-1.02,1.92]],.012,0xb1d8df,x,0,0,{ry:-Math.PI/2});
    b.box(.021,.14,2.01,trim,side*.893,.565,-.24);
    for(let i=0;i<18;i++)for(let j=0;j<2;j++)if((i+j)%2===0)
      b.box(.024,.066,.109,0xffedbd,side*.894,.57+j*.066,-1.176+i*.11);
    for(const z of [-1.02,-.22])b.box(.04,.048,.19,trim,side*.875,.765,z,{r:.017});
  }
  panes.box(1.42,1.14,.019,0x95c1ce,0,.865,-1.22,{rx:.37});
  taxi.add(panes.mesh(MAT.glass,false));
  b.box(1.58,.115,1.62,CAB_PAINT,0,1.92,-.36,{r:.056});
  b.sphere(1,0xffedc3,0,2.006,-.36,{sx:.789,sy:.096,sz:.816,seg:18,rings:8});
  b.box(.81,.063,.34,trim,0,2.06,-.31,{r:.03});
  b.box(.74,.24,.25,0xffeeae,0,2.115,-.31,{r:.04});
  taxi.add(b.mesh(MAT.solid,true));
  for(const side of [-1,1]){
    const sign=signMesh('TAXI','#ffefac','#302924',.68,.21);
    sign.position.set(0,2.235,-.31+side*.13);
    sign.rotation.y=side<0?Math.PI:0;
    taxi.add(sign);
  }
  return taxi;
}
