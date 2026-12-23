import {sakuraResidents} from '../gfx/sakura-residents';
import {sakuraLocal} from '../gfx/sakura-local';
import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {nightLens} from '../gfx/night';
import {facadeFinish,streetDetails} from '../gfx/sakura-street';
import type {AABB} from './nav';

import {railX as X,railZ as Z,avenueTrees} from '../config/sakura';
import {market} from './sakura-market';
type Visitor={x:number;z:number};
export function sakura(scene:THREE.Scene,boxes:AABB[],sound:(phase:number,volume:number)=>void){
  const root=new THREE.Group(), b=new Builder(),lit=new Builder();
  root.name='Sakura Crossing';root.position.set(X,0,Z);root.rotation.y=Math.PI;scene.add(root);
  function block(x:number,z:number,w:number,d:number){
    const box={x0:X-x-w/2,x1:X-x+w/2,z0:Z-z-d/2,z1:Z-z+d/2};
    boxes.push(box);return box;
  }
  const ink=0x303038,wood=0x784430,cream=0xffe7bc,gold=0xffb433,roof=0x394957;
  b.box(31,.024,33,0xc5b7a0,0,-.12,.5);
  streetDetails(root,b,lit);
  market(b,lit,block);
  for(const [x,z] of avenueTrees)block(x,z,.42,.42);
  block(8.66,-7.25,7.88,7.5);
  for(const [x,z] of [[-5,5],[5.7,14.7],[-6.5,14.8],[-7,-12],[5.5,-13],[-5,-18]])block(x,z,.38,.38);
  for(const s of [-1,1]){
    b.box(.086,.008,31,cream,s*3,-.078,0);
    b.box(1.2,.032,31,0xe3dace,s*3.99,-.096,0);
    for(let i=-15;i<16;i++)b.box(1.16,.006,.022,0xab9e8e,s*3.99,-.064,i);
    for(const z of [-7,10]){
      if(s===1&&z<0)continue;
      const x=s*8.3;
      block(x,z,6.3,6.8);
      b.push(x,-.09,z,s*Math.PI/2);
      b.box(6.8,5.2,6.3,s>0?0xf0cba9:0xffebce,0,0,0);
      for(const y of [.55,3.24]){
        b.box(6,1.55,.09,ink,0,y,-3.19);
        for(let j=-4;j<=4;j++)b.box(.58,1.39,.05,0x52616b,j*.65,y+.08,-3.26);
        for(const dy of [.18,1.14])b.box(6,.05,.06,wood,0,y+dy,-3.3);
      }
      for(const j of [-3.28,0,3.28])b.box(.15,5.27,.17,wood,j,0,-3.25);
      if(z>0)for(let j=-1;j<=1;j+=2){
        b.box(.14,5.13,.14,wood,j*3.4,0,2.98);
        for(let k=0;k<16;k++)b.box(.084,.088,6.18,0xc1a886,j*3.412,.32*k,-.02);
        b.box(.22,.19,4.15,wood,j*3.66,5.58,-1.84,{rx:-.42});
        b.box(.22,.19,4.15,wood,j*3.66,5.58,1.84,{rx:.42});
      }
      if(z<0)b.push(0,0,0,Math.PI/2);
      b.box(7.65,.18,.22,ink,0,6.62,0);
      for(const dir of [-1,1]){
        b.box(7.35,.17,4.25,roof,0,5.73,dir*1.87,{rx:dir*.42});
        for(let j=-12;j<=12;j++)b.box(.09,.085,4.24,0x62707b,j*.298,5.89,dir*1.87,{rx:dir*.42});
      }
      for(const side of [-1,1]){
        b.fin([[-3.18,0],[0,1.44],[3.18,0]],.085,0xd3b090,side*3.16,5.09,0,{ry:Math.PI/2});
      }
      if(z<0)b.pop();
      b.box(6.98,.14,1.14,wood,0,2.61,-3.58,{rx:-.21});
      if(z<0)for(let i=-2;i<=2;i++)b.box(.59,.58,.065,0x27445b,i*.62,2,-3.93);
      for(const dx of [-2.54,2.54]){
        lit.push(x,-.09,z,s*Math.PI/2);
        lit.sphere(.23,0xffb257,dx,2.02,-3.86,{sy:1.51,seg:10});
        lit.pop();
        for(const y of [1.65,2.32])b.cyl(.135,.135,.075,ink,dx,y,-3.86);
      }
      if(z>0)for(const end of [-1,1]){
        const dx=end*3.54;
        for(const y of [.57,3.11]){
          b.box(.16,1.65,4.74,wood,dx,y,0);
          for(let j=-3;j<=3;j++){
            b.box(.08,1.46,.57,j%3===0?0xb69a7d:0x3c4958,dx+end*.111,y+.09,j*.65);
            for(const h of [.49,1.12])b.box(.1,.045,.6,wood,dx+end*.14,y+h,j*.65);
          }
          b.box(.76,.092,5.17,roof,dx+end*.19,y+1.77,0,{rz:-end*.22});
          b.box(.37,.108,4.98,0x563c2b,dx+end*.06,y-.078,0);
        }
      }
      for(let j=-15;j<=15;j++){
        b.box(.065,2.51,.08,0x6b3929,j*.21,.02,-3.38);
        b.box(.18,.12,1.25,0x415160,j*.22,2.72,-3.6,{rx:-.21,r:.05});
      }
      for(let k=0;k<4;k++)b.box(6.8,.075,.14,wood,0,k*.13,-3.41);
      for(let j=-3;j<=3;j++)b.box(.095,1.91,.12,wood,j,3.03,-3.34);
      b.pop();
    }
    for(let i=0;i<6;i++){
      const x=s*(6+i*3.6),y=.55*i;
      b.box(3.62,2.6+y,5,0x746d70,x,-.12,-16);
      b.box(3.7,1,1.1,0x56784c,x,2.28+y,-14,{r:.22});
      if(i===0)continue;
      const top=[0,5.32,7.53,5.63,4.98,6.7][i]+s*.37;
      b.box(3.45,top-2.47,4,i%2?cream:0xb7947d,x,2.47+y,-16.4);
      b.box(3.78,.24,4.4,roof,x,top+y,-16.4);
      for(const j of [-1,1])b.box(.99,1.28,.12,ink,x+j*.8,top-1.67+y,-14.39);
    }
    block(s*14.9,-16,21.5,5);
    // Fence the two rail corridors, keeping the centre clear.
    block(s*19,0,30,4);
    for(const dz of [-2,2]){
      for(let j=4;j<=34;j+=2)b.box(.085,1,.085,roof,s*j,-.1,dz);
      for(const y of [.29,.79])b.box(30,.06,.06,roof,s*19,y,dz);
    }
    b.box(11,6,9,0x52724e,s*37,-.12,0,{r:1.8});
    b.box(2.2,5.7,7,0x8b8881,s*32,0,0);
    b.box(.16,4.15,4.1,0x25232d,s*30.85,0,0);
  }
  b.box(68,.033,3.6,0x6f685f,0,-.065,0);
  for(let i=-47;i<=47;i++)b.box(.22,.04,2.44,wood,i*.7,-.032,0);
  b.box(8,.04,3.9,0xc2afa1,0,.01,0);
  for(const s of [-1,1]){
    b.box(68,.06,.11,ink,0,.004,s*.77);
    b.box(68,.016,.07,0xb4adb0,0,.064,s*.77);
    for(let i=-3;i<=3;i++)b.box(.64,.012,.09,cream,i,-.073,s*4);
  }
  for(let x=-28;x<=28;x+=14){
    if(x!==0){
      b.cyl(.068,.11,6.7,ink,x+6,0,2.25);
      b.box(.36,.46,.37,0x868183,x+6,-.11,2.25);
      block(x+6,2.25,.36,.37);
    }
    b.box(.1,.1,4.28,ink,x===0?5.7:x+6,6.45,.38);
  }
  for(const z of [-1,0,1])b.box(65,.021,.026,ink,0,6.38,z);
  const signal=new THREE.MeshBasicMaterial({vertexColors:true});
  const arms:THREE.Mesh[]=[], bulbs:THREE.Mesh[]=[],barriers:AABB[]=[];
  for(const s of [-1,1]){
    const x=s*3.83,z=s*2.57;
    b.box(.58,.18,.56,0x8c8175,x,-.085,z,{r:.035});
    b.box(.38,.86,.4,ink,x,.085,z,{r:.04});
    for(let k=0;k<3;k++)b.box(.38,.094,.022,gold,x,.21+k*.23,z+s*.212,{rz:s*.34});
    b.cyl(.185,.185,.51,0x52505a,x,.63,z,{rx:Math.PI/2});
    block(x,z,.58,.56);

    for(let i=0;i<14;i++){
      const color=i%2?ink:gold;
      if(i>=3)b.box(.15,.27,.15,color,x,i*.27,z);

    }
    for(const dir of [-1,1]){
      b.box(1.5,.15,.13,gold,x,3.5,z,{rz:dir*.71});
      b.cyl(.25,.25,.19,ink,x+dir*.26,2.625,z,{rx:Math.PI/2});
      const light=new Builder();
      for(const face of [-1,1])light.sphere(.143,0xff3322,0,0,face*.116,{sz:.37,seg:12});
      const lens=light.mesh(signal,false);lens.position.set(x+dir*.26,2.72,z);
      root.add(lens);bulbs.push(lens);
    }
    // Paired half barriers stay below the overhead lines and clear the signal heads.
    for(const side of [-1,1]){
      const px=side*3.83,arm=new Builder();
      if(side!==s){
        b.box(.52,.18,.53,0x8c8175,px,-.085,z,{r:.035});
        b.box(.34,.87,.38,ink,px,.085,z,{r:.035});
        b.box(.36,.13,.4,gold,px,.64,z);
        block(px,z,.52,.53);
      }
      b.cyl(.134,.134,.36,0x534a45,px,.7,z+s*.162,{rx:Math.PI/2,seg:12});
      for(let k=0;k<10;k++)arm.box(.38,.105,.085,k%2?gold:ink,-side*(k+.5)*.38,0,0);
      const mesh=arm.mesh();
      mesh.name='Sakura barrier';
      mesh.position.set(px,.88,z+s*.31);
      root.add(mesh);arms.push(mesh);
    }
    barriers.push(block(0,z,7.6,.12));
  }
  // The continuation beyond the northern play boundary climbs two blocks.
  const rise=.207, pitch=Math.atan(rise);
  b.box(13,.055,4,0x827e7e,0,-.12,-18);
  b.box(7.9,.19,30*Math.hypot(1,rise),0x606071,0,15*rise-.27,-35,{rx:pitch});
  for(const side of [-1,1]){
    b.box(.084,.01,30*Math.hypot(1,rise),0xdcd5bf,side*2.47,15*rise-.067,-35,{rx:pitch});
    b.box(.4,.17,30*Math.hypot(1,rise),0x948781,side*2.95,15*rise-.12,-35,{rx:pitch});
    for(let k=0;k<6;k++){
      const x=side*(7.1+.41*Math.sin(k*3.4)),z=-21-k*5,y=k*5*rise;
      b.box(7.8,3.2+y,5.04,0x625e63,x,-.16,z);
      for(let row=0;row<6;row++)for(let col=0;col<6;col++)
        b.box(.27,.45,.802,[0x776e68,0x88807c,0x605c62,0x766965][(k+row*5+col*3)%4],x-side*3.88,y+.478*row,z-2.01+col*.835);
      const height=[2.8,4.5,2.3,3.3,3.9,2.7][side===1?k:5-k];
      b.box(5,height,4.8,k%2?0xbac3c6:0xd4b59e,x,2.8+y,z);
      if((k+(side===1?1:0))%3===0){
        b.box(5.43,.24,5.2,0x494254,x,2.81+y+height,z);
        b.box(2.44,.68,2.1,0xc9bdb3,x,3.05+y+height,z);
      }else for(const s of [-1,1])
        b.box(3.18,.16,5.4,k%2?roof:0x754739,x+s*1.41,3.34+height+y,z,{rz:-s*.42});
      for(let j=-1;j<=1;j++)b.box(.87,1.34,.11,ink,x+j,3.45+y,z+2.42);
      for(let j=0;j<8;j++){
        const h=.9+.43*Math.sin(j*3.8);
        b.sphere(h,j%3?0x47604a:0x769254,x+Math.cos(j*4)*2.55,3+y,z+Math.sin(j*7)*2,{seg:7,rings:5});
      }
    }
    // Slatted windows, rain gutters and laundry balconies facing the track.
    if(side<0){
    const x=side*8.3;
    // Weatherboards and lattice doors under a separate street-facing tiled eave.
    for(let i=0;i<26;i++)b.box(6.33,.033,.048,0x9b7860,x,.18+i*.19,-3.578);
    for(let i=-5;i<=5;i++)b.box(.06,5,.08,wood,x+i*.61,0,-3.56);
    for(let j=0;j<36;j++)b.box(.165,.128,.94,roof,x-3.15+j*.18,2.64,-3.2,{r:.054,rx:.26});
    b.box(6.36,.54,.17,wood,x,.02,-3.55);
    for(const y of [.74,3.04]){
      b.box(5.65,1.55,.17,wood,x,y,-3.54);
      for(let j=-3;j<=3;j++){
        b.box(.69,1.35,.09,side>0?0x526373:0xf4d6a5,x+j*.78,y+.09,-3.42);
        b.box(.7,.048,.06,ink,x+j*.78,y+.95,-3.35);
      }
      b.box(6,.13,.6,roof,x,y+1.54,-3.35);
    }
    for(let j=0;j<9;j++)b.box(.072,1.94,.15,wood,x+1.26+j*.16,-.04,-3.3);
    b.box(1.59,.14,.31,wood,x+1.95,1.94,-3.25);
    block(x,-3.04,6.3,1.2);
    }
    for(const z of [7.3,12.4]){
      const u=side*4.23;
      b.cyl(.24,.19,.54,wood,u,-.09,z);
      block(u,z,.46,.46);
      for(let k=0;k<32;k++){
        const a=k*2.4;
        b.sphere(.046,k%7?0x778844:0xee9273,u+.16*Math.cos(a),.54+.114*Math.sin(k),z+.16*Math.sin(a),{rz:Math.cos(a),rx:Math.sin(a),sy:3,seg:5,rings:3});
      }
    }
  }
  // The lane crests beside a terraced home and a small, open-sided bus shelter.
  b.box(6.8,2.66,5,0x867467,-1.6,5.81,-52.4);
  b.box(7.27,.22,5.4,roof,-1.6,8.47,-52.4);
  for(let j=0;j<6;j++)b.box(.8,1.23,.12,0x344554,-4.1+j,6.69,-49.85);
  for(let j=0;j<16;j++)b.box(.049,.87,.045,ink,-4.68+j*.41,8.65,-50.1);
  b.box(6.24,.053,.055,ink,-1.61,9.48,-50.1);
  for(let j=0;j<4;j++)b.box(.16,.022,1.8,cream,0,j*.207*6+.56,-23-j*6,{rx:pitch});
  for(let j=-5;j<=5;j++){
    const h=3.9+1.55*Math.sin(j*1.63)+.86*Math.abs(j);
    b.box(5,h+6,8,0x858b91,j*5,-.15,-57);
    for(let y=6;y<h+5;y+=2)b.box(4.2,.96,.1,0x546473,j*5,y,-52.96);
  }
  for(const side of [-1,1])for(let i=0;i<16;i++){
    const x=side*(4.5+Math.abs(Math.sin(i*7.2))*4.7);
    b.sphere(1.16,i%4===0?0xf9abb9:i%3===0?0xffc2cb:0x527557,x,3.1+.19*i+Math.cos(i*5),-18-i*.54,{seg:7,rings:5});
  }
  for(let j=0;j<300;j++){
    const z=Math.sin(j*18.37)*14;
    b.sphere(.044,j%2?0xffbfc6:0xfbe2d5,Math.sin(j*9.24)*4.46,Math.abs(z)<2?.064:-.051,z,{sx:1.4,sy:.17,seg:5,rings:3});
  }
  const streetscape=b.mesh(facadeFinish(),true);
  // Warm plaster on exposed upper floors, cooler under the eaves and close to the ground.
  const {position,color}=streetscape.geometry.attributes;
  for(let i=0;i<position.count;i++){
    const y=position.getY(i),x=Math.abs(position.getX(i));
    const shade=THREE.MathUtils.smoothstep(y,0,4);
    if(x>3.4)color.setXYZ(i,color.getX(i)*(.82+.42*shade),color.getY(i)*(.82+.2*shade),color.getZ(i)*(.93-.07*shade));
  }
  root.add(streetscape,lit.mesh(nightLens,false));
  let residents:ReturnType<typeof sakuraResidents>|undefined;
  const cars=sakuraLocal();root.add(cars);
  const petals=new THREE.InstancedMesh(new THREE.CircleGeometry(.045,5),new THREE.MeshBasicMaterial({color:0xffc2d1,side:THREE.DoubleSide}),240);
  petals.frustumCulled=false;root.add(petals);
  const pose=new THREE.Object3D();
  let last=-1, skipped=-1;
  return (time:number,p?:Visitor,friends:readonly Visitor[]=[])=>{
    // Let visitors clear the rails before the interlock closes.
    const occupied=(u:Visitor)=>Math.abs(u.x-X)<4.6&&Math.abs(u.z-Z)<3.1;
    const inside=p&&occupied(p)||friends.some(occupied);
    // Cancel only this pass when a visitor is still on the line at closing.
    // Never accumulate a local clock offset between multiplayer clients.
    const cycle=Math.floor(time/26),t=time%26;
    if(inside&&t>=5.25&&t<7)skipped=cycle;
    const running=cycle!==skipped,warning=running&&t>=3&&t<15;
    const closed=running?THREE.MathUtils.smoothstep(t,4,6)-THREE.MathUtils.smoothstep(t,13,15):0;
    for(const [i,box] of barriers.entries()){
      const z=Z-(i?1:-1)*2.88;
      box.z0=closed>.7?z-.07:-250;box.z1=box.z0+.14;
    }
    if(!root.visible)return;
    residents??=sakuraResidents(root);
    residents(time,t,running);
    const beat=Math.floor(time*2);
    if(p&&running&&last!==beat)sound(t,Math.max(0,1-Math.hypot(p.x-X,p.z-Z)/32));
    last=beat;
    arms.forEach(m=>m.rotation.z=-Math.sign(m.position.x)*(1-closed)*1.48);
    bulbs.forEach((m,i)=>m.visible=warning&&i%2===beat%2);
    cars.position.x=(t-10)*10;
    cars.visible=running&&Math.abs(cars.position.x)<44;
    const gust=Math.exp(-((t-11)**2)/5);
    for(let i=0;i<petals.count;i++){
      const a=i*2.399+time;
      pose.position.set(((i*17.7+time*1.13)%24)-12+gust*2.2,6-(i*.73+time*.67)%6+.38*Math.sin(a),((i*13.9)%29)-14+Math.sin(a*.64));
      pose.rotation.set(a,i,a*.69);pose.scale.set(1,.58,1);pose.updateMatrix();petals.setMatrixAt(i,pose.matrix);
    }
    petals.instanceMatrix.needsUpdate=true;
  };
}
