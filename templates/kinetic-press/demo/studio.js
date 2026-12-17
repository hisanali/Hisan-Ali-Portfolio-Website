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
let previousScore=state.score,scoreChangedAt=0;
function chooseScore(i){if(i!==state.score){previousScore=state.score;scoreChangedAt=performance.now()}state.score=i; $('.score-list').style.setProperty('--selected',i); $('#score').value=i; mark($('.score-list'),i)}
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
  g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=alpha;
  g.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,-w/2,-h/2,w,h);g.restore()
}
function orbit(g,w,h,t,p){
  const narrow=w<700, size=Math.min(h*.18,w*(narrow?.27:.23));
  const radius=Math.min(h*.325,w*(narrow?.56:.36));
  const expand=1+p*p*2.1, count=9;
  const cards=Array.from({length:count},(_,i)=>({i,a:i*tau/count+t*.43+p*3.1})).sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));
  // The outer prints pass the edge of the viewport before the inner ring expands.
  const outerWeight=.68+.32*Math.sin(t*.27);
  for(let i=0;i<6;i++){
    const a=i*tau/6-t*.21+.36,reach=radius*(1.96+p*.9);
    tile(g,i+2,w*.5+Math.cos(a)*reach,h*.48+Math.sin(a)*h*.54*expand,size*.96,size*1.12,Math.cos(a)*.48,outerWeight);
  }
  for(const {i,a} of cards){
    for(let j=7;j>=0;j--){
      const q=a-j*.022,depth=.85+.18*Math.sin(q),extent=size*depth;
      const x=w*.5+radius*expand*Math.cos(q),y=h*(narrow?.51:.48)+Math.sin(q)*h*.29*expand;
      tile(g,i,x,y,extent*(.4+.6*Math.abs(Math.cos(q-.7))),extent*1.06,Math.sin(q+.3)*.51,j?.025+(7-j)*.006:1)
    }
  }
}
function wall(g,w,h,t,p){
  const size=Math.max(w*.28,115),step=size*1.14;
  g.save();g.translate(w/2,h/2);g.transform(1,-.24,.51,.78,0,0);g.rotate(-.12+p*.09);
  const rows=Math.ceil((h+w)/step/2)+2,cols=Math.ceil((w+h*1.1)/step/2)+2;
  for(let y=-rows;y<=rows;y++)for(let x=-cols;x<=cols;x++){
    const offset=t*22+p*step*3;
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
  if(score===0){
    const carousel=Array.from({length:12},(_,i)=>({i,a:t*.43+i*tau/12})).sort((u,v)=>Math.sin(u.a)-Math.sin(v.a));
    for(const {i,a} of carousel){
      const depth=(1+Math.sin(a))/2,sz=d*(.14+.18*depth);
      tile(g,art+i,cx+Math.cos(a)*d*.35,cy+(depth-.5)*d*.12,sz*(.16+.84*Math.abs(Math.sin(a))),sz*1.2,Math.cos(a)*.13);
    }return;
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
  const target=clamp(-section.getBoundingClientRect().top/Math.max(1,section.offsetHeight-stage.offsetHeight));
  const old=progress.get(section)??target;
  const p=reduced.matches||Math.abs(target-old)>.48?target:old+(target-old)*scrollEase;
  progress.set(section,p);
  const step=Math.min(6,Math.floor(clamp((p-.075)/.925)*7));
  if(section.dataset.step!==String(step)&&!reduced.matches){
    section.dataset.step=step;
    if(section.id==='scores')chooseScore(step);
    if(section.classList.contains('devices'))all('[data-device]')[Math.min(2,Math.floor(step/2.5))].click();
    if(section.classList.contains('lens')&&step>0)all('#effects button')[Math.min(3,Math.ceil(step/2))].click();
  }
  const scene=c.dataset.scene;
  if(scene==='orbit'){
    orbit(g,w,h,t,p);const head=stage.querySelector('h1');
    head.style.transform='translateY('+(-p*18)+'vh)';head.style.opacity=1-clamp((p-.28)*2);
    stage.querySelector('.hero-foot').style.opacity=1-clamp((p-.48)*2.4);
  }
  if(section.id==='workshop'){
    const phase=Math.min(3,Math.floor(p*4));all('.steps>div').forEach((el,i)=>el.classList.toggle('active',i===phase));
    stage.style.setProperty('--play',Math.round(p*100)+'%');
    const mw=c.clientWidth,mh=c.clientHeight;
    g.fillStyle=['#e6e5e8','#ed5535','#c2cdeb','#222324'][phase];g.fillRect(0,0,mw,mh);
    if(phase===3)composition(g,mw,mh,t+p*8,3,state.art);
    else{
      const sz=Math.min(mh*.78,mw*.48);
      tile(g,state.art+Math.floor(p*2),mw/2,mh*.48,sz*.82,sz*1.16,Math.sin(t*.32)*.025);
      if(phase>0){g.textAlign='center';g.fillStyle='#fff';g.font='600 '+Math.round(sz*.13)+'px Geist,Arial';g.fillText(state.title||'Moving edition',mw/2,mh*.82)}
    }
    return;
  }
  if(section.id==='direction'){
    const monitor=section.querySelector('.monitor'),step=Math.min(2,Math.floor(p*3));
    monitor.style.transform='translate('+(-p*2)+'vw,'+(-p*9)+'vh) scale('+(.76+p*.28)+')';
    const desk=section.querySelector('.copy');
    desk.classList.toggle('directing',p>.47&&!reduced.matches);
    const strip=section.querySelector('.cue-strip');
    strip.textContent=['Ready for direction','Field score · Proof 02','Trail score · Proof 03'][step];
    section.style.setProperty('--direction',p);
  }
  if(section.id==='output'){
    const el=section.querySelector('.output-proof');
    el.style.width=Math.min(innerWidth*.44,innerHeight*(.3+.48*(1-p)))+'px';
    el.style.height=Math.min(innerWidth<700?innerHeight*.38:innerHeight*.67,innerHeight*(.38+.28*p))+'px';
  }
  if(scene==='wall')wall(g,w,h,t,p);
  if(scene==='score'){
    const blend=reduced.matches?1:clamp((performance.now()-scoreChangedAt)/380);
    if(blend<1){
      g.save();g.translate(-w*.055*blend,0);g.globalAlpha=1-blend;
      composition(g,w,h,t+p*8,previousScore,state.art);g.restore();
    }
    g.save();g.translate(w*.055*(1-blend),0);g.globalAlpha=blend;
    composition(g,w,h,t+p*8,state.score,state.art);g.restore();
  }
  if(scene==='pass'){
    const scale=Math.min(w*.35,h*.48),cx=w*(.76-p*.36),cy=h*.52;
    for(let i=4;i>=0;i--)tile(g,state.art+i,cx+i*scale*.06,cy+i*scale*.025,scale*.73,scale,Math.sin(t*.4+i)*.035+(i-2)*.056);
    stage.querySelector('h2').style.transform='translate('+((.16-p*.74)*w)+'px,-50%)';
  }
  if(scene==='proof')proof(g,w,h,t+p*5);
  if(scene==='lens'){
    lens(g,w,h,t,p);
    // Pull the optical study back into the editor at the end of the chapter.
    const reveal=Math.max(1-clamp(p/.29),clamp((p-.84)/.16));
    if(reveal>0){
      g.save();g.globalAlpha=reveal;g.fillStyle='#242326';g.fillRect(0,0,w,h);
      const fw=w*(1.16-.25*reveal),fh=h*.77,fx=(w-fw)/2,fy=(h-fh)/2;
      g.translate(w/2,h/2);g.rotate((1-reveal)*.1-.025);g.translate(-w/2,-h/2);
      g.fillStyle='#fafafa';g.fillRect(fx,fy,fw,fh);
      g.save();g.translate(fx+fw*.18,fy+fh*.09);lens(g,fw*.62,fh*.81,t,p);g.restore();
      g.fillStyle='#fafafa';g.fillRect(fx,fy,fw*.18,fh);g.fillRect(fx+fw*.8,fy,fw*.2,fh);
      for(let i=0;i<4;i++)tile(g,i,fx+fw*.09,fy+fh*(.22+i*.19),fw*.135,fh*.15);
      g.fillStyle='#202022';g.font=Math.max(10,fw*.017)+'px Geist,Arial';g.fillText('Cutting table',fx+fw*.03,fy+fh*.065);
      effects.forEach((name,i)=>g.fillText(name,fx+fw*.83,fy+fh*(.17+i*.12)));g.restore();
    }
    stage.querySelector('h2').style.opacity=1-reveal;
  }
}
const editor=$('#editor'), dialog=$('dialog');
function sizeEditor(){const aspect=+$('#crop').value,long=+$('#res').value;editor.width=Math.round(Math.min(1,aspect)*long);editor.height=Math.round(Math.min(1,1/aspect)*long)}
function drawEditor(t){proof(ctxFor(editor),editor.width,editor.height,t)}
const progress=new WeakMap();let scrollEase=.16;
function frame(now){const dt=Math.min((now-last)/1000,.08);last=now;scrollEase=1-Math.exp(-dt*10);if(!paused||recording)time+=dt*state.speed;
  if(dialog.open){drawEditor(time)}else{layers.forEach(layer=>renderLayer(layer,time));drawClosing(time);drawHandoff(time)}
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
function setPause(){const b=$('#pause');b.innerHTML=paused?'<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg>':'Ⅱ';b.setAttribute('aria-label',paused?'Play motion':'Pause motion')}
$('#pause').onclick=()=>{paused=!paused;setPause()};setPause();
all('[data-cue]').forEach((b,i)=>b.onclick=()=>{chooseScore([4,1,6][i]);state.speed=[1.35,.55,1][i];state.paper=['#f6ece2','#eef2de','#111112'][i];$('#paper').value=state.paper;$('#speed').value=state.speed*100;$('#reply').textContent=['Field score · warm paper','Spiral score · half speed','Trail score · black stock'][i]});
all('[data-device]').forEach((b,i)=>b.onclick=()=>{$('.device').className='device '+b.dataset.device;mark($('.device-controls'),i)});mark($('.device-controls'),0);
[['Wall print','1:1','Square artwork for an album sleeve or a printed edition.'],['Story cut','9:16','A vertical motion study for handheld screens.'],['Wide release','16:9','A landscape frame for a title sequence or a projection.']].forEach(([name,ratio,desc],i)=>{
  const card=document.createElement('article');card.innerHTML='<small>'+name+'</small><b>'+ratio+'</b><p>'+desc+'</p>';button(card,'Use this format ↗︎',()=>{$('#crop').selectedIndex=i;openStudio()});$('.plans').append(card)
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

function drawHandoff(t){
  const c=$('#handoff-preview'),r=c.getBoundingClientRect();
  if(r.bottom<=0||r.top>=innerHeight)return;
  const w=c.clientWidth,h=c.clientHeight;
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  proof(ctxFor(c),w,h,t);
}
function drawClosing(t){
  const c=$('[data-closing]'),r=c.getBoundingClientRect();if(r.top>=innerHeight||r.bottom<=0)return;
  const w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  const g=ctxFor(c);g.clearRect(0,0,w,h);const p=clamp(1-r.bottom/(innerHeight+h));
  for(let i=0;i<8;i++){const a=i*tau/8+t*.1+p*.6,sz=Math.min(w*.2,h*.18);tile(g,i,w*(.5+.53*Math.cos(a)),h*(.5+.48*Math.sin(a)),sz*.76,sz,Math.sin(a)*.4)}
}
const menu=$('#menu');
function toggleMenu(open){document.body.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false');
all('.links a').forEach(el=>el.addEventListener('click',()=>toggleMenu(false)));
let prevScroll=scrollY;
window.addEventListener('scroll',()=>{
  if(scrollY>prevScroll+1&&scrollY>innerHeight*.25&&!document.body.classList.contains('menu-open'))document.body.classList.add('nav-away');
  if(scrollY<prevScroll-2||scrollY<100)document.body.classList.remove('nav-away');
  prevScroll=scrollY;
},{passive:true});
all('.links a,nav [data-open],.final footer a,.closing button,.plans button,.hero-foot a').forEach(el=>{
  const line=document.createElement('span'),label=document.createElement('span');
  label.textContent=el.textContent;line.className='roll';line.setAttribute('aria-hidden','true');line.dataset.text=label.textContent;
  line.append(label);el.setAttribute('aria-label',label.textContent);el.replaceChildren(line);
});

titles.slice(0,4).forEach((name,i)=>{
  const b=button($('.handoff-library'),'',()=>chooseArt(i));
  b.setAttribute('aria-label','Use '+name);const img=images[i].cloneNode();img.alt='';b.append(img);
});
scores.forEach((name,i)=>button($('.handoff-tools'),name,()=>chooseScore(i)));

all('nav .roll').forEach(line=>{
  const text=line.dataset.text;line.classList.add('letters');line.replaceChildren();
  Array.from(text).forEach((char,i)=>{
    const cell=document.createElement('i'),front=document.createElement('b'),back=document.createElement('b');
    front.textContent=back.textContent=char===' '?' ':char;cell.style.setProperty('--letter',Math.min(i,12));
    cell.append(front,back);line.append(cell);
  });
});
