'use strict'
const keyLimits={
 hue:['Hue',0,359,24],width:['Radius',0,180,24],soft:['Feather',0,90,12],
 sMin:['Sat min',0,100,10],sMax:['Sat max',0,100,100],
 lMin:['Light min',0,100,0],lMax:['Light max',0,100,100],
 rotate:['Hue shift',-180,180,0],sat:['Saturation',0,200,100],light:['Lightness',-100,100,0]
}
const freshKey=()=>Object.fromEntries(Object.entries(keyLimits).map(([k,v])=>[k,v[3]]))
let gradeBuffer=null,matteClip=null,picker=null
function checkExtendedGrade(g){
 if(g.intensity!==undefined&&(!Number.isInteger(g.intensity)||g.intensity<0||g.intensity>100))throw Error('Invalid look intensity')
 if(g.smooth!==undefined&&typeof g.smooth!=='boolean')throw Error('Invalid curve mode')
 if(g.tones!==undefined&&(!Array.isArray(g.tones)||g.tones.length!==3||!g.tones.every(x=>Number.isFinite(x)&&Math.abs(x)<=50)))throw Error('Invalid wheel levels')
 const m=g.match
 if(m!==undefined&&(!m||!Number.isInteger(m.amount)||m.amount<0||m.amount>100||typeof m.protect!=='boolean'||!Array.isArray(m.rgb)||m.rgb.length!==3||m.rgb.some(a=>!Array.isArray(a)||a.length!==2||!a.every(Number.isFinite)||a[0]<.65||a[0]>1.55||Math.abs(a[1])>220)))throw Error('Invalid shot match')
 const k=g.secondary
 if(k?.invert!==undefined&&typeof k.invert!=='boolean')throw Error('Invalid colour selection')
 if(k===undefined)return
 if(!k||Object.entries(keyLimits).some(([id,[,min,max]])=>!Number.isFinite(k[id])||k[id]<min||k[id]>max)||k.sMin>k.sMax||k.lMin>k.lMax)throw Error('Invalid HSL key')
}
// Hermite interpolation with zero slope at turning points.
function smoothCurve(points){
 const slopes=points.slice(1).map(([x,y],i)=>(y-points[i][1])/(x-points[i][0]))
 const m=points.map((_,i)=>{
  if(!i)return slopes[0]
  if(i===slopes.length)return slopes[i-1]
  const a=slopes[i-1],b=slopes[i]
  return a*b<=0?0:2*a*b/(a+b)
 })
 const table=new Uint8ClampedArray(256)
 for(let i=0;i<slopes.length;i++){
  const [x,y]=points[i],[u,v]=points[i+1],span=u-x
  for(let j=x;j<=u;j++){
   const t=(j-x)/span
   table[j]=y+(v-y)*t*t*(3-2*t)+span*t*(1-t)*((1-t)*m[i]-t*m[i+1])
  }
 }
 return table
}
function hueAngle(r,g,b,hi,delta){
 if(!delta)return 0
 const q=hi===r?(g-b)/delta:hi===g?(b-r)/delta+2:(r-g)/delta+4
 return q*60+(q<0?360:0)
}
function component(h,c,m){
 const k=h>=6?h-6:h
 return (m+c*Math.max(0,Math.min(k,4-k,1)))*255
}
function secondaryPixels(d,key,matte){
 const {hue,width,soft,sMin,sMax,lMin,lMax,rotate,sat,light}=key
 for(let i=0;i<d.length;i+=4){
  const r=d[i],g=d[i+1],b=d[i+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b)
  const delta=hi-lo,l=(hi+lo)/510,s=delta?delta/(255-Math.abs(hi+lo-255)):0
  const h=hueAngle(r,g,b,hi,delta),dif=Math.abs(h-hue)
  const outside=Math.max(Math.min(dif,360-dif)-width,(sMin-s*100)*1.8,(s*100-sMax)*1.8,(lMin-l*100)*1.8,(l*100-lMax)*1.8)
  let weight=outside<=0?1:outside>=soft?0:1-outside/soft
  weight=weight*weight*(3-2*weight)
  if(key.invert)weight=1-weight
  if(matte){d[i]=d[i+1]=d[i+2]=255*weight;continue}
  if(!weight)continue
  const a=((h+rotate*weight+360)%360)/60
  const v=Math.min(1,Math.max(0,l+light*weight/100))
  const c=(1-Math.abs(2*v-1))*Math.min(1,s*(1+(sat/100-1)*weight)),m=v-c/2
  d[i]=component(a+2,c,m);d[i+1]=component(a,c,m);d[i+2]=component(a+4,c,m)
 }
}
const cubeDB=()=>{
 const r=indexedDB.open('studio-grade-library',1)
 return new Promise((resolve,reject)=>{
  r.onupgradeneeded=()=>r.result.createObjectStore('cubes',{keyPath:'name'})
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
 })
}
async function cubeAction(op,arg){
 const db=await cubeDB()
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('cubes',op==='put'||op==='delete'?'readwrite':'readonly')
   const s=tx.objectStore('cubes'),req=op==='getAllKeys'?s.getAllKeys():s[op](arg)
   tx.oncomplete=()=>resolve(req.result)
   tx.onabort=()=>reject(tx.error)
  })
 }finally{db.close()}
}
let gradePage=0
function advancedPanel(panel,c,grade,apply,disabled){
 const local=q=>panel.querySelector(q)
 const [compare,wheels,curves,lut]=panel.children
 const secondary=document.createElement('div')
 secondary.className='group'
 const tabs=document.createElement('div')
 tabs.className='gradeTabs gradePages'
 const matching=document.createElement('div')
 matching.className='group';panel.append(matching)
 const renderMatch=matchPanel(matching,c,grade,apply,disabled)
 const looks=document.createElement('div');looks.className='group';panel.append(looks)
 const activateLooks=lookPanel(looks,c,grade,disabled)
 tabs.style.flexWrap='wrap'
 const pages=[wheels,curves,secondary,lut,matching,looks]
 panel.insertBefore(tabs,wheels);panel.insertBefore(secondary,lut)
 const show=i=>{
  gradePage=i;activateLooks(i===5)
  pages.forEach((el,j)=>{el.hidden=j!==i;tabs.children[j].classList.toggle('lit',j===i)})
  if(i!==2){matteClip=null;picker=null;paint()}
 }
 for(const [i,name] of ['Wheels','Curves','HSL','LUT','Match','Looks'].entries()){
  const b=document.createElement('button')
  b.className='mini';b.textContent=name;b.onclick=()=>{show(i);render()}
  tabs.append(b)
 }
 compare.querySelector('.gradeTabs').insertAdjacentHTML('beforeend','<button class="mini" id="copyGrade">Copy</button><button class="mini" id="pasteGrade">Paste</button>')
 local('#copyGrade').onclick=()=>{
  gradeBuffer=structuredClone({grade,look:c.look,brightness:c.brightness,contrast:c.contrast,saturation:c.saturation})
  toast('Grade copied')
 }
 local('#pasteGrade').onclick=()=>{
  if(!gradeBuffer)return toast('Copy a grade first.')
  if(disabled())return
  stop();mark();Object.assign(c,structuredClone(gradeBuffer));compareView='After';draw()
 }
 const slider=(k,name,lo,hi)=>'<label class="gradeSlider"><span>'+name+'</span><input aria-label="'+name+'" type="range" data-tone="'+k+'" min="'+lo+'" max="'+hi+'"><output></output></label>'
 wheels.insertAdjacentHTML('beforeend','<div class="tonal">Luminance</div>'+['Shadows','Midtones','Highlights'].map((n,i)=>slider(i,n,-50,50)).join(''))
 curves.insertAdjacentHTML('beforeend','<label class="smooth"><input type="checkbox" id="smoothCurve"> Smooth interpolation</label>')
 local('#smoothCurve').onchange=e=>{grade.smooth=e.target.checked;apply()}
 secondary.innerHTML='<div class="row"><b>HSL secondary</b><i class="grow"></i><button class="mini" id="clearKey">Reset</button></div><div class="gradeTabs"><button class="mini" id="sampleHue">Pick color</button><button class="mini" id="maskKey">Show mask</button></div>'+Object.entries(keyLimits).map(([k,[n,lo,hi]])=>(k==='rotate'?'<div class="tonal">Correction</div>':'')+slider(k,n,lo,hi)).join('')
 const ranges={'Skin tones':[24,16,12,12,94],'Foliage':[105,36,16,12,100],'Blue sky':[208,24,14,16,100],'Reds':[0,14,12,20,100]}
 secondary.querySelector('.gradeTabs').insertAdjacentHTML('afterend','<div class="row"><select id="colorRange" aria-label="Color range"><option value="">Select range…</option>'+Object.keys(ranges).map(v=>'<option>'+v+'</option>').join('')+'</select><button class="mini" id="invertKey">Invert</button></div>')
 local('#colorRange').onchange=e=>{
  if(disabled()||!e.target.value)return
  const [hue,width,soft,sMin,sMax]=ranges[e.target.value]
  grade.secondary={...freshKey(),...grade.secondary,hue,width,soft,sMin,sMax,lMin:5,lMax:95,invert:false}
  e.target.value='';picker=null;apply()
 }
 local('#invertKey').onclick=()=>{if(!disabled()){const key=grade.secondary??=freshKey();key.invert=!key.invert;apply()}}
 local('#clearKey').onclick=()=>{delete grade.secondary;matteClip=null;picker=null;apply()}
 local('#maskKey').onclick=()=>{
  if(disabled())return
  if(!grade.secondary){grade.secondary=freshKey();apply()}
  picker=null;matteClip=matteClip===c?null:c;compareView='After';render();paint()
 }
 local('#sampleHue').onclick=()=>{
  if(disabled())return
  if(picker){picker=null;render();paint();return}
  if(at(outputTrack())!==c)return toast('Move the playhead onto the visible selected clip.')
  stop();matteClip=null;compareView='After'
  picker={c,accept:h=>{
   grade.secondary={...(grade.secondary||freshKey()),hue:Math.round(h)%360}
   apply()
  }}
  render();paint()
 }
 for(const el of panel.querySelectorAll('[data-tone]')){
  const k=el.dataset.tone
  let changed=false
  el.oninput=()=>{
   if(disabled())return
   if(k.length===1){grade.tones??=[0,0,0];grade.tones[k]=+el.value}
   else{
    const key=grade.secondary??=freshKey()
    key[k]=+el.value
    if(k.endsWith('Min'))key[k]=Math.min(key[k],key[k[0]+'Max'])
    if(k.endsWith('Max'))key[k]=Math.max(key[k],key[k[0]+'Min'])
   }
   apply(!changed);changed=true
  }
  el.onblur=el.onchange=()=>changed=false
 }
 lut.insertAdjacentHTML('beforeend','<div class="tonal">Local library</div><select aria-label="Saved LUT" id="savedCubes"></select><div class="gradeTabs"><button class="mini" id="keepCube">Save LUT</button><button class="mini" id="useCube">Apply</button><button class="mini" id="forgetCube">Delete</button></div>')
 const list=local('#savedCubes')
 async function refresh(){
  try{
   const names=await cubeAction('getAllKeys')
   list.replaceChildren(...names.map(n=>new Option(n,n)))
   if(names.includes(grade.lut?.name))list.value=grade.lut.name
   if(!names.length)list.append(new Option('No saved LUTs',''))
   local('#useCube').disabled=local('#forgetCube').disabled=!names.length
  }catch{list.replaceChildren(new Option('Library unavailable',''))}
 }
 local('#keepCube').onclick=async()=>{
  const lut=grade.lut
  if(!lut)return toast('Load a LUT first.')
  try{
   const old=await cubeAction('get',lut.name)
   if(old&&JSON.stringify(old)!==JSON.stringify(lut))return toast('Rename the .cube file to save a different LUT under a new name.')
   await cubeAction('put',lut);await refresh();toast('Saved to local library')
  }catch{toast('Could not save LUT. Check available storage.')}
 }
 local('#useCube').onclick=async()=>{
  try{
   const entry=await cubeAction('get',list.value)
   if(!entry||disabled())return
   validateGrade({...grade,lut:entry});grade.lut=entry;apply()
  }catch{toast('Could not load saved LUT')}
 }
 local('#forgetCube').onclick=async()=>{
  try{if(list.value){await cubeAction('delete',list.value);await refresh()}}catch{toast('Could not delete LUT')}
 }
 refresh()
 function render(){
  renderMatch();local('#invertKey').classList.toggle('lit',!!grade.secondary?.invert)
  local('#smoothCurve').checked=!!grade.smooth
  local('#maskKey').classList.toggle('lit',matteClip===c)
  local('#sampleHue').classList.toggle('lit',picker?.c===c)
  local('#sampleHue').textContent=picker?.c===c?'Click Program…':'Pick color'
  local('#keepCube').disabled=!grade.lut
  const key=grade.secondary||freshKey()
  for(const el of panel.querySelectorAll('[data-tone]')){
   const k=el.dataset.tone
   el.value=k.length===1?grade.tones?.[k]||0:key[k]
   el.nextElementSibling.textContent=el.value+(['hue','width','soft','rotate'].includes(k)?'°':'')
   el.disabled=!!disabled()
  }
 }
 show(gradePage)
 return render
}

