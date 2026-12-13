import {lightWorkSurface} from '../gfx/night';
import * as THREE from 'three';
import { signMesh } from '../gfx/labels';
import { Builder, MAT } from '../gfx/builder';
import type { Site } from './site';

export const levels=[0,5.4,9.6];
export const foot=1.45, landing=5.05, middle=3.9;

function stairs(rise:number,accent:number){
  const b=new Builder(), count=Math.ceil(rise/.28), tread=(landing-foot)/count;
  for(let i=0;i<count;i++){
    const z=-foot-(i+.5)*tread, y=(i+1)*rise/count;
    b.box(1.28,.31,tread,0x82553e,0,y-.34,z);
    b.box(1.32,.045,tread+.012,0xe9bc85,0,y-.045,z);
    for(const s of [-1,1]){
      if(i%3===0) b.box(.046,.78,.046,accent,s*.63,y,z);
      b.box(.075,.076,tread*2,accent,s*.63,y+.73,z,{rx:Math.atan2(rise,landing-foot)});
    }
  }
  b.box(1.32,.045,.38,accent,0,.008,-foot+.2);
  for(const s of [-1,1]) b.box(.4,.015,.065,0xffedb2,s*.14,.054,-foot+.2,{ry:-s*.55});
  return b.mesh(MAT.solid,true);
}

