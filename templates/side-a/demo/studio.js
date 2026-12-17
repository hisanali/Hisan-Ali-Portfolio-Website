const $=id=>document.getElementById(id);
const releases=[
 {name:'After Hours',style:'Broken funk',tempo:104,color:'#f2a77c',notes:'A syncopated kick pushes against a straight backbeat. The short bass line answers the snare on the offbeat.',steps:[[0,3,8,10],[4,12],[0,2,4,6,8,10,12,14],[0,3,7,10,14]]},
 {name:'Concrete FM',style:'Warehouse electro',tempo:128,color:'#bee558',notes:'Four kicks anchor the bar. A clipped minor bass phrase and bright hats give the groove its forward motion.',steps:[[0,4,8,12],[4,12],[2,6,10,14,15],[0,2,5,8,11,14]]},
 {name:'Low Horizon',style:'Desert downtempo',tempo:78,color:'#e9a39b',notes:'A spacious half-time groove with a single heavy snare. Sparse hats leave room for the low, sustained bass tones.',steps:[[0,6,11],[8],[0,3,6,10,14],[0,6,10,13]]}
];
const voices=['Kick','Snare','Hat','Bass'],key='side-a-work-v1';
function preset(i){const r=releases[i];return {index:i,sleeve:i,title:r.name,artist:'Side A Sessions',tempo:r.tempo,steps:r.steps.map(on=>Array.from({length:16},(_,j)=>on.includes(j)))}}
let work=preset(0);
try{const s=JSON.parse(localStorage.getItem(key));if(s&&releases[s.index]&&releases[s.sleeve]&&typeof s.title==='string'&&typeof s.artist==='string'&&Number.isInteger(s.tempo)&&s.tempo>=65&&s.tempo<=155&&s.steps.length===4&&s.steps.every(row=>row.length===16&&row.every(v=>typeof v==='boolean')))work=s}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(work))}catch{}}
let audio=null,master=null,next=0,step=0,timer=null,raf=0,events=[],lastStep=-1;
const noiseBuffers=new WeakMap();
function noise(ctx){
 if(noiseBuffers.has(ctx))return noiseBuffers.get(ctx);
 const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.22),ctx.sampleRate),samples=b.getChannelData(0);
 let seed=3181;for(let i=0;i<samples.length;i++){seed=(1664525*seed+1013904223)>>>0;samples[i]=seed/2147483648-1}noiseBuffers.set(ctx,b);return b
}
function trigger(ctx,bus,voice,s,t,beat){
 const env=ctx.createGain(),len=[.21,.16,.065,Math.min(.25,beat*1.6)][voice];
 env.gain.setValueAtTime(.001,t);env.gain.exponentialRampToValueAtTime([.78,.38,.20,.27][voice],t+.004);env.gain.exponentialRampToValueAtTime(.001,t+len);env.connect(bus);
 let src;
 if(voice===1||voice===2){src=ctx.createBufferSource();src.buffer=noise(ctx);const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=voice===1?950:6900;src.connect(f).connect(env)}
 else{src=ctx.createOscillator();src.type=voice===0?'sine':'triangle';src.frequency.setValueAtTime(voice===0?145:[55,65.4,73.4,82.4][Math.floor(s/4)],t);if(voice===0)src.frequency.exponentialRampToValueAtTime(42,t+.15);src.connect(env)}
 src.start(t);src.stop(t+len+.001)
}
function barStep(ctx,bus,s,t,beat){work.steps.forEach((row,v)=>{if(row[s])trigger(ctx,bus,v,s,t,beat)})}
function queue(){const beat=15/work.tempo;while(next<audio.currentTime+.10){barStep(audio,master,step,next,beat);events.push({step,time:next});step=(step+1)%16;next+=beat}}
function lights(){while(events.length&&events[0].time<=audio.currentTime){lastStep=events.shift().step;document.querySelectorAll('.pad.current').forEach(b=>b.classList.remove('current'));document.querySelectorAll('[data-step="'+lastStep+'"]').forEach(b=>b.classList.add('current'));$('step-count').textContent='STEP '+String(lastStep+1).padStart(2,'0')+' / 16'}raf=requestAnimationFrame(lights)}
function playbackUI(on){document.body.classList.toggle('playing',on);document.querySelectorAll('[data-play]').forEach((b,i)=>{b.setAttribute('aria-pressed',on);b.innerHTML=(on?['Ⅱ Pause the loop','Ⅱ','Ⅱ Pause']:['<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg> Listen to the loop','<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg>','<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg> Play'])[i]})}
function stop(){clearInterval(timer);timer=null;cancelAnimationFrame(raf);events=[];if(master){master.gain.setTargetAtTime(.0001,audio.currentTime,.007);master=null}playbackUI(false);document.querySelectorAll('.pad.current').forEach(b=>b.classList.remove('current'))}
async function play(){if(timer){stop();return}const buttons=[...document.querySelectorAll('[data-play]')];buttons.forEach(b=>b.disabled=true);try{audio??=new AudioContext();await audio.resume();master=audio.createGain();master.gain.value=.72;master.connect(audio.destination);step=0;next=audio.currentTime+.04;queue();timer=setInterval(queue,25);lights();playbackUI(true)}catch{$('message').textContent='Audio could not start. Try the play control again.'}finally{buttons.forEach(b=>b.disabled=false)}}
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=play);addEventListener('pagehide',stop);
const imgs=releases.map((_,i)=>{const im=new Image();im.onload=()=>drawProof();im.src='sleeve-'+i+'.webp';return im});
function drawProof(){const c=$('proof').getContext('2d'),im=imgs[work.sleeve];if(!im.complete||!im.naturalWidth)return;c.fillStyle='#f3ebd5';c.fillRect(0,0,1000,1000);c.drawImage(im,30,28,940,760);c.fillStyle='#21231c';c.font='bold 86px Arial';c.fillText(work.title||'Untitled',28,891,940);c.font='31px monospace';c.fillText(work.artist||'Independent release',32,952,830);c.fillText('◉',917,952)}
function render(){
 $('title').value=work.title;$('artist').value=work.artist;$('tempo').value=work.tempo;$('bpm').value=work.tempo;$('deck-tempo').textContent=work.tempo+' BPM';
 document.querySelector('.track-name').textContent=work.title||'Untitled';document.querySelector('.label').style.background=releases[work.sleeve].color;
 document.querySelectorAll('.pad').forEach((b,i)=>b.setAttribute('aria-pressed',work.steps[Math.floor(i/16)][i%16]));[...$('sleeves').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===work.sleeve));drawProof()
}
voices.forEach((v,i)=>{const row=document.createElement('div');row.className='row';const name=document.createElement('strong');name.textContent=v;row.append(name);for(let j=0;j<16;j++){const b=document.createElement('button');b.className='pad';b.dataset.step=j;b.setAttribute('aria-label',v+' step '+(j+1));b.onclick=()=>{work.steps[i][j]=!work.steps[i][j];b.setAttribute('aria-pressed',work.steps[i][j]);save()};row.append(b)}$('grid').append(row)});
releases.forEach((r,i)=>{const card=document.createElement('article');card.className='record';card.innerHTML='<img loading="lazy" alt=""><small></small><h3></h3><details><summary>Open details</summary><p></p><button>Load this groove ↗︎</button></details>';card.firstChild.src='sleeve-'+i+'.webp';card.querySelector('small').textContent=r.style.toUpperCase()+' / '+r.tempo+' BPM';card.querySelector('h3').textContent=r.name;card.querySelector('p').textContent=r.notes;card.querySelector('button').onclick=()=>{stop();work=preset(i);render();save();$('machine').scrollIntoView()};$('records').append(card);
 const sw=document.createElement('button');sw.style.backgroundImage='url(sleeve-'+i+'.webp)';sw.setAttribute('aria-label',r.name+' artwork');sw.onclick=()=>{work.sleeve=i;render();save()};$('sleeves').append(sw)});
