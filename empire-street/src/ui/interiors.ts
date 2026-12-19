import {collections,costOf,installed,rooms} from '../config/interiors';
import {formatCash} from '../config/economy';
import type {SaveData} from '../core/state';

function sample(room:string,i:number){
  const c=collections[i];
  const [cloth,soft,accent,wood,rug]=[c.cloth,c.soft,c.accent,c.wood,c.rug].map(v=>'#'+v.toString(16).padStart(6,'0'));
  const chair=(x:number)=>`<rect x="${x}" y="16" width="18" height="25" rx="5" fill="${cloth}"/><path d="M${x+3} 40v8m12-8v8" stroke="${wood}" stroke-width="3"/>`;
  const piece=room==='dining'?chair(9)+chair(73)+`<path d="M45 33h10l4 15H41z" fill="${wood}"/><ellipse cx="50" cy="31" rx="30" ry="6" fill="${accent}"/><path d="M47 20h6l2 10H45z" fill="${cloth}"/>`:
    room==='bedroom'?`<rect x="17" y="8" width="66" height="36" rx="6" fill="${wood}"/><rect x="21" y="16" width="58" height="17" rx="5" fill="ivory"/><path d="M19 24H81L89 46H11z" fill="${soft}"/><path d="M15 35H85" stroke="${accent}" stroke-width="6"/>`:
    `<rect x="16" y="10" width="68" height="31" rx="9" fill="${cloth}"/><rect x="15" y="30" width="70" height="12" rx="5" fill="${soft}"/><path d="M8 25h13v19H8zm71 0h13v19H79z" fill="${cloth}"/><path d="M20 45h60" stroke="${wood}" stroke-width="4"/><path d="M23 16l14 2-2 13-14-2zm54 0-14 2 2 13 14-2z" fill="${accent}"/>`;
  return `<svg aria-hidden="true" viewBox="0 0 100 56"><ellipse cx="50" cy="47" rx="48" ry="7" fill="${rug}"/>${piece}</svg>`;
}
export function interiors(save:SaveData,roomId:string){
  const room=rooms.find(r=>r.id===roomId)??rooms[0];
  const fit=installed(save,room.id);
  return `<div class="section">Oak &amp; Ember · Home interiors</div><div class="furnish">
    <div class="tabs">${rooms.map(r=>`<button class="tab ${room===r?'on':''}" data-act="room-design" data-id="${r.id}">${r.name}</button>`).join('')}</div>
    <div class="catalogue">${collections.map((c,i)=>{
      const price=costOf(save,room,i);
      const built=save.home.built[room.id];
      return `<button data-act="furnish" data-scope="${room.id}" data-id="${i}" data-cost="${price}" aria-pressed="${built&&fit===i?'true':'false'}" ${!built||fit===i?'disabled':''}>
      ${sample(room.id,i)}<strong>${c.name}</strong><small>${!built?'Locked':fit===i?'Installed':price?'Buy '+formatCash(price):'Use free'}</small></button>`;
    }).join('')}</div>
    <p>${save.home.built[room.id]?'Includes delivery and fitting. Switch owned sets for free.':'Build this room at home to unlock its collections.'}</p></div>`;
}
