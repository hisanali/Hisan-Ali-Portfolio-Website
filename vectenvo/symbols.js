'use strict';
// A document owns the artwork in defs. Each use keeps its own placement.
function symbolDefinition(n){
 if(!n?.dataset.instance&&!n?.dataset.master)return null;
 const id=n?.dataset.instance||n?.dataset.master;
 if(!id)return null;
 return Array.from(svg.querySelectorAll('defs[data-symbols] > g')).find(d=>d.id===id);
}
function symbolSource(n){
 const copy=n.cloneNode(true);
 if(n.dataset.localAlpha){
  copy.removeAttribute('data-local-alpha');
  const opacity=+n.dataset.localAlpha;
  if(opacity>0)copy.setAttribute('opacity',Math.min(1,Number(n.getAttribute('opacity')??1)/opacity));
 }
 for(const k of ['transform','data-master','data-layer-hide','data-layer-lock','data-object-name'])copy.removeAttribute(k);
 for(const child of [copy,...copy.querySelectorAll('*')]){
  child.removeAttribute('data-selected');child.removeAttribute('id');
 }
 if(n.hasAttribute('data-layer-hide'))copy.style.display=n.dataset.oldDisplay||'';
 return copy;
}
function syncSymbolArtwork(){
 for(const n of svg.querySelectorAll('[data-master]')){
  const def=symbolDefinition(n);
  if(def&&!n.closest('defs'))def.replaceChildren(symbolSource(n));
 }
}
function symbolUse(def){
 const use=document.createElementNS(ns,'use');
 use.dataset.instance=def.id;
 use.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href','#'+def.id);
 return use;
}
function swapSymbol(n,next){
 for(const attr of ['transform','id','data-object-name'])if(n.hasAttribute(attr))next.setAttribute(attr,n.getAttribute(attr));
 n.replaceWith(next);
 if(selected===n)select(next);
 return next;
}
function finishSymbol(){
 syncSymbolArtwork();
 for(const n of [...svg.querySelectorAll('[data-master]')]){
  const def=symbolDefinition(n);
  if(def){
   const use=symbolUse(def);
   if(n.dataset.localAlpha)use.setAttribute('opacity',n.dataset.localAlpha);
   swapSymbol(n,use);
  }
 }
}
function materializeSymbol(n,editMaster){
 const def=symbolDefinition(n);
 const copy=def.firstElementChild.cloneNode(true);
 if(editMaster)copy.dataset.master=def.id;
 else copy.dataset.detached=def.id;
 const opacity=Number(n.getAttribute('opacity')??1);
 if(editMaster&&opacity!==1)copy.dataset.localAlpha=opacity;
 if(opacity!==1&&(!editMaster||opacity>0))copy.setAttribute('opacity',opacity*Number(copy.getAttribute('opacity')??1));
 return swapSymbol(n,copy);
}
function canSymbol(n){
 return n&&/^(rect|path|ellipse|polygon|line|polyline|circle|text|g)$/.test(n.localName)&&
 !n.closest('[data-master],defs,[data-live],[data-appearance],[data-ve-mask],[data-ve-clip]')&&
 !n.querySelector('defs,use,mask,clipPath,[data-master],[data-live],[data-layer-lock]')&&!layerBlocked(n);
}
let chosenSymbol='';
function renderSymbols(){
 const shelf=$('symbolShelf'),list=[...svg.querySelectorAll('defs[data-symbols] > g')];
 const n=picked.length===1?selected:null,linked=symbolDefinition(n);
 if(picked.some(o=>o.dataset.instance)){
  for(const id of ['fill','stroke','weight'])$(id).disabled=$('top'+id).disabled=true;
  if(linked)$('selection').textContent=linked.dataset.symbolName;
 }
 const editing=svg.querySelector('[data-master]');
 const def=linked||list.find(d=>d.id===chosenSymbol)||list[0];
 shelf.replaceChildren();
 if(!def&&!canSymbol(n))return;
 const title=document.createElement('h2');title.textContent='Symbols';shelf.append(title);
 function act(label,fn){
  shelf.append(btn(label,()=>{
   const before=snapshot();fn();remember(before);renderSymbols();
  }));
 }
 if(editing){
  title.textContent='Editing · '+(symbolDefinition(editing)?.dataset.symbolName||'Symbol');
  act('Done editing',()=>{clearIsolation();select(editing);finishSymbol()});
  return;
 }
 if(def){
  const picker=document.createElement('select');picker.setAttribute('aria-label','Document symbols');
  for(const d of list)picker.add(new Option(d.dataset.symbolName,d.id));
  picker.value=def.id;
  picker.onchange=()=>{chosenSymbol=picker.value;select(null);renderSymbols()};
  shelf.append(picker);
  const instances=[...svg.querySelectorAll('use[data-instance]')].filter(u=>u.dataset.instance===def.id&&!u.closest('defs'));
  title.textContent='Symbols · '+instances.length+' linked';
  act('Place instance',()=>{
   const use=symbolUse(def);
   if(activeLayer&&layerBlocked(activeLayer))activeLayer=null;
   appendToLayer(use);
   const b=use.getBBox(),a=board();
   const dx=linked?18:a.x+(a.w-b.width)/2-b.x,dy=linked?18:a.y+(a.h-b.height)/2-b.y;
   if(linked){
    const m=use.parentNode.getScreenCTM().inverse().multiply(n.getScreenCTM());
    use.setAttribute('transform',matrixString(m.translate(dx,dy)));
   }else transform(use,'translate('+dx+' '+dy+')');
   select(use);
  });
  act('Select linked',()=>{clearIsolation();setTool('select');setPicked(instances.filter(u=>!layerBlocked(u)))});
  if(linked){
   act('Edit symbol',()=>materializeSymbol(n,true));
   act('Break link',()=>materializeSymbol(n,false));
  }
  act('Rename symbol',()=>{
   const name=prompt('Symbol name',def.dataset.symbolName)?.trim();
   if(name)def.dataset.symbolName=name;
  });
  if(!instances.length)act('Remove symbol',()=>def.remove());
 }
 if(n?.dataset.detached){
  const prior=list.find(d=>d.id===n.dataset.detached);
  if(prior)act('Relink symbol',()=>swapSymbol(n,symbolUse(prior)));
 }
 if(canSymbol(n))act('Create symbol',()=>{
  const name=prompt('Symbol name','Symbol '+(list.length+1))?.trim();if(!name)return;
  const defs=svg.querySelector('defs[data-symbols]')||effectNode(svg,'defs',{'data-symbols':''});
  const d=effectNode(defs,'g',{id:'vs-'+crypto.randomUUID(),'data-symbol-name':name});
  d.append(symbolSource(n));chosenSymbol=d.id;
  swapSymbol(n,symbolUse(d));
 });
}
