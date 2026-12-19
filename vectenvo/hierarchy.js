'use strict';
let isolatedGroup=null;
const groupScope=()=>isolatedGroup?.isConnected?isolatedGroup:svg;
function plainGroup(n){
 return n?.localName==='g'&&!n.dataset.repeatPlan&&!n.dataset.veClip&&!n.dataset.veMask&&!n.dataset.live&&!n.dataset.appearance&&!n.hasAttribute('clip-path')&&!n.hasAttribute('mask');
}
function scopeItem(n){
 const root=groupScope();
 if(!root.contains(n)||root===n)return null;
 while(n.parentNode!==root&&!n.parentNode.hasAttribute("data-layer-name"))n=n.parentNode;
 if(layerBlocked(n))return null;
 return n;
}
function hierarchyRows(root){
 return [...root.children].filter(n=>/^(rect|circle|ellipse|path|line|polygon|polyline|text|image|use|g)$/.test(n.localName))
 .flatMap(n=>plainGroup(n)?[n,...hierarchyRows(n)]:[n]);
}
function hierarchyPrefix(n){
 let prefix='';
 for(let p=n.parentNode;p&&p!==groupScope()&&p!==svg;p=p.parentNode)prefix+='↳ ';
 return prefix+(n.dataset.veClip?'Clip · ':n.dataset.veMask?'Mask · ':'');
}
function clearIsolation(){
 isolatedGroup=null;
 $('scopeBar')?.remove();$('scopeStyle')?.remove();
}
function isolateGroup(n){
 clearIsolation();select(null);
 if(!plainGroup(n))return;
 isolatedGroup=n;
 const chain=[];
 for(let p=n;p!==svg;p=p.parentNode)chain.unshift(p);
 const style=document.createElement('style');style.id='scopeStyle';
 let selector='#paper > svg';
 for(const g of chain){
  const i=[...g.parentNode.children].indexOf(g)+1;
  style.textContent+=selector+' > :not(:nth-child('+i+')):not(defs){opacity:.2!important;pointer-events:none!important}';
  selector+=' > :nth-child('+i+')';
 }
 document.head.append(style);
 const bar=document.createElement('div');bar.id='scopeBar';
 bar.append(btn('Exit group',exitGroup),'Isolation / '+chain.map(g=>g.id||'Group').join(' / '));
 document.body.append(bar);
}
function exitGroup(){
 const n=groupScope();if(n===svg)return;
 isolateGroup(n.parentNode);select(n);
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&isolatedGroup&&!modal.open&&!drag&&!selectionDrag&&!e.target.matches('input,textarea,select')){
  e.preventDefault();e.stopImmediatePropagation();exitGroup();
 }
},true);
paper.addEventListener('dblclick',e=>{
 if(tool!=='select'||!svg)return;
 const hit=document.elementsFromPoint(e.clientX,e.clientY).find(el=>el!==svg&&svg.contains(el));
 const n=hit&&scopeItem(hit);
 if(plainGroup(n)){e.stopPropagation();isolateGroup(n)}
 else if(!n&&isolatedGroup)exitGroup();
},true);
function siblingsSelected(){
 return picked.length>1&&picked.every(n=>n.parentNode===picked[0].parentNode&&!n.dataset.live);
}
function canClip(){
 return siblingsSelected()&&/^(rect|circle|ellipse|path|polygon|text)$/.test(ordered().at(-1).localName);
}
function makeClip(){
 if(!canClip())return;
 const before=snapshot(),nodes=ordered(),shape=nodes.pop(),id='vc-'+crypto.randomUUID();
 const group=document.createElementNS(ns,'g');group.dataset.veClip='1';
 shape.before(group);
 const clip=effectNode(effectNode(group,'defs'),'clipPath',{id});
 clip.style.clipRule=shape.getAttribute('fill-rule')||'nonzero';
 clip.append(shape);
 effectNode(group,'g',{'clip-path':'url(#'+id+')'}).append(...nodes);
 select(group);remember(before);
}
function releaseClip(){
 if(picked.length!==1||!selected?.dataset.veClip)return;
 const g=selected,before=snapshot(),shape=g.firstElementChild.firstElementChild.firstElementChild;
 const list=[...g.lastElementChild.children,shape];
 for(const n of list){
  const t=[g.getAttribute('transform'),n.getAttribute('transform')].filter(Boolean).join(' ');
  if(t)n.setAttribute('transform',t);
  if(n!==shape&&g.hasAttribute('opacity'))n.setAttribute('opacity',+g.getAttribute('opacity')*Number(n.getAttribute('opacity')??1));
 }
 g.replaceWith(...list);setPicked(list);remember(before);
}
function canJoin(){
 return siblingsSelected()&&picked.every(n=>/^(rect|circle|ellipse|polygon|path)$/.test(n.localName)&&!n.dataset.compound);
}
function canSplit(){
 return picked.length===1&&selected?.localName==='path'&&!selected.dataset.compound&&!selected.dataset.brush&&
  (selected.getAttribute('d')?.match(/m/ig)||[]).length>1;
}
function contourPath(source,d){
 const n=document.createElementNS(ns,'path');n.setAttribute('d',d);
 for(const key of ['class','style','stroke','stroke-width','stroke-opacity','fill','fill-opacity','opacity','stroke-linejoin','stroke-dasharray'])
  if(source.hasAttribute(key))n.setAttribute(key,source.getAttribute(key));
 n.setAttribute('fill-rule','evenodd');return n;
}
function joinContours(){
 if(!canJoin())return;
 const nodes=ordered(),parts=[];
 for(const n of nodes){
  const curves=parseShape(n);
  if(!curves?.length||curves.some(c=>!c.closed)){$('hint').textContent='Select closed contours.';return}
  const m=n.parentNode.getScreenCTM().inverse().multiply(n.getScreenCTM());
  parts.push(SvgPath(pathString(curves)).matrix([m.a,m.b,m.c,m.d,m.e,m.f]).toString());
 }
 replaceOperands(nodes,[contourPath(nodes[0],parts.join(' '))]);
}
function splitContours(){
 if(!canSplit())return;
 const n=selected,parts=parseShape(n);
 if(!parts?.length)return;
 replaceOperands([n],parts.map(p=>{
  const child=contourPath(n,pathString([p]));
  if(n.hasAttribute('transform'))child.setAttribute('transform',n.getAttribute('transform'));
  return child;
 }));
}
function hierarchyControls(){
 const panel=$('hierarchyTools');panel.replaceChildren();
 if(canClip())panel.append(btn('Make clipping mask',makeClip));
 if(selected?.dataset.veClip)panel.append(btn('Release clipping mask',releaseClip));
 if(canJoin())panel.append(btn('Make compound path',joinContours));
 if(canSplit())panel.append(btn('Release compound path',splitContours));
 if(plainGroup(selected))panel.append(btn('Isolate group',()=>isolateGroup(selected)));
 if(isolatedGroup&&!isolatedGroup.isConnected)clearIsolation();
}
