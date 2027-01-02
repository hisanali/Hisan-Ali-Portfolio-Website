import {loose,roadKey,roadMaterial,shoulder,tower,distributionPole,wire,roadsideItem} from './roadside.js';
import {field} from '../../assets/mabela-fronts.js';
// Optional map survey. Exact plan geometry where available, approximate elevations.
// Static cells around the viewer share the main game's materials and weather.
import * as THREE from 'three';
import {Build,place} from '../build.js';
import {survey5,indexSurvey} from './ground.js';
const pitch=128;
const cell=x=>Math.floor(x/pitch);
const key=(x,z)=>x*1024+z;
const stucco=[0xe6d6bb,0xcab294,0xd5c7b1,0xe9e3d8,0xdac298,0xede2c8,0xc7beb1];

// 200 x 100 mm interlock. The material tile has eight courses on each axis.
function interlock(b,x0,x1,z0,z1,y,tint){
  b.flat('pave',x0,x1,z0,z1,y,tint,[[x0,z1],[x1,z1],[x1,z0],[x0,z0]].map(([x,z])=>[2*x,-4*z]));
}

function street(b,[w,[x,z],[X,Z],k,material,offset,paint]){
  const l=Math.hypot(X-x,Z-z);
  b.at(place(x,0,z,-Math.atan2(Z-z,X-x)));
  if(l<.01)return;
  const earth=loose(k,material),y=earth?.007:.023+w*.002;
  const a=-w*.45,e=l+w*.45;
  b.flat(roadKey(w,earth),a,e,-w,w,y,earth?0xd8d2cb:0xffffff,
    [[a+offset,-w],[e+offset,-w],[e+offset,w],[a+offset,w]]);
  if(w<4.5)shoulder(b,x,z,X,Z,w);
  if(earth)return;
  // Unstriped road past the Honda service frontage.
  if((w<4&&!paint)||((z+Z)/2>1116&&(z+Z)/2<1133&&(x+X)/2>1400&&(x+X)/2<1512))return;
  if(paint!==1)for(const d of [-w+.28,w-.28])b.flat('paint',0,l,d-.06,d+.06,y+.009,0xe4d8ae);
  for(let j=1-offset%9;j<l;j+=9)if(j+3>0)b.flat('paint',Math.max(0,j),Math.min(l,j+3),-.055,.055,y+.01,0xece6d5);
}