function extraScopes(pixels){
 const p=$('#paradeScope').getContext('2d'),h=$('#histScope').getContext('2d')
 for(const g of [p,h]){
  g.fillStyle='#101317';g.fillRect(0,0,540,310)
  g.font='18px system-ui'
  for(let i=0;i<=4;i++){
   g.fillStyle='#34383e';g.fillRect(0,16+i*64,540,1)
   g.fillStyle='#bfc3c9';g.fillText(g===p?100-i*25:Math.round(i*63.75),g===p?4:6+i*124,g===p?22+i*64:301)
  }
 }
 h.save();h.globalCompositeOperation='screen';h.lineWidth=2
 const frame=p.getImageData(0,0,540,310),bins=[]
 for(let k=0;k<3;k++){
  let bin=new Uint32Array(256);bins.push(bin)
  for(let i=k;i<pixels.length;i+=4){
   let v=pixels[i];bin[v]++
   let j=4*((271-v)*540+44+k*164+Math.floor(((i>>2)%240)*2/3))
   frame.data[j+k]+=70;frame.data[j+(k+1)%3]+=15
  }
 }
 p.putImageData(frame,0,0)
 const scale=254/Math.sqrt(Math.max(...bins.flatMap(b=>Array.from(b)),1))
 bins.forEach((bin,k)=>{
  p.fillStyle=h.strokeStyle=['#ff6167','#50d991','#589eff'][k];p.fillText('RGB'[k],119+k*164,299)
  h.beginPath();bin.forEach((v,i)=>h.lineTo(10+i*2,272-scale*Math.sqrt(v)));h.stroke()
  h.lineTo(520,272);h.lineTo(10,272);h.fillStyle=h.strokeStyle+'44';h.fill()
 })
 h.restore()
}
document.getElementById('scopeView').onchange=function(){
 const box=document.querySelector('.scopeBox')
 box.classList.toggle('single',!!this.selectedIndex)
 Array.from(box.children).forEach((el,i)=>el.hidden=!!this.selectedIndex&&i+1!==this.selectedIndex)
}

