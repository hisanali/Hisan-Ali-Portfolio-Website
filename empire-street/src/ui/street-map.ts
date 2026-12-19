import { eastPlaces,eastRoutes,eastBlocks,islands } from '../config/east';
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

import { ICON } from './icons';

export interface AtlasState { zone?:number; selected?:string; manage?:boolean }

export function streetMap(body:HTMLElement,g:Game,state:AtlasState) {
  const landmarks:Record<string,{x:number;z:number}>={
    ...eastPlaces,...highlands,'pine-ridge':summit,'sunset-wheel':wheel,home:{x:HOME.door,z:-6},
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
  atlas.innerHTML=`<div class="atlas-nav"><button>World</button><select aria-label="District"><option value="-1">All districts</option>${regions.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')}</select><button data-center>Locate me</button></div>
    <div class="atlas-board"></div><div class="place-info"></div>
    <div class="map-tools"><button data-business>Manage</button></div>`;
  const land=atlas.querySelector<HTMLElement>('.atlas-board')!;
  const info=atlas.querySelector<HTMLElement>('.place-info')!;
  const picker=atlas.querySelector('select')!;
  const management=atlas.querySelector<HTMLButtonElement>('[data-business]')!;
  atlas.querySelector('.map-tools')!.prepend(records.querySelector('.tabs.views')!);
  atlas.append(records.querySelector('[data-parked-cars]')!);
  records.querySelector('.section')?.remove();
  body.append(atlas,records);
  const pass=scenicRoad().map(p=>p.join(',')).join(' ');
  const streets=['M-648 8.5 H620',...eastRoutes,'M'+pass];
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
    ${g.sites.map(s=>'<rect x="'+s.left+'" y="'+(s.south?18:-11)+'" width="'+(s.x1-s.left-1)+'" height="12" fill="#be9980" stroke="#fff3dc"/>').join('')}
    <rect x="866" y="21" width="44" height="169" fill="#59b8c3"/><path d="M866 57H876" stroke="#c59a71" stroke-width="13"/><circle cx="886" cy="106" r="6" fill="#eed69d"/><circle cx="880" cy="157" r="8" fill="#eed69d"/>
    ${eastBlocks.concat([[746,94,14,12,12]]).map(([x,z,w,d])=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" fill="#b8a48e" stroke="#e9dfc9" stroke-width="3"/>').join('')}
    ${['#a89e89','#fffaf0','#f7c477'].map((color,i)=>'<g fill="none" stroke="'+color+'" stroke-width="'+[12,10,4][i]+'" stroke-linejoin="round">'+streets.map(d=>'<path d="'+d+'"/>').join('')+'</g>').join('')}
    ${islands.map(([x,z])=>'<circle cx="'+x+'" cy="'+z+'" r="7" fill="#669879" stroke="#fff7e0" stroke-width="6"/>').join('')}`;
  function draw(zone:number){
    state.zone=zone;
    picker.value=String(zone);
    records.hidden=!state.manage;
    land.hidden=info.hidden=!!state.manage;
    management.textContent=state.manage?'Map':'Manage';
    if(state.manage)return;
    const [,a,b]=regions[zone]??['',-648,900];
    const left=a-14,width=b-a+28,top=zone===6||zone<0?-137:-88,height=zone===6||zone<0?350:165;
    const px=(x:number)=>100*(x-left)/width;
    const py=(z:number)=>100*(z-top)/height;
    land.innerHTML='<svg class="atlas-art" viewBox="'+[left,top,width,height].join(' ')+'" preserveAspectRatio="none">'+geography+'</svg><svg class="atlas-art leaders"></svg>';
    info.textContent=zone<0?'Choose a district to explore':'Choose a destination';
    const occupied:{x:number;y:number}[]=[];
    const cols=land.clientWidth>=500?6:4;
    const place=(pin:HTMLButtonElement,x:number,z:number,id?:string)=>{
      const u=px(x),v=py(z);
      let best=Infinity,l=0,t=0;
      for(let i=0;i<cols;i++)for(let j=0;j<6;j++){
        const X=(i+.5)*100/cols,Y=(j+.5)*100/6;
        if(occupied.some(o=>o.x===X&&o.y===Y))continue;
        const score=Math.hypot(X-u,Y-v)+(Math.abs(Y-v)<10?32:0);
        if(score<best){best=score;l=X;t=Y;}
      }
      if(zone===6&&id){
        // Reserve open ground beside the destinations for their callouts.
        [l,t]=id==='marina'?[86,35]:id==='motors'?[40,48]:id==='willow'?[70,15]:id==='promenade'?[87,56]:id==='solstice'?[53,90]:[14,83];
      }
      occupied.push({x:l,y:t});
      land.querySelector('.leaders')!.insertAdjacentHTML('beforeend','<line x1="'+u+'%" y1="'+v+'%" x2="'+l+'%" y2="'+t+'%" stroke="#324e58"/><circle cx="'+u+'%" cy="'+v+'%" r="4" fill="#324e58" stroke="white"/>');
      pin.style.left=l+'%';pin.style.top=t+'%';
      land.append(pin);
    };
    if(zone<0)regions.forEach(([name,a,b],i)=>{
      const pin=document.createElement('button');
      pin.className='pin district';pin.textContent=name;
      pin.onclick=()=>draw(i);place(pin,(a+b)/2,8);
    });
    for(const button of records.querySelectorAll<HTMLButtonElement>('[data-act="travel"]')) {
      const id=button.dataset.id!;
      const site=g.sites.find(s=>s.def.id===id);
      const at=site?.doorFront() ?? landmarks[id];
      if (!at||district(at.x)!==zone) continue;
      const row=button.closest<HTMLElement>('.row');
      const name=site?.def.name ?? row?.querySelector('.row-title')?.textContent ?? button.querySelector('span')!.textContent!;
      const pin=document.createElement('button');
      pin.className='pin'+(site?' store':'')+(button.disabled&&!site?.active?' closed':'');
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
      place(pin,at.x,at.z,id);
      if(state.selected===id) select();
    }

    if(g.player.x>=left&&g.player.x<=left+width)land.insertAdjacentHTML('beforeend','<div class="you" title="You" style="left:'+px(g.player.x)+'%;top:'+py(g.player.z)+'%"></div>');
  }
  const jump=(n:number)=>{state.manage=false;draw(n);};
  atlas.querySelector('button')!.onclick=()=>jump(-1);
  picker.onchange=()=>jump(Number(picker.value));
  management.onclick=()=>{state.manage=!state.manage;draw(state.zone??-1);};
  atlas.querySelector<HTMLButtonElement>('[data-center]')!.onclick=()=>jump(district(g.player.x));
  draw(state.zone??-1);
}
