import type {Game} from '../core/game';
import {avatarLook,OUTFITS,type Outfit} from '../online/avatar';
import {staffLook} from '../gfx/characters';

export function previewCast(game:Game,outfit:Outfit,female:boolean){
  const looks=Object.entries(OUTFITS).flatMap(([id,item])=>
    (['male','female'] as const).map(gender=>({
      label:item.name+' · '+(gender==='male'?'Male':'Female'),
      look:avatarLook({name:'Preview',gender,outfit:id as Outfit})
    })));
  looks.push(
    {label:'Server',look:staffLook({shirt:0xbc4934,pants:0x393850,hat:'cap'},5,'server')},
    {label:'Chef',look:staffLook({shirt:0xf4ead7,pants:0x32354a,hat:'chef'},2)},
    {label:'Manager',look:staffLook({shirt:0x3b5072,pants:0x32354a,hat:'tie',hatColor:0xd39132},3)},
    {label:'Cleaner',look:staffLook({shirt:0x27989d,pants:0x393850,hat:'cap'},7,'cleaner')},
    {label:'Kit',look:game.player.look}
  );
  let index=Object.keys(OUTFITS).indexOf(outfit)*2+Number(female);
  const bar=document.createElement('div');
  bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(106px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:8px;background:#172330eb;color:#fff;border-radius:28px;padding:4px;font:600 14px system-ui;z-index:200;white-space:nowrap';
  game.stage.castCloseup=true;
  const label=document.createElement('button');
  label.title='Switch between face and full body';
  label.onclick=()=>{
    game.stage.castCloseup=!game.stage.castCloseup;
    label.blur();
  };
  label.style.cssText='min-width:144px;text-align:center;color:white;background:none;cursor:pointer;border:0;font:inherit;padding:6px';
  const change=(delta:number)=>{
    index=(index+delta+looks.length)%looks.length;
    game.player.look=looks[index].look;
    label.textContent=looks[index].label+' ⤢';
  };
  function button(delta:number){
    const el=document.createElement('button');
    el.textContent=delta<0?'‹':'›';
    el.setAttribute('aria-label',delta<0?'Previous character':'Next character');
    el.style.cssText='width:40px;height:40px;border-radius:50%;background:#fff2;color:white;border:0;font:24px system-ui;cursor:pointer';
    el.onclick=()=>{change(delta);el.blur()};
    return el;
  }
  bar.append(button(-1),label,button(1));
  bar.onpointerdown=e=>e.stopPropagation();
  document.body.append(bar);
  change(0);
}
