'use strict';
function appearanceControls(){
 maskControls();
 const stacked=!!selected?.dataset.appearance;
 $('appearanceEdit').hidden=!(picked.length===1 && (stacked ||
  /^(rect|circle|ellipse|polygon|polyline|line|path)$/.test(selected?.localName)));
 for(const name of ['fill','stroke','weight']){
  $(name).disabled=$('top'+name).disabled=stacked;
 }
}
function paintAppearance(group,base,settings){
 const active={...settings};
 for(const key of ['blur','shadow','inner','outer','feather']){
  if(settings.bypass||settings.muted?.includes(key))active[key]=0;
 }
 const {layers,blur,shadow,x,y,softness,ink}=active;
 group.style.isolation='isolate';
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
  wrap.style.mixBlendMode=layer.blend||"normal";
  wrap.append(part);group.append(wrap);
 }
 applyLiveEffects(group,active);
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
  syncStyles();
 }
 function storeStyles(list){
  try{localStorage.setItem(key,JSON.stringify(list));styles=list;options();return true}
  catch{alert('Unable to save styles in this browser.');return false}
 }
 options();
 function syncStyles(){shelf.querySelectorAll('button').forEach(b=>{if(b.title!=='Save style')b.disabled=picker.value===''});}
 picker.onchange=()=>{syncStyles();if(picker.value!==''){settings=structuredClone(styles[+picker.value].settings);render()}};
 shelf.append(picker,btn('Save style',()=>{
  const name=prompt('Graphic style name')?.trim();
  if(!name)return;
  if(styles.some(s=>s.name===name)&&!confirm('Replace this graphic style?'))return;
  if(storeStyles([...styles.filter(s=>s.name!==name),{name,settings:structuredClone(settings)}]))picker.value=styles.length-1;syncStyles();
 }),btn('Delete style',()=>{
  if(picker.value!==''&&confirm('Delete saved style?'))storeStyles(styles.filter((_,i)=>i!==+picker.value));
 }));
 function manageStyle(copy){
  if(picker.value==='')return;
  const i=+picker.value,item=styles[i];
  const name=prompt(copy?'Duplicate graphic style':'Rename graphic style',item.name+(copy?' copy':''))?.trim();
  if(!name||(!copy&&name===item.name))return;
  if(styles.some(s=>s.name===name)){alert('That style name is already in use.');return}
  const list=styles.slice(),entry={name,settings:structuredClone(item.settings)};
  if(copy)list.splice(i+1,0,entry);else list[i]=entry;
  if(storeStyles(list)){picker.value=String(i+Number(copy));syncStyles()}
 }
 const rename=btn('Rename style',()=>manageStyle(false)),copyStyle=btn('Duplicate style',()=>manageStyle(true));
 shelf.append(rename,copyStyle);syncStyles();
 function refresh(){
  const g=preview.firstElementChild;
  paintAppearance(g,base,settings);
  g.querySelectorAll('[id]:not(filter)').forEach(n=>n.removeAttribute('id'));
  const b=g.getBBox(),pad=3*Math.max(settings.outer||0,settings.inner||0,settings.feather||0)+Math.max(12,Math.max(b.width,b.height)*.12,...settings.layers.map(l=>l.width))+settings.blur*2+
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
   const toggle=effects.querySelector('[data-switch="'+k+'"]');
   if(obj===settings&&toggle)toggle.hidden=!obj[k];
   refresh();
  };
  el.onchange=()=>{
   if(type==='number')el.value=obj[k];

  };
  return el;
 }
 for(const kind of ['Fill','Stroke'])add.append(btn('+ '+kind,()=>{
  if(settings.layers.length<32){settings.layers.push(layer(kind));render()}
 }));
 add.append(btn('Show all',()=>{settings.layers.forEach(l=>l.visible=true);render()}));
 add.append(btn('Reset',()=>{settings.layers=[layer('Base')];resetEffects();settings.blend="normal";render()}));
 function resetEffects(){
  Object.assign(settings,{blur:0,shadow:false,ink:'#171b36',x:8,y:10,softness:8,inner:0,outer:0,feather:0,glow:'#ffce42',muted:[],bypass:false});
 }
 function render(){
  settings={...effectDefaults,...settings};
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
   const mode=document.createElement('select');mode.setAttribute('aria-label',l.kind+' blend');
   for(const value of blendModes)mode.add(new Option(value.replaceAll('-',' '),value));
   mode.value=l.blend||'normal';mode.onchange=()=>{l.blend=mode.value;refresh()};
   const solo=btn('Solo '+l.kind,()=>{list.forEach(item=>item.visible=item===l);render()});
   solo.textContent='Solo';row.append(mode,solo);
   if(l.kind!=='Base'){
    const duplicate=btn('Duplicate '+l.kind,()=>{list.splice(i+1,0,structuredClone(l));render()});
    duplicate.disabled=list.length>=32;duplicate.textContent='⧉';row.append(duplicate);
   }
   const gap=document.createElement('span');gap.style.flex='1';
   row.append(gap,input(l,'opacity',l.kind+' opacity','number',0,100),'%',up,down);
   if(l.kind!=='Base'){
    const remove=btn('Remove '+l.kind,()=>{list.splice(i,1);render()});remove.textContent='×';row.append(remove);
   }
   rows.prepend(row);
  });
  for(const [k,label,type,min,max] of [['blur','Blur','number',0,100],['shadow','Shadow','checkbox'],['ink','Color','color'],['x','X','number',-500,500],['y','Y','number',-500,500],['softness','Softness','number',0,100],['inner','Inner glow','number',0,100],['outer','Outer glow','number',0,100],['feather','Feather','number',0,100],['glow','Glow color','color']]){
   const tag=document.createElement('label');tag.append(label,input(settings,k,label,type,min,max));effects.append(tag);
  }
  const blend=document.createElement('select');blend.setAttribute('aria-label','Blend mode');
  for(const mode of blendModes)blend.add(new Option(mode,mode));
  blend.value=settings.blend;
  blend.onchange=()=>{settings.blend=blend.value;refresh()};
  effects.append(blend);
  const switches=document.createElement('div');switches.className='effectSwitches';
  switches.append(btn(settings.bypass?'Enable effects':'Bypass effects',()=>{settings.bypass=!settings.bypass;render()}),
    btn('Reset effects',()=>{resetEffects();render()}));
  for(const key of ['blur','shadow','inner','outer','feather']){

   const off=settings.muted?.includes(key);
   const toggle=btn((off?'Enable ':'Disable ')+(['inner','outer'].includes(key)?key+' glow':key),()=>{
    settings.muted=off?settings.muted.filter(k=>k!==key):[...(settings.muted||[]),key];render();
   });
   toggle.dataset.switch=key;toggle.hidden=!settings[key];toggle.disabled=!!settings.bypass;switches.append(toggle);
  }
  effects.append(switches);refresh();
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

