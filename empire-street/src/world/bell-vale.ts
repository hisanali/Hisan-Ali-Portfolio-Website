import {valeHomes,valePaths,ridgeHeight} from '../config/ridge';
import type {Builder} from '../gfx/builder';
import type {NightBuilder} from '../gfx/night';

export function bellVale(b:Builder,lights:NightBuilder,block:(x:number,z:number,w:number,d:number)=>void){
  const y=ridgeHeight(-486), oak=0x593930,cream=0xffe6b1,slate=0x334955;
  valePaths.forEach(([x,z,w,d],i)=>b.box(w,.05, d,[0xb69b85,0xd1b89a,0xe0c9a8][i],x,y-.04+i*.008,z));
  for(const z of [-43,-35])for(let x=-506;x<=-466;x+=2)
    b.box(1.95,.018,.22,cream,x,y+.027,z);
  valeHomes.forEach(([x,z,h],i)=>{
    const side=z<-39?1:-1,front=z+side*3,wall=[0xf2cd94,0xc77459,0x8cae98,0xffdfb6][i%4];
    const roof=i%3?slate:0x934837;
    block(x,z,3.3,3);
    b.box(6.6,h+.1,6,wall,x,y-.1,z);
    b.box(6.66,.51,6.06,0x796d63,x,y,z);
    b.fin([[-3.3,0],[3.3,0],[0,2.2]],6,oak,x,y+h,z);
    for(const s of [-1,1]){
      b.box(4.65,.19,7,roof,x+s*1.87,y+h+.91,z,{rz:-s*Math.atan(2/3)});
      b.box(.18,h,6.16,oak,x+s*3.18,y,z);
      for(const level of h>=5?[.88,3.25]:[.88]){
        const wx=x+s*1.98;
        b.box(1.85,1.55,6.12,oak,wx,y+level,z);
        b.box(1.6,1.32,6.15,0xffcf80,wx,y+level+.12,z);
        b.box(.075,1.34,6.19,oak,wx,y+level+.11,z);
        b.box(1.65,.07,6.19,oak,wx,y+level+.94,z);
        b.box(2,.14,.48,cream,wx,y+level,front+side*.2);
      }
    }
    b.box(.62,2.2,.72,0x96523d,x+1.85,y+h+.6,z-1);
    b.box(.82,.17,.88,slate,x+1.85,y+h+2.8,z-1);
    b.box(1.42,2.35,.12,oak,x,y,front+side*.065);
    b.box(.93,.83,.14,0xeab973,x,y+1.21,front+side*.074);
    for(let k=-4;k<=4;k++)b.box(.69,.11,1.22,k%2?cream:i%2?0x24635d:0xb64c38,x+k*.69,y+2.63,front+side*.57,{rx:side*.32});
    lights.halo(x,y+2.2,front+side*.32,.8,0xffb552,.8);
  });
  const x=-486,z=-39;
  block(x,z,1.8,1.8);
  b.box(3.6,.68,3.6,slate,x,y,z);
  b.box(3,9,3,0xf4d49e,x,y+.5,z);
  for(const h of [1,6.2,9.35])b.box(3.55,.24,3.55,oak,x,y+h,z);
  b.cyl(.12,2.98,4,0x24615b,x,y+9.59,z,{seg:4,ry:Math.PI/4});
  b.sphere(.26,0xf4b949,x,y+13.65,z);
  for(const s of [-1,1]){
    for(const side of [-1,1]){
      b.box(.21,5.15,.21,oak,x+side*1.41,y+1.1,z+s*1.43);
      b.box(.28,1.2,.09,oak,x+side*.49,y+4.2,z+s*1.52);
      b.box(1.32,.47,.65,oak,x+side*1.04,y+.65,z+s*1.62);
      for(let j=0;j<5;j++){
        const px=x+side*(.55+j*.23);
        b.sphere(.22,0x427449,px,y+1.15,z+s*1.65,{seg:6});
        b.sphere(.107,j%2?0xffad41:0xef5065,px,y+1.3,z+s*1.79,{seg:6});
      }
    }
    b.box(1.3,2.3,.11,oak,x,y+.63,z+s*1.52);
    b.box(.96,1.91,.12,0x285458,x,y+.69,z+s*1.54);
    b.box(1.8,.17,.82,slate,x,y+2.9,z+s*1.78,{rx:s*.24});
    b.cyl(1.23,1.23,.14,oak,x,y+7.92,z+s*1.53,{rx:Math.PI/2,seg:20});
    b.cyl(1.08,1.08,.14,cream,x,y+7.92,z+s*1.56,{rx:Math.PI/2,seg:20});
    b.box(.1,.85,.1,slate,x,y+7.92,z+s*1.65);
    b.box(.65,.11,.1,slate,x+s*.31,y+7.87,z+s*1.65);
    lights.halo(x,y+7.92,z+s*1.7,1.7,0xffce7a,.5);
  }
}
