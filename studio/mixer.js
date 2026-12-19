'use strict'
const controls={
 lowHz:['Low Hz',20,500,120,' Hz'],midHz:['Mid Hz',100,10000,1000,' Hz'],highHz:['High Hz',2000,20000,6000,' Hz'],midQ:['Mid Q',.1,12,1,''],eqBypass:['Bypass',0,1,0,''],
 low:['Low gain',-15,15,0,'dB'],mid:['Mid gain',-15,15,0,'dB'],high:['High gain',-15,15,0,'dB'],
 hp:['Low cut',0,250,0,'Hz'],gate:['Noise gate',-80,-20,-80,'dB'],
 threshold:['Threshold',-60,0,-18,'dB'],ratio:['Ratio',1,12,1,':1'],
 fadeIn:['Fade in',0,10,0,'s'],fadeOut:['Fade out',0,10,0,'s'],
 duck:['Duck by',0,30,0,'dB'],trigger:['Trigger',-60,-6,-32,'dB']
}
const neutralMix=Object.fromEntries(Object.entries(controls).map(([k,v])=>[k,v[3]]))
function checkMix(d){
 checkConsole(d)
 for(const t of soundRows(d))for(const c of d[t]){
  if(c.beats!==undefined&&(!c.beats||!Number.isFinite(c.beats.bpm)||c.beats.bpm<40||c.beats.bpm>240||!Number.isFinite(c.beats.anchor)||Math.abs(c.beats.anchor)>1e7))throw Error("Invalid beat grid")
  if(c.level<0||c.level>100||otherSound(d,t,c.file))throw Error('Invalid soundtrack')
  if(c.mixFX!==undefined)for(const [k,v] of Object.entries(c.mixFX)){
   if((k==='eqBypass'&&v!==0&&v!==1)||!Object.hasOwn(controls,k)||!Number.isFinite(v)||v<controls[k][1]||v>controls[k][2])throw Error('Invalid audio settings')
  }
 }
}
function mixerPanel(c){
 const values={...neutralMix,...c.mixFX}
 const row=k=>{
  const [label,min,max,,unit]=controls[k]
  return '<label><span>'+label+'</span><input type="range" aria-label="'+label+'" data-audio="'+k+'" min="'+min+'" max="'+max+'" step="'+(k.startsWith('fade')||k==='midQ'?.1:1)+'" value="'+values[k]+'"><output>'+mixLabel(k,values[k])+'</output></label>'
 }
 const section=(heading,keys,note='')=>'<div class="group mixgroup"><b>'+heading+'</b>'+keys.map(row).join('')+(note?'<p>'+note+'</p>':'')+'</div>'
 return '<div class="group"><b>Dialogue</b><div class="row"><select aria-label="Voice processing" id="voicePreset"><option value="">Apply preset…</option><option>Interview</option><option>Outdoor voice</option><option>Soft narration</option><option>Reset dialogue</option></select></div></div>'+section('Fades' ,['fadeIn','fadeOut'])+'<div class="group mixgroup"><div class="row"><b>Parametric EQ</b><i class="grow"></i><button class="mini" id="eqBypass">Bypass</button><button class="mini" id="eqReset">Reset</button></div><canvas id="eqGraph" width="480" height="212" style="width:100%;height:auto;touch-action:none;cursor:crosshair" aria-label="EQ response. Drag points or use sliders below."></canvas>'+['lowHz','low','midHz','mid','midQ','highHz','high'].map(row).join('')+'</div>'+
 section('Clean up',['hp','gate'],'The gate reduces quiet gaps. Set it below the softest words.')+
 section('Compressor',['threshold','ratio'])+section('Auto ducking',['duck','trigger'],'Lower this track while '+(lane==='a'?'A2':'A1')+' exceeds the trigger. Set this on music.')
}
function mixLabel(k,v){
 if((['hp','duck'].includes(k)&&!v)||(k==='gate'&&v===-80)||(k==='ratio'&&v===1))return 'Off'
 return v+controls[k][4]
}
function bindMixer(root,c){
 bindVolume(root,c)
 const redrawEq=bindEq(root,c)
 const preset=root.querySelector('#voicePreset')
 preset.disabled=!!doc.locked[lane]
 preset.onchange=()=>{
  if(!preset.value||delivering||recording||doc.locked[lane]||selected()!==c)return
  const [hp,gate,low,mid,high,threshold,ratio]=[[80,-54,-2,2,1,-21,3],[125,-45,-4,3,0,-24,4],[65,-62,1,1,2,-25,2],[0,-80,0,0,0,-18,1]][preset.selectedIndex-1]
  mark();c.mixFX={...c.mixFX,lowHz:120,midHz:1000,highHz:6000,midQ:1,eqBypass:0,hp,gate,low,mid,high,threshold,ratio};draw()
 }
 for(const input of root.querySelectorAll('[data-audio]')){
  input.disabled=!!doc.locked[lane]
  let editing=false
  input.oninput=()=>{
   if(delivering||doc.locked[lane]||c!==selected())return
   if(!editing){mark();editing=true}
   const k=input.dataset.audio,v=+input.value
   c.mixFX={...c.mixFX,[k]:v}
   input.nextElementSibling.textContent=mixLabel(k,v)
   redrawEq();sync()
  }
  input.onchange=input.onblur=()=>editing=false
 }
}
function patchSound(a){
 if(!ac||a.rack)return
 const r=a.rack={samples:new Float32Array(1024)}
 let last=ac.createMediaElementSource(a.audio)
 // Meter each side before processing. A mono downmix can cancel phase-inverted audio.
 const splitter=ac.createChannelSplitter(2)
 last.connect(splitter)
 r.sidechain=[0,1].map(i=>{
  const meter=ac.createAnalyser();meter.fftSize=1024;splitter.connect(meter,i);return meter
 })
 function add(node){last.connect(node);last=node;return node}
 function filter(type,freq){
  const n=add(ac.createBiquadFilter());n.type=type;n.frequency.value=freq;return n
 }
 r.hp=filter('highpass',0);r.hp.Q.value=0
 r.low=filter('lowshelf',120);r.mid=filter('peaking',1000);r.high=filter('highshelf',6000)
 r.comp=add(ac.createDynamicsCompressor());r.comp.ratio.value=1;r.comp.knee.value=6;r.comp.attack.value=.005;r.comp.release.value=.18
 r.envelope=add(ac.createGain())
 r.output=add(ac.createAnalyser());r.output.fftSize=1024
 // Route the active clip to its current track in mixSound.
}
function readDb(node,buf,peak=false){
 node.getFloatTimeDomainData(buf)
 let val=0
 for(const x of buf)val=peak?Math.max(val,Math.abs(x)):val+x*x
 return 20*Math.log10(Math.max(.00001,peak?val:Math.sqrt(val/buf.length)))
}
function fadeGain(c,t,m){
 return (10**(volumeDb(c,t)/20))*Math.max(0,Math.min(1,m.fadeIn?(t-c.start)/m.fadeIn:1,m.fadeOut?(c.end-t)/m.fadeOut:1))
}
function mixSound(force,plan){
 if(mode==="audio")document.getElementById("volumePanel")?.refreshVolume?.()
 if(!ac)return
 liveConsole.refresh()
 syncCues(plan.sounds,force)
 const active=[]
 for(const t of soundRows())for(const c of plan.rows[t]){
  if(time<c.start||time>=c.end)continue
  const r=audioPlayer(c)?.rack
  if(!r||muted||doc.off[t])continue
  if(r.route!==t){
   r.output.disconnect();r.output.connect(liveConsole.nodes[t].input);r.route=t
  }
  if(!audible(t)||!audible(strip(t).route))continue
  const m={...neutralMix,...c.mixFX}
  applyEq(r,m)
  r.hp.frequency.value=m.hp;r.comp.threshold.value=m.threshold;r.comp.ratio.value=m.ratio
  const f=fadeGain(c,time,m)*overlapGain(c,time)*c.level/100
  const db=Math.max(...r.sidechain.map(meter=>readDb(meter,r.samples)))
  active.push({t,r,m,f,db,source:c.duckSource||(t==='a'?'b':'a'),trigger:db+20*Math.log10(f||.00001)})
 }
 for(const {t,r,m,f,db,source} of active){
  const quiet=m.gate>-80&&db<m.gate
  const duck=m.duck&&active.some(x=>x.t===source&&x.trigger>=m.trigger)
  const target=f*(quiet?.04:1)*(duck?10**(-m.duck/20):1)
  const gain=r.envelope.gain
  if(force||target!==r.target){
   gain.cancelScheduledValues(ac.currentTime)
   if(force)gain.setValueAtTime(target,ac.currentTime)
   else gain.setTargetAtTime(target,ac.currentTime,duck?.025:quiet?.06:r.ducked?.15:.008)
   r.target=target
  }
  r.ducked=!!duck
 }
}
function meterValue(c){
 const r=assets.get(c?.file)?.rack
 return r?clamp(100+readDb(r.output,r.samples,true)*100/60,0,100):0
}
async function importSound(f){
 if(assets.has(f.name)||Object.hasOwn(waves,f.name))throw Error('Filename already imported')
 const decoder=new OfflineAudioContext(1,1,24000)
 const buffer=await decoder.decodeAudioData(await f.arrayBuffer())
 if(!buffer.duration||buffer.duration>3600)throw Error('Choose audio up to one hour')
 const peaks=new Array(1000).fill(0)
 for(let channel=0;channel<buffer.numberOfChannels;channel++){
  const data=buffer.getChannelData(channel)
  for(let i=0;i<data.length;i++){
  const j=Math.floor(i*1000/data.length)
  peaks[j]=Math.max(peaks[j],Math.round(100*Math.abs(data[i])))
  }
 }
 const url=URL.createObjectURL(f),audio=new Audio()
 audio.preload='auto'
 try{await new Promise((ok,bad)=>{audio.onloadeddata=ok;audio.onerror=()=>bad(Error('Unsupported audio'));audio.src=url})}
 catch(err){URL.revokeObjectURL(url);throw err}
 const a={audio,length:audio.duration,local:true,original:f}
 patchSound(a);assets.set(f.name,a);Object.defineProperty(waves,f.name,{value:peaks,enumerable:true,configurable:true})
 selectedAsset=f.name;bin();inspect();toast('Audio added. Drag to an audio track to replace its soundtrack.')
}
async function voiceTake(){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Microphone recording is unavailable in this browser.')
 stop()
 popup('Record voice','<p id="recState">Waiting for microphone access…</p><div class="row"><button id="keepTake" class="mini" disabled>Save to Project</button><button id="discardTake" class="mini">Discard</button></div>')
 const state=$('#recState'),keep=$('#keepTake'),discard=$('#discardTake')
 let stream,rec,timer,save=false
 const cleanup=()=>{clearInterval(timer);stream?.getTracks().forEach(t=>t.stop())}
 const close=()=>{
  if(rec?.state==='recording')rec.stop()
  cleanup()
 }
 discard.onclick=()=>dialog.close()
 dialog.addEventListener('close',close,{once:true})
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true})
  if(!dialog.open||!state.isConnected)return cleanup()
  const parts=[]
  rec=new MediaRecorder(stream)
  rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
  rec.onerror=()=>{save=false;cleanup();dialog.close();toast('Recording interrupted.')}
  rec.onstop=async()=>{
   cleanup()
   if(!save)return
   const ext=rec.mimeType.includes('mp4')?'m4a':rec.mimeType.includes('ogg')?'ogg':'webm'
   const take=new File(parts,'Voice-'+Date.now()+'.'+ext,{type:rec.mimeType})
   try{
    await importSound(take)
    const a=document.createElement('a')
    a.href=assets.get(take.name).audio.src;a.download=take.name;a.click()
    toast('Voice added to Project. Keep the downloaded recording for relinking.')
   }catch{toast('Could not read the take. Try a longer recording.')}
  }
  rec.start()
  const start=performance.now()
  state.textContent='Recording…'
  timer=setInterval(()=>{
   const elapsed=(performance.now()-start)/1000
   state.textContent='Recording · '+tc(elapsed);keep.disabled=elapsed<.5
   if(elapsed>=3600)keep.click()
  },200)
  keep.onclick=()=>{save=true;dialog.close()}
 }catch{cleanup();if(state.isConnected){state.textContent='Microphone unavailable. Check browser permissions.';discard.textContent='Close'}}
}

