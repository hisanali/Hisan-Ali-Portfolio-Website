import type {BusinessDef} from '../config/types';
import {Builder,shade} from './builder';
import type {NightBuilder} from './night';
import {flatLetters} from './shop-letters';

// A removable shop shell. Keep the pavement and purchase pad open and let
// the existing sale board show above the transom from across the street.
export function leaseFront(b:Builder,glass:Builder,lights:NightBuilder,def:BusinessDef,w:number){
  const {id,theme}=def;
  const food=['coffee','pizza','bakery','icecream','noodles'].includes(id);
  const civic=['bank','hotel','fashion','mall','cinema'].includes(id);
  const steel=0x263841, cream=0xf4e5c8, brass=0xc69955;
  const frame=food?0x73402e:civic?0x34403f:steel;
  const tone=shade(theme.wallTrim,-.17);
  const sideWidth=(w-2.6)/2;
  if(sideWidth<1)return;
  const count=Math.max(1,Math.round(sideWidth/2.75)), bay=sideWidth/count;
  b.push(w/2,0,0);
  b.box(w,.71,.12,frame,0,.01,.068);
  b.box(w,.09,.19,brass,0,.71,.095);
  b.box(w,.34,.51,frame,0,2.54,-.033);
  b.box(w+.04,.09,.68,cream,0,2.88,-.04);
  b.box(w,.052,.06,brass,0,2.58,.237);
  for(const s of [-1,1]){
    for(let i=0;i<count;i++){
      const x=s*(1.3+(i+.5)*bay);
      b.box(bay-.08,1.79,.09,shade(tone,-.36),x,.77,-.97);
      b.box(bay-.06,.09,1.04,cream,x,.8,-.48);
      glass.box(bay-.12,1.65,.022,0x8cb5ba,w/2+x,.87,.048);
      b.box(.047,1.7,.062,frame,x,.86,.09);
      b.box(bay,.058,.08,frame,x,2.13,.09);
      b.box(.145,2.55,.26,civic?cream:frame,x+s*(bay/2-.072),0,.023);
      b.box(.22,.12,.28,brass,x+s*(bay/2-.072),2.39,.04);
      if(food){
        const strips=7;
        for(let j=0;j<strips;j++){
          const u=x+bay*((j+.5)/strips-.5),color=j%2?cream:tone;
          b.box(bay/strips,.06,.75,color,u,2.43,.46,{rx:.32});
          b.box(bay/strips,.115,.04,color,u,2.23,.807);
        }
      }
      // Timber privacy screens, framed sample finishes and pendant lights.
      if(i%2===0){
        for(let k=-2;k<=2;k++)b.box(.087,1.61,.07,food?0xc68957:brass,x+k*.18,.88,-.86);
        b.cyl(.016,.016,.38,frame,x,2.13,-.41,{seg:5});
        b.cyl(.09,.27,.23,brass,x,1.97,-.41,{seg:9});
        b.sphere(.11,0xffe8a9,x,1.96,-.41,{seg:7,rings:4});
        lights.halo(w/2+x,1.92,-.36,.42,0xffce7c,.78);
      }else{
        b.box(bay*.68,1.28,.07,cream,x,1.02,-.88);
        b.box(bay*.59,1.12,.04,tone,x,1.1,-.82);
        b.cyl(.29,.29,.04,brass,x,1.7,-.78,{rx:Math.PI/2,seg:12});
        b.box(bay*.58,.49,.04,frame,x,1.11,-.77);
      }
      if(food||i===count-1){
        b.box(bay-.24,.24,.32,food?0xa9623b:steel,x,.55,.18);
        for(let j=-2;j<=2;j++){
          b.sphere(.24,j%2?0x345f42:0x658547,x+j*(bay-.5)/5,.83,.17,{seg:6,rings:3,sz:.73});
          if(j%2)b.sphere(.11,food?0xffaa65:cream,x+j*(bay-.5)/5,.96,.28,{seg:5,rings:3});
        }
      }
    }
    b.box(.19,2.83,.37,cream,1.28*s,0,.034);
    b.box(.26,.27,.4,frame,1.28*s,0,.046);
  }
  b.box(2.36,2.51,.12,steel,0,0,.13);
  for(let i=0;i<15;i++)b.box(2.27,.134,.043,0x596971,0,.06+i*.151,.206);
  b.box(2.51,.65,.15,frame,0,1.19,.25);
  b.custom(flatLetters(theme.sign.toUpperCase(),2.15,.32),cream,0,1.35,.333);
  b.box(2.95,.14,1.12,tone,0,2.48,.45);
  b.box(2.99,.074,.07,brass,0,2.47,1.015);
  lights.tube(w/2,2.455,.84,2.44,.035,.085,0xffde97);
  b.pop();
}
