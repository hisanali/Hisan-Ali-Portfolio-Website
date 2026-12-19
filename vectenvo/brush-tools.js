'use strict';
function brushExchange(root,library,persist){
 const row=document.createElement('div');row.className='brushShelf';
 const input=document.createElement('input');input.type='file';input.accept='.json';input.hidden=true;
 const tile={Repeat:'None',Dot:'Circle',Diamond:'Diamond'};
 const names={None:'Repeat',Circle:'Dot',Star:'Diamond',Diamond:'Diamond'};
 const profiles={Uniform:[],Rise:[.2,.9,1.6],Fall:[1.6,.9,.2],Swell:[.2,1.6,.2]};
 function encode({name,settings:s}){
  const values=profiles[s.profile]||s.widths;
  const style={nib:s.style,angle:s.angle,roundness:s.roundness,pressure:s.pressure,
   samples:[],controls:values.map((factor,i)=>({factor,t:i/(values.length-1)})),
   backwards:s.reverse,interval:s.spacing,scatterRange:s.scatter};
  for(const key of ['start','end','corner','motif']){
   if(s[key]==='Custom'&&s.tile)style[key==='motif'?key:'custom'+key[0].toUpperCase()+key.slice(1)]={aspect:1.55,loops:[s.tile.map(([x,y])=>[x+.5,y+.5])]};
   else if(key!=='motif')style[key+'Tile']=tile[s[key]]||'None';
  }
  return {name,id:crypto.randomUUID(),width:s.size,ink:{rgb:0},style,web:s};
 }
 function decode({name,width,style:b,web}){
  if(typeof name!=='string'||!brushKinds.includes(b.nib)||!Number.isFinite(width)||width<=0)throw Error();
  const controls=b.controls||[];
  const widths=[0,.25,.5,.75,1].map(t=>{
   const a=controls.filter(c=>c.t<=t).at(-1)||controls[0],z=controls.find(c=>c.t>=t)||a;
   return a?clamp(a.factor+(z.factor-a.factor)*(t-a.t)/(z.t-a.t||1),.02,3):1;
  });
  const custom=b.motif?.loops?.[0]?.map(([x,y])=>[x-.5,y-.5]);
  const s={style:b.nib,size:clamp(width,1,160),angle:b.angle,roundness:b.roundness,pressure:!!b.pressure,
   reverse:!!b.backwards,spacing:b.interval??15,scatter:b.scatterRange??80,widths,
   profile:controls.length?'Custom':'Uniform',tile:custom,motif:custom?'Custom':'Leaf'};
  for(const k of ['start','end','corner'])s[k]=names[b[k+'Tile']]||'Repeat';
  if(web){
   if(['Uniform','Rise','Fall','Swell','Custom'].includes(web.profile))s.profile=web.profile;
   if(web.tile)s.tile=web.tile;
   for(const k of ['start','end','corner','motif'])if(['Repeat','Leaf','Diamond','Dot','Custom'].includes(web[k]))s[k]=web[k];
   if(/^#[0-9a-f]{6}$/i.test(web.accent))s.accent=web.accent;
   s.striped=!!web.striped;
  }
  if(![s.angle,s.roundness,s.spacing,s.scatter,...widths].every(Number.isFinite)||
    (s.tile&&(!Array.isArray(s.tile)||s.tile.length<3||s.tile.length>2048||!s.tile.every(p=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<=.51)))))throw Error();
  return {name,settings:s};
 }
 input.onchange=async()=>{
  const file=input.files[0];if(!file)return;
  try{
   if(file.size>5000000)throw Error();
   const items=JSON.parse(await file.text()).map(decode);
   if(persist([...library(),...items]))row.lastChild.textContent=items.length+' imported';
  }catch{row.lastChild.textContent='Invalid library'}
  input.value='';
 };
 row.append(input,btn('Import JSON',()=>input.click()),btn('Export JSON',()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(library().map(encode))],{type:'application/json'}));
  download(url,'brushes.json');setTimeout(()=>URL.revokeObjectURL(url),30000);
 }),document.createElement('small'));
 root.firstChild.after(row);
}

function brushColors(n,s,shapes,ink){
 const owner=n.ownerSVGElement;
 if(!owner)return;
 const id='stripe-'+crypto.randomUUID(),box=n.getBBox();
 if(!box.width||!box.height)return;
 const pattern=document.createElementNS(ns,'pattern');
 attrs(pattern,{id,patternUnits:'userSpaceOnUse',x:box.x-1,y:box.y-1,width:box.width+2,height:box.height+2});
 for(let j=0;j<2;j++){
  const path=document.createElementNS(ns,'path');
  attrs(path,{transform:'translate('+(1-box.x)+' '+(1-box.y)+')',fill:j?s.accent:ink,
   d:shapes.filter((_,i)=>i%2===j).map(a=>'M'+a.join('L')+'Z').join('')});
  pattern.append(path);
 }
 const defs=owner.querySelector('defs[data-stripes]')||document.createElementNS(ns,'defs');
 defs.dataset.stripes='';if(!defs.parentNode)owner.append(defs);
 defs.append(pattern);n.setAttribute('fill','url(#'+id+')');n.dataset.baseInk=ink;
}

$('widthEdit').onclick=()=>{
 const n=selected,s=JSON.parse(n.dataset.brush),guide=document.createElementNS(ns,'path');
 guide.setAttribute('d',s.line);
 const len=guide.getTotalLength(),before=snapshot();
 const layer=document.createElement('div');layer.id='widthLayer';
 document.body.append(layer);
 const values={Uniform:[1,1,1,1,1],Rise:[.2,.55,.9,1.25,1.6],Fall:[1.6,1.25,.9,.55,.2],Swell:[.2,.9,1.6,.9,.2]};
 s.widths=values[s.profile]||s.widths;
 const controls=[];
 function close(cancel){
  layer.remove();window.removeEventListener('keydown',key,true);
  if(cancel)mount(before);else{select(n);remember(before)}
 }
 function key(e){e.stopImmediatePropagation();if(['Escape','Enter'].includes(e.key))close(e.key==='Escape')}
 window.addEventListener('keydown',key,true);
 layer.onclick=e=>{if(e.target===layer)close(false)};
 const bar=document.createElement('div');bar.append('Drag to adjust width ',btn('Cancel',()=>close(true)),btn('Done',()=>close(false)));layer.append(bar);
 for(let i=0;i<5;i++){
  const j=s.reverse?4-i:i,p=guide.getPointAtLength(i*len/4);
  const h=btn('Width '+i,()=>{});h.textContent='';h.className='widthDot';
  const pos=p.matrixTransform(n.getScreenCTM());
  h.style.left=pos.x+'px';h.style.top=pos.y+'px';layer.append(h);
  h.onpointerdown=e=>{h.setPointerCapture(e.pointerId)};
  h.onpointermove=e=>{
   if(!h.hasPointerCapture(e.pointerId))return;
   const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(n.getScreenCTM().inverse());
   s.profile='Custom';s.widths[j]=clamp(2*Math.hypot(q.x-p.x,q.y-p.y)/s.size,.02,3);
   bar.firstChild.nodeValue=Math.round(100*s.widths[j])+'% ';
   paintBrush(n,s);
  };
 }
};