// The lettering is newly typeset. Public listings give names, not logo artwork.
let tyreUV;
const observed=new Map();
function lettering(world){
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=2048;c.height=2048;
  // Fit six columns into the same mobile texture allocation.
  const cols=6,virtualWidth=512*cols;
  g.scale(c.width/virtualWidth,1);

  let slot=0;
  for(const [pin,j,edge] of survey5.labels){
    const {style,height,signs}=field[pin],lot=survey5.buildings[j];
    observed.set(j+':'+edge,pin);
    if(height)lot[0]=height;
    const type=survey5.places[pin][3];
    const {start,end}=field[pin];
    let bay=0;
    for(const [name,ar,bg,ink,sub] of [...signs].reverse()){
      const x=slot%cols*512,y=Math.floor(slot++/cols)*64;
      g.fillStyle='#'+bg;g.fillRect(x,y,512,64);
      g.fillStyle='#'+ink;g.textAlign='center';g.textBaseline='middle';
      g.font='bold 38px Arial';
      const mid=y+(sub?23:32);
      if(style==='danube'){
        g.fillText('DANUBE',x+193,mid);
        g.fillStyle='#303336';g.fillText('HOME',x+348,mid);
      }else g.fillText(name.toUpperCase(),x+(ar?141:256),mid,ar?262:482);
      if(name==='AL SALAMA PHARMACY')g.fillStyle='#a33935';
      if(style==='toyota')g.fillStyle='#363636';
      if(ar)g.fillText(ar,x+394,mid,213);
      if(sub){
        if(style==='safa')g.fillStyle='#237649';
        if(style==='paints')g.fillStyle='#293677';
        g.font='bold 17px Arial';g.fillText(sub,x+256,y+52,482);
      }
      const sides=lot[4]??=new Map();
      const list=sides.get(edge)||[];
      const step=(end-start)/signs.length;
      let from=start+step*bay++,to=from+step;
      if(pin===362){
        // Local wall distance increases right to left. Leave the empty shutter.
        [from,to]=[[16,23],[27.5,31],[31,35]][bay-1];
      }
      list.push({name,type,style,from,to,uv:[[x+2,y+62],[x+510,y+62],[x+510,y+2],[x+2,y+2]].map(([u,v])=>[u/virtualWidth,1-v/c.height])});
      sides.set(edge,list);
    }
  }
  // A separate board for the tyre shop beside Honda, without a listing pin.
  const x=slot%cols*512,y=Math.floor(slot/cols)*64;
  g.fillStyle='#eda632';g.fillRect(x,y,512,64);
  g.fillStyle='#232734';g.font='italic bold 41px Arial';
  g.fillText('KAPSEN',x+142,y+32);g.fillText('كابسن',x+371,y+32);
  tyreUV=[[x+2,y+62],[x+510,y+62],[x+510,y+2],[x+2,y+2]].map(([u,v])=>[u/virtualWidth,1-v/c.height]);
  const map=new THREE.CanvasTexture(c);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  world.m.surveySign=new THREE.MeshStandardMaterial({map,roughness:.73});
}
// June 2024 dealership. The main glazing and the service door sit on
// separate parallel walls. The short return between them is clad too.
function dealership(b,l,h,i,signs){
  b.face('metal',0,l,.08,h,-.08,0xd9d8d3);
  for(let x=1.48;x<l;x+=1.48)b.face('metal',x,x+.018,.12,h,-.095,0x85868a);
  for(let y=1.4;y<h;y+=1.4)b.face('metal',0,l,y,y+.02,-.10,0x86878a);
  if(i===8)return;
  if(i===7){
    shutter(b,.75,l-.75,5.45);
    b.face('surveySign',.48,l-.48,5.62,6.77,-.14,0xffffff,signs[0].uv);
    return;
  }
  b.face('surveySign',.4,l-.4,5.75,7.65,-.16,0xffffff,signs[1].uv);
  b.box('metal',0,l,5.32,5.56,-1.52,0,0xbfc0bf);
  for(let k=0;k<12;k++){
    const a=l*k/12,e=l*(k+1)/12;
    b.pane(a,e,.15,5.32,-.18,0,k);
    b.face('metal',a,a+.075,.15,5.32,-.22,0xb2b6b7);
    b.face('metal',a,e,3.14,3.23,-.23,0xb5b8bc);
  }
  for(const x of [1,5,l-5,l-1]){
    b.cyl('metal',x,.12,-1.18,.22,.22,5.2,12,0xb7babe);
    b.cyl('metal',x,.12,-2.25,.043,.043,3.8,8,0x999998);
    b.face('wall',x,x+.65,.65,3.91,-2.26,0xbc2631);
  }
  b.flat('pave',-9,l+13,-10,0,.038,0xbeb2a0);
  for(const x of [l+3,l+11])b.cyl('metal',x,.04,-6,.055,.055,3.6,8,0x92252a);
  b.box('metal',l+2.8,l+11.2,2.5,4,-6.1,-5.9,0x952a2c);
  b.face('surveySign',l+3,l+11,2.55,3.95,-6.12,0xffffff,signs[1].uv);
  b.box('metal',-8,-5.7,.04,6.4,-6.3,-5.8,0xc7c8c7);
  b.face('surveySign',-7.99,-5.71,5.4,6.02,-6.32,0xffffff,signs[1].uv);
  for(let x=.1;x<l-.49;x+=.5)b.box('wall',x,x+.5,.038,.24,-9,-8.74,x%1<.5?0xf1eee4:0x373737);
  for(const x of [.8,9.6,l-9.6,l-.8]){
    b.cyl('wall',x,.038,-8.12,.31,.39,.632,12,0xe6e0ce);
    b.cyl('wall',x,.67,-8.12,.34,.34,.025,12,0x543b26);
    b.cyl('wall',x,.66,-8.12,.055,.04,.58,8,0x685037);
    for(let j=0;j<6;j++)b.geo('wall',new THREE.DodecahedronGeometry(.36),j%2?0x576d33:0x748343,
      place(x+.21*Math.cos(j),1.24+.09*Math.sin(j*4),-8.12+.21*Math.sin(j)));
  }
}
function serviceCentre(b,l,i,signs){
  const [parts,brand]=signs;
  b.face('wall',0,l,.05,6.5,-.03,0xeeeade);
  b.box('metal',0,l,4.46,6.51,-.42,0,0xc9cbcb);
  b.face('metal',0,l,4.48,4.58,-.44,0xb0292e);
  for(let x=.3;x<l;x+=1.5)b.face('metal',x,x+.02,4.62,6.5,-.43,0x898e90);
  b.face('surveySign',1,9,4.82,6.18,-.45,0xffffff,brand.uv);
  if(i===2){
    for(let x=11;x<l-5;x+=7)shutter(b,x,x+4.8,3.86);
    return;
  }
  for(let y=4.66;y<6.4;y+=.14)b.face('metal',10,15,y,y+.055,-.46,0x6e7173);
  b.face('surveySign',11,20,2.63,4.13,-.14,0xffffff,parts.uv);
  shutter(b,1,5.7,3.9);
  b.flat('pave',-27,l,-17,0,.038,0xc8bbab);
  b.box('metal',.25,6.5,3.7,3.83,-5.8,0,0xf6f4e9);
  for(const x of [.37,6.36])b.cyl('metal',x,.04,-5.6,.075,.075,3.7,10,0xece9db);
  b.box('wall',-27,-3,.02,2.56,-.26,0,0xf1ecdf);
  b.cyl('wall',-20,.04,-2,.15,.095,2.7,10,0x64442b);
  for(let k=0;k<18;k++){
    const r=1.25*Math.sin(k*1.9);
    b.geo('wall',new THREE.DodecahedronGeometry(.84,1),[0x657539,0x46582d,0x78873c][k%3],
      place(-20+r*Math.cos(k),2.68+.85*Math.cos(k*1.9),-2+r*Math.sin(k)));
  }
  for(const x of [-23,-15,-7,1,9]){
    b.cyl('metal',x,.04,-13,.085,.085,1.04,10,0x292623);
    for(const y of [.25,.72])b.cyl('metal',x,y,-13,.088,.088,.2,10,0xe3ac42);
  }
  b.box('wall',-26,-23,.03,.4,-10,-8.9,0x383832);
  b.box('metal',-25.7,-23.3,.4,6.7,-9.85,-9.3,0xb7bbbe);
  b.face('surveySign',-25.68,-23.32,5.4,6.05,-9.86,0xffffff,brand.uv);
}
function tyres(b,l){
  b.face('wall',0,l,.05,5.5,-.03,0xece7da);
  b.box('wall',0,l,3.7,5.5,-.46,0,0xeda632);
  b.face('surveySign',.2,l-.2,3.86,5.34,-.48,0xffffff,tyreUV);
  b.flat('pave',0,l,-7,0,.039,0xb9af9e);
  for(let x=.42;x<l-4;x+=5){
    b.face('wall',x,x+4.55,.08,3.7,-.12,0x272729);
    b.face('metal',x,x+.32,.06,3.7,-.18,0xeba932);
  }
  for(let j=0;j<10;j++)for(let k=0;k<3+j%4;k++){
    const u=j<6?1+j*.82:l-1-(j-6)*.84;
    b.cyl('wall',u,.04+k*.225,-1.5,.37,.37,.217,16,j>6?0x44678d:0x252629);
    b.cyl('wall',u,.255+k*.225,-1.5,.19,.19,.004,16,0x131419);
  }
}
function shutter(b,a,e,h){
  b.box('metal',a,e,.03,h,-.19,0,0x979897,'s');
  for(let y=.24;y<h;y+=.21)b.face('metal',a,e,y,y+.027,-.2,0x676867);
  b.face('metal',a,e,.03,.14,-.21,0x484848);
}
// In a continuous workshop block only the photographed bays get lettering.
function workshopRow(b,l,h,front){
  const high=front[0].style==='hyper',service=front[0].style==='service';
  const top=high?h-.4:service?5.65:Math.min(h-.16,4.32);
  const sill=high?top-2:service?3.92:top-1.43;
  b.flat('pave',0,l,-1.55,0,.044,0xc9bead);
  if(service)b.face('metal',0,l,.08,h,-.04,0x393b42);
  if(high){
    b.face('wall',0,l,.08,h,-.042,0xeae8df);
    b.face('wall',2,l-2,.11,sill,-.09,0x344969);
    for(let x=2;x<l-2;x+=1.46)b.face('metal',x,x+.05,.13,sill,-.14,0xa6a9ac);
    for(let y=1.4;y<sill;y+=1.45)b.face('metal',2,l-2,y,y+.05,-.14,0x929594);
    b.box('metal',6,l-6,3.56,4.08,-1.44,0,0xdad8cc);
    for(const x of [6,l-6.5])b.box('wall',x,x+.5,.05,3.6,-.74,0,0xeae6df);
    b.pane(6.55,l-6.55,.12,3.53,-.23,2,4,4);
  }
  let cursor=0;
  for(const {from,to,uv,style,name} of [...front].sort((a,b)=>a.from-b.from)){
    const a=from,e=Math.min(l,to);
    // Continue the row beyond the confirmed sign without inventing a tenant.
    if(!high&&a-cursor>3)plainBays(b,cursor,a);
    cursor=e;
    b.box('metal',a,e,sill,top,-.33,0,0xbdb8b0,'s');
    b.face('surveySign',a+.04,e-.04,sill+.035,top-.04,-.35,0xffffff,uv);
    if(high)continue;
    const paint=style==='paints',glass=(style==='shops'&&name!=='PREPARATION OF SWEETS'&&name!=='FRESH & FROZEN MEAT')||(style==='wash'&&name==='BARBER SHOP');
    const count=paint?4:Math.max(1,Math.round((e-a)/(glass?3.2:5)));
    for(let i=0;i<count;i++){
      const x=a+(e-a)*i/count,r=a+(e-a)*(i+1)/count;
      if(paint&&!i){
        b.face('metal',x,r,.05,1.88,-.18,0x243c9a);
        for(let t=x;t<r;t+=.16)b.face('metal',t,t+.022,.06,1.87,-.21,0x536cc3);
      }else if(glass){
        b.pane(x+.14,r-.12,.11,sill,-.1,2,i,name==='GROCERY STORE'?4:1);
        b.face('metal',(x+r)/2-.034,(x+r)/2+.034,.12,sill,-.16,0xc2bcb2);
        if(name==='AUTO CARE'){
          // White vinyl strips with small accessory decals framing the glass.
          for(const left of [x+.14,r-.51]){
            b.face('metal',left,left+.36,.16,sill-.06,-.19,0xeae8df);
            for(let j=0;j<10;j++)for(let k=0;k<2;k++){
              const u=left+.02+k*.17,v=.22+j*.25;
              b.face('metal',u,u+.14,v,v+.15,-.204,[0xa93d35,0x24282d,0x396080,0xeab94e][(j+k)%4]);
            }
          }
        }
      }else if(style==='roller'||paint||style==='tyreBay'||name==='PREPARATION OF SWEETS'||name==='FRESH & FROZEN MEAT'){
        shutter(b,x+.16,r-.16,sill);
      }else{
        b.face('wall',x,r,.04,sill,-.11,0x232328);
        b.face('metal',x,r,sill-.26,sill,-.16,0x898886);
        b.flat('stone',x,r,-1.55,0,.06,0x807970);
        for(let k=x+.34;k<r-.4;k+=1.1)b.face('metal',k,k+.64,sill-.55,sill-.49,-.13,0xdedccf);
      }
      b.box('wall',x,x+.16,.06,sill,-.24,0,paint?0xb4473e:service?0x9e9da0:0xdad2c7);
      if(style==='tyreBay')for(let j=0;j<4;j++)b.cyl('wall',x+.6,.05+j*.22,-.83,.38,.38,.21,16,0x28272a);
    }
  }
  if(!high&&l-cursor>3)plainBays(b,cursor,l);
}
function plainBays(b,a,e){
  const n=Math.max(1,Math.round((e-a)/5));
  for(let i=0;i<n;i++)shutter(b,a+(e-a)*i/n+.16,a+(e-a)*(i+1)/n-.16,2.76);
}
function motorGlass(b,l,h){
  b.face('wall',0,l,.09,h,-.05,0x263342);
  for(let x=0;x<l-.03;x+=1.5)b.face('metal',x,x+.035,.1,h,-.08,0x686f76);
  for(let y=1.5;y<h;y+=1.5)b.face('metal',0,l,y,y+.035,-.08,0x707378);
  b.box('stone',l*.31,l*.53,.08,6.7,-.31,0,0x9b968d);
  b.box('metal',l*.54,l*.65,3.3,h,-.27,0,0x3a3b3b);
  for(let y=3.4;y<h;y+=.14)b.face('metal',l*.54,l*.65,y,y+.035,-.3,0x909294);
  b.pane(l*.54,l*.65,.12,3.3,-.21,0,1);
  b.box('metal',l*.53,l*.66,3.1,3.31,-1.45,0,0xd5d4cc);
  b.flat('stone',0,l,-1.8,0,.08,0x97918a);
}
function shopfront(b,l,list,h){
  const width=l/list.length;
  for(const [n,{uv,name,type,style}] of list.entries()){
    // X runs from right to left on a street-facing wall.
    const a=n*width,e=a+width;
    const supermarket=name==='Al Marwa Hypermarket',gold=name==='Golden Ice';
    const trim=name==='New World'?0xb34935:gold?0x204588:0xd9d5c9;
    const ribbon=['danube','safa','redglass','motor','blue'].includes(style);
    const top=ribbon?h-.42:supermarket||gold?7.75:3.72;
    if(ribbon){
      const red=style==='redglass',motor=style==='motor';
      const accent=red||motor?0xb42822:0xdcdad4;
      b.face('wall',a,e,2.5,h,-.03,0xedece6);
      const rows=style==='danube'?3:motor?1:Math.max(1,Math.floor((top-3)/2.6));
      const pitch=(top-3.85)/rows;
      for(let j=0;j<rows;j++){
        const y=2.66+j*pitch;
        b.face('wall',a,e,y,y+pitch,-.09,0x29465c);
        b.box('metal',a,e,y+pitch-.36,y+pitch,-.22,0,accent,'s');
        for(let k=a;k<e-.07;k+=1.7)b.face('metal',k,k+.06,y,y+pitch,-.12,0x959fa1);
      }
      if(style==='danube'){
        const m=(a+e)/2;
        b.box('wall',m-6,m+6,.1,9,-.45,0,0xab2422,'s');
        b.face('wall',m-5.6,m+5.6,3.6,8.7,-.48,0x22232a);
        for(let t=m-4;t<m+4;t+=2){
          b.pane(t,t+2,.13,3.26,-.49,0,2);
          b.box('metal',t,t+.075,.13,3.26,-.58,-.46,0x9a9996);
          b.face('metal',t,t+2,1.32,1.41,-.59,0xc1c4c5);
        }
        b.box('metal',m-4,m+4,3.17,3.32,-1.7,0,0x34373b);
        for(let x=a+.2;x<e-.4;x+=4.2){
          if(Math.abs(x-m)<6.4)continue;
          b.box('wall',x,x+.27,.13,top-1.1,-.28,0,0xf2efe5,'s');
        }
        b.flat('stone',a,e,-6,0,.06,0x767371);
      }
    }
    b.box('wall',a,e,top-1.16,top,-.3,0,trim,'s');
    if(style==='danube'){
      const m=(a+e)/2;
      b.box('wall',a,e,top-2.25,top,-.34,0,0xf4f0e6,'s');
      b.face('surveySign',m-12,m+12,top-2.23,top-.02,-.36,0xffffff,uv);
    }else{
      b.face('surveySign',a+.05,e-.05,top-1.12,top-.04,-.31,0xffffff,uv);
      if(style==='motor')b.box('metal',a,e,top-1.25,top-1.16,-.32,0,0xbe3028);
    }
    b.flat('stone',a,e,-1.25,0,.1,0xbcafa1);
    const panes=Math.max(2,Math.round(width/2));
    for(let r=0;r<panes;r++){
      const left=a+width*r/panes,right=left+width/panes;
      const food=['restaurant','cafe','fast_food'].includes(type);
      b.pane(left+.05,right-.05,.12,2.62,-.08,2,n+r,food?1:supermarket?4:type==='clothes'?2:5);
      if(name==='New World'&&r<2)b.face('wall',left,right,.23,2.55,-.1,0xbba687);
      b.box('metal',left,left+.07,.11,2.65,-.15,0,0x625f59);
      b.face('metal',left,right,.1,.19,-.14,0x736a5f);
      if(r===Math.floor(panes/2))for(const t of [-.07,.07]){
        const m=(left+right)/2+t;
        b.box('metal',m-.018,m+.018,.96,1.63,-.24,-.1,0xb9b9b6);
      }
    }
    for(const t of [a,e-.26])b.box('wall',t,t+.26,.1,2.62,-.27,0,trim);
    if(style==='shutter'||style==='garage')shutter(b,a+.28,a+width*.67,2.57);
    if(style==='motor'){
      b.box('metal',a,a+.38,.1,top,-.38,0,0xbababe);
      if(n===1)shutter(b,a+.42,e-.32,4.5);
      for(let t=a+.4;t<e-1.5;t+=2.8){
        b.box('wall',t,t+1.4,.03,.21,-2,-1.8,0x262427);
        for(let d=.1;d<1.3;d+=.5)b.face('wall',t+d,t+d+.24,.04,.21,-2.01,0xeabc3d);
      }
    }
    if(style==='stripe'||name==='Domino’s'){
      b.flat('wall',a,e,-2.9,0,.115,0x49713c);
      for(let y=.15;y<2.5;y+=.32)b.face('wall',a,a+.26,y,y+.16,-.28,0x252629);
      if(width>3){
        b.box('metal',a+1,a+1.1,.11,.85,-1.9,-1.8,0x27272a);
        b.box('metal',a+.6,a+1.5,.8,.87,-2.2,-1.5,0x27272a);
      }
    }
    if(supermarket||gold){
      b.box('wall',a,e,2.67,3.24,-.54,0,supermarket?0x242225:0xd8d7ce);
      for(let t=a;t<e;t+=3)b.face('wall',t,t+.035,3.3,6.55,-.16,0x898e91);
    }
    if(name==='New World'){
      for(let t=a+.35;t<e;t+=2.04)b.box('wall',t,t+.13,.15,2.54,-.33,-.11,0xb55a42);
      b.box('wall',a+.16,a+2.1,.12,1.22,-.86,-.37,0x868e77);
    }
    if(name==='New World')b.flat('wall',a,e,-3.3,-1.25,.048,0x556f37);
  }
}

