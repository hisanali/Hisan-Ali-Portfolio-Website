import {Builder,shade} from './builder';
import {shopSign,SIGN_ASPECT} from './shop-signs';
import type {Site} from '../world/site';

// Local +z faces the pavement. Keep the glazing behind the door tracks and
// build one continuous frame around all real service openings.
export function storefront(b:Builder,light:Builder,panes:Builder,site:Site,cx:number,upper:boolean){
  const {id,shell}=site.def,t=site.theme,width=site.width;
  const classic=['hotel','fashion','mall','books','furniture'].includes(id);
  const show=['cinema','arcade'].includes(id);
  const modern=['electronics','gym','factory','warehouse','airport','carwash','petrol'].includes(id);
  const timber=['coffee','bakery','noodles','pizza'].includes(id);
  const frame=classic?0x383334:show?0x302339:modern?0x23313d:timber?0x563522:shade(t.wallTrim,-.38);
  const trim=modern?0xb6cad1:classic||show?0xd6ac67:timber?0xcf935e:0xffe5c0;
  const stone=classic?0xeadbc4:modern?0x8697a2:show?0x57425d:0xc7ac88;
  const glass=modern?0x305369:classic?0x374b50:show?0x303247:0x365558;
  const door=site.doorFront().x-site.x0-width/2+cx;
  const center=site.x0+width/2;
  const local=(a:number)=>site.toWorld({x:site.x0+a,z:0}).x-center+cx;
  const openings=[shell.door,...(shell.frontWindows??[])].map(([a,c])=>[local(a),local(c)].sort((a,c)=>a-c)).sort((a,c)=>a[0]-c[0]);
  const left=cx-width/2,right=cx+width/2;
  const free=!!shell.forecourt||!!site.def.departures;
  const signW=Math.min(upper?4.65:5.25,width*.59);
  const sx=Math.max(left+signW/2+.18,Math.min(right-signW/2-.18,door));
  const sy=upper?3.19:3.36;
  b.box(width,.74,.36,frame,cx,2.715,.01);
  b.box(width+.06,.085,.5,trim,cx,2.685,.06);
  b.box(width+.12,.105,.57,stone,cx,3.44,.035);
  for(const side of [-1,1]){
    const a=side<0?left:sx+signW*.5, c=side<0?sx-signW*.5:right;
    const n=Math.floor((c-a)/.24);
    if(modern||show){
      for(const y of [2.86,3.27])if(c-a>.32)b.box(c-a-.26,.04,.055,trim,(a+c)/2,y,.221);
    }else for(let i=1;i<n;i++)b.box(classic?.055:.085,.58,.075,classic?trim:shade(frame,.15),a+i*(c-a)/n,2.79,.218);
    // Stand-off rails hold the enamel casing clear of the fluted frieze.
    b.box(.18,.48,.33,frame,sx+side*signW*.29,sy-.24,.34);
  }
  let edge=left+.2;
  for(const [end,next] of [...openings,[right-.2,right]]){
    const start=edge,span=end-start;
    edge=Math.max(next,edge);
    if(span<.45||(!upper&&free))continue;
    const count=Math.max(1,Math.round(span/(modern?2.55:1.91))),w=span/count;
    if(upper||!site.south){
      b.box(span,.53,.18,frame,start+span/2,.05,-.19);
      for(let i=0;i<count;i++){
        const x=start+w*(i+.5);
        panes.box(w-.025,2.16,.028,modern?0x91bdd4:0xc0dad4,x,.56,-.14);
        b.box(w-.09,.46,.04,shade(glass,.19),x,2.17,-.075);
        b.box(w-.05,.056,.12,trim,x,2.09,-.03);
        // Reflected sky is clipped to each pane.
        panes.fin([[-w*.45,.72],[w*.45,1.39],[w*.45,1.61],[-w*.45,.94]],.012,0xf6ffff,x,0,-.088);
        if(timber||classic){
          // A curved spandrel above each display, inset between the mullions.
          const arch:[number,number][]=[[-w*.47,2.65],[-w*.47,2.16]];
          for(let j=1;j<=10;j++)arch.push([-w*.47*Math.cos(j*Math.PI/10),2.16+.39*Math.sin(j*Math.PI/10)]);
          arch.push([w*.47,2.65]);
          b.fin(arch,.09,frame,x,0,.067);
          b.box(.105,.15,.12,trim,x,2.51,.092);
        }
        if(i)b.box(.075,2.22,.2,frame,x-w/2,.51,.012);
        if(classic||timber)b.box(.044,1.58,.088,trim,x,.53,-.006);
      }
    }
    if(modern && span>2.5){
      for(const side of [-1,1])for(let i=0;i<3;i++)
        b.box(.052,2.15,.32,stone,(start+end)/2+side*(span/2-.32-i*.14),.54,.115,{ry:side*.31});
    }
    b.box(span,.105,.26,stone,start+span/2,.49,.122);
    for(const x of [start+.09,end-.09]){
      b.box(.175,2.63,.25,frame,x,.05,.105);
      b.box(.065,2.12,.06,trim,x,.38,.248);
      b.box(.193,.31,.29,stone,x,.01,.112);
      b.box(.19,.12,.28,trim,x,2.54,.13);
    }
  }
  for(const [a,c] of openings)b.box(c-a,.16,.24,frame,(a+c)/2,2.55,.012);
  if(!free && (site.south||show)){
    const w=Math.min(width-.42,signW+(show?1:.22));
    b.box(w,.115,.95,frame,sx,2.68,.65);
    b.box(w,.058,.09,trim,sx,2.705,1.14);
    if(show){
      for(let k=-8;k<=8;k++)light.sphere(.046,0xffd486,sx+k*w/18,2.72,1.202,{seg:6,rings:4});
    }else for(const s of [-1,1])light.cyl(.09,.09,.025,0xffe3a4,sx+s*w*.39,2.66,.89,{seg:8});
  }
  if(!upper){
    // Stepped parapet and side returns finish the roofline at oblique angles.
    for(const side of [-1,1]){
      const x=cx+side*(width/2-.095);
      b.box(.24,3.55,.35,stone,x,.015,.025);
      b.box(.14,1.67,1.93,frame,x,1.86,-1.14);
      b.box(.23,.085,2.18,trim,x,3.53,-1.03);
    }
    const crown=show?3:classic?2:1;
    for(let i=0;i<crown;i++){
      const w=Math.min(width-.12,signW+1.12-i*.62);
      b.box(w,.22,.39,frame,sx,3.52+i*.22,.042);
      b.box(w+.045,.046,.44,trim,sx,3.691+i*.22,.06);
    }
  }
  const sign=shopSign(id,t.sign,site.def.kind,t.signBg,t.signFg,signW,signW/SIGN_ASPECT,true);
  sign.position.set(sx,sy,.61);
  if(site.south){sign.scale.z=-1;sign.rotation.y=Math.PI;}
  return sign;
}
