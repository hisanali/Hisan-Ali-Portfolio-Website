'use strict';
let activeLayer=null, movingLayer=null;
const foldedLayers=new WeakSet();
const layerBlocked=n=>!!n.closest('[data-layer-lock],[data-layer-hide]');
function layerContents(root){
 return [...root.children].flatMap(n=>n.hasAttribute('data-layer-name')?layerContents(n):[n]);
}
function appendToLayer(node){
 if(!activeLayer||!svg.contains(activeLayer)||layerBlocked(activeLayer)){svg.append(node);return}
 const m=activeLayer.getScreenCTM().inverse().multiply(svg.getScreenCTM());
 if(!m.isIdentity)node.setAttribute('transform',matrixString(m));
 activeLayer.append(node);
}
function layerChange(fn){
 const before=snapshot();
 clearIsolation();select(null);fn();remember(before);renderLayerTree();
}
function layerTitle(n){
 return symbolDefinition(n)?.dataset.symbolName||n.dataset.layerName||n.dataset.objectName||n.id||
 (n.dataset.veClip?'Clipping group':n.dataset.veMask?'Opacity mask':n.dataset.live?'Live Paint':n.dataset.appearance?'Appearance':
 n.localName==='text'?n.textContent.slice(0,42):plainGroup(n)?'Group':cap(n.localName));
}
function layerMove(n,target,where){
 const parent=where==='inside'?target:target.parentNode;
 if(!n||n===target||n.contains(parent)||layerBlocked(n)||layerBlocked(parent)||!svg.contains(parent))return;
 const m=parent.getScreenCTM().inverse().multiply(n.getScreenCTM());
 if(![m.a,m.b,m.c,m.d,m.e,m.f].every(Number.isFinite))return;
 layerChange(()=>{
  if(n.parentNode!==parent)n.setAttribute('transform',matrixString(m));
  if(where==='inside')parent.append(n);
  else if(where==='above')target.after(n);
  else target.before(n);
  foldedLayers.delete(parent);
  activeLayer=n.closest('[data-layer-name]');
  select(n);
 });
}
function foldTree(collapse){
 for(const n of svg.querySelectorAll('g'))collapse?foldedLayers.add(n):foldedLayers.delete(n);
 showPanel('layers');renderLayerTree();
}
function locateArtwork(){
 for(let n=selected?.parentNode;n&&n!==svg;n=n.parentNode)foldedLayers.delete(n);
 showPanel('layers');renderLayerTree();
 requestAnimationFrame(()=>{
  const label=$('layers').querySelector('[data-located]');
  label?.focus();label?.scrollIntoView({block:'nearest'});
 });
}
function renderLayerTree(){
 const panel=$('layers'),scroll=panel.scrollTop;
 if(!activeLayer?.isConnected)activeLayer=null;
 const tools=document.createElement('div');tools.className='layerActions';
 const tree=document.createElement('div');
 panel.replaceChildren(tools,tree);
 function create(parent){
  if(layerBlocked(parent))return;
  layerChange(()=>{
   const g=document.createElementNS(ns,'g');
   g.dataset.layerName=(parent===svg?'Layer ':'Sublayer ')+(svg.querySelectorAll('[data-layer-name]').length+1);
   parent.append(g);foldedLayers.delete(parent);activeLayer=g;
  });
 }
 function tool(title,label,fn,disabled=false){
  const control=btn(title,fn);control.textContent=label;control.disabled=disabled;tools.append(control);
 }
 tool('New layer','+ Layer',()=>create(svg));
 tool('New sublayer','+ Sub',()=>create(activeLayer),!activeLayer||layerBlocked(activeLayer));
 tool('Delete layer or selection','Delete',()=>{
  const list=picked.length?picked:[activeLayer];
  if(!list[0]||list.some(n=>layerBlocked(n)||n.querySelector('[data-layer-lock]')))return;
  if(list.some(n=>n.localName==='g'&&n.children.length)&&!confirm('Delete the selected group or layer and its contents?'))return;
  layerChange(()=>list.forEach(n=>n.remove()));
 },!picked.length&&!activeLayer);
 const root=btn('Draw at document root',()=>{clearIsolation();activeLayer=null;select(null)});
 root.className='layerRoot';root.textContent='Document  /  '+(activeLayer?layerTitle(activeLayer):'Top level');tree.append(root);
 function drop(row,target,container){
  function position(e){
   if(target===svg)return 'inside';
   const b=row.getBoundingClientRect(),r=(e.clientY-b.top)/b.height;
   return container&&r>.25&&r<.75?'inside':r<.5?'above':'below';
  }
  row.ondragover=e=>{
   if(!movingLayer)return;
   e.preventDefault();row.dataset.drop=position(e);
  };
  row.ondragleave=()=>delete row.dataset.drop;
  row.ondrop=e=>{e.preventDefault();delete row.dataset.drop;layerMove(movingLayer,target,position(e));movingLayer=null};
 }
 drop(root,svg,true);
 function visit(n,depth){
  const layer=n.hasAttribute('data-layer-name'),branch=plainGroup(n);
  const row=document.createElement('div');row.className='layerEntry';
  row.style.paddingLeft=Math.min(depth,6)*10+'px';
  row.classList.toggle('current',picked.includes(n)||n===activeLayer);
  const locked=n.hasAttribute('data-layer-lock'),hidden=n.hasAttribute('data-layer-hide');
  function control(title,path,fn,dim){
   const b=btn(title,fn);b.textContent='';
   const icon=document.createElementNS(ns,'svg');attrs(icon,{viewBox:'0 0 24 24',width:15,height:15,fill:'none',stroke:'currentColor','stroke-width':1.7});
   effectNode(icon,'path',{d:path});b.append(icon);b.style.opacity=dim?'.32':'1';row.append(b);
  }
  control(hidden?'Show':'Hide','M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0'+(hidden?'M3 3L21 21':''),()=>layerChange(()=>{if(n.toggleAttribute('data-layer-hide')){n.dataset.oldDisplay=n.style.display;n.style.display='none'}else{n.style.display=n.dataset.oldDisplay||'';delete n.dataset.oldDisplay}}),hidden);
  control(locked?'Unlock':'Lock','M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0'+(locked?'V10':'')+'M12 14V17',()=>layerChange(()=>n.toggleAttribute('data-layer-lock')),!locked);
  if(branch)control(foldedLayers.has(n)?'Expand':'Collapse',foldedLayers.has(n)?'M9 5L16 12L9 19':'M5 9L12 16L19 9',()=>{
   if(foldedLayers.has(n))foldedLayers.delete(n);else foldedLayers.add(n);renderLayerTree();
  });
  const label=btn(layerTitle(n),e=>{
   if(layerBlocked(n))return;
   setTool('select');
   if(layer){clearIsolation();activeLayer=n;select(null)}
   else{
    const parent=n.parentNode;
    if(parent!==groupScope())isolateGroup(parent===svg||parent.hasAttribute('data-layer-name')?null:parent);
    activeLayer=n.closest('[data-layer-name]');
    if(e.shiftKey&&picked.every(a=>a.parentNode===parent))togglePick(n);else select(n);
   }
  });
  label.className='layerLabel';if(layer)label.style.fontWeight='bold';
  if(n===selected)label.dataset.located='true';
  row.append(label);
  control('Rename','M4 16L16 4L20 8L8 20H4ZM14 6L18 10',()=>{
   if(layerBlocked(n))return;
   const name=prompt('Name',layerTitle(n))?.trim();
   if(name)layerChange(()=>{n.dataset[layer?'layerName':'objectName']=name});
  });
  row.draggable=!layerBlocked(n);
  row.ondragstart=e=>{movingLayer=n;e.dataTransfer.setData('text/plain',layerTitle(n));e.dataTransfer.effectAllowed='move'};
  row.ondragend=()=>{movingLayer=null};
  drop(row,n,branch);tree.append(row);
  if(branch&&!foldedLayers.has(n))children(n,depth+1);
 }
 function children(parent,depth){
  for(const n of [...parent.children].reverse())if(/^(rect|circle|ellipse|path|line|polygon|polyline|text|image|use|g)$/.test(n.localName))visit(n,depth);
 }
 if(isolatedPaint)visit(isolatedPaint,0);else children(groupScope(),0);
 panel.scrollTop=scroll;
}
