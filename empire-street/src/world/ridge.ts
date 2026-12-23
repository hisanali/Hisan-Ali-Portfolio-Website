import {relief,skyline} from '../gfx/alpine-relief';
import {ridgeVillage,docks} from './ridge-village';
import {drift,spruce} from '../gfx/understory';
import {openWater} from '../gfx/open-water';
import { NightBuilder } from '../gfx/night';
import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { bench } from '../gfx/models';
import { signMesh } from '../gfx/labels';
import { ridgeHeight, summit } from '../config/ridge';
import { ROAD } from '../config/road';
import type { AABB } from './nav';

import {roadSurface} from '../gfx/surfaces';

export function gradedRoad(scene:THREE.Scene,west:number,east:number,near:number,far:number,wet:{value:number}){
  const road=roadSurface(east-west,near,far,wet,[5.6,10.8]);
  road.geometry.dispose();
  const grid=new THREE.PlaneGeometry(east-west,far-near,(east-west)/2,1);
  grid.rotateX(-Math.PI/2);
  const pos=grid.attributes.position;
  road.position.set((west+east)/2,0,(near+far)/2);
  for(let i=0;i<pos.count;i++)pos.setY(i,ridgeHeight(road.position.x+pos.getX(i))-.12);
  grid.computeVertexNormals();
  road.geometry=grid;
  scene.add(road);
}