function block(b,[h,p,kind,seed,sides]){
  const color=sides?0xe8e4d9:stucco[seed%stucco.length],floors=Math.min(12,Math.max(1,Math.round(h/3.7)));
  const [,use,entrance,blocked]=survey5.elevations[seed];
  const store=!sides&&['retail','commercial'].includes(use);
  const shed=!sides&&['industrial','warehouse'].includes(use);
  const roof=p.map(([x,z])=>new THREE.Vector2(x,z));
  b.at(null);
  for(const [a,c,d] of THREE.ShapeUtils.triangulateShape(roof,[])){
    const top=i=>[p[i][0],h-.13,p[i][1]];
    b.quad('wall',top(a),top(d),top(c),top(c),0xbdb198);
  }
  for(let i=0;i<p.length;i++){
    const [x,z]=p[i],[X,Z]=p[(i+1)%p.length],l=Math.hypot(X-x,Z-z);
    if(l<.02)continue;
    b.at(place(x,0,z,-Math.atan2(Z-z,X-x)));
    b.face('wall',0,l,-.05,h,0,color);
    if(l<2.3||(h<3&&seed!==22211))continue;
    b.face('wall',0,l,h-.25,h,-.035,0xbda98e);
    b.face('wall',0,l,0,.36,-.022,0xa89985);
    const front=sides?.get(i),pin=observed.get(seed+':'+i);
    if(seed===6&&l>5){
      b.face('stone',0,l,.04,h,-.06,0xcdb181);
      for(let y=1;y+1.5<h;y+=3.6){
        b.face('wall',.3,l-.3,y,y+1.5,-.12,0x31444d);
        for(let t=1;t<l-.3;t+=1.35)b.face('metal',t,t+.06,y,y+1.5,-.15,0xc6c3b8);
      }
      continue;
    }
    if(!front&&[205,304,302,217,212,291,203,195,550].includes(pin)){
      const drive=pin===203;
      b.face('wall',0,l,.04,h,-.06,drive?0x333337:pin===302?0xbcbcba:color);
      if(drive){
        b.box('metal',0,l,h-.54,h,-.26,0,0xb12924);
        b.face('metal',0,.38,0,h,-.1,0xb12924);
      }
      if(pin===195||pin===550){
        for(let y=1;y+1.5<h;y+=3.6){
          b.face('wall',.3,l-.3,y,y+1.5,-.12,0x31444d);
          for(let t=1;t<l-.3;t+=1.35)b.face('metal',t,t+.06,y,y+1.5,-.15,0xc6c3b8);
        }
      }
      if(pin===302||pin===304||pin===205){
        for(let t=.35;t<l;t+=pin===205?.28:2)b.face('metal',t,t+.035,.14,h-.2,-.09,0x888681);
        if(pin!==205)shutter(b,.2,Math.min(l-.2,2.1),2.6);
        if(pin!==302)for(let t=2.4;t<l-1.4;t+=4)for(let k=0;k<6;k++)
          b.face('metal',t,t+1.35,h-1+k*.08,h-.95+k*.08,-.11,0x5b5852);
      }
      continue;
    }
    if(!front&&(pin===556||pin===467||pin===433)&&l>6){
      const trim=pin===433?0x3d6953:0xe6e1d9;
      b.box('wall',0,l,h-.35,h,-.17,0,trim);
      b.box('wall',0,l,0,1.92,-.62,-.44,0xede6d8);
      b.face('metal',.35,4.6,.02,1.95,-.65,0x272528);
      for(let u=.48;u<4.55;u+=.24)b.face('metal',u,u+.04,.12,1.86,-.67,0xc49c50);
      for(let y=.18;y<1.9;y+=.73)b.face('metal',.4,4.56,y,y+.045,-.68,0xd7b969);
    }
    if(blocked.includes(i)&&!(seed===441&&i===4))continue;
    if(seed===22211||seed===22110){
      b.face('wall',0,l,.02,h,-.08,0xece9dd);
      b.box('wall',0,l,h-.15,h,-.17,0,0xf2efe6);
      if(seed===22110&&i===0)b.face('wall',1,2.1,1,2.2,-.12,0x454541);
      continue;
    }
    if(seed===441&&i===4){
      b.face('wall',0,l,.05,5.5,-.03,0xeeeade);
      b.box('wall',0,10,3.7,5.5,-.46,0,0xeda632);
      b.face('surveySign',.2,9.8,3.86,5.34,-.48,0xffffff,tyreUV);
      continue;
    }
    if(seed===441&&i===3){tyres(b,l);continue}
    const honda=sides?.get(1);
    if(honda?.[0].style==='honda'&&(i===1||i===2)){
      serviceCentre(b,l,i,honda);
      continue;
    }
    const dealer=sides?.get(9);
    if(dealer?.[0].style==='toyota'&&i>=7){
      dealership(b,l,h,i,dealer);
      continue;
    }
    if(pin===222){motorGlass(b,l,h);continue}
    if(front&&Number.isFinite(front[0].from)){
      workshopRow(b,l,h,front);
      if(pin===230){
        // Al Qoot, also visible from 322 and 323. One shared entrance.
        b.flat('pave',0,l,-22,0,.04,0xc1b5a4);
        b.face('stone',0,l,4.32,h,-.08,0xe2cfaf);
        for(let j=0;j<9;j++){
          const x=j*l/9+.36,r=(j+1)*l/9-.36;
          b.face('dark',x,r,4.36,h-.78,-.12,0x70828b);
          b.face('metal',x,r,7.1,7.2,-.15,0xb2af9e);
          b.face('metal',(x+r)/2,(x+r)/2+.09,4.36,h-.78,-.15,0xb2af9e);
        }
        b.box('metal',l*.38,l*.62,3.63,4.32,-2.2,0,0xf6f3eb);
        b.face('surveySign',3,l-3,h-.1,h+2.45,-.18,0xffffff,front[0].uv);
        continue;
      }
      if(pin===0){
        b.flat('pave',0,l,-18,0,.04,0xbbae9d);
        b.box('stone',1,l-1,.05,.19,-5.6,0,0xccc2af);
        for(const x of [2,5,8,14,17,20]){
          b.cyl('metal',x,.19,-3,.06,.06,.81,8,0x19191a);
          b.box('wall',x-.62,x+.62,.98,1.06,-3.4,-2.6,0xe3d8bc);
        }
        for(const x of [1,l-1]){
          for(const z of [-5.6,-3.6,-1.6])b.box('metal',x,x+.08,.18,1.16,z,z+.08,0x262524);
          for(let y=.34;y<1.16;y+=.15)b.box('metal',x,x+.06,y,y+.06,-5.6,-1.55,0x252526);
        }
        b.cyl('metal',14,.2,-3,.04,.04,2.2,8,0x282625);
        b.cyl('wall',14,2.4,-3,.08,1.8,.52,8,0xefe7d6);
        continue;
      }
      if([139,137,473,551].includes(pin)){
        const depth=pin===473?7.35:pin===137?19:pin===551?14:12;
        interlock(b,0,l,-depth,0,.039,0xc4c2bf);
        if(pin!==139)for(let x=1;x<l;x+=2.85)b.flat('paint',x,x+.08,-7,-1.6,.052,0xeee9df);
        if(pin===473){
          for(let i=0;i<l;i++)b.box('wall',i,Math.min(i+1,l),.04,.16,-1.64,-1.48,i%2?0xe5ca73:0x282623);
          for(const x of [14,17]){
            b.box('metal',x-.18,x+.18,.05,.09,-4.4,-4.04,0x383536);
            b.cyl('wall',x,.09,-4.22,.15,.035,.58,10,0xd75b33);
            b.cyl('wall',x,.41,-4.22,.094,.079,.08,10,0xffffff);
          }
        }
      }
      if([879,4191,121,309,680,444,3703,302,356].includes(seed)){
        const depth=seed===302?4.1:seed===879?5:7.4;
        b.flat('pave',0,l,-depth,0,.04,0xc7bdac);
        if(seed===879)for(let u=1;u<l;u+=3.05)b.flat('paint',u,u+.065,-depth,-1.6,.047,0xf1c949);
      }
      if(seed===121&&i===0){
        // Coffee terrace, open in the middle towards the service lane.
        b.flat('stone',.65,6.7,-7,-1.65,.065,0x608040);
        for(const x of [.65,6.6])b.box('wall',x,x+.11,.06,.92,-7,-1.65,0x465e31);
        for(const x of [.65,4.68]){
          b.box('wall',x,x+2,.06,.92,-7,-6.89,0x465e31);
          b.box('metal',x+.45,x+1.65,.76,.84,-4.5,-3.7,0x4c3527);
          b.cyl('metal',x+1.05,.065,-4.1,.07,.07,.7,8,0x333431);
        }
      }
      if(seed===4191){
        const main=front.find(f=>f.name==='AL SALAMA POLYCLINIC');
        b.face('wall',0,l,3.1,h,-.37,0xedece7);
        b.face('dark',.35,l-.35,4.22,h-.35,-.39,0x53758b);
        for(let u=1;u<l;u+=3.1)b.box('wall',u,u+.35,4.2,h,-.46,-.39,0xe2dcd8);
        b.face('surveySign',0,l,5.45,7.15,-.51,0xffffff,main.uv);
        b.face('surveySign',.18,7.6,3.1,4.2,-.48,0xffffff,front[0].uv);
        b.box('metal',8.5,13.8,3,3.32,-1.3,0,0xe1e4df);
        continue;
      }
      if(seed===879&&i===4){
        b.face('dark',0,l,4.33,h,-.055,0x305788);
        for(let u=0;u<l;u+=1.4){
          const major=Math.round(u/1.4)%4===0;
          b.box('metal',u,Math.min(l,u+(major?.32:.048)),4.33,h,-.15,-.06,major?0xe0ddce:0x202f42);
        }
        for(let y=5.9;y<h;y+=1.65)b.face('metal',0,l,y,y+.05,-.11,0x1d3047);
        continue;
      }
      if(seed===3571){
        // Repeated pointed openings and balustrade above the open workshops.
        b.face('wall',0,l,4.32,h,-.05,0xe8d8b8);
        const w=l/21;
        for(let i=0;i<21;i++){
          const x=i*w+.14,r=(i+1)*w-.14,m=(x+r)/2;
          b.face('wall',x,r,4.54,6.25,-.12,0x534a3e);
          b.quad('wall',[x,6.25,-.12],[m,7.1,-.12],[r,6.25,-.12],[x,6.25,-.12],0x534a3e);
          for(let u=x;u<r;u+=.24)b.box('wall',u,u+.07,4.5,5.38,-.24,-.14,0xf6edd6);
          b.box('wall',x,r,5.34,5.44,-.28,-.12,0xf6edd6);
        }
        continue;
      }
      if(['hyper','service'].includes(front[0].style)||h<6)continue;
    }else if(front){
      shopfront(b,l,front,h);
      if(['motor','danube','redglass','safa','blue'].includes(front[0].style))continue;
    }
    if(shed){
      b.face('wall',0,l,h-.5,h,-.04,0x797e82);
      for(let t=.2;t<l-.1;t+=3.6){
        b.face('metal',t,t+.085,.35,h-.5,-.04,0xa69d90);
        if(h>4&&t+2<l)b.face('metal',t+.3,t+2,h-1.3,h-.68,-.05,0x514f46);
      }
      if(i===entrance&&l>3)shutter(b,l*.5-Math.min(3,l*.41),l*.5+Math.min(3,l*.41),Math.min(4.4,h-1.35));
      continue;
    }
    if(h===8.4&&sides&&!front&&dealer?.[0].style!=='toyota'){
      b.box('wall',0,l,3.54,h-.3,-.42,0,0xd7d5ce,'s');
      for(let u=.12;u<l;u+=2.5)b.face('wall',u,u+.038,3.55,h-.32,-.44,0x989998);
      for(let y=4;y<h-.3;y+=1.44)b.face('wall',0,l,y,y+.035,-.45,0x999c9f);
      continue;
    }
    if(l>6&&h>5){
      b.box('wall',0,l,h-.31,h-.16,-.17,.03,seed%2?0xc5ac87:0xe7dbc5,'s');
      if(seed%3===1)b.face('wall',0,l,h-.58,h-.53,-.045,0xb19373);
    }
    const columns=Math.min(16,Math.max(1,Math.floor(l/3.7))),span=l/columns;
    for(let j=0;j<columns;j++){
      const m=(j+.5)*span;
      for(let f=0;f<floors;f++){
        const y=f*(h-.4)/floors;
        if(!f&&front)continue;
        if(front&&h===8.4){
          b.pane(m-span*.44,m+span*.44,3.5,6.42,-.07,0,j);
          continue;
        }
        if(!f&&i===entrance&&store){
          const a=m-span*.46,e=m+span*.46;
          b.pane(a,e,.13,2.48,-.05,2,seed+j);
          b.face('wall',a,e,2.52,Math.min(3.26,h-.2),-.06,0x424546);
          for(const t of [a,m,e])b.face('wall',t-.04,t+.04,.08,2.5,-.075,0x93908a);
        }else if(i===entrance&&!f&&j===Math.floor(columns/2)){
          b.box('wall',m-1.04,m+1.04,2.56,2.75,-.63,0,0xe4d5bc,'s');
          for(const t of [m-.94,m+.82])b.box('wall',t,t+.12,.02,2.56,-.19,0,0xc2aa89,'s');
          b.face('wall',m-.83,m+.83,.02,2.59,-.045,0xb09a79);
          b.face('wall',m-.68,m+.68,.04,2.43,-.065,0x574638);
          b.face('wall',m-.018,m+.018,.06,2.4,-.075,0xa49063);
        }else{
          const a=m-.67,e=m+.67;
          if(seed%4===0&&span>3.4)b.face('wall',a-.28,e+.28,y+.41,y+2.74,-.023,0xd2b996);
          b.box('wall',a-.13,e+.13,y+.82,y+.94,-.18,0,0xddceb2,'s');
          b.face('wall',a-.1,e+.1,y+.87,y+2.46,-.035,0xb7a48c);
          if(h===15.6&&sides){
            b.face('wall',a,e,y+.96,y+2.36,-.052,0x46705a);
            b.face('wall',a,e,y+1.96,y+2,-.066,0xf6f0dd);
          }else b.pane(a,e,y+.96,y+2.36,-.052,0,seed+j+f);
          b.face('wall',m-.025,m+.025,y+.96,y+2.36,-.069,0xc1b9ae);
        }
      }
    }
  }
}

