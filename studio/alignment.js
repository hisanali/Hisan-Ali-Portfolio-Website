'use strict'
const alignments=['Start','Center','End']
function splitCut(c){
 const n=c?.transition?(c.frames??15):0
 const before=c?.alignment==='End'?n:c?.alignment==='Center'?Math.floor(n/2):0
 return [before,n-before]
}
// Adjacent cuts share the available frames without drawing two blends at once.
function cutSpan(c,shots){
 const left=shots.find(x=>Math.abs(x.end-c.start)<1e-5)
 const [pre,post]=splitCut(c)
 const occupied=left&&shots.some(x=>Math.abs(x.end-left.start)<1e-5)?splitCut(left)[1]:0
 const length=x=>Math.round(seqFPS()*(x.end-x.start))
 const before=left?Math.min(pre,Math.max(0,length(left)-occupied)):0
 const after=Math.min(post,length(c))
 const start=c.start-before/seqFPS(),end=Math.min(c.end,c.start+after/seqFPS())
 return {start,end,before,after,mid:(start+end)/2}
}
function cutMiddle(c,t){return cutSpan(c,frameShots(t)).mid}
function defaultTransition(){
 try{return cutSettings(JSON.parse(localStorage.getItem('studio.defaultCut')))}
 catch{return {transition:'Cross dissolve',frames:15,alignment:'Center'}}
}
function applyDefaultCut(){
 if(!isVideo(lane))return toast('Select a video cut.')
 const t=lane,c=doc[t].find(x=>Math.abs(x.start-time)<.5/seqFPS()&&previousShot(x,t))||selected()
 if(!writableCut(t,c))return toast('Select an unlocked incoming clip at a cut.')
 commitCut(t,c,defaultTransition())
}
function alignmentPanel(root,c,prev){
 const t=lane,box=document.createElement('div')
 box.className='cutAlign'
 box.innerHTML='<label><span>Alignment</span><select aria-label="Transition alignment"><option value="Start">Start at cut</option><option value="Center">Center at cut</option><option value="End">End at cut</option></select></label><div class="row"><button class="mini">Set default</button><button class="mini">Apply default</button></div><small></small><details><summary>Apply to multiple cuts</summary><div class="cutList"></div><div class="row"><button class="mini">Select all</button><button class="mini">Apply selected</button></div></details>'
 root.querySelector('[data-look=frames]').parentElement.after(box)
 const align=box.querySelector('select'),[save,apply,all,run]=box.querySelectorAll('button')
 align.value=c.alignment||'Start'
 align.disabled=!prev||!!doc.locked[t]||!!c.nest
 align.onchange=()=>{
  if(!writableCut(t,c)||selected()!==c)return
  mark();c.alignment=align.value
  if(c.transition){stop();seek(cutMiddle(c,t))}
  timeline()
 }
 const describe=()=>{
  const d=defaultTransition()
  box.querySelector('small').textContent='⌘ / Ctrl + D   ·   '+d.transition+'   ·   '+d.frames+' f   ·   '+(d.alignment||'Start')
 }
 describe()
 save.onclick=()=>{
  if(!c.transition)return toast('Choose a transition first.')
  try{localStorage.setItem('studio.defaultCut',JSON.stringify(cutSettings(c)));describe()}
  catch{toast('Could not save the default transition.')}
 }
 apply.onclick=()=>{if(writableCut(t,c))commitCut(t,c,defaultTransition());else toast('Choose an unlocked incoming clip.')}
 const list=box.querySelector('.cutList'),targets=[]
 const update=()=>{
  const n=targets.filter(x=>x.input.checked).length
  run.textContent='Apply to '+n
  run.disabled=!n
  all.textContent=n===targets.length?'Clear':'Select all'
 }
 box.querySelector('details').ontoggle=e=>{
  if(!e.target.open)return
  targets.length=0;list.replaceChildren()
  for(const clip of [...doc[t]].sort((a,b)=>a.start-b.start)){
   if(!writableCut(t,clip))continue
   const label=document.createElement('label'),input=document.createElement('input')
   input.type='checkbox';input.onchange=update
   label.append(input,tc(clip.start)+'   '+clip.file)
   list.append(label);targets.push({clip,input})
  }
  if(!targets.length)list.textContent='No unlocked cuts on this track.'
  update()
 }
 all.onclick=()=>{
  const check=targets.some(x=>!x.input.checked)
  targets.forEach(x=>x.input.checked=check);update()
 }
 run.onclick=()=>{
  if(!c.transition)return toast('Choose a transition to copy.')
  const clips=targets.filter(x=>x.input.checked).map(x=>x.clip)
  if(!clips.length||clips.some(x=>!writableCut(t,x)))return
  const settings=cutSettings(c)
  stop();mark()
  for(const clip of clips)replaceCut(clip,settings)
  draw();toast(settings.transition+' applied to '+clips.length+' cuts.')
 }
}
function replaceCut(c,item){
 const settings=cutSettings(item)
 if(!settings.alignment||settings.alignment==='Start')settings.frames=Math.min(settings.frames,cutLimit(c))
 for(const key of ['cutPower','cutAngle','cutBlur','cutCurve','alignment','cutTrack','cutSound','cutFade','cutDb'])delete c[key]
 Object.assign(c,settings)
}
