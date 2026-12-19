import * as THREE from 'three';
import type {Game} from '../core/game';
import {bus} from '../core/state';
import {flats,inFlat} from '../config/east';
import {formatCash} from '../config/economy';
import {Builder,MAT} from '../gfx/builder';
import {loungeTable,loungeChair} from '../gfx/home-design';
import {plant} from '../gfx/models';
import {signMesh} from '../gfx/labels';
import {NightBuilder} from '../gfx/night';
import type {AABB} from './nav';

const brass=0xd7a357, stone=0xede0c7, dark=0x23393e;
export class Apartments {
  private lobby=document.createElement('div');
  private levels:THREE.Group[]=[];
  private crown=new THREE.Group();
  private selected='';
  private last='';
  walls:AABB[]=[];
  constructor(private g:Game,layer:HTMLElement){
    this.lobby.className='residences';
    this.lobby.hidden=true;
    this.lobby.onclick=e=>{
      const id=(e.target as HTMLElement).closest('button')?.dataset.flat;
      if(id)this.select(id);
    };
    layer.append(this.lobby);
    const scene=g.stage.scene;
    const base=new Builder(), light=new NightBuilder();
    base.box(12,4,11,dark,746,-.12,93.5);
    base.box(13,.14,3.4,stone,746,-.12,100.5);
    for(const side of [-1,1]){
      base.box(1.04,2.95,.14,0x966c43,746+side*.55,0,99.1);
      base.box(.045,2.95,.17,brass,746+side*1.13,0,99.1);
      for(let i=0;i<11;i++)base.box(.12,3.85,.32,0x986447,746+side*(1.55+i*.41),0,99.1);
      plant(base.push(746+side*3.8,0,99.9),1.55);base.pop();
      light.halo(746+side*1.44,2.6,99.4,.65,0xffcf8e,.9);
    }
    const title=signMesh('SOLSTICE','#193539','#ffe8b6',4.1,.78,'R E S I D E N C E S');
    title.position.set(746,3.38,100.08);
    scene.add(title,base.mesh(),light.build());
    g.street.obstacles.push({x0:740,x1:752,z0:88,z1:99.23});
    // Both storeys have an identical footprint so furniture never overlaps the lift approach.
    const wall=(x:number,z:number,w:number,d:number)=>this.walls.push({x0:746+x-w/2,x1:746+x+w/2,z0:94+z-d/2,z1:94+z+d/2});
    wall(0,-6,13,.4);wall(0,5.86,13,.32);
    for(const s of [-1,1])wall(s*5.93,0,.34,12);
    wall(3.45,-4,2.5,3);wall(-3.85,-5.3,3.5,.95);wall(-3.7,-2.7,2.7,.85);
    wall(-2,.3,2.7,.98);wall(-2,1.66,1.3,.74);wall(0,4.45,2.65,.86);
    wall(1.38,-3.8,.14,4);wall(0,-5.65,2,.35);
    for(const f of flats){
      const group=new THREE.Group(), b=new Builder(), glass=new Builder(),lamps=new NightBuilder();
      group.position.set(746,f.y,94);
      b.box(12.45,.26,12,stone,0,-.27,0);
      b.box(12.46,.047,12.02,brass,0,-.24,0);
      for(let i=0;i<40;i++)b.box(.296,.03,9,i%3?0xcfae88:0xdaba95,-5.85+i*.3,-.035,-1.5);
      b.box(12,3.75,.14,stone,0,0,-5.94);
      for(const s of [-1,1]){
        b.box(.18,3.74,9,stone,s*5.91,0,-1.5);
        b.box(.11,3.75,.17,dark,5.77*s,0,2.9);
        glass.box(.05,.97,2.89,0xffffff,5.93*s,0,4.4);
        plant(b.push(5.1*s,0,4.92),1.2);b.pop();
        lamps.halo(4.93*s,1.22,5.34,.53,0xffd090,.76);
        b.box(.18,1.2,.18,dark,s*4.93,0,5.34);
        b.box(.22,.3,.22,0xffecbc,s*4.93,1.2,5.34);
        b.box(.92,2.6,.1,0x886443,s*.48,0,-5.78);
        b.box(.036,2.6,.04,brass,s*.96,0,-5.69);
      }
      b.box(2.14,.17,.15,dark,0,2.6,-5.72);
      b.box(11.88,.026,2.99,f.wood,0,-.02,4.49);
      for(let i=-3;i<=3;i++)glass.box(1.67,.9,.045,0xffffff,i*1.69,.04,5.83);
      b.box(11.95,.056,.06,brass,0,.94,5.83);
      // Open kitchen, fluted island and pendant lights.
      b.box(3.54,.89,.94,f.wood,-3.85,0,-5.32);
      b.box(3.61,.065,.99,stone,-3.85,.89,-5.32);
      b.box(3.54,.78,.49,f.wood,-3.85,1.65,-5.61);
      for(let i=0;i<6;i++)b.box(.54,.72,.05,stone,-5.32+i*.585,1.68,-5.35);
      b.box(1.2,.03,.61,dark,-4.75,.96,-5.25);
      for(const dx of [-.3,.3])b.cyl(.2,.2,.015,0x687779,-4.75+dx,.99,-5.25,{seg:12});
      b.box(2.56,.94,.8,f.wood,-3.7,0,-2.7);
      for(let i=0;i<18;i++)b.box(.065,.86,.06,brass,-4.9+i*.14,.04,-2.29);
      b.box(2.8,.085,.99,stone,-3.7,.94,-2.7,{r:.035});
      for(const x of [-4.5,-3.7,-2.9]){
        b.cyl(.012,.012,1.34,brass,x,2.41,-2.7);
        b.sphere(.16,0xffebbb,x,2.34,-2.7);
        lamps.halo(x,2.34,-2.7,.37,0xffd693,.76);
      }
      // Sleeping alcove with a slatted screen, twin pillows and a folded throw.
      for(let j=0;j<14;j++)b.box(.1,3.72,.12,f.wood,1.38,0,-5.76+j*.29);
      b.box(2.5,.34,3,f.wood,3.45,0,-4);
      b.box(2.42,.27,2.92,0xfff8ed,3.45,.34,-4,{r:.09});
      b.box(2.46,.11,1.92,f.cloth,3.45,.61,-3.52,{r:.045});
      b.box(2.47,.034,.45,brass,3.45,.72,-2.97);
      for(const dx of [-.6,.6])b.box(1.02,.21,.62,0xfffaed,3.45+dx,.61,-5.05,{r:.09});
      for(let i=0;i<7;i++)b.box(.38,1.42,.18,f.cloth,2.28+i*.39,0,-5.65,{r:.055});
      b.box(3.4,.024,2.6,0xe3d4bc,-2,0,1);
      for(const [x,z] of [[-2,.3],[0,4.45]]){
        b.box(2.6,.37,.85,f.cloth,x,.065,z,{r:.09});
        b.box(2.6,.46,.17,f.cloth,x,.37,z-.36,{r:.07});
        for(const s of [-1,1])b.box(.38,.34,.18,stone,x+s*.95,.45,z-.19,{r:.065,rz:.19*s});
      }
      loungeTable(b,-2,1.66);
      for(const s of [-1,1])loungeChair(b,3.64+s*.96,0,1.22,-s*1.23);
      b.cyl(.49,.41,.48,f.wood,3.64,0,1.22);
      b.cyl(.58,.58,.06,stone,3.64,.48,1.22);
      if(f.id==='penthouse'){
        for(let j=0;j<11;j++)b.box(.095,.1,2.9,f.wood,2.18+j*.34,3.24,4.43);
        for(const x of [2.18,5.58])b.box(.11,3.25,.11,f.wood,x,0,5.74);
      }
      group.add(b.mesh(),glass.mesh(MAT.glass,false),lamps.build());
      this.levels.push(group);scene.add(group);
    }
    const roof=new Builder();
    roof.box(12.52,.27,9.42,stone,746,11.74,92.54);
    roof.box(12.54,.052,9.44,brass,746,11.92,92.54);
    this.crown.add(roof.mesh());scene.add(this.crown);
  }
  private select(id:string){
    const g=this.g,p=g.player;
    if(!g.input.enabled||p.restSpot||p.carSeat||p.passenger||p.cycling)return;
    if(inFlat(p)){
      if(id==='exit')g.travel('solstice');
      return;
    }
    if(Math.hypot(p.x-746,p.z-100)>2.65)return;
    const f=flats.find(f=>f.id===id);
    if(!f)return;
    if(!g.home.has(id)){
      if(this.selected!==id){this.selected=id;return;}
      this.selected='';
      if(g.save.cash<f.price){bus.emit('toast',{text:'Need '+formatCash(f.price-g.save.cash)+' more',kind:'blue'});return;}
      if(!g.room?.action('residence',id,''))g.buyResidence(id);
      return;
    }
    Object.assign(p,{x:746,z:90,y:f.y,rot:0,vx:0,vz:0,bikeSelected:false});
    g.stage.snapTo(p.x,p.z);
  }
  update(){
    const g=this.g,p=g.player,inside=inFlat(p);
    this.crown.visible=!inside;
    this.levels[1].visible=!inside||p.y>=8;
    this.lobby.hidden=!g.input.enabled||!!p.restSpot||p.unavailable||p.cycling||p.rearOccupied||!!p.kite||
      (inside?Math.hypot(p.x-746,p.z-90)>2.2:Math.hypot(p.x-746,p.z-100)>2.65);
    if(this.lobby.hidden){this.selected='';return;}
    const key=inside?'inside':this.selected+flats.map(f=>g.home.has(f.id)).join();
    if(key===this.last)return;
    this.last=key;
    this.lobby.innerHTML=inside?'<button data-flat="exit">Lift to street</button>':flats.map(f=>
      '<button data-flat="'+f.id+'">'+f.name+'<small>'+(g.home.has(f.id)?'Enter':(this.selected===f.id?'Confirm ':'Buy ')+formatCash(f.price))+'</small></button>').join('');
  }
}