// Same filter definitions for monitoring, frequency response and offline mixdown.
function eqBands(m){
 return [['low','lowshelf',m.lowHz,m.low,1],['mid','peaking',m.midHz,m.mid,m.midQ],['high','highshelf',m.highHz,m.high,1]]
}
function applyEq(nodes,m){
 for(const [key,type,hz,gain,q] of eqBands(m)){
  const f=nodes[key]
  if(f.type!==type)f.type=type
  f.frequency.value=hz
  f.gain.value=m.eqBypass?0:gain
  f.Q.value=q
 }
}
function bindEq(root,c){
 const canvas=root.querySelector('#eqGraph'),g=canvas.getContext('2d')
 const context=ac||new OfflineAudioContext(1,1,48000)
 const nodes=Object.fromEntries(eqBands(neutralMix).map(([k])=>[k,context.createBiquadFilter()]))
 const x=f=>16+448*Math.log10(f/20)/3,y=v=>91-v*4.5
 const freq=Float32Array.from({length:449},(_,i)=>20*1000**(i/448))
 const mag=new Float32Array(449),phase=new Float32Array(449)
 const bypass=root.querySelector('#eqBypass'),reset=root.querySelector('#eqReset')
 const locked=()=>doc.locked[lane]||delivering||recording||selected()!==c
 let moving=null
 function render(){
  const m={...neutralMix,...c.mixFX}
  bypass.disabled=reset.disabled=!!locked()
  bypass.setAttribute('aria-pressed',!!m.eqBypass)
  bypass.style.color=m.eqBypass?'#ffba64':''
  g.fillStyle='#101114';g.fillRect(0,0,480,212)
  g.font='15px sans-serif';g.textAlign='center'
  g.fillStyle='#aeb4bd'
  for(const hz of [20,100,500,2000,10000,20000]){
   g.fillText(hz>=1000?hz/1000+'k':hz,x(hz),205)
   g.fillStyle='#303237';g.fillRect(x(hz),0,1,181);g.fillStyle='#aeb4bd'
  }
  for(const db of [-15,-10,-5,0,5,10,15]){
   g.fillStyle=db?'#292d31':'#676b70';g.fillRect(0,y(db),480,1)
  }
  applyEq(nodes,m)
  const db=new Float32Array(449)
  for(const f of Object.values(nodes)){
   f.getFrequencyResponse(freq,mag,phase)
   for(let i=0;i<db.length;i++)db[i]+=20*Math.log10(mag[i]||1)
  }
  g.beginPath();db.forEach((v,i)=>g.lineTo(i+16,y(v)))
  g.strokeStyle=m.eqBypass?'#aaa':'#50baff';g.lineWidth=3;g.stroke()
  for(const [key,,hz,gain] of eqBands(m)){
   g.beginPath();g.arc(x(hz),y(gain),10,0,Math.PI*2)
   g.fillStyle=m.eqBypass?'#555':'#176dc9';g.fill();g.strokeStyle='#ddd';g.lineWidth=2;g.stroke()
  }
 }
 function update(diff){
  Object.assign(c.mixFX??={},diff)
  for(const [key,v] of Object.entries(diff)){
   const input=root.querySelector('[data-audio="'+key+'"]')
   if(input){input.value=v;input.nextElementSibling.textContent=mixLabel(key,v)}
  }
  render();sync()
 }
 bypass.onclick=()=>{if(!locked()){mark();update({eqBypass:c.mixFX?.eqBypass?0:1})}}
 reset.onclick=()=>{if(!locked()){mark();update(Object.fromEntries(['eqBypass','midQ','low','mid','high','lowHz','midHz','highHz'].map(k=>[k,neutralMix[k]])))}}
 function point(e){
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*212/r.height]
 }
 canvas.onpointerdown=e=>{
  if(locked()||moving||e.button!==0)return
  const [a,b]=point(e),m={...neutralMix,...c.mixFX}
  const dist=t=>Math.hypot(a-x(t[2]),b-y(t[3]))
  const band=eqBands(m).sort((u,v)=>dist(u)-dist(v))[0]
  if(dist(band)>27)return
  canvas.setPointerCapture(e.pointerId);moving={id:e.pointerId,key:band[0]}
 }
 canvas.onpointermove=e=>{
  if(!moving||moving.id!==e.pointerId||locked())return
  if(!moving.changed){mark();moving.changed=true}
  const [a,b]=point(e),key=moving.key,hz=key+'Hz'
  update({[hz]:clamp(Math.round(20*1000**((a-16)/448)),controls[hz][1],controls[hz][2]),[key]:clamp(Math.round((91-b)/4.5),-15,15)})
 }
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{if(moving?.id===e.pointerId)moving=null}
 render();return render
}