export function buildRidge(scene: THREE.Scene, obstacles: AABB[],wet={value:0}) {
  gradedRoad(scene,-208,-80,ROAD.near,ROAD.far,wet);
  const lights = new NightBuilder();
  const b = new Builder(), wood = 0x895336;
  // Fit each cross-section to the same grade used by wheels and pedestrians.
  for (let x=-80; x>-208; x-=2) {
    const a=ridgeHeight(x), h=ridgeHeight(x-2);
    function strip(z0:number,z1:number,offset:number,color:number) {
      b.fin([[-2,-.48],[0,-.48],[0,a+offset],[-2,h+offset]],z1-z0,color,x,0,(z0+z1)/2);
    }
    strip(-6,0,-.035,0x8eaf66);
    strip(0,ROAD.near,0,0xd8c5a6);
    if(x%8===0)for(const z of [1.68,14.14]){
      b.box(.13,.76,.13,0xf6efdc,x,a,z);
      b.box(.14,.21,.14,0x31373b,x,a+.47,z);
      b.box(.15,.082,.095,0xffbe4b,x,a+.54,z);
    }
    strip(ROAD.far,16,0,0xd8c5a6);
    strip(16,23,-.035,0x88aa62);
    const angle=Math.atan((a-h)/2);
    for(const z of [2.7,13.2,...(x%4===0?[ROAD.centre]:[])])
      b.box(Math.hypot(2,a-h),.012,.105,z===ROAD.centre?0xffce66:0xfbf2dc,x-1,(a+h)/2-.105,z,{rz:angle});
    for(const z of [-5.3,21.4]){
      b.box(.15,1.06,.15,wood,x,a-.09,z);
      for(const y of [.39,.85]) b.box(Math.hypot(2,a-h),.1,.09,wood,x-1,(a+h)/2+y,z,{rz:angle});
    }
  }
  obstacles.push({x0:-210,x1:-80,z0:-70,z1:-5.2},{x0:-210,x1:-80,z0:21.3,z1:52},
    {x0:-55,x1:-43,z0:-12,z1:-1});
  const pine=(x:number,y:number,z:number,s:number)=>spruce(b,x,y,z,s);
  for(let i=0;i<35;i++){
    const x=-60-i*3.4, y=ridgeHeight(x);
    for(const z of [-4,19]){
      if (z<0 && ((x< -137 && x> -161) || (x< -59 && x> -79))) continue;
      const pz=z+Math.sin(i*4);
      pine(x,y-.1,pz,.75+.41*Math.cos(i*7)**2);
      if(x<-80)drift(b,x,y-.035,pz+(z<0?1:-1),1.35,'alpine',a=>ridgeHeight(a)-.035);
      obstacles.push({x0:x-.2,x1:x+.2,z0:pz-.2,z1:pz+.2});
      b.sphere(.61,0x88827a,x+.84,y,pz,{sy:.62,seg:6,rings:4});
    }
  }
  const peaks=new Builder();
  // Alpine lake, layered rock faces and a snowy skyline beyond the timber rail.
  b.box(126,.3,71,0x3999a6,-147,-1,-41);
  openWater(scene,'ridge',-147,-.68,-41,63,35.5);
  openWater(scene,'ridge',-169,3.77,-35.5,41,29.5);
  // A high tarn tucked behind a rocky spur above the lower valley.
  b.box(82,4.5,59,0x369fab,-169,-.75,-35.5);
  for(let i=0;i<9;i++) b.sphere(5.7,0x65776b,-127,1,-9-i*4,{seg:8,sy:.9});
  b.box(146,.35,45,0x799e5f,-151,-.56,45);
  for(let i=0;i<35;i++) b.sphere(6,0x66865b,-79-i*3,ridgeHeight(-79-i*3)-5,23,{seg:7});
  for(let i=0;i<60;i++){
    const x=-210+i*2.1;
    b.sphere(4.8,0x697267,x,ridgeHeight(x)-4.45,-6,{seg:7,rings:5,sz:.74});
    const water=x < -128 ? 3.75 : -.7;

    if(i%4===0){
      const h=10+10*Math.sin(i*3.7)**2;
      const mz=-45+5*Math.sin(i*3);
      relief(peaks,x,-2,mz,15,h*1.43,12);
      relief(peaks,x+4,-2,mz+7,12,h*.76,7,false);
    }
    const bank=-31+2*Math.sin(i*.72);
    b.sphere(5.3,0x537757,x,water-1.25,bank,{sy:.55,seg:9});
    for(let j=0;j<3;j++) pine(x+j*.66,water+.84,bank+j*.93,.6+.8*Math.sin(i*13+j)**2);
    if(i%3===0 && !docks.some(px=>Math.abs(px-x)<7)){
      const z=-18-4*Math.sin(i);
      b.sphere(3.2,0x548569,x,water-.4,z,{sy:.44,seg:9});
      pine(x,water+.82,z,.95);
    }
  }
  scene.add(skyline(peaks));
  // Rolling foothills beyond the southern timber rail.
  for(let i=0;i<14;i++){
    const px=-88-i*8.4;
    relief(b,px,-.7,39+Math.sin(i)*3,15,8+6*Math.sin(i*2.1)**2,13,false);
  }
  const {x,z,height:y}=summit;
  for(let i=0;i<19;i++) b.box(.41,.08,5.1,i%2?0xbc885b:0xc89265,x+(i-9)*.42,-.035+y,-2.55);
  bench(b.push(x,y+.045,z,Math.PI)); b.pop();
  obstacles.push({x0:x-.8,x1:x+.8,z0:z-.25,z1:z+.25});
  for(const side of [-1,1]){
    const px=x+side*3.42;
    b.cyl(.075,.125,2.3,0x344244,px,y,-3.6);
    b.box(.4,.5,.4,0xffdf91,px,y+2.3,-3.6);
    lights.halo(px,y+2.55,-3.6,.64,0xffc57e,.85);
    for(const dx of [-.19,.19]) b.box(.035,.51,.035,0x344244,px+dx,y+2.3,-3.4);
    for(let i=0;i<6;i++){
      const bx=px+side*(.8+i*.36), bz=-3.1+Math.sin(i*5);
      b.sphere(.43,0x427653,bx,y+.16,bz,{seg:7,rings:5});
      for(let j=0;j<4;j++) b.sphere(.089,j%2 ? 0xffbc5c : 0xf8d7cc,bx+.23*Math.sin(j*2),y+.51,bz+.2*Math.cos(j*2),{seg:6});
    }
    b.cyl(.04,.39,.27,0x344244,px,y+2.8,-3.6,{seg:4});
    obstacles.push({x0:px-.15,x1:px+.15,z0:-3.75,z1:-3.45});
  }
  for(const [px,title] of [[-41,'← PINE RIDGE'],[-141,'PINE RIDGE']] as const){
    const py=ridgeHeight(px);
    for(const dx of [-1.32,1.32]) b.box(.15,2.26,.15,wood,px+dx,py,-.45);
    b.box(3.56,1.1,.16,0x895336,px,py+1.21,-.45);
    const sign=signMesh(title,'#184b42','#ffecb0',3.4,.97,'LAKE OVERLOOK');
    sign.position.set(px,py+1.76,-.35);
    scene.add(sign);
    obstacles.push({x0:px-1.75,x1:px+1.75,z0:-.55,z1:-.35});
  }
  // Keep the watch deck open in front of both seats.
  for(let i=0;i<=16;i++){
    const u=i/16, px=x-3.42+6.84*u, py=y+2.46-2.8*u*(1-u);
    if(i<16) b.box(.435,.023,.023,0x47332b,px+.214,py-.078*(1-2*u),-3.6,{rz:Math.atan(.41*(2*u-1))});
    if(i%2) {
      b.sphere(.078,0xffcc74,px,py-.085,-3.6,{seg:7});
      lights.halo(px,py-.085,-3.6,.19,0xffda8f,.9);
    }
  }
  ridgeVillage(b,lights);
  scene.add(lights.build());
  b.addSpatialMeshes(scene,24);
}
