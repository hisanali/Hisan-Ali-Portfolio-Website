import type {Game} from '../core/game';
import {bus} from '../core/state';
import {formatCash} from '../config/economy';
import {motors,finishes,finishFor,type Motor} from '../config/motors';
import {Builder} from '../gfx/builder';
import {plant} from '../gfx/models';
import {signMesh} from '../gfx/labels';

export class Motors {
  private panel=document.createElement('div');
  private selected?:Motor;
  private confirm=false;
  private choice=-1;
  private last='';
  constructor(private game:Game,layer:HTMLElement){
    const b=new Builder(),dark=0x1c303a,brass=0xdcb071;
    // Recessed glass sales gallery and a clear apron onto the boulevard.
    b.box(10,4.75,6,dark,750,-.12,39.9);
    b.box(11.5,.22,6.95,0xdad8cc,750,4.62,40);
    game.street.obstacles.push({x0:745,x1:755,z0:36.9,z1:43});
    for(let i=-3;i<=3;i++){
      const x=750+i*1.4;
      b.box(1.33,3.42,.07,i===0?0x39585d:0x507887,x,.08,42.95);
      b.box(1.33,.09,.075,brass,x,3.31,43);
      b.box(.05,3.51,.11,brass,x-.68,0,42.98);
    }
    for(const s of [-1,1]){
      b.box(.05,.76,.08,brass,750+s*.17,1.06,43.05);
      for(let i=0;i<5;i++)b.box(.1,3.61,.15,0x966748,750+s*(4+i*.22),0,43.05);
      plant(b.push(750+s*5.15,-.12,44),1.52);b.pop();
      b.box(.12,.04,8.4,brass,750+s*5.74,-.113,48.5);
    }
    b.box(12,.28,.72,brass,750,3.65,43.48);
    b.box(12,.94,.72,dark,750,3.92,43.48);
    for(const x of [744.2,755.8]){
      b.box(.32,4.1,.36,dark,x,-.12,43);
      b.box(.09,3.7,.04,brass,x,-.12,43.19);
      game.street.obstacles.push({x0:x-.16,x1:x+.16,z0:42.82,z1:43.18});
    }
    for(const m of motors){
      for(const [x,z] of [[m.x,49],[m.homeX,98]]){
        b.box(3.8,.04,5.4,dark,x,-.15,z);
        for(const s of [-1,1])b.box(.06,.018,5.4,brass,x+s*1.8,-.107,z);
      }
      const name=signMesh(m.name,'#1c303a','#ffe5a9',2.65,.61);
      name.position.set(m.x,1.16,45);
      game.stage.scene.add(name);
      b.box(.12,1.12,.12,brass,m.x,-.12,44.9);
    }
    const sign=signMesh('AUREL MOTORS','#1c303a','#ffdf9a',6.15,.84);
    sign.position.set(750,4.38,43.87);
    game.stage.scene.add(sign,b.mesh());
    const panel=this.panel;
    panel.className='motor-sales';
    panel.hidden=true;
    panel.onclick=e=>{
      const button=(e.target as Element).closest('button'),m=this.selected;
      if(!button||!m||!game.input.enabled)return;
      if(button.dataset.paint){
        this.choice=Number(button.dataset.paint);
        this.confirm=false;
        return;
      }
      if(game.room&&!game.room.host)return;
      const built=game.save.home.built;
      if(!built[m.bay]){
        if(!this.confirm){this.confirm=true;return;}
        this.confirm=false;
        if(!game.spend(m.cost)){
          bus.emit('toast',{text:'Need '+formatCash(m.cost-game.save.cash)+' more',kind:'blue'});
          return;
        }
        built[m.bay]=true;
      }
      finishes.forEach((_,i)=>delete built[m.bay+'Paint'+i]);
      built[m.bay+'Paint'+this.choice]=true;
      game.persist(true);
      game.audio.upgrade();
      bus.emit('change');
      bus.emit('toast',{text:m.name+' · '+finishes[this.choice].name+' · Home bay at Solstice',kind:'gold'});
    };
    layer.append(panel);
  }
  color(m:Motor,demo:boolean){
    return finishes[demo&&this.selected===m?this.choice:finishFor(m,this.game.save.home.built)].color;
  }
  update(){
    const g=this.game,p=g.player;
    const m=g.input.enabled&&!p.unavailable&&!p.cycling&&Math.abs(p.z-49)<3.2
      ?motors.find(m=>Math.hypot(p.x-m.x,p.z-49)<3.12):undefined;
    const panel=this.panel;
    panel.hidden=!m;
    const built=g.save.home.built;
    if(m!==this.selected){
      this.selected=m;this.confirm=false;this.last='';
      if(m)this.choice=finishFor(m,built);
    }
    if(!m)return;
    const owned=built[m.bay],saved=finishFor(m,built);
    const key=[this.choice,this.confirm,owned,saved].join('/');
    if(this.last===key)return;
    this.last=key;
    const guest=g.room&&!g.room.host;
    const action=guest?'Host purchases':owned?(saved===this.choice?'Owned':'Repaint free'):
      (this.confirm?'Confirm ':'Buy ')+formatCash(m.cost);
    panel.innerHTML=`<div><strong>${m.name}</strong> · ${finishes[this.choice].name}</div>
      <div class="motor-options">${finishes.map((f,i)=>`<button data-paint="${i}" aria-label="${f.name}" aria-pressed="${this.choice===i}" style="--finish:#${f.color.toString(16)}"></button>`).join('')}
      <button data-purchase ${guest||owned&&saved===this.choice?'disabled':''}>${action}</button></div>
      <small>${owned?'Home parking at Solstice Residences':'Delivery to Solstice · '+(g.room?'Shared room car':'Includes parking')}</small>`;
  }
}
