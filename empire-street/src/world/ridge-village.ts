import type {Builder} from '../gfx/builder';
import type {NightBuilder} from '../gfx/night';
import {ridgeHeight} from '../config/ridge';
import {spruce} from '../gfx/understory';

const beam=0x54372e, cedar=0xb77649, trim=0xffe5ba;
export const docks=[-96,-114,-157,-190];

export function ridgeVillage(b:Builder, light:NightBuilder){
  // Both banks are outside the existing fence. Keep the open summit sightline.
  function cabin(x:number,y:number,z:number,paint:number,roof:number,levels:number,dock:boolean){
    const h=levels*2.65, face=dock?1:-1;
    b.push(x,y,z,dock?0:Math.PI);
    b.box(6,h,4.6,paint,0,0,0);
    b.fin([[-3,0],[3,0],[0,2.1]],4.6,paint,0,h,0);
    b.box(.67,2.45,.71,0x93685a,-1.7,h+.22,-.9);
    b.box(.83,.17,.87,beam,-1.7,h+2.67,-.9);
    for(const s of [-1,1]){
      b.box(4.24,.21,5.7,roof,s*1.69,h+.82,0,{rz:-s*.611});
      b.box(4.24,.15,.13,trim,s*1.69,h+.77,2.87,{rz:-s*.611});
      b.box(.18,h,.18,beam,s*2.93,0,2.34);
      for(let i=0;i<levels;i++){
        const v=i*2.65;
        b.box(1.72,1.55,.14,trim,s*1.79,v+.56,2.32);
        b.box(1.52,1.35,.08,0x345461,s*1.79,v+.66,2.41);
        if(i===0 || s>0)light.tube(x+face*s*1.79,y+v+.67,z+face*2.46,1.5,1.33,.03,0xffbb68);
        b.box(.08,1.38,.09,beam,s*1.79,v+.65,2.5);
        b.box(1.59,.08,.09,beam,s*1.79,v+1.47,2.5);
        b.box(.12,1.38,1.64,trim,s*3,v+.65,0);
        b.box(.09,1.2,1.45,0x345461,s*3.06,v+.74,0);
        b.box(1.83,.24,.38,cedar,s*1.79,v+.41,2.54);
        for(let k=-2;k<=2;k++) b.sphere(.2,0x45724c,s*1.79+k*.32,v+.66,2.57,{seg:5,rings:3});
      }
    }
    b.box(1.27,2.2,.15,beam,0,0,2.33);
    b.box(1.04,2.04,.1,cedar,0,0,2.44);
    b.box(.7,.82,.06,0x294452,0,.97,2.52);
    b.box(6.14,.19,.23,beam,0,h-.16,2.36);
    b.cyl(.44,.44,.15,trim,0,h+.8,2.34,{rx:Math.PI/2,seg:10});
    if(levels>1){
      b.box(6.6,.19,1.45,cedar,0,2.49,2.91);
      for(let i=-8;i<=8;i++)b.box(.08,.84,.09,beam,i*.4,2.65,3.56);
      b.box(6.6,.11,.14,trim,0,3.48,3.56);
    }
    if(dock){
      b.box(7.7,.26,7.3,beam,0,-.27,.64);
      for(let j=-9;j<=9;j++) b.box(.39,.05,1.98,cedar,j*.4,-.01,3.31);
      for(const s of [-1,1]) for(const v of [-2.65,4]){
        b.cyl(.14,.17,2.36,beam,s*3.6,-1.65,v);
        b.cyl(.16,.16,.12,trim,s*3.6,.71,v);
      }
      for(const s of [-1,1]) {
        b.sphere(.72,s<0?0xe7a036:0xbf4732,s*2,-.72,5.35,{sx:2.3,sy:.42,sz:.64,seg:9});
        b.sphere(.57,beam,s*2,-.57,5.35,{sx:2,sy:.32,sz:.51,seg:8});
      }
    }
    b.pop();
  }
  // Break up the straight edge of the lower lake at the foot of the hill.
  for(let i=0;i<12;i++){
    const z=-9-i*1.85,x=-89.7-Math.sin(i*.83)*1.15;
    b.sphere(2.8,0x64865c,x,-.67,z,{sy:.38,seg:8,rings:4});
    b.sphere(.68,0x777a72,x-2.14,-.45,z,{sy:.78,seg:6});
    if(i%3===1)spruce(b,x,.05,z,.82);
  }
  docks.forEach((x,i)=>cabin(x,x< -128?4.58:.12,-19-i%2*2,[0x984638,0x397267,0x38677a,0xb86039][i],0x324653,1,true));
  for(let i=0;i<10;i++){
    const x=-87-i*12,z=29+5*(i%3),y=ridgeHeight(x)+.52;
    b.sphere(10,0x66865b,x,-1,z,{sy:(y+1)/10,sz:1.15,seg:10});
    b.box(6.4,2.34,5,0x887b6b,x,y-2.34,z);
    cabin(x,y,z,i%2?0xe0be90:0xb68660,i%3?0x435555:0x974235,1+i%2,false);
    for(const side of [-1,1])spruce(b,x+side*4.9,y-1.9,z-1,1.25);
  }
  for(let i=0;i<14;i++){
    if(i===7) continue; // The summit deck has its own string lights.
    const x=-84-9*i,z=i%2?-.48:16.48,y=ridgeHeight(x),s=i%2?1:-1;
    b.cyl(.065,.12,3.8,0x354643,x,y-.1,z);
    b.box(.11,.12,1.09,beam,x,y+3.59,z+s*.41);
    b.box(.45,.13,.45,beam,x,y+3.38,z+s*.77);
    b.box(.32,.4,.32,trim,x,y+3,z+s*.77);
    light.halo(x,y+3.16,z+s*.77,.76,0xffc56c,.85);
    light.tube(x,y+3,z+s*.77,.33,.38,.33,0xffcd74);
  }
}
