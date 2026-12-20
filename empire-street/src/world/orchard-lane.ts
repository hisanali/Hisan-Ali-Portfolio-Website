import {Builder} from '../gfx/builder';
import {flatLetters} from '../gfx/shop-letters';
import type {NightBuilder} from '../gfx/night';
import {orchardStalls} from '../config/east';
import type {CharacterRenderer,Look,Pose} from '../gfx/characters';

const oak=0x905631, dark=0x51372b, canvas=0xffedca;
export function orchardLane(b:Builder,light:NightBuilder,block:(x:number,z:number,w:number,d:number)=>void){
  orchardStalls.forEach(({x,z,side,name,color},index)=>{
    block(x,z,2.6,4.25);
    b.push(x,-.12,z,side*Math.PI/2);
    for(const u of [-1.96,1.96]){
      for(const v of [-1.03,1.03])b.box(.125,2.64,.125,dark,u,0,v);
      b.box(.16,.17,2.55,oak,u,2.42,0);
    }
    b.box(4.1,.17,.16,dark,0,2.45,1);
    for(let i=-5;i<=5;i++){
      const dye=i%2?canvas:color;
      for(const s of [-1,1])b.box(.407,.085,1.47,dye,i*.408,2.75,s*.685,{rx:s*.38});
      b.box(.407,.24,.058,dye,i*.408,2.31,1.36);
    }
    b.box(2.78,.46,.1,dark,0,2.33,1.42);
    b.custom(flatLetters(name,2.51,.26),canvas,0,2.43,1.48);
    b.box(3.79,.76,.67,oak,0,0,.83);
    for(let j=-8;j<=8;j++)b.box(.025,.72,.035,dark,j*.211,0,1.17);
    b.box(3.86,.09,.76,0xd4a470,0,.75,.83);
    for(let j=-2;j<=2;j++){
      const u=j*.73;
      b.box(.7,.09,.58,dark,u,.84,.83);
      b.box(.29,.131,.032,canvas,u,.807,1.21);
      for(let k=0;k<4;k++){
        const a=u+(k%2-.5)*.29,v=.69+Math.floor(k/2)*.27;
        switch(index%3){
          case 0:
            b.sphere(.134,[0xee922f,0xd85732,0xacca42][(j+3)%3],a,1.04,v,{seg:7,rings:4});
            b.sphere(.057,0x3c883e,a+.039,1.174,v,{sy:.39,sz:.52,rz:.33,seg:5,rings:3});
            break;
          case 1:
            b.cyl(.115,.083,.19,0xb46640,a,.93,v,{seg:7});
            b.sphere(.134,0x41764b,a,1.16,v,{seg:6,rings:4});
            b.sphere(.084,[0xffb945,0xf59092,0xe5c6fc][(j+k+3)%3],a,1.27,v,{seg:6,rings:4});
            break;
          default:
            b.cyl(.088,.11,.24,0x9c5228,a,.93,v,{seg:8});
            b.cyl(.114,.114,.09,canvas,a,1.01,v,{seg:8});
            b.cyl(.102,.102,.04,k%2?color:0xe9ae47,a,1.17,v,{seg:8});
        }
      }
    }
    b.pop();
    light.tube(x+side*.66,2.23,z,.096,.055,3.6,0xffdd99);
    light.pool(x+side*1.36,z,3.16,0xffc776,{y:-.09,strength:.43});
  });
  for(const z of [78,96]){
    for(let j=-6;j<6;j++){
      const h=(k:number)=>3.84+.017*k*k;
      b.box(.96,.025,.025,dark,689+(j+.5)*.94,(h(j)+h(j+1))/2,z,{rz:Math.atan((h(j+1)-h(j))/.94)});
      if(j!==-6){
        b.sphere(.094,canvas,689+j*.94,h(j)-.09,z,{seg:6,rings:4});
        light.halo(689+j*.94,h(j)-.09,z,.51,0xffbc52,.86);
      }
    }
    for(const x of [683.36,694.64])b.box(.085,1.88,.085,dark,x,2.59,z);
  }
}

export function shoppers(chars:CharacterRenderer,t:number,looks:Look[],wet:boolean){
  const pose:Pose={phase:t*1.8,stride:0,sitting:false,carrying:false,hop:0};
  orchardStalls.forEach(({x,z,side},i)=>{
    chars.draw(x,-.12,z+Math.sin(i+t*.71)*.43,side*Math.PI/2,looks[i],{...pose,phase:t*2+i,gesture:'pour'});
    if(i%2===0)chars.draw(x+side*2.18,-.12,z+.61,-side*Math.PI/2,looks[6+i/2],{...pose,umbrella:wet});
  });
  for(let i=0;i<4;i++){
    const a=t*.16+i*Math.PI/2;
    chars.draw(689+1.6*Math.cos(a),-.12,87+10.6*Math.sin(a),Math.atan2(-1.6*Math.sin(a),10.6*Math.cos(a)),looks[i+9],
      {...pose,stride:.29+.57*Math.abs(Math.cos(a)),phase:t*6+i,umbrella:wet});
  }
}
