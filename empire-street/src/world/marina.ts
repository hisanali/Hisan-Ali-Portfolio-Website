import * as THREE from 'three';
import {Builder} from '../gfx/builder';
import {palm} from '../gfx/trees';
import {NightBuilder} from '../gfx/night';
import {signMesh} from '../gfx/labels';
import {cays,tables,yachtPrice} from '../config/marina';
import {bus} from '../core/state';
import type {Game} from '../core/game';

const teak=0xb77a4e,navy=0x16374b,ivory=0xfff6dd,gold=0xe4b564,aqua=0x198d92;
export function vessel(large:boolean){
  const b=new Builder(), paint=large?navy:0xb83932,len=large?2.44:2;
  // Tapered bow with a continuous rub rail, inset teak cockpit and swim step.
  const w=large?1.18:1.04;
  const bow:[number,number][]=[[-w,.79],[-w*.91,len*.62],[-w*.62,len*.83],[0,len],
    [w*.62,len*.83],[w*.91,len*.62],[w,.79]];
  const hull:[number,number][]=[[-w,-len],...bow,[w,-len]];
  b.slab(hull,.39,paint,0,.01,0);
  b.slab(hull,.075,ivory,0,.4,0,{sx:1.024,sz:1.008});
  b.slab(hull,.036,teak,0,.475,0);
  b.slab(bow,.23,ivory,0,.511,0);
  b.box(w*2,.23,len-1.36,ivory,0,.511,-(len+1.36)/2);
  for(let i=-4;i<=4;i++)b.box(.18,.018,.39,teak,i*.19,.28,-len-.19);
  for(const s of [-1,1]){
    const x=s*(large?1.08:.94);
    b.box(.17,.35,2.26,ivory,x,.47,-.28,{r:.065});
    b.box(.18,.045,2.26,teak,x,.81,-.28);
    for(const z of [-.035,-.85]){
      b.box(.62,.22,.54,ivory,s*.39,.5,z,{r:.075});
      b.box(.59,.47,.12,aqua,s*.39,.64,z-.29,{r:.05});
    }
    for(const z of [-1.25,.62]){
      b.cyl(.035,.035,large?1.29:.23,gold,x,.85,z);
      b.box(.1,.09,.14,s===1?0x31cb89:0xff534c,x,1.05,z);
    }
    b.box(.055,.065,1.92,gold,x,1.07,-.31);
  }
  b.box(1.65,.37,.23,navy,0,.5,.6);
  b.box(1.68,.37,.045,0x70bbcb,0,.88,.65,{rx:-.34});
  b.torus(.14,.023,navy,-.39,1,.31,{rx:-.45});
  b.box(1.7,.08,.4,navy,0,.19,-len-.19);
  if(large){
    b.box(2.38,.13,1.38,ivory,0,2.1,-.58,{r:.06});
    b.box(2.26,.05,1.25,navy,0,2.23,-.58);
    b.cyl(.041,.075,.41,gold,0,2.28,-.64);
    b.cyl(.23,.23,.12,ivory,0,2.69,-.64);
    b.box(1.24,.12,.78,0xf2cc9f,0,.75,1.29,{r:.055});
  }else b.box(.55,.67,.38,navy,0,.15,-2.08,{r:.09});
  const mesh=b.mesh();mesh.userData.openCar=true;
  const wake=new Builder();
  for(const s of [-1,1])for(let j=0;j<9;j++)
    wake.box(.08+j*.015,.016,.35,0xb5eee4,s*(.69+j*.125),.05,-len-j*.39,{ry:-s*.31});
  const foam=wake.mesh(undefined,false);foam.name='wake';foam.visible=false;mesh.add(foam);
  return mesh;
}

