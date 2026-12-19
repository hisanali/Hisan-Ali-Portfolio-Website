import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {NightBuilder} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import {tram,bridgeRise} from '../config/ridge';
import type {Player} from './actors';
import type {AABB} from './nav';

const dark=0x253c3c,brass=0xe7ad57,wood=0x905734,cream=0xffebbd;
const lineHeight=(u:number)=>tram.base+2.92+Math.min(u,1-u,.25)*40-1.2*Math.sin(Math.PI*Math.max(0,Math.min(1,(u-.25)*2)));
function rail(b:Builder,x:number,y:number,x1:number,y1:number,z:number,w:number,color:number){
  b.box(Math.hypot(x1-x,y1-y)+.018,w,w,color,(x+x1)/2,(y+y1-w)/2,z,{rz:Math.atan2(y1-y,x1-x)});
}
function bridge(b:Builder,lights:NightBuilder,boxes:AABB[]){
  const deck=(x:number)=>tram.base+bridgeRise(x,30);
  for(let i=0;i<176;i++){
    const x=-537+i*.5;
    b.box(.489,.14,3.2,i%3?0xb77c4c:0xc38b58,x+.25,deck(x+.25)-.14,30,{rz:Math.atan(2*(deck(x+.5)-deck(x)))});
  }
  for(const x of [-542,-444]){
    b.box(9.98,.045,3.12,0xc9aa7b,x,25.958,30);
    for(const z of [28.49,31.51])b.box(9.98,.06,.11,wood,x,25.955,z);
  }
  for(const z of [28.44,31.56]){
    boxes.push({x0:-537,x1:-449,z0:z-.1,z1:z+.1});
    for(const x of [-525,-461]){
      b.box(.44,7.6,.49,dark,x,25.84,z);
      b.box(.52,.34,.58,brass,x,32.98,z);
      b.box(.31,.49,.36,cream,x,33.32,z);
      lights.halo(x,33.56,z,.73,0xffc367,.9);
    }
    const cable=(x:number)=>Math.abs(x+493)>32 ? 33-(Math.abs(x+493)-32)*.48 : 28.15+4.85*((x+493)/32)**2;
    for(let x=-537;x< -449;x+=2){
      rail(b,x,cable(x),x+2,cable(x+2),z,.095,dark);
      for(const h of [.36,.71,1.05])rail(b,x,deck(x)+h,x+2,deck(x+2)+h,z,h===1.05?.11:.045,h===1.05?wood:dark);
      b.box(.09,1.12,.09,wood,x,deck(x),z);
      if((x+537)%4===0){
        b.box(.043,cable(x)-deck(x)-1,.043,dark,x,deck(x)+1,z);
        b.box(.14,.18,.14,cream,x,deck(x)+1.1,z);
        lights.halo(x,deck(x)+1.18,z,.42,0xffbe6c,.72);
      }
    }
  }
  for(const x of [-525,-461])b.box(.48,.36,3.6,dark,x,32.62,30);
}

export class FallsCrossing{
  private cars:THREE.Mesh[]=[];
  docked=false;
  remaining=0;
  constructor(scene:THREE.Scene,boxes:AABB[]){
    const b=new Builder(),lights=new NightBuilder();
    bridge(b,lights,boxes);
    for(const x of [tram.x,tram.end]){
      // Keep walkers on the approach while the cabins cross the platform.
      boxes.push({x0:x-2.95,x1:x+2.95,z0:22.98,z1:28.13});
      for(let j=0;j<23;j++)b.box(6,.1,.295,j%2?wood:0xaf7142,x,25.91,21.2+j*.31);
      b.box(5.91,.02,.13,brass,x,26.013,22.83);
      for(const side of [-1,1]){
        b.box(1.5,.76,.14,dark,x+side*2.13,26.02,22.96);
        b.box(1.54,.065,.17,brass,x+side*2.13,26.78,22.96);
        b.box(.18,1.12,.18,dark,x+side*1.37,26.02,22.96);
        b.box(.17,.15,.17,cream,x+side*1.37,27.14,22.96);
        lights.halo(x+side*1.37,27.21,22.96,.42,0xffc279,.86);
      }
      for(const side of [-1,1]){
        const px=x+side*2.8;
        b.box(.21,3.8,.21,dark,px,26,22.1);
        boxes.push({x0:px-.14,x1:px+.14,z0:22,z1:22.2});
      }
      b.box(6.1,.26,.34,dark,x,29.62,22.1);
      b.box(6.5,.13,6.9,dark,x,29.88,24.7);
      b.box(6.57,.1,6.97,brass,x,30.01,24.7);
      for(const side of [-1,1])b.box(.21,3.91,.21,dark,x+side*2.8,26,27.9);
      b.box(.12,.9,3.37,dark,x,29,25.5);
      const sign=signMesh('FALLS EXPRESS','#153d3b','#ffeab3',4.8,.86);
      sign.rotation.y=Math.PI;sign.position.set(x,29.47,21.86);scene.add(sign);
    }
    for(const u of [.25,.75]){
      const x=tram.x+(tram.end-tram.x)*u;
      b.cyl(.23,.45,13.18,dark,x,25.78,25.5,{seg:8});
      b.box(.46,.3,4.5,dark,x,38.93,25.5);
      for(const z of [24,27])b.cyl(.28,.28,.24,brass,x,38.93,z,{rx:Math.PI/2});
    }
    for(const [index,z] of [24,27].entries()){
      for(let j=0;j<32;j++){
        const dx=(tram.end-tram.x)/32;
        rail(b,tram.x+j*dx,lineHeight(j/32),tram.x+(j+1)*dx,lineHeight((j+1)/32),z,.061,dark);
      }
      const car=new Builder(),paint=index?0x13756c:0xc3442e;
      car.box(2.36,.21,2.07,paint,0,-.15,0,{r:.09});
      car.box(1.85,.43,.65,0x5f392a,0,.06,-.19,{r:.08});
      car.box(1.84,.57,.15,0xb57645,0,.39,-.47,{r:.055});
      for(const s of [-1,1]){
        car.box(.11,.72,2,paint,s*1.09,.05,0);
        car.box(2.23,.51,.1,paint,0,.05,s*.96);
        car.box(2.25,.065,.11,cream,0,.56,s*.96);
        for(const k of [-1,1])car.box(.084,1.99,.084,dark,1.07*s,.06,k*.94);
      }
      car.box(2.4,.16,2.13,cream,0,2.05,0,{r:.07});
      car.box(.16,.74,.18,dark,0,2.21,0);
      car.box(.65,.15,.2,dark,0,2.83,0);
      const mesh=car.mesh();scene.add(mesh);this.cars.push(mesh);
    }
    b.addSpatialMeshes(scene,36);scene.add(lights.build());
  }
  update(seconds:number,player:Player,friends:Player[]){
    const t=seconds%48;
    this.docked=t<12;
    this.remaining=Math.ceil((this.docked?12:48)-t);
    const f=THREE.MathUtils.smoothstep(t,12,28)-THREE.MathUtils.smoothstep(t,32,48);
    for(const [i,car] of this.cars.entries()){
      const u=i?1-f:f;
      car.position.set(tram.x+(tram.end-tram.x)*u,lineHeight(u)-2.92,tram.z+i*3);
    }
    const seat=(p:Player)=>{
      if(p.restSpot?.kind!=='gondola')return;
      const {x,y,z}=this.cars[0].position;
      p.cabin={x:x+(p.restSpot.x-tram.x),y:y+.06,z:z-.13};
    };
    seat(player);friends.forEach(seat);
  }
}
