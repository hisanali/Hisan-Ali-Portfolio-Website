'use strict';
const $=id=>document.getElementById(id);
const paper=$('paper'),project=$('project'),ns='http://www.w3.org/2000/svg';
const historyBack=[],historyNext=[];
let svg,selected,tool,drag,zoom=1,active='',saved='';
function snapshot(){
 const copy=svg.cloneNode(true);
 copy.querySelector('[data-selected]')?.removeAttribute('data-selected');
 return new XMLSerializer().serializeToString(copy);
}
function remember(before){
 if(before===snapshot())return;
 historyBack.push(before);
 if(historyBack.length>35)historyBack.shift();
 historyNext.length=0;
 refresh();
}
function select(node){
 selected?.removeAttribute('data-selected');
 selected=node;
 node?.setAttribute('data-selected','');
 $('what').textContent=node?node.localName.toUpperCase():'Artboard · 900 × 1200';
 for(const id of ['remove','front','back'])$(id).disabled=!node;
 const type=node?.localName==='text';
 $('copylabel').hidden=$('sizelabel').hidden=!type;
 if(type){$('copy').value=node.textContent;$('size').value=node.getAttribute('font-size')}
 if(!node)return;
 for(const prop of ['fill','stroke']){
  const color=node.getAttribute(prop);
  if(color?.startsWith('#'))$(prop).value=color;
 }
 $('weight').value=node.getAttribute('stroke')==='none'||!node.hasAttribute('stroke')?0:node.getAttribute('stroke-width')||1;
}
function refresh(){
 $('undo').disabled=!historyBack.length;
 $('redo').disabled=!historyNext.length;
 const palette=new Set();
 for(const n of svg.querySelectorAll('[fill],[stroke]')){
  for(const attr of ['fill','stroke']){
   const color=n.getAttribute(attr);
   if(/^#[0-9a-f]{6}$/i.test(color))palette.add(color);
  }
 }
 $('swatches').replaceChildren();
 for(const color of palette){
  const input=document.createElement('input');
  input.type='color';input.value=color;input.title='Replace '+color;
  input.setAttribute('aria-label',input.title);
  input.onchange=()=>{
   const before=snapshot();
   for(const attr of ['fill','stroke']){
    svg.querySelectorAll('['+attr+'="'+color+'"]').forEach(n=>n.setAttribute(attr,input.value));
   }
   select(selected);remember(before);
  };
  $('swatches').append(input);
 }
}
function mount(source){
 const parsed=new DOMParser().parseFromString(source,'image/svg+xml');
 if(parsed.documentElement.localName!=='svg')throw Error('Invalid artwork');
 select(null);
 svg=document.importNode(parsed.documentElement,true);
 paper.replaceChildren(svg);
 refresh();
}
function undo(from,to){
 if(!from.length||drag)return;
 to.push(snapshot());mount(from.pop());
}
$('undo').onclick=()=>undo(historyBack,historyNext);
$('redo').onclick=()=>undo(historyNext,historyBack);
function setTool(name){
 tool=name;
 if(name!=='select')select(null);
 document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===name));
 paper.style.cursor=name==='select'?'default':'crosshair';
 $('hint').textContent=name==='select'?'Select an object or drag it to move.':name==='text'?'Tap the canvas, then edit the text.':'Drag on the canvas to draw.';
}
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
function scale(value){
 zoom=Math.min(5,Math.max(1,value));
 paper.style.width='min('+zoom*100+'cqw,'+zoom*75+'cqh)';
 $('fit').textContent=zoom===1?'Fit':Math.round(zoom*100)+'%';
}
$('fit').onclick=()=>scale(1);$('plus').onclick=()=>scale(zoom+.5);$('minus').onclick=()=>scale(zoom-.5);
async function load(key){
 project.disabled=true;
 try{
  // Only load the six bundled artworks. No external SVG markup is accepted.
  if(![...project.options].some(o=>o.value===key))key='blank';
  let source='<svg xmlns="'+ns+'" width="900" height="1200" viewBox="0 0 900 1200"></svg>';
  if(key!=='blank'){
   const res=await fetch('/vectenvo/art/'+key+'.svg');
   if(!res.ok)throw Error();
   source=await res.text();
  }
  historyBack.length=historyNext.length=0;
  mount(source);project.value=active=key;saved=snapshot();setTool('select');scale(1);
  const url=new URL(location.href);
  if(key==='blank')url.searchParams.delete('art');
  else url.searchParams.set('art',key);
  history.replaceState(null,'',url);
 }catch{
  project.value=active;$('hint').textContent='Could not load artwork. Choose another project.';
 }finally{project.disabled=false}
}
project.onchange=()=>{
 if(svg&&snapshot()!==saved&&!confirm('Discard unsaved changes and switch artwork?')){project.value=active;return}
 load(project.value);
};
window.onbeforeunload=e=>{if(svg&&saved!==snapshot()){e.preventDefault();e.returnValue=true}};
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())}
function attrs(n,values){for(const [k,v] of Object.entries(values))n.setAttribute(k,v)}
paper.onpointerdown=e=>{
 if(!svg||drag||e.button!==0)return;
 const p=point(e),before=snapshot();
 let node=e.target;
 if(tool==='select'){
  if(node===svg||node===paper){select(null);return}
  select(node);
 }else{
  node=document.createElementNS(ns,tool==='pen'?'path':tool);
  const weight=+$('weight').value;
  attrs(node,{fill:$('fill').value,stroke:weight?$('stroke').value:'none','stroke-width':weight});
  if(tool==='pen')attrs(node,{fill:'none',stroke:$('stroke').value,'stroke-width':weight||5,'stroke-linecap':'round','stroke-linejoin':'round',d:'M'+p.x+' '+p.y});
  svg.append(node);
  if(tool==='text'){
   attrs(node,{x:p.x,y:p.y,'font-size':64,'font-family':'Arial','font-weight':700});
   node.textContent='Your text';setTool('select');select(node);remember(before);$('copy').select();return;
  }
 }
 const parent=node.parentNode.getScreenCTM().inverse();
 drag={id:e.pointerId,node,p,before,parent,origin:new DOMPoint(e.clientX,e.clientY).matrixTransform(parent),base:node.getAttribute('transform')||'',mode:tool};
 paper.setPointerCapture(e.pointerId);
};
paper.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const {node,p,origin,parent,base,mode}=drag,q=point(e);
 const w=Math.abs(q.x-p.x),h=Math.abs(q.y-p.y);
 if(!drag.moved&&w+h<3)return;
 drag.moved=true;
 if(mode==='select'){
  const end=new DOMPoint(e.clientX,e.clientY).matrixTransform(parent);
  node.setAttribute('transform','translate('+(end.x-origin.x)+' '+(end.y-origin.y)+') '+base);
 }else if(mode==='pen')node.setAttribute('d',node.getAttribute('d')+'L'+q.x.toFixed(1)+' '+q.y.toFixed(1));
 else if(mode==='rect')attrs(node,{x:Math.min(p.x,q.x),y:Math.min(p.y,q.y),width:w,height:h});
 else attrs(node,{cx:(p.x+q.x)/2,cy:(p.y+q.y)/2,rx:w/2,ry:h/2});
};
paper.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const {node,before,mode,moved}=drag;drag=null;
 if(!moved&&mode!=='select'){node.remove();return}
 if(mode!=='pen'){setTool('select');select(node)}
 remember(before);
};
paper.onpointercancel=()=>{if(drag){mount(drag.before);drag=null}};
function edit(change){
 if(!selected)return;
 const before=snapshot();change(selected);select(selected);remember(before);
}
for(const id of ['fill','stroke','weight','copy','size']){
 $(id).onchange=()=>edit(n=>{
  if(id==='copy'){n.textContent=$(id).value;return}
  if(!$(id).checkValidity()||!$(id).value)return;
  n.setAttribute(({size:'font-size',weight:'stroke-width'})[id]||id,$(id).value);
  if(id==='stroke'&&+$('weight').value===0)n.setAttribute('stroke-width',3);
  if(id==='weight'&&(!n.hasAttribute('stroke')||n.getAttribute('stroke')==='none'))n.setAttribute('stroke',$('stroke').value);
 });
}
$('front').onclick=()=>edit(n=>n.parentNode.append(n));
$('back').onclick=()=>edit(n=>n.parentNode.prepend(n));
$('remove').onclick=()=>edit(n=>{n.remove();select(null)});
document.onkeydown=e=>{
 if(['INPUT','SELECT'].includes(e.target.tagName)||drag)return;
 const k=e.key.toLowerCase();
 if(e.metaKey||e.ctrlKey){
  if(k==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
  return;
 }
 if(['delete','backspace'].includes(k))$('remove').click();
 const name={v:'select',p:'pen',m:'rect',l:'ellipse',t:'text',escape:'select'}[k];
 if(name)setTool(name);
};
function download(url,ext){
 const a=document.createElement('a');a.href=url;a.download='vectenvo-'+active+'.'+ext;a.click();
}
function exportArt(bitmap){
 if(!svg)return;
 const content=snapshot(),url=URL.createObjectURL(new Blob([content],{type:'image/svg+xml'}));
 if(!bitmap){download(url,'svg');saved=content;setTimeout(()=>URL.revokeObjectURL(url),5000);return}
 const image=new Image();
 image.onload=()=>{
  const canvas=document.createElement('canvas');canvas.width=1800;canvas.height=2400;
  canvas.getContext('2d').drawImage(image,0,0,1800,2400);
  URL.revokeObjectURL(url);
  canvas.toBlob(blob=>{const png=URL.createObjectURL(blob);download(png,'png');setTimeout(()=>URL.revokeObjectURL(png),5000)});
 };
 image.src=url;
}
$('save').onclick=()=>exportArt(false);$('png').onclick=()=>exportArt(true);
load(new URLSearchParams(location.search).get('art')||'blank');