export class Marina {
  private panel=document.createElement('button');
  private confirm=false;
  private water:THREE.Mesh;
  private shades:THREE.Mesh[]=[];
  constructor(private game:Game,layer:HTMLElement){
    const b=new Builder(),lights=new NightBuilder(),scene=game.stage.scene;
    const sea=new Builder();
    sea.box(44,.04,169,0x238fa4,888,-.14,105.5);
    for(let i=0;i<640;i++)sea.box(.28+i%7*.14,.009,.04,i%3?0x4cb3bb:0x81d9ce,867+i*13.71%41,-.098,22+i*19.13%166);
    for(let j=0;j<170;j++){
      const z=21.5+j*.99;
      if(z>51&&z<64)continue;
      sea.box(1.4+.38*Math.sin(j*.53),.014,1,0x49b5b3,866.72,-.093,z);
    }
    for(let j=0;j<14;j++){
      const z=24+j*12;
      b.cyl(.21,.29,.43,0xde6237,898,-.08,z);
      b.cyl(.18,.22,.14,ivory,898,.35,z);
    }
    this.water=sea.mesh(undefined,false);scene.add(this.water);
    b.box(4,.06,169,0xd9c79f,864,-.16,105.5);
    b.box(.28,.12,169,0xeee1c3,865.85,-.15,105.5);
    for(let j=0;j<52;j++)b.box(10,.15,.242,j%3?teak:0xcc9060,871,-.18,51.125+j*.25);
    for(const z of [51.2,56.5,63.8])for(const x of [867,875.8]){
      b.cyl(.13,.17,1,navy,x,-.12,z);
      b.cyl(.14,.14,.23,ivory,x,.88,z);
      lights.halo(x,.99,z,.72,0xffbf63,.9);
    }
    for(const x of [867.4,873.4]){
      b.box(2,.47,.56,navy,x,0,51.52,{r:.06});
      for(let j=0;j<7;j++){
        b.sphere(.24,j%2?0x397860:0x62a165,x-.81+j*.27,.51,51.52);
        b.sphere(.085,j%2?0xf39075:ivory,x-.8+j*.27,.72,51.55);
      }
    }
    for(const [x,z,r] of cays){
      b.cyl(r+.95,r+1.4,.045,0x63c9bc,x,-.12,z,{seg:40});
      b.cyl(r-.2,r+.1,.12,0xf4d39b,x,-.135,z,{seg:40});
      const marker=signMesh(r===6?'PEARL CAY':'PALM CAY','#16374b','#ffefc7',3.2,.66);
      marker.position.set(x,1.32,z-r*.67);marker.rotation.y=Math.PI;scene.add(marker);
      for(const side of [-1,1])b.box(.1,1.53,.1,teak,x+side*1.33,-.05,z-r*.67+.05);
      for(let i=0;i<5;i++){
        const a=2.2+i*.27;
        b.sphere(.42+i*.04,i%2?0x758782:0x97a39c,x+Math.cos(a)*(r-1),.1,z+Math.sin(a)*(r-1),{seg:7,rings:4});
      }
      for(const s of [-1,1]){palm(b.push(x+s*2,-.04,z-r*.55),.84,s*.15);b.pop();}
    }
    for(const [x,z] of tables){
      b.cyl(.09,.24,.7,navy,x,-.03,z);
      b.cyl(.61,.61,.08,teak,x,.67,z,{seg:20});
      b.cyl(.029,.029,2.38,navy,x,0,z);
      for(let i=0;i<8;i++){
        const t=i*Math.PI/4;
        b.box(.13,.07,.18,gold,x+.46*Math.sin(t),.75,z+.46*Math.cos(t),{ry:t});
      }
      const canopy=new Builder();
      canopy.cyl(.12,1.32,.43,aqua,0,2.15,0,{seg:10});
      canopy.cyl(1.32,1.32,.075,ivory,0,2.09,0,{seg:10});
      const shade=canopy.mesh();shade.position.set(x,0,z);
      scene.add(shade);this.shades.push(shade);
      lights.halo(x,1.4,z,.98,0xffcd86,.78);
      for(const s of [-1,1]){
        b.box(.54,.4,.54,teak,x+s*.95,0,z,{r:.06});
        b.box(.56,.12,.56,ivory,x+s*.95,.39,z,{r:.05});
        b.box(.1,.53,.55,navy,x+s*1.19,.38,z,{r:.045});
        b.cyl(.19,.19,.03,ivory,x+s*.33,.76,z);
        b.cyl(.12,.15,.1,0xda753a,x+s*.33,.79,z);
      }
    }
    for(const z of [48,67,85,118,145,177]){palm(b.push(863,-.12,z),1);b.pop();}
    const sign=signMesh('AZURE MARINA','#16374b','#fff0ba',5.6,.94);
    sign.position.set(869,1.89,51.25);
    for(const x of [866.5,871.5])b.box(.13,2.27,.13,navy,x,0,51.14);
    scene.add(sign,lights.build());b.addSpatialMeshes(scene,32);
    const panel=this.panel;
    panel.className='motor-sales';panel.hidden=true;layer.append(panel);
    panel.onclick=()=>{
      const g=this.game;
      if(!g.input.enabled||g.player.unavailable)return;
      if(this.onIsland()){
        g.homeCars.returnIslandBoat();
        g.travel('marina');return;}
      if(g.save.home.built.yacht||g.room&&!g.room.host)return;
      if(!this.confirm){this.confirm=true;return;}
      if(!g.spend(yachtPrice)){bus.emit('toast',{text:'You need $7.5M for the yacht',kind:'blue'});return;}
      g.save.home.built.yacht=true;g.persist(true);g.audio.upgrade();bus.emit('change');
    };
  }
  private onIsland(){
    const p=this.game.player;
    return cays.some(([x,z,r])=>Math.hypot(x-p.x,z-p.z)<r+.1);
  }
  update(){
    const g=this.game,p=g.player;
    this.water.visible=p.x>710;
    if(this.water.visible)this.water.position.y=.004*Math.sin(performance.now()*.0018);
    for(const shade of this.shades){
      const d=Math.hypot(shade.position.x-p.x,shade.position.z-p.z);
      shade.visible=d>(shade.visible?2:2.45);
    }
    const island=this.onIsland();
    const show=!p.unavailable&&!p.sitting&&g.input.enabled&&(island||
      (!g.save.home.built.yacht&&(!g.room||g.room.host)&&Math.hypot(p.x-872,p.z-57)<2.4));
    this.panel.hidden=!show;
    if(!show){this.confirm=false;return;}
    this.panel.classList.toggle('marina-return',island);
    const text=island?'Return to marina':this.confirm?'Confirm yacht purchase · $7.5M':'Buy Azure yacht · $7.5M';
    if(this.panel.textContent!==text)this.panel.textContent=text;
  }
}
