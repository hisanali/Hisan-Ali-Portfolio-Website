'use strict'
// Use normalized geometry for the library, program monitor and full-size render.
const opticalCuts=['Split aperture','Louver sweep','Lens tunnel','Cascade','Ribbon wipe','Shutter flash','Glass sweep','Orbit iris','Parallax fold']
function opticalTransition(g,c,a,b,w,h,t){
 if(t<=0||t>=1){g.drawImage(t<=0?a:b,0,0);return}
 const angle=(c.cutAngle??0)*Math.PI/180,cos=Math.abs(Math.cos(angle)),sin=Math.abs(Math.sin(angle))
 const W=w*cos+h*sin,H=w*sin+h*cos,power=(c.cutPower??70)/100,blur=(c.cutBlur??55)/100
 const pulse=Math.sin(t*Math.PI),kind=c.transition
 const image=(pic,s=1,x=0,y=0)=>{
  g.save();g.translate(x,y);g.rotate(-angle);g.drawImage(pic,-w*s/2,-h*s/2,w*s,h*s);g.restore()
 }
 g.save()
 try{
  g.translate(w/2,h/2);g.rotate(angle)
  if(kind==='Glass sweep'){
   // Refract narrow strips around a traveling boundary. Overscan the
   // refracted image so even diagonal sweeps stay inside the source.
   image(a)
   const radius=W*(.025+.095*power)*pulse,edge=W*(t-.5)
   g.save();g.beginPath();g.rect(-W/2,-H/2,edge+W/2,H);g.clip();image(b);g.restore()
   const strips=12+Math.round(blur*24)
   for(let i=0;i<strips;i++){
    const u=(i+.5)*2/strips-1,weight=1-u*u
    const offset=Math.sin(u*Math.PI)*power*pulse*Math.min(w,h)*.07
    g.save();g.beginPath();g.rect(edge-radius+2*i*radius/strips,-H/2,2*radius/strips+.5,H);g.clip()
    g.globalAlpha=weight
    image(u<0?b:a,1+2*Math.abs(offset)/Math.min(w,h)+weight*pulse*.08,offset)
    g.globalAlpha=weight*power*pulse*(.12+.35*Math.exp(-u*u*80))
    g.fillStyle='#def6ff';g.fillRect(-W/2,-H/2,W,H)
    g.restore()
   }
   return
  }
  if(kind==='Orbit iris'){
   image(a,1+.06*power*pulse)
   const cover=Math.hypot(w,h)/2,arc=Math.PI*2
   const cx=Math.cos(arc*t)*w*.14*power*pulse,cy=Math.sin(arc*t)*h*.14*power*pulse
   const n=1+Math.ceil(blur*pulse*8)
   for(let i=0;i<n;i++){
    g.save();g.beginPath()
    g.arc(cx,cy,cover*t*(1+blur*pulse*.15*(.5-i/n)),0,arc)
    g.clip();g.globalAlpha=1/(n-i)
    image(b,1+.32*power*(1-t))
    g.restore()
   }
   return
  }
  if(kind==='Parallax fold'){
   // Two offset planes slide apart over the incoming image.
   image(b,1+.24*power*(1-t))
   const count=1+Math.ceil(blur*pulse*5)
   for(let i=0;i<count;i++){
    const phase=t+i/count*.045*blur*pulse
    for(const side of [-1,1]){
     const travel=phase*(1+side*.24*power*(1-phase))
     const x=side*travel*W/2
     g.save();g.beginPath();g.rect(side<0?-W/2:x,-H/2,W*(1-travel)/2,H);g.clip()
     g.globalAlpha=1/(i+1)
     image(a,1+power*pulse*.09,x)
     g.restore()
    }
   }
   return
  }
  if(kind==='Lens tunnel'||kind==='Shutter flash'){
   const zoom=kind==='Lens tunnel',amount=pulse*(zoom?.68:.09)*power
   const n=1+Math.ceil(blur*pulse*7)
   for(let i=0;i<n;i++){
    const s=1+amount*(1-i/n*.65),delta=zoom?0:amount*W*.2
    g.globalAlpha=1/(i+1)
    image(a,s,-delta)
   }
   for(let i=0;i<n;i++){
    g.globalAlpha=t/(n-t*(n-1-i))
    image(b,1+amount*(1-i/n*.65))
   }
   if(!zoom){
    g.globalCompositeOperation='screen';g.globalAlpha=pulse**6*power
    const gradient=g.createLinearGradient(-W/2,0,W/2,0)
    gradient.addColorStop(0,'#ff7c38');gradient.addColorStop(t,'#fffce4');gradient.addColorStop(1,'#ffbc8c')
    g.fillStyle=gradient;g.fillRect(-W/2,-H/2,W,H)
   }
   return
  }
  image(a,1+.12*pulse*power)
  const count=kind==='Split aperture'?2:kind==='Ribbon wipe'?1:Math.round(4+power*9)
  const reveal=(q,alpha)=>{
   g.save();g.beginPath()
   if(kind==='Split aperture')g.rect(-q*W/2,-H/2,W*q,H)
   else if(kind==='Ribbon wipe'){
    g.moveTo(-W/2,-H/2)
    for(let j=0;j<=80;j++){
     const v=j/80
     g.lineTo((q-.5+.18*power*Math.sin(q*Math.PI)*Math.sin((v-q)*Math.PI*2))*W,(v-.5)*H)
    }
    g.lineTo(-W/2,H/2)
   }else for(let j=0;j<count;j++){
    const d=power*.65,progress=Math.min(1,Math.max(0,(q-d*j/(count-1))/(1-d)))
    if(kind==='Cascade')g.rect(-W/2,j*H/count-H/2,W*progress,H/count+.6)
    else g.rect((j+.5-progress/2)*W/count-W/2,-H/2,progress*W/count,H)
   }
   g.clip();g.globalAlpha=alpha;image(b,1+power*.18*(1-t));g.restore()
  }
  const steps=Math.ceil(blur*6)
  for(let i=steps;i>=0;i--)reveal(Math.min(1,t+i*.012*pulse),1/(i+1))
 }finally{g.restore()}
}
const lensNames=['Highlight bloom','Halation','Anamorphic streak','Tilt focus','Prism echo','Edge falloff']
const lensBuffers=[]
function fxSurface(i,w,h){
 const canvas=lensBuffers[i]??=document.createElement('canvas')
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const g=canvas.getContext('2d');g.clearRect(0,0,w,h);return g
}
function lensStack(g,stack,w,h){
 for(const fx of stack||[]){
  if(!fx.enabled||!fx.amount)continue
  const gain=fx.amount/100,r=fx.radius/100,S=Math.min(w,h),name=fx.name
  g.save()
  try{
   g.globalAlpha=gain
   if(name==='Edge falloff'){
    const grad=g.createRadialGradient(w/2,h/2,S*(.1+.35*r),w/2,h/2,Math.hypot(w,h)*.53)
    grad.addColorStop(0,'transparent');grad.addColorStop(1,'#05070e')
    g.fillStyle=grad;g.fillRect(0,0,w,h);continue
   }
   const sw=Math.max(1,Math.round(w/3)),sh=Math.max(1,Math.round(h/3))
   const a=fxSurface(0,sw,sh),b=fxSurface(1,sw,sh)
   const draw=(ctx,filter,pic)=>{ctx.save();ctx.filter=filter;ctx.drawImage(pic,0,0,sw,sh);ctx.restore()}
   if(name==='Tilt focus'){
    draw(a,'blur('+S*(.001+.009*r)+'px)',g.canvas)
    const grad=a.createLinearGradient(0,0,0,sh)
    for(const p of [0,.42,.58,1])grad.addColorStop(p,p===0||p===1?'#fff':'transparent')
    a.save();a.globalCompositeOperation='destination-in';a.fillStyle=grad;a.fillRect(0,0,sw,sh);a.restore()
    g.drawImage(a.canvas,0,0,w,h);continue
   }
   g.globalCompositeOperation='screen'
   if(name==='Prism echo'){
    for(const dir of [-1,1]){
     a.clearRect(0,0,sw,sh);a.drawImage(g.canvas,0,0,sw,sh)
     a.save();a.globalCompositeOperation='multiply';a.fillStyle=dir<0?'#ef142a':'#0075c8';a.fillRect(0,0,sw,sh);a.restore()
     g.globalAlpha=gain*.46;g.drawImage(a.canvas,dir*r*S*.045,0,w,h)
    }
    continue
   }
   draw(a,'brightness(0.64) contrast(470%)',g.canvas)
   if(name!=='Highlight bloom'){
    a.save();a.globalCompositeOperation='multiply';a.fillStyle=name==='Halation'?'#ff4919':'#538fff';a.fillRect(0,0,sw,sh);a.restore()
   }
   if(name==='Anamorphic streak'){
    b.save();b.globalCompositeOperation='lighter'
    for(let j=-14;j<=14;j++){b.globalAlpha=(15-Math.abs(j))/130;b.drawImage(a.canvas,j*sw*(.002+r*.012),0)}
    b.restore()
   }else draw(b,'blur('+(S*(.001+r*.012))+'px)',a.canvas)
   g.drawImage(b.canvas,0,0,w,h)
  }finally{g.restore()}
 }
}
function validateLens(c){
 if(c.lenses===undefined)return
 if(!Array.isArray(c.lenses)||c.lenses.length>6||!c.lenses.every(f=>f&&lensNames.includes(f.name)&&typeof f.enabled==='boolean'&&[f.amount,f.radius].every(x=>Number.isInteger(x)&&x>=0&&x<=100)))throw Error('Invalid lens effect')
}
function lensPanel(root,c){
 const panel=document.createElement('details')
 panel.className='lensPanel'
 root.querySelector('.finish').after(panel)
 panel.open=!!c.lenses?.length
 const locked=()=>doc.locked[lane]||recording||delivering||selected()!==c
 function button(parent,label,fn,disabled=false){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled||locked()
  b.onclick=()=>{if(locked())return;mark();fn();render();panel.open=true;paint()};parent.append(b);return b
 }
 function render(){
  const stack=c.lenses||[]
  panel.innerHTML='<summary>Lens effects · '+stack.length+'</summary><div class="lensTiles"></div>'
  for(const name of lensNames){
   const b=button(panel.lastChild,name,()=>{(c.lenses??=[]).push({name,amount:55,radius:45,enabled:true})},stack.length>=6)
   const thumb=document.createElement('canvas');thumb.width=224;thumb.height=126;b.prepend(thumb)
   cutSamples().then(([img])=>{
    if(!b.isConnected)return
    const g=thumb.getContext('2d');g.drawImage(img,0,0,224,126)
    lensStack(g,[{name,amount:90,radius:70,enabled:true}],224,126)
   }).catch(()=>thumb.remove())
  }
  stack.forEach((fx,i)=>{
   const item=document.createElement('section'),row=document.createElement('div')
   row.className='row';panel.append(item);item.append(row)
   const b=button(row,fx.name,()=>fx.enabled=!fx.enabled)
   b.setAttribute('aria-pressed',fx.enabled);b.title='Toggle '+fx.name
   button(row,'Up',()=>stack.splice(i-1,0,...stack.splice(i,1)),!i)
   button(row,'Down',()=>stack.splice(i+1,0,...stack.splice(i,1)),i===stack.length-1)
   button(row,'Remove',()=>stack.splice(i,1))
   for(const key of ['amount','radius']){
    const label=document.createElement('label')
    label.innerHTML=(key==='amount'?'Amount':'Radius')+'<input type="range" min="0" max="100"><output></output>'
    const input=label.querySelector('input');input.value=fx[key];input.disabled=locked()||!fx.enabled
    const output=label.lastChild;output.textContent=fx[key]
    let changing=false
    input.oninput=()=>{if(locked())return;if(!changing)mark();changing=true;fx[key]=+input.value;output.textContent=fx[key];paint()}
    input.onchange=()=>changing=false
    item.append(label)
   }
  })
 }
 render()
}
function animateType(g,design,x,y,w,h,u,p,accent){
 const q=1-(1-Math.min(1,p/.22,(1-p)/.14))**3
 g.fillStyle=accent
 const pad=18*u
 if(design==='Curtain'||design==='Underline'){
  const edge=(w+2*pad)*q
  if(design==='Curtain')g.fillRect(x-pad+edge,y,5*u,h)
  else g.fillRect(x-pad,y+h,edge,7*u)
  g.beginPath();g.rect(x-pad,y-pad,edge,h+pad*2);g.clip()
 }
 if(design==='Brackets'){
  const off=pad+(1-q)*w*.3
  for(const left of [true,false]){
   const xx=left?x-off:x+w+off
   g.fillRect(xx,y,4*u,h)
   for(const yy of [y,y+h-4*u])g.fillRect(xx,yy,(left?1:-1)*21*u,4*u)
  }
 }
 if(design==='Banner'){
  g.beginPath();g.rect(x-pad,y-pad,(w+pad*2)*q,h+pad*2);g.clip()
  g.fillRect(x-pad,y,w+pad*2,h)
 }
 if(design==='Split'||design==='Roll'){
  g.beginPath()
  if(design==='Split')g.rect(x-pad,y+h*(1-q)/2,w+pad*2,h*q)
  else g.rect(x-pad,y,w+pad*2,h)
  g.clip()
  if(design==='Roll')g.translate(0,h*(1-q))
 }
}
function titlePreview(b,g,bg,preset,text){
 const draw=t=>{
  g.fillStyle=bg;g.fillRect(0,0,480,270)
  textOverlay({...preset,start:0,end:3,text},480,270,g,t)
 }
 let id
 const stop=()=>{cancelAnimationFrame(id);id=0;if(b.isConnected)draw(1.5)}
 function start(){
  if(id||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const begin=performance.now()
  function tick(now){
   if(!b.isConnected||playing||document.hidden||recording||delivering)return stop()
   draw((now-begin)%3000/1000);id=requestAnimationFrame(tick)
  }
  id=requestAnimationFrame(tick)
 }
 b.onpointerenter=b.onfocus=start;b.onpointerleave=b.onblur=stop;draw(1.5)
}
