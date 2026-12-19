import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {NightBuilder} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import {lodges,ridgeHeight} from '../config/ridge';
import type {AABB} from './nav';

export function alpineLodge(scene:THREE.Scene, solid:AABB[]){
  const y=ridgeHeight(-550),wood=0x72442e,honey=0xc88d58,iron=0x243c3b,cream=0xffe4ae;
  const b=new Builder(),lights=new NightBuilder(),roofs:THREE.Mesh[]=[];
  const block=(x:number,z:number,w:number,d:number)=>solid.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
  const plank=(x:number,z:number,w:number,d:number)=>b.box(w,.06,d,0xbd9265,x,y-.062,z);
  for(let i=0;i<36;i++)plank(-550,1.4-.48*i,3,.46);
  for(const s of [-1,1]){
    for(let i=0;i<17;i++)plank(-550+s*(1.8+i*.47),-14,.45,2);
    for(let i=0;i<9;i++)plank(-550+s*9,-15.2-i*.4,2.1,.38);
    for(let j=0;j<4;j++){
      const x=-550+s*1.79,z=-1-j*3.7;
      b.box(.18,.73,.18,iron,x,y,z);
      b.box(.15,.24,.15,cream,x,y+.73,z);
      b.box(.24,.07,.24,iron,x,y+.97,z);
      lights.halo(x,y+.85,z,.56,0xffb15b,.86);
    }
  }
  for(const {x,z} of lodges){
    const roof=new Builder();
    for(let j=0;j<22;j++)b.box(8,.07,.39,j%2?honey:0xbc8153,x,y-.066,z-3.5+j*.4);
    b.box(8,3,.21,wood,x,y,z-3.5);block(x,z-3.5,8,.21);
    for(const s of [-1,1]){
      const side=x+s*3.9;
      b.box(.19,3,7,wood,side,y,z);block(side,z,.19,7);
      block(x+s*2.49,z+3.5,3,.18);
      roof.box(3,3,.17,wood,x+s*2.49,y,z+3.5);
      roof.box(2.33,1.78,.09,0xffbd72,x+s*2.49,y+.68,z+3.62);
      for(const off of [-1.15,0,1.15])roof.box(.08,1.9,.13,iron,x+s*2.49+off,y+.62,z+3.69);
      for(const h of [.64,1.74,2.5])roof.box(2.4,.08,.14,iron,x+s*2.49,y+h,z+3.69);
      roof.box(6.18,.24,8.75,iron,x+s*2.21,y+4.46,z+.43,{rz:-s*.74});
      roof.box(6.24,.18,.18,honey,x+s*2.21,y+4.48,z+4.85,{rz:-s*.74});
      roof.box(.19,2.79,.19,wood,x+s*3.84,y,z+4.6);
      block(x+s*3.84,z+4.6,.19,.19);
      lights.halo(x+s*2.49,y+1.54,z+3.89,.94,0xffb462,.74);
      // Window benches and cushions face the hearth.
      b.box(1.75,.42,.77,0x36605b,x+s*2.17,y,z-2.65,{r:.1});
      b.box(1.76,.67,.17,0x30514d,x+s*2.17,y+.31,z-3,{r:.08});
      b.box(.51,.49,.19,cream,x+s*2.57,y+.4,z-2.81,{rz:.18,r:.06});
    }
    roof.fin([[-4,0],[4,0],[0,3.65]],.17,wood,x,y+2.96,z+3.5);
    for(let i=-2;i<=2;i++)roof.box(.17,1.35-Math.abs(i)*.29,.08,cream,x+i*.34,y+3.5,z+3.64);
    roof.box(.68,2.86,.75,0x63554b,x+2.4,y+2.42,z-1.8);
    roof.box(.86,.16,.94,iron,x+2.4,y+5.28,z-1.8);
    b.box(3.96,.025,2.77,0x983f32,x,y+.008,z);
    for(const s of [-1,1])b.box(3.66,.012,.06,cream,x,y+.035,z+s*1.17);
    b.box(1.45,2.85,.52,0x695449,x,y,z-3.12);
    b.box(1.04,.84,.08,iron,x,y+.07,z-2.82);
    b.box(.8,.44,.09,0xff9432,x,y+.13,z-2.77);
    lights.halo(x,y+.5,z-2.45,1.1,0xff832d,.95);
    block(x,z-3.07,1.5,.69);
    const m=roof.mesh();scene.add(m);roofs.push(m);
  }
  // Low stone terrace, alpine shrubs and festoon lights frame the fire.
  b.cyl(3.72,3.8,.046,0xb39879,-550,y-.038,-20,{seg:24});
  for(let j=0;j<23;j++){
    const a=j*2*Math.PI/23;
    b.box(.9,.055,.28,0x82736b,-550+3.66*Math.sin(a),y-.035,-20+3.66*Math.cos(a),{ry:a});
  }
  for(const side of [-1,1]){
    const px=-550+side*4.72;
    b.cyl(.072,.115,3.54,wood,px,y,-23.6);
    for(let j=0;j<8;j++){
      const x=-550+side*(2.2+j*.7),z=-16+.16*Math.cos(j*2);
      b.sphere(.48,j%2?0x427049:0x57804e,x,y+.1,z,{seg:7,sy:.82});
      for(let k=0;k<3;k++)b.sphere(.089,k===1?0xf1a150:cream,x+.22*Math.cos(k*3),y+.45,z+.21*Math.sin(k*4),{seg:5});
    }
    for(let j=0;j<4;j++){
      const x=-550+side*(2.2+j*.82),z=-27-j%2;
      b.cyl(.12,.24,2.1,wood,x,y,z);
      for(let k=0;k<3;k++)b.cyl(.04,1.3-k*.22,2.4,k%2?0x246154:0x174939,x,y+.7+k*.85,z,{seg:8});
    }
  }
  for(let i=-8;i<=8;i++){
    const x=-550+i*.56,h=y+2.64+.011*i*i;
    b.box(.59,.038,.036,iron,x,h,-23.6,{rz:.039*i});
    b.sphere(.087,cream,x,h-.095,-23.6,{seg:6});
    lights.halo(x,h-.095,-23.6,.31,0xffca74,.9);
  }
  const fire=new Builder();
  for(let j=0;j<14;j++){
    const a=j*Math.PI/7;
    b.sphere(.28,0x79736a,-550+Math.sin(a),y+.09,-20+Math.cos(a),{sy:.75,seg:7,rings:4});
  }
  block(-550,-20,1.96,1.96);
  for(const s of [-1,1]){
    b.box(.68,.46,2.4,wood,-550+s*2.24,y,-20,{r:.1});
    b.box(.68,.11,2.4,honey,-550+s*2.24,y+.44,-20,{r:.05});
    b.box(.18,.66,2.42,wood,-550+s*2.52,y+.37,-20);
    b.cyl(.16,.16,1.55,wood,-550,y-.54,-20,{rz:1.57,ry:s*.65,seg:8});
  }
  for(let i=0;i<7;i++)fire.cyl(.02,.27,i? .85:1.34,i%2?0xffbf4a:0xff6b23,.4*Math.sin(i),.16,.4*Math.cos(i),{seg:6,rz:.17*Math.sin(i)});
  const flame=fire.mesh(undefined,false);flame.position.set(-550,y,-20);scene.add(flame);
  lights.halo(-550,y+.68,-20,1.7,0xff9a3c,1);
  const name=signMesh('EMBER RIDGE','#203c38','#ffe5ae',5.4,1.18,'MOUNTAIN LODGE');
  name.position.set(-545,y+1.68,-.4);scene.add(name);
  for(const x of [-507,-543])b.box(.21,2.12,.21,wood,x,y,-.5);
  block(-545,-.5,5.4,.28);
  scene.add(b.mesh(),lights.build());
  return (t:number,x:number,z:number)=>{
    if(Math.abs(x+550)>100)return;
    flame.scale.y=1+.13*Math.sin(t*8)+.09*Math.sin(t*17);
    flame.rotation.y=t*.7;
    lodges.forEach((c,i)=>{
      const d=Math.max(Math.abs(x-c.x)-4,Math.abs(z-c.z-.51)-4.1);
      roofs[i].visible=d>(roofs[i].visible?.49:.94);
    });
  };
}
