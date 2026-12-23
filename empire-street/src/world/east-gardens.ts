import {paperBloom} from '../gfx/garden-planting';
import type {Builder} from '../gfx/builder';
import type {NightBuilder} from '../gfx/night';
import {floweringTree,tree} from '../gfx/trees';
import {drift} from '../gfx/understory';
import {bench} from '../gfx/models';

import {gardens} from '../config/east';
type Block=(x:number,z:number,w:number,d:number)=>void;
export function landscape(c:CanvasRenderingContext2D,b:Builder,lights:NightBuilder,block:Block){
  for(const [i,[x,z]] of gardens.entries()){
    c.save();c.translate(x,z);c.lineCap='round';
    const ring=new Path2D();
    ring.ellipse(0,0,8.6,6.9,0,0,Math.PI*2);
    ring.moveTo(i===0?-22:-9,3);ring.bezierCurveTo(-6,2,-4,0,0,0);
    ring.quadraticCurveTo(6,0,i===0?16:i===1?10:9,-4);
    ring.moveTo(0,0);
    const exit=i===4?-14:i===1?14:i===0?-18:10;
    ring.bezierCurveTo(-3,exit*.4,3,exit*.6,0,exit);
    for(const [color,width] of [['#65814a',2.95],['#e9d4ae',2.48],['#cca97a',2.12]] as const){
      c.strokeStyle=color;c.lineWidth=width;c.stroke(ring);
    }
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5+.16;
      if(j===4||j===9)continue;
      const u=Math.cos(a)*10.9,v=Math.sin(a)*9.45;
      const gradient=c.createRadialGradient(u,v,0,u,v,3.25);
      gradient.addColorStop(0,'#274130a0');gradient.addColorStop(1,'#46533100');
      c.fillStyle=gradient;c.fillRect(u-3.3,v-3.3,6.6,6.6);
      if(j%2===0){
        const seed=i*13+j;
        b.push(x+u,-.14,z+v);
        if(j===2||j===6)floweringTree(b,1.15,seed);
        else tree(b,1.39,seed,'park');
        b.pop();block(x+u,z+v,.48,.48);
      }
      drift(b,x+u,-.11,z+v,1.78,'garden');
      for(let k=-3;k<=3;k++){
        const px=x+u-.48*k*Math.sin(a),pz=z+v+.48*k*Math.cos(a);
        b.sphere(.51,k%2?0x426734:0x557f43,px,.09,pz,{sy:.71,seg:6,rings:4});
        for(const side of [-1,1])paperBloom(b,px+.14*side,.45,pz+.07*side,
          [0xffbd62,0xf68978,0xffe4da][(j+i)%3],.16+.03*side,k+side);
      }
    }
    c.restore();
    // Small, shielded lamps follow the outside of the walking loop.
    for(let j=0;j<4;j++){
      const a=.65+Math.PI*j/2,px=x+10.03*Math.cos(a),pz=z+8.47*Math.sin(a);
      b.cyl(.083,.13,.71,0x364145,px,-.12,pz,{seg:6});
      b.cyl(.105,.105,.18,0xffe9b8,px,.59,pz,{seg:6});
      b.cyl(.13,.13,.06,0x384144,px,.77,pz,{seg:6});
      lights.halo(px,.67,pz,.5,0xffc16c,.92);
      lights.pool(px,pz,3.6,0xffcc83,{y:-.088,strength:.43});
      block(px,pz,.25,.25);
    }
    for(const s of [-1,1]){
      bench(b.push(x+4*s,-.12,z+3*s,s>0?Math.PI:0));b.pop();
      block(x+4*s,z+3*s,1.62,.56);
    }
    // Open octagonal pavilion with a raised lantern and two pitched eaves.
    const wood=0x73442e,tile=i%2?0x9c5037:0x26565b;
    b.cyl(3.1,3.22,.13,0xe7c598,x,-.15,z,{seg:8});
    for(let j=0;j<8;j++){
      const a=Math.PI*j/4,px=x+2.78*Math.sin(a),pz=z+2.78*Math.cos(a);
      b.cyl(.098,.138,2.86,wood,px,-.03,pz,{seg:8});
      b.cyl(.19,.22,.34,0xb38964,px,-.03,pz,{seg:8});
      // Turned capitals, copper roof seams and a timber fan below each eave.
      b.lathe([[.11,0],[.18,.05],[.13,.12],[.22,.26]],0xdca664,px,2.42,pz,{seg:8});
      b.push(x,0,z,a);
      b.box(.074,.065,3.12,0xc18b55,0,3.55,2.24,{rx:.409});
      for(const side of [-1,1]){
        b.box(.09,.68,.1,wood,side*.22,2.19,2.69,{rz:-side*.73,ry:side*.39});
      }
      b.pop();
      block(px,pz,.34,.34);
      b.box(.35,.11,1.26,wood,px,2.67,pz,{ry:a});
    }
    b.cyl(3.61,3.61,.14,wood,x,2.79,z,{seg:8});
    b.cyl(.82,3.66,1.23,tile,x,2.93,z,{seg:8});
    b.cyl(.72,.72,.58,0xffdfa5,x,4.16,z,{seg:8});
    b.cyl(.06,1.07,.79,tile,x,4.74,z,{seg:8});
    b.sphere(.15,0xe7ae52,x,5.58,z,{seg:7});
    for(let j=0;j<8;j++){
      const a=(j+.5)*Math.PI/4;
      const px=x+2.64*Math.sin(a),pz=z+2.64*Math.cos(a);
      b.cyl(.023,.023,.31,wood,px,2.49,pz,{seg:5});
      b.sphere(.14,0xffd59c,px,2.43,pz,{seg:6,sy:1.3,rings:4});
      b.cyl(.07,.185,.10,0xb77336,px,2.56,pz,{seg:8});
      b.cyl(.13,.045,.07,0xb77336,px,2.23,pz,{seg:8});
      b.push(x,0,z,a);
      b.box(2.16,.12,.13,0xd5a263,0,2.66,2.57);
      for(let t=-4;t<=4;t++){
        b.cyl(.11,.047,.16+.005*t*t,t%2?tile:wood,t*.22,2.71-.005*t*t,3.25,{seg:6});
      }
      b.pop();
      lights.halo(px,2.43,pz,.39,0xffbc64,.76);
    }
    b.cyl(.21,.21,.48,0xffefbd,x,2.27,z,{seg:8});
    lights.halo(x,2.46,z,.86,0xffca77,.86);
    lights.halo(x,4.45,z,1.18,0xffb461,.82);
    lights.pool(x,z,5.4,0xffce85,{y:-.084,strength:.55});
  }
}
