import * as T from 'three';
import {Builder} from './builder';
import {drape} from './tailoring';

export const woodlandParts=['wildHair','wildBraid','wildFace','wildSleep','wildCoat','wildSleeve','wildCuff','wildHand','wildPack'] as const;
export type WoodlandPart=typeof woodlandParts[number];
type V=[number,number,number];
const ink=0x30232a, hide=0x703c27, brass=0xd49443, wool=0xffdb91, moss=0x235254;

// Vary the section along each spline for tapered curls, brows and fingers.
function strand(b:Builder,path:V[],color:number,r:number,end=.12,steps=7){
  const curve=new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v)));
  const g=new T.TubeGeometry(curve,steps,1,5,false),p=g.attributes.position;
  for(let i=0;i<=steps;i++){
    const t=i/steps,c=curve.getPointAt(t),w=r*(.64+.36*Math.sin(t*Math.PI))*(1-(1-end)*t**3);
    for(let j=0;j<=5;j++){
      const k=i*6+j;
      p.setXYZ(k,c.x+w*p.getX(k),c.y+w*p.getY(k),c.z+w*p.getZ(k));
    }
  }
  g.computeVertexNormals();b.custom(g,color,0,0,0);
}

function face(b:Builder,closed:boolean){
  const g=new T.SphereGeometry(1,36,28),p=g.attributes.position;
  const skin=0xffc297,c=new T.Color(),tint=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){
    const a=p.getX(i),h=p.getY(i),z=p.getZ(i),u=Math.abs(a);
    const bump=(x:number,y:number,w:number,d:number)=>z>0?Math.exp(-(((u-x)/w)**2+((h-y)/d)**2)):0;
    const cheek=bump(.55,-.29,.32,.24);
    const nose=bump(0,-.23,.18,.17);
    const jaw=T.MathUtils.smoothstep(-h,.1,1);
    p.setXYZ(i,.171*a*(1-.24*jaw),h*.224,.167*z+.026*jaw+.024*cheek+.062*nose+.023*bump(0,.02,.13,.37)-.012*bump(.43,.02,.32,.25));
    c.set(skin).lerp(new T.Color(0xd45846),.59*cheek+.52*nose).multiplyScalar(1-.28*bump(.47,.13,.33,.23)-.18*jaw);
    c.toArray(tint,i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(tint,3));g.computeVertexNormals();b.custom(g,null,0,0,0);
  b.cyl(.052,.062,.21,skin,0,-.319,0);
  const surface=new T.Mesh(g,freckleSurface);
  for(const s of [-1,1]){
    b.sphere(.044,0xe89873,s*.164,-.027,-.014,{sx:.58,sy:1.24,sz:.67});
    b.sphere(.025,0xb86652,s*.169,-.023,.003,{sx:.58,sy:1.28,sz:.49});
    const arc=(y:number,d:number):V[]=>[[s*.027,y,.168],[s*.071,y+d,.159],[s*.113,y+.002,.13]];
    strand(b,arc(.056+s*.005,.017),0x56291b,.009);
    if(!closed){
      b.sphere(.041,0xfff2d6,s*.071,.002,.134,{sy:.85,sz:.72,seg:16,rings:10});
      b.sphere(.026,0x415944,s*.068,.001,.155,{sz:.48,seg:12});
      b.sphere(.017,0x1d1621,s*.068,.004,.163,{sz:.42});
      b.sphere(.006,0xffffff,s*.068-.008,.014,.171);
      strand(b,arc(.006,.028),ink,.005);
    }else strand(b,arc(0,-.012),ink,.005);
    for(let j=0;j<6;j++){
      const x=.071+.008*j,y=-.055+.009*Math.sin(j*8+s);
      const ray=new T.Raycaster(new T.Vector3(s*x,y,.28),new T.Vector3(0,0,-1));
      const hit=ray.intersectObject(surface)[0];
      if(hit)b.sphere(.002+j%2*.0012,0xb56444,s*x,y,hit.point.z,{seg:6,rings:4});
    }
  }
  strand(b,[[-.046,-.101,.155],[-.012,-.114,.16],[.02,-.111,.161],[.048,-.098,.155]],0x803c34,.006);
}
const freckleSurface=new T.MeshBasicMaterial();

function hair(b:Builder){
  b.sphere(.188,0x693221,0,.051,-.047,{sy:1.13,sz:.95,seg:18,rings:12});
  for(let i=0;i<39;i++){
    const a=i*2*Math.PI/39,h=Math.sin(i*39.6),front=Math.cos(a)>.56;
    const y=front?.079+.026*h+.035*Math.sin(a):-.128+.034*h;
    const color=[0x7c3320,0x934427,0x58241b,0x78351e,0xa95024][i%5];
    const path:V[]=[[-.064,.219,.032],[.136*Math.sin(a-.32),.202+.017*h,.145*Math.cos(a-.32)],
      [.18*Math.sin(a),.135,.174*Math.cos(a)], [.188*Math.sin(a+.12),.055+y*.48,.177*Math.cos(a+.12)],
      [(.19+.016*h)*Math.sin(a+.24),y,.186*Math.cos(a+.24)]];
    strand(b,path,color,.034);
    strand(b,path.map(([x,v,z])=>[x*1.12,v+.017,z*1.13]),i%2?0xc26834:0x9b4625,.004);
  }
  for(let i=0;i<7;i++)strand(b,[[-.12,.177,.026],[-.077,.264,.04],[.021,.258+i*.004,.005],[.106,.275,.01*i]],0x8b3a1f,.012);
}

