import {Builder} from './builder';
import {flatLetters} from './shop-letters';
import type {ItemKind} from '../config/types';
import type {Object3D} from 'three';

const lines={
  handbag:   {title:'LEATHER GOODS',wood:0x284d47,colors:[0x237968,0xb15137,0x44597c,0xe9b785]},
  perfume:   {title:'PARFUM',wood:0x764258,colors:[0xffa8c6,0xffd986,0xc494f2,0x8be4d5]},
  souvenir:  {title:'CITY GIFTS',wood:0x264b68,colors:[0x85ceed,0x86dece,0xffc3a6,0xb4caff]},
  chocolate: {title:'CHOCOLATE',wood:0x63382d,colors:[0xffc58f,0xff99b9,0x9aead7,0xd7a4fc]}
};
type Line=keyof typeof lines;
export function isBoutique(kind:ItemKind):kind is Line{return Object.prototype.hasOwnProperty.call(lines,kind);}
const gold=0xf4c774,ivory=0xffeed1,ink=0x322436;

// Sockets on two risers are shared by the furniture and stock. Fill the
// front row first so a nearly empty display still reads from the aisle.
function socket(kind:Line,i:number){
  const back=i>=4;
  const x=(i%4-1.5)*.51,z=back?-.172:.2;
  const y=back?(kind==='handbag'?1.14:1.04):.766;
  return {x,z,y};
}
export function boutiqueCase(b:Builder,kind:Line){
  const {wood,title}=lines[kind];
  b.box(2.04,.11,.74,ink,0,0,0);
  b.box(2.16,.56,.81,wood,0,.11,0);
  for(let i=-9;i<=9;i++)b.box(.036,.49,.03,i%4===0?gold:ink,.108*i,.134,.412);
  b.box(2.18,.035,.83,gold,0,.64,0);
  b.box(2.21,.066,.87,ivory,0,.675,0);
  b.box(1.48,.255,.05,ink,0,.266,.449);
  b.custom(flatLetters(title,1.32,.123),gold,0,.335,.481);
  const rise=socket(kind,4).y-.766;
  b.box(2.08,rise,.355,wood,0,.741,-.172);
  b.box(2.09,.018,.36,gold,0,.741+rise-.022,-.172);
  for(let i=0;i<8;i++){
    const {x,y,z}=socket(kind,i);
    if(kind==='perfume'||kind==='souvenir')b.cyl(.175,.18,.025,gold,x,y-.025,z,{seg:12});
    else b.box(.453,.025,.32,kind==='handbag'?0xcfa67d:ink,x,y-.025,z);
    if(i<4){
      b.box(.174,.069,.028,ink,x,.68,.445);
      b.box(.113,.018,.01,ivory,x,.708,.462);
    }
  }
  if(kind==='perfume'){
    // Fluted dressing mirror with a stepped brass surround.
    b.box(2.03,.87,.044,gold,0,.92,-.39);
    b.box(1.94,.77,.035,0xa7c9cf,0,.965,-.35);
    for(const s of [-1,1]){
      b.box(.058,.72,.012,0xe4eff0,s*.66,1,-.325,{rz:-.31});
      b.box(.02,.72,.014,ivory,s*.66+.073,1,-.325,{rz:-.31});
    }
  }else if(kind==='souvenir'){
    b.box(2.03,.78,.05,wood,0,.97,-.39);
    for(let i=-6;i<=6;i++){
      const h=.23+.22*Math.cos(i*3)**2;
      b.box(.14,h,.033,0x58899c,i*.151,1.04,-.346);
      b.box(.037,.11,.036,gold,i*.151,.88+h,-.319);
    }
    b.cyl(.096,.096,.02,ivory,.7,1.56,-.33,{rx:Math.PI/2,seg:14});
  }else if(kind==='chocolate'){
    for(let j=-5;j<=5;j++){
      b.box(.184,.056,.55,j%2?0xf7d9ac:0x994539,j*.185,1.725,-.155,{rx:.19});
      b.box(.184,.088,.04,j%2?0xf7d9ac:0x994539,j*.185,1.618,.117);
    }
  }else{
    b.box(2.04,.48,.039,wood,0,1.2,-.388);
    for(let j=-9;j<=9;j++)b.box(.034,.441,.026,ink,j*.106,1.218,-.351);
  }
  for(const s of [-1,1]){
    b.box(.043,1.06,.05,gold,s*1.045,.74,-.382);
    b.box(.045,.051,.49,gold,s*1.045,1.76,-.165);
  }
  b.box(2.16,.063,.13,wood,0,1.766,.013);
  b.box(2.07,.028,.09,0xffe2a0,0,1.738,.02);
  // One instanced geometry per product. White surfaces take the colour of
  // each item; neutral details retain a contrasting value across the palette.
  const item=new Builder();
  if(kind==='handbag'){
    item.box(.39,.23,.18,0xffffff,0,0,0,{r:.025});
    item.box(.392,.081,.193,0xceced1,0,.154,0,{r:.013});
    for(const s of [-1,1]){
      item.box(.029,.13,.028,ink,s*.097,.219,0,{rz:s*.32});
      item.box(.021,.046,.014,ivory,s*.117,.19,.098);
    }
    item.box(.162,.025,.027,ink,0,.336,0);
    item.box(.069,.047,.022,ivory,0,.133,.101);
  }else if(kind==='perfume'){
    item.box(.221,.225,.139,0xffffff,0,0,0,{r:.025});
    item.box(.169,.126,.147,0xbab4be,0,.037,0);
    item.box(.095,.069,.01,ivory,0,.069,.077);
    item.cyl(.037,.046,.041,ink,0,.22,0,{seg:8});
    item.cyl(.072,.061,.076,ivory,0,.26,0,{seg:8});
  }else if(kind==='souvenir'){
    item.cyl(.121,.143,.06,ink,0,0,0,{seg:10});
    item.cyl(.129,.131,.021,ivory,0,.051,0,{seg:10});
    item.sphere(.133,0xffffff,0,.179,0,{seg:10,rings:6});
    for(let j=-1;j<=1;j++)item.box(.044,j===0?.13:.075,.025,0x46516e,j*.044,.101,.129);
    item.box(.011,.05,.015,ink,0,.229,.128);
    item.sphere(.024,ivory,-.057,.248,.091,{seg:5,rings:3});
  }else{
    item.box(.387,.106,.244,0x573325,0,0,0);
    item.box(.399,.046,.254,0x81453a,0,.097,0);
    item.box(.403,.146,.038,ivory,0,0,0);
    item.box(.04,.148,.258,ivory,0,0,0);
    for(const s of [-1,1])item.sphere(.035,ivory,s*.032,.165,0,{sx:1.37,sy:.64,seg:6,rings:4});
  }
  return item.geometry();
}
export function boutiqueFacing(pose:Object3D,kind:Line,i:number){
  const {x,y,z}=socket(kind,i);
  pose.position.set(x,y,z);
  pose.rotation.y=-x*.15;
  const palette=lines[kind].colors;
  return palette[(i+(i>=4?2:0))%4];
}
