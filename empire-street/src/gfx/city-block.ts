import {avenueFacade,roofGarden,highStreet} from './avenue';
import {BufferGeometry,Color,Float32BufferAttribute} from 'three';
import {Builder,shade} from './builder';

// Batch window detail on a single local front plane. Side and rear elevations
// reuse the same floor spacing, so horizontal trim lines turn the corners.
class Panels {
  vertices:number[]=[];
  colors:number[]=[];
  faces:number[]=[];
  paint=new Color();
  rect(x:number,y:number,w:number,h:number,z:number,color:number){
    const i=this.vertices.length/3,l=x-w/2,r=x+w/2;
    this.vertices.push(l,y,z,r,y,z,r,y+h,z,l,y+h,z);
    this.faces.push(i,i+1,i+2,i,i+2,i+3);
    this.paint.setHex(color);
    for(let k=0;k<4;k++)this.colors.push(this.paint.r,this.paint.g,this.paint.b);
  }
  bake(b:Builder){
    if(!this.faces.length)return;
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(this.vertices,3));
    g.setAttribute('color',new Float32BufferAttribute(this.colors,3));
    g.setIndex(this.faces);g.computeVertexNormals();
    b.custom(g,null,0,0,0);
  }
}

const ink=0x273846,stone=0xefe2c9,brass=0xdbac65;
export function cityBlock(b:Builder,lights:Builder,w:number,d:number,h:number,seed:number,base:number,terrace=false){
  const tower=h>=14,brick=!tower&&seed%3===1;
  const wall=tower?0x475e70:brick?0xad6046:base;
  const trim=tower?0xadc7ca:brick?0xf3cf9d:stone;
  const accent=[0x255956,0x87453b,0x3d516e,0x694451][seed%4];
  const podium=terrace?2.98:3.26;
  const rows=Math.max(1,Math.round((h-podium)/(tower?2.75:2.52)));
  const step=(h-podium)/rows;
  b.box(w,h,d,wall,0,0,0);
  b.box(w+.09,.29,d+.09,ink,0,0,0);
  b.box(w+.24,.19,d+.24,trim,0,podium-.19,0);
  b.box(w+.18,.12,d+.18,ink,0,h-.12,0);
  b.box(w+.38,.18,d+.38,trim,0,h,0);
  // A continuous cap surrounds a recessed roof with an offset stair core.
  b.box(w-.32,.05,d-.32,0x697175,0,h+.18,0);
  const side=seed%2?1:-1;
  if(tower){
    b.box(w*.72,1.73,d*.69,ink,0,h+.22,0);
    b.box(w*.74,.13,d*.71,trim,0,h+1.95,0);
    for(const s of [-1,1]){
      b.box(w*.67,1.15,.06,0x698f9d,0,h+.52,s*d*.345);
      b.box(.06,1.15,d*.65,0x698f9d,s*w*.36,h+.52,0);
    }
    b.box(w*.27,1.09,d*.34,wall,w*.13,h+2.08,0);
    b.cyl(.03,.07,1.8,ink,w*.13,h+3.17,0,{seg:5});
  }else if(brick){
    b.fin([[-w*.49,0],[w*.49,0],[0,1.52]],d*.94,0x573e36,0,h+.21,0);
    for(const s of [-1,1])b.box(Math.hypot(w*.5,1.55),.14,d+.12,0xa3543a,s*w*.25,h+.94,0,{rz:-s*Math.atan(3.1/w)});
    b.box(.61,1.7,.65,wall,w*.31,h+.32,-d*.24);
    b.box(.76,.16,.78,trim,w*.31,h+2.02,-d*.24);
  }else{
    b.box(w*.32,1.14,d*.41,shade(wall,-.2),side*w*.21,h+.22,-.14*d);
    b.box(w*.32+.18,.12,d*.41+.18,trim,side*w*.21,h+1.36,-.14*d);
    for(let j=0;j<3;j++)b.box(w*.21,.37,.55,0x9fa8a8,-side*w*.24,h+.22,j*.82-.85);
  }
  const boulevard=!terrace && w>=7 && d>8;
  if(boulevard&&!brick)roofGarden(b,w,d,h+.23,seed);
  for(let face=0;face<4;face++){
    const span=face%2?d:w;
    const dx=face===1?w/2:face===3?-w/2:0,dz=face===0?d/2:face===2?-d/2:0;
    b.push(dx,0,dz,face*Math.PI/2);
    lights.push(dx,0,dz,face*Math.PI/2);
    const panes=new Panels(),lit=new Panels();
    const cols=Math.max(2,Math.round(span/(tower?2.22:2.74))),pitch=span/cols;
    if(!terrace||face!==0){
      panes.rect(0,.3,span-.15,podium-.54,.054,ink);
      for(let i=0;i<cols;i++){
        const x=(i+.5)*pitch-span/2;
        panes.rect(x,.46,pitch-.24,2.2,.072,0x426173);
        panes.rect(x,2.13,pitch-.24,.47,.081,0x79959a);
        panes.rect(x,.46,.058,2.22,.09,trim);
        if(i>0&&i%2===0)b.box(.21,podium-.27,.26,trim,x-pitch*.5,.1,.08);
      }
      if(face%2===0){
        b.box(2.54,2.68,.27,ink,0,0,.14);
        for(const s of [-1,1]){
          panes.rect(.56*s,.12,1.03,2.27,.29,0x527380);
          panes.rect(.15*s,.95,.055,.55,.31,brass);
        }
        const width=Math.min(span-.3,tower?6.8:4.6);
        b.box(width,.16,1.48,accent,0,2.71,.77,{r:.07});
        for(const sign of [-1,1]){
          const x=sign*1.24;
          b.box(.18,2.7,.246,trim,x,0,.239);
          b.box(.231,.33,.31,accent,x,0,.247);
          b.box(.24,.08,.334,brass,x,.33,.247);
          b.box(.242,.115,.333,brass,x,2.54,.247);
        }
        b.box(width,.055,.08,brass,0,2.75,1.53);
        lit.rect(0,2.71,width-.28,.036,1.58,0xffcd80);
        for(const s of [-1,1])lit.rect(.56*s,1.93,1.03,.37,.303,0xbf9867);
      }
    }
    for(let j=0;j<rows;j++){
      const y=podium+step*j;
      if(tower){
        panes.rect(0,y+.05,span-.06,step-.14,.024,ink);
        b.box(span+.09,.09,.25,trim,0,y,.035);
      }
      for(let i=0;i<cols;i++){
        const x=pitch*(i+.5)-span/2;
        const key=seed*23+face*17+j*11+i*7;
        const width=tower?pitch-.12:pitch*.65,height=step*(tower?.76:.6),bottom=y+step*(tower?.14:.22);
        const glass=(tower?[0x365b70,0x486d83,0x517688]:[0x395362,0x516778,0x48616c])[key%3];
        if(!tower){
          panes.rect(x,bottom-.08,width+.17,height+.17,.029,trim);
          if(face===0||face===2){
            // Projecting painted casings catch oblique light on the street elevations.
            for(const side of [-1,1])b.box(.103,height+.15,.146,trim,x+side*(width+.083)/2,bottom-.068,.063);
            b.box(width+.36,.114,.269,trim,x,bottom+height,.092);
            b.box(width+.22,.048,.17,accent,x,bottom+height+.116,.084);
            if(j===0 && pitch>2.02 && (i+seed)%2===0){
              for(const side of [-1,1]){
                const sx=x+side*(width/2+.232);
                panes.rect(sx,bottom,.24,height,.112,accent);
                for(let k=0;k<5;k++)panes.rect(sx,bottom+height*(k+.5)/5,.197,.029,.119,shade(accent,.28));
              }
            }
          }
        }
        panes.rect(x,bottom,width,height,.052,glass);
        panes.rect(x,bottom+height*.68,width,height*.32,.064,shade(glass,.15));
        // Occupied rooms have different blinds and colour temperatures.
        const room=(Math.imul(key^(key>>>3),0x9e3779b1)>>>24)%31;
        if(room<10){
          const lowered=room%3===0?.46:room%3===1?.26:.09;
          const luminous=height*(1-lowered);
          const tint=[0xb78556,0xe7bd84,0x839da9,0xd59b62][room%4];
          lit.rect(x,bottom,width,luminous,.075,tint);
          if(room%2===0)panes.rect(x,bottom+height*.36,width,.052,.097,ink);
        }
        panes.rect(x,bottom,.053,height,.087,ink);
        if(brick)panes.rect(x,bottom+height*.63,width,.058,.096,ink);
        if(tower||face%2||boulevard||(terrace&&face===0))continue;
        if((i+j+seed)%3===0&&pitch>1.8){
          b.box(width+.24,.117,.71,trim,x,bottom-.14,.34);
          b.box(width+.24,.075,.09,ink,x,bottom+.51,.65);
          for(const s of [-1,1])b.box(.068,.56,.08,ink,x+s*width*.5,bottom-.03,.65);
          panes.rect(x,bottom+.01,width+.12,.32,.65,accent);
          if(key%2)b.box(width*.82,.21,.29,0x4c8558,x,bottom+.29,.48);
        }else panes.rect(x,bottom-.12,width+.26,.095,.11,shade(trim,-.21));
      }
    }
    if(tower)for(let i=0;i<cols;i+=3)b.box(.115,h-podium,.32,trim,i*pitch-span/2+.08,podium,.14);
    if(terrace&&face===0&&w>4)highStreet(b,w,h,seed,step,rows,brick);
    if(boulevard)avenueFacade(b,span,h,seed,tower,face,podium,rows,step,accent);
    panes.bake(b);lit.bake(lights);
    b.pop();lights.pop();
  }
}
