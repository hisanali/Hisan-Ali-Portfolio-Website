'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const titles = ['Afterimage','Relay','Soft Signal','Fault Line','Counterweight','Air Study','Interval','Night Transit','Low Tide'];
const scores = ['Carousel','Spiral','Grid','Roll','Field','Reveal','Trail'];
const effects = ['Clear','Flare','Prism','Bend'];
const images = titles.map((name,i) => {const img = new Image(); img.src = 'print-'+i+'.webp'; return img});
const state = {art:0,score:0,effect:0,intensity:.56,paper:'#f5f5f7',speed:1,title:''};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches, time = 0, last = 0, recording = false;
const tau = Math.PI*2;
const clamp = x => Math.max(0,Math.min(1,x));
function button(parent,label,callback){
  const b=document.createElement('button'); b.type='button'; b.textContent=label;
  b.addEventListener('click',callback); parent.append(b); return b;
}
function mark(parent,index){[...parent.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))}
function chooseArt(i){state.art=i; $('#art').value=i; mark($('#prints'),i)}
function chooseScore(i){state.score=i; $('#score').value=i; mark($('.score-list'),i)}
titles.forEach((title,i)=>{
  const b=button($('#prints'),'',()=>{chooseArt(i);openStudio()}); b.setAttribute('aria-label','Edit '+title);
  const img=images[i].cloneNode(); img.alt=''; b.append(img); $('#art').add(new Option(title,i));
});
scores.forEach((name,i)=>{button($('.score-list'),name,()=>chooseScore(i)); $('#score').add(new Option(name,i))});
effects.forEach((name,i)=>button($('#effects'),name,()=>{state.effect=i;mark($('#effects'),i)}));
chooseScore(0);chooseArt(0);mark($('#effects'),0);
const ctxFor=c=>c.getContext('2d');
function tile(g,i,x,y,w,h,angle=0,alpha=1){
  const im=images[(i+images.length)%images.length];if(!im?.naturalWidth||w<1||h<1)return;
  const r=w/h,ir=im.naturalWidth/im.naturalHeight;
  const sw=ir>r?im.naturalHeight*r:im.naturalWidth,sh=ir>r?im.naturalHeight:im.naturalWidth/r;
  g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha=alpha;
  g.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,-w/2,-h/2,w,h);g.restore()
}
function orbit(g,w,h,t,p){
  const s=Math.min(h*.19,w*.22),rx=Math.min(h*.36,w*.53)*(1+p*.8),ry=h*(.29+p*.15);
  const cards=Array.from({length:9},(_,i)=>({i,a:i*tau/9+t*.28+p*2.4})).sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));
  for(const {i,a} of cards){
    for(let j=4;j>=0;j--){
      const q=a-j*.035,scale=.84+.17*Math.sin(q);
      tile(g,i,w*.5+Math.cos(q)*rx,h*.55+Math.sin(q)*ry,s*scale*(.36+.64*Math.abs(Math.sin(q+.55))),s*scale*1.13,Math.cos(q)*.48,j?.055:1)
    }
  }
}
function wall(g,w,h,t,p){
  const size=Math.max(w*.28,115),step=size*1.14;
  g.save();g.translate(w/2,h/2);g.rotate(-.29+p*.12);
  const rows=Math.ceil((h+w)/step/2)+2,cols=Math.ceil((w+h*.4)/step/2)+2;
  for(let y=-rows;y<=rows;y++)for(let x=-cols;x<=cols;x++){
    const offset=t*15+p*step*2;
    tile(g,((x+y*3+99-Math.floor(offset/step)*3)%9+9)%9,x*step,y*step+offset%step,size,size*1.07);
  }g.restore()
}
function composition(g,w,h,t,score,art){
  const d=Math.min(w,h),cx=w/2,cy=h/2;
  if(score===2){wall(g,w,h,t,0);return}
  if(score===5){
    tile(g,art,cx,cy,d*.69,d*.88);
    g.save();g.beginPath();g.rect(0,0,w*(.5+.48*Math.sin(t*.85)),h);g.clip();tile(g,art+1,cx,cy,d*.69,d*.88);g.restore();return
  }
  const n=score===4?19:12;
  for(let i=0;i<n;i++){
    let a=i/n*tau+t*.48,x,y,s,rot;
    if(score===1){const r=d*(.08+.32*i/n);x=Math.cos(a*1.7)*r;y=Math.sin(a*1.7)*r;s=d*(.08+.15*i/n);rot=a}
    else if(score===3){const phase=(i/n+t*.065)%1;x=(phase-.5)*w*1.55;y=Math.sin(phase*tau)*d*.12;s=d*.38;rot=(phase-.5)*1.3}
    else if(score===4){x=Math.sin(i*19.1+t*.39)*w*.41;y=Math.cos(i*7.8+t*.28)*h*.37;s=d*(.09+(i%4)*.045);rot=Math.sin(a+i)*.6}
    else if(score===6){x=Math.sin(t*.7-i*.14)*d*.28;y=Math.cos(t*.9-i*.15)*d*.21;s=d*.34;rot=Math.sin(a)*.4}
    else{x=Math.cos(a)*d*.33;y=Math.sin(a)*d*.29;s=d*.19;rot=a+.2}
    tile(g,art+i,cx+x,cy+y,s,s*1.23,rot);
  }
}
function proof(g,w,h,t){
  g.fillStyle=state.paper;g.fillRect(0,0,w,h);
  composition(g,w,h,t,state.score,state.art);
  if(state.title){g.font='600 '+Math.max(14,w*.057)+'px Geist,Arial';g.textAlign='center';const tw=Math.min(w*.94,g.measureText(state.title).width+w*.045);g.fillStyle='#171719';g.fillRect((w-tw)/2,h*.85,tw,w*.082);g.fillStyle='#fff';g.fillText(state.title,w/2,h*.85+w*.06,tw-w*.025)}
}
function lens(g,w,h,t,p){
  const k=state.intensity,cx=w/2,cy=h/2,im=images[state.art];if(!im.naturalWidth)return;
  const scale=Math.max(w/im.width,h/im.height)*(1.12+.06*Math.sin(t*.4+p));
  const iw=im.width*scale,ih=im.height*scale;
  g.drawImage(im,cx-iw/2,cy-ih/2,iw,ih);
  if(state.effect===1){const x=w*(.5+.25*Math.sin(t*.6)),gr=g.createRadialGradient(x,cy,0,x,cy,w*.6);gr.addColorStop(0,'rgba(255,230,143,'+k+')');gr.addColorStop(1,'transparent');g.fillStyle=gr;g.fillRect(0,0,w,h)}
  if(state.effect===2||state.effect===3){
    for(let x=0;x<w;x+=8){const wave=Math.sin(x/w*tau*2+t*.8)*k,dx=state.effect===2?(Math.floor(x/(w/7))%2?1:-1)*w*.12*k:wave*w*.07;
      g.save();g.beginPath();g.rect(x,0,8,h);g.clip();g.drawImage(im,cx-iw*.62+dx,cy-ih*.6+wave*h*.04,iw*1.24,ih*1.2);g.restore()}
  }
}
const layers=all('[data-scene]').map(c=>({c,section:c.closest('.chapter'),stage:c.closest('.stage')}));
function renderLayer({c,section,stage},t){
  const rect=stage.getBoundingClientRect();if(rect.bottom<=0||rect.top>=innerHeight)return;
  const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
  const px=Math.min(devicePixelRatio,1.5);if(c.width!==Math.round(w*px)||c.height!==Math.round(h*px)){c.width=Math.round(w*px);c.height=Math.round(h*px)}
  const g=ctxFor(c);g.setTransform(px,0,0,px,0,0);g.clearRect(0,0,w,h);
  const p=clamp(-section.getBoundingClientRect().top/Math.max(1,section.offsetHeight-stage.offsetHeight));
  const step=Math.min(6,Math.floor(p*7));
  if(section.dataset.step!==String(step)&&!reduced.matches){
    section.dataset.step=step;
    if(section.id==='scores')chooseScore(step);
    if(section.classList.contains('devices'))all('[data-device]')[Math.min(2,Math.floor(step/2.5))].click();
    if(section.classList.contains('lens')&&step>0)all('#effects button')[Math.min(3,Math.ceil(step/2))].click();
  }
  if(section.id==='workshop')section.querySelector('.mock').style.transform='perspective(900px) rotateY('+((1-p)*-13)+'deg) rotate('+(-4+p*6)+'deg) scale('+(.89+p*.14)+')';
  if(section.id==='direction')section.querySelector('.monitor').style.transform='perspective(900px) rotateY('+((1-p)*15)+'deg) translateY('+((.5-p)*8)+'vh)';
  if(section.id==='output')section.querySelector('.output-proof').style.transform='rotate('+(-7+p*13)+'deg) scale('+(.85+p*.18)+')';
  const scene=c.dataset.scene;
  if(scene==='orbit'){orbit(g,w,h,t,p);const head=stage.querySelector('h1');head.style.transform='translateY('+(-p*32)+'vh)';head.style.opacity=1-clamp(p*1.6)}
  if(scene==='wall')wall(g,w,h,t,p);
  if(scene==='score')composition(g,w,h,t+p*8,state.score,state.art);
  if(scene==='pass'){for(let i=0;i<8;i++){const phase=(i/8+t*.035+p*.7)%1;tile(g,i,w*phase*1.6-w*.3,h*(.57+Math.sin(phase*tau)*.18),h*(.2+phase*.16),h*(.27+phase*.19),phase-.45)}}
  if(scene==='proof')proof(g,w,h,t+p*5);
  if(scene==='lens')lens(g,w,h,t,p);
}
const editor=$('#editor'), dialog=$('dialog');
function sizeEditor(){const aspect=+$('#crop').value,long=+$('#res').value;editor.width=Math.round(Math.min(1,aspect)*long);editor.height=Math.round(Math.min(1,1/aspect)*long)}
function drawEditor(t){proof(ctxFor(editor),editor.width,editor.height,t)}
function frame(now){const dt=Math.min((now-last)/1000,.08);last=now;if(!paused||recording)time+=dt*state.speed;
  if(dialog.open){drawEditor(time)}else{layers.forEach(layer=>renderLayer(layer,time))}
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
function openStudio(){sizeEditor();drawEditor(time);dialog.showModal();document.body.style.overflow='hidden'}
all('[data-open]').forEach(b=>b.onclick=openStudio);$('#close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{document.body.style.overflow=''});
$('#art').onchange=e=>chooseArt(+e.target.value);$('#score').onchange=e=>chooseScore(+e.target.value);
$('#title').oninput=e=>state.title=e.target.value;$('#paper').oninput=e=>state.paper=e.target.value;
$('#speed').oninput=e=>state.speed=e.target.value/100;$('#intensity').oninput=e=>state.intensity=e.target.value/100;
$('#crop').onchange=sizeEditor;$('#res').onchange=sizeEditor;
$('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;const src=URL.createObjectURL(f),im=new Image();im.src=src;
  try{await im.decode();const i=images.push(im)-1;$('#art').add(new Option(f.name,i));chooseArt(i);$('output').textContent='Image added.'}catch{$('output').textContent='Choose an image your browser can open.'}finally{URL.revokeObjectURL(src)}
};
function setPause(){const b=$('#pause');b.textContent=paused?'▶':'Ⅱ';b.setAttribute('aria-label',paused?'Play motion':'Pause motion')}
$('#pause').onclick=()=>{paused=!paused;setPause()};setPause();
all('[data-cue]').forEach((b,i)=>b.onclick=()=>{chooseScore([4,1,6][i]);state.speed=[1.35,.55,1][i];state.paper=['#f6ece2','#eef2de','#111112'][i];$('#paper').value=state.paper;$('#speed').value=state.speed*100;$('#reply').textContent=['Field score · warm paper','Spiral score · half speed','Trail score · black stock'][i]});
all('[data-device]').forEach((b,i)=>b.onclick=()=>{$('.device').className='device '+b.dataset.device;mark($('.device-controls'),i)});mark($('.device-controls'),0);
[['Wall print','1:1','Square artwork for an album sleeve or a printed edition.'],['Story cut','9:16','A vertical motion study for handheld screens.'],['Wide release','16:9','A landscape frame for a title sequence or a projection.']].forEach(([name,ratio,desc],i)=>{
  const card=document.createElement('article');card.innerHTML='<small>'+name+'</small><b>'+ratio+'</b><p>'+desc+'</p>';button(card,'Use this format ↗',()=>{$('#crop').selectedIndex=i;openStudio()});$('.plans').append(card)
});
function download(blob,ext){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(state.title.trim()||'kinetic-edition')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
$('#png').onclick=()=>{drawEditor(time);editor.toBlob(blob=>{if(blob){download(blob,'png');$('output').textContent='PNG exported.'}})};
const video=$('#video');if(!window.MediaRecorder||!editor.captureStream){video.disabled=true;video.title='Video recording unavailable in this browser'}
video.onclick=()=>{
  const stream=editor.captureStream(+$('#fps').value);let rec;
  try{rec=new MediaRecorder(stream)}catch{stream.getTracks().forEach(tr=>tr.stop());$('output').textContent='Video recording unavailable. Use Save PNG.';return}
  const chunks=[];recording=true;video.disabled=true;$('#close').disabled=true;$('#crop').disabled=$('#res').disabled=true;
  const prevent=e=>e.preventDefault();dialog.addEventListener('cancel',prevent);$('output').textContent='Recording four seconds…';
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{download(new Blob(chunks,{type:rec.mimeType}),rec.mimeType.includes('mp4')?'mp4':'webm');recording=false;video.disabled=$('#close').disabled=$('#crop').disabled=$('#res').disabled=false;dialog.removeEventListener('cancel',prevent);stream.getTracks().forEach(tr=>tr.stop());$('output').textContent='Motion edition exported.'};
  rec.start();setTimeout(()=>rec.stop(),4000)
};