export class ShopBuilding {
  group=new THREE.Group();
  shell:THREE.Mesh;
  balcony:THREE.Mesh;
  private lit:THREE.Mesh;
  private people:THREE.Mesh;
  private glassLight=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false});
  sign:THREE.Mesh;
  flights:THREE.Mesh[]=[];
  footprint:import('./nav').AABB;
  front:number;
  dir:number;
  center:number;
  side:number;
  scale:number;
  constructor(public site:Site,public count:number,public width=site.width,public style=site.save.style,public layout=site.obstacles){
    this.front=site.toWorld({x:site.x0,z:0}).z;
    this.dir=site.south?1:-1;
    this.center=site.x0+site.def.shell.w/2;
    this.scale=Math.min(1,(site.def.shell.w-.4)/8);
    // Fit the stairs against a free side wall, keeping the entrance aisle, pads
    // and working equipment clear. The entire upper room follows the stairwell.
    const obstacles=site.worldObstacles;
    const doorX=site.doorFront().x;
    const pads=site.pads.map(p=>site.toWorld(p));
    this.side=-1;
    let best=Infinity;
    for(const side of [-1,1]){
      for(let inset=0;inset<=(width-8*this.scale)+.01;inset+=.25){
        const center=site.x0+width/2+side*(width/2-4*this.scale-inset);
        const x=center+side*2.95*this.scale;
        let cost=inset+Math.abs(x-doorX)*.08+Math.max(0,Math.abs(x-doorX)-7)*2;
        if(Math.abs(doorX-x)<1.6)cost+=50;
        for(const o of obstacles){
          const a=(o.z0-this.front)*this.dir,b=(o.z1-this.front)*this.dir;
          if(Math.max(a,b)<.42||Math.min(a,b)>landing+.15)continue;
          if(o.x0<x+.7&&o.x1>x-.7)cost+=Math.min(a,b)<2?100:20;
          if(Math.min(a,b)<1.45 && o.x1>Math.min(x,doorX) && o.x0<Math.max(x,doorX))cost+=180;
        }
        for(const pad of pads)if(Math.abs(pad.x-x)<1.5&&this.depth(pad.z)<landing+1)cost+=30;
        if(cost<best){best=cost;this.center=center;this.side=side;}
      }
    }
    this.footprint={x0:this.x(0)-.64,x1:this.x(0)+.64,
      z0:Math.min(this.front+this.dir*foot,this.front+this.dir*landing),
      z1:Math.max(this.front+this.dir*foot,this.front+this.dir*landing)};
    site.stairRoute(this.footprint);
    const b=new Builder(), t=site.theme, depth=site.depth;
    const accent=t.wallTrim, cream=0xffedce;
    const cx=site.x0+width/2-this.center;
    // Full-width cornice ties the new storey into the existing ground floor.
    b.box(width,.38,depth,accent,cx,5.02,-depth/2);
    b.box(width+.16,.16,depth+.2,cream,cx,5.24,-depth/2);
    for(const s of [-1,1]){
      const edge=cx+s*(width/2-.17);
      for(const z of [-.22,-depth+.22]) b.box(.34,5.05,.34,accent,edge,0,z);
      b.box(.26,3.9,depth,t.wall,edge,5.4,-depth/2);
    }
    b.box(width,3.86,depth-.16,t.wall,cx,5.4,-depth/2);
    const lights=new Builder(),figures=new Builder();
    const bays=Math.max(3,Math.floor(width/2.6)), pitch=width/bays;
    for(let i=0;i<bays;i++){
      const x=cx-width/2+(i+.5)*pitch;
      for(const face of [1,-1]){
        const z=face===1?0:-depth;
        if(face===1 && Math.abs(x)<pitch*.52)continue;
        if((i+site.x0)%3!==1){
          lights.box(pitch-.67,2.15,.015,i%2?0xffd38b:0xffecb7,x,6.14,z+face*.155);
          if(i%2===0){
            const px=x-pitch*.17;
            figures.sphere(.155,0x453544,px,7.18,z+face*.18,{seg:8,sz:.05});
            figures.cyl(.19,.235,.71,0x4a3947,px,6.32,z+face*.18,{seg:8,sz:.05});
            figures.box(.38,.10,.015,0x483645,px+.2,6.77,z+face*.18,{rz:.45});
          }
        }
        b.box(pitch-.42,2.46,.18,accent,x,5.98,z);
        b.box(pitch-.62,2.23,.06,0x365765,x,6.1,z+face*.11);
        b.box(pitch-.68,.63,.045,0x7499a6,x,7.61,z+face*.16);
        b.box(.08,2.28,.055,cream,x,6.08,z+face*.2);
        b.box(pitch-.52,.08,.055,cream,x,7.54,z+face*.2);
        b.box(pitch-.23,.17,.5,cream,x,5.87,z);
      }
      if(i%2===0 && Math.abs(x)>pitch*.52){
        b.box(pitch-.72,.32,.36,t.accent,x,5.98,.26);
        for(let j=-1;j<=1;j++) b.sphere(.26,0x427e53,x+j*.38,6.33,.28,{seg:6});
      }
    }
    // Sliding balcony doors behind a timber deck, open when the room is cut away.
    b.box(2.2,2.82,.12,accent,0,5.39,.01);
    for(const side of [-1,1]){
      b.box(.91,2.56,.07,0x476473,side*.51,5.48,.12);
      lights.box(.86,2.45,.022,0xffdf98,side*.51,5.52,.17);
    }
    const deck=new Builder();
    deck.box(3.84,.22,2.24,cream,0,5.15,.73);
    for(let i=0;i<16;i++)deck.box(.233,.05,2.25,i%2?0xb88158:0xbf9064,(i-7.5)*.24,5.35,.73);
    for(let i=-6;i<=6;i++)deck.box(.042,.92,.042,accent,i*.31,5.4,1.79);
    deck.box(3.83,.075,.095,accent,0,6.28,1.79);
    for(const side of [-1,1]){
      for(let i=0;i<5;i++)deck.box(.05,.9,.05,accent,side*1.86,5.4,.1+i*.34);
      deck.box(.09,.075,1.85,accent,side*1.86,6.28,.9);
      deck.box(.43,.45,.62,cream,side*1.5,5.4,1.37);
      for(let i=-1;i<=1;i++)deck.sphere(.22,0x387054,side*1.5,5.91,1.37+i*.18,{seg:7});
    }
    const spots=new Builder();
    for(const side of [-1,1]){
      deck.box(.17,.21,.17,accent,side*1.79,6.3,1.79);
      spots.box(.14,.15,.14,0xffda91,side*1.79,6.51,1.79);
      deck.box(.2,.045,.2,accent,side*1.79,6.66,1.79);
    }
    this.balcony=deck.mesh(MAT.solid,true);
    this.balcony.add(spots.mesh(MAT.glow,false));
    this.group.add(this.balcony);
    this.lit=lights.mesh(this.glassLight,false);
    this.people=figures.mesh(MAT.glow,false);
    lightWorkSurface(this.balcony,0,7.3,.8,5.4);
    b.box(width+.3,.34,depth+.26,accent,cx,9.26,-depth/2);
    b.box(width+.36,.12,depth+.32,cream,cx,9.59,-depth/2);
    if(count===2){
      b.box(width-.2,.08,depth-.2,0x82aa66,cx,9.71,-depth/2);
      for(const z of [-.26,-depth+.26]){
        b.box(width,.09,.11,accent,cx,10.65,z);
        for(let i=0;i<=bays*2;i++) b.box(.06,.94,.06,accent,cx-width/2+.15+i*(width-.3)/(bays*2),9.71,z);
      }
      for(const s of [-1,1]){
        const x=cx+s*(width/2-.96);
        b.box(.82,.63,depth-1.36,cream,x,9.77,-depth/2);
        for(let j=1;j<depth-1;j++) b.sphere(.56,j%2?0x588d49:0x397046,x,10.49,-j-.4,{seg:7});
      }
      b.cyl(.91,1.08,.4,cream,cx,9.8,-depth*.62);
      b.cyl(.82,.82,.04,0x49b4c5,cx,10.21,-depth*.62);
      b.cyl(.17,.3,.72,accent,cx,10.24,-depth*.62);
      b.cyl(.52,.18,.2,cream,cx,10.95,-depth*.62);
      for(const side of [-1,1]){
        b.box(.7,.48,2.1,0x92643a,cx+side*1.42,9.8,-3.5,{r:.07});
        b.box(.15,.5,2.1,0xbf8861,cx+side*1.74,10.24,-3.5);
      }
      for(const x of [-2,2]) for(const z of [-2,-5]) b.box(.16,2.45,.16,0x91583e,cx+x,9.79,z);
      for(let j=-4;j<=4;j++) b.box(.29,.16,3.64,0xbb8056,cx+j*.54,12.22,-3.5);
    }
    const door=site.doorFront().x-this.center;
    // Glazed ground-floor bays flank the real walk-through opening.
    for(const [left,right] of [[cx-width/2+.22,door-1.22],[door+1.22,cx+width/2-.22]]){
      const span=right-left;
      if(span<.5)continue;
      const panes=Math.ceil(span/2.35);
      for(let i=0;i<panes;i++){
        const x=left+(i+.5)*span/panes;
        b.box(span/panes-.025,.46,.15,accent,x,.04,-.13);
        b.box(.1,4.45,.14,accent,x-span/panes/2,.12,-.12);
        b.box(span/panes-.11,2.23,.075,0x426476,x,.51,-.14);
        b.box(span/panes-.11,1.06,.075,0x7496a0,x,2.84,-.14);
        b.box(span/panes,.10,.16,cream,x,2.74,-.12);
        b.box(span/panes,.95,.14,t.wall,x,3.9,-.12);
      }
    }
    for(const s of [-1,1]) b.box(.14,4.69,.16,accent,door+s*1.19,.04,-.12);
    const free=Math.abs(cx)+width/2-2.4;
    const rail=free<4.2;
    const signWidth=rail?3.68:Math.min(7,free-.25);
    const signX=rail?0:(cx<0?-1:1)*Math.max(Math.abs(cx),2.18+signWidth*.5);
    const signZ=rail?1.96:.14,signY=rail?5.65:4.58;
    b.box(signWidth+.25,1.04,.26,cream,signX,signY-.52,signZ,{r:.1});
    this.sign=signMesh(t.sign,t.signBg,t.signFg,signWidth,.95);
    this.sign.position.set(signX,signY,signZ+.15);
    if(site.south)this.sign.rotation.y=Math.PI;
    this.shell=b.mesh(MAT.solid,true);
    this.shell.add(this.sign,this.lit,this.people);
    this.group.add(this.shell);
    this.group.position.set(this.center,0,this.front);
    this.group.scale.z=-this.dir;
    for(let i=0;i<count;i++){
      const mesh=stairs(levels[i+1]-levels[i],accent);
      mesh.position.set(this.x(i)-this.center,levels[i],0);
      mesh.scale.x=this.scale;
      this.group.add(mesh);
      this.flights.push(mesh);
    }
  }
  x(i:number){return this.center+(i?-1:1)*this.side*2.95*this.scale;}
  depth(z:number){return (z-this.front)*this.dir;}
  light(night:number,time:number){
    this.glassLight.opacity=THREE.MathUtils.smoothstep(night,.12,.87)*.94;
    this.lit.visible=this.glassLight.opacity>.015;
    this.people.visible=this.glassLight.opacity>.35;
    this.people.position.x=.135*Math.sin(time*.83+this.site.x0);
  }
  dispose(){
    this.glassLight.dispose();
    this.lit.geometry.dispose();
    this.people.geometry.dispose();
    this.balcony.geometry.dispose();
    (this.balcony.children[0] as THREE.Mesh).geometry.dispose();
    this.site.stairRoute();
    this.group.removeFromParent();
    this.sign.geometry.dispose();
    const mat=this.sign.material as THREE.MeshBasicMaterial;
    mat.map?.dispose();
    mat.dispose();
    for(const m of [this.shell,...this.flights])m.geometry.dispose();
  }
}