$('tempo').oninput=e=>{work.tempo=+e.target.value;render();save()};for(const id of ['title','artist'])$(id).oninput=e=>{work[id]=e.target.value;render();save()};$('restore').onclick=()=>{work.steps=preset(work.index).steps;render();save()};
function file(blob,extension){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(work.title.trim()||'Side A')+'.'+extension;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
$('png').onclick=async()=>{await imgs[work.sleeve].decode();drawProof();$('proof').toBlob(b=>{if(b)file(b,'png')})};
$('wav').onclick=async()=>{const b=$('wav');b.disabled=true;try{const rate=44100,beat=15/work.tempo,size=Math.round(rate*beat*16),ctx=new OfflineAudioContext(1,size,rate),bus=ctx.createGain();bus.gain.value=.72;bus.connect(ctx.destination);for(let s=0;s<16;s++)barStep(ctx,bus,s,s*beat,beat);
 const samples=(await ctx.startRendering()).getChannelData(0),buf=new ArrayBuffer(44+size*2),view=new DataView(buf);
 function str(at,s){for(let i=0;i<s.length;i++)view.setUint8(at+i,s.charCodeAt(i))}
 str(0,'RIFF');view.setUint32(4,36+size*2,true);str(8,'WAVE');str(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);str(36,'data');view.setUint32(40,size*2,true);for(let i=0;i<size;i++)view.setInt16(44+i*2,Math.max(-1,Math.min(1,samples[i]))*32767,true);
 file(new Blob([buf],{type:'audio/wav'}),'wav');$('message').textContent='Loop exported · 44.1 kHz WAV.'}catch{$('message').textContent='Export failed. Try again.'}finally{b.disabled=false}};
render();
