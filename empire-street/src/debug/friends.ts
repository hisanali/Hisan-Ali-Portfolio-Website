import type { Game } from '../core/game';
import { Player } from '../world/actors';
import { Together, type Gesture } from '../world/together';
import { avatarLook } from '../online/avatar';
import { ItemPool } from '../gfx/items';
import { resolveCircle } from '../world/nav';
import { ridgeHeight } from '../config/ridge';
import { vehicleGround } from '../world/street';

export function previewFriends(game:Game) {
  document.querySelectorAll<HTMLElement>('.hud .side, .hud-top').forEach(el=>el.style.display='none');
  const p = game.player, friend = new Player(new ItemPool(game.stage.scene));
  p.look = avatarLook({name:'Alex',gender:'male',outfit:'varsity'});
  friend.look = avatarLook({name:'Maya',gender:'female',outfit:'midnight'});
  let pair: Together | undefined;
  const tray = document.createElement('div');
  tray.style.cssText='position:fixed;bottom:calc(24px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:7px;background:#fff9ed;padding:6px;border-radius:20px;z-index:30;box-shadow:0 4px 14px #24192a40';
  const buttons = new Map<Gesture,HTMLButtonElement>();
  const choose = (kind: Gesture) => {
    pair?.clear();
    pair = pair?.kind===kind ? undefined : new Together(p,friend,kind);
  };
  for(const kind of ['hug','hands'] as const){
    const button=document.createElement('button');
    button.style.cssText='border-radius:15px;padding:12px 16px;white-space:nowrap;font:800 15px var(--font)';
    button.textContent=kind==='hug'?'🫂 Hug':'🤝 Hold hands';
    button.onclick=()=>choose(kind);
    buttons.set(kind,button);
    tray.append(button);
  }
  document.body.append(tray);
  Object.assign(friend,{x:p.x+.92,z:p.z,y:8});
  choose('hands');
  game.companionPreview=(chars,dt)=>{
    const x=friend.x,z=friend.z;
    const k=1-Math.exp(-dt*14);
    const yaw = pair?.kind==='hands' ? p.rot : 0;
    friend.x+=(p.x+.91*Math.cos(yaw)-friend.x)*k;
    friend.z+=(p.z-.91*Math.sin(yaw)-friend.z)*k;
    resolveCircle(friend,.3,game.groundObstacles());
    friend.y=ridgeHeight(friend.x)+vehicleGround(friend.z);
    friend.stride=p.stride;
    friend.phase=p.phase;
    if(Math.hypot(friend.x-x,friend.z-z)>.001) friend.rot=Math.atan2(friend.x-x,friend.z-z);
    if(pair && !pair.update(dt)) pair=undefined;
    for(const [kind,button] of buttons){
      const active=kind===pair?.kind;
      if(button.getAttribute('aria-pressed')!==String(active)){
        button.setAttribute('aria-pressed',String(active));
        button.style.background=active?'#236959':'#f4e9d9';
        button.style.color=active?'white':'#312b40';
      }
    }
    friend.draw(chars,dt);
  };
}
