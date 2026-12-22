'use strict';
function traceControls(){
 $('traceEdit').hidden=!(picked.length===1&&selected?.localName==='image'&&!layerBlocked(selected));
}
$('traceEdit').onclick=openTrace;
async function openTrace(){
 const source=selected,img=new Image();
 if(!source||source.localName!=='image'||modal.open)return;
 img.src=source.href.baseVal;
 try{await img.decode()}catch{$('hint').textContent='Unable to decode this image.';return}
 if(!source.isConnected||modal.open)return;
 const root=document.createElement('div');root.className='traceStudio';
 root.innerHTML='<div class="gradModes"></div><svg aria-label="Image trace preview"></svg><div class="typeFields"></div><output></output><div class="gradFooter"></div>';
 dialog('Image Trace',root);
 const [modes,preview,fields,status,footer]=root.children;
 const presets={
  'Logo':['Color',6,480,12,60,true],
  'High fidelity':['Color',32,720,4,75,false],
  'Limited palette':['Color',4,320,24,45,false],
  'Grayscale':['Grayscale',12,480,8,55,false],
  'Low fidelity':['Color',8,320,32,82,false],
  'Silhouette':['Black & White',2,640,12,76,false,200],
  'Line art':['Black & White',2,640,3,70,false],
  'Pixel art':['Color',32,320,1,0,false]
 };
 let view='Trace',worker,timer,w,h,paths=[];
 function field(name,options,min,max){
  const label=document.createElement('label'),el=document.createElement(options?'select':'input');
  label.textContent=name;el.setAttribute('aria-label',name);
  if(options)for(const v of options)el.add(new Option(v,v));
  else if(min!==undefined)Object.assign(el,{type:'number',min,max,required:true});
  else el.type='checkbox';
  label.append(el);fields.append(label);el.oninput=queue;return el;
 }
 const preset=field('Preset',Object.keys(presets)),mode=field('Mode',['Color','Grayscale','Black & White']),
 levels=field('Colors / levels',null,2,64),resolution=field('Resolution (px)',null,32,800),
 noise=field('Noise (px²)',null,1,100),smooth=field('Smoothing %',null,0,100),white=field('Ignore white'),
 auto=field('Auto threshold'),threshold=field('Threshold',null,1,254);
 const whiteCutoff=field('White threshold',null,128,255);whiteCutoff.value=245;
 auto.checked=true;threshold.value=128;
 preset.oninput=()=>{
  const [m,l,r,n,s,i,cut]=presets[preset.value];
  mode.value=m;levels.value=l;resolution.value=r;noise.value=n;smooth.value=s;white.checked=i;auto.checked=!cut;threshold.value=cut||128;whiteCutoff.value=presets[preset.value][7]||245;queue();
 };
 const key='vectenvo.trace.presets.1',custom=new Map();
 function add(name,values){
  custom.set(name,values);presets[name]=values;preset.add(new Option(name,name));
 }
 function unique(name){
  return typeof name==='string'&&name.trim()&&name.length<=60&&!(name in presets);
 }
 try{
  for(const [name,v] of JSON.parse(localStorage.getItem(key)||'[]')){
   if(!unique(name)||!Array.isArray(v)||![...mode.options].some(o=>o.value===v[0]))continue;
   if(![levels,resolution,noise,smooth].every((el,i)=>Number.isInteger(v[i+1])&&v[i+1]>=+el.min&&v[i+1]<=+el.max))continue;
   if(typeof v[5]==='boolean'&&(v[6]===null||Number.isInteger(v[6])&&v[6]>0&&v[6]<255))add(name,v);
  }
 }catch{status.textContent='Saved presets unavailable.'}
 function persist(next){
  try{localStorage.setItem(key,JSON.stringify([...next]));return true}
  catch{alert('Unable to store presets in this browser.');return false}
 }
 const save=btn('Save preset…',()=>{
  if(![levels,resolution,noise,smooth,threshold].every(el=>el.reportValidity()))return;
  const name=prompt('Name this Image Trace preset')?.trim();
  if(!name)return;
  if(!unique(name))return alert('Choose a unique name up to 60 characters.');
  const v=[mode.value,+levels.value,+resolution.value,+noise.value,+smooth.value,white.checked,auto.checked?null:+threshold.value,+whiteCutoff.value];
  if(!persist(new Map(custom).set(name,v)))return;
  add(name,v);preset.value=name;remove.disabled=false;
 });
 const remove=btn('Delete preset',()=>{
  const name=preset.value;
  if(!custom.has(name)||!confirm('Delete '+name+'?'))return;
  const next=new Map(custom);next.delete(name);
  if(!persist(next))return;
  custom.delete(name);delete presets[name];preset.remove(preset.selectedIndex);preset.value='Logo';remove.disabled=true;preset.oninput();
 });
 remove.disabled=true;
 preset.addEventListener('input',()=>{remove.disabled=!custom.has(preset.value)});
 fields.append(save,remove);
 function render(){
  preview.replaceChildren();
  for(const b of modes.children)b.setAttribute('aria-pressed',b.textContent===view);
  preview.setAttribute('viewBox',[0,0,w,h].join(' '));
  if(view==='Original')effectNode(preview,'image',{href:img.src,width:w,height:h});
  else for(const p of paths)effectNode(preview,'path',view==='Trace'?{...p,'fill-rule':'evenodd'}:{d:p.d,stroke:'#1468dc',fill:'none','stroke-width':1,'vector-effect':'non-scaling-stroke'});
 }
 for(const name of ['Original','Trace','Outlines'])modes.append(btn(name,()=>{view=name;render()}));
 function stop(){clearTimeout(timer);worker?.terminate()}
 modal.addEventListener('close',stop,{once:true});
 function queue(){
  stop();expand.disabled=true;
  const mono=mode.value==='Black & White';
  levels.parentNode.hidden=mono;auto.parentNode.hidden=!mono;threshold.parentNode.hidden=!mono||auto.checked;
  white.parentNode.hidden=mono;whiteCutoff.parentNode.hidden=mono||!white.checked;
  if([...fields.querySelectorAll('input')].some(n=>!n.parentNode.hidden&&!n.validity.valid)){status.textContent='Check the numeric ranges.';return}
  status.textContent='Tracing…';
  timer=setTimeout(()=>{
   try{
    const k=Math.min(1,+resolution.value/Math.max(img.width,img.height));
    w=Math.max(1,Math.round(k*img.width));h=Math.max(1,Math.round(k*img.height));
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,w,h);
    const {data}=ctx.getImageData(0,0,w,h);
    worker=new Worker('/vectenvo/trace-worker.js?v=57');
    worker.onerror=()=>{status.textContent='Trace unavailable. Try a smaller image.'};
    worker.onmessage=({data:result})=>{
     worker.terminate();paths=result.paths||[];render();expand.disabled=!paths.length;
     status.textContent=result.error||(!paths.length?'No paths found. Adjust the settings.':paths.length+' color paths · '+w+' × '+h+(mono?' · threshold '+result.cut:''));
    };
    worker.postMessage({w,h,data,mode:mode.value,levels:+levels.value||2,cut:+threshold.value,auto:auto.checked,white:!mono&&white.checked,whiteCutoff:+whiteCutoff.value,noise:+noise.value,smooth:+smooth.value},[data.buffer]);
   }catch{status.textContent='Unable to trace this image.'}
  },120);
 }
 const expand=btn('Expand',()=>{
  if(!source.isConnected||!paths.length)return;
  const before=snapshot(),b=source.getBBox();
  const result=paths.map(p=>{
   const n=document.createElementNS(ns,'path');
   attrs(n,{...p,'fill-rule':'evenodd',transform:(source.getAttribute('transform')||'')+' translate('+b.x+' '+b.y+') scale('+b.width/w+' '+b.height/h+')'});
   if(source.hasAttribute('opacity'))n.setAttribute('opacity',source.getAttribute('opacity'));
   return n;
  });
  source.replaceWith(...result);modal.close();setPicked(result);remember(before);
 });
 footer.append(btn('Cancel',()=>modal.close()),expand);preset.oninput();
}