const effectDefaults={inner:0,outer:0,feather:0,glow:'#ffce42',blend:'normal'};
const blendModes='normal multiply screen overlay darken lighten color-dodge color-burn hard-light soft-light difference exclusion hue saturation color luminosity'.split(' ');
function effectNode(parent,tag,values={}){
 const n=document.createElementNS(ns,tag);attrs(n,values);parent.append(n);return n;
}
function applyLiveEffects(group,s){
 group.style.mixBlendMode=s.blend||'normal';
 if(!s.inner&&!s.outer&&!s.feather)return;
 const id='fx-'+crypto.randomUUID();
 const filter=effectNode(effectNode(group,'defs'),'filter',{id,x:'-200%',y:'-200%',width:'500%',height:'500%','color-interpolation-filters':'sRGB'});
 let source='SourceGraphic';
 if(s.inner){
  effectNode(filter,'feGaussianBlur',{in:'SourceAlpha',stdDeviation:s.inner,result:'soft'});
  effectNode(filter,'feComposite',{in:'SourceAlpha',in2:'soft',operator:'out',result:'rim'});
  effectNode(filter,'feFlood',{'flood-color':s.glow,result:'color'});
  effectNode(filter,'feComposite',{in:'color',in2:'rim',operator:'in',result:'tint'});
  effectNode(filter,'feComposite',{in:'tint',in2:source,operator:'over',result:'inside'});
  source='inside';
 }
 if(s.feather){
  effectNode(filter,'feGaussianBlur',{in:'SourceAlpha',stdDeviation:s.feather,result:'edge'});
  const transfer=effectNode(filter,'feComponentTransfer',{in:'edge',result:'fade'});
  effectNode(transfer,'feFuncA',{type:'linear',slope:2,intercept:-1});
  effectNode(filter,'feComposite',{in:source,in2:'fade',operator:'in',result:'feathered'});
  source='feathered';
 }
 if(s.outer)effectNode(filter,'feDropShadow',{in:source,dx:0,dy:0,stdDeviation:s.outer,'flood-color':s.glow});
 group.style.filter=('url(#'+id+') '+group.style.filter).trim();
}
function renewPaintRefs(root){
 for(const n of [root,...root.querySelectorAll('[data-master]')]){
  if(n.dataset.master){n.dataset.detached=n.dataset.master;delete n.dataset.master;delete n.dataset.localAlpha}
 }
 for(const clip of root.querySelectorAll('clipPath[id^="vc-"]')){
  clip.id='vc-'+crypto.randomUUID();
  clip.parentNode.parentNode.lastElementChild.setAttribute('clip-path','url(#'+clip.id+')');
 }
 for(const n of root.querySelectorAll('filter[id^="fx-"],mask[id^="vm-"]')){
  const old=n.id;n.id=old.slice(0,3)+crypto.randomUUID();
  const owner=n.parentNode.parentNode;
  if(n.localName==='filter')owner.style.filter=owner.style.filter.replace(old,n.id);
  else updateMask(owner);
 }
}
function updateMask(group){
 const mask=group.querySelector(':scope > defs > mask'),art=group.lastElementChild;
 mask.style.maskType=group.dataset.veMask;
 const effects=[];
 if(group.dataset.veMask==='luminance'&&group.dataset.invert==='yes')effects.push('invert(1)');
 if(+group.dataset.feather>0)effects.push('blur('+Number(group.dataset.feather)+'px)');
 mask.firstElementChild.style.filter=effects.join(' ');
 mask.firstElementChild.style.opacity=group.dataset.density||'';
 const dx=Number(group.dataset.maskX)||0,dy=Number(group.dataset.maskY)||0;
 if(dx||dy)mask.firstElementChild.setAttribute('transform','translate('+dx+' '+dy+')');
 else mask.firstElementChild.removeAttribute('transform');
 if(group.dataset.disabled==='yes')art.removeAttribute('mask');
 else art.setAttribute('mask','url(#'+mask.id+')');
}
function maskControls(){
 const panel=$('maskTools'),group=selected;
 panel.replaceChildren();panel.hidden=true;
 function action(name,fn){
  panel.hidden=false;
  panel.append(btn(name,()=>{
   const before=snapshot();fn();remember(before);maskControls();
  }));
 }
 if(picked.length===1&&group?.dataset.veMask){
  const lum=group.dataset.veMask==='luminance';
  action(lum?'Use alpha':'Use luminance',()=>{
   group.dataset.veMask=lum?'alpha':'luminance';updateMask(group);
  });
  if(lum)action(group.dataset.invert==='yes'?'Restore luminance':'Invert luminance',()=>{
   group.dataset.invert=group.dataset.invert==='yes'?'no':'yes';updateMask(group);
  });
  action(group.dataset.disabled==='yes'?'Enable mask':'Disable mask',()=>{
   group.dataset.disabled=group.dataset.disabled==='yes'?'no':'yes';updateMask(group);
  });
  action('Reset mask',()=>{
   for(const key of ['invert','disabled','feather','density','maskX','maskY'])delete group.dataset[key];
   group.dataset.veMask='luminance';updateMask(group);
  });
  for(const [name,key,max,initial,min=0] of [['Feather (px)','feather',100,0],['Mask density (%)','density',100,100],
    ['Mask X (px)','maskX',100000,0,-100000],['Mask Y (px)','maskY',100000,0,-100000]]){
   const field=document.createElement('input'),label=document.createElement('label');
   label.textContent=name;field.type='number';field.min=min;field.max=max;
   const factor=key==='density'?100:1;
   field.value=group.dataset[key]==null?initial:Math.round(+group.dataset[key]*factor);
   field.onchange=()=>{
    const before=snapshot();field.value=clamp(+field.value,min,max);
    group.dataset[key]=field.value/factor;updateMask(group);remember(before);
   };
   label.append(field);panel.append(label);
  }
  action('Release mask',()=>{
   const shape=group.querySelector(':scope > defs > mask > g').firstElementChild;
   const offset=shape.parentNode.getAttribute('transform');
   if(offset)shape.setAttribute('transform',[offset,shape.getAttribute('transform')].filter(Boolean).join(' '));
   const nodes=[...group.lastElementChild.children,shape];
   for(const n of nodes){
    const transform=[group.getAttribute('transform'),n.getAttribute('transform')].filter(Boolean).join(' ');
    if(transform)n.setAttribute('transform',transform);
    if(group.hasAttribute('opacity')&&n!==shape)n.setAttribute('opacity',+group.getAttribute('opacity')*Number(n.getAttribute('opacity')??1));
   }
   group.replaceWith(...nodes);setPicked(nodes);
  });
 }else if(picked.length>1&&picked.every(n=>n.parentNode===picked[0].parentNode&&!n.dataset.live&&!n.dataset.veMask)){
  const nodes=ordered(),shape=nodes.pop();
  if(!/^(rect|circle|ellipse|path|polygon|text|g)$/.test(shape.localName))return;
  action('Make opacity mask',()=>{
   const wrapper=document.createElementNS(ns,'g');wrapper.dataset.veMask='luminance';
   shape.before(wrapper);
   const mask=effectNode(effectNode(wrapper,'defs'),'mask',{id:'vm-'+crypto.randomUUID(),x:'-100%',y:'-100%',width:'300%',height:'300%'});
   effectNode(mask,'g').append(shape);effectNode(wrapper,'g').append(...nodes);
   updateMask(wrapper);select(wrapper);
  });
  panel.firstChild.title='Top object masks the selection. White reveals, black hides.';
 }
}
