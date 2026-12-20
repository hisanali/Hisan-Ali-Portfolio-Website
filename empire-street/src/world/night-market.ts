import {shoppers} from './orchard-lane';
import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {NightBuilder} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import {randomLook,PLAYER_LOOK,type Pose,type CharacterRenderer} from '../gfx/characters';
import {guitar} from '../gfx/garden-promenade';
import {stalls} from '../config/night-market';
import type {Game} from '../core/game';

const charcoal=0x263436,wood=0x865033,cream=0xffe4ae,brass=0xe6a74d;
function serving(b:Builder,i:number,x:number,y:number,z:number){
  if(i===1){
    b.cyl(.098,.076,.23,0xb5d94d,x,y,z,{seg:8});
    b.cyl(.012,.012,.19,cream,x+.036,y+.18,z,{rz:-.25,seg:5});
    b.sphere(.054,0x39753c,x-.06,y+.22,z);
    return;
  }
  b.cyl(.21,.14,.095,i===0?0xd29a56:cream,x,y,z,{seg:10});
  if(i===2){
    for(const s of [-1,1]){
      b.box(.035,.028,.52,wood,x+s*.08,y+.1,z);
      for(let k=-1;k<=1;k++)b.box(.136,.105,.115,k?0xc54e22:0x789b43,x+s*.08,y+.108,z+k*.122);
    }
  }else for(let j=0;j<3;j++)b.sphere(.096,i===0?0xffedd6:[0xec7291,0xffb454,0xf8e8de][j],x+.094*Math.cos(j*2.1),y+.14,z+.094*Math.sin(j*2.1),{seg:7,rings:5});
}

