'use strict';
function appearanceControls(){
 const stacked=!!selected?.dataset.appearance;
 $('appearanceEdit').hidden=!(picked.length===1 && (stacked ||
  /^(rect|circle|ellipse|polygon|polyline|line|path)$/.test(selected?.localName)));
 for(const name of ['fill','stroke','weight']){
  $(name).disabled=$('top'+name).disabled=stacked;
 }
}
function paintAppearance(group,base,settings){
 const {layers,blur,shadow,x,y,softness,ink}=settings;
 group.replaceChildren();
 group.style.filter=[blur?'blur('+blur+'px)':'',shadow?'drop-shadow('+x+'px '+y+'px '+softness+'px '+ink+')':''].join(' ').trim();
 for(const layer of layers){
  const part=base.cloneNode(true);
  part.removeAttribute('data-selected');
  if(layer.kind==='Base'){
   part.dataset.basePaint='1';
  }else{
   part.removeAttribute('id');
   for(const k of Object.keys(part.dataset))delete part.dataset[k];
   const stroke=layer.kind==='Stroke';
   part.style.fill=stroke?'none':layer.color;
   part.style.stroke=stroke?layer.color:'none';
   part.style.strokeWidth=layer.width+'px';
   part.style.strokeLinejoin='round';
  }
  const wrap=document.createElementNS(ns,'g');
  wrap.setAttribute('opacity',layer.visible?layer.opacity/100:0);
  wrap.append(part);group.append(wrap);
 }
 group.dataset.appearance=JSON.stringify(settings);
}

