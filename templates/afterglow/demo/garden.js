'use strict';
const $ = selector => document.querySelector(selector);
const palettes = [
 ['Rose',332,19],['Iris',256,321],['Marigold',14,53],['Lagoon',174,219],['Orchid',298,180]
];
const parents = ['Sol','Luna','Indigo','Mira'];
const tau=Math.PI*2;
function seedFor(name){
 let hash=17;
 for(const ch of name.trim().normalize().toLowerCase()) hash=(Math.imul(hash,31)+ch.codePointAt(0))>>>0;
 return hash;
}
function traits(name){
 const n=seedFor(name);
 return {name,seed:n,petals:6+n%10,curve:15+(n>>>5)%77,width:34+(n>>>10)%53,palette:(n>>>12)%5,turn:0,mix:0,parent:0};
}
const original=traits('Noor');
Object.assign(original,{palette:0,petals:9,width:72,curve:56});
let bloom={...original},paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let clock=0,last=0,born=-2,saved=[];
try{saved=JSON.parse(localStorage.getItem('afterglow-prints')||'[]');if(!Array.isArray(saved))saved=[]}catch{}
function shape(b){
 const other=traits(parents[b.parent]),f=b.mix/100;
 const interpolate=k=>b[k]*(1-f)+other[k]*f;
 return {...b,petals:Math.round(interpolate('petals')),curve:interpolate('curve'),width:interpolate('width'),seed:b.seed%113*(1-f)+other.seed%113*f};
}
function fit(c){
 const scale=Math.min(devicePixelRatio,1.5),w=Math.round(c.clientWidth*scale),h=Math.round(c.clientHeight*scale);
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
}
function flower(c,b,t,options={}){
 const g=c.getContext('2d'),w=c.width,h=c.height;
 if(!options.print)g.clearRect(0,0,w,h);
 const radius=options.radius||Math.min(w,h)*.456;
 const [name,hue,edge]=palettes[b.palette];
 const phase=b.seed%113,twist=(b.curve-50)/65,open=options.open??1;
 g.save();g.translate(w/2,options.y||h/2);g.scale(radius,radius);
 g.rotate(b.turn+t*.023+phase*.05);
 g.globalCompositeOperation='lighter';
 const glow=g.createRadialGradient(0,0,0,0,0,1.13);
 glow.addColorStop(0,'hsla('+hue+',95%,46%,.32)');glow.addColorStop(1,'hsla('+hue+',80%,25%,0)');
 g.fillStyle=glow;g.fillRect(-1.15,-1.15,2.3,2.3);
 const strands=options.detail||46;
 for(let layer=0;layer<4;layer++){
  const count=Math.max(5,b.petals-layer),length=[.98,.76,.52,.33][layer];
  for(let k=0;k<count;k++){
   const a=k*tau/count+layer*.41,beat=Math.sin(t*.85+k*2.3+phase+layer);
   const r=length*(.94+.06*Math.sin(phase+k*31.7)+.034*beat)*open;
   const breadth=(.14+b.width*.0037)*(9/count)**.55;
   g.save();g.rotate(a+twist*layer*.23+.034*beat);g.scale(r,r);
   const color=g.createLinearGradient(0,0,1,0);
   const alpha=63/strands;
   color.addColorStop(0,'hsla('+edge+',100%,62%,0)');
   color.addColorStop(.35,'hsla('+hue+',96%,42%,'+.048*alpha+')');
   color.addColorStop(.78,'hsla('+(hue+10*layer)+',91%,64%,'+.106*alpha+')');
   color.addColorStop(1,'hsla('+edge+',100%,76%,'+.28*alpha+')');
   g.strokeStyle=color;g.lineWidth=.0036/length;
   for(let j=0;j<=strands;j++){
    const u=2*j/strands-1,fold=Math.sin(u*7+phase+k*.6+t*.43);
    const tip=1-.17*u*u+.035*fold+.031*Math.cos(u*13+layer);
    const bend=twist*.55+.095*Math.sin(k+phase+t*.4);
    g.beginPath();g.moveTo(.04,0);
    g.bezierCurveTo(.34,-bend*.28+u*breadth*.35,.72,bend+u*breadth*1.24,tip,bend*.64+u*breadth*.52);
    g.bezierCurveTo(tip+.027,bend*.62+u*breadth*.32,.84,bend*.41+u*.05,.72,bend*.43);
    g.stroke();
   }
   g.restore();
  }
 }
 for(let j=0;j<460;j++){
  const a=j*2.39996,r=.17*Math.sqrt(j/460)*open;
  g.fillStyle='hsla('+(edge+12*Math.cos(j))+',95%,'+(50+28*Math.sin(a*3+t))+ '%,.85)';
  g.beginPath();g.arc(r*Math.cos(a),r*Math.sin(a),.0025+.0026*(1+Math.sin(j*32)),0,tau);g.fill()
 }
 g.restore()
}
function renderPrint(){
 const c=$('#print'),size=$('#size').value;
 c.width=size==='phone'?1080:1600;c.height=size==='phone'?1920:size==='square'?1600:2000;
 const g=c.getContext('2d'),w=c.width,h=c.height;
 g.fillStyle='#151019';g.fillRect(0,0,w,h);g.strokeStyle='#f5d8c366';g.lineWidth=2;g.strokeRect(45,45,w-90,h-90);
 flower(c,shape(bloom),0,{print:true,y:h*.442,radius:Math.min(w*.445,h*.345),detail:110});
 g.textAlign='center';g.fillStyle='#ffe8db';g.font='30px Mono, monospace';g.fillText('✳︎   A F T E R G L O W',w/2,125);
 g.font='italic '+Math.round(w*.09)+'px Georgia';g.fillText($('#recipient').value||bloom.name,w/2,h*.864,w*.84);
 g.font=Math.round(w*.024)+'px Geist';g.fillText($('#note').value,w/2,h*.925,w*.84)
}
function refresh(){
 $('#species').textContent=bloom.name+' / '+bloom.petals+' petals';
 $('#lineage').textContent=bloom.name+' × '+parents[bloom.parent]+' · '+bloom.mix+'%';
 for(const input of document.querySelectorAll('#sliders input')){input.value=bloom[input.id];input.previousElementSibling.textContent=input.value}
 [...$('#colors').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(bloom.palette===i)));
 renderPrint()
}
function grow(name){
 bloom=name&&name!=='Noor'?traits(name):{...original};born=clock;
 $('#recipient').value=bloom.name;refresh()
}
$('#name').oninput=e=>grow(e.target.value.trim());
$('#sow').onsubmit=e=>{e.preventDefault();grow($('#name').value.trim());$('#nursery').scrollIntoView()};
$('#random').onclick=()=>{const names=['Azalea','Noura','Laila','Leif','Salma','Opal','Yara','Sora','Rumi','Juniper'];const next=names.filter(n=>n!==bloom.name);$('#name').value=next[Math.floor(Math.random()*next.length)];grow($('#name').value)};
function pauseLabel(){$('#pause').textContent=paused?'Resume motion':'Pause motion'}
$('#pause').onclick=()=>{paused=!paused;pauseLabel()};pauseLabel();
for(const [id,label,min,max] of [['mix','Second parent',0,100],['petals','Petals',5,20],['curve','Twist',0,100],['width','Petal width',10,95]]){
 const row=document.createElement('label');row.textContent=label;
 const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.id=id;
 input.oninput=()=>{bloom[id]=+input.value;refresh()};row.append(document.createElement('output'),input);$('#sliders').append(row)
}
palettes.forEach(([name,a,b],i)=>{
 const button=document.createElement('button');button.setAttribute('aria-label',name);button.style.background='linear-gradient(135deg,hsl('+a+',90%,63%),hsl('+b+',95%,78%))';button.onclick=()=>{bloom.palette=i;refresh()};$('#colors').append(button)
});
const samples=parents.map((name,i)=>{
 const button=document.createElement('button'),canvas=document.createElement('canvas'),label=document.createElement('span');
 canvas.width=canvas.height=480;label.textContent=name;button.append(canvas,label);$('.collection').append(button);
 const specimen=traits(name);specimen.palette=[2,3,1,4][i];
 button.onclick=()=>{bloom.parent=i;bloom.mix=42;refresh();$('#bench').scrollIntoView()};
 return {canvas,specimen}
});
for(const c of [$('#flower'),$('#hybrid')]){
 let start,angle;
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);start=e.clientX;angle=bloom.turn};
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))bloom.turn=angle+(e.clientX-start)*.012};
 c.onlostpointercapture=renderPrint
}
$('#reset').onclick=()=>grow(bloom.name);
for(const id of ['recipient','note','size'])$('#'+id).oninput=renderPrint;
$('#download').onclick=()=>{renderPrint();$('#print').toBlob(blob=>{
 if(!blob){$('.details output').textContent='Export failed. Please try again.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Afterglow-'+bloom.name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
})};
function persist(){try{localStorage.setItem('afterglow-prints',JSON.stringify(saved));return true}catch{return false}}
function library(){
 $('#saved').replaceChildren();
 $('#garden').hidden=!saved.length;
 saved.forEach((item,i)=>{
  const card=document.createElement('div'),canvas=document.createElement('canvas'),title=document.createElement('strong');
  card.className='saved-item';canvas.width=canvas.height=380;flower(canvas,shape(item.design),0);title.textContent=item.recipient||item.design.name;card.append(canvas,title);
  const edit=document.createElement('button');edit.textContent='Open';edit.onclick=()=>{bloom={...item.design};$('#name').value=bloom.name;for(const key of ['recipient','note','size'])$('#'+key).value=item[key];refresh();$('#bench').scrollIntoView()};
  const remove=document.createElement('button');remove.textContent='Remove';remove.onclick=()=>{saved.splice(i,1);persist();library()};card.append(edit,remove);$('#saved').append(card)
 })
}
$('#save').onclick=()=>{saved.unshift({design:{...bloom},recipient:$('#recipient').value,note:$('#note').value,size:$('#size').value});$('.details output').textContent=persist()?'Saved in your garden.':'Saved for this visit only.';library();$('#garden').scrollIntoView()};
function visible(el){const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}
function frame(now){
 requestAnimationFrame(frame);if(now-last<40)return;
 if(!paused)clock+=Math.min(.08,(now-last)/1000);last=now;
 const hero=$('#flower'),study=$('#hybrid');
 if(visible(hero)){fit(hero);const p=Math.max(0,-hero.getBoundingClientRect().top/innerHeight);flower(hero,bloom,clock,{open:(paused?1:1-.9*Math.exp(-5*(clock-born)))*(1+p*.36)})}
 if(visible(study)){fit(study);flower(study,shape(bloom),clock)}
 if(visible($('.collection')))samples.forEach(({canvas,specimen})=>flower(canvas,specimen,clock,{detail:20}));
 if(visible($('#print'))&&!paused)$('#print').style.setProperty('--angle',(($('.proof').getBoundingClientRect().top/innerHeight-.2)*28)+'deg')
}
refresh();library();requestAnimationFrame(frame);document.fonts.ready.then(renderPrint)
