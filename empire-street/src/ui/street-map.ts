import {overview,stops} from './atlas-art';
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
import { BEACH_LANE } from '../world/beach';

import { ICON } from './icons';

export interface AtlasState { zone?:number; selected?:string; manage?:boolean; query?:string }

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
  atlas.className='atlas';
  const regions=[
    ['Highlands',-648,-205],['West End',-205,0],['Old Town',0,120],
    ['Central',120,245],['Seafront',245,360],['Airport',360,620],['East Bay',620,901]
  ] as const;
  const district=(x:number)=>regions.findIndex(([,a,b])=>x>=a&&x<b);
  const title=(zone:number)=>regions[zone]?.[0]??'World';
  const here=district(g.player.x);
  atlas.innerHTML=`<div class="explore-bar">
    <label class="atlas-search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" placeholder="Search places and shops" aria-label="Search destinations" autocomplete="off"></label>
    <button data-center aria-label="Locate me"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 0v4m0 16v4M0 12h4m16 0h4"/></svg>Locate me</button>
    </div>
    <div class="atlas-results" hidden></div>
    <div class="atlas-nav"><button data-world>‹ World</button><strong></strong><button data-prev aria-label="Previous district">‹</button><button data-next aria-label="Next district">›</button></div>
    <div class="atlas-board"></div><div class="quick-places"><b>Quick travel</b></div><div class="place-info" aria-live="polite"></div>
    <div class="map-tools"><button data-business>Manage</button></div>`;
  const get=<T extends HTMLElement=HTMLElement>(sel:string)=>atlas.querySelector<T>(sel)!;
  const land=get('.atlas-board'), info=get('.place-info'), nav=get('.atlas-nav');
  const search=get<HTMLInputElement>('input'), results=get('.atlas-results'), management=get('[data-business]');
  get('.map-tools').prepend(records.querySelector('.tabs.views')!);
  atlas.append(records.querySelector('[data-parked-cars]')!);
  records.querySelector('.section')?.remove();
  body.append(atlas,records);
  const symbols:Record<string,string>={home:'home',marina:'drop',motors:'wrench','lantern-yard':'music',solstice:'bed',willow:'drop',orchard:'sun',promenade:'shoe','ember-ridge':'fire','falls-express':'go','beach-lane':'sun','terminal-two':'plane','south-court':'star','airport-terrace':'plane','airport-security':'plane','sunset-wheel':'star','twin-falls':'drop','fir-lake':'drop'};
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
  const quick=get('.quick-places');
  for(const id of ['home','marina','falls-express','lantern-yard']){
    const p=places.find(p=>p.id===id);
    if(!p)continue;
    const item=document.createElement('button');
    item.innerHTML=p.icon+'<span></span>';
    item.querySelector('span')!.textContent=p.name;
    item.onclick=()=>jump(p.zone,id);
    quick.append(item);
  }
  type Place=typeof places[number];
  function select(p:Place){
    state.selected=p.id;
    land.querySelectorAll('line').forEach(line=>line.toggleAttribute('hidden',line.dataset.target!==p.id));
    land.querySelectorAll<HTMLElement>('.pin').forEach(el=>el.classList.toggle('selected',el.dataset.pin===p.id));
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
  const streets=['M-648 8.5 H620','M-54 53H620','M270 29H620','M-56 -26.5H221L229 -16H306L316 -26.5H468',...eastRoutes,'M'+pass];
  const geography=`
    <defs><pattern id="woods" width="19" height="16" patternUnits="userSpaceOnUse"><path d="M1 7l3 -5 3 5M10 14l3 -5 3 5" fill="#73aa84"/></pattern></defs>
    <rect x="-700" y="-170" width="1650" height="400" fill="#abd39e"/>
    <path fill="#8cbc91" d="M-700 -170H950V-117Q540 -35 343 -95T-240 -80L-310 100H-700Z"/>
    <rect x="-700" y="-170" width="610" height="400" fill="url(#woods)"/>
    <path fill="#e5dec9" d="M-72 -38H613V46H-72Z"/>
    <path fill="#8dc689" d="M0 17H476V44H0Z"/>
    <path d="M179 -167H439L319 -49Q276 6 245 -39Z" fill="#69bdce" stroke="#ffe1a0" stroke-width="7"/>
    <rect x="475" y="-57" width="136" height="12" fill="#677880"/>
    <path d="M478 -51H608" stroke="white" stroke-dasharray="5 3"/>
    ${[-493,-606,811].map(x=>'<ellipse cx="'+x+'" cy="'+(x>0?-46:40)+'" rx="'+(x>0?25:43)+'" ry="20" fill="#59b1c5" stroke="#d3edce" stroke-width="3"/>').join('')}
    ${valePaths.map(([x,z,w,d])=>'<rect fill="#edd4ad" x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'"/>').join('')}
    ${valeHomes.map(([x,z])=>'<rect fill="#af5d48" x="'+(x-3.3)+'" y="'+(z-3)+'" width="6.6" height="6"/>').join('')}
    <circle cx="-486" cy="-39" r="2" fill="#235450"/>
    ${g.sites.map(s=>'<rect x="'+s.left+'" y="'+(s.south?18:-11)+'" width="'+(s.x1-s.left-1)+'" height="12" fill="#be9980" stroke="#fff3dc"/>').join('')}
    <rect x="733" y="120" width="34" height="14" fill="#cd774c" stroke="#fff0cb" stroke-width="2"/>
    <rect x="866" y="21" width="44" height="169" fill="#59b8c3"/><path d="M866 57H876" stroke="#c59a71" stroke-width="13"/><circle cx="886" cy="106" r="6" fill="#eed69d"/><circle cx="880" cy="157" r="8" fill="#eed69d"/>
    ${g.street.northBlocks.map(({x,w,h})=>'<rect x="'+(x-w/2)+'" y="-46" width="'+w+'" height="8" fill="'+(h>=14?'#7996a0':'#bb876c')+'" stroke="#f0e3c9" stroke-width=".8"/>').join('')}
    <rect x="674" y="72" width="29" height="31" fill="#edd4ad"/>
    <path d="M683 76v23M695 76v23" stroke="#b94f37" stroke-width="3" stroke-dasharray="5 4"/>
    <rect x="675" y="18" width="27" height="34" fill="#ead6ae"/>
    <circle cx="689" cy="46" r="4" fill="#c28051" stroke="#fff0cb"/>
    <path d="M681 43v6M697 43v6" stroke="#488257" stroke-width="3"/>
    ${eastBlocks.concat([[746,94,14,12,12]]).map(([x,z,w,d])=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" fill="#b8a48e" stroke="#e9dfc9" stroke-width="3"/>').join('')}
    ${['#a89e89','#fffaf0','#f7c477'].map((color,i)=>'<g fill="none" stroke="'+color+'" stroke-width="'+[12,10,4][i]+'" stroke-linejoin="round">'+streets.map(d=>'<path d="'+d+'"/>').join('')+'</g>').join('')}
    ${islands.map(([x,z])=>'<circle cx="'+x+'" cy="'+z+'" r="7" fill="#669879" stroke="#fff7e0" stroke-width="6"/>').join('')}`;
  function draw(zone:number){
    state.zone=zone;
    quick.hidden=!!state.manage;
    records.hidden=!state.manage;
    nav.hidden=zone<0||!!state.manage;
    land.hidden=info.hidden=!!state.manage;
    management.textContent=state.manage?'Back to map':'Businesses';
    if(state.manage)return;
    land.classList.toggle('overview',zone<0);
    info.textContent=zone<0?'Choose a district to see its places':'Choose a pin to see travel details';
    if(zone<0){
      land.innerHTML=overview();
      regions.forEach(([name],i)=>{
        const [x,y]=stops[i];
        const pin=document.createElement('button');
        pin.className='region-pin'+(i===here?' current':'');
        pin.style.left=x/4.2+'%';pin.style.top=y/4.1+'%';
        pin.textContent=name;
        pin.setAttribute('aria-label',name);
        if(i===here)pin.insertAdjacentHTML('beforeend','<small>You’re here</small>');
        pin.onclick=()=>jump(i);
        land.append(pin);
      });
      return;
    }
    get('.atlas-nav strong').textContent=title(zone);
    const [,a,b]=regions[zone];
    const left=a-11,width=b-a+22,top=zone===6?-132:-84,height=zone===6?340:171;
    const px=(x:number)=>100*(x-left)/width;
    const py=(z:number)=>100*(z-top)/height;
    land.innerHTML='<svg class="atlas-art" aria-hidden="true" viewBox="'+[left,top,width,height].join(' ')+'" preserveAspectRatio="none">'+geography+'</svg><svg class="atlas-art leaders"></svg>';
    const list=places.filter(p=>p.zone===zone).sort((a,b)=>a.at.x-b.at.x);
    // Reserve the middle of town for the road and live location.
    const scenic:Record<string,number[]>={
      willow:[66,15],motors:[17,36],promenade:[82,51],solstice:[49,49],
      'orchard-lane':[17,58],orchard:[17,80],'lantern-yard':[50,88],marina:[83,84],
      'fir-lake':[17,80],'twin-falls':[50,82],'falls-express':[17,47],
      'bell-vale':[50,14],'ember-ridge':[17,16],'cedar-pass':[83,24],
    };
    const cols=3;
    const rows=list.length>9?[12,34,69,89]:list.length>6?[14,41,78]:[25,76];
    const perColumn=Math.ceil(list.length/cols);
    for(const [index,p] of list.entries()){
      const x=px(p.at.x),y=py(p.at.z);
      const [sx,sy]=scenic[p.id]??[(Math.floor(index/perColumn)+.5)*100/cols,rows[index%perColumn]];
      const slot={x:sx,y:sy};
      const pin=document.createElement('button');
      pin.className='pin'+(p.store?' store':'')+(p.button.disabled?' closed':'');
      pin.dataset.pin=p.id;pin.title=p.name;pin.setAttribute('aria-label',p.name);
      pin.innerHTML='<i>'+(p.button.disabled&&p.note!=='You’re here'?ICON.lock:p.icon)+'</i><span></span>';
      pin.querySelector('span')!.textContent=p.name;
      pin.style.left=slot.x+'%';pin.style.top=slot.y+'%';
      pin.style.width=93/cols+'%';
      get('.leaders').insertAdjacentHTML('beforeend',`<line hidden data-target="${p.id}" x1="${x}%" y1="${y}%" x2="${slot.x}%" y2="${slot.y}%" stroke="#304c54" stroke-width="1.6"/><circle cx="${x}%" cy="${y}%" r="4" fill="#23434c" stroke="white"/>`);
      pin.onclick=()=>{select(p);info.scrollIntoView({block:"nearest"});};land.append(pin);
    }
    if(here===zone)land.insertAdjacentHTML('beforeend','<div class="you" title="You" style="left:'+px(g.player.x)+'%;top:'+py(g.player.z)+'%"></div>');
    const selected=list.find(p=>p.id===state.selected);
    if(selected)select(selected);
  }
  function jump(zone:number,id?:string){
    state.manage=false;state.selected=id;
    search.value=state.query='';results.hidden=true;
    search.blur();draw(zone);body.scrollTop=0;
    if(id)info.scrollIntoView({block:'nearest'});
  }
  function find(){
    const q=search.value.trim().toLowerCase();
    state.query=search.value;
    results.hidden=!q;
    results.replaceChildren();
    if(!q){draw(state.zone??-1);return;}
    land.hidden=info.hidden=nav.hidden=quick.hidden=records.hidden=true;
    for(const p of places.filter(p=>[p.name,p.id,title(p.zone),p.note].join(' ').toLowerCase().includes(q))){
      const result=document.createElement('button');
      result.innerHTML=p.icon+'<span></span><small></small>';
      result.querySelector('span')!.textContent=p.name;
      result.querySelector('small')!.textContent=title(p.zone)+' ›';
      result.onclick=()=>jump(p.zone,p.id);
      results.append(result);
    }
    if(!results.childElementCount)results.textContent='No places found. Try another name.';
  }
  search.oninput=find;
  search.onkeydown=e=>{
    if(e.key==='Enter')results.querySelector('button')?.click();
    if(e.key==='Escape'){e.stopPropagation();search.value='';find();search.blur();}
  };
  get('[data-world]').onclick=()=>jump(-1);
  get('[data-prev]').onclick=()=>jump(((state.zone??0)+regions.length-1)%regions.length);
  get('[data-next]').onclick=()=>jump(((state.zone??0)+1)%regions.length);
  management.onclick=()=>{search.value=state.query='';results.hidden=true;state.manage=!state.manage;draw(state.zone??-1);body.scrollTop=0;};
  get('[data-center]').onclick=()=>jump(here);
  search.value=state.query??'';find();
}
