import {southLinks,courts} from '../config/southside';
import {districtDetail,roadwayDetail,coastDetail} from './map-detail';
import { eastPlaces,eastRoutes,eastBlocks,islands } from '../config/east';
import type { Game } from '../core/game';
import { HOME } from '../config/home';
import { SKYLINE } from '../config/airfield';
import { wheel } from '../config/wheel';
import { summit,highlands,scenicRoad,valeHomes,valePaths } from '../config/ridge';
import { STUDIO } from '../config/sunprint';
import { DOCK } from '../config/boating';
import { KITE_CART } from '../config/kites';
import { glassBench } from '../config/glassworks';
import { picnicMat, picnicShelf } from '../config/picnic';
import { BEACH_ACCESSES, BEACH_LANE } from '../world/beach';

import { ICON } from './icons';

export interface AtlasState { camera?:{x:number;z:number;scale:number}; selected?:string; manage?:boolean; query?:string }

export function streetMap(body:HTMLElement,g:Game,state:AtlasState) {
  const landmarks:Record<string,{x:number;z:number}>={
    ...eastPlaces,...highlands,'pine-ridge':summit,'sunset-wheel':wheel,home:{x:HOME.door,z:-6},
    'terminal-two':{x:579,z:-5},'south-court':{x:315,z:36},
    'airport-security':SKYLINE.visitorSecurity,'airport-terrace':SKYLINE.terrace,
    'sunprint-studio':STUDIO,'lily-landing':DOCK,'windward-kites':KITE_CART,
    'ember-glassworks':glassBench,'garden-railway':g.railway.destination(),
    'beach-lane':{x:BEACH_LANE,z:-12},'picnic-blanket':picnicMat,'picnic-pickup':picnicShelf
  };
  const records=document.createElement('div');
  records.append(...Array.from(body.children));
  const atlas=document.createElement('div');
  atlas.className='atlas navigator';
  const regions=[
    ['Highlands',-648,-205],['West End',-205,0],['Old Town',0,120],
    ['Central',120,245],['Seafront',245,360],['Airport',360,620],['East Bay',620,941]
  ] as const;
  const district=(x:number)=>regions.findIndex(([,a,b])=>x>=a&&x<b);
  const title=(zone:number)=>regions[zone]?.[0]??'World';

  atlas.innerHTML=`<div class="explore-bar">
    <label class="atlas-search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" placeholder="Search places and shops" aria-label="Search destinations" autocomplete="off"></label>
    <button data-center aria-label="Locate me"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 0v4m0 16v4M0 12h4m16 0h4"/></svg>Locate me</button>
    </div>
    <div class="atlas-results" hidden></div>
    <div class="chart"><div class="atlas-board"></div><div class="metric"></div></div>
    <div class="place-info" aria-live="polite"></div>
    <button data-business>Businesses</button>`;
  const get=<T extends HTMLElement=HTMLElement>(sel:string)=>atlas.querySelector<T>(sel)!;
  const land=get('.atlas-board'), info=get('.place-info');
  const search=get<HTMLInputElement>('input'), results=get('.atlas-results'), management=get('[data-business]');
  records.querySelector('.section')?.remove();
  body.append(atlas,records);
  const symbols:Record<string,string>={home:'home','cloud-peak':'star','sunset-valley':'sun','cedar-pass':'go',marina:'drop',motors:'wrench','lantern-yard':'music',solstice:'bed',willow:'drop',orchard:'sun',promenade:'shoe','ember-ridge':'fire','falls-express':'go','beach-lane':'sun','terminal-two':'plane','south-court':'star','airport-terrace':'plane','airport-security':'plane','sunset-wheel':'star','twin-falls':'drop','fir-lake':'drop'};
  const places=Array.from(records.querySelectorAll<HTMLButtonElement>('[data-act="travel"]')).flatMap(button=>{
    const id=button.dataset.id!,site=g.sites.find(s=>s.def.id===id);
    const at=site?.doorFront()??landmarks[id];
    if(!at)return [];
    const row=button.closest('.row');
    const name=site?.def.name??row?.querySelector('.row-title')?.textContent??button.querySelector('span')?.textContent??id;
    const icon=site?ICON[site.def.icon]??ICON.shop:ICON[symbols[id]]??ICON.map;
    const note=button.disabled?(site?.active?'You’re here':row?.querySelector('.status')?.textContent??'Locked'):
      site?.def.kind??row?.querySelector('.row-sub')?.textContent??button.querySelector('small')?.textContent?.replace('↗︎','')??title(district(at.x));
    return [{id,name,at,button,icon,note,zone:district(at.x),store:!!site}];
  });
  type Place=typeof places[number];
  function select(p:Place){
    state.selected=p.id;
    const main=document.createElement('div');
    const label=document.createElement('b'),sub=document.createElement('small');
    label.textContent=p.name;
    const meters=Math.round(Math.hypot(g.player.x-p.at.x,g.player.z-p.at.z));
    sub.textContent=meters+' m · '+p.note;
    main.append(label,sub);
    const go=p.button.cloneNode(false) as HTMLButtonElement;
    go.className='buy';go.removeAttribute('aria-label');go.textContent=p.button.disabled?(p.note==='You’re here'?'Here':'Locked'):'Travel';
    info.replaceChildren(main,go);
  }
  const pass=scenicRoad().map(p=>p.join(',')).join(' ');
  const streets=['M-648 8.5 H620','M-54 53H620','M270 29H620','M-58 8.5V-20Q-58 -26.5 -51.5 -26.5H468Q474.6 -26.5 474.6 -20V8.5',...eastRoutes,'M-34 53V78H46V53','M6 53V114','M'+pass,...southLinks.map(x=>'M'+x+' 8.5V'+(courts.includes(x)?29:53))];
  const geography=`
    <defs><pattern id="woods" width="23" height="19" patternUnits="userSpaceOnUse"><path d="M3 4l4 1 3 4-5 2-4-2ZM11 15l3-6 6 3-2 5Z" fill="#21453e"/><circle cx="15" cy="4" r="2.3" fill="#295046"/></pattern></defs>
    <rect x="-700" y="-250" width="1650" height="500" fill="#172d32"/>
    <path fill="#183b38" d="M-700 -250H950V-117Q540 -35 343 -95T-240 -80L-310 100H-700Z"/>
    <rect x="-700" y="-250" width="610" height="500" fill="url(#woods)"/>
    <path fill="#283c48" d="M-72 -38H613V46H-72Z"/>
    <path fill="#21463f" d="M0 17H476V44H0Z"/>
    ${coastDetail()}
    <rect x="${HOME.hx0}" y="${HOME.hz0}" width="${HOME.hx1-HOME.hx0}" height="${HOME.hz1-HOME.hz0}" fill="#536a73" stroke="#76919b"/>
    <path d="M-80 -16.2H620 ${BEACH_ACCESSES.map(({x})=>'M'+x+' -39V8.5').join(' ')}" fill="none" stroke="#637d88" stroke-width="4.6"/>
    <path d="M244 -39H300.4" stroke="#44d0bd" stroke-width="1.8"/>
    <rect x="475" y="-57" width="136" height="12" fill="#677880"/>
    <path d="M478 -51H608" stroke="white" stroke-dasharray="5 3"/>
    ${[-493,-606,811].map(x=>'<ellipse cx="'+x+'" cy="'+(x>0?-46:40)+'" rx="'+(x>0?25:43)+'" ry="20" fill="#12526a" stroke="#397786" stroke-width="3"/>').join('')}
    ${valePaths.map(([x,z,w,d])=>'<rect fill="#edd4ad" x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'"/>').join('')}
    ${valeHomes.map(([x,z])=>'<rect fill="#af5d48" x="'+(x-3.3)+'" y="'+(z-3)+'" width="6.6" height="6"/>').join('')}
    <circle cx="-486" cy="-39" r="2" fill="#235450"/>
    ${districtDetail(g)}
    <rect x="733" y="120" width="34" height="14" fill="#cd774c" stroke="#fff0cb" stroke-width="2"/>
    <rect x="866" y="21" width="44" height="169" fill="#12526a"/><path d="M866 57H876" stroke="#c59a71" stroke-width="13"/><circle cx="886" cy="106" r="6" fill="#eed69d"/><circle cx="880" cy="157" r="8" fill="#eed69d"/>
    ${g.street.northBlocks.map(({x,z,w,h})=>'<rect x="'+(x-w/2)+'" y="'+(z-4)+'" width="'+w+'" height="8" fill="'+(h>=14?'#566f80':'#786e67')+'" stroke="#93a0a4" stroke-width=".35"/>').join('')}
    <rect x="674" y="72" width="29" height="31" fill="#edd4ad"/>
    <path d="M683 76v23M695 76v23" stroke="#b94f37" stroke-width="3" stroke-dasharray="5 4"/>
    <rect x="675" y="18" width="27" height="34" fill="#ead6ae"/>
    <circle cx="689" cy="46" r="4" fill="#c28051" stroke="#fff0cb"/>
    <path d="M681 43v6M697 43v6" stroke="#488257" stroke-width="3"/>
    ${eastBlocks.concat([[746,94,14,12,12]]).map(([x,z,w,d])=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" fill="#4b626c" stroke="#324751" stroke-width="3"/>').join('')}
    ${roadwayDetail(streets)}
    <path d="M${pass}" stroke="#f5bb59" stroke-width=".72" fill="none"/>
    <circle cx="-426" cy="-206" r="5" fill="#fac875" stroke="#fdf3d5" stroke-width="1"/>
    <g fill="#ebffec" font-family="system-ui" font-weight="800" font-size="6" text-anchor="middle">
      <text x="-308" y="-222">PINE PASS</text><text x="-544" y="-222">SUNSET VALLEY</text>
    </g>
    ${islands.map(([x,z])=>'<circle cx="'+x+'" cy="'+z+'" r="7" fill="#669879" stroke="#fff7e0" stroke-width="6"/>').join('')}`;
  const camera = state.camera ??= {x:g.player.x,z:g.player.z,scale:5};
  const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
  land.innerHTML=`<svg class="terrain" aria-hidden="true">${geography}</svg><div class="locator" aria-label="You"></div>`;
  const terrain=get<HTMLElement>('.terrain'),you=get('.locator');
  const pins=places.map(p=>{
    const pin=document.createElement('button');
    pin.className='marker'+(p.store?' store':'')+(p.button.disabled?' closed':'');
    pin.dataset.pin=p.id;
    pin.setAttribute('aria-label',p.name);
    pin.innerHTML='<i>'+p.icon+'</i><span></span>';
    pin.lastElementChild!.textContent=p.name;
    pin.onclick=()=>focusPlace(p);
    land.append(pin);
    return {pin,p};
  });
  const roadNames=[['Empire Street',8.5,-648,940],['North Highway',-26.5,-56,222],['Corniche',-26.5,222,316],['North Highway',-26.5,316,468],['Southside',53,-54,620]].map(([name,z,start,end])=>{
    const el=document.createElement('span');
    el.className='road-name';
    el.textContent=String(name);
    land.append(el);
    return {el,z:Number(z),start:Number(start),end:Number(end)};
  });
  const labels=regions.map(([name,a,b],index)=>{
    const label=document.createElement('button');
    label.textContent=name;
    label.className='borough';
    const x=(a+b)/2;
    label.onclick=()=>{info.textContent='Tap a pin';camera.x=x;camera.z=index===0?-88:20;camera.scale=index===0?Math.min(land.clientWidth/460,land.clientHeight/370):Math.max(2,land.clientWidth/(b-a));paint();};
    land.append(label);
    return {label,x};
  });
  const controls=document.createElement('div');
  controls.className='zoom-stack';
  controls.innerHTML='<button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Show whole world">All</button>';
  land.after(controls);
  function paint(){
    const w=land.clientWidth,h=land.clientHeight;
    if(!w||!h)return;
    const minimum=Math.min(w/1660,h/510);
    const k=camera.scale=clamp(camera.scale,minimum,14);
    atlas.classList.toggle('mountains',camera.x< -210&&camera.z< -45);
    const overview=k<=Math.max(minimum,1.54)&&!(camera.x< -210&&camera.z< -45);
    atlas.classList.toggle('overview',overview);
    controls.lastElementChild!.textContent=overview?'Local':'All';
    controls.lastElementChild!.setAttribute('aria-label',overview?'Show nearby places':'Show whole world');
    if(!state.selected) info.textContent=overview?'Tap a district':'Tap a pin';
    const x=camera.x=clamp(camera.x,-648,940),z=camera.z=clamp(camera.z,-228,200);
    terrain.setAttribute('viewBox',[x-w/2/k,z-h/2/k,w/k,h/k].join(' '));
    function position(el:HTMLElement,a:number,b:number){
      const u=w/2+(a-x)*k,v=h/2+(b-z)*k;
      el.style.left=u+'px';el.style.top=v+'px';
      return [u,v];
    }
    const [playerX,playerY]=position(you,g.player.x,g.player.z);
    terrain.classList.toggle('distant',k<2.5);
    you.style.rotate=(180-g.player.rot*180/Math.PI)+'deg';
    for(const {el,z:roadZ,start,end} of roadNames){
      const left=Math.max(start,x-w/2/k),right=Math.min(end,x+(w/2-64)/k);
      el.hidden=k<2.6||(right-left)*k<210;
      let middle=(left+right)/2;
      if(Math.abs(roadZ-g.player.z)*k<28&&Math.abs(middle-g.player.x)*k<92){
        middle=(g.player.x-left>right-g.player.x)?(left+g.player.x)/2:(right+g.player.x)/2;
        if(Math.abs(middle-g.player.x)*k<82)el.hidden=true;
      }
      position(el,middle,roadZ);
    }
    const occupied:number[][]=[];
    for(const [index,{label,x:cx}] of labels.entries()){
      label.hidden=!overview;
      if(label.hidden)continue;
      const compact=w<620&&k<.4;
      const row=compact?[-1,1,-2,2,-1,1,-2][index]:index%2?1:-1;
      const [u]=position(label,cx,8.5+row*Math.min(52,h*.16)/k);
      if(compact)label.style.left=clamp(u,35,w-38)+'px';
    }
    for(const {p,pin} of [...pins].sort((a,b)=>Number(b.p.id===state.selected)-Number(a.p.id===state.selected))){
      const [u,anchorY]=position(pin,p.at.x,p.at.z);
      const below=p.at.z>8;
      const v=Math.hypot(u-playerX,anchorY-playerY)<30?playerY+(below?1:-1)*32:anchorY;
      if(v!==anchorY)pin.style.top=v+'px';
      const active=p.id===state.selected;
      pin.classList.toggle('selected',active);
      const nearControls=!atlas.classList.contains('mountains')&&u>w-86&&Math.abs(v-(innerHeight<=540?74:h/2))<96;
      pin.hidden=overview||!active&&(nearControls||occupied.some(([a,b])=>Math.abs(a-u)<48&&Math.abs(b-v)<48));
      if(pin.hidden)continue;
      const ly=v+(below?1:-1)*30;
      pin.classList.toggle('below',below);
      pin.lastElementChild!.toggleAttribute('hidden',!active&&((k<2.3&&p.id!=='cloud-peak')||u<41||u>w-41||Math.abs(ly-playerY)<18&&Math.abs(u-playerX)<65||occupied.some(([a,b,c])=>Math.abs(a-u)<123&&(Math.abs(c-ly)<22||Math.abs(b-ly)<28))));
      occupied.push([u,v,pin.lastElementChild!.hasAttribute('hidden')?Infinity:ly]);
    }
    const metres=[1,2,5,10,20,50,100,200,500].find(n=>n*k>=36)??500;
    const scale=get('.metric');
    scale.textContent=metres+' m';scale.style.width=metres*k+'px';
  }
  function focusPlace(p:Place){
    search.value=state.query='';results.hidden=true;search.blur();
    Object.assign(camera,{x:p.at.x,z:p.at.z,scale:Math.max(6,camera.scale)});
    select(p);paint();
  }
  const pointers=new Map<number,{x:number,y:number}>();
  let moved=false,startX=0,startY=0;
  function zoom(f:number,u=0,v=0){
    const old=camera.scale;
    camera.scale=clamp(old*f,Math.min(land.clientWidth/1660,land.clientHeight/510),14);
    camera.x+=u*(1/old-1/camera.scale);camera.z+=v*(1/old-1/camera.scale);
    paint();
  }
  land.onwheel=e=>{
    e.preventDefault();
    const r=land.getBoundingClientRect();
    zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
  };
  land.onpointerdown=e=>{
    if(!pointers.size){moved=false;startX=e.clientX;startY=e.clientY;}
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  land.onpointermove=e=>{
    const prev=pointers.get(e.pointerId);
    if(!prev)return;
    const other=[...pointers.values()].find(p=>p!==prev);
    if(!other&&!moved&&Math.hypot(e.clientX-startX,e.clientY-startY)<9)return;
    moved=true;
    const dx=e.clientX-prev.x,dy=e.clientY-prev.y;
    const divisor=(other?2:1)*camera.scale;
    camera.x-=dx/divisor;camera.z-=dy/divisor;
    if(other){
      const r=land.getBoundingClientRect();
      const distance=Math.hypot(prev.x-other.x,prev.y-other.y);
      zoom(Math.max(1,Math.hypot(e.clientX-other.x,e.clientY-other.y))/Math.max(1,distance),
        (e.clientX+other.x-r.width)/2-r.left,(e.clientY+other.y-r.height)/2-r.top);
    }else paint();
    prev.x=e.clientX;prev.y=e.clientY;
  };
  land.onpointerup=land.onpointercancel=e=>{pointers.delete(e.pointerId);};
  land.addEventListener('click',e=>{if(moved&&e.detail)e.stopPropagation();},true);
  controls.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
    if(i<2)zoom(i ? .65 : 1.55);
    else{
      state.selected=undefined;
      info.textContent='Tap a pin';
      Object.assign(camera,atlas.classList.contains('overview')
        ?{x:g.player.x,z:g.player.z,scale:5}:{x:146,z:-12,scale:0});
      paint();
    }
  });
  get('[data-center]').onclick=()=>{
    state.selected=undefined;
    info.textContent='Tap a pin';
    Object.assign(camera,{x:g.player.x,z:g.player.z,scale:5});paint();
  };
  const observer=new ResizeObserver(()=>{
    if(!land.isConnected)observer.disconnect();
    else paint();
  });
  observer.observe(land);
  function display(){
    records.hidden=!state.manage;
    atlas.classList.toggle('managing',!!state.manage);
    management.textContent=state.manage?'Back to map':'Businesses';
    body.scrollTop=0;
    paint();
  }
  management.onclick=()=>{state.manage=!state.manage;display();};
  info.textContent='Tap a pin';
  const current=places.find(p=>p.id===state.selected);
  if(current)select(current);
  display();
  function find(){
    const q=search.value.trim().toLowerCase();
    state.query=search.value;
    results.hidden=!q;
    results.replaceChildren();
    if(!q)return;

    for(const p of places.filter(p=>[p.name,p.id,title(p.zone),p.note].join(' ').toLowerCase().includes(q))){
      const result=document.createElement('button');
      result.innerHTML=p.icon+'<span></span><small></small>';
      result.querySelector('span')!.textContent=p.name;
      result.querySelector('small')!.textContent=title(p.zone)+' ›';
      result.onclick=()=>focusPlace(p);
      results.append(result);
    }
    if(!results.childElementCount)results.textContent='No places found. Try another name.';
  }
  search.oninput=find;
  search.onkeydown=e=>{
    if(e.key==='Enter')results.querySelector('button')?.click();
    if(e.key==='Escape'){e.stopPropagation();search.value='';find();search.blur();}
  };
  search.value=state.query??'';find();
}