// Sample the selected picture before titles, masks and transition overlays.
let matchCapture=null,matchReference=null
function shotStats(d){
 const sums=[0,0,0],sq=[0,0,0]
 let count=0
 for(let i=0;i<d.length;i+=4){
  if(d[i+3]<128||Math.max(d[i],d[i+1],d[i+2])<12||Math.min(d[i],d[i+1],d[i+2])>248)continue
  count++
  for(let j=0;j<3;j++){const v=d[i+j];sums[j]+=v;sq[j]+=v*v}
 }
 if(!count)throw Error('Choose a frame with visible detail.')
 return sums.map((v,j)=>[v/count,Math.sqrt(Math.max(0,sq[j]/count-(v/count)**2))])
}
function shotTransform(source,reference){
 return source.map(([mean,sd],i)=>{
  const [target,spread]=reference[i]
  const scale=clamp((spread+12)/(sd+12),.65,1.55)
  return [scale,clamp(target-mean,-72,72)+mean*(1-scale)]
 })
}
function matchPixels(d,match){
 if(!match.amount)return
 const tables=match.rgb.map(([scale,offset])=>Uint8ClampedArray.from({length:256},(_,i)=>i+((scale-1)*i+offset)*match.amount/100))
 for(let i=0;i<d.length;i+=4){
  const r=d[i],g=d[i+1],b=d[i+2]
  let strength=1
  if(match.protect&&r>g&&g>b&&r-b>6){
   const hue=60*(g-b)/(r-b)
   strength=clamp((Math.abs(hue-24)-13)/12,0,1)
  }
  for(let j=0;j<3;j++)d[i+j]+=(tables[j][d[i+j]]-d[i+j])*strength
 }
}
function grabShot(c,reference){
 const a=assets.get(c.file)
 if(activeShot()!==c||!a||programVideo(a).seeking||programVideo(a).readyState<2)throw Error('Pause on a loaded frame of the selected clip.')
 const thumb=document.createElement('canvas')
 thumb.width=192;thumb.height=Math.max(1,Math.round(192*canvas.height/canvas.width))
 const g=thumb.getContext('2d')
 const old=compareView
 let captured=false
 stop();picker=null;matteClip=null;compareView='After'
 matchCapture={c,reference,take(){g.drawImage(canvas,0,0,thumb.width,thumb.height);captured=true}}
 try{paint()}finally{matchCapture=null;compareView=old}
 if(!captured)throw Error('Choose a frame inside the shot.')
 return {stats:shotStats(g.getImageData(0,0,thumb.width,thumb.height).data),thumb}
}
function matchPanel(page,c,grade,apply,disabled){
 page.innerHTML='<div class="row"><b>Shot match</b><i class="grow"></i><button class="mini" id="resetMatch">Reset</button></div><div id="matchStill" style="display:grid;place-items:center;background:#111;min-height:80px;margin:8px 0"></div><div class="gradeTabs"><button id="grabMatch" class="mini">Set reference</button><button id="useMatch" class="mini">Match shot</button></div><label class="gradeSlider"><span>Amount</span><input id="matchAmount" type="range" min="0" max="100"><output></output></label><label class="smooth" style="display:flex;justify-content:flex-start;gap:6px"><input type="checkbox" id="protectWarm"> Protect skin tones</label><p>Set a reference frame, then select another shot and match it. The reference lasts for this session. The correction saves with the clip.</p>'
 page.insertAdjacentHTML('beforeend','<button class="mini" id="matchTrack">Match track…</button>')
 page.querySelector('#matchTrack').onclick=()=>{if(!disabled())trackGradeDialog(c)}
 const q=s=>page.querySelector(s),range=q('#matchAmount'),protect=q('#protectWarm')
 function render(){
  const ref=q('#matchStill')
  if(matchReference?.project.deref()===doc){
   const image=matchReference.thumb
   image.style.cssText='max-height:130px;max-width:100%;width:auto'
   if(ref.firstChild!==image)ref.replaceChildren(image)
  }else ref.textContent='No reference frame'
  q('#grabMatch').disabled=!!disabled()
  q('#useMatch').disabled=disabled()||matchReference?.project.deref()!==doc
  q('#resetMatch').disabled=range.disabled=protect.disabled=disabled()||!grade.match
  range.value=grade.match?.amount??75
  range.nextElementSibling.textContent=range.value+'%'
  protect.checked=grade.match?.protect??false
 }
 function run(reference){
  if(disabled()||recording)return
  try{
   const shot=grabShot(c,reference)
   if(reference)matchReference={...shot,project:new WeakRef(doc)}
   else{
    grade.match={rgb:shotTransform(shot.stats,matchReference.stats),amount:+range.value,protect:protect.checked}
    apply()
   }
  }catch(e){toast(e.message)}
  finally{render();paint()}
 }
 q('#grabMatch').onclick=()=>run(true)
 q('#useMatch').onclick=()=>run(false)
 q('#resetMatch').onclick=()=>{if(!disabled()){delete grade.match;apply()}}
 protect.onchange=()=>{if(!disabled()&&grade.match){grade.match.protect=protect.checked;apply()}}
 let moving=false
 range.oninput=()=>{if(!disabled()&&grade.match){grade.match.amount=+range.value;apply(!moving);moving=true}}
 range.onchange=range.onblur=()=>moving=false
 return render
}

