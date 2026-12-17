'use strict'
let personModel,personLoad
async function preparePerson(){
 if(!personLoad)personLoad=(async()=>{
  const {FilesetResolver,ImageSegmenter}=await import('./vision/vision_bundle.js')
  const root=new URL('vision',document.baseURI).href
  const files=await FilesetResolver.forVisionTasks(root)
  self.Module={wasmBinary:new Uint8Array(await (await fetch(files.wasmBinaryPath)).arrayBuffer())}
  const result=await fetch(root+'/person23.bin')
  if(!result.ok)throw Error('Missing offline model')
  personModel=await ImageSegmenter.createFromOptions(files,{
   baseOptions:{modelAssetBuffer:new Uint8Array(await result.arrayBuffer()),delegate:'CPU'},
   runningMode:'IMAGE',outputConfidenceMasks:true,outputCategoryMask:false
  })
 })().catch(e=>{personLoad=null;throw e})
 return personLoad
}

const personInput=document.createElement('canvas'),personAlpha=document.createElement('canvas')
personInput.width=personInput.height=personAlpha.width=personAlpha.height=256
const personCtx=personInput.getContext('2d'),alphaCtx=personAlpha.getContext('2d')
const personRaw=document.createElement("canvas")
personRaw.width=personRaw.height=256
const personImage=alphaCtx.createImageData(256,256)
let focusTask=null
function personFrame(pic,matte=false,soft=20){
 personCtx.drawImage(pic,0,0,256,256)
 const result=personModel.segment(personInput)
 try{
  const mask=result.confidenceMasks[0].getAsFloat32Array()
  let x=0,y=0,mass=0
  const span=Math.max(.01,soft/100)
  for(let i=0;i<mask.length;i++){
   const p=mask[i],u=i%256,v=i>>8
   if(matte){
    const t=Math.max(0,Math.min(1,(p-.5)/span+.5))
    personImage.data[4*i+3]=255*t*t*(3-2*t)
   }
   if(p<.55)continue
   // Bias framing toward the upper body when shoulders and torso are visible.
   const weight=p*(1-v/320)
   mass+=weight;x+=weight*u;y+=weight*v
  }
  if(matte){
   personRaw.getContext('2d').putImageData(personImage,0,0)
   alphaCtx.clearRect(0,0,256,256)
   alphaCtx.filter=soft?'blur('+(.45+soft*.025)+'px)':'none'
   alphaCtx.drawImage(personRaw,0,0)
  }
  return mass<450?null:{x:x/mass/256,y:y/mass/256}
 }finally{result.close()}
}
function subjectComposite(g,c,pic,w,h){
 if(!personModel)throw Error('Person model unavailable')
 personFrame(pic,true,c.cutout.soft)
 g.clearRect(0,0,w,h)
 sourcePicture(c,personAlpha,w,h,g,time,pic)
 g.save();g.globalCompositeOperation='source-in';g.drawImage(canvas,0,0);g.restore()
}
function focusAt(c,clock){
 const path=c.focusPath
 const n=(clock-c.start)*30
 const j=path.findIndex(p=>p.n>=n)
 if(j<0)return path.at(-1)
 if(!j)return path[0]
 const a=path[j-1],b=path[j],u=(n-a.n)/(b.n-a.n)
 return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}
}
function validateFocus(c){
 const p=c.focusPath
 if(p!==undefined&&(!Array.isArray(p)||!p.length||p.length>18002||p.some((k,i)=>!k||!Number.isInteger(k.n)||Math.abs(k.n)>108000||(i&&k.n<=p[i-1].n)||![k.x,k.y].every(v=>Number.isFinite(v)&&v>=0&&v<=1))))throw Error('Invalid reframe path')
}
function usesPerson(project){
 const check=c=>c.cutout?.mode==='Person'||c.nest?.some(check)
 return pictureRows(project).some(t=>project[t].some(check))
}
function smoothFocus(list){
 return list.map(({n},i)=>{
  let x=0,y=0,total=0
  for(let j=Math.max(0,i-2);j<=Math.min(list.length-1,i+2);j++){
   const weight=3-Math.abs(j-i)
   x+=list[j].x*weight;y+=list[j].y*weight;total+=weight
  }
  return {n,x:x/total,y:y/total}
 })
}
async function scanFocus(c,root){
 if(focusTask){focusTask.cancel=true;return}
 stop()
 const task=focusTask={cancel:false},status=root.querySelector('#focusState'),button=root.querySelector('#focusRun')
 const state=JSON.stringify(c),v=document.createElement('video')
 const cancelled=()=>task.cancel||!status.isConnected||selected()!==c||playing||delivering||recording||doc.locked[lane]||JSON.stringify(c)!==state
 const wait=async fn=>{
  const end=performance.now()+10000
  while(!fn()){
   if(cancelled())throw Error('Analysis cancelled')
   if(v.error||performance.now()>end)throw Error('Source frame unavailable')
   await new Promise(ok=>setTimeout(ok,8))
  }
 }
 try{
  button.textContent='Cancel';status.textContent='Loading…'
  await preparePerson()
  v.muted=true;v.src=assets.get(c.file).src
  await wait(()=>v.readyState>=1)
  const last=Math.max(0,Math.ceil((c.end-c.start)*30-1e-6)-1),list=[]
  for(let n=0;;n=Math.min(last,n+6)){
   if(cancelled())return
   const raw=sourceAt(c,n/30)
   v.currentTime=retimed(c)?clamp(raw,0,Math.max(0,v.duration-1/30)):raw%v.duration
   await wait(()=>!v.seeking&&v.readyState>=2)
   const point=personFrame(v)
   if(point)list.push({n,...point})
   status.textContent=Math.round((n+1)/(last+1)*100)+'%'
   if(n===last)break
   await new Promise(ok=>setTimeout(ok,0))
  }
  if(cancelled())return
  if(!list.length)return toast('No clear person found. Try manual Motion controls.')
  mark();c.focusPath=smoothFocus(list);draw();toast('Reframed · '+list.length+' samples')
 }catch(e){toast(e.message)}
 finally{focusTask=null;button.textContent='Auto reframe';status.textContent=''}
}
function personPanel(root,c){
 const panel=document.createElement('div')
 panel.className='group personPanel'
 panel.innerHTML='<div class="row"><b>People</b><i class="grow"></i><output id="focusState"></output><button id="personOn">Isolate people</button><button id="focusRun">Auto reframe</button><button id="resetFocus">Reset crop</button></div><p>Auto reframe follows people within the current aspect ratio.</p>'
 root.prepend(panel)
 const on=panel.querySelector('#personOn'),run=panel.querySelector('#focusRun'),reset=panel.querySelector('#resetFocus')
 const blocked=()=>!panel.isConnected||c!==selected()||doc.locked[lane]||recording||delivering||playing
 on.classList.toggle('lit',c.cutout?.mode==='Person')
 on.onclick=async()=>{
  if(blocked())return
  on.disabled=true;on.textContent='Loading…'
  try{
   await preparePerson()
   if(blocked())return
   mark();c.cutout={...cutDefaults(),...c.cutout,mode:c.cutout?.mode==='Person'?'Off':'Person'};draw()
  }catch(e){toast('Could not load offline person model. '+e.message)}
  finally{on.disabled=false;on.textContent='Isolate people'}
 }
 run.onclick=()=>{if(!blocked())return scanFocus(c,root)}
 reset.onclick=()=>{if(!blocked()){mark();delete c.focusPath;draw()}}
 reset.disabled=!c.focusPath
 if(c.focusPath)panel.querySelector('p').textContent='Following people · '+c.focusPath.length+' samples. Rescan after speed changes.'
}
