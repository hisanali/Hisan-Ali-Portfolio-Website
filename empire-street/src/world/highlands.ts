import {buildPass} from './cloud-peak';
import {relief,skyline} from '../gfx/alpine-relief';
import {gradedRoad} from './ridge';
import {roadSurface} from '../gfx/surfaces';
import {drift,spruce,tussock} from '../gfx/understory';
import {bellVale} from './bell-vale';
import {openWater} from '../gfx/open-water';
import {alpineLodge} from './alpine-lodge';
import * as THREE from 'three';
import { ridgeHeight as height, scenicRoad, westEdge } from '../config/ridge';
import { Builder, MAT } from '../gfx/builder';
import { NightBuilder } from '../gfx/night';
import { signMesh } from '../gfx/labels';
import type { AABB } from './nav';

// Cross-sections share vertices along the bends. Sample the same slope as the wheels.
export function highlands(scene:THREE.Scene, obstacles:AABB[],wet={value:0}){
  gradedRoad(scene,westEdge+20,-208,2.2,13.7,wet);
  const b=new Builder(), wood=0x774834;
  const lights=new NightBuilder();
  const updatePass=buildPass(scene,obstacles);
  const route=scenicRoad(), samples:THREE.Vector2[]=[];
  for(let i=1;i<route.length;i++){
    const a=new THREE.Vector2(...route[i-1]), end=new THREE.Vector2(...route[i]);
    const count=Math.ceil(a.distanceTo(end)/.95);
    for(let j=0;j<count;j++)samples.push(a.clone().lerp(end,j/count));
  }
  samples.push(new THREE.Vector2(-612,4));
  const vertices:number[]=[], colors:number[]=[];
  const edges=samples.map((p,i)=>{
    const tangent=samples[Math.min(i+1,samples.length-1)].clone().sub(samples[Math.max(i-1,0)]).normalize();
    const widen=1+.16*Math.abs(tangent.y)*THREE.MathUtils.smoothstep(-p.y,60,68);
    return (d:number)=>new THREE.Vector2(p.x-d*widen*tangent.y,p.y+d*widen*tangent.x);
  });
  function ribbon(a:number,c:number,tint:number,y:number,dash=false){
    const color=new THREE.Color(tint);
    for(let i=1;i<edges.length;i++){
      if(dash && i%4>1)continue;
      const l=edges[i-1](a),r=edges[i-1](c),u=edges[i](a),v=edges[i](c);
      for(const p of [l,r,u,r,v,u]){
        vertices.push(p.x,height(p.x,p.y)+y-.112*THREE.MathUtils.smoothstep(p.y,1.9,2.62),p.y);
        colors.push(color.r,color.g,color.b);
      }
    }
  }
  ribbon(-5.6,5.6,0xb6a280,-.025);
  const asphalt=roadSurface(16,0,9.6,wet,[2.4,7.2]);
  const bed=new THREE.BufferGeometry(), coords:number[]=[], uv:number[]=[], triangles:number[]=[];
  let length=0;
  samples.forEach((sample,i)=>{
    if(i)length+=sample.distanceTo(samples[i-1]);
    for(const offset of [-4.8,4.8]){
      const p=edges[i](offset);
      coords.push(p.x,height(p.x,p.y)-.112*THREE.MathUtils.smoothstep(p.y,1.9,2.62),p.y);
      uv.push(length/16,offset<0?1:0);
    }
    const k=2*i;
    if(i)triangles.push(k-2,k-1,k,k-1,k+1,k);
  });
  bed.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
  bed.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  bed.setIndex(triangles);
  bed.computeVertexNormals();
  asphalt.geometry.dispose();
  const bend=new THREE.Mesh(bed,asphalt.material);bend.name='Pass asphalt';bend.receiveShadow=true;scene.add(bend);
  for(const d of [-4.36,4.36])ribbon(d-.07,d+.07,0xfff3d8,.019);
  ribbon(-.09,.09,0xffc75b,.021);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  const road=new THREE.Mesh(g,MAT.solid);
  road.receiveShadow=true;
  scene.add(road);
  for(let i=4;i<edges.length-4;i+=5){
    for(const side of [-1,1]){
      const {x,y:z}=edges[i](side*5.18);
      if(z< -52||z> -6)continue;
      b.box(.13,.78,.13,0xffefd2,x,height(x),z);
      b.box(.15,.17,.15,0xe69132,x,height(x)+.5,z);
    }
  }
  for(let x=-208;x>westEdge-50;x-=2){
    const y=height(x),h=height(x-2);
    function band(left:number,right:number,level:number,color:number){
      b.fin([[-2,-1],[0,-1],[0,y+level],[-2,h+level]],right-left,color,x,0,(left+right)/2);
    }
    band(-44,2.2,-.045,0x71955b);
    if(x<=westEdge+20)band(2.2,13.7,-.033,0x505967);
    band(13.7,83,-.045,0x799e61);
    if(x<westEdge+22)continue;
    for(const z of [2.7,13.2,...(x%4===0?[8.53]:[])]){
      if(z===2.7 && (Math.abs(x+244)<7||Math.abs(x+612)<7))continue;
      b.box(Math.hypot(2,y-h),.012,.12,z===8.53?0xffc258:0xfff6dc,x-1,(h+y)/2-.105,z,{rz:Math.atan((y-h)/2)});
    }
  }
  function block(x:number,z:number,w:number,d:number){
    obstacles.push({x0:x-w,x1:x+w,z0:z-d,z1:z+d});
  }
  function pine(x:number,z:number,s:number,y=height(x)-.1){
    spruce(b,x,y,z,s);
  }
  let seed=128;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<680;i++){
    const x=-216-random()*462,z=random()*119-76;
    if(Math.abs(x+582)<24&&Math.abs(z+40)<10||z< -64||Math.hypot(x-westEdge-11,z-8)<11 || x< -427&&x> -604&&z> -13 || z>-2&&z<19 || z>16&&x< -435 || Math.hypot(x+368,z+22)<5 || samples.some(p=>(p.x-x)**2+(p.y-z)**2<53))continue;
    const scale=.65+random()*1.68;
    if(x> -567&&x< -533&&z> -31&&z<0)continue;
    if(Math.abs(x+486)<23&&z> -56&&z< -15)continue;
    pine(x,z,scale);
    if(i%3===0&&z>-65&&z<37)drift(b,x,height(x)-.045,z,1.7,'alpine',a=>height(a)-.045);
    if(z>=-69&&z<=49)block(x,z,.25,.25);
    if(i%3===0)b.sphere(1.3,0x81907c,x+.8,height(x)-.42,z,{seg:6,rings:4,sy:.75});
  }
  const peaks=new Builder();
  for(let i=0;i<32;i++){
    const x=-222-15*i,z=-96+random()*7,h=17+random()*38;
    for(const bank of [83]){
      const base=height(x)-6;
      relief(peaks,x,base,bank,34,h*(bank>0?1.24:1.35),bank>0?23:19);
      relief(peaks,x+6,base,bank>0?72:-82,24,h*.48,11,false);
    }
  }
  scene.add(skyline(peaks));
  // Plant beyond the hairpin verge. No changes to the obstacle RNG stream.
  for(let i=0;i<92;i++){
    const x=-232-4.3*i, z=-69.8-1.4*Math.sin(i*.72);
    if(i%7<2||x> -636&&x< -213)continue;
    pine(x,z,.71+.51*Math.sin(i*1.72)**2);
    if(i%3===0)pine(x+1.6,z+.7,.53);
  }
  // Graded meadow between the two hairpins. Leave the centre of the pass open.
  const meadow=(x:number)=>height(x)-.045;
  // Ribbon the verge with small drifts. Check every leg of the switchback,
  // since the inside of one turn can face the outside of another.
  for(let i=3;i<edges.length-3;i+=3){
    const side=Math.cos(i*2.17)>0?1:-1;
    const {x,y:z}=edges[i](side*(7.5+.45*Math.sin(i)));
    if(z< -62||z>-3||Math.abs(x+486)<25&&z>-57||samples.some(p=>(p.x-x)**2+(p.y-z)**2<49))continue;
    tussock(b,x,z,1.85,meadow);
    if(i%2)drift(b,x,meadow(x),z,1.14,'alpine',meadow);
    if(i%5===0)for(let j=-1;j<=1;j++){
      const px=x+.43*j;
      b.sphere(.39-.1*Math.abs(j),j===0?0x868572:0xabad89,px,meadow(px)-.11,z+.15*j,
        {sy:.76,seg:6,rings:4,ry:j+i});
    }
  }
  for(let k=0;k<46;k++){
    const x=-402+k*2.18,z=-24+Math.sin(k*1.87)*3.26;
    const y=meadow(x);
    tussock(b,x,z,3.7+Math.cos(k),meadow);
    drift(b,x,y,z,1.52,'alpine',meadow);
    if(k%5===0&&Math.abs(x+368)>4){
      for(let j=0;j<3;j++){
        const px=x+j*.42;
        b.sphere(.39+j*.082,j===1?0x7f816b:0x939482,px,meadow(px)-.19,z+.27*Math.sin(j*7),
          {seg:5,rings:3,sx:1.3,sy:.89,ry:k,rz:.27*j});
      }
    }
  }
  // At the western map edge give drivers a visible end and room to turn around.
  for(const z of [1.1,14.8])b.box(17,.05,2.2,0x525c67,westEdge+11,height(westEdge)-.08,z);
  for(const z of [1,4,7,10,13,16]){
    b.box(.27,1.22,.27,wood,westEdge+.1,height(westEdge),z);
    b.box(.29,.35,2.95,0xf1c36a,westEdge+.1,height(westEdge)+.68,z);
  }
  const flow={value:0};
  const curtain=MAT.solid.clone();
  curtain.customProgramCacheKey=()=>'alpine-flow';
  curtain.onBeforeCompile=shader=>{
    shader.uniforms.fallSeconds=flow;
    shader.vertexShader='varying vec3 cascade;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n cascade=position;');
    shader.fragmentShader='uniform float fallSeconds; varying vec3 cascade;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float stream=cascade.x*11.;
      float t=cascade.y+fallSeconds*6.;
      float filaments=.5+.5*sin(stream+sin(t*.82+stream*.28)+sin(stream*2.3));
      float rush=.5+.5*sin(t*2.1+sin(stream*.45)*3.);
      float froth=1.-smoothstep(26.,28.4,cascade.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,1.,1.),.12+.29*smoothstep(.68,.93,filaments)+.21*smoothstep(.54,.88,rush)+.35*froth);
    `);
  };
  for(const x of [-493,-606]){
    const y=height(x);
    // Elliptical water edge and matching short collision strips leave walkable banks.
    openWater(scene,'falls',x,y+.035,40,43,17);
    for(let i=-42;i<=42;i+=2){
      const z=40-17*Math.sqrt(1-(i/43)**2);
      const bank={x0:x+i-1,x1:x+i+1,z0:z,z1:58};
      if(x===-493){
        if(z<28.44)obstacles.push({...bank,z1:28.44});
        obstacles.push({...bank,z0:Math.max(z,31.56)});
      }else obstacles.push(bank);
      if(Math.abs(i)>8 && (x!==-493||Math.abs(z-30)>2.9))b.sphere(.5+random(),0x888779,x+i,y-.27,z,{sy:.6,seg:6,rings:4});
      if(Math.abs(i)>5&&Math.abs(i)<39 && (x!==-493||Math.abs(z-30)>3.5)){
        drift(b,x+i,y-.045,z-1.1,1.1,'bank');
      }
      random(); random(); random(); random(); // Preserve seeded cliff and tree placement.
    }
    for(let j=-13;j<=13;j++){
      const h=6+random()*9+(Math.abs(j)<4?7:0);
      b.cyl(2.8,4.7,h, j%2?0x596764:0x637472,x+j*3.1,y-2,50+Math.sin(j)*1.7,{seg:7});
      pine(x+j*3.1,50,.7+random(),y+h-2);
      if(Math.abs(j)>2){
        for(let k=0;k<4;k++)b.sphere(2.6+random()*1.6,k%2?0x52645b:0x6b786b,x+j*3.1+random(),y+k*h*.19,46+random()*2,{seg:6,rings:5,sy:.7});
        b.sphere(2.6,0x50784d,x+j*3.1,y+.8,43,{sy:.55,seg:7,rings:4});
      }
    }
    // Broken strata beside each plunge pool. Keep the seeded road vegetation independent.
    for(const side of [-1,1]){
      for(let tier=0;tier<5;tier++){
        const phase=tier*2.38+side+x;
        const px=x+side*((x===-493?7.8:5.3)+.68*Math.sin(phase));
        const py=y+.4+tier*1.96+.43*Math.sin(phase);
        const pz=42.9+tier*.66;
        const r=2.17+.37*Math.cos(phase);
        b.sphere(r,tier%2?0x607472:0x76817c,px,py,pz,{sy:.69,seg:8,rings:5,ry:phase});
        b.sphere(r*.9,0x537850,px,py+r*.42,pz-.31,{sy:.34,seg:8,rings:4,ry:phase});
        for(let j=-2;j<=2;j++){
          const length=.35+.64*Math.sin(j+phase)**2;
          b.sphere(.35,j%2?0x7a9a4e:0x608447,px+j*.54,py+.84-length*.35,pz-r*.83+.1*j*j,
            {sy:length*1.6,seg:6,rings:4});
        }
        if(tier%2===0)spruce(b,px+side*.49,py+r*.61,pz-.22,.77+tier*.1);
      }
    }
    const water=new Builder();
    for(const dx of (x===-606?[0]:[-3,2])){
      const h=dx===0?19:dx<0?14:10;
      b.cyl(2.9,3.4,h+.1,0x50665d,x+dx,y,46,{seg:8});
      // Rolled lips at the rock shelf, separating into fluted ribbons as they drop.
      for(let j=0;j<9;j++){
        const phase=j*2.39+dx;
        const px=x+dx+j*.47-1.9;
        const strip=new THREE.PlaneGeometry(1,1,4,18);
        const pos=strip.attributes.position;
        for(let n=0;n<pos.count;n++){
          const u=pos.getX(n), t=.5-pos.getY(n);
          const over=Math.min(1,t*6)*Math.PI*.5;
          const drop=Math.max(0,(t-1/6)*1.2);
          pos.setXYZ(n,u*(.59+.13*drop)+.09*drop*Math.sin(phase),
            h-.63*(1-Math.cos(over))-(h-.63)*drop,
            44.1-2.15*Math.sin(over)-.94*drop+.24*u*u+.16*Math.sin(phase+drop*3));
        }
        strip.scale(-1,1,1);
        strip.computeVertexNormals();
        water.custom(strip,[0x65b7bf,0xa4e4dd,0x80d1d6][j%3],px,y,0);
        for(let k=0;k<3;k++){
          const r=.29+random()*.57;
          b.sphere(r,k===0?0xe7fcf6:0xb5e6de,px,y+.085,41.07-k*.54+.31*Math.cos(phase+k),
            {sy:k===0?.79:.27,seg:7,rings:4});
        }
      }
    }
    const spray=water.mesh(curtain,false);
    spray.name='Alpine cascade';
    scene.add(spray);
    for(const side of [-1,1]){
      for(let j=0;j<9;j++){
        const px=x+side*(5+j*4.4), pz=19+random()*2;
        tussock(b,px,pz-1.1,3,meadow);
        drift(b,px-1.3,y-.045,pz-1.45,1.72,'alpine');
        pine(px,pz,.64+random()*.98);
        block(px,pz,.2,.2);
        for(let k=0;k<6;k++)b.sphere(.38+random()*.49,k%2?0x548145:0x648b49,px+random()*3,y+.14,pz+random(),{seg:6,rings:4});
      }
      b.cyl(.08,.1,2.3,wood,x+side*2.65,y,22.6);
      lights.halo(x+side*2.65,y+2.5,22.6,.68,0xffbc6d,.86);
      b.box(.36,.45,.36,0xffdf98,x+side*2.65,y+2.28,22.6);
      b.cyl(.08,.35,.19,0x374348,x+side*2.65,y+2.73,22.6,{seg:6});
    }
    for(let j=0;j<14;j++)b.box(.392,.085,4.5,j%2?0xbb8658:0xc79668,x+j*.4-2.6,y-.078,20.7);
    for(const side of [-1,1])for(const z of [19,22.6])b.cyl(.11,.13,1,wood,x+side*2.64,y,z);
  }
  for(const side of [-1,1]){
    for(let i=0;i<4;i++)drift(b,-486+side*3.76,25.955,-21-i*2.15,1.15,'garden');
  }
  bellVale(b,lights,block);
  scene.add(lights.build());
  for(const [x,z,label] of [[-233,-.8,'CEDAR PASS'],[-432,16,'TWIN FALLS'],[-574,16,'FIR LAKE']] as const){
    const y=height(x);
    const sign=signMesh(label,'#16443f','#fff3cc',5,1.3,'PINE RIDGE');
    sign.position.set(x,y+2.2,z);sign.rotation.y=Math.PI/2;
    scene.add(sign);
    for(const dz of [-2,2])b.box(.17,2.65,.17,wood,x-.1,y,z+dz);
    block(x,z,.18,2.45);
  }
  b.addSpatialMeshes(scene,36);
  const lodge=alpineLodge(scene,obstacles);
  return (time:number,px:number,pz:number)=>{
    lodge(time,px,pz);
    updatePass(time,px,pz);

    flow.value=time;
  };
}
