import {surfRack} from '../gfx/beachfront';
import type * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {nightLens} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import {palm} from '../gfx/models';
import {coastGates, SEAFRONT, COAST_OFFSET} from '../config/coast';
import {SHORE} from './beach';
import type {Street} from './street';

export function corniche(scene:THREE.Scene,street:Street){
  const b=new Builder(), lights=new Builder();
  const bone=0xf2e4c7,blue=0x165669;
  const block=(x:number,z:number,w:number,d:number)=>street.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
  const w=SHORE.right-SHORE.left,mid=SHORE.left+w/2;
  b.box(w,.065,1.76,0x398d89,mid,-.14,-39);
  for(const z of [-38.18,-39.81])b.box(w,.008,.063,bone,mid,-.072,z);
  for(let x=245;x<300;x+=3)b.box(1.28,.009,.055,0xe5efdc,x,-.072,-39);
  for(const x of coastGates){
    for(let j=0;j<16;j++)b.box(2.96,.008,.37,bone,x,-.094,-33.18+j*.89);
    for(const side of [-1,1]){
      const px=x+side*2.45;
      b.cyl(.043,.065,2.3,blue,px,-.09,-37.6,{seg:8});
      b.box(.54,.52,.1,blue,px,1.98,-37.6);
      for(const dz of [-.065,.065]){
        lights.box(.33,.055,.021,bone,px,2.226,-37.6+dz);
        lights.box(.055,.24,.021,bone,px,2.1,-37.6+dz);
      }
      block(px,-37.6,.16,.16);
    }
  }
  for(const x of [249,259,273,282,296]){
    b.cyl(.64,.51,.41,0xc5966c,x,-.09,-37.08,{seg:12});
    palm(b.push(x,.31,-37.08),.86+(x%4)*.08,x%3-.9);b.pop();
    block(x,-37.08,1.18,1.18);
    for(let i=0;i<6;i++)b.sphere(.21,0x51865d,x+.42*Math.sin(i*1.047),.38,-37.08+.42*Math.cos(i*1.047),{seg:6,rings:4});
  }
  for(const [x,s] of [[237,1],[303,-1]]){
    const z=-34.59;
    b.cyl(.063,.092,4.65,blue,x,-.1,z,{seg:8});
    b.box(.11,.105,3.8,blue,x,4.38,z+1.86);
    const sign=signMesh('CORNICHE','#135869','#ffefc3',3.42,.94,'BEACH ACCESS');
    sign.rotation.y=-s*Math.PI/2;sign.position.set(x-s*.08,3.86,z+1.95);
    scene.add(sign);block(x,z,.19,.19);
  }
  // Flush timber access from the cycle path to the old beach walk.
  const end=-19.03-COAST_OFFSET;
  for(let z=-40.06;z>end;z-=.32){
    const x=267+1.6*Math.sin(Math.PI*(z+40)/(end+40))**2;
    b.box(2.25,.038,.309,Math.round(z*3)%3 ? 0xd7ae79 : 0xc79a65,x,-.097,z);
  }
  for(let i=0,x=SEAFRONT.left+7;x<SEAFRONT.right-6;i++,x+=18+(i*7)%11){
    const center=x>239 && x<302;
    if(center)continue;
    const z=-53.5-1.2*Math.cos(i*2);
    palm(b.push(x,-.096,z,i*1.7),.92+.1*(i%4),.6*Math.sin(i));b.pop();
    block(x,z,.44,.44);
    if(i%3===0){
      palm(b.push(x+2,-.096,z-1,i),.76,.45);b.pop();
      block(x+2,z-1,.4,.4);
    }
  }
  for(const x of [249,259,277,293]){
    palm(b.push(x,-.096,-45,x),1,.55);b.pop();
    block(x,-45,.44,.44);
  }
  for(let i=0,x=SEAFRONT.left+10;x<SEAFRONT.right-5;i++,x+=21+(i%3)*4){
    const z=x>240 && x<302 ? -51 : -61.3;
    const tint=[0xd96144,0x29888d,0xe9ac39,0x4678ab][i%4];
    b.cyl(.038,.05,2.18,bone,x,-.096,z,{seg:7});
    b.cone(1.55,.62,tint,x,1.98,z,{seg:10});
    block(x,z,.12,.12);
    for(const side of [-1,1]){
      b.box(.77,.019,1.83,bone,x+side*.82,-.094,z-.54);
      for(const dz of [-1.28,.2])b.box(.77,.009,.1,tint,x+side*.82,-.074,z+dz);
    }
  }
  // The two beach stations sit against the building side of the dry-sand route.
  const timber=0x975838, coral=0xda493b;
  b.push(193,-.096,-53.5);
  for(const side of [-1,1]){
    for(const dz of [-1,1])b.box(.15,3.56,.15,timber,side*1.4,0,dz);
    b.box(.1,.87,2,bone,side*1.39,1.21,0);
    b.box(.1,.83,2,0x265463,side*1.39,2.08,0);
    b.torus(.35,.092,coral,side*1.52,1.68,0,{ry:Math.PI/2,seg:18});
    b.box(.1,.12,1.66,timber,side*.54,.54,-1.83,{rx:-.76});
  }
  b.box(3.48,.17,2.7,timber,0,1.04,0);
  for(const dz of [-1,1]){
    b.box(2.8,.85,.1,coral,0,1.21,dz);
    b.box(2.8,.85,.1,0x265463,0,2.06,dz);
    for(const dx of [-.7,.7])b.box(.075,.86,.13,bone,dx,2.05,dz);
    b.box(2.8,.48,.13,bone,0,2.91,dz);
  }
  b.box(.54,.15,.04,bone,0,1.57,-1.07);
  b.box(.15,.54,.04,bone,0,1.38,-1.08);
  for(let i=0;i<6;i++)b.box(1.14,.075,.26,bone,0,.13+i*.18,-2.34+i*.19);
  b.box(3.72,.17,3.06,coral,0,3.38,0);
  b.cyl(.035,.045,1.56,bone,-1,3.55,0,{seg:7});
  b.fin([[0,0],[1.07,.27],[0,.55]],.034,0xffbf33,-1,4.5,0);
  lights.box(2.7,.046,.095,0xffdc96,193,3.24,-54.77);
  b.pop();
  block(193,-53.5,3.48,2.7);
  block(193,-55.4,1.16,1.14);

  b.push(330,-.096,-53.4,Math.PI);
  for(const dx of [-2.3,2.3])for(const dz of [-1,1])
    b.box(.14,2.68,.14,timber,dx,0,dz);
  for(let j=0;j<13;j++)
    b.box(.41,.115,2.95,j%2?bone:0x1d938b,(j-6)*.41,2.66,0,{rx:.115});
  b.box(4.7,1.79,.09,blue,0,.15,-1);
  for(let j=-11;j<=11;j++)b.box(.14,1.75,.08,timber,j*.2,.16,-.91);
  b.push(-1.04,.025,.45,Math.PI,1.22);surfRack(b,0,0);b.pop();
  b.box(2,.89,.85,0x288881,1.16,0,.6);
  b.box(2.16,.11,.99,bone,1.16,.89,.6);
  for(let i=0;i<3;i++)b.torus(.32,.115,i===1?bone:0xff9841,1.59,1.13+i*.23,.56,{rx:Math.PI/2,seg:16});
  b.pop();
  lights.box(4.1,.045,.1,0xffe0a1,330,2.37,-54.49);
  block(330,-53.4,4.76,2.24);
  b.addSpatialMeshes(scene,48,true);
  scene.add(lights.mesh(nightLens,false));
}
