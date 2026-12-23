import {paperBloom} from '../gfx/garden-planting';
import {willowBank} from '../gfx/willow-bank';
import {landscape} from './east-gardens';
import {tree as canopy,floweringTree} from '../gfx/trees';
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
export function eastDistrict(scene:THREE.Scene,boxes:AABB[],wetness:{value:number}){
  const canvas=document.createElement('canvas');
  canvas.width=2160;canvas.height=2400;
  const c=canvas.getContext('2d')!;
  c.scale(6,6); c.translate(-620,160);
  c.fillStyle='#799958';c.fillRect(620,-160,360,400);

  const circle=(x:number,z:number,r:number,color:string)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,z,r,0,2*Math.PI);c.fill();
  };
  // Paint the grass and worn orchard paths beneath all the road layers.
  for(let i=0;i<3200;i++){
    const x=800+180*Math.sin(i*49.71),z=40+200*Math.cos(i*19.19);
    circle(x,z,.5+(i%43)*.11,i%3?'#60895136':'#afcd6c47');
  }
  // Break up broad lawns with fine, deterministic grass variation.
  const turf=c.getImageData(0,0,canvas.width,canvas.height);
  let noise=117;
  for(let i=0;i<turf.data.length;i+=4){
    noise=(Math.imul(noise,1664525)+1013904223)>>>0;
    const grain=(noise>>>28)-7;
    for(let channel=0;channel<3;channel++)turf.data[i+channel]+=grain;
  }
  c.putImageData(turf,0,0);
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
  ground.rotation.x=-Math.PI/2;ground.position.set(800,-.12,40);ground.receiveShadow=true;ground.renderOrder=-2;scene.add(ground,eastRoads(wetness));
  const b=new Builder(), lights=new NightBuilder();
  const solid=(x:number,z:number,w:number,d:number)=>boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
  landscape(c,b,lights,solid);
  // Soft ambient contact around foundations, independent of the sun angle.
  for(const [x,z,w,d] of eastBlocks){
    c.save();c.shadowColor='#16242e88';c.shadowBlur=13;
    c.fillStyle='#73695c';c.fillRect(x-w/2,z-d/2,w,d);c.restore();
  }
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
      if(fruit)for(const d of [-1,1]){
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
    b.push(x,-.12,z);
    if(x%3===0)floweringTree(b,1.16,x);
    else canopy(b,1.26+.12*Math.sin(x),x,'street');
    b.pop();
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
    b.box(.085,1.34,.09,0x354454,x,3.36,17.39,{rx:-.8});
    b.cyl(.126,.126,.12,0xe6b05c,x,.34,17.88,{seg:8});
    b.cyl(.095,.095,.16,0xe6b05c,x,3.37,17.88,{seg:8});
    lights.tube(x,4.26,16.16,.28,.09,1.08,0xffe4ae);
    lights.streetFixture(x,4.34,16.16,-1);
    lights.pool(x,16.16,6.15,0xffdeaa,{y:-.087,sx:1.13,strength:.23});
    solid(x,17.88,.28,.28);
  }
  // Mark the side streets at their mouths, leaving the sidewalk centre open.
  for(const [i,cx] of [665,712,795,855].entries()){
    const dye=[0x33785e,0xa44f35,0x316486,0x23716d][i];
    const name=['CITRUS GROVE','ORCHARD LANE','SOLSTICE','MARINA'][i];
    for(const side of [-1,1])for(const z of [21,49]){
      const x=cx+side*8.4;
      if(boxes.some(o=>x>o.x0-.5&&x<o.x1+.5&&z>o.z0-.5&&z<o.z1+.5))continue;
      const metal=0x354454;
      b.cyl(.065,.11,4.72,metal,x,-.12,z,{seg:7});
      b.cyl(.16,.2,.48,metal,x,-.12,z,{seg:7});
      b.box(2.66,.13,.13,metal,x-side*1.22,4.47,z);
      b.box(.09,1.46,.09,metal,x-side*.55,3.31,z,{rz:side*.84});
      b.cyl(.135,.135,.11,0xe1aa58,x,.44,z,{seg:8});
      b.box(1.13,.14,.36,metal,x-side*2,4.35,z);
      b.box(.99,.06,.28,0xffefcf,x-side*2,4.3,z);
      lights.tube(x-side*2,4.28,z,.97,.06,.28,0xffdd9b);
      lights.streetFixture(x-side*2,4.25,z,1);
      lights.pool(x-side*2,z,6,0xffdc9f,{y:-.087,sz:1.15,strength:.29});
      solid(x,z,.32,.32);
      if(side===(z===21?1:-1)){
        const board=signMesh(name,'#22483f','#fff7dc',2.39,.49);
        board.position.set(x-side*1.09,3.24,z);
        board.rotation.y=z===21?Math.PI:0;
        scene.add(board);
      }else{
        b.box(.98,.06,.08,metal,x-side*.43,3.84,z);
        b.box(.75,1.26,.055,dye,x-side*.47,2.56,z);
        b.box(.33,.33,.08,0xffce74,x-side*.47,3.04,z,{rz:Math.PI/4});
        b.box(.76,.075,.063,0xffeed0,x-side*.47,2.63,z);
      }
    }
  }
  // Smaller lanterns along the orchard and the promenade.
  for(const [x,z] of [[656,78],[656,96],[656,127],[703,78],[703,96],[786,78],[846,78],[846,96]]){
    if(boxes.some(o=>x>o.x0-.4&&x<o.x1+.4&&z>o.z0-.4&&z<o.z1+.4))continue;
    const iron=0x303c47;
    b.cyl(.057,.11,3.3,iron,x,-.12,z,{seg:8});
    b.cyl(.18,.23,.39,iron,x,-.12,z,{seg:8});
    b.cyl(.24,.14,.55,0xffdfa6,x,3.12,z,{seg:6});
    b.cyl(.06,.36,.26,iron,x,3.67,z,{seg:6});
    lights.halo(x,3.36,z,.84,0xffc675,.81);
    lights.pool(x, z,4.7,0xffd297,{y:-.087,strength:.34});
    solid(x,z,.36,.36);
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
  // Notched lily pads inside the waterline, away from the fishing deck.
  for(const a of [.34,.58,1.84,2.77,3.15,3.55,4.44,5.52]){
    const x=811+24*Math.sin(a), z=-46+21*Math.cos(a);
    for(let i=0;i<11;i++){
      const turn=a+i*2.4, radius=.52*Math.sqrt(i);
      const px=x+radius*Math.sin(turn), pz=z+radius*Math.cos(turn);
      const pad:[number,number][]=[[0,0]];
      for(let k=0;k<=12;k++)pad.push([.31*Math.cos(k*.48),.26*Math.sin(k*.48)]);
      b.slab(pad,.023,i%2?0x598646:0x73a558,px,-.073+i*.002,pz,{ry:turn});
      if(i%4===0)paperBloom(b,px,.016,pz,i===0?0xffadab:0xffedd5,.19,turn);
    }
    for(let k=-3;k<=3;k++){
      const h=.58+.23*Math.cos(k*4+a);
      const u=x+Math.sin(a)*1.63+.13*k*Math.cos(a),v=z+Math.cos(a)*1.63-.13*k*Math.sin(a);
      b.cyl(.014,.024,h,0x658140,u,-.11,v,{seg:5});
      b.cyl(.047,.048,.2,0x934c26,u,h-.14,v,{seg:6});
    }
  }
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
  }
  willowBank(b,solid);
  for(const [x,z,name] of [[632,1,'EAST BAY'],[652,16,'SOLSTICE  ↓'],[676,1,'WILLOW LAKE'],[699,103,'CITRUS GROVE']] as const){
    const sign=signMesh(name,'#18554f','#fff2cc',5,.98);
    sign.position.set(x,2.35,z);sign.rotation.y=-Math.PI/2;scene.add(sign);
    for(const s of [-1,1])b.box(.1,2.8,.1,0x414e51,x+.07,-.12,z+2*s);
  }
  b.addSpatialMeshes(scene,40);scene.add(lights.build());
}