export function woodland(part:WoodlandPart){
  const b=new Builder();
  switch(part){
    case 'wildFace':case 'wildSleep':face(b,part==='wildSleep');break;
    case 'wildHair':hair(b);break;
    case 'wildBraid':
      for(const s of [-1,1]){
        for(let i=0;i<8;i++){
          const y=-.034-i*.039;
          b.sphere(.051-i*.003, i%2?0x85371c:0xa04b26,s*(.154+.009*Math.sin(i*3.1+1)),y,-.107-.011*i,
            {sy:1.37,rx:.25,rz:s*(i%2?.53:-.53),seg:9,rings:6});
        }
        b.torus(.033,.011,0xffc053,s*.156,-.278,-.178,{rx:1.28});
      }
      break;
    case 'wildCoat':
      drape(b,[[-.156,0,0],[-.156,.259,.196],[-.127,.254,.19],[.064,.192,.158],[.183,.181,.135],[.34,.216,.158],[.411,.216,.147],[.467,.146,.126],[.49,.06,.06]],moss,12);
      drape(b,[[.321,.274,.204,-.019],[.342,.268,.2,-.018],[.452,.197,.151],[.496,.109,.119]],0x306c65,10);
      for(const s of [-1,1]){
        b.box(.127,.113,.032,0x193f41,s*.146,-.097,.143,{ry:s*.58,r:.014});
        b.box(.146,.036,.035,hide,s*.146,-.018,.157,{ry:s*.58,rz:s*.12,r:.009});
        b.sphere(.012,brass,s*.146,-.005,.177);
      }
      for(let i=0;i<4;i++){
        const y=.282-.09*i,z=.164-.013*Math.sin(i*1.17);
        strand(b,[[-.083,y,z-.014],[0,y,z+.009],[.083,y,z-.014]],hide,.009,1);
        b.sphere(.014,wool,.016,y,z+.015,{sx:2.3,ry:.1});
      }
      for(let i=0;i<4;i++)b.torus(.137+i*.012,.031,i===2?0xffc053:0xbf3f21,0,.502-i*.022,0,{rx:Math.PI/2+.12,ry:-.17+i*.11,seg:20,rings:7});
      b.box(.094,.24,.033,0xab341f,-.121,.213,.182,{rz:.18,r:.013});
      for(let i=0;i<7;i++)b.cyl(.005,.005,.046,brass,-.14+.012*i,.174, .182);
      break;
    case 'wildPack':
      b.box(.334,.347,.155,hide,0,.015,-.273,{r:.046});
      b.box(.346,.155,.068,0x9b5228,0,.199,-.35,{r:.026});
      b.box(.218,.105,.042,0x86431f,0,.049,-.359,{r:.02});
      for(const s of [-1,1]){
        strand(b,[[s*.106,.264,-.28],[s*.156,.451,-.122],[s*.147,.476,.043],[s*.152,.286,.15],[s*.207,.112,-.08],[s*.134,.083,-.26]],0x513326,.026,1,14);
        b.box(.035,.187,.026,0x502d23,s*.108,.112,-.385);
        b.box(.05,.032,.02,brass,s*.108,.177,-.401);
      }
      break;
    case 'wildSleeve':
      drape(b,[[-.256,0,0],[-.229,.061,.066],[-.201,.066,.059],[-.185,.058,.065],[-.13,.075,.079],[-.046,.089,.09],[.038,.075,.074],[.066,0,0]],moss);
      break;
    case 'wildCuff':
      drape(b,[[-.17,.043,.045],[-.124,.062,.063],[-.098,.07,.07],[-.06,.06,.064],[0,.062,.063],[.04,0,0]],0x284c4e);
      for(let i=0;i<5;i++)b.cyl(.06,.059,.012,i===2?0x743c24:brass,0,-.18+i*.012,0);
      break;
    case 'wildHand':
      b.sphere(.039,0xf0a77f,0,-.201,0,{sx:.72,sy:1.24,sz:1.1});
      for(let i=0;i<4;i++)strand(b,[[0,-.215,-.03+i*.019],[.004,-.246,-.03+i*.019],[.011,-.262-.014*Math.sin(i),-.031+i*.018]],0xffbc93,.012,.72,4);
      b.sphere(.017,0xf3a67d,0,-.209,.04,{sy:1.8,rx:-.51});
      break;
  }
  const geometry=b.geometry();
  // Flecks in the dyed wool stay attached to the puppet as the camera moves.
  const pos=geometry.attributes.position,col=geometry.attributes.color;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const grain=Math.sin(x*431+y*275+z*107);
    const k=1+grain*(part==='wildHair'?.24:part==='wildFace'||part==='wildSleep'?.033:.13);
    col.setXYZ(i,col.getX(i)*k,col.getY(i)*k,col.getZ(i)*k);
  }
  return geometry;
}
