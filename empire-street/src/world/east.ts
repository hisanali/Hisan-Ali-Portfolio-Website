import {eastRoads} from './east-roads';
import {orchardLane} from './orchard-lane';
import {drift} from '../gfx/understory';
import {openWater} from '../gfx/open-water';
import * as THREE from 'three';
import {islands,eastBlocks} from '../config/east';
import {Builder} from '../gfx/builder';
import {cityBlock} from '../gfx/city-block';
import {bench} from '../gfx/models';
import {NightBuilder,nightLens} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import type {AABB} from './nav';

// One mipmapped surface avoids coplanar road slabs at bends and crossroads.
export function eastDistrict(scene:THREE.Scene,boxes:AABB[]){
  const canvas=document.createElement('canvas');
  canvas.width=2160;canvas.height=2400;
  const c=canvas.getContext('2d')!;
  c.scale(6,6); c.translate(-620,160);
  c.fillStyle='#83aa68';c.fillRect(620,-160,360,400);

  const circle=(x:number,z:number,r:number,color:string)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,z,r,0,2*Math.PI);c.fill();
  };
  // Paint the grass and worn orchard paths beneath all the road layers.
  for(let i=0;i<3200;i++){
    const x=800+180*Math.sin(i*49.71),z=40+200*Math.cos(i*19.19);
    circle(x,z,.5+(i%43)*.11,i%3?'#60895136':'#afcd6c47');
  }
  c.save();
  c.lineCap='round';
  for(const [width,color] of [[3.15,'#96a15e'],[2.48,'#b2a672'],[1.88,'#dabc86']] as const){
    c.beginPath();c.moveTo(687,118);c.bezierCurveTo(683,132,691,149,686,177);
    c.moveTo(671,142);c.bezierCurveTo(682,140,697,144,721,141);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  c.restore();
  for(const [x,z,w,h] of [[674,72,29,31],[674,-24,78,24],[675,18,27,34],[722,18,62,34],[722,74,60,27],[805,19,40,32],[676,-80,73,35],[676,-24,71,22],[806,74,37,28],[720,154,77,20]]){
    c.fillStyle='#d1c5ae';c.fillRect(x,z,w,h);
    c.fillStyle='#e4dac4';c.fillRect(x+1,z+1,w-2,h-2);
    c.save();c.beginPath();c.rect(x+1,z+1,w-2,h-2);c.clip();
    for(let j=0;j<h;j+=1.5)for(let i=0;i<w;i+=3){
      c.fillStyle=(i+j)%4===0?'#dcd0ba':'#e9dfcd';
      c.fillRect(x+i+(j%3?0:-1.5),z+j,2.88,1.38);
    }
    c.restore();
  }
  for(const x of [685.5,692.5]){
    c.fillStyle='#af8060';c.fillRect(x-.22,72,.44,31);
    for(let z=73;z<103;z+=2){c.fillStyle='#865742';c.fillRect(x-.28,z,.56,.53);}
  }
  for(let z=73;z<103;z+=3){
    for(const x of [686.3,691.7]){
      c.fillStyle='#c99870';c.fillRect(x-.17,z-.17,.34,.34);
    }
  }
  // The plaza medallion and paths are part of the ground texture, with no
  // overlapping slabs at the road edge or under the benches.
  c.fillStyle='#cbb498';
  c.fillRect(687.35,39,3.3,17);c.fillRect(672,44.35,34,3.3);
  for(const [r,color] of [[4.2,'#956349'],[3.92,'#efdfba'],[3.48,'#b17852'],[3.15,'#d6bf96']] as const)circle(689,46,r,color);
  c.save();c.translate(689,46);
  for(let i=0;i<8;i++){
    c.rotate(Math.PI/4);
    c.fillStyle=i%2?'#91644a':'#3d736b';
    c.fill(new Path2D('M-.42 0 L0 3 L.42 0 Z'));
  }
  c.restore();circle(689,46,.6,'#f7d179');
  // A footpath loops around the water and meets both sidewalks.
  c.beginPath();c.ellipse(811,-46,32,30,0,0,2*Math.PI);
  c.moveTo(811,-16);c.lineTo(811,3);c.moveTo(843,-46);c.lineTo(851,-46);
  c.strokeStyle='#d9bf93';c.lineWidth=3.4;c.stroke();
  for(const [x,z] of islands)boxes.push({x0:x-2,x1:x+2,z0:z-2,z1:z+2});
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(360,400),new THREE.MeshLambertMaterial({map}));
  ground.rotation.x=-Math.PI/2;ground.position.set(800,-.12,40);ground.receiveShadow=true;ground.renderOrder=-2;scene.add(ground,eastRoads());
  const b=new Builder(), lights=new NightBuilder();
  const solid=(x:number,z:number,w:number,d:number)=>boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
  function tree(x:number,z:number,h:number,fruit=false){
    b.cyl(.12,.22,h,0x765236,x,-.14,z,{seg:7});
    const yaw=Math.sin(x*3+z)*3;
    for(let i=0;i<5;i++){
      const a=yaw+i*2.4,dx=Math.cos(a),dz=Math.sin(a);
      const r=i===4?.12:.94,cy=h+.25*i;
      if(i<4)b.cyl(.067,.114,1.23,0x795235,x+.37*dx,cy-1.04,z+.37*dz,{rz:-.76,ry:-a,seg:5});
      const tint=fruit?[0x32613c,0x478037,0x659d41,0x86ae46,0x98bc57]:[0x27564a,0x386c48,0x579454,0x6b9b53,0x79ae62];
      b.sphere(i===4?1.16:1.02,tint[i],x+dx*r,cy,z+dz*r,{seg:6,rings:4,sy:.88,ry:a});
      // Smaller outer sprays break up the crown, leaving a gap under the boughs.
      if(fruit||z===19.1)for(const d of [-1,1]){
        const k=a+d*.58;
        b.sphere(.49,tint[Math.min(i+1,4)],x+dx*r+.77*Math.cos(k),cy+.31+d*.14,z+dz*r+.77*Math.sin(k),
          {seg:5,rings:3,sy:.78,ry:k});
      }
      if(fruit&&i<4)for(const d of [-.31,.28])
        b.sphere(.145,d<0?0xff961f:0xffbe38,x+dx*1.69-dz*d,cy-.31+d*.56,z+dz*1.69+dx*d,{seg:5,rings:3});
    }
    if(fruit){
      for(let j=0;j<4;j++){
        const a=yaw+j*1.57;
        b.cyl(.057,.145,.42,0x603d30,x+.18*Math.cos(a),-.15,z+.18*Math.sin(a),{rz:.49,ry:-a,seg:5});
      }
      drift(b,x,-.12,z,1.67,'citrus');
      drift(b,x+.32,-.12,z+2,1.26,'garden');
    }
    solid(x,z,.34,.34);
  }
  for(const [x,z] of islands){
    b.cyl(2.8,3,.49,0xe4d1b5,x,-.14,z,{seg:24});
    b.cyl(2.65,2.65,.08,0x519faa,x,.35,z,{seg:24});
    for(let i=0;i<3;i++)b.torus(1.25,.13,0xd5a364,x,1.65,z,{ry:i*Math.PI/3,seg:22,rings:6});
    lights.halo(x,1.6,z,1.2,0xffc06b,.9);
  }
  orchardLane(b,lights,solid);
  for(const x of [683.36,694.64])for(const z of [74.2,82.5,91.5,99.8]){
    b.cyl(.75,.63,.45,0xae6847,x,-.12,z,{seg:10});
    b.cyl(.81,.8,.095,0xebaf79,x,.29,z,{seg:10});
    b.cyl(.73,.73,.04,0x624934,x,.37,z,{seg:10});
    drift(b,x,.41,z,.51,'garden');
    tree(x,z,2.65+.2*Math.sin(z));
    solid(x,z,1.45,1.45);
  }
  const evening=new Builder();
  for(const [i,[x,z,w,d,h]] of eastBlocks.entries()){
    cityBlock(b.push(x,-.12,z),evening.push(x,-.12,z),w,d,h,i+1,[0xd6a786,0xe3cbaa,0x8ca9a6,0xc88367][i%4]);
    b.pop();evening.pop();solid(x,z,w,d);
    if(w>=7 && d>8){
      const post=Math.min(w-.4,h>=14?6.9:4.6)/2-.14;
      for(const face of [-1,1])for(const side of [-1,1])
        solid(x+side*post,z+face*(d/2+1.33),.71,.71);
    }
    for(const side of [-1,1])lights.pool(x,z+side*(d/2+1.1),3.8,0xffce86,{y:-.095,sz:.67,strength:.68});
    for(const s of [-1,1]){
      if(z===78||z===96)continue;
      const tx=x+s*(w*.5+2);
      tree(tx,z+3,2.7);
      b.cyl(.84,.9,.11,0x957661,tx,-.14,z+3,{seg:10});
      b.cyl(.73,.73,.06,0x526f47,tx,-.045,z+3,{seg:10});
      drift(b,tx,.01,z+3,.61,'garden');
    }
  }
  // Shaded garden rooms on the two sides of the pedestrian axis.
  for(const s of [-1,1]){
    const x=689+s*7.5,z=46,wood=0x895239;
    for(const a of [-1,1]){
      const tz=z+a*2.6;
      for(const dx of [-1.28,1.28]){
        b.box(.18,2.92,.18,wood,x+dx,-.12,tz);
        solid(x+dx,tz,.18,.18);
      }
      b.box(3.22,.21,.19,wood,x,2.68,tz);
      tree(x+s*2.85,tz,2.55);
      drift(b,x+s*2.85,-.12,tz,1.13,'garden');
    }
    for(const dx of [-1.28,1.28])b.box(.17,.2,5.9,wood,x+dx,2.85,z);
    for(let i=-6;i<=6;i++)b.box(3.42,.1,.22,0xbb8353,x,3.04,z+i*.45);
    for(let i=-4;i<=4;i++){
      b.sphere(.61,i%2?0x3e7550:0x699450,x+s*(1.14+.33*Math.sin(i*7)),3.15,z+i*.62,{sy:.54,sz:1.18,seg:6,rings:4});
      if(i%2===0)b.sphere(.25,0xbc7198,x+s*1.61,2.98,z+i*.62,{sy:1.5,seg:5,rings:3});
    }
    // Face the mosaic across the seating bay, clear of the east-west path.
    const seatZ=z-1.94;
    bench(b.push(x,-.12,seatZ));b.pop();solid(x,seatZ,1.62,.56);
    b.cyl(.035,.035,.46,0x433831,x,2.61,z,{seg:6});
    b.cyl(.18,.23,.37,0xffd59c,x,2.24,z,{seg:8});
    lights.halo(x,2.41,z,1.12,0xffba6d,.86);
    lights.pool(x,z,4.6,0xffc37e,{y:-.09,sx:.79,strength:.55});
  }
  // Street trees sit in grates inside the building setback, away from the
  // main walking line, entrances and the existing planted corners.
  for(const x of [725,730,742,748,756,764,776,782,809,817,831,839]){
    const z=19.1;
    b.box(1.55,.025,1.5,0x675647,x,-.125,z);
    for(let k=-3;k<=3;k++)b.box(.073,.03,1.3,0x374447,x+k*.19,-.099,z);
    tree(x,z,2.75+.25*Math.sin(x));
    // Low planting stays in the verge, leaving both walking lanes clear.
    for(const side of [-1,1]){
      const px=x+side*1.36;
      b.box(1.23,.24,1.37,0xbca587,px,-.12,z);
      b.box(1.28,.074,1.42,0xe9d4ae,px,.12,z);
      for(let k=0;k<4;k++){
        const u=px+(k%2-.5)*.53,v=z+(k<2?-.31:.31);
        b.sphere(.44,k%2?0x427046:0x648741,u,.29,v,{seg:6,rings:3,sy:.76});
        b.sphere(.14,x%3?0xff996d:0xffd155,u,.55,v,{seg:5,rings:3,sy:.73});
      }
    }
    solid(x,z,3.92,1.4);
  }
  for(const x of [722,736,752,769,779,813,824,835]){
    b.cyl(.055,.108,4.63,0x354454,x,-.12,17.88,{seg:7});
    b.cyl(.16,.19,.43,0x303c47,x,-.12,17.88,{seg:7});
    b.box(.36,.14,1.16,0x2b3740,x,4.32,16.16);
    b.box(.29,.06,1.05,0xffefd0,x,4.27,16.16);
    b.box(.14,.135,2.41,0x354454,x,4.42,16.81);
    lights.tube(x,4.26,16.16,.28,.09,1.08,0xffe4ae);
    lights.streetFixture(x,4.34,16.16,-1);
    lights.pool(x,16.16,6.15,0xffdeaa,{y:-.087,sx:1.13,strength:.23});
    solid(x,17.88,.28,.28);
  }
  scene.add(evening.mesh(nightLens,false));
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)tree(678+i*6,128+j*9,1.9+.36*Math.sin(i+j),true);
  for(let i=0;i<16;i++){
    const z=124+i*2.1;
    if(Math.abs(z-142)<2)continue;
    drift(b,700+Math.sin(i),-.12,z,1.6,i%3?'citrus':'garden');
  }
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
    if(i%4===0){
      tree(811+i,-46-d*.5-5,2.8);
      drift(b,811+i,-.12,-46-d*.5-5,1.34,'garden');
    }
  }
  for(const x of [665,712,795,855])for(const z of [21,46,77,96,127,156]){
    if(x===795&&z>77||x===712&&z>=127||x===855&&z>=127)continue;
    b.cyl(.06,.12,3.8,0x39494a,x-6,-.12,z,{seg:8});
    b.box(.44,.62,.44,0xffe3ad,x-6,3.6,z);
    b.cyl(.06,.44,.28,0x37484d,x-6,4.22,z,{seg:6});
    lights.halo(x-6,3.85,z,.85,0xffcc85,.9);
  }
  for(const [x,z,name] of [[632,1,'EAST BAY'],[652,16,'SOLSTICE  ↓'],[676,1,'WILLOW LAKE'],[699,103,'CITRUS GROVE']] as const){
    const sign=signMesh(name,'#18554f','#fff2cc',5,.98);
    sign.position.set(x,2.35,z);sign.rotation.y=-Math.PI/2;scene.add(sign);
    for(const s of [-1,1])b.box(.1,2.8,.1,0x414e51,x+.07,-.12,z+2*s);
  }
  b.addSpatialMeshes(scene,40);scene.add(lights.build());
}
