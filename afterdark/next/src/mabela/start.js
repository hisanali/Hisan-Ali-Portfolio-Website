// Al Ma'bela: where you begin, where the car stands, and how the sun lies over streets that do not run north and south.
import {wallTarget} from '../../assets/mabela-fronts.js';
import { ROOMS } from './lots.js';
// The optional Halban start faces the open path between the two staircase displays.
// The default and the player's home car remain at Bella.
const entrance = typeof location !== 'undefined' && new URLSearchParams(location.search).get('start');
import { itineraries } from './drives.js';
const chosen=typeof location!=='undefined'&&new URLSearchParams(location.search).get('via');
const via=Object.hasOwn(itineraries,chosen)?chosen:'west';
const returning=entrance==='delivery'&&via==='back';
export const HALBAN = entrance === 'halban', JUNCTION = entrance === 'junction', REAR = ['warehouse','delivery','yard','cross','garage','workshops','safa','umarjan','route','shops'].includes(entrance) || entrance === 'rear' || entrance === 'wraps';
// Off the carriageway, between the Al Rokn landing and the side road.
const query=globalThis.mabelaSurvey && new URLSearchParams(location.search);
// Legacy plot links put the authored district immediately after 27,673 survey plots.
const legacy=query?.get('plot');
const plot=query?.get('footprint') ?? (legacy>=27673 ?
  String(globalThis.mabelaSurvey.buildings.length+Number(legacy)-27673) : legacy);
const surveyPin=query?.get('pin');
const approach=plot && globalThis.mabelaSurvey.access[Number(plot)];
const entry=approach || (surveyPin && globalThis.mabelaSurvey.entries[Number(surveyPin)]);
export const visiting=!!entry;
function arrive(){
  const id=Number(surveyPin),data=globalThis.mabelaSurvey;
  const [a,b,h]=entry,x=a+3.9*Math.sin(h),z=b+3.9*Math.cos(h);
  if(approach){
    const p=(data.buildings[plot]||data.core[Number(plot)-data.buildings.length])[1];
    const mid=k=>p.reduce((s,q)=>s+q[k]/p.length,0);
    const [u,v]=data.aims?.[plot]||[mid(0),mid(1)];
    return [x,z,Math.atan2(u-x,v-z)];
  }
  let [u,v]=data.places[id];
  const label=data.labels.find(([pin])=>pin===id);
  if(label){
    const [,j,k]=label,p=data.buildings[j][1];
    [u,v]=wallTarget(id,p,k);
  }
  return [x,z,Math.atan2(u-x,v-z)];
}
export const START = entry ? arrive() : returning ? [-1526,920,0] : entrance === 'warehouse' ? [-1510,922,-Math.PI/2] : entrance === 'delivery' ? [-3,-16,-Math.PI/2] : entrance === 'yard' ? [-28,59,-Math.PI/2] : entrance === 'cross' ? [1227,87,0] : entrance === 'garage' ? [1203,68,1.57] : entrance === 'workshops' ? [1106,68,1.57] : entrance === 'shops' ? [215,-15,1.56] : entrance === 'safa' ? [1426,11,0] : entrance === 'umarjan' ? [1090,-10,Math.PI] : entrance === 'route' ? [313,-13,1.55] : entrance === 'wraps' ? [41, 33, Math.PI] : REAR ? [-19.58, 22.42, 1.14] : JUNCTION ? [97.8, -35.4, 2.5] : HALBAN ? [32.64, -18.25, 0] : [-5.65, -19.35, .14], HOME = entry || (returning ? [-1526,923,0] : entrance === 'delivery' ? [-6,-16,-Math.PI/2] : entrance === 'shops' ? [219,-15,1.56] : entrance === 'route' ? [317,-13,1.55] : [1.2, -14.4, 0]), SEASIDE = 0, PLACE = 'mabela', TILT = .05;
export const inside = P => ROOMS.some(r => P.x > r.x0 - .2 && P.x < r.x1 + .2 && P.z > r.z0 - .3 && P.z < r.z1);
export const sea = () => 0;
// the main street points 21.35 degrees east of north; east and south as they lie in the game's own axes
const E = [.364, .9314], S = [-.9314, .364];
export const compass = (e, s) => [e * E[0] + s * S[0], e * E[1] + s * S[1]];
export const sunward = v => { const [x, z] = compass(v.x, v.z); v.x = x; v.z = z; return v; };
/** said when the tank runs low */
export const PUMP = 'Fuel is low. You can fill up on the drive to Muttrah.';

// Optional showroom-to-depot drive. Keep the regular free-roam HUD unchanged.

export function warehouseGuide(){
  if(entrance!=='delivery')return;
  const el=document.createElement('div');
  el.style.cssText='position:fixed;left:50%;transform:translateX(-50%);background:#103330eb;color:white;padding:9px 15px;border-radius:12px;font:600 clamp(11px,2vw,15px) system-ui;pointer-events:none;white-space:nowrap;z-index:5';
  const place=()=>{el.style.top='calc(env(safe-area-inset-top, 0px) + '+(innerWidth<540?138:innerWidth<940?62:12)+'px)';};
  place();
  window.addEventListener('resize',place);
  document.body.append(el);
  const picker=document.createElement('select'),instruction=document.createElement('span');
  picker.setAttribute('aria-label','Choose a drive and restart');
  picker.style.cssText='background:#103330;color:#a9e4ce;font:inherit;border:none;max-width:42vw;cursor:pointer';
  for(const [id,[title,line]] of Object.entries(itineraries)){
    const km=line.slice(1).reduce((d,[x,z],i)=>d+Math.hypot(x-line[i][0],z-line[i][1]),0)/1000;
    picker.add(new Option(title+' · '+km.toFixed(2)+' km',id,false,id===via));
  }
  picker.onchange=()=>{
    const url=new URL(location.href);
    url.searchParams.set('via',picker.value);
    location.assign(url);
  };
  picker.style.pointerEvents='auto';
  for(const type of ['pointerdown','touchstart','keydown'])picker.addEventListener(type,e=>e.stopPropagation());
  el.style.cssText+=';display:grid;justify-items:center;gap:4px;line-height:1.25';
  el.append(picker,instruction);
  const [,deliveryRoute,cues]=itineraries[via];
  const destination=returning?'Bella showroom':'Bella Warehouse';
  const turns=new Map([...cues,[deliveryRoute.length-1,destination]]);
  let total=0;
  const legs=deliveryRoute.slice(1).map(([u,v],i)=>{
    const [a,b]=deliveryRoute[i],dx=u-a,dz=v-b,len=Math.hypot(dx,dz);
    total+=len;
    return {a,b,dx,dz,len,end:total,turn:turns.get(i+1)};
  });
  return ({x,z})=>{
    let best=Infinity,s=0;
    for(const {a,b,dx,dz,len,end} of legs){
      const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(len*len)));
      const d=Math.hypot(x-a-t*dx,z-b-t*dz);
      if(d<best){best=d;s=end-(1-t)*len;}
    }
    const next=legs.find(l=>l.turn&&l.end>s+2);
    const label=best>36?'Return to route · '+Math.round(best)+' m':s>total-16?destination+' · On your right':next.turn+'   ·   '+Math.round(next.end-s)+' m';
    if(instruction.textContent!==label)instruction.textContent=label;
  };
}
