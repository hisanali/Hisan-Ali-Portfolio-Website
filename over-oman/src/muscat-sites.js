import {attachFacades} from './mabelah-detail.js';
import {salGrand,modelSalalah} from './salalah-grand.js';
import {bilad,modelBilad} from './bilad.js';
import {quplaza,modelQurum} from './qurum-complex.js';
import {mom,modelMall} from './mall-muscat.js';
import {bahja,modelBahja} from './bahja.js';
import {blocks,cityExterior} from './city-blocks.js';
import {lakeside} from './qurum-walk.js';
import {courtyards} from './courtyards.js';
import {retailPlans} from './retail-plans.js?v=24';
import { block } from './mabellah-plans.js';
import { neighbourhood } from './mabellah.js?v=3';
import {bellaPlans} from './bella-plans.js?v=24';
import {branchExterior} from './branch-exteriors.js?v=24';
import { retail } from './retail.js?v=26';
import { showroom } from './bella-showrooms.js?v=41';
import { gobraBlock, gobraClaims, gobraExtras, modelGobraBlock } from './gobra-block.js?v=41';
// Muscat landmark supplements. Plans are OpenStreetMap outlines. Heights, bays,
// fascia positions and finishes are visual estimates, not engineering drawings.
import * as THREE from '/evermile/vendor/three.module.js';
import { plans } from './muscat-plans.js?v=2';

const WHITE=11, GLASS=17, STONE=20, CLARET=21, GRAPHITE=22, TRIM=23, CREAM=24;
const specialPlans={salGrand,bilad,quplaza,mom,bahja};
function site(id,r) {
  const {x,z,ring}=specialPlans[id]||blocks[id]||retailPlans[id]||block[id]||bellaPlans[id]||gobraBlock[id]||plans[id];
  const s={id,x,z,r,hero:1,a:[[0,0,Math.min(20,r/5)]],p:[],signs:[]};
  const solid=(style,base,h,points,anchor=0)=>s.p.push([0,anchor,style,base,h,0.4,base>0?1:0,points]);
  // Each front follows one specific mapped edge. +depth points towards the street.
  function front(i) {
    const j=i*2,k=(j+2)%ring.length;
    const x=ring[j],z=ring[j+1],dx=ring[k]-x,dz=ring[k+1]-z,L=Math.hypot(dx,dz);
    const at=(u,d)=>[x+(u*dx+d*dz)/L,z+(u*dz-d*dx)/L];
    const band=(style,u,w,y,h,d,thick=0.2)=>solid(style,y,h,
      [...at(u-w/2,d),...at(u+w/2,d),...at(u+w/2,d-thick),...at(u-w/2,d-thick)]);
    const sign=(text,colour,u,y,w,h,d)=>s.signs.push([text,colour,...at(u,d),y,w,h,Math.atan2(dz,-dx)]);
    return {at,band,sign,L};
  }
  if(id==='gobra'){
    // Western neighbours on 18 November Street. Keep the gaps between ways.
    for(const [floorCount,outline] of [
      [2,[-25.63,-13.54,-11.9,-12.46,-14.1,15.35,-27.83,14.26]], // 442652804
      [6,[-44.38,-12.7,-31.15,-11.65,-33.27,15.08,-46.5,14.03]] // 442652810
    ]){
      const [x,z,X,Z]=outline,dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
      const at=(u,d)=>[x+(dx*u+dz*d)/L,z+(dz*u-dx*d)/L];
      const band=(m,u,w,y,h,d)=>solid(m,y,h,[...at(u-w/2,d),...at(u+w/2,d),...at(u+w/2,d-.28),...at(u-w/2,d-.28)]);
      solid(0,0,floorCount*3.6+.6,outline);
      band(22,L/2,L,3.03,.82,.36);
      for(let j=0;j<4;j++){
        const c=L*(j+.5)/4;
        band(17,c,L/4-.27,.18,2.86,.19);
        band(29,c,.062,.18,2.86,.26);
        for(let level=1;level<floorCount;level++){
          band(17,c,1.7,level*3.6+1,1.86,.16);
          band(36,c,2.02,level*3.6+.88,.13,.35);
        }
      }
    }
  }
  if(id==='gobra')gobraExtras(s,solid);
  if(gobraBlock[id])modelGobraBlock(s,solid);
  else if(id==="salGrand")modelSalalah(s,solid);
  else if(id==="bilad")modelBilad(s,front,solid);
  else if(id==="quplaza")modelQurum(s,front,solid);
  else if(id==="mom")modelMall(s,solid);
  else if(id==="bahja")modelBahja(s,front,solid);
  else if(blocks[id])cityExterior(s,front,solid);
  else if(retailPlans[id])branchExterior(s,retailPlans[id],front,solid);
  else if(block[id])neighbourhood(s,front,solid);
  else if(bellaPlans[id]||id==='gobra'||id==='mabellah'){
    s.bayAngles=[0,1,2].map(i=>Math.atan2(ring[2*i+3]-ring[2*i+1],ring[2*i+2]-ring[2*i]));
    showroom(s,front,solid,bellaPlans[id]);
  } else if(['avenues','lulu','nesto'].includes(id)){
    retail(s,front,solid,ring);
  } else if(id==='museum'||id==='annex'){
    const radius=id==='museum'?19:11.55;
    solid(STONE,0,2.5,ring);
    s.p.push([1,0,WHITE,0,0,2.35,radius,radius*0.83,0,11]);
  } else if(id==='qurm'){
    s.groundPaint=[[12,plans.qurm.boundary],[16,ring,...plans.qurm.islands],...plans.qurm.paths];
    lakeside(s,solid,ring);
    for(const points of plans.qurm.gazebos){
      const xy=Array.from({length:points.length/2},(_,i)=>points.slice(i*2,i*2+2));
      const avg=k=>xy.reduce((sum,p)=>sum+p[k],0)/xy.length;
      const x=avg(0),z=avg(1),a=s.a.push([x,z,1.4])-1;
      solid(STONE,0,0.35,points,a);
      for(const [u,v] of xy) s.p.push([1,a,WHITE,u,v,0.3,0.13,2.8,0,12]);
      solid(CREAM,3.0,0.37,points,a);
      s.p.push([1,a,20,x,z,3.35,1.65,1.42,0.35,11]);
      s.p.push([1,a,23,x,z,4.73,.069,.52,.2,16]);
    }
  }
  return s;
}

