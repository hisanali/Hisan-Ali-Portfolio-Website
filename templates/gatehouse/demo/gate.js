'use strict';
const $=s=>document.querySelector(s);
const layouts=[
 ['Flight',['MUSCAT','TO ISTANBUL','07:45  GO →']],
 ['Wedding',['LEILA + SAM','14 MAY 2027','SAVE THE DAY']],
 ['Welcome',['WELCOME HOME','WE MISSED','YOU!']],
 ['Showtime',['ROOM 02','LIVE JAZZ','DOORS 20:30']]
];
const defaults=[['MUSCAT','TO PARIS','BOARDING'],['TOKYO','GATE  12','ON TIME'],['LISBON','FINAL CALL','18:35']];
let messages=defaults,selected=0,current=0,ink='#ffca28',delay=5000;
try{
 const saved=JSON.parse(localStorage.getItem('gatehouse-v1'));
 if(saved?.messages?.length&&saved.messages.every(m=>Array.isArray(m)&&m.length===3&&m.every(s=>typeof s==='string'))){
 messages=saved.messages;ink=saved.ink;delay=saved.delay
 }
}catch{}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!reduced.matches,audio=null,sound=false,changed=performance.now(),editTime=changed,old=messages.at(-1),previous=['','',''];
const dialog=$('dialog');
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function draw(canvas,lines,from,elapsed,color=ink){
 if(canvas.width!==1440){canvas.width=1440;canvas.height=522}
 const g=canvas.getContext('2d');g.fillStyle='#11120f';g.fillRect(0,0,1440,522);
 g.font='bold 134px Mono, monospace';g.textAlign='center';g.textBaseline='middle';
 const tile=g.createLinearGradient(0,-78,0,78);
 tile.addColorStop(0,'#383936');tile.addColorStop(.5,'#262724');tile.addColorStop(.51,'#1a1b19');tile.addColorStop(1,'#333431');
 for(let row=0;row<3;row++)for(let col=0;col<12;col++){
  const end=lines[row][col]||' ',start=from[row][col]||' ';
  const age=reduced.matches?2000:elapsed-col*47-row*92;
  const flipped=Math.floor(age/95),fraction=age/95-flipped;
  const letter=n=>n<=0?start:n>=5?end:alphabet[(col*7+n*9+row*5)%alphabet.length];
  const moving=age>=0&&flipped<5&&start!==end;
  const face=age<0?start:end;
  g.save();g.translate(71+118*col,92+169*row);
  function paint(ch){g.fillStyle=tile;g.beginPath();g.roundRect(-55,-80,110,160,7);g.fill();g.fillStyle=row===0?color:'#f8f5e9';g.fillText(ch,0,5,100)}
  if(!moving)paint(face);
  else{
   paint(letter(flipped+1));g.save();g.beginPath();g.rect(-56,0,112,82);g.clip();paint(letter(flipped));g.restore();
   g.save();g.scale(1,Math.max(.015,Math.abs(Math.cos(Math.PI*fraction))));g.beginPath();g.rect(-56,fraction<.5?-82:0,112,82);g.clip();paint(letter(flipped+(fraction>=.5?1:0)));g.fillStyle='rgba(0,0,0,'+(.57*Math.sin(fraction*Math.PI))+')';g.fillRect(-56,-82,112,164);g.restore()
  }
  g.fillStyle='#10110e';g.fillRect(-56,-2,112,5);g.fillRect(-55,-10,5,20);g.fillRect(50,-10,5,20);g.restore()
 }
}
function clack(){
 if(!sound||!audio)return;
 for(let i=0;i<11;i++){
 const osc=audio.createOscillator(),gain=audio.createGain(),at=audio.currentTime+i*.065;
 osc.type='triangle';osc.frequency.value=380+i%4*78;gain.gain.setValueAtTime(.048,at);gain.gain.exponentialRampToValueAtTime(.0001,at+.028);
 osc.connect(gain).connect(audio.destination);osc.start(at);osc.stop(at+.03)
 }
}
$('#sound').onclick=async()=>{audio??=new AudioContext();await audio.resume();sound=!sound;$('#sound').textContent=sound?'Sound on':'Sound off';clack()};
function switchTo(i){
 old=messages[current]||messages[0];current=(i+messages.length)%messages.length;changed=performance.now();clack()
}
function playback(){
 $('#play').textContent=playing?'Ⅱ Pause':'▶ Play';$('#toggle').textContent=playing?'Pause':'Play'
}
$('#play').onclick=$('#toggle').onclick=()=>{playing=!playing;changed=performance.now()-1400;old=messages[current];playback()};
$('#prev').onclick=()=>switchTo(current-1);$('#next').onclick=()=>switchTo(current+1);
function save(){
 try{localStorage.setItem('gatehouse-v1',JSON.stringify({messages,ink,delay}))}catch{$('#feedback').textContent='Storage unavailable. Changes apply to this visit.'}
 draw($('#proof'),messages[selected],messages[selected],2000);
 $('#info').textContent='SIGN '+(selected+1)+' / '+messages.length;
}
function choose(i){
 previous=messages[selected]||['','',''];selected=i;editTime=performance.now();switchTo(i);
 $('#tabs').replaceChildren();
 messages.forEach((m,j)=>{const b=document.createElement('button');b.textContent=String(j+1).padStart(2,'0');b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>choose(j);$('#tabs').append(b)});
 [...$('#lines').elements].forEach((el,j)=>el.value=messages[i][j]);
 $('#remove').disabled=messages.length===1;$('#add').disabled=messages.length>=8;save()
}
for(let j=0;j<3;j++){
 const label=document.createElement('label'),input=document.createElement('input');
 label.textContent='LINE 0'+(j+1);input.maxLength=12;input.autocomplete='off';
 input.oninput=()=>{previous=[...messages[selected]];messages[selected][j]=input.value.toUpperCase().slice(0,12);editTime=performance.now()-j*92;save()};
 label.append(input);$('#lines').append(label)
}
$('#lines').onsubmit=e=>e.preventDefault();
$('#add').onclick=()=>{messages.push(['','','']);choose(messages.length-1);$('#lines input').focus()};
$('#remove').onclick=()=>{messages.splice(selected,1);choose(Math.max(0,selected-1))};
$('#ink').value=ink;$('#delay').value=delay/1000;
$('#ink').onchange=e=>{ink=e.target.value;save()};$('#delay').onchange=e=>{delay=+e.target.value*1000;save()};
$('#replay').onclick=()=>{previous=['','',''];editTime=performance.now();clack()};
$('#present').onclick=()=>{switchTo(selected);dialog.showModal();dialog.requestFullscreen?.().catch(()=>{})};
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>{if(document.fullscreenElement)document.exitFullscreen()};
const examples=layouts.map(([name,lines],i)=>{
 const b=document.createElement('button'),c=document.createElement('canvas'),span=document.createElement('span');span.textContent=name;
 b.append(c,span);$('#examples').append(b);b.onclick=()=>{messages[selected]=[...lines];choose(selected);$('#replay').click();$('#studio').scrollIntoView()};
 return {c,lines,i}
});
function download(blob,ext){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Gatehouse-'+(selected+1)+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),15000)}
$('#png').onclick=()=>$('#proof').toBlob(blob=>download(blob,'png'));
const record=$('#video'),statusText=$('#status');
if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){record.disabled=true;statusText.textContent='Video recording unavailable in this browser.'}
record.onclick=()=>{
 const frames=messages.map(m=>[...m]),duration=delay,color=ink,canvas=document.createElement('canvas');
 draw(canvas,frames[0],['','',''],0,color);
 const stream=canvas.captureStream(30),chunks=[];
 let recorder;
 function cleanup(){record.disabled=false;stream.getTracks().forEach(t=>t.stop())}
 try{
 recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 recorder.onstop=()=>{cleanup();if(!chunks.length){statusText.textContent='Recording failed.';return}download(new Blob(chunks,{type:recorder.mimeType}),recorder.mimeType.includes('mp4')?'mp4':'webm');statusText.textContent='Rotation saved.'};
 recorder.start();record.disabled=true
 }catch{cleanup();statusText.textContent='Recording unavailable. Try PNG.';return}
 const start=performance.now();
 function capture(now){
 const elapsed=Math.max(0,now-start),i=Math.floor(elapsed/duration);
 if(i>=frames.length){recorder.stop();return}
 draw(canvas,frames[i],frames[i-1]||['','',''],elapsed%duration,color);statusText.textContent='Recording '+(i+1)+' of '+frames.length+' · Keep this tab open';requestAnimationFrame(capture)
 }
 requestAnimationFrame(capture)
};
let last=0;
function frame(t){
 requestAnimationFrame(frame);if(t-last<32)return;last=t;
 if(playing&&t-changed>delay)switchTo(current+1);
 const visible=c=>{const r=c.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};
 const active=dialog.open?$('#wall'):$('#hero');
 if(visible(active))draw(active,messages[current],old,t-changed);
 if(visible($('#preview')))draw($('#preview'),messages[selected],previous,t-editTime);
 $('#count').textContent='SIGN '+(current+1)+' / '+messages.length;
 $('#clock').textContent=new Date().toLocaleTimeString('en-GB')+'  LOCAL';
 const y=Math.max(0,-$('.sky').getBoundingClientRect().top);
 if(!reduced.matches){
 $('.photo').style.setProperty('--offset',y*.11+'px');$('.board').style.setProperty('--pitch',y*.023+'deg');
 for(const el of [$('.proof'),$('.pass')])el.style.setProperty('--tilt',(el.getBoundingClientRect().top/innerHeight-.3)*8+'deg')
 }
 for(const {c,lines,i} of examples)if(visible(c)){
 const progress=(innerHeight-c.getBoundingClientRect().top)/innerHeight;
 draw(c,lines,['','',''],progress*4800-i%2*140,['#ffca28','#ffb6ce','#a5e2be','#ff7954'][i])
 }
}
choose(0);old=['','',''];playback();document.fonts.ready.then(save);requestAnimationFrame(frame);