$('appearanceEdit').onclick=()=>{
 const target=selected,stacked=!!target.dataset.appearance;
 const base=(stacked?target.querySelector('[data-base-paint]'):target).cloneNode(true);
 base.removeAttribute('data-selected');base.removeAttribute('data-base-paint');
 const layer=kind=>({kind,color:kind==='Stroke'?'#142440':'#ff8755',width:8,opacity:kind==='Fill'?50:100,visible:true});
 let settings=stacked?JSON.parse(target.dataset.appearance):{layers:[layer('Base')],blur:0,shadow:false,x:8,y:10,softness:8,ink:'#171b36'};
 const root=document.createElement('div');
 root.className='lookStudio';
 root.innerHTML='<div class="brushShelf"></div><svg aria-label="Appearance preview"><g></g></svg><div class="lookAdd"></div><div class="lookStack"></div><div class="lookEffects"></div><div class="gradFooter"></div>';
 dialog('Appearance & effects',root);
 const [shelf,preview,add,rows,effects,footer]=root.children;
 const key='vectenvo.graphicStyles.v1';
 let styles=[];
 try{styles=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
 const picker=document.createElement('select');picker.setAttribute('aria-label','Graphic styles');
 function options(){
  picker.replaceChildren(new Option('Graphic styles',''));
  styles.forEach(({name},i)=>picker.add(new Option(name,i)));
 }
 function storeStyles(list){
  try{localStorage.setItem(key,JSON.stringify(list));styles=list;options();return true}
  catch{alert('Unable to save styles in this browser.');return false}
 }
 options();
 picker.onchange=()=>{if(picker.value!==''){settings=structuredClone(styles[+picker.value].settings);render()}};
 shelf.append(picker,btn('Save style',()=>{
  const name=prompt('Graphic style name')?.trim();
  if(!name)return;
  if(styles.some(s=>s.name===name)&&!confirm('Replace this graphic style?'))return;
  if(storeStyles([...styles.filter(s=>s.name!==name),{name,settings:structuredClone(settings)}]))picker.value=styles.length-1;
 }),btn('Delete style',()=>{
  if(picker.value!==''&&confirm('Delete saved style?'))storeStyles(styles.filter((_,i)=>i!==+picker.value));
 }));
 function refresh(){
  const g=preview.firstElementChild;
  paintAppearance(g,base,settings);
  g.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  const b=g.getBBox(),pad=Math.max(12,Math.max(b.width,b.height)*.12,...settings.layers.map(l=>l.width))+settings.blur*2+
    (settings.shadow?Math.max(Math.abs(settings.x),Math.abs(settings.y))+settings.softness*2:0);
  preview.setAttribute('viewBox',[b.x-pad,b.y-pad,b.width+pad*2,b.height+pad*2].join(' '));
 }
 function input(obj,k,label,type,min,max){
  const el=document.createElement('input');el.type=type;el.title=label;el.setAttribute('aria-label',label);
  if(type==='checkbox')el.checked=obj[k];else el.value=obj[k];
  if(type==='number')Object.assign(el,{min,max,step:'any'});
  el.oninput=()=>{
   if(type==='number'&&!Number.isFinite(el.valueAsNumber))return;
   obj[k]=type==='checkbox'?el.checked:type==='color'?el.value:clamp(+el.value,min,max);
   refresh();
  };
  el.onchange=()=>{if(type==='number')el.value=obj[k]};
  return el;
 }
 for(const kind of ['Fill','Stroke'])add.append(btn('+ '+kind,()=>{
  if(settings.layers.length<32){settings.layers.push(layer(kind));render()}
 }));
 add.append(btn('Reset',()=>{settings.layers=[layer('Base')];settings.blur=0;settings.shadow=false;render()}));
 function render(){
  const list=settings.layers;
  rows.replaceChildren();effects.replaceChildren();
  list.forEach((l,i)=>{
   const row=document.createElement('div');row.className='lookRow';
   const move=delta=>{list.splice(i,1);list.splice(i+delta,0,l);render()};
   const up=btn('Move up',()=>move(1)),down=btn('Move down',()=>move(-1));
   up.textContent='↑';down.textContent='↓';up.disabled=i===list.length-1;down.disabled=!i;
   row.append(input(l,'visible','Show '+l.kind,'checkbox'),l.kind);
   if(l.kind!=='Base')row.append(input(l,'color',l.kind+' color','color'));
   if(l.kind==='Stroke')row.append(input(l,'width','Stroke width','number',.5,160),'pt');
   const gap=document.createElement('span');gap.style.flex='1';
   row.append(gap,input(l,'opacity',l.kind+' opacity','number',0,100),'%',up,down);
   if(l.kind!=='Base'){
    const remove=btn('Remove '+l.kind,()=>{list.splice(i,1);render()});remove.textContent='×';row.append(remove);
   }
   rows.prepend(row);
  });
  for(const [k,label,type,min,max] of [['blur','Blur','number',0,100],['shadow','Shadow','checkbox'],['ink','Color','color'],['x','X','number',-500,500],['y','Y','number',-500,500],['softness','Softness','number',0,100]]){
   const tag=document.createElement('label');tag.append(label,input(settings,k,label,type,min,max));effects.append(tag);
  }
  refresh();
 }
 function commit(mode){
  const before=snapshot();
  const group=stacked?target:document.createElementNS(ns,'g');
  if(!stacked)target.replaceWith(group);
  paintAppearance(group,base,settings);
  if(mode==='release'){
   const t=[group.getAttribute('transform'),base.getAttribute('transform')].filter(Boolean).join(' ');
   if(t)base.setAttribute('transform',t);
   if(group.hasAttribute('opacity'))base.setAttribute('opacity',+group.getAttribute('opacity')*Number(base.getAttribute('opacity')??1));
   group.replaceWith(base);select(base);
  }else{
   if(mode==='expand'){delete group.dataset.appearance;group.querySelector('[data-base-paint]').removeAttribute('data-base-paint')}
   select(group);
  }
  modal.close();remember(before);
 }
 if(stacked)footer.append(btn('Restore base',()=>commit('release')),btn('Expand',()=>commit('expand')));
 footer.append(btn('Cancel',()=>modal.close()),btn('Apply appearance',()=>commit('apply')));
 render();
};
