'use strict';
function saveExchange(data,ext){
 const url=URL.createObjectURL(new Blob([data]));
 download(url,ext);setTimeout(()=>URL.revokeObjectURL(url),30000);
}
const plateNames=['Cyan','Magenta','Yellow','Black'];
const psOps={m:'moveto',L:'lineto',C:'curveto',h:'closepath',f:'eofill',S:'stroke',Xa:'setrgbcolor',w:'setlinewidth',j:'setlinejoin',J:'setlinecap'};
function vectorPrint(kind){
 const b=board(),num=v=>String(Math.round(v*1e5)/1e5),ai=kind==='ai';
 const lines=['%!PS-Adobe-3.0 EPSF-3.0','%%Creator: Vectenvo','%%BoundingBox: 0 0 '+Math.ceil(b.w)+' '+Math.ceil(b.h),'%%HiResBoundingBox: 0 0 '+num(b.w)+' '+num(b.h)];
 if(ai)lines.push('%%AI5_FileFormat 3.0');
 lines.push('%%EndComments');
 if(ai)lines.push('%%BeginProlog',...Object.entries(psOps).map(([k,v])=>'/'+k+' {'+v+'} bind def'),'%%EndProlog');
 lines.push('gsave','0 0 '+num(b.w)+' '+num(b.h)+' rectclip');
 if(!geometryProject){VectorCore.setup(new VectorCore.Size(1,1));geometryProject=VectorCore.project}
 const op=k=>ai?k:psOps[k],point=p=>num(p.x-b.x)+' '+num(b.h+b.y-p.y);
 let count=0;
 for(const n of svg.querySelectorAll('path,line,polygon,polyline,rect,ellipse,circle,text,image,use,foreignObject')){
  if(n.closest('defs,clipPath,mask,pattern,symbol')||!n.getScreenCTM())continue;
  const style=getComputedStyle(n),rect=n.getBoundingClientRect();
  if(style.visibility==='hidden'||!n.getClientRects().length)continue;
  const matrix=svg.getScreenCTM().inverse(),a=new DOMPoint(rect.left,rect.top).matrixTransform(matrix),z=new DOMPoint(rect.right,rect.bottom).matrixTransform(matrix);
  if(z.x<b.x||a.x>b.x+b.w||z.y<b.y||a.y>b.y+b.h)continue;
  const unsupported=()=>{throw Error('Use simple opaque paths. Expand text, images and complex appearances first.')};
  for(let el=n;el&&el!==svg;el=el.parentElement){
   const s=getComputedStyle(el);
   if(+s.opacity!==1||s.filter!=='none'||s.clipPath!=='none'||s.maskImage!=='none'||s.mixBlendMode!=='normal')unsupported();
  }
  const d=readShape(n);if(!d||+style.fillOpacity!==1||+style.strokeOpacity!==1||style.strokeDasharray!=='none')unsupported();
  const shape=new VectorCore.CompoundPath({pathData:d,insert:false}),m=matrix.multiply(n.getScreenCTM());
  shape.transform(new VectorCore.Matrix(m.a,m.b,m.c,m.d,m.e,m.f));
  const paint=c=>{
   if(!/^rgb\(/.test(c))unsupported();
   return c.match(/\d+/g).map(x=>num(+x/255)).join(' ')+' '+op('Xa');
  };
  lines.push('newpath');
  for(const p of shape.children){
   if(!p.firstSegment)continue;
   lines.push(point(p.firstSegment.point)+' '+op('m'));
   for(const c of p.curves)lines.push((c.isStraight()?point(c.point2)+' '+op('L'):[c.point1.add(c.handle1),c.point2.add(c.handle2),c.point2].map(point).join(' ')+' '+op('C')));
   if(p.closed)lines.push(op('h'));
  }
  if(style.fill!=='none')lines.push('gsave',paint(style.fill),op('f'),'grestore');
  if(style.stroke!=='none')lines.push(paint(style.stroke),num(parseFloat(style.strokeWidth)*Math.sqrt(Math.abs(m.a*m.d-m.b*m.c)))+' '+op('w'),['butt','round','square'].indexOf(style.strokeLinecap)+' '+op('J'),['miter','round','bevel'].indexOf(style.strokeLinejoin)+' '+op('j'),op('S'));
  count++;
 }
 if(!count)throw Error('No paths on the active artboard.');
 lines.push('grestore','%%EOF','');
 if(kind!=='dcs')return saveExchange(lines.join('\n'),kind);
 const files={},refs=[];
 plateNames.forEach((name,i)=>{
  refs.push('%%'+name+'Plate: ('+name+'.eps)');
  files[name+'.eps']=fflate.strToU8(lines.map(l=>{
   if(!l.endsWith(' setrgbcolor'))return l;
   const rgb=l.split(' ').slice(0,3).map(Number),peak=Math.max(...rgb);
   return num(i===3?peak:peak?rgb[i]/peak:1)+' setgray';
  }).join('\n'));
 });
 files['Composite.eps']=fflate.strToU8(lines.join('\n').replace('%%EndComments',refs.join('\n')+'\n%%EndComments'));
 saveExchange(fflate.zipSync(files),'zip');
}
function exchangeDialog(){
 const root=document.createElement('div'),notice=document.createElement('p'),fonts=document.createElement('input'),row=document.createElement('div'),status=document.createElement('output');
 root.className='traceStudio';row.className='gradModes';
 notice.textContent='Current artboard · Solid paths only. DCS exports device CMYK plates without an ICC profile. Use PDF for effects.';
 const run=fn=>async()=>{try{await fn();modal.close()}catch(e){status.textContent=e.message}};
 for(const [k,label] of [['ai','Legacy AI'],['eps','EPS'],['dcs','DCS plates']])row.append(btn(label,run(()=>vectorPrint(k))));
 fonts.type='file';fonts.multiple=true;fonts.accept='.ttf,.otf';
 const text=document.createElement('p');text.textContent='Package all artboards, full uncropped image copies stored in this document and a type report. Update changed links first. Optionally add font files licensed for redistribution.';
 root.append(notice,row,text,fonts,btn('Package ZIP',run(async()=>{
  const files={'Artwork.svg':fflate.strToU8(serializeScene(extent(),true))},report=new Set();
  for(const el of svg.querySelectorAll('text,tspan')){
   const s=getComputedStyle(el);report.add([s.fontFamily,s.fontWeight,s.fontStyle,s.fontSize,s.letterSpacing].join(' · '));
  }
  let i=0;
  for(const n of svg.querySelectorAll('image')){
   const data=n.dataset.original||n.href.baseVal,match=data.match(/^data:image\/(jpeg|png|webp);base64,/i);
   if(!match)throw Error('Relink unavailable images before packaging.');
   const path='Links/'+(++i)+'.'+match[1];
   files[path]=Uint8Array.from(atob(data.slice(match[0].length)),x=>x.charCodeAt(0));
   report.add(path+' · '+(n.dataset.fileName||'Embedded image'));
  }
  for(const f of fonts.files){
   if(!/\.(ttf|otf)$/i.test(f.name)||files['Fonts/'+f.name])throw Error('Choose distinct TTF or OTF files.');
   const bytes=await f.arrayBuffer();await new FontFace('PackageCheck',bytes).load();
   files['Fonts/'+f.name]=new Uint8Array(bytes);
  }
  files['Report.txt']=fflate.strToU8([...report].join('\n'));saveExchange(fflate.zipSync(files),'zip');
 })),status);
 dialog('Print exchange & package',root);
}

// Accept a bounded set of drawing operators only. Never evaluate imported code.
async function readLegacy(file){
 if(file.size>16000000)throw Error('Vector exchange limit is 16 MB.');
 const text=await file.text(),match=text.match(/^%%HiResBoundingBox:\s*(.+)$/m)||text.match(/^%%BoundingBox:\s*(.+)$/m);
 const [left,bottom,right,top]=(match?.[1]||'').trim().split(/\s+/).map(Number),w=right-left,h=top-bottom;
 if(!text.startsWith('%!PS')||!(w>0&&h>0&&w<=100000&&h<=100000))throw Error(/\.ai$/i.test(file.name)?'Missing legacy AI bounds. Save with Create PDF Compatible File enabled.':'Invalid EPS bounds.');
 const root=document.createElementNS(ns,'svg'),layout=defaultLayout(),stack=[],args=[];
 layout.boards=[{name:'Imported',x:0,y:0,w,h}];attrs(root,{width:w,height:h,viewBox:[0,0,w,h].join(' ')});
 let s={color:'#000000',width:1,cap:'butt',join:'miter',d:''},skip=false,total=0;
 function take(n){if(args.length!==n)throw Error('Invalid operator arguments.');return args.splice(0)}
 for(const line of text.split(/\r\n?|\n/)){
  if(line==='%%BeginProlog'){skip=true;continue}
  if(line==='%%EndProlog'){skip=false;continue}
  if(skip)continue;
  for(const t of line.split('%')[0].trim().split(/\s+/)){
   if(!t)continue;
   if(++total>600000)throw Error('Too many drawing commands.');
   if(Number.isFinite(+t)&&Math.abs(+t)<1e7&&args.length<6){args.push(+t);continue}
   const op=psOps[t]||({l:'lineto',c:'curveto',F:'eofill',k:'setcmykcolor',K:'setcmykcolor',g:'setgray',G:'setgray',XA:'setrgbcolor'})[t]||t;
   switch(op){
    case 'gsave':if(stack.length>48)throw Error('Excess nesting');stack.push({...s});break;
    case 'grestore':s=stack.pop();if(!s)throw Error('Invalid stack');break;
    case 'rectclip':if(take(4).join()!==[left,bottom,w,h].join())throw Error('Unsupported clip');break;
    case 'newpath':s.d='';break;
    case 'moveto':case 'lineto':case 'curveto':
     s.d+=({moveto:'M',lineto:'L',curveto:'C'})[op]+take(op==='curveto'?6:2).map((v,i)=>i%2?top-v:v-left).join(' ');break;
    case 'closepath':s.d+='Z';break;
    case 'setlinewidth':s.width=take(1)[0];break;
    case 'setlinecap':s.cap=['butt','round','square'][take(1)[0]];break;
    case 'setlinejoin':s.join=['miter','round','bevel'][take(1)[0]];break;
    case 'setgray':case 'setcmykcolor':case 'setrgbcolor':{
     const v=take(op==='setgray'?1:op==='setrgbcolor'?3:4);
     s.color='#'+[0,1,2].map(i=>Math.round(255*Math.max(0,Math.min(1,v.length===1?v[0]:v.length===3?v[i]:(1-v[i])*(1-v[3])))).toString(16).padStart(2,'0')).join('');break;
    }
    case 'stroke':case 'fill':case 'eofill':{
     const stroke=op==='stroke',p=document.createElementNS(ns,'path');
     if(!s.d||root.childElementCount>=20000)throw Error('Invalid or excessive paths');
     attrs(p,{d:s.d,fill:stroke?'none':s.color,stroke:stroke?s.color:'none','stroke-width':s.width,'stroke-linecap':s.cap,'stroke-linejoin':s.join,'fill-rule':op==='eofill'?'evenodd':'nonzero'});
     root.append(p);s.d='';break;
    }
    case 'showpage':break;
    default:throw Error('Unsupported PostScript command. Use a simple vector EPS or PDF.');
   }
  }
 }
 if(!root.childElementCount||stack.length||args.length||skip)throw Error('Incomplete vector artwork.');
 return {images:[],source:JSON.stringify({sheetData:layout,source:new XMLSerializer().serializeToString(root)})};
}
