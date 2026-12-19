'use strict';
function repeatControls(){
 const button=$('repeatEdit'),plan=selected?.dataset.repeatPlan;
 const ok=n=>!layerBlocked(n)&&!n.closest('[data-master],[data-live]')&&!n.querySelector('defs,[data-layer-lock],[data-master]');
 const blend=picked.length===2&&picked.every(n=>n.parentNode===selected.parentNode&&ok(n)&&readShape(n));
 button.hidden=!(blend||picked.length===1&&(plan||ok(selected)));
 button.textContent=blend?'Blend…':plan?'Edit '+JSON.parse(plan).mode+'…':'Repeat…';
}
$('repeatEdit').onclick=openRepeat;
function repeatCopy(n){
 const copy=n.cloneNode(true);
 for(const el of [copy,...copy.querySelectorAll('*')]){
  el.removeAttribute('id');el.removeAttribute('data-selected');
 }
 return copy;
}
function blendSource(n){
 const matrix=n.parentNode.getScreenCTM().inverse().multiply(n.getScreenCTM());
 const parts=parseShape(n);
 if(parts?.length!==1)return null;
 const part=parts[0];
 for(const a of part.nodes)for(const k of ['p','in','out'])a[k]=mapPoint(matrix,a[k]);
 const css=getComputedStyle(n);
 const color=k=>css[k]==='none'?null:css[k].startsWith('rgb')?css[k].match(/[\d.]+/g).slice(0,3).map(Number):undefined;
 return {part,matrix,fill:color('fill'),stroke:color('stroke'),weight:parseFloat(css.strokeWidth),opacity:+css.opacity};
}
function blendSteps(nodes){
 const [a,b]=nodes.map(blendSource);
 if(!a||!b||a.part.closed!==b.part.closed||[a.fill,b.fill,a.stroke,b.stroke].includes(undefined))return null;
 if(a.part.nodes.length!==b.part.nodes.length){
  for(const [i,source] of [a,b].entries()){
   const n=nodes[i],length=n.getTotalLength();
   source.part.nodes=Array.from({length:128},(_,j)=>anchor(mapPoint(source.matrix,n.getPointAtLength(length*j/(source.part.closed?128:127)))));
  }
 }
 return t=>{
  const step=document.createElementNS(ns,'path'),mix=(x,y)=>x+(y-x)*t;
  const part={closed:a.part.closed,nodes:a.part.nodes.map((node,i)=>{
   const next={};for(const k of ['p','in','out'])next[k]=lerp(node[k],b.part.nodes[i][k],t);
   return next;
  })};
  attrs(step,{d:pathString([part]),opacity:mix(a.opacity,b.opacity),'stroke-width':mix(a.weight,b.weight)});
  for(const k of ['fill','stroke']){
   const start=a[k]||b[k],end=b[k]||a[k];
   step.setAttribute(k,start?gradientHex(start.map((v,i)=>mix(v,end[i]))):'none');
   step.setAttribute(k+'-opacity',mix(a[k]?1:0,b[k]?1:0));
  }
  return step;
 };
}
function openRepeat(){
 if(modal.open||$('repeatEdit').hidden)return;
 const target=selected,editing=!!target.dataset.repeatPlan;
 const s=editing?JSON.parse(target.dataset.repeatPlan):{mode:picked.length===2?'Blend':'Grid',rows:3,columns:4,gap:16,radius:160,count:12,angle:360,axis:'Right',rotation:0,scale:100};
 const blend=s.mode==='Blend';
 const nodes=editing?(blend?[target.firstElementChild,target.lastElementChild]:[target.firstElementChild]):ordered();
 const step=blend&&blendSteps(nodes);
 if(blend&&!step){dialog('Blend',document.createTextNode('Choose two single contours with solid colors. Both must be open or both closed.'));return}
 const root=document.createElement('div');root.className='repeatStudio';
 root.innerHTML='<svg aria-label="Repeat preview"><g/></svg><div class="typeFields"></div><div class="gradFooter"></div>';
 dialog(blend?'Blend':'Repeat',root);
 const [preview,fields,footer]=root.children;
 function field(name,key,options,min,max,modes){
  const label=document.createElement('label'),input=document.createElement(options?'select':'input');
  label.textContent=name;input.setAttribute('aria-label',name);
  if(options)for(const v of options)input.add(new Option(v,v));
  else Object.assign(input,{type:'number',min,max,required:true,step:['count','columns','rows'].includes(key)?1:'any'});
  input.value=s[key];label.append(input);fields.append(label);
  if(modes)label.dataset.modes=modes;
  input.oninput=()=>{if(input.validity.valid){s[key]=options?input.value:+input.value;draw()}};
 }
 if(blend)field('Intermediate steps','count',null,1,128);
 else{
  field('Layout','mode',['Grid','Brick','Radial','Mirror']);
  field('Columns','columns',null,1,24,'Grid Brick');
  field('Rows','rows',null,1,24,'Grid Brick');
  field('Gap','gap',null,-1000,5000,'Grid Brick Mirror');
  field('Instances','count',null,2,128,'Radial');
  field('Radius','radius',null,0,5000,'Radial');
  field('Arc °','angle',null,-360,360,'Radial');
  field('Reflect toward','axis',['Right','Below'],null,null,'Mirror');
  field('Rotation per copy °','rotation',null,-360,360,'Grid Brick Radial');
  field('Final scale %','scale',null,1,1000,'Grid Brick Radial');
 }
 function draw(){
  for(const label of fields.children){
   label.hidden=!!label.dataset.modes&&!label.dataset.modes.includes(s.mode);
   label.lastChild.disabled=label.hidden;
  }
  const g=preview.firstElementChild,first=repeatCopy(nodes[0]);
  g.replaceChildren(first);
  if(blend){
   for(let i=1;i<=s.count;i++)g.append(step(i/(s.count+1)));
   g.append(repeatCopy(nodes[1]));
  }else{
   const b=g.getBBox(),x=b.x+b.width/2,y=b.y+b.height/2;
   const count=s.mode==='Mirror'?2:s.mode==='Radial'?s.count:s.rows*s.columns;
   for(let i=1;i<count;i++){
    const n=repeatCopy(first),row=Math.floor(i/s.columns);
    let m=new DOMMatrix();
    if(s.mode==='Mirror'){
     m=s.axis==='Right'?m.translate(2*(b.x+b.width)+s.gap,0).scale(-1,1):m.translate(0,2*(b.y+b.height)+s.gap).scale(1,-1);
    }else{
     if(s.mode==='Radial'){
      const angle=s.angle*i/(Math.abs(s.angle)===360?count:count-1);
      m=m.translate(x,y+s.radius).rotate(angle).translate(-x,-y-s.radius);
     }else m=m.translate((i%s.columns+(s.mode==='Brick'&&row%2?.5:0))*(b.width+s.gap),row*(b.height+s.gap));
     m=m.translate(x,y).rotate(i*s.rotation).scale(1+(s.scale/100-1)*i/(count-1)).translate(-x,-y);
    }
    n.setAttribute('transform',matrixString(m)+' '+(first.getAttribute('transform')||''));g.append(n);
   }
  }
  const b=g.getBBox(),pad=Math.max(4,Math.max(b.width,b.height)*.06);
  preview.setAttribute('viewBox',[b.x-pad,b.y-pad,b.width+2*pad,b.height+2*pad].join(' '));
 }
 function commit(mode){
  for(const el of fields.querySelectorAll('input'))if(!el.reportValidity())return;
  const before=snapshot(),g=editing?target:document.createElementNS(ns,'g');
  if(!editing)nodes.at(-1).after(g);
  if(mode==='release'){
   for(const n of nodes){
    const t=[g.getAttribute('transform'),n.getAttribute('transform')].filter(Boolean).join(' ');
    if(t)n.setAttribute('transform',t);
    if(g.hasAttribute('opacity'))n.setAttribute('opacity',+g.getAttribute('opacity')*Number(n.getAttribute('opacity')??1));
    g.before(n);
   }
   g.remove();setPicked(nodes);
  }else{
   const copies=[...preview.firstElementChild.children].slice(1,blend?-1:undefined);
   g.replaceChildren(nodes[0],...copies,...nodes.slice(1));
   if(mode==='expand')delete g.dataset.repeatPlan;else g.dataset.repeatPlan=JSON.stringify(s);
   select(g);
  }
  modal.close();remember(before);
 }
 if(editing)footer.append(btn('Release',()=>commit('release')),btn('Expand',()=>commit('expand')));
 footer.append(btn('Cancel',()=>modal.close()),btn('Apply',()=>commit('apply')));
 draw();
}