function gradeMedian(values){
 const a=values.slice().sort((x,y)=>x-y),i=Math.floor(a.length/2)
 return (a[i]+a[a.length-1-i])/2
}
function medianChannels(samples){
 return samples[0].map((channel,k)=>channel.map((_,i)=>gradeMedian(samples.map(x=>x[k][i]))))
}
function trackCorrection(stats,reference,method){
 if(method==='reference')return shotTransform(stats,reference)
 const luma=s=>.2126*s[0][0]+.7152*s[1][0]+.0722*s[2][0]
 const target=clamp(luma(reference),94,154)
 const shift=clamp(target-luma(stats),-42,42)
 if(method==='exposure')return stats.map(()=>[1,shift])
 // Restrained colour balance with cool shadows and warmer highlights.
 return stats.map(([mean,spread],i)=>{
  const contrast=clamp((reference[i][1]+24)/(spread+24),.9,1.15)
  const balance=clamp(reference[i][0]-luma(reference)-mean+luma(stats),-16,16)
  const slope=[.08,.02,-.06][i]
  return [contrast+slope,shift+balance+mean*(1-contrast)-128*slope]
 })
}
async function sampleGradeClip(clip,signal,keepMatch,frames,previewOnly=false){
 const asset=assets.get(clip.file)
 if(clip.nest||!asset?.src||asset.offline)return null
 const v=document.createElement('video'),sample=document.createElement('canvas')
 sample.width=previewOnly?320:160;sample.height=Math.max(1,Math.round(sample.width*canvas.height/canvas.width))
 const w=sample.width,h=sample.height,g=sample.getContext('2d',{willReadFrequently:true})
 const c={...clip,grade:{...(clip.grade||makeGrade())}}
 if(!keepMatch)delete c.grade.match
 const samples=[]
 v.muted=true;v.playsInline=true;v.preload='auto'
 try{
  const ready=reelWait(v,'loadeddata',signal)
  v.src=asset.src;await ready
  if(!Number.isFinite(v.duration)||!v.duration)return null
  for(const fraction of (previewOnly?[.5]:[.18,.5,.82])){
   if(signal.aborted)return null
   const elapsed=(clip.end-clip.start)*fraction
   const raw=sourceAt(clip,elapsed)
   const pos=retimed(clip)?clamp(raw,0,Math.max(0,v.duration-1/seqFPS())):raw%v.duration
   if(Math.abs(v.currentTime-pos)>.00001){
    const seeked=reelWait(v,'seeked',signal)
    v.currentTime=pos;await seeked
   }
   g.clearRect(0,0,w,h)
   sourcePicture(c,v,w,h,g,clip.start+elapsed)
   if(Object.hasOwn(grades,c.look)){
    g.save();g.globalAlpha=(c.mix??100)/100;g.filter=grades[c.look];g.drawImage(sample,0,0);g.restore()
   }
   const rawFrame=frames && g.getImageData(0,0,w,h)
   if(previewOnly){frames.set(clip,rawFrame);return}
   applyGrade(c,w,h,g)
   try{
    samples.push(shotStats(g.getImageData(0,0,w,h).data))
    if(frames && (fraction===.5||!frames.has(clip)))frames.set(clip,rawFrame)
   }catch{continue}
  }
  return samples.length?medianChannels(samples):null
 }finally{v.removeAttribute('src');v.load()}
}
function trackGradeDialog(anchor){
 const project=doc,t=lane,clips=doc[t].slice()
 if(recording||delivering||doc.locked[t]||!isVideo(t))return
 stop()
 popup('Match '+trackName(t),`<p>Analyze three frames per shot. Replaces Shot match settings on corrected clips. Other grade controls stay editable.</p>
 <label>Method <select id="trackMethod"><option value="reference">Match selected shot</option><option value="exposure">Balance exposure</option><option value="cinema">Cinematic balance</option></select></label>
 <p><label>Strength <input id="trackStrength" type="range" min="1" max="100" value="70"><output>70%</output></label></p>
 <label><input type="checkbox" id="trackSkin"> Protect skin tones</label>
 <p id="trackGradeNote" role="status"></p><div class="row"><button class="mini" id="trackCancel">Cancel</button><i class="grow"></i><button class="mini" id="previewGrade">Review shots</button><button class="mini" id="trackApply">Quick apply</button></div><div id="shotReview"></div>`)
 const method=$('#trackMethod'),strength=$('#trackStrength'),skin=$('#trackSkin'),note=$('#trackGradeNote'),button=$('#trackApply')
 const controller=new AbortController()
 dialog.addEventListener('close',()=>controller.abort(),{once:true})
 $('#trackCancel').onclick=()=>{controller.abort();dialog.close()}
 strength.oninput=()=>strength.nextElementSibling.textContent=strength.value+'%'
 method.onchange=()=>note.textContent=method.value==='reference'?'Reference stays unchanged: '+anchor.file:'Uses the track median. Skips nests, offline media and blank frames.'
 method.onchange()
 const preview=$('#previewGrade')
 function lock(on){preview.disabled=button.disabled=method.disabled=strength.disabled=skin.disabled=on}
 preview.onclick=button.onclick=async event=>{
  const frames=event.currentTarget===preview?new Map():null
  const kind=method.value,samples=new Map()
  const valid=()=>!controller.signal.aborted&&note.isConnected&&dialog.open&&doc===project&&!doc.locked[t]&&!recording&&!delivering&&clips.length===doc[t]?.length&&clips.every((c,i)=>doc[t][i]===c)
  if(!valid())return
  lock(true)
  try{
   for(const [i,c] of clips.entries()){
    note.textContent='Analyzing shot '+(i+1)+' of '+clips.length
    const stats=await sampleGradeClip(c,controller.signal,kind==='reference'&&anchor===c,frames).catch(()=>null)
    if(!valid())return
    if(stats)samples.set(c,stats)
   }
   if(!samples.size)throw Error('No readable shots with visible detail.')
   const reference=kind==='reference'?samples.get(anchor):medianChannels([...samples.values()])
   if(!reference)throw Error('Select a readable reference shot.')
   if(kind==='reference')samples.delete(anchor)
   if(!samples.size)throw Error('Choose another method or add a second readable shot.')
   const updates=[]
   for(const [clip,stats] of samples){
    const match={rgb:trackCorrection(stats,reference,kind),amount:+strength.value,protect:skin.checked}
    const grade={...(clip.grade||makeGrade()),match}
    validateGrade(grade);updates.push({clip,grade})
   }
   function commit(chosen){
    if(!valid()||!chosen.length){note.textContent='Track changed. Cancel and try again.';return}
    mark()
    for(const {clip,grade} of chosen)clip.grade=grade
    compareView='After';dialog.close();draw()
    toast('Corrected '+chosen.length+' of '+clips.length+' shots. Undo once to restore.')
   }
   if(!frames)return commit(updates)
   note.textContent=updates.length+' eligible of '+clips.length+' shots · Review one sampled frame per shot.'
   reviewShots(updates,clips,frames,commit,()=>{lock(false);method.onchange();preview.focus()})
  }catch(e){$('#shotReview').replaceChildren();note.textContent=e.message}
  finally{if(!$('#shotReview').childElementCount)lock(false)}
 }
}
function reviewShots(updates,clips,frames,commit,back){
 const panel=$('#shotReview')
 panel.innerHTML=`<style>
 dialog:has(#shotReview:not(:empty)){width:min(760px,94vw);max-height:94vh;overflow:auto}
 dialog:has(#shotReview:not(:empty)) :is(#previewGrade,#trackApply){display:none}
 #shotReview .pair{display:grid;grid-template-columns:minmax(90px,1fr) 1.5fr 1.5fr;align-items:center;gap:8px;padding:6px;border-bottom:1px solid #404145}
 #shotReview label.pair{cursor:pointer;background:#202124}
 #shotReview label.pair:focus-within{outline:2px solid #489aff;outline-offset:-2px}
 #shotReview label:has(:checked){background:#223446}
 #shotReview canvas{width:100%;height:clamp(76px,15vh,145px);object-fit:contain;background:#111}
 #shotReview span{overflow-wrap:anywhere}
 </style><div class="pair"><label><input type="checkbox" checked id="allShots"> All shots</label><b>Before</b><b>After</b></div>
 <div id="gradePairs" style="max-height:43vh;overflow:auto"></div>
 <div class="row"><button class="mini" id="backGrade">Back</button><i class="grow"></i><button class="mini" id="commitGrade"></button></div>`
 const all=$('#allShots'),save=$('#commitGrade')
 const rows=updates.map(({clip,grade})=>{
  const row=document.createElement('label'),frame=frames.get(clip)
  row.className='pair'
  row.innerHTML='<span><input type="checkbox" checked> </span>'
  row.firstChild.append((clips.indexOf(clip)+1)+' · '+clip.file)
  for(const settings of [clip.grade,grade]){
   const tile=document.createElement('canvas')
   tile.width=frame.width;tile.height=frame.height
   const g=tile.getContext('2d')
   g.putImageData(frame,0,0)
   applyGrade({...clip,grade:settings},tile.width,tile.height,g)
   row.append(tile)
  }
  $('#gradePairs').append(row)
  return row.querySelector('input')
 })
 const selected=()=>updates.filter((_,i)=>rows[i].checked)
 function sync(){
  const n=selected().length
  all.checked=n===rows.length;all.indeterminate=n>0&&!all.checked
  save.disabled=!n;save.textContent='Apply to '+n+(n===1?' shot':' shots')
 }
 all.onchange=()=>{rows.forEach(r=>r.checked=all.checked);sync()}
 $('#gradePairs').onchange=sync
 save.onclick=()=>commit(selected())
 $('#backGrade').onclick=()=>{panel.replaceChildren();back()}
 sync();all.focus()
}

