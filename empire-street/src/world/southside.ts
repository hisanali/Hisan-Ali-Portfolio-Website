import {paperBloom} from '../gfx/garden-planting';
import {tree,floweringTree} from '../gfx/trees';
import {bench} from '../gfx/models';
import {kitStep} from './kit-motion';
import {cornerCart} from '../gfx/corner-carts';
import {cornerCarts,southLinks,courts,southMarkets,southHomes} from '../config/southside';
import * as THREE from 'three';
import type {Game} from '../core/game';
import {Builder,shade} from '../gfx/builder';
import {signMesh} from '../gfx/labels';
import {pavedStrip,roadSurface} from '../gfx/surfaces';
import {nightLens} from '../gfx/night';
import {randomLook,type CharacterRenderer} from '../gfx/characters';

const cream=0xffedce,ink=0x283d48,glass=0x568597;
const shops=['Orchid Books','Copper Roasters','Mint Grocer','Bluebird Records','Hearth Bakery','Field Florist','Sunset Cycles','Palm Juice'];
const paints=[0xd98b62,0x337369,0xd9a343,0x365781,0xb5503c,0xa4647b];

const ballAt=(x:number)=>({x,z:40,vx:0,vz:0});
export class Southside {
  private buildings:THREE.Mesh[]=[];
  private looks=Array.from({length:28},()=>randomLook());
  private markets:number[]=[];
  private roofs:THREE.Mesh[]=[];
  inside(x:number,z:number){return z>40&&z<46&&this.markets.some(cx=>Math.abs(x-cx)<6)}
  private samples=new Set<number>();
  private visiting=-1;
  private balls=courts.map(x=>{
    const b=new Builder();
    b.sphere(.28,0xfdf8df,0,0,0,{seg:12,rings:8});
    for(let i=0;i<6;i++)b.sphere(.096,ink,.206*Math.sin(i*1.047),0,.206*Math.cos(i*1.047),{seg:6});
    return {...ballAt(x),mesh:b.mesh()};
  });
  constructor(private g:Game){
    const scene=g.stage.scene,b=new Builder(),glow=new Builder();
    const solid=(x:number,z:number,w:number,d:number)=>g.street.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});
    const plant=(x:number,z:number,seed:number)=>{
      b.push(x,-.16,z);
      if(seed%4===1)floweringTree(b,.91,seed);
      else tree(b,.78+(seed%4)*.072,seed,'park');
      b.pop();
      for(let k=0;k<5;k++){
        const a=k*1.27;
        b.sphere(.53,k%2?0x699753:0x477949,x+.59*Math.cos(a),.17,z+.59*Math.sin(a),{seg:6,rings:4,sy:.7});
      }
      solid(x,z,.68,.68);
    };
    // The south road continues east into the bay, with short blocks between the gardens.
    b.box(680,.12,37,0x81af69,280,-.29,68.5);
    for(const [left,z] of [[-54,53],[270,29]]){
      const length=620-left;
      const road=roadSurface(length,0,8,g.stage.roadWetness,[2,6]);
      road.position.set(left+length/2,-.135,z);scene.add(road);
      for(let x=left+3;x<619;x+=5)b.box(2.5,.01,.145,0xffda85,x,-.132,z);
      for(const s of [-1,1]){
        b.box(length,.01,.1,cream,left+length/2,-.131,z+s*3.72);
        b.box(length,.052,2,0xd9c8ad,left+length/2,-.18,z+s*5);
        const paving=pavedStrip(length,2,2.4,0xe7cda7,0x957659,s<0);
        paving.position.set(left+length/2,-.112,z+s*5);
        scene.add(paving);
        b.box(length,.115,.225,0xe3cda9,left+length/2,-.19,z+s*4.04,{r:.042});
      }
      for(let x=left+10;x<615;x+=20){
        const post=z+4.48,iron=0x294a4b,brass=0xcc9552;
        b.lathe([[.19,0],[.19,.14],[.136,.23],[.122,.68],[.076,.79],[.064,3.76],[.12,3.82]],iron,x,-.15,post,{seg:8});
        for(const y of [.51,3.52])b.cyl(.115,.117,.061,brass,x,y,post,{seg:8});
        b.box(.134,.127,1.21,iron,x,3.64,post-.47,{r:.047});
        b.box(.077,.078,.83,iron,x,3.335,post-.33,{rx:.73});
        b.sphere(.123,brass,x,3.82,post,{seg:8});
        b.lathe([[.356,0],[.36,.065],[.166,.164],[.094,.268]],iron,x,3.387,post-.944,{seg:10});
        b.cyl(.291,.199,.36,0xffe1a1,x,3.03,post-.944,{seg:8});
        glow.cyl(.299,.207,.36,0xffc473,x,3.03,post-.944,{seg:8});
        b.cyl(.227,.178,.064,iron,x,2.981,post-.944,{seg:8});
        solid(x,z+4.48,.2,.2);
      }
    }
    for(const x of southLinks){
      for(const [z,d] of [[19.35,11.3],[41,16]]){
        if(z===41&&courts.includes(x))continue;
        b.box(6,.029,d,0x646970,x,-.094,z);
        for(const s of [-1,1])b.box(.13,.013,d,cream,x+s*2.76,-.062,z);
      }
      for(const z of [29,53])for(let j=0;j<9;j++)
        b.box(1.7,.009,.38,cream,x+4,-.11,z-3.4+j*.85);
    }
    const build=(x:number,z:number,seed:number,high:boolean)=>{
      const m=new Builder(),w=high?12:8,d=high?10:7;
      const h=high?14+seed*13%32:3.55+seed%2*2.32;
      const paint=paints[seed%paints.length];
      m.box(w,h,d,high?ink:seed%3?cream:0xe1ae82,0,0,0);
      if(high){
        // Recessed ribbon windows, concrete floor plates and a stepped penthouse.
        for(let j=0;j<h-2;j+=2.8){
          m.box(w+.34,.24,d+.34,0xd5d2c6,0,j,0);
          for(const s of [-1,1]){
            m.box(w-.56,1.81,.08,seed%2?glass:0x476e82,0,j+.58,s*(d/2+.02));
            m.box(.08,1.9,d-.6,0x416674,s*(w/2+.02),j+.58,0);
          }
        }
        for(let k=-3;k<=3;k++){
          const x=k*1.6;
          for(const side of [-1,1]){
            m.box(.097,h,.15,0xabc3c6,x,0,side*5.09);
            m.box(.14,h,.107,0xa6bbc3,side*6.09,0,x*.8);
          }
        }
        for(let j=2.8;j<h-2;j+=2.8){
          const floor=Math.round(j/2.8);
          for(let k=-3;k<=3;k++){
            const tint=[0x8eb3c2,0x6e9baa,0x426276,0x69909c][(seed+floor*3+k+4)%4];
            m.box(1.48,.36+.28*((floor*3+k+seed)%3),.036,tint,k*1.6,j+1.35,-5.081);
          }
          if(seed%3!==0){
            const side=seed%2?1:-1;
            m.box(3.72,.21,1.32,cream,side*3.8,j,-5.69);
            m.box(3.67,.73,.065,0x547887,side*3.8,j+.2,-6.3);
            m.box(3.78,.086,.1,ink,side*3.8,j+.94,-6.3);
            for(const dx of [-1.8,1.8])m.box(.09,.84,1.3,ink,side*3.8+dx,j+.17,-5.66);
            m.box(1.47,.32,.42,0x356653,side*3.8,j+.92,-6.13);
          }
        }
        for(const s of [-1,1])for(const t of [-1,1])m.box(.43,h,.43,0xd6d5cc,s*5.85,0,t*4.85);
        m.box(8,3,7,0x476876,0,h,0);m.box(8.7,.28,7.6,cream,0,h+3,0);
        m.cyl(.05,.12,3,ink,2,h+3,-1,{seg:6});
        m.box(5,.21,1.84,paint,0,2.66,-5.78);
        for(const side of [-1,1]){
          m.box(.15,2.65,.15,0xb99661,side*2.2,0,-6.42);
          m.box(1.24,.71,.83,0x767478,side*3.74,.14,-5.52);
          for(let k=-1;k<=1;k++)m.sphere(.39,0x31735a,side*3.74+k*.32,1,-5.52,{seg:7,sy:1.41});
        }
      }else{
        // Separate roof courses overlap the eaves. Matching shutters frame recessed glass.
        const wood=shade(paint,-.38), porcelain=0xfff1ce;
        m.box(8.16,.37,7.16,0x917362,0,0,0);
        m.box(8.21,.082,7.21,porcelain,0,.35,0);
        m.cyl(.14,.14,8.22,wood,0,h+1.79,0,{rx:Math.PI/2,seg:8});
        for(const s of [-1,1]){
          m.box(4.81,.21,8.06,paint,2.15*s,h+.81,0,{rz:-s*.42});
          for(let i=1;i<9;i++){
            const f=i/9;
            m.box(.091,.069,8.084,i%2?shade(paint,-.15):wood,s*4.32*f,h+1.895-1.934*f,0,{rz:-s*.42});
          }
          for(const end of [-1,1]){
            m.box(4.82,.232,.143,wood,2.15*s,h+.786,end*4.04,{rz:-s*.42});
            m.box(4.79,.081,.066,porcelain,2.15*s,h+.813,end*4.127,{rz:-s*.42});
          }
          m.box(.2,h,.16,porcelain,s*3.927,0,-3.525);
          const wx=2.34*s;
          for(const y of h>5?[1,3.64]:[1]){
            m.box(1.71,1.59,.19,porcelain,wx,y-.09,-3.551,{r:.052});
            m.box(1.48,1.38,.08,glass,wx,y,-3.624);
            m.box(1.43,.35,.027,0x9cb4b4,wx,y+.988,-3.675);
            m.box(1.84,.127,.38,porcelain,wx,y-.116,-3.64);
            m.box(.064,1.4,.08,porcelain,wx,y,-3.69);
            m.box(1.48,.065,.083,porcelain,wx,y+.894,-3.698);
            for(const q of [-1,1]){
              const sx=wx+q*1.038;
              m.box(.335,1.46,.129,wood,sx,y-.04,-3.542);
              for(let j=0;j<6;j++)m.box(.285,.176,.068,paint,sx,y+.027+j*.219,-3.62,{rx:.21});
            }
          }
        }
        m.box(1.95,2.493,.17,porcelain,0,0,-3.539);
        m.box(1.497,2.258,.079,wood,0,.052,-3.627);
        for(const q of [-1,1]){
          m.box(.555,.604,.046,paint,q*.331,.18,-3.683);
          m.box(.531,.799,.055,glass,q*.324,1.18,-3.689);
          m.box(.071,2.45,.062,wood,q*.899,0,-3.653);
          m.box(.264,.25,.267,porcelain,q*1.12,0,-4.87);
        }
        m.box(.411,.084,.058,0xd9aa54,0,.921,-3.704);
        m.sphere(.077,0xeabd62,.545,1,-3.722,{seg:8});
        m.box(2.678,.141,.175,wood,0,2.469,-4.948);
        for(let i=0;i<9;i++)m.box(.281,.19,.095,i%2?porcelain:paint,(i-4)*.289,2.31,-4.953,{r:.046});
        m.fin([[-4,0],[4,0],[0,1.8]],7,0xf3dcb4,0,h-.02,0);
        m.box(8.32,.21,7.32,cream,0,h-.14,0);
        m.box(1.04,.58,.12,ink,0,h+.33,-3.54);
        for(let k=0;k<4;k++)m.box(.95,.047,.14,0xd9d3bd,0,h+.39+k*.128,-3.58);
        m.box(.88,1.74,.85,0xad694c,2,h+.16,1);
        m.box(1,.15,1,0x604748,2,h+1.86,1);
        for(const s of [-1,1]){
          m.box(1.7,.28,.42,0x87543e,s*2.34,1,-3.71);
          for(let j=-2;j<=2;j++)m.sphere(.19,j%2?0xdb6363:0x428055,s*2.34+j*.27,1.33,-3.76,{seg:6,rings:4});
          m.box(1.64,1.17,.18,glass,s*4.02,1.23,0,{ry:Math.PI/2});
        }
        m.box(2.5,.17,1.67,paint,0,2.53,-4.15);
        for(const s of [-1,1])m.box(.15,2.6,.15,cream,s*1.12,0,-4.87);
      }
      m.box(1.66,2.33,.19,ink,0,0,-d/2);
      if(high)m.box(1.35,1.4,.2,glass,0,.71,-d/2-.04);
      m.box(2.4,.14,.85,0xb49678,0,.01,-d/2-.39);
      if(high)m.sphere(.067,0xe0b664,.54,1,-d/2-.18,{seg:6});
      const mesh=m.mesh();mesh.position.set(x,-.155,z);mesh.name=high?'Southside tower':'Garden house';
      const lit=new Builder();
      if(high){
        for(let j=0;j<h-2;j+=2.8)for(let k=-2;k<=2;k++){
          // Windows share a single night material per building.
          if((Math.floor(j*2)+k+seed)%3===0)lit.box(1.15,1.33,.06,0xffd695,k*2.15,j+.85,-5.09);
        }
      }else{
        lit.box(1.3,1.16,.04,0xffdc99,-2.34,1.1,-3.664);
        if(h>5)lit.box(1.36,1.29,.033,0xffc97b,2.34,3.68,-3.668);
        lit.box(.488,.76,.04,0xffde91,-.324,1.2,-3.711);
        lit.box(.488,.76,.04,0xffde91,.324,1.2,-3.711);
      }
      mesh.add(lit.mesh(nightLens,false));scene.add(mesh);this.buildings.push(mesh);
      solid(x,z,w,d);
      if(high)for(const side of [-1,1])solid(x+side*2.2,z-6.42,.17,.17);
      b.box(2,.038,z-59,0xcbbca6,x,-.17,(z+59)/2);
      plant(x-w/2-1.7,z-3.3,seed);
      for(const side of [-1,1]){
        const cx=x+side*4.4;
        b.box(4.86,.24,.66,0x99644a,cx,-.16,60.3,{r:.083});
        b.box(4.92,.074,.704,0xd49c6a,cx,.044,60.3);
        for(let i=0;i<9;i++){
          const px=cx+(i-4)*.522;
          const top=.32+.092*Math.sin(i*5+seed);
          b.sphere(.407,i%2?0x3a7450:0x517e42,px,top-.116,60.29,{seg:7,rings:4,sy:.79,sz:.86});
          for(const q of [-1,1])paperBloom(b,px+.12*q,top+.135+.032*q,60.064+.071*q,[0xf87754,0xffce65,0xffedd0][(i+seed+q+3)%3],.125+.016*q,i+q+3);
        }
        // Painted slats stay within the planter footprint and leave the front path clear.
        for(let i=0;i<13;i++)b.box(.235,.42+.053*Math.cos(i*.52),.062,cream,cx+(i-6)*.383,-.16,59.933,{r:.03});
        b.box(4.91,.058,.064,0xc99764,cx,.012,59.898);
      }
    };
    for(const {x,z,high,seed} of southHomes){
      build(x,z,seed,high);
      if(!high)plant(x+6.4,64,seed+1);
    }
    // Shade the park-side pavement without closing the gaps to the gardens.
    for(let i=0;i<19;i++){
      const x=53+i*11.5;
      const z=45.72+.37*Math.sin(i*2);
      b.push(x,-.16,z);
      if(i%4===0)floweringTree(b,.85,i+17);
      else tree(b,.86+.12*Math.cos(i),i+42,'park');
      b.pop();
      solid(x,z,.46,.46);
      if(i%3===0){
        bench(b.push(x+2.35,-.16,46.21));b.pop();
        solid(x+2.35,46.21,1.63,.52);
      }
    }
    for(const cart of cornerCarts){
      scene.add(cornerCart(b,glow,cart));
      solid(cart.x,cart.z,2.58,1.02);
    }
    // Gardens continue behind the homes, with a perimeter walk and a tree line.
    b.box(560,.058,2.3,0xd1be9e,335,-.184,76);
    for(let i=14;i<82;i++)plant(-51+i*8.1,80+Math.sin(i*3.8),i);
    // Smaller shopfronts, produce stands and play courts between the two streets.
    for(const [i,x] of southMarkets.entries()){
      this.markets.push(x);
      for(let j=0;j<12;j++)b.box(31,.036,.989,j%2?0xd4bda6:0xddc8ac,x,-.165,35.5+j);
      for(const side of [-1,1])for(let k=0;k<4;k++)b.box(.06,.013,11.8,0xb09077,x+side*(7.1+k*.21),-.126,41);
      const store=new Builder(),paint=paints[i%6];
      // A recessed arcade, with a clear walk-in centre aisle and removable canopy.
      b.box(12,4.18,.18,cream,x,-.13,45.91);solid(x,45.91,12,.18);
      b.box(12,.032,6,0xf2dfbf,x,-.136,43);
      store.box(12,1.34,.24,cream,0,2.87,-3);
      store.box(12.42,.34,6.4,ink,0,4.18,0);
      for(const side of [-1,1]){
        b.box(.17,4.25,6,cream,x+5.92*side,-.13,43);solid(x+5.92*side,43,.17,6);
        const shelf=x+3.5*side;
        b.box(4.9,.49,.26,paint,shelf,-.12,40);
        solid(shelf,40,4.9,.27);
        for(let j=-1;j<=1;j++)b.box(.11,2.99,.16,ink,shelf+j*2.36,-.1,40);
        for(let k=0;k<3;k++){
          b.box(4.15,.1,.56,0x926143,shelf,.5+k*.66,40.42);
          for(let j=0;j<10;j++){
            const xx=shelf-1.79+j*.397, y=.6+k*.66;
            const tint=paints[(k+j+i)%6];
            if(i===0)b.box(.32,.34+(j*7+k)%4*.045,.3,tint,xx,y,40.4);
            if(i===1||i===7)b.cyl(.114,.092,.32,tint,xx,y,40.4,{seg:7});
            if(i===2||i===4)b.sphere(.18,i===4?0xc98545:tint,xx,y+.13,40.4,{sy:.72,seg:6,rings:4});
            if(i===3)b.cyl(.192,.192,.05,ink,xx,y+.18,40.4,{rx:Math.PI/2,seg:12});
            if(i===5)b.sphere(.19,k===0?0x4c8856:tint,xx,y+.15,40.4,{seg:7,rings:4});
          }
        }
        if(i===6){
          for(const dx of [-.8,.8])b.torus(.53,.067,ink,shelf+dx,1.14,40.08,{seg:16,rings:5});
          b.box(1.8,.09,.1,paint,shelf,1.28,40.1);
        }
        b.box(3.7,1,.91,ink,shelf,-.11,43.7);
        b.box(3.84,.1,1,paint,shelf,.89,43.7);
        solid(shelf,43.7,3.8,1);
        glow.box(3.92,.063,.13,0xffedc4,shelf,2.55,40.18);
      }
      for(let j=0;j<16;j++)store.box(.75,.17,1.52,j%2?cream:paint,-5.625+j*.75,2.81,-3.7,{rx:-.15});
      const mesh=store.mesh(),sign=signMesh(shops[i].toUpperCase(),'#203742','#fff8df',6.9,.95);
      sign.position.set(0,3.66,-3.16);sign.rotation.y=Math.PI;mesh.add(sign);
      mesh.position.set(x,-.13,43);scene.add(mesh);this.roofs.push(mesh);
      g.street.carTrees.push({x0:x-6,x1:x+6,z0:40,z1:46});
      for(const side of [-1,1]){
        plant(x+side*13.5,44,i);
        const a=x+side*10;
        b.box(3,.85,1.27,0xa66441,a,-.13,40);
        for(const k of [-1,1])b.box(.09,2.44,.09,ink,a+k*1.41,0,40);
        for(let k=-4;k<=4;k++){
          const tint=k%2?cream:paints[(i+(side===1?1:3))%6];
          b.box(.398,.13,2.74,tint,a+k*.4,2.41,40,{rx:-.15});
          b.box(.398,.23,.081,tint,a+k*.4,2.07,38.67);
        }
        for(let j=0;j<4;j++)b.box(3.06,.124,.09,0xc68a59,a,.02+j*.174,39.33);
        for(let j=-1;j<=1;j++){
          b.box(.063,.28,1.27,0xd7a56b,a+j*.99,.73,40);
          glow.sphere(.086,0xffd892,a+j*1.08,2.04,38.81,{seg:6});
        }
        for(let k=-3;k<=3;k++)for(let j=-1;j<=1;j++)b.sphere(.184,[0xe96239,0xf4c43e,0x65aa55][j+1],a+.37*k,.85,40+j*.36,{seg:6,rings:4});
        solid(a,40,3,1.28);
      }
    }
    // Pocket pitches sit beside the junctions, away from through traffic.
    courts.forEach((x,i)=>{
      const z=40;
      b.box(7.8,.05,11,0x458876,x,-.138,z);
      for(const s of [-1,1]){
        b.box(.09,.008,10,cream,x+3.44*s,-.084,z);
        b.box(6.9,.008,.09,cream,x,-.083,z+5*s);
        for(const k of [-1,1])b.cyl(.048,.048,1.55,cream,x+k*1.48,-.08,z+5*s);
        b.box(3.05,.09,.09,cream,x,1.45,z+5*s);
      }
      for(const side of [-1,1]){
        for(let k=-6;k<=6;k++)b.box(.022,1.5,.02,cream,x+k*.24,-.075,z+side*5.09);
        for(let j=0;j<6;j++)b.box(2.94,.02,.019,cream,x,j*.25,z+side*5.09);
      }
      b.torus(1.38,.045,cream,x,-.068,z,{rx:Math.PI/2,seg:24,rings:4});
      b.box(6.9,.009,.08,cream,x,-.083,z);
      scene.add(this.balls[i].mesh);
    });
    b.addSpatialMeshes(scene,33);scene.add(glow.mesh(nightLens,false));
  }
  draw(chars:CharacterRenderer,time:number,dt:number){
    const p=this.g.player;
    for(const m of this.buildings){
      m.visible=Math.abs(p.x-m.position.x)<115&&Math.abs(p.z-m.position.z)<105;
      if(m.visible)this.g.stage.cutVehicle(m,p);
    }
    // Each pair stays on one pavement, clear of the three side streets.
    if(Math.abs(p.x-6)<75&&Math.abs(p.z-78)<54){
      for(let i=0;i<8;i++){
        const side=i<4?-1:1, t=time*.14+i*1.87;
        const x=6+side*20+11*Math.sin(t);
        chars.draw(x,-.11,78+(i%2?1:-1)*(4.08+(i%4)*.19),
          Math.sign(Math.cos(t))*Math.PI/2,this.looks[16+i],
          {phase:time*7+i,stride:Math.abs(Math.cos(t)),hop:0,sitting:false,carrying:false});
      }
    }
    if(Math.abs(p.z-57)<34){
      const daytime=this.g.save.clock>.23&&this.g.save.clock<.91;
      for(const [i,cart] of cornerCarts.entries()){
        if(Math.abs(cart.x-p.x)>44||!daytime)continue;
        const t=time*1.7+i*3;
        const pose={phase:t,stride:0,hop:0,sitting:false,carrying:false};
        chars.draw(cart.x,-.125,cart.z+.75,Math.PI,this.looks[i],{...pose,gesture:cart.kind===1?'inspect':'pour'});
        chars.draw(cart.x+.41,-.125,cart.z-.97,-.23,this.looks[10+i],
          {...pose,lookAround:.31*Math.sin(t*.62),paperParcel:cart.kind===1,umbrella:this.g.street.raining});
      }
      if(daytime&&!this.g.street.raining)for(let i=0;i<19;i+=3){
        const x=55.35+i*11.5;
        if(Math.abs(x-p.x)>36)continue;
        for(const side of [-1,1])chars.draw(x+.418*side,.04,46.25,-side*.45,this.looks[(i+side+4)%28],
          {phase:time*1.72+i+side,stride:0,hop:0,sitting:true,carrying:false,lookAround:-side*.43,
            picnicSnack:side===1});
      }
      // A loop per block keeps residents on the pavement, independent of
      // camera motion. The two lanes stagger both direction and pace.
      for(let i=0;i<28;i++){
        const left=58+i*20;
        if(Math.abs(left-p.x)>53||(!daytime&&i%3!==0))continue;
        const t=time*.125+i*2.39,dir=i%2?1:-1;
        const x=left+dir*12*Math.sin(t),speed=Math.cos(t);
        chars.draw(x,-.128,i%2?57.58:58.47,Math.atan2(dir*speed,.075*Math.sin(t)),this.looks[i],
          {phase:(Math.asin(Math.sin(t))+Math.PI/2)*12*Math.PI*dir/(kitStep(0)*this.looks[i].scale),
            stride:Math.min(1,Math.abs(speed)*3),hop:0,sitting:false,carrying:false,
            umbrella:this.g.street.raining,groceryBasket:i%4===0});
      }
    }
    let stop=-1;
    for(const [i,x] of this.markets.entries()){
      const nearby=Math.abs(p.x-x)<7 && p.z>38.9 && p.z<47;
      this.roofs[i].visible=!nearby;
      if(nearby&&p.z>40&&p.z<46)stop=i;
      if(Math.abs(p.x-x)>39||Math.abs(p.z-40)>37)continue;
      for(const side of [-1,1]){
        const a=x+side*10;
        if(!p.unavailable&&!p.cycling&&Math.hypot(p.x-a,p.z-39)<2)stop=i;
        const pose={phase:time*2,stride:0,hop:0,sitting:false,carrying:false};
        chars.draw(x+side*3.5,-.11,44.86,Math.PI,this.looks[(i+side+23)%28],{...pose,gesture:'pour'});
        chars.draw(a,-.13,41,Math.PI,this.looks[i*2+(side+1)/2],{...pose,gesture:'pour'});
        chars.draw(a+.4,-.13,38.7,0,this.looks[17+i],pose);
      }
      for(let j=0;j<3;j++){
        const t=time*.17+j*2.09+i;
        chars.draw(x+14*Math.sin(t),-.12,36+j*.53,Math.sign(Math.cos(t))*Math.PI/2,this.looks[(i*3+j)%28],
          {phase:time*8+j,stride:Math.abs(Math.cos(t)),hop:0,sitting:false,carrying:false});
      }
    }
    if(stop!==this.visiting&&stop>=0&&!this.samples.has(stop)){
      this.samples.add(stop);
      this.g.floats.show(p.x,2,p.z,this.samples.size===shops.length?'Market tour complete!':shops[stop]+' · '+this.samples.size+'/8','good');
    }
    this.visiting=stop;
    for(const [i,ball] of this.balls.entries()){
      const x=courts[i],dx=ball.x-p.x,dz=ball.z-p.z,d=Math.hypot(dx,dz);
      if(d<.86&&d>.001&&!p.unavailable&&!p.cycling&&Math.hypot(p.vx,p.vz)>.1){
        ball.vx=dx/d*7;ball.vz=dz/d*7;
      }
      ball.x+=ball.vx*dt;ball.z+=ball.vz*dt;
      ball.vx*=Math.exp(-dt*.97);ball.vz*=Math.exp(-dt*.97);
      if(Math.abs(ball.x-x)>3.35){ball.x=x+Math.sign(ball.x-x)*3.35;ball.vx*=-.73;}
      if(Math.abs(ball.z-40)>5){
        if(Math.abs(ball.x-x)<1.45){
          this.g.floats.show(x,2,ball.z,'Goal!','good');Object.assign(ball,ballAt(x));
        }else{ball.z=40+Math.sign(ball.z-40)*5;ball.vz*=-.7;}
      }
      ball.mesh.rotation.x+=ball.vz*dt/.28;ball.mesh.rotation.z-=ball.vx*dt/.28;
      ball.mesh.position.set(ball.x,.21,ball.z);
    }
  }
}
