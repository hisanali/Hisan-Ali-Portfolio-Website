import {courtyards} from './courtyards.js';
import {retailPlans} from './retail-plans.js';
import { block } from './mabellah-plans.js';
import { neighbourhood } from './mabellah.js';
import {bellaPlans} from './bella-plans.js';
import {branchExterior} from './branch-exteriors.js';
import { retail } from './retail.js?v=2';
import { showroom } from './bella-showrooms.js?v=21';
// Muscat landmark supplements. Plans are OpenStreetMap outlines. Heights, bays,
// fascia positions and finishes are visual estimates, not engineering drawings.
import * as THREE from '/evermile/vendor/three.module.js';
import { plans } from './muscat-plans.js?v=2';

const WHITE=11, GLASS=17, STONE=20, CLARET=21, GRAPHITE=22, TRIM=23, CREAM=24;
function site(id,r) {
  const {x,z,ring}=retailPlans[id]||block[id]||bellaPlans[id]||plans[id];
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
  if(retailPlans[id])branchExterior(s,retailPlans[id],front,solid);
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
    for(const points of plans.qurm.gazebos){
      const xy=Array.from({length:points.length/2},(_,i)=>points.slice(i*2,i*2+2));
      const avg=k=>xy.reduce((sum,p)=>sum+p[k],0)/xy.length;
      const x=avg(0),z=avg(1),a=s.a.push([x,z,1.4])-1;
      solid(STONE,0,0.35,points,a);
      for(const [u,v] of xy) s.p.push([1,a,WHITE,u,v,0.3,0.13,2.8,0,12]);
      solid(CREAM,3.0,0.37,points,a);
      s.p.push([1,a,23,x,z,3.35,1.65,1.82,0.35,0]);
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
  data.claims.push(257659.29,-237518.92);
  data.claims.push(249567.51,-234367.02);
  const replace=[['c54_-61',10],['c54_-61',11],['c62_-59',62],['c62_-59',65],['c62_-59',63],['c65_-59',37],['c64_-60',16]];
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
    const branch=site(p.id,38);
    branch.id='bella-'+p.id;
    data.sites.push(branch);
  }
  for(const [id,r] of Object.entries({gobra:24,mabellah:25,avenues:156,lulu:87,nesto:46,museum:26,annex:16,qurm:180})){
    const s=site(id,r);
    if(id!=='qurm') data.claims.push(s.x,s.z);
    data.sites.push(s);
  }
}

export function attachSigns(site,light){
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
