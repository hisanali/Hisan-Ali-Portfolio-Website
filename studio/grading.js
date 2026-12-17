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
 if(g.smooth!==undefined&&typeof g.smooth!=='boolean')throw Error('Invalid curve mode')
 if(g.tones!==undefined&&(!Array.isArray(g.tones)||g.tones.length!==3||!g.tones.every(x=>Number.isFinite(x)&&Math.abs(x)<=50)))throw Error('Invalid wheel levels')
 const k=g.secondary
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
 const pages=[wheels,curves,secondary,lut]
 panel.insertBefore(tabs,wheels);panel.insertBefore(secondary,lut)
 const show=i=>{
  gradePage=i
  pages.forEach((el,j)=>{el.hidden=j!==i;tabs.children[j].classList.toggle('lit',j===i)})
  if(i!==2){matteClip=null;picker=null;paint()}
 }
 for(const [i,name] of ['Wheels','Curves','HSL','LUT'].entries()){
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