// Automation positions are source seconds so trims and splits retain the envelope.
function checkVolume(c){
 if(c.volumeKeys===undefined)return
 const a=c.volumeKeys
 if(!Array.isArray(a)||a.length>512||a.some((k,i)=>!k||!Number.isFinite(k.at)||k.at<0||k.at>1e7||(i&&k.at<=a[i-1].at)||!Number.isFinite(k.db)||k.db< -60||k.db>12))throw Error('Invalid volume keyframes')
}
function volumeDb(c,t){
 const a=c.volumeKeys
 if(!a?.length)return 0
 const x=t-c.start+(c.offset||0)
 let lo=0,hi=a.length
 while(lo<hi){const i=(lo+hi)>>1;if(a[i].at<x)lo=i+1;else hi=i}
 if(!lo)return a[0].db
 const l=a[lo-1],r=a[lo]
 return r?l.db+(r.db-l.db)*(x-l.at)/(r.at-l.at):l.db
}
function bindVolume(root,c){
 const box=document.createElement('div')
 box.className='group mixgroup'
 box.innerHTML='<div class="row"><b>Volume keyframes</b><i class="grow"></i><button class="mini" type="button">Reset</button></div><canvas width="560" height="184" style="width:100%;touch-action:none;cursor:crosshair" aria-label="Volume envelope" title="Click to add a point. Drag to change gain."></canvas><div class="row"><button class="mini">Previous</button><button class="mini">Add key</button><button class="mini">Next</button><i class="grow"></i><output></output></div><label><span>Gain</span><input type="range" aria-label="Keyframe gain" min="-60" max="12" step=".5"><output></output></label>'
 root.querySelector('#voicePreset').closest('.group').before(box)
 const canvas=box.querySelector('canvas'),g=canvas.getContext('2d'),slider=box.querySelector('input')
 const [reset,prev,toggle,next]=box.querySelectorAll('button')
 const keys=()=>c.volumeKeys||[],origin=()=>c.start-(c.offset||0)
 const local=t=>Math.max(0,t-origin()),eps=()=>.49/seqFPS()
 const editable=()=>selected()===c&&!doc.locked[lane]&&!recording&&!delivering&&!playing
 const current=()=>keys().find(k=>Math.abs(k.at-local(time))<=eps())
 const visible=()=>keys().filter(k=>k.at+origin()>=c.start-1e-7&&k.at+origin()<c.end-1e-7)
 const x=t=>14+532*(t-c.start)/(c.end-c.start),y=db=>18+(12-db)*2
 let drag=null,changing=false
 function render(){
  if(!box.isConnected)return
  if(box.lastKeys!==c.volumeKeys){box.lastKeys=c.volumeKeys;document.querySelector("#lanes .clip.audio.selected")?.refreshGain?.()}
  const active=time>=c.start&&time<c.end,hit=active&&current(),a=visible(),locked=!editable()
  g.fillStyle='#101114';g.fillRect(0,0,560,184);g.font='16px sans-serif'
  for(const db of [12,0,-12,-24,-36,-48,-60]){
   g.fillStyle=db?'#292d31':'#616670';g.fillRect(0,y(db),560,1)
   g.fillStyle='#aeb4bd';g.fillText(String(db),3,y(db)-2)
  }
  g.beginPath();g.moveTo(14,y(volumeDb(c,c.start)))
  for(const k of a)g.lineTo(x(k.at+origin()),y(k.db))
  g.lineTo(546,y(volumeDb(c,c.end)));g.strokeStyle='#f4ca63';g.lineWidth=3;g.stroke()
  if(active){g.fillStyle='#399bff';g.fillRect(x(time)-1,0,2,184)}
  for(const k of a){
   g.save();g.translate(x(k.at+origin()),y(k.db));g.rotate(Math.PI/4)
   g.fillStyle=k===hit?'#399bff':'#eee';g.fillRect(-7,-7,14,14);g.restore()
  }
  reset.disabled=locked||!keys().length
  prev.disabled=locked||!a.some(k=>k.at+origin()<time-eps())
  next.disabled=locked||!a.some(k=>k.at+origin()>time+eps())
  toggle.textContent=hit?'Remove':'Add key'
  toggle.disabled=locked||!active||(!hit&&keys().length>=512)
  slider.disabled=locked||!active||(!hit&&keys().length>=512)
  slider.value=active?volumeDb(c,time):0
  slider.nextElementSibling.textContent=active?Number(slider.value)+' dB':'—'
  box.querySelector('output').textContent=a.length+' keys'
 }
 box.insertAdjacentHTML("beforeend","<p>Ctrl or Command-click the waveform to add a key. Drag a point to edit. Alt or Option-click to remove.</p>")
 box.refreshVolume=render;box.id='volumePanel'
 function update(db){
  const hit=current()
  if(!hit&&keys().length>=512)return
  c.volumeKeys=[...keys().filter(k=>k!==hit),{at:hit?hit.at:local(time),db}].sort((a,b)=>a.at-b.at)
  sync();render()
 }
 prev.onclick=()=>{if(editable())seek(visible().filter(k=>k.at+origin()<time-eps()).at(-1).at+origin())}
 next.onclick=()=>{if(editable())seek(visible().find(k=>k.at+origin()>time+eps()).at+origin())}
 toggle.onclick=()=>{
  if(!editable()||toggle.disabled)return
  mark();const hit=current()
  if(!hit)return update(volumeDb(c,time))
  c.volumeKeys=keys().filter(k=>k!==hit);sync();render()
 }
 reset.onclick=()=>{if(editable()){mark();delete c.volumeKeys;sync();render()}}
 slider.oninput=()=>{if(editable()&&!slider.disabled){if(!changing)mark();changing=true;update(+slider.value)}}
 slider.onchange=slider.onblur=()=>changing=false
 const gain=e=>{const r=canvas.getBoundingClientRect();return clamp(Math.round(42-184*(e.clientY-r.top)/r.height)/2,-60,12)}
 canvas.onpointerdown=e=>{
  if(!editable()||drag!==null||e.button!==0)return
  const r=canvas.getBoundingClientRect(),px=(e.clientX-r.left)*560/r.width,py=(e.clientY-r.top)*184/r.height
  const dist=k=>Math.hypot(x(k.at+origin())-px,y(k.db)-py)
  const k=visible().sort((a,b)=>dist(a)-dist(b))[0],hit=k&&dist(k)<18
  if(!hit&&keys().length>=512)return
  const frame=clamp(Math.round((px-14)/532*(c.end-c.start)*seqFPS()),0,Math.max(0,Math.ceil((c.end-c.start)*seqFPS()-1e-6)-1))
  seek(hit?k.at+origin():c.start+frame/seqFPS())
  if(time<c.start||time>=c.end)return
  canvas.setPointerCapture(e.pointerId);drag=e.pointerId;mark()
  if(!hit)update(gain(e))
 }
 canvas.onpointermove=e=>{if(drag===e.pointerId&&editable())update(gain(e))}
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{if(drag===e.pointerId)drag=null}
 render()
}