const surfaces={grass:[.013,0x859457],park:[.009,0xb5ad74],pitch:[.016,0x819052],parking:[.011,0xb5ada1]};
function outdoor(b,[k,p]){
  if(surfaces[k]){
    const [y,color]=surfaces[k];
    const [a,c,d]=p.map(([x,z])=>[x,y,z]);
    b.at(null);
    b.quad(k==='parking'?'pave':'wall',a,d,c,c,color,k==='parking'?[a,d,c,c].map(([x,,z])=>[2*x,-4*z]):undefined);
    return;
  }
  const [[x,z],[X,Z]]=p,l=Math.hypot(X-x,Z-z);
  if(l<.05)return;
  b.at(place(x,0,z,-Math.atan2(Z-z,X-x)));
  if(k==='footway'){
    b.flat('pave',0,l,-.82,.82,.021,0xc2b5a0);
  }else if(k==='wall'){
    b.box('wall',0,l,0,1.96,-.1,.1,0xd5c4aa,'b');
    b.box('wall',0,l,1.96,2.06,-.145,.145,0xb49a7f,'b');
    for(let t=.08;t<l-.1;t+=4.5)b.box('wall',t-.08,t+.08,0,2.12,-.13,.13,0xe2d0b7,'b');
  }else{
    const gate=k==='gate',h=gate?1.97:1.65;
    for(const t of [0,l])b.box('metal',t-.07,t+.07,0,h+.09,-.07,.07,0x524e45);
    for(const y of [.16,h-.12])b.box('metal',0,l,y,y+.07,-.046,.046,0x454840);
    if(gate){
      b.box('metal',0,l,.04,h,-.026,.026,0x433e39);
      for(let t=.09;t<l;t+=.23)b.box('metal',t,t+.046,.08,h,-.065,.065,0x846c48);
    }else for(let t=.1;t<l;t+=.34)b.box('metal',t,t+.03,.12,h,-.025,.025,0x555a56);
  }
}