function studioLooks(){
 const recipes=[
  ['Harbour dusk',[8,47,124,205,246],[-.19,-.17],[.16,.09]],
  ['Amber print',[5,57,140,208,250],[-.04,-.07],[.21,.13]],
  ['Silver mist',[21,78,144,194,238],[-.06,-.11],[-.04,-.07]],
  ['Midnight chrome',[0,34,111,202,255],[-.14,-.2],[.02,-.08]],
  ['Desert negative',[16,66,137,194,243],[.1,.08],[.18,.14]],
  ['Clean contrast',[0,50,128,206,255],[0,0],[0,0]]
 ]
 return recipes.map(([name,values,low,high])=>{
  const grade=makeGrade()
  grade.wheels=[low,[0,0],high]
  grade.curves[0]=values.map((y,i)=>[[0,64,128,192,255][i],y])
  grade.smooth=true
  return {name,grade}
 })
}
function lookPanel(page,c,current,disabled){
 const key='cinenvo.looks.v1',built=studioLooks()
 page.innerHTML=`<canvas hidden id="lookPreview" style="width:100%;max-height:102px;object-fit:contain;background:#111"></canvas>
 <div class="tonal" id="lookCaption"></div>
 <div id="lookGrid" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;max-height:110px;overflow:auto;margin:6px 0"></div>
 <label class="gradeSlider">Strength<input id="lookPower" type="range" min="0" max="100" value="100"><output>100%</output></label>
 <select id="lookChoice" aria-label="Grade look" style="width:100%"></select>
 <div class="gradeTabs"><button class="mini" id="useLook">Apply look</button><button class="mini" id="removeLook">Delete</button></div>
 <div class="tonal">Save current grade on this device</div>
 <input id="lookName" maxlength="48" placeholder="Look name" aria-label="Look name" style="width:100%">
 <div class="gradeTabs"><button class="mini" id="storeLook">Save look</button></div><p role="status"></p>`
 const [use,remove,store]=page.querySelectorAll('button'),choice=page.querySelector('select'),input=page.querySelector('#lookName'),status=page.querySelector('[role=status]')
 let saved=[],raw=null
 try{
  raw=localStorage.getItem(key)
  saved=JSON.parse(raw??'[]')
  if(!Array.isArray(saved)||saved.some(x=>!x?.grade||typeof x.name!=='string'))throw Error()
  saved.forEach(x=>validateGrade(x.grade))
 }catch{
  saved=[];store.disabled=true;status.textContent='Local library unavailable. Built-in looks still work.'
 }
 const grid=page.querySelector('#lookGrid'),power=page.querySelector('#lookPower'),hero=page.querySelector('#lookPreview')
 let frame,controller
 function recipe(i){
  const g=structuredClone([...built,...saved][i].grade)
  delete g.match
  if(+power.value!==100)g.intensity=+power.value
  else delete g.intensity
  if(c.grade?.match)g.match=structuredClone(c.grade.match)
  return g
 }
 function preview(i=choice.selectedIndex){
  if(!frame)return
  const g=hero.getContext('2d',{willReadFrequently:true})
  g.putImageData(frame,0,0)
  const grade=recipe(i)
  if(i!==choice.selectedIndex)grade.intensity=[...built,...saved][i].grade.intensity??100
  applyGrade({...c,grade},frame.width,frame.height,g)
  page.querySelector('#lookCaption').textContent=choice.options[i].text
 }
 function tiles(){
  grid.replaceChildren()
  if(!frame)return
  hero.width=frame.width;hero.height=frame.height;hero.hidden=false
  for(const [i,item] of [...built,...saved].entries()){
   const b=document.createElement('button'),tile=document.createElement('canvas')
   b.type='button';b.className='mini';b.title=item.name
   b.style.cssText='height:auto;display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;padding:3px;font-size:11px'
   tile.width=frame.width;tile.height=frame.height
   tile.style.cssText='width:100%;height:57px;object-fit:contain;display:block;background:#101010;margin-bottom:4px'
   const g=tile.getContext('2d',{willReadFrequently:true})
   g.putImageData(frame,0,0)
   const grade=structuredClone(item.grade)
   if(c.grade?.match)grade.match=c.grade.match
   applyGrade({...c,grade},frame.width,frame.height,g)
   b.append(tile,item.name)
   b.onmouseenter=b.onfocus=()=>preview(i)
   b.onmouseleave=b.onblur=()=>preview()
   b.onclick=()=>{choice.selectedIndex=i;choice.onchange()}
   grid.append(b)
  }
 }
 power.oninput=()=>{power.nextElementSibling.value=power.value+'%';preview()}
 async function activate(active){
  controller?.abort()
  if(!active||frame)return
  controller=new AbortController()
  const signal=controller.signal
  hero.hidden=true
  const caption=page.querySelector('#lookCaption')
  caption.textContent='Loading shot…'
  const frames=new Map()
  try{await sampleGradeClip(c,signal,false,frames,true)}catch{}
  if(signal.aborted||!page.isConnected)return
  frame=frames.get(c)
  if(!frame){caption.textContent='No preview available for this shot.';return}
  tiles();preview();grid.children[choice.selectedIndex].classList.add("lit")
 }
 function list(index){
  choice.replaceChildren()
  for(const [label,items] of [['Built in',built],['My looks',saved]]){
   if(!items.length)continue
   const group=document.createElement('optgroup');group.label=label
   for(const item of items)group.append(new Option(item.name))
   choice.append(group)
  }
  choice.selectedIndex=index;tiles();choice.onchange()
 }
 choice.onchange=()=>{
  power.value=[...built,...saved][choice.selectedIndex].grade.intensity??100
  power.oninput()
  Array.from(grid.children).forEach((b,i)=>b.setAttribute('aria-pressed',b.classList.toggle('lit',i===choice.selectedIndex)))
  remove.disabled=choice.selectedIndex<built.length;remove.textContent='Delete'}
 function persist(next){
  try{
   if(localStorage.getItem(key)!==raw){status.textContent='Library changed. Reselect the clip to refresh.';return false}
   const data=JSON.stringify(next)
   localStorage.setItem(key,data);raw=data;saved=next;return true
  }catch{status.textContent='Could not write library. Check storage space and permissions.';return false}
 }
 store.onclick=()=>{
  const name=input.value.trim()
  if(!name||[...built,...saved].some(x=>x.name.toLowerCase()===name.toLowerCase())){
   status.textContent='Enter a unique look name.';return
  }
  const grade=structuredClone(c.grade||current)
  delete grade.match
  validateGrade(grade)
  if(persist([...saved,{name,grade}])){
   input.value='';list(built.length+saved.length-1);status.textContent='Saved '+name
  }
 }
 remove.onclick=()=>{
  const i=choice.selectedIndex-built.length
  if(i<0)return
  if(remove.textContent==='Delete'){remove.textContent='Confirm delete';return}
  if(persist(saved.filter((_,j)=>j!==i))){list(0);status.textContent='Look removed.'}
 }
 use.onclick=()=>{
  if(disabled()||recording)return
  const grade=recipe(choice.selectedIndex)
  validateGrade(grade)
  stop();mark();c.grade=grade;compareView='After';draw()
 }
 list(0)
 return activate
}