export class NightMarket {
  private instrument:THREE.Mesh;
  private visitors=Array.from({length:18},()=>randomLook());
  private musician={...PLAYER_LOOK,shirt:0x267166,bag:0,hatColor:0xad502e};
  constructor(private g:Game){
    const b=new Builder(),lights=new NightBuilder(),scene=g.stage.scene;
    const block=(x:number,z:number,w:number,d:number)=>g.street.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
    const lantern=(x:number,y:number,z:number,color:number)=>{
      b.sphere(.21,color,x,y,z,{sy:1.3,seg:8,rings:6});
      for(const s of [-1,1])b.cyl(.106,.106,.06,charcoal,x,y+s*.236-.03,z,{seg:8});
      b.box(.041,.17,.041,brass,x,y-.42,z);
      lights.tube(x,y,z,.27,.36,.27,color);
      lights.halo(x,y,z,.61,color,.78);
    };
    // Alternating paving courses leave the east-west aisle unobstructed.
    for(let i=0;i<28;i++)b.box(34,.031,.5,i%2?0xd3ad85:0xdab58e,750,-.142,120.75+i*.5);
    for(const z of [125.75,130.25])b.box(34,.018,.11,0x995538,750,-.109,z);
    stalls.forEach(({x,color,sign},i)=>{
      block(x,122.8,4.34,3.2);
      lights.pool(x,125,2.25,0xffbe69,{y:-.076,sx:1.5,strength:.41});
      lights.pool(x,132.4,2.45,0xffc471,{y:-.076,strength:.45});
      lights.tube(x,2.41,124.6,3.9,.038,.07,cream);
      b.box(4.35,2.46,.16,wood,x,-.12,121.32);
      b.box(4.4,.96,.84,color,x,-.12,124);
      b.box(4.58,.1,.97,0xdeaa73,x,.84,124);
      for(let j=-5;j<=5;j++){
        b.box(.062,.77,.06,wood,x+j*.39,-.1,124.44);
        b.box(.399,.12,3.77,j%2?color:cream,x+j*.4,2.89,122.82,{rx:.115});
        b.box(.394,.29,.09,j%2?color:cream,x+j*.4,2.44,124.67,{r:.032});
      }
      for(const s of [-1,1]){
        b.box(.14,2.9,.14,wood,x+s*2.1,-.12,124.14);
        lantern(x+s*1.83,2.05,124.41,i%2?0xffb348:0xff6040);
        b.box(.85,.07,.4,brass,x+s*1.38,1.41,121.59);
        for(let k=-1;k<=1;k++)b.cyl(.09,.09,.33,k?color:cream,x+s*1.38+k*.24,1.48,121.59,{seg:7});
      }
      const logo=signMesh(sign,'#243838','#ffedbf',2.92,.68);
      logo.position.set(x,2.69,124.78);scene.add(logo);
      for(let k=-2;k<=2;k++)serving(b,i,x+k*.62,.95,124.09);
      // A table opposite each counter with two individual seats.
      block(x,132.4,.91,1.29);
      b.box(.96,.09,1.44,wood,x,.58,132.4,{r:.04});
      b.box(.26,.71,.76,charcoal,x,-.12,132.4);
      for(const s of [-1,1]){
        b.cyl(.31,.25,.49,color,x+s*.91,-.12,132.4,{seg:10});
        b.cyl(.325,.325,.063,0xc58d5d,x+s*.91,.37,132.4,{seg:10});
        serving(b,i,x+s*.236,.67,132.4);
      }
      b.cyl(.088,.088,.21,cream,x,.67,131.91);
      lights.halo(x,.86,131.91,.68,0xffb955,.74);
    });
    // Stage between the kitchens, with split speaker stacks and an illuminated backdrop.
    block(750,122.81,6.6,3.35);
    lights.pool(750,123.1,2.25,0xffb56a,{y:.28,sx:1.7,strength:.57});
    lights.pool(750,125.8,3.65,0xff9f50,{y:-.078,sx:1.4,strength:.4});
    lights.tube(750,.21,124.495,6.45,.044,.025,brass);
    for(let j=-6;j<=6;j++)lights.tube(750+j*.29,1.34,121.415,.055,.44+.62*Math.abs(Math.cos(j*.92)),.04,j%2?0xff7351:brass);
    b.box(6.6,.39,3.35,wood,750,-.12,122.81);
    b.box(6.6,3.4,.2,charcoal,750,.27,121.21);
    for(let j=-10;j<=10;j++)b.box(.09,3.27,.08,wood,750+j*.31,.27,121.34);
    const marquee=signMesh('LANTERN YARD','#54243c','#ffdf93',5.98,1.22,'EAST BAY NIGHT MARKET');
    marquee.position.set(750,2.99,121.47);scene.add(marquee);
    for(const s of [-1,1]){
      b.box(.89,1.52,.76,charcoal,750+s*2.59,.27,123.65);
      for(const h of [.69,1.36])b.cyl(.29,.29,.06,0x54555b,750+s*2.59,h,124.04,{rx:Math.PI/2,seg:12});
      lantern(750+s*2.24,1.96,122.37,0xff9c46);
    }
    // Frame the stage from both sides without putting poles in the camera path.
    for(const z of [126,134.2])for(const left of [733.4,754.6]){
      for(const x of [left,left+12]){
        b.cyl(.068,.102,4.12,charcoal,x,-.12,z,{seg:8});
        block(x,z,.18,.18);
        b.box(.72,.47,.72,wood,x,-.12,z,{r:.05});
        b.sphere(.51,0x427453,x,.56,z,{sy:.83,seg:7});
      }
      const h=(j:number)=>3.97-.67*Math.sin(j*Math.PI/9);
      for(let j=0;j<9;j++){
        const x=left+j*4/3;
        b.box(1.36,.036,.036,charcoal,x+2/3,(h(j)+h(j+1))/2,z,{rz:Math.atan((h(j+1)-h(j))*.75)});
        if(j)lantern(x,h(j)-.27,z,j%2?0xff6844:0xffbe58);
      }
    }
    const instrument=new Builder();guitar(instrument);
    this.instrument=instrument.mesh();this.instrument.scale.set(-1.16,1.14,1.05);
    this.instrument.rotation.x=-.34;this.instrument.visible=false;
    scene.add(b.mesh(),lights.build(),this.instrument);
  }
  draw(chars:CharacterRenderer,t:number){
    const {player:p,save,walkers}=this.g;
    if(Math.hypot(p.x-689,p.z-87)<40)shoppers(chars,t,this.visitors,walkers.wet);
    const nearby=Math.hypot(p.x-750,p.z-128)<53;
    const evening=save.clock>=.72||save.clock<.22;
    this.instrument.visible=nearby&&evening;
    if(!nearby)return;
    const pose:Pose={stride:0,phase:t*1.5,sitting:false,carrying:false,hop:0};
    stalls.forEach(({x},i)=>{
      chars.draw(x+.53*Math.sin(t*.8+i),-.12,123.19,0,this.visitors[i],{...pose,gesture:'pour',phase:t*2+i});
      chars.draw(x+.74,-.12,125.18,Math.PI,this.visitors[4+i],pose);
    });
    const count=evening?7:3;
    for(let i=0;i<count;i++){
      const dir=i%2?-1:1,a=t*.085+2*Math.PI*i/count;
      chars.draw(750+15*Math.sin(a),-.12,128.2+1.48*Math.cos(a)*dir,Math.atan2(Math.cos(a)*15,-1.48*Math.sin(a)*dir),
        this.visitors[i+8],{...pose,stride:.85,phase:t*6+i,umbrella:walkers.wet});
    }
    if(!evening)return;
    const phase=t*Math.PI*3.2;
    chars.draw(750,.27,123.34,0,this.musician,{...pose,phase,gesture:'strum'});
    this.instrument.position.set(750,1.03+.015*Math.cos(phase),123.66);
    this.instrument.rotation.z=.2+.023*Math.cos(phase);
    for(let i=0;i<3;i++)chars.draw(748.72+i*1.14,-.12,125.34-(i%2)*.27,Math.PI,this.visitors[i+15],{...pose,phase:phase*.5+i,gesture:'clap'});
    this.g.audio.gardenGuitar((p.x-750)*.6,(p.z-123.34)*.6,t);
  }
}
