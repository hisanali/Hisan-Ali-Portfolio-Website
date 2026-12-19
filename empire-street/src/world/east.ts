import {openWater} from '../gfx/open-water';
import * as THREE from 'three';
import {eastRoutes,islands,eastBlocks} from '../config/east';
import {Builder} from '../gfx/builder';
import {backdropBuilding,bench} from '../gfx/models';
import {NightBuilder} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import type {AABB} from './nav';

// One mipmapped surface avoids coplanar road slabs at bends and crossroads.
export function eastDistrict(scene:THREE.Scene,boxes:AABB[]){
  const canvas=document.createElement('canvas');
  canvas.width=2160;canvas.height=2400;
  const c=canvas.getContext('2d')!;
  c.scale(6,6); c.translate(-620,160);
  c.fillStyle='#83aa68';c.fillRect(620,-160,360,400);
  const routes=eastRoutes.map(s=>new Path2D(s));
  const circle=(x:number,z:number,r:number,color:string)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,z,r,0,2*Math.PI);c.fill();
  };
  for(let i=0;i<1800;i++)circle(622+i*97%309,-153+i*173%380,.3+(i%17)/10,'#82a665');
  for(const [x,z,w,h] of [[675,18,27,34],[722,18,62,34],[722,74,60,27],[805,19,40,32],[676,-80,73,35],[676,-24,71,22],[806,74,37,28],[720,154,77,20]]){
    c.fillStyle='#d1c5ae';c.fillRect(x,z,w,h);
    c.fillStyle='#e4dac4';c.fillRect(x+1,z+1,w-2,h-2);
  }
  // A footpath loops around the water and meets both sidewalks.
  c.beginPath();c.ellipse(811,-46,32,30,0,0,2*Math.PI);
  c.moveTo(811,-16);c.lineTo(811,3);c.moveTo(843,-46);c.lineTo(851,-46);
  c.strokeStyle='#d9bf93';c.lineWidth=3.4;c.stroke();
  c.lineJoin='round';
  for(const [color,w] of [['#e0d4bb',17],['#fff3db',12.5],['#505b66',11.9],['#f7eed6',10.6],['#505b66',10.3]] as const){
    if(w===12.5){
      c.strokeStyle='#bcafa0';c.lineWidth=.15;
      for(let x=622;x<932;x+=2)for(const z of [1.25,15.75])c.strokeRect(x,z-1,2,2);
    }
    c.strokeStyle=color;c.lineWidth=w;
    for(const r of routes)c.stroke(r);
  }
  c.setLineDash([2.6,2]);c.strokeStyle='#f4c55c';c.lineWidth=.19;
  for(const r of routes)c.stroke(r);
  c.setLineDash([]);
  for(const [x,z] of [[665,8.5],[712,8.5],[795,8.5],[855,8.5],[712,63],[665,63],[795,63],[712,112],[665,-34],[810,143]]){
    c.fillStyle='#505b66';c.fillRect(x-5,z-5,10,10);
    c.fillStyle='#f7eed4';
    for(let i=-4;i<=4;i++)for(const s of [-1,1])c.fillRect(x+s*7-.85,z+i-.24,1.7,.48);
  }
  // Turn arrows on the two-way approaches.
  for(const x of [640,665,712,795,855])for(const dir of [-1,1]){
    c.save();c.translate(x+dir*2.5,8.5-dir*13);c.scale(dir,dir);
    c.fillStyle='#fff2d9';c.fillRect(-.15,-1,.30,2);
    c.fill(new Path2D('M-.72 .6 L0 1.7 L.72 .6 Z'));c.restore();
  }
  for(const [x,z] of islands){
    circle(x,z,11,'#ecdfc8');circle(x,z,10,'#505b66');circle(x,z,3.5,'#ffebcc');circle(x,z,3.2,'#54865a');
    boxes.push({x0:x-2,x1:x+2,z0:z-2,z1:z+2});
  }
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(360,400),new THREE.MeshLambertMaterial({map}));
  ground.rotation.x=-Math.PI/2;ground.position.set(800,-.12,40);ground.receiveShadow=true;scene.add(ground);
  const b=new Builder(), lights=new NightBuilder();
  const solid=(x:number,z:number,w:number,d:number)=>boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
  function tree(x:number,z:number,h:number,fruit=false){
    b.cyl(.12,.22,h,0x765236,x,-.14,z,{seg:7});
    for(let i=0;i<3;i++)b.sphere(1.26,i?0x488557:0x327059,x+Math.cos(i*2)*.75,h+i*.3,z+Math.sin(i*2)*.7,{seg:7,rings:5});
    if(fruit)for(let i=0;i<8;i++)b.sphere(.14,0xffa231,x+1.48*Math.cos(i),h+.35,z+1.48*Math.sin(i),{seg:6,rings:4});
    solid(x,z,.34,.34);
  }
  for(const [x,z] of islands){
    b.cyl(2.8,3,.49,0xe4d1b5,x,-.14,z,{seg:24});
    b.cyl(2.65,2.65,.08,0x519faa,x,.35,z,{seg:24});
    for(let i=0;i<3;i++)b.torus(1.25,.13,0xd5a364,x,1.65,z,{ry:i*Math.PI/3,seg:22,rings:6});
    lights.halo(x,1.6,z,1.2,0xffc06b,.9);
  }
  for(const [x,z,w,d,h] of eastBlocks){
    backdropBuilding(b.push(x,-.12,z),w,h,d,h>14?0x7aa6b1:0xe6bb88,h);b.pop();solid(x,z,w,d);
    b.box(w+.7,.25,d+.7,0xf3ebd8,x,h-.12,z);
    b.box(w*.6,.22,2,0x396160,x,2.8,z+d/2+.7);
    for(const s of [-1,1])tree(x+s*(w*.5+2),z+3,2.7);
  }
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)tree(678+i*6,128+j*9,1.9+.36*Math.sin(i+j),true);
  for(let i=0;i<6;i++)for(const x of [817,839]){
    const z=75+i*6;
    b.cyl(.13,.25,4.1,0x966e4d,x,-.12,z,{seg:7});
    for(let k=0;k<9;k++)b.sphere(1,0x377954,x+Math.cos(k*.7),3.97,z+Math.sin(k*.7),{sx:1.55,sz:.38,sy:.16,ry:-k*.7,seg:6,rings:4});
    solid(x,z,.4,.4);
    if(i%2===0){bench(b.push(x+2,-.12,z));b.pop();solid(x+2,z,1.7,.55);}
  }
  b.cyl(1,1,.04,0xe7d2a4,811,-.149,-46,{sx:27,sz:25,seg:64});
  openWater(scene,'lake',811,-.078,-46,26,23);
  for(const side of [-1,1]){
    const x=811+side*4;
    bench(b.push(x,-.12,-13.6,Math.PI));b.pop();solid(x,-13.6,1.8,.6);
    tree(x+side*3,-12,3.2);
    for(let i=0;i<9;i++){
      const a=.19+i*.135;
      const xx=811+side*Math.sin(a)*26,zz=-46+Math.cos(a)*24;
      if(xx>801.4&&xx<806.6)continue; // Keep the fishing deck clear.
      b.sphere(.55,0x968b78,xx,-.06,zz,{sy:.6,seg:7,rings:4});
      for(let k=-1;k<=1;k++)b.cyl(.025,.07,.64+.2*Math.sin(i+k),0x719148,xx+k*.21,-.1,zz+.46,{seg:5});
    }
  }
  for(let i=-26;i<=26;i+=2){
    const d=46*Math.sqrt(1-(i/26)**2);
    if(d>0)solid(811+i,-46,2,d);
    if(i%4===0)tree(811+i,-46-d*.5-5,2.8);
  }
  for(const x of [665,712,795,855])for(const z of [21,46,77,96,127,156]){
    if(x===795&&z>77||x===712&&z>=127||x===855&&z>=127)continue;
    b.cyl(.06,.12,3.8,0x39494a,x-6,-.12,z,{seg:8});
    b.box(.44,.62,.44,0xffe3ad,x-6,3.6,z);
    b.cyl(.06,.44,.28,0x37484d,x-6,4.22,z,{seg:6});
    lights.halo(x-6,3.85,z,.85,0xffcc85,.9);
  }
  for(const [x,z,name] of [[632,1,'EAST BAY'],[652,16,'SOLSTICE  ↓'],[676,1,'WILLOW LAKE'],[690,104,'CITRUS GROVE']] as const){
    const sign=signMesh(name,'#18554f','#fff2cc',5,.98);
    sign.position.set(x,2.35,z);sign.rotation.y=-Math.PI/2;scene.add(sign);
    for(const s of [-1,1])b.box(.1,2.8,.1,0x414e51,x+.07,-.12,z+2*s);
  }
  b.addSpatialMeshes(scene,40);scene.add(lights.build());
}