export function addMuscatSites(data){
  for(const [key,areas] of Object.entries(courtyards)){
    const parent=data.sites.find(entry=>entry.id===key);
    if(parent)parent.groundPaint=areas.map(([,kind,...loops])=>[kind,...loops]);
  }
  // Remove legacy extrusions at the anchors replaced by individual models.
  // The older box on the west bank covers part of the lake. No building
  // appears within 42 m of its centre in the current OSM park extract.
  data.claims.push(247251.12,-235360.42,247232.16,-235360.13);
  data.claims.push(257659.29,-237518.92);
  data.claims.push(249567.51,-234367.02);
  data.claims.push(222450.07,-240548.79);
  data.claims.push(-190150.65,490117.4);
  const replace=[['c-48_122',23],['c64_-60',18],['c55_-61',14],['c58_-60',8],['c63_-59',27],['c54_-61',10],['c54_-61',11],['c62_-59',62],['c62_-59',65],['c62_-59',63],['c65_-59',37],['c64_-60',16]];
  for(const p of Object.values(retailPlans)){
    replace.push(...p.replace);
    for(const pair of p.overlaps)data.claims.push(...pair);
    data.claims.push(p.x,p.z);
    data.sites.push(site(p.id,Math.ceil(Math.max(...p.ring.map(Math.abs)))+36));
  }
  for(const [id,a] of replace){
    const s=data.sites.find(entry=>entry.id===id);
    if(s) s.p=s.p.filter(p=>p[1]!==a);
  }
  for(const id of Object.keys(block)){
    const building=site(id,42);
    data.claims.push(building.x,building.z);
    data.sites.push(building);
  }
  for(const p of Object.values(bellaPlans)){
    for(const pair of p.claims)data.claims.push(...pair);
    const branch=site(p.id,p.id==='jaalan'?76:65);
    branch.id='bella-'+p.id;
    data.sites.push(branch);
  }
  data.claims.push(...gobraClaims);
  for(const [id,{r}] of Object.entries(gobraBlock))data.sites.push(site(id,r));
  for(const [id,r] of Object.entries({salGrand:210,bilad:146,quplaza:135,mom:335,bahja:155,zakher:126,ruwiEast:49,gobra:55,mabellah:25,avenues:156,lulu:87,nesto:46,museum:26,annex:16,qurm:180})){
    const s=site(id,r);
    if(id!=='qurm') data.claims.push(s.x,s.z);
    data.sites.push(s);
  }
}

export function attachSigns(site,light){
  attachFacades(site,light);
  for(const [x,z,y,w,h,angle] of site.def.windows||[]){
    const material=new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{uLights:light.uLights},
      vertexShader:`
        varying vec3 eye;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.0);
          eye=transpose(mat3(modelViewMatrix))*(-mv.xyz);
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:`
        varying vec3 eye;
        uniform float uLights;
        void main(){
          vec3 v=normalize(eye);
          float fresnel=pow(1.0-abs(v.z),3.0);
          vec3 tint=mix(vec3(0.014,0.025,0.036),vec3(0.13,0.22,0.32),smoothstep(-0.45,0.1,-v.y));
          gl_FragColor=vec4(tint,mix(0.52,0.14,uLights)+0.36*fresnel);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const pane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);
    pane.position.set(x,y,z);pane.userData.height=y;pane.rotation.y=angle;
    site.mesh.add(pane);
  }
  for(const [text,colour,x,z,y,w,h,angle] of site.def.signs||[]){
    const canvas=document.createElement('canvas');
    canvas.width=768; canvas.height=Math.min(384,Math.round(768*h/w));
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=colour; ctx.font=(text==='Bella'?'italic ':'')+'900 '+Math.round(canvas.height*0.84)+'px Arial';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    if(text==='Bella'){
      ctx.fillText(text,311,canvas.height*0.53,600);
      ctx.transform(1,0,-0.33,1,0.12*canvas.height,0);
      for(const [x,y,c] of [[620,0.16,'#e54229'],[688,0.16,'#f8f8ee'],[688,0.45,'#139840']]){
        ctx.fillStyle=colour==='#ffffff'?c:'#163453';
        ctx.fillRect(x,y*canvas.height,59,canvas.height*0.255);
      }
    }else ctx.fillText(text,384,canvas.height*0.53,760);
    const map=new THREE.CanvasTexture(canvas); map.colorSpace=THREE.SRGBColorSpace;
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
    mesh.position.set(x,y,z); mesh.userData.height=y; mesh.rotation.y=angle;
    site.mesh.add(mesh);
  }
}
