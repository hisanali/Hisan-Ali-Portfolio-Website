'use strict'
const busNames={dx:'Dialogue',mx:'Music',main:'Master'}
const stripIds=[...soundIDs,...Object.keys(busNames)]
const defaultStrip={db:0,pan:0,mute:false,solo:false,route:'main'}
function checkConsole(d){
 const m=d.consoleMix
 if(m===undefined)return
 if(!m||typeof m!=='object'||Array.isArray(m))throw Error('Invalid mixer')
 for(const [id,s] of Object.entries(m)){
  if(id==='limit'){if(typeof s!=='boolean')throw Error('Invalid ceiling');continue}
  if(!stripIds.includes(id)||!s||!Number.isFinite(s.db)||s.db< -60||s.db>18||!Number.isFinite(s.pan)||Math.abs(s.pan)>100||typeof s.mute!=='boolean'||typeof s.solo!=='boolean'||!Object.hasOwn(busNames,s.route)||(!soundIDs.includes(id)&&s.route!=='main'))throw Error('Invalid channel strip')
 }
}
const strip=(id,d=doc)=>d.consoleMix?.[id]||defaultStrip
const audible=(id,d=doc)=>{
 const s=strip(id,d)
 if(s.mute||d.off[id])return false
 if(id==='main')return true
 if(soundIDs.includes(id)&&s.route==='main'&&['dx','mx'].some(k=>strip(k,d).solo))return false
 const group=soundIDs.includes(id)?soundRows(d):['dx','mx']
 return s.solo||!group.some(t=>strip(t,d).solo)
}
let liveConsole
function makeConsole(context,outputs,live=false,preCeiling=false){
 const nodes={}
 for(const id of stripIds){
  const input=context.createStereoPanner(),gain=context.createGain()
  input.connect(gain)
  nodes[id]={input,gain}
  if(live){
   const meter=context.createAnalyser();meter.fftSize=2048
   nodes[id].meter=meter;if(id!=="main")gain.connect(meter)
  }
 }
 const ceiling=context.createWaveShaper()
 const curve=new Float32Array(4097),cap=10**(-1/20)
 for(let i=0;i<curve.length;i++)curve[i]=Math.max(-cap,Math.min(cap,i/2048-1))
 ceiling.curve=curve
 for(const out of outputs)ceiling.connect(out)
 function refresh(){
  for(const id of stripIds){
   const n=nodes[id],s=strip(id)
   const vol=audible(id)&&s.db> -60?10**(s.db/20):0
   const param=n.gain.gain
   if(vol!==n.vol){
    if(live&&n.vol!==undefined)param.setTargetAtTime(vol,context.currentTime,.005)
    else param.value=vol
    n.vol=vol
   }
   if(n.pan!==s.pan){n.input.pan.value=s.pan/100;n.pan=s.pan}
   const targets=id==='main'?(!preCeiling&&doc.consoleMix?.limit?[ceiling]:outputs):[nodes[s.route].input]
   if(n.target!==targets[0]){
    if(live&&id==='main'){
     if(n.monitor)n.monitor.disconnect(n.meter)
     n.monitor=targets[0]===ceiling?ceiling:n.gain;n.monitor.connect(n.meter)
    }
    for(const prev of n.targets||[])n.gain.disconnect(prev)
    for(const dst of targets)n.gain.connect(dst)
    n.targets=targets;n.target=targets[0]
   }
  }
 }
 refresh()
 return {nodes,refresh}
}
// Stereo K weighting at 48 kHz. Integrate 400 ms windows at 100 ms intervals.
function measureProgram(pcm){
 const blocks=[],energy=new Float64Array(4)
 let peak=0
 const filters=Array.from({length:2},()=>[stage(1.53512485958697,-2.69169618940638,1.19839281085285,-1.69065929318241,.73248077421585),stage(1,-2,1,-1.99004745483398,.99007225036621)])
 function stage(a,b,c,d,e){
  let u=0,v=0
  return x=>{const y=x*a+u;u=x*b-d*y+v;v=x*c-e*y;return y}
 }
 for(let i=0;i<pcm.length;i++){
  const x=pcm[i],f=filters[i%2],y=f[1](f[0](x))
  peak=Math.max(peak,Math.abs(x))
  const slot=Math.floor(i/9600)%4
  if(i%9600===0)energy[slot]=0
  energy[slot]+=y*y
  if(i>=38399&&i%9600===9599)blocks.push((energy[0]+energy[1]+energy[2]+energy[3])/19200)
 }
 const mean=a=>a.reduce((sum,x)=>sum+x,0)/a.length
 const abs=blocks.filter(x=>x>10**((-70+.691)/10)),gate=mean(abs)/10
 return {lufs:abs.length?-.691+10*Math.log10(mean(abs.filter(x=>x>=gate))):-Infinity,peak:20*Math.log10(peak)}
}
let mixerFrame=0,mixTarget=-14,analyzingMix=false
function showMixer(){
 cancelAnimationFrame(mixerFrame)
 const root=document.getElementById('consolePanel')
 document.body.classList.toggle('mixing',mode==='audio')
 if(mode!=='audio')return
 const ids=[...soundRows(),'dx','mx','main']
 root.innerHTML='<div class="strips"></div><div class="measure"><select aria-label="Target LUFS">'+[-14,-16,-23,-24].map(t=>'<option value="'+t+'">'+t+' LUFS</option>').join('')+'</select><button class="mini">Analyze</button><button class="mini">Normalize</button><output></output></div>'
 const limit=document.getElementById('limitMix'),status=root.querySelector('output'),target=root.querySelector('select')
 target.value=mixTarget;target.onchange=()=>mixTarget=+target.value
 limit.checked=!!doc.consoleMix?.limit
 limit.onchange=()=>{if(delivering||recording)return;mark();(doc.consoleMix??={}).limit=limit.checked;sync();status.textContent=''}
 const meters=[]
 for(const id of ids){
  const channel=document.createElement('div'),track=soundIDs.includes(id),main=id==='main'
  channel.className='mixStrip '+(track?'trackMix':main?'masterMix':'busMix')
  const name=busNames[id]||trackName(id),s=strip(id)
  channel.innerHTML='<b>'+name+'</b>'+(track?'<select aria-label="'+name+' output">'+Object.entries(busNames).map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select>':'<small>'+(main?'Stereo out':'→ Master')+'</small>')+
   '<input type="range" min="-100" max="100" data-mix="pan" aria-label="'+name+' pan"><span></span><div class="fader"><input type="range" data-mix="db" min="-60" max="18" step=".1" aria-label="'+name+' gain"><div class="vu"><i></i></div><small><i>+18</i><i>0</i><i>−18</i><i>−36</i><i>−60</i></small></div><strong></strong><div><button class="mini" aria-label="Mute '+name+'">M</button>'+(main?'':' <button class="mini" aria-label="Solo '+name+'">S</button>')+'</div>'
  root.querySelector('.strips').append(channel)
  meters.push([id,channel.querySelector('.vu i')])
  const locked=track&&doc.locked[id]
  const update=(key,value,first=true)=>{
   if(locked||delivering||recording)return
   if(first)mark()
   ;(doc.consoleMix??={})[id]={...strip(id),[key]:value}
   status.textContent='';sync()
  }
  for(const input of channel.querySelectorAll('input')){
   let first=true
   const key=input.dataset.mix,readout=channel.querySelector(key==='db'?'strong':'span')
   const display=v=>readout.textContent=key==='pan'?(v?(v<0?'L ':'R ')+Math.abs(v):'C'):(v===-60?'−∞':v.toFixed(1))+' dB'
   input.value=s[key];display(s[key])
   input.oninput=()=>{update(key,+input.value,first);first=false;display(+input.value)}
   input.onchange=input.onblur=()=>first=true
   input.ondblclick=()=>{input.value=0;first=true;input.oninput();first=true}
  }
  if(track){const route=channel.querySelector('select');route.value=s.route;route.onchange=()=>update('route',route.value)}
  channel.querySelectorAll('button').forEach((b,i)=>{
   const key=i?'solo':'mute'
   b.classList.toggle('lit',s[key])
   b.onclick=()=>{update(key,!strip(id)[key]);b.classList.toggle('lit',strip(id)[key])}
  })
  for(const el of channel.querySelectorAll('input,select,button'))el.disabled=!!locked
 }
 const buf=new Float32Array(2048)
 function tick(){
  if(mode!=='audio')return
  for(const [id,bar] of meters){
   const meter=liveConsole?.nodes[id].meter
   const db=meter&&playing?readDb(meter,buf,true):-60
   bar.style.height=clamp(-db/60*100,0,100)+'%'
  }
  mixerFrame=requestAnimationFrame(tick)
 }
 tick()
 root.querySelectorAll('.measure button').forEach((b,i)=>b.onclick=async()=>{
  if(analyzingMix)return toast("Analysis already running")
  if(delivering||recording||muted)return toast('Unmute and finish recording or exporting first.')
  const frames=Math.ceil(contentLength()*seqFPS())
  if(frames<.4*seqFPS()||frames>600*seqFPS())return toast('Analyze a sequence from 0.4 seconds to 10 minutes.')
  stop()
  const original=doc,state=JSON.stringify(doc),goal=+target.value
  const stale=()=>doc!==original||!status.isConnected||delivering||recording||muted||state!==JSON.stringify(doc)
  analyzingMix=true;status.textContent='Measuring…'
  try{
   const pcm=await mixOffline(frames,stale,!!i)
   if(stale()){status.textContent='Mix changed';return}
   const {lufs,peak}=measureProgram(pcm)
   if(!Number.isFinite(lufs)){status.textContent='Below gate';return}
   if(i){
    const s=strip('main'),db=clamp(Math.floor((s.db+Math.min(goal-lufs,-1-peak))*10)/10,-59.9,18)
    mark();(doc.consoleMix??={}).main={...s,db};sync();showMixer()
    root.querySelector('output').textContent='Gain '+(db-s.db).toFixed(1)+' dB'
   }else status.textContent=lufs.toFixed(1)+' LUFS · '+peak.toFixed(1)+' dBFS'
  }catch(e){status.textContent='Analysis failed';toast(e.message)}finally{analyzingMix=false}
 })
}
