'use strict'
// Estimate one steady pulse from up to 60 seconds of positive energy changes.
// Fold onset times onto candidate tempos and reward repeated, occupied beats.
function detectPulse(data,rate){
 const hop=Math.round(rate/200),hz=rate/hop,n=Math.min(Math.floor(data.length/hop),Math.floor(hz*60))
 const flux=new Float32Array(n)
 let previous=0,base=0,peak=0
 for(let i=0;i<n;i++){
  let power=0
  for(let j=i*hop;j<(i+1)*hop;j++)power+=data[j]*data[j]
  const rms=Math.sqrt(power/hop)
  flux[i]=Math.max(0,rms-Math.max(previous,base))
  base=.88*base+.12*rms;previous=rms
  peak=Math.max(peak,flux[i])
 }
 const hits=[]
 for(let i=0;i<n;i++){
  if(flux[i]<Math.max(.0005,.08*peak))continue
  const prev=hits.at(-1)
  if(prev&&i-prev.i<hz*.095){
   if(prev.weight>=flux[i])continue
   hits.pop()
  }
  hits.push({i,weight:flux[i]})
 }
 if(hits.length<4)return null
 const total=hits.reduce((sum,h)=>sum+h.weight,0)
 let best=0,result
 const bins=new Float64Array(48)
 for(let tenth=600;tenth<=1800;tenth++){
  const period=600*hz/tenth
  bins.fill(0)
  for(const h of hits)bins[Math.round(h.i/period*48)%48]+=h.weight
  let max=0,center=0
  for(let i=0;i<48;i++){
   const v=bins[i]+.85*(bins[(i+47)%48]+bins[(i+1)%48])+.5*(bins[(i+46)%48]+bins[(i+2)%48])
   if(v>max){max=v;center=i}
  }
  const phase=center/48
  let strength=0,count=0,last=-Infinity,delta=0
  for(const h of hits){
   const beat=Math.round(h.i/period-phase),diff=h.i-(beat+phase)*period
   const w=h.weight*Math.max(0,1-(diff/(.04*hz))**2)
   if(w&&last!==beat){count++;last=beat}
   strength+=w;delta+=w*diff
  }
  const score=strength/total*Math.sqrt(Math.min(1,count/(1+(hits.at(-1).i-hits[0].i)/period)))
  if(count>=4&&score>best){
   best=score
   result={bpm:tenth/10,anchor:Math.max(0,((phase>.95?phase-1:phase)*period+delta/strength)/hz)}
  }
 }
 return best>=.26?result:null
}
function beatPoints(c,includeEnd=false){
 if(!c.beats)return []
 const {bpm,anchor}=c.beats,step=60/bpm,origin=c.start+anchor-(c.offset||0),points=[]
 if(!Number.isFinite(origin)||Math.abs(origin)>1e7||!(bpm>=40&&bpm<=240))return []
 for(let i=Math.ceil((c.start-origin)/step-1e-6);;i++){
  const fps=typeof seqFPS==="function"?seqFPS():30,p=Math.round((origin+i*step)*fps)/fps
  if(includeEnd?p>c.end+1e-6:p>=c.end-1e-6)break
  if(p>=c.start-1e-6)points.push(p)
 }
 return points
}
function beatEdges(exclude){
 const points=[]
 for(const t of soundRows())for(const c of doc[t]){
  if(c.beats&&c!==exclude&&(!exclude?.link||exclude.link!==c.link))points.push(...beatPoints(c))
 }
 return points
}
function showBeats(len){
 const ruler=$('#ruler'),markers=document.createDocumentFragment()
 for(const p of new Set(beatEdges())){
  const tick=document.createElement('i')
  tick.className='beatTick';tick.style.left=p/len*100+'%';tick.title='Beat '+tc(p)
  markers.append(tick)
 }
 ruler.append(markers)
}
function rhythmPlan(source,points,stride,styled=false,fps=30){
 const result=[]
 let i=0
 for(const c of source){
  if(!stride)stride=-1
  const count=stride<0?[4,2,1,1,2,2,4][result.length%7]:stride
  if(i+count>=points.length)break
  const start=points[i],end=points[i+count]
  if(c.nest||c.end-c.start<end-start-1e-6)continue
  const copy=structuredClone(c)
  for(const key of ['link','transition','alignment','frames','cutTrack','cutFade','cutSound','cutDb','cutPower','cutAngle','cutCurve','cutBlur','trackMatte'])delete copy[key]
  const prev=result.at(-1)
  if(styled&&prev){
   const frames=Math.floor(fps*Math.min((end-start)/count*.5,(end-start)*.5,(prev.end-prev.start)*.5)+1e-6)
   if(frames>=2)Object.assign(copy,{transition:['Light sweep','Whip pan','Crash zoom'][result.length%3],alignment:'Center',frames:Math.min(24,frames)})
  }
  result.push({...copy,start,end})
  i+=count
 }
 return result
}
// Combine channels by energy so out-of-phase stereo transients survive.
function analysisSamples(buffer,c){
 const rate=buffer.sampleRate,start=Math.round((c.offset||0)*rate)%buffer.length
 const n=Math.min(Math.round((c.end-c.start)*rate),rate*60,buffer.length-start)
 const data=new Float32Array(n)
 for(let k=0;k<buffer.numberOfChannels;k++){
  const samples=buffer.getChannelData(k)
  for(let i=0;i<n;i++)data[i]+=samples[i+start]**2/buffer.numberOfChannels
 }
 for(let i=0;i<n;i++)data[i]=Math.sqrt(data[i])
 return data
}
function voiceSettings(data,rate){
 const block=Math.round(rate*.04),levels=[]
 for(let i=0;i+block<=data.length;i+=block){
  let power=0
  for(let j=i;j<i+block;j++)power+=data[j]*data[j]
  levels.push(10*Math.log10(1e-12+power/block))
 }
 levels.sort((a,b)=>a-b)
 const quantile=q=>levels[Math.floor((levels.length-1)*q)]
 const floor=quantile(.12),voice=quantile(.85),peak=quantile(.98)
 if(levels.length<12||voice< -55)return null
 // Leave the gate off if speech and background cannot be separated.
 const gate=voice-floor>=18?Math.round(Math.max(-78,Math.min(-34,floor+6,voice-15))):-80
 return {hp:75,gate,threshold:Math.round(Math.max(-48,Math.min(-10,voice-4))),ratio:peak-voice>8?3:2}
}
function rollToPulse(clips,beats,windowSeconds,fps,lengthOf){
 const row=clips.slice(),frame=1/fps
 let moved=0,j=0
 for(let i=1;i<row.length&&beats.length;i++){
  const a=row[i-1],b=row[i]
  if(Math.abs(a.end-b.start)>1e-6||[a,b].some(c=>c.link||c.nest||c.speedKeys?.length||c.anim?.length||c.trackMatte))continue
  while(j+1<beats.length&&Math.abs(beats[j+1]-b.start)<Math.abs(beats[j]-b.start))j++
  const cut=beats[j],delta=cut-b.start
  if(Math.abs(delta)<1e-6||Math.abs(delta)>windowSeconds+1e-6)continue
  const reserved=c=>c?.transition?(c.frames??15)*frame:0
  if(cut-a.start+1e-6<frame+reserved(a)+reserved(b)||b.end-cut+1e-6<frame+reserved(b)+reserved(row[i+1]))continue
  if(delta<0&&(b.offset||0)+delta< -1e-7)continue
  if(delta>0&&!(lengthOf(a)>=(a.offset||0)+cut-a.start-1e-7))continue
  row[i-1]=fragment(a,a.start,cut)
  row[i]=fragment(b,cut,b.end)
  row[i].offset=Math.max(0,row[i].offset)
  // Trimming the head is a roll, not a new cut. Preserve incoming effects.
  for(const key of Object.keys(b))if(key==='transition'||key==='frames'||key==='alignment'||key.startsWith('cut'))row[i][key]=b[key]
  moved++
 }
 return {row,moved}
}
function beatPanel(root,c){
 const t=lane,box=document.createElement('div')
 box.className='group rhythm'
 box.innerHTML='<div class="row"><b>Music beats</b><i class="grow"></i><button class="mini" id="detectPulse">Detect beats</button></div><label>Tempo<input id="beatTempo" type="number" min="40" max="240" step="0.1" aria-label="Tempo in BPM"><span>BPM</span></label><div class="row"><button class="mini" id="alignBeat">Align to playhead</button><button class="mini" id="clearBeats">Clear</button></div><small id="beatStatus"></small><div class="row"><b>Rhythm edit</b><i class="grow"></i><select id="beatSource" aria-label="Source video track"></select><select id="stride" aria-label="Beats per shot"><option value="1">1 beat</option><option value="2" selected>2 beats</option><option value="4">4 beats</option><option value="8">8 beats</option><option value="-1">Build and release</option></select></div><label><input type="checkbox" id="beatTransitions"> Beat-timed transitions</label><label>Duck music under<select id="duckSource"></select></label><button class="mini" id="makeCut"></button><small id="beatNote"></small>'
 box.insertAdjacentHTML('beforeend',`<label>Align existing cuts<select id="rollWindow"><option value="50">Within 50 ms</option><option value="100" selected>Within 100 ms</option><option value="180">Within 180 ms</option></select></label>
 <button class="mini" id="rollPulse"></button><small>Rolls nearby cuts on the source track. Skips linked, nested, keyframed motion and insufficient handles.</small>`)
 const voice=root.querySelector('#voicePreset')
 voice.insertAdjacentHTML('afterend','<button class="mini" id="autoVoice">Analyze voice</button>')
 const auto=root.querySelector('#autoVoice')
 auto.title='Set low cut, gate and compression from the first minute of this clip'
 root.prepend(box)
 const get=id=>box.querySelector('#'+id),status=get('beatStatus'),tempo=get('beatTempo'),source=get('beatSource'),stride=get('stride'),make=get('makeCut')
 for(const row of pictureRows())if(doc[row].length)source.add(new Option(trackName(row),row))
 const available=()=>box.isConnected&&selected()===c&&lane===t&&!recording&&!delivering
 function plan(){
  const top=pictureIDs.findLastIndex(k=>doc[k]?.length)
  const dest=pictureIDs.find((k,i)=>i>top&&!doc[k]?.length&&!pictureRows().some(v=>doc[v].some(x=>x.trackMatte?.track===k))&&!doc.locked[k]&&!doc.off[k])
  return {dest,clips:rhythmPlan(doc[source.value]||[],beatPoints(c,true),+stride.value,get('beatTransitions').checked,seqFPS())}
 }
 function rolls(){
  return rollToPulse(doc[source.value]||[],beatPoints(c,true),+get('rollWindow').value/1000,seqFPS(),clip=>assets.get(clip.file)?.length)
 }
 get('rollWindow').onchange=()=>refresh()
 get('rollPulse').onclick=()=>{
  if(!available()||doc.locked[source.value])return
  try{
   const {row,moved}=rolls()
   if(!moved)return
   const next=planRows({[source.value]:row})
   validateProject(next)
   stop();mark();doc=next;draw();toast('Aligned '+moved+' cuts to music')
  }catch(e){toast(e.message)}
 }
 function refresh(){
  const {moved}=rolls()
  get('rollPulse').disabled=!moved||!!doc.locked[source.value]
  get('rollPulse').textContent='Align '+moved+(moved===1?' cut':' cuts')+' to beats'
  auto.disabled=!!doc.locked[t]
  tempo.value=c.beats?.bpm??120
  const locked=!!doc.locked[t]
  get('clearBeats').disabled=locked||!c.beats
  get('detectPulse').disabled=tempo.disabled=get('alignBeat').disabled=locked
  status.textContent=c.beats?beatPoints(c).length+' beats · Hold Shift to bypass snapping.':'Detect a pulse or set the tempo manually.'
  const {dest,clips}=plan()
  make.disabled=!dest||clips.length<2
  make.textContent=dest?'Create '+clips.length+' shots on '+trackName(dest):'No free track above the edit'
  get('beatNote').textContent=(stride.value==='-1'?'4, 2, 1, 1, 2, 2, 4 beats. ':'')+'Skips short and nested shots. Keeps the original track.'
 }
 function save(beats){
  if(!available()||doc.locked[t])return
  mark()
  if(beats)c.beats=beats
  else delete c.beats
  timeline();refresh()
 }
 auto.onclick=()=>analyze(true)
 get('detectPulse').onclick=()=>analyze(false)
 async function analyze(voiceMode){
  if(!available()||doc.locked[t])return
  const asset=assets.get(c.file),key=JSON.stringify(c)
  auto.disabled=get('detectPulse').disabled=true;status.textContent=voiceMode?'Analyzing voice…':'Listening for a steady pulse…'
  try{
   const bytes=asset.original?await asset.original.arrayBuffer():await (await fetch(asset.audio.src)).arrayBuffer()
   const buffer=await new OfflineAudioContext(1,1,16000).decodeAudioData(bytes)
   if(!available()||JSON.stringify(c)!==key)return
   if(doc.locked[t])return
   const offset=c.offset||0,rate=buffer.sampleRate,data=analysisSamples(buffer,c)
   if(voiceMode){
    const settings=voiceSettings(data,rate)
    if(!settings)return toast('Select at least half a second of audible dialogue.')
    stop();mark();c.mixFX={...c.mixFX,...settings};draw()
    toast('Voice · 75 Hz low cut · '+(settings.gate===-80?'Gate off':'Gate '+settings.gate+' dB')+' · '+settings.ratio+':1')
    return
   }
   const found=detectPulse(data,rate)
   if(!found){status.textContent='No steady pulse found. Set BPM and align to a beat.';return}
   save({...found,anchor:offset+found.anchor})
  }catch{if(voiceMode)toast('Could not read dialogue audio.');else status.textContent='Could not read audio. Set BPM manually.'}
  finally{auto.disabled=get('detectPulse').disabled=!!doc.locked[t];if(voiceMode&&available())refresh()}
 }
 tempo.onchange=()=>{
  if(!tempo.checkValidity()||!tempo.value)return refresh()
  save({bpm:+tempo.value,anchor:c.beats?.anchor??(c.offset||0)})
 }
 get('alignBeat').onclick=()=>{
  if(time<c.start||time>=c.end)return toast('Place the playhead on a beat inside this clip.')
  save({bpm:c.beats?.bpm??120,anchor:(c.offset||0)+time-c.start})
 }
 get('clearBeats').onclick=()=>save(null)
 const duck=get('duckSource')
 duck.add(new Option('Off',''))
 for(const k of soundRows())if(k!==t)duck.add(new Option(trackName(k),k))
 duck.value=c.mixFX?.duck?(c.duckSource||(t==='a'?'b':'a')):''
 duck.disabled=!!doc.locked[t]
 duck.onchange=()=>{
  if(!available()||doc.locked[t])return
  mark()
  if(duck.value)c.duckSource=duck.value
  else delete c.duckSource
  c.mixFX={...c.mixFX,duck:duck.value?(c.mixFX?.duck||9):0}
  sync(true);inspect()
 }
 source.onchange=stride.onchange=get('beatTransitions').onchange=refresh
 make.onclick=()=>{
  if(!available())return
  const {dest,clips}=plan()
  if(!dest||clips.length<2)return
  stop();mark();doc[dest]=clips;seek(clips[0].start);draw()
  toast(clips.length+' shots on '+trackName(dest)+' · Original tracks preserved')
 }
 refresh()
}