export class SurveyStream{
  constructor(W,tier){
    this.world=W;
    this.range=tier?500:335;
    this.tiles=new Map();
    this.active=new Map();
    const tile=(x,z)=>{
      const a=cell(x),c=cell(z),id=key(a,c);
      if(!this.tiles.has(id))this.tiles.set(id,{id,x:(a+.5)*pitch,z:(c+.5)*pitch,roads:[],lots:[],outdoor:[],utilities:[]});
      return this.tiles.get(id);
    };
    lettering(W);
    survey5.buildings.forEach((lot,i)=>{
      const [h,p]=lot;
      const area=Math.abs(p.reduce((v,[x,z],j)=>{const [a,b]=p[(j+1)%p.length];return v+x*b-z*a;},0))/2;
      lot[0]=i===441?5.5:i===22211?2.56:i===22110?3.4:h>1?Math.min(h,100):({2783:8.4,115:4.6,546:5.7})[i]||survey5.elevations[i][0]||(area<90?4.1:area>780?8.6:7.55);
      lot[3]=i;
      tile(...p[0]).lots.push(lot);
    });
    const {towers=[],spans=[],items=[]}=survey5.utility||{};
    for(const line of survey5.utility?.localLines||[]){
      line.forEach(([x,z],i)=>tile(x,z).utilities.push([distributionPole,[[x,z],line[i+1]]]));
    }
    for(const p of towers)tile(...p).utilities.push([tower,p]);
    for(const item of items)tile(item[1],item[2]).utilities.push([roadsideItem,item]);
    for(const [a,c] of spans){
      const dx=c[0]-a[0],dz=c[1]-a[1],n=Math.ceil(Math.hypot(dx,dz)/80);
      for(let i=0;i<n;i++){
        const f=(i+.5)/n;
        tile(a[0]+dx*f,a[1]+dz*f).utilities.push([wire,[a,c,i/n,(i+1)/n]]);
      }
    }
    // First vertex identifies the observed way even if the export is reordered.
    // 1 = dashed centre only, 2 = centre and yellow edge lines.
    const markings=new Map([['-3573.9,1921.9',2],['-3170.2,2557.1',2],
      ['-2661.8,-4204.1',2],['-3722.9,1367.5',1],['459.1,4250.6',1]]);
    for(const [w,p,k,material] of survey5.roads){
      const paint=markings.get(p[0].join(','));
      roadMaterial(W,w,loose(k,material));
      let offset=0;
      for(let j=1;j<p.length;j++){
      const [x,z]=p[j-1],[X,Z]=p[j],n=Math.ceil(Math.hypot(X-x,Z-z)/80);
      const pt=t=>[x+(X-x)*t/n,z+(Z-z)*t/n];
      const length=Math.hypot(X-x,Z-z);
      for(let i=0;i<n;i++)tile(...pt(i+.5)).roads.push([w,pt(i),pt(i+1),k,material,offset+length*i/n,paint]);
      offset+=length;
      }
    }
    for(const [k,p] of survey5.outdoors){
      if(surfaces[k])tile(...p[0]).outdoor.push([k,p]);
      else for(let j=1;j<p.length;j++)tile(...p[j]).outdoor.push([k,[p[j-1],p[j]]]);
    }
    indexSurvey();
  }
  update(x,z){
    if(!this.last||Math.hypot(x-this.last[0],z-this.last[1])>24){
      this.last=[x,z];
      const d=t=>Math.hypot(t.x-x,t.z-z);
      for(const [t,g] of this.active)if(d(t)>this.range+185){
        g.removeFromParent();
        for(const m of g.children)m.geometry.dispose();
        this.active.delete(t);
      }
      const n=Math.ceil(this.range/pitch)+1;
      this.queue=[];
      for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
        const t=this.tiles.get(key(cell(x)+i,cell(z)+j));
        if(t&&!this.active.has(t)&&d(t)<this.range+90)this.queue.push(t);
      }
      this.queue.sort((a,b)=>d(b)-d(a));
    }
    const t=this.queue.pop();
    if(!t)return false;
    const b=new Build(),g=new THREE.Group();
    if(t.id===key(cell(1459),cell(2553))){
      b.flat('pave',1446,1476,2552.8,2561.4,.038,0xcfc1ad);
      for(let x=1448;x<1475;x+=2.86)b.flat('paint',x,x+.064,2556,2560.9,.049,0xe4dcc2);
    }
    for(const road of t.roads)street(b,road);
    for(const [make,args] of t.utilities)make(b,args);
    for(const item of t.outdoor)outdoor(b,item);
    for(const lot of t.lots)block(b,lot);
    b.done(g,this.world.m);
    this.world.town.add(g);
    this.active.set(t,g);
    return true;
  }
}
