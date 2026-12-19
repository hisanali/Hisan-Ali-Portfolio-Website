import { DISTRICTS } from '../config/businesses';
import type { Game } from '../core/game';
import { HOME } from '../config/home';
import { SKYLINE } from '../config/airfield';
import { wheel } from '../config/wheel';
import { summit,highlands,scenicRoad } from '../config/ridge';
import { STUDIO } from '../config/sunprint';
import { DOCK } from '../config/boating';
import { KITE_CART } from '../config/kites';
import { glassBench } from '../config/glassworks';
import { picnicMat, picnicShelf } from '../config/picnic';
import { BEACH_LANE } from '../world/beach';
import { WORLD_X0, WORLD_END } from '../world/street';
import { ICON } from './icons';

export interface AtlasState { left?:number; selected?:string; manage?:boolean }

export function streetMap(body:HTMLElement,g:Game,state:AtlasState) {
  const landmarks:Record<string,{x:number;z:number}>={
    ...highlands,'pine-ridge':summit,'sunset-wheel':wheel,home:{x:HOME.door,z:-6},
    'airport-security':SKYLINE.visitorSecurity,'airport-terrace':SKYLINE.terrace,
    'sunprint-studio':STUDIO,'lily-landing':DOCK,'windward-kites':KITE_CART,
    'ember-glassworks':glassBench,'garden-railway':g.railway.destination(),
    'beach-lane':{x:BEACH_LANE,z:-12},'picnic-blanket':picnicMat,'picnic-pickup':picnicShelf
  };
  const records=document.createElement('div');
  records.append(...Array.from(body.children));
  const atlas=document.createElement('div');
  atlas.className='atlas';
  const px=(x:number)=>Math.round((x-WORLD_X0)*5+60);
  const width=px(WORLD_END)+60;
  const mapZ=(x:number,z:number)=>x< -208&&z<8?144+(z-8)*1.86:144+(z-8)*3;
  const pass=scenicRoad().map(([x,z])=>px(x)+','+mapZ(x,z)).join(' ');
  atlas.innerHTML=`<div class="chart"><div class="terrain" style="width:${width}px">
    <div class="coast" style="left:${px(250)}px">BEACH</div>
    <div class="hills" style="width:${px(-80)}px">PINE RIDGE</div><div class="parkland" style="left:${px(8)}px">GARDENS</div>
    <svg width="${px(-208)}" height="302" style="position:absolute;left:0;top:0">
      <polyline points="${pass}" fill="none" stroke="#566875" stroke-linejoin="round" stroke-width="15"/>
      <polyline points="${pass}" fill="none" stroke="#ffe8aa" stroke-dasharray="7 5" stroke-width="2"/>
      ${[-493,-606].map(x=>'<ellipse cx="'+px(x)+'" cy="240" rx="215" ry="51" fill="#4dabbc" stroke="#b7e7dc" stroke-width="5"/>').join('')}
    </svg>
    <div class="highway"></div>
    <div class="you" style="left:${px(g.player.x)}px;top:${Math.max(14,Math.min(284,mapZ(g.player.x,g.player.z)))}px"></div>
    </div></div>
    <div class="overview"><i style="left:${100*px(g.player.x)/width}%"></i><b></b></div>
    <div class="map-tools"><button data-center>Locate me</button><button data-business>Manage</button></div>
    <div class="place-info">Select a pin to see travel options</div>`;
  const chart=atlas.querySelector<HTMLElement>('.chart')!;
  const land=atlas.querySelector<HTMLElement>('.terrain')!;
  const info=atlas.querySelector<HTMLElement>('.place-info')!;
  const overview=atlas.querySelector<HTMLElement>('.overview')!;
  const marker=overview.querySelector('b')!;
  const management=atlas.querySelector<HTMLButtonElement>('[data-business]')!;
  // Draw the shop footprints on the correct side of the street.
  for(const site of g.sites){
    const block=document.createElement('i');
    block.className='footprint';
    block.style.cssText='left:'+px(site.left)+'px;width:'+Math.max(24,(site.x1-site.left)*5-5)+'px;top:'+(site.south?176:53)+'px';
    land.append(block);
  }
  const slots:{x:number;y:number}[]=[];
  for(const button of records.querySelectorAll<HTMLButtonElement>('[data-act="travel"]')) {
    const id=button.dataset.id!;
    const site=g.sites.find(s=>s.def.id===id);
    const at=site?.doorFront() ?? landmarks[id];
    if (!at) continue;
    const row=button.closest<HTMLElement>('.row');
    const name=site?.def.name ?? row?.querySelector('.row-title')?.textContent ?? button.querySelector('span')!.textContent!;
    const south=site?site.south:at.z>10;
    const x=px(at.x);
    let left=x,y=south?209:91;
    const overlap=()=>slots.some(o=>Math.abs(o.x-left)<96 && Math.abs(o.y-y)<55);
    if(overlap()) y+=south?59:-59;
    while(overlap()) left+=96;
    slots.push({x:left,y});
    const pin=document.createElement('button');
    pin.className='pin'+(site?' store':'')+(button.disabled&&!site?.active?' closed':'');
    pin.style.left=left+'px';pin.style.top=y+'px';
    pin.title=name;pin.setAttribute('aria-label',name);
    pin.innerHTML=(site?ICON[site.def.icon]??ICON.shop:id==='home'?ICON.home:ICON.map)+'<span></span>';
    pin.querySelector('span')!.textContent=name;
    const select=()=>{
      state.selected=id;
      land.querySelector('.selected')?.classList.remove('selected');
      pin.classList.add('selected');
      const card=row?row.cloneNode(true) as HTMLElement:document.createElement('div');
      if(!row){card.className='row';card.textContent=name;card.append(button.cloneNode(true));}
      const go=card.querySelector('button')!;
      go.className='buy';
      go.textContent=button.disabled?(site?.active?'Here':'Locked'):'Travel';
      info.replaceChildren(card);
    };
    pin.onclick=select;
    land.append(pin);
    if(state.selected===id) select();
  }
  const tools=atlas.querySelector('.map-tools')!;
  tools.prepend(records.querySelector('.tabs.views')!);
  const cars=records.querySelector('[data-parked-cars]')!;
  records.querySelector('.section')?.remove();
  atlas.append(cars);
  const toggle=()=>{
    records.hidden=!state.manage;
    chart.hidden=overview.hidden=info.hidden=!!state.manage;
    management.textContent=state.manage?'Map':'Manage';
    if(!state.manage) chart.scrollLeft=state.left??px(g.player.x)-chart.clientWidth/2;
  };
  const zones=document.createElement('nav');
  zones.className='map-zones';
  zones.setAttribute('aria-label','Jump to district');
  atlas.prepend(zones);
  const jump=(name:string,x:number,color:string)=>{
    const b=document.createElement('button');
    b.textContent=name;
    b.style.setProperty('--zone',color);
    b.onclick=()=>{
      state.manage=false;
      state.left=px(x)-atlas.clientWidth/2;
      toggle();
      update();
    };
    zones.append(b);
  };
  jump('Pine Ridge',summit.x,'#55855c');
  jump('West End',wheel.x,'#c76548');
  for(const district of DISTRICTS){
    const first=g.sites.find(site=>(site.def.district??'neighborhood')===district.id);
    if(first) jump(district.name,first.doorFront().x,district.color);
  }
  management.onclick=()=>{state.manage=!state.manage;toggle();};
  atlas.querySelector<HTMLButtonElement>('[data-center]')!.onclick=()=>{
    state.manage=false;state.left=undefined;toggle();
  };
  body.append(atlas,records);
  const update=()=>{
    if(!chart.clientWidth)return;
    state.left=chart.scrollLeft;
    marker.style.width=100*chart.clientWidth/width+'%';
    marker.style.left=100*chart.scrollLeft/width+'%';
  };
  chart.onscroll=update;
  overview.onclick=e=>{chart.scrollLeft=(e.clientX-overview.getBoundingClientRect().left)/overview.clientWidth*width-chart.clientWidth/2;};
  let start=0,origin=0,drag=false;
  chart.onpointerdown=e=>{start=e.clientX;origin=chart.scrollLeft;drag=false;};
  chart.onpointermove=e=>{
    if(!e.buttons||e.pointerType!=='mouse')return;
    if(Math.abs(e.clientX-start)>5){drag=true;chart.setPointerCapture(e.pointerId);}
    if(drag)chart.scrollLeft=origin+start-e.clientX;
  };
  chart.addEventListener('click',e=>{if(drag&&e.detail)e.stopPropagation();drag=false;},true);
  toggle();update();
}
