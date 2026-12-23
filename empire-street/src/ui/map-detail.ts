import {railX,railZ,avenueTrees} from '../config/sakura';
import {cornerCarts,southMarkets,southHomes,courts} from '../config/southside';
import type {Game} from '../core/game';
import {ROAD} from '../config/road';
import {CROSSINGS,FAR_FRONT,streetBays} from '../world/street';
import {gardenGates,gardenBay} from '../world/maple-garden';
import {SEAFRONT} from '../config/coast';
import {shorelineDepth,BEACH_SWIM} from '../world/beach';

export function districtDetail(g:Game){
  const shops=g.sites.map(site=>{
    const x=site.x0,w=site.width,d=site.def.shell.d;
    const front=site.south?FAR_FRONT:0;
    const y=site.south?front:-d;
    const door=site.doorFront().x;
    const trim='#'+site.theme.accent.toString(16).padStart(6,'0');
    return `<g>
      <rect x="${x+.8}" y="${y+1}" width="${w}" height="${d}" fill="#0e202c" rx=".5"/>
      <rect x="${x}" y="${y}" width="${w}" height="${d}" fill="#496070" stroke="#708899" stroke-width=".45" rx=".5"/>
      <path d="M${x+1} ${front+(site.south?1:-1)}h${w-2}" stroke="${trim}" stroke-width="1.55"/>
      <path d="M${door-1} ${front}h2" stroke="#fff1c7" stroke-width="1.2"/>
    </g>`;
  }).join('');
  const walks=gardenGates.map(x=>'M'+x+' 15.9V27.25').join(' ');
  return `<path d="M-80 1.1H620M-80 14.8H620" stroke="#809398" stroke-width="2.2"/>
    <path d="M-1 27.25H72 ${walks}" fill="none" stroke="#a29e81" stroke-width="1.42"/>
    <path d="M0 27.25Q3 29 6 29H65Q68 29 71 27.25" stroke="#4caa93" stroke-width="1.2" fill="none"/>
    <rect x="${gardenBay.left}" y="${gardenBay.front}" width="${gardenBay.right-gardenBay.left}" height="${gardenBay.back-gardenBay.front}" fill="#475964"/>
    <path d="M55 76H615" stroke="#927f67" stroke-width="2.3"/>
    ${cornerCarts.map(({x,z,color})=>`<rect x="${x-1.5}" y="${z-.8}" width="3" height="1.6" fill="#${color.toString(16)}" stroke="#e4c995" stroke-width=".24"/>`).join('')}
    ${southHomes.map(({x,z,high})=>{
      const w=high?12:8,d=high?10:7;
      return `<path d="M${x} 59V${z}" stroke="#978f7c" stroke-width="1.2"/>
        <rect x="${x-w/2}" y="${z-d/2}" width="${w}" height="${d}" rx=".6" fill="${high?'#576b80':'#926e5c'}" stroke="#b0aea1" stroke-width=".32"/>`;
    }).join('')}
    ${southMarkets.map(x=>`<rect x="${x-15.5}" y="35" width="31" height="12" fill="#736859"/>
      <rect x="${x-6}" y="36" width="12" height="10" fill="#936754" stroke="#cbac7a" stroke-width=".42"/>`).join('')}
    ${courts.map(x=>`<g transform="translate(${x} 40)" stroke="#95bdbc" stroke-width=".28">
      <rect x="-4.6" y="-6" width="9.2" height="12" fill="#337676"/><circle r="1.6" fill="none"/><path d="M-4.6 0h9.2"/></g>`).join('')}
    <g transform="translate(${railX} ${railZ})">
      <path d="M-31 0H31" stroke="#a39182" stroke-width="2.3"/>
      <path d="M-31 0H31" stroke="#28313d" stroke-width="1.4" stroke-dasharray=".9 .65"/>
      ${[-1,1].map(side=>`<rect x="${side*15-10.5}" y="13.5" width="21" height="5" fill="#89665c"/>`).join('')}
      ${avenueTrees.map(([x,z])=>`<circle cx="${-x}" cy="${-z}" r="1.65" fill="#bd888c"/>`).join('')}
    </g>
    ${shops}`;
}

export function roadwayDetail(streets:string[]){
  const path=streets.join(' ');
  const bays=streetBays.map(x=>'M'+(x-2.93)+' 4v.84h.7m4.46 0h.7V4').join(' ');
  const bars=CROSSINGS.map(x=>'M'+x+' 2.78V13.42').join(' ');
  return `<g fill="none" stroke-linejoin="round">
    <path d="${path}" stroke="#82979f" stroke-width="8.9"/>
    <path d="${path}" stroke="#445965" stroke-width="7.65"/>
    <path d="M-56 -26.5H468" stroke="#425662" stroke-width="15.15"/>
    <path d="M-56 -30.3H468M-56 -22.7H468" stroke="#9aaeb4" stroke-width=".2" stroke-dasharray="2.2 2.4"/>
    <path d="M-80 7.95H620" stroke="#445965" stroke-width="${ROAD.far-ROAD.near}"/>
    <path d="M-80 ${ROAD.cycle}H620" stroke="#3b9585" stroke-width="1.24"/>
    <path d="${path}" stroke="#e4c78d" stroke-width=".32" stroke-dasharray="2.2 2.9"/>
    <g class="street-fine">
      <path d="${bays}" stroke="#acbbc0" stroke-width=".21"/>
      <path d="${bars}" stroke="#e0e9e5" stroke-width="2.8" stroke-dasharray=".43 .46"/>
    </g>
  </g>`;
}


export function coastDetail(){
  const {left,right}=SEAFRONT;
  const strand=Array.from({length:right-left+1},(_,i)=>[left+i,-shorelineDepth(left+i)].join(',')).join(' ');
  const swim=BEACH_SWIM;
  return `<defs><linearGradient id="map-sea" x2="0%" y2="100%">
    <stop stop-color="#12394d"/><stop offset=".76" stop-color="#10516a"/><stop offset="1" stop-color="#247984"/>
    </linearGradient></defs>
    <path d="M${left} -46 V-69 H${right} V-46Z" fill="#a29272"/>
    <path d="M${strand} V-167 H${left}Z" fill="url(#map-sea)"/>
    <path d="M${strand}" stroke="#d8cead" fill="none" stroke-width=".87"/>
    <path d="M${swim.x0} ${swim.z1} V${swim.z0} H${swim.x1} V${swim.z1}" stroke="#9dd6cf" fill="none" stroke-width=".52" stroke-dasharray="1.2 1.4"/>
    <path d="M${left} -46H${right}" stroke="#d0bd8e" stroke-width="1.1"/>`;
}