// Timeline overlay leaves the clip body and trim handles available for ordinary edits.
function mountGainLines(){
 for(const el of document.querySelectorAll('#lanes .clip.audio')){
  const row=el.closest('.lane').dataset.lane,c=doc[row][+el.dataset.index]
  if(!c.volumeKeys?.length&&mode!=="audio")continue
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2'
  svg.setAttribute('aria-hidden','true')
  el.append(svg)
  const origin=()=>c.start-(c.offset||0),x=t=>100*(t-c.start)/(c.end-c.start),y=db=>10+(12-db)*80/72
  function refresh(){
   const pts=[[0,y(volumeDb(c,c.start))]]
   const dots=[]
   for(const [i,k] of (c.volumeKeys||[]).entries()){
    const t=k.at+origin()
    if(t<c.start-1e-7||t>=c.end-1e-7)continue
    const a=x(t),b=y(k.db)
    pts.push([a,b])
    dots.push('<circle data-key="'+i+'" cx="'+a+'%" cy="'+b+'%" r="4" fill="'+(selected()===c?'#5fb6ff':'#eee')+'" stroke="#111" style="pointer-events:all;cursor:move"><title>'+k.db+' dB · Drag to edit · Alt/Option-click to remove</title></circle>')
   }
   pts.push([100,y(volumeDb(c,c.end))])
   const line=pts.slice(1).map(([a,b],i)=>'<line x1="'+pts[i][0]+'%" y1="'+pts[i][1]+'%" x2="'+a+'%" y2="'+b+'%"/>').join('')
   svg.innerHTML='<g stroke="#181818" stroke-width="3">'+line+'</g><g stroke="#ffda67" stroke-width="1.5">'+line+'</g>'+dots.join('')
  }
  el.refreshGain=refresh;refresh()
  el.addEventListener('pointerdown',e=>{
   const dot=e.target.closest('[data-key]')
   if(!dot&&!e.metaKey&&!e.ctrlKey)return
   if(!e.isPrimary||e.button!==0||recording||delivering||doc.locked[row]||razorActive||trimTool)return
   e.preventDefault();e.stopPropagation();stop()
   const bounds=svg.getBoundingClientRect(),keys=c.volumeKeys||[],step=1/seqFPS()
   const at=p=>Math.max(0,c.offset||0)+clamp(Math.round((p.clientX-bounds.left)/bounds.width*(c.end-c.start)/step),0,Math.ceil((c.end-c.start)/step-1e-6)-1)*step
   const old=dot?keys[+dot.dataset.key]:keys.find(k=>Math.abs(k.at-at(e))<step*.5)
   const rest=keys.filter(k=>k!==old),start=old?.at??at(e)
   if(!old&&keys.length>=512)return toast('Maximum 512 volume keys per clip.')
   if(old&&e.altKey){mark();c.volumeKeys=rest;sync();choose(row,+el.dataset.index,false);return}
   const initial=old?.db??volumeDb(c,start+origin())
   let changed=false,pos=start
   function move(p){
    if(p.pointerId!==e.pointerId||doc.locked[row]||recording||delivering)return
    if(old&&!changed&&Math.hypot(p.clientX-e.clientX,p.clientY-e.clientY)<3)return
    if(!changed){mark();changed=true}
    const candidate=p.shiftKey||Math.abs(p.clientX-e.clientX)<3?start:at(p)
    if(!rest.some(k=>Math.abs(k.at-candidate)<step*.5))pos=candidate
    const db=clamp(Math.round(2*(initial-(p.clientY-e.clientY)*90/bounds.height))/2,-60,12)
    c.volumeKeys=[...rest,{at:pos,db}].sort((a,b)=>a.at-b.at)
    refresh();seek(pos+origin())
   }
   function end(p){
    if(p.pointerId!==e.pointerId)return
    el.removeEventListener('pointermove',move)
    for(const type of ['pointerup','pointercancel','lostpointercapture'])el.removeEventListener(type,end)
    if(!el.isConnected)return
    if(p.type!=='pointerup'&&changed){restore(undo,redo);return}
    choose(row,+el.dataset.index,false);seek(pos+origin())
   }
   el.setPointerCapture(e.pointerId);el.addEventListener('pointermove',move)
   for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,end)
   if(!old)move(e)
  })
 }
}
