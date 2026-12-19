'use strict'
// Key positions are fractions of the playable span, so changing duration retimes motion.
const titleFields={x:['Offset X',-100,100,0],y:['Offset Y',-100,100,0],scale:['Scale',1,400,100],rotation:['Rotation',-360,360,0],alpha:['Opacity',0,100,100]}
const titleEase=['Linear','Ease in','Ease out','Smooth','Hold']
const titlePose=(p,change={})=>({p,x:0,y:0,scale:100,rotation:0,alpha:100,ease:'Smooth',...change})
const titleSpan=c=>Math.max(1,Math.round((c.end-c.start)*seqFPS())-1)
const titleProgress=(c,t)=>clamp(Math.round((t-c.start)*seqFPS())/titleSpan(c),0,1)
function poseAt(keys,p){
 if(!keys?.length)return titlePose(p)
 const i=keys.findIndex(k=>k.p>=p)
 if(i<=0||keys[i].p===p)return {...keys[i<0?keys.length-1:i],p}
 const a=keys[i-1],b=keys[i],t=(p-a.p)/(b.p-a.p)
 const u=[t,t*t,1-(1-t)**2,t*t*(3-2*t),0][titleEase.indexOf(a.ease)]
 const result=titlePose(p,{ease:a.ease})
 for(const k in titleFields)result[k]=a[k]+u*(b[k]-a[k])
 return result
}
const titleStyles=['Plain','Bar','Plate','Rule','Outline','Frame','Curtain','Underline','Brackets','Banner','Split','Roll']
const titleDesigns=[
 ['Editorial','Georgia',122,1,50,'center','Rule','#fff4d8','#ffb753',{scale:116,alpha:0}],
 ['Lower third','Arial',80,2,78,'left','Bar','#ffffff','#4bd5b4',{x:-10,alpha:0}],
 ['Signal','Arial',108,9,50,'center','Plate','#111111','#f4d741',{y:9,alpha:0}],
 ['Contour','Arial',180,4,50,'center','Outline','#ffffff','#ffffff',{scale:75,rotation:-6,alpha:0}],
 ['Title card','Courier New',92,9,50,'center','Frame','#fafafa','#ffffff',{scale:94,alpha:0}],
 ['Wide','Arial',136,30,50,'center','Plain','#ffffff','#ffffff',{y:-7,alpha:0}],
 ['Curtain reveal','Arial',134,5,50,'center','Curtain','#ffffff','#ff623a',{x:-4}],
 ['News strap','Arial',76,2,78,'left','Banner','#141414','#e5ff46',{x:-6}],
 ['Focus brackets','Arial',100,15,50,'center','Brackets','#ffffff','#50e3cd',{scale:80,alpha:0}],
 ['Split reveal','Georgia',154,1,50,'center','Split','#fefefe','#ffee62',{scale:128}],
 ['Roll up','Arial',162,3,50,'center','Roll','#ffffff','#ffffff',{scale:98}],
 ['Signature','Georgia',103,3,71,'right','Underline','#ffffff','#f1914a',{y:4}]
].map(([name,font,size,tracking,y,align,design,color,accent,from])=>({name,font,size,tracking,y,align,color,style:font==='Arial'?'Cinema':'Clean',motion:'None',graphic:{design,accent,keys:[titlePose(0,{...from,ease:'Ease out'}),titlePose(.2),titlePose(.85),titlePose(1,{alpha:0})]}}))
function validateGraphics(d){
 for(const v of [...d.title,...(d.sub||[])])checkKinetic(v.kinetic)
 for(const v of [...d.title,...(d.sub||[])])if(v.wordStarts!==undefined&&(!Array.isArray(v.wordStarts)||v.wordStarts.length>5000||v.wordStarts.some((t,i)=>!Number.isFinite(t)||t<0||t>=1||(i&&t<=v.wordStarts[i-1]))))throw Error('Invalid speech timing')
 const validColor=x=>/^#[a-f0-9]{6}$/i.test(x)
 function check(g){
  if(!g||!titleStyles.includes(g.design)||!validColor(g.accent)||!Array.isArray(g.keys)||g.keys.length>512||!g.keys.every((v,i)=>v&&Number.isFinite(v.p)&&v.p>=0&&v.p<=1&&(!i||v.p>g.keys[i-1].p)&&titleEase.includes(v.ease)&&Object.entries(titleFields).every(([k,[,lo,hi]])=>Number.isFinite(v[k])&&v[k]>=lo&&v[k]<=hi)))throw Error('Invalid title keyframes')
 }
 for(const c of d.title){checkFollow(c.follow);validateOverlay(c.overlay);checkCorners(c.corners);validateScreen(c)}
 for(const c of d.title)if(c.graphic!==undefined)check(c.graphic)
 if(d.titlePresets===undefined)return
 if(!Array.isArray(d.titlePresets)||d.titlePresets.length>64)throw Error('Invalid title library')
 for(const v of d.titlePresets){
  if(!v||typeof v.name!=='string'||v.name.length>40||!validColor(v.color)||typeof v.font!=='string'||!['left','center','right'].includes(v.align)||!['Cinema','Clean','Subtitle'].includes(v.style)||!['None','Rise','Fade'].includes(v.motion)||![v.size,v.tracking,v.y].every(Number.isFinite))throw Error('Invalid title preset')
  checkKinetic(v.kinetic);check(v.graphic)
 }
}
function titleAt(c,p){
 const n=titleSpan(c),frames=new Map()
 for(const k of c.graphic?.keys||[]){
  const t=Math.round(k.p*n)/n
  frames.set(t,{...k,p:t})
 }
 return poseAt([...frames.values()],p)
}
function titleTransform(g,c,w,h,x,y,len,height,t,unit){
 const m=c.graphic,k=titleAt(c,titleProgress(c,t))
 const cx=x+(c.align==='left'?len/2:c.align==='right'?-len/2:0)
 g.globalAlpha*=k.alpha/100
 g.translate(cx+w*k.x/100,y+h*k.y/100);g.rotate(k.rotation*Math.PI/180);g.scale(k.scale/100,k.scale/100);g.translate(-cx,-y)
 const left=cx-len/2,top=y-height/2
 g.fillStyle=g.strokeStyle=m.accent;g.lineWidth=4*unit
 animateType(g,m.design,left,top,len,height,unit,titleProgress(c,t),m.accent)
 if(m.design==='Bar')g.fillRect(left-30*unit,top,10*unit,height)
 if(m.design==='Plate')g.fillRect(left-32*unit,top-6*unit,len+64*unit,height+12*unit)
 if(m.design==='Rule')g.fillRect(cx-len*.22,y+height/2,len*.44,5*unit)
 if(m.design==='Frame')g.strokeRect(left-38*unit,top-16*unit,len+76*unit,height+32*unit)
}
let graphicPage=0,updateGraphicTime=()=>{}
function showGraphics(){
 const root=document.getElementById('titlePanel')
 const active=mode==='graphics'&&lane==='title'
 document.body.classList.toggle('designing',active)
 updateGraphicTime=()=>{}
 if(!active)return
 const c=selected()
 const blocked=()=>!c||doc.locked.title||delivering||recording||c!==selected()
 const data=()=>c?.graphic||{design:'Plain',accent:'#5bcefa',keys:[]}
 const q=s=>root.querySelector(s)
 root.innerHTML='<div class="gtools"><button>Templates</button><button>Keyframes</button><button id="pinTab">Tracking</button><i class="grow"></i><button id="newGraphic">+ Title</button></div><div class="gbody"></div>'
 const body=q('.gbody')
 q('#newGraphic').onclick=()=>{if(!delivering&&!recording)add('title')}
 for(const [i,b] of Array.from(root.querySelectorAll('.gtools button')).slice(0,3).entries()){
  b.classList.toggle('current',i===graphicPage)
  b.onclick=()=>{graphicPage=i;showGraphics();paint()}
 }
 function commit(first=true){
  stop();if(first)mark()
  c.graphic=data()
 }
 function apply(v){
  if(!c)return toast('Add a title first.')
  if(blocked())return toast('Unlock the title track first.')
  stop();mark()
  for(const k of ['font','size','tracking','y','align','style','motion','color','graphic','kinetic'])c[k]=structuredClone(v[k])
  seek(c.start+(c.end-c.start)/2);draw()
 }
 if(graphicPage===2)return followPanel(body,c,blocked)
 if(!graphicPage){
  body.innerHTML='<div class="gtiles"></div><div class="gtools"><input placeholder="Preset name" maxlength="40" aria-label="Preset name"><button id="storeTitle">Save to project</button></div>'
  const grid=q('.gtiles')
  for(const [i,v] of [...titleDesigns,...(doc.titlePresets||[])].entries()){
   const tile=document.createElement('div'),b=document.createElement('button'),thumb=document.createElement('canvas')
   thumb.width=480;thumb.height=270
   const g=thumb.getContext('2d'),bg=g.createLinearGradient(0,0,480,270)
   bg.addColorStop(0,['#50402e','#173835','#363632','#513440','#263748','#1d2935'][i]||'#32343a');bg.addColorStop(1,'#090b10')
   g.fillStyle=bg;g.fillRect(0,0,480,270)
   titlePreview(b,g,bg,v,['Aperture','Mira Lee','STUDIO','FORM','ACT 01','NORTH','CROSSING','Eli West','LOCKED','Interval','ASCENT','Sienna'][i]||'Sample title here')
   b.append(thumb,document.createTextNode(v.name));b.onclick=()=>apply(v)
   tile.append(b);grid.append(tile)
   if(i>=titleDesigns.length){
    const remove=document.createElement('button');remove.textContent='×';remove.title='Remove saved preset'
    remove.onclick=()=>{if(delivering||recording)return;mark();doc.titlePresets.splice(i-titleDesigns.length,1);showGraphics()}
    tile.append(remove)
   }
  }
  q('#storeTitle').onclick=()=>{
   if(!c||delivering||recording)return toast('Select a title first.')
   const name=q('input').value.trim()
   if(!name||doc.titlePresets?.some(v=>v.name===name))return toast('Enter a unique preset name.')
   if(doc.titlePresets?.length>=64)return toast('Project library is full.')
   const {font,size,tracking,y,align,style,motion,color}=c
   mark();(doc.titlePresets??=[]).push({name,font,size,tracking,y,align,style,motion,color,kinetic:structuredClone(c.kinetic),graphic:structuredClone(data())})
   showGraphics();q('.gtiles').scrollTop=1e6
  }
  return
 }
 if(!c){body.textContent='Add a title to animate.';return}
 const options=a=>a.map(v=>'<option>'+v+'</option>').join('')
 body.innerHTML='<div class="gtools"><button id="backKey" aria-label="Previous keyframe" data-direction="back"></button><button id="putKey">◆ Add</button><button id="nextKey" aria-label="Next keyframe" data-direction="forward"></button><button id="clearKeys">Clear</button><i class="grow"></i><time></time></div><div class="gline"><div></div><input type="range" aria-label="Title frame" min="0" max="'+titleSpan(c)+'"></div><div class="gprops">'+Object.entries(titleFields).map(([k,[label,min,max]])=>'<label>'+label+'<input data-pose="'+k+'" type="range" min="'+min+'" max="'+max+'" step=".1"><output></output></label>').join('')+'</div><div class="gtools">Easing<select id="tEase">'+options(titleEase)+'</select>Shape<select id="tShape">'+options(titleStyles)+'</select><input type="color" aria-label="Accent"></div>'
 const seekKey=p=>{stop();seek(c.start+Math.round(p*titleSpan(c))/seqFPS())}
 const frame=q('.gline input'),keys=()=>data().keys
 const current=()=>titleProgress(c,time)
 const here=()=>keys().findLast(k=>Math.round(k.p*titleSpan(c))===Math.round(current()*titleSpan(c)))
 const renderKeys=()=>{
  const rail=q('.gline div');rail.replaceChildren()
  for(const k of keys()){
   const dot=document.createElement('button');dot.title='Click to seek · Drag to retime'
   const place=()=>dot.style.left=Math.round(k.p*titleSpan(c))/titleSpan(c)*100+'%'
   place();dot.onclick=()=>seekKey(k.p)
   dot.onpointerdown=e=>{
    if(e.button||blocked())return
    dot.setPointerCapture(e.pointerId)
    let moved=false
    const i=keys().indexOf(k),n=titleSpan(c),rect=rail.getBoundingClientRect()
    const low=i?Math.round(keys()[i-1].p*n)+1:0
    const high=i+1<keys().length?Math.round(keys()[i+1].p*n)-1:n
    dot.onpointermove=v=>{
     if(!dot.hasPointerCapture(v.pointerId)||blocked()||high<low)return
     const f=clamp(Math.round(n*(v.clientX-rect.left)/rect.width),low,high)
     if(f===Math.round(k.p*n))return
     if(!moved){commit();moved=true}
     k.p=f/n;place();seekKey(k.p)
    }
    dot.onlostpointercapture=()=>dot.onpointermove=null
   }
   rail.append(dot)
  }
 }
 frame.oninput=()=>seekKey(+frame.value/titleSpan(c))
 q('#backKey').onclick=()=>seekKey(keys().findLast(k=>Math.round(k.p*titleSpan(c))<+frame.value)?.p??0)
 q('#nextKey').onclick=()=>seekKey(keys().findLast(k=>Math.round(k.p*titleSpan(c))>+frame.value)?.p??1)
 function edit(first,fn){
  if(blocked())return
  if(time<c.start||time>=c.end)seekKey(current())
  if(keys().length>=512&&!here())return toast('Keyframe limit reached.')
  commit(first)
  const key=here()||titleAt(c,current())
  if(!here()){keys().push(key);keys().sort((a,b)=>a.p-b.p)}
  fn(key);renderKeys();paint()
 }
 q('#putKey').onclick=()=>{
  if(blocked())return
  if(!here())return edit(true,()=>{})
  commit();keys().splice(keys().indexOf(here()),1);renderKeys();paint()
 }
 q('#clearKeys').onclick=()=>{if(!blocked()){commit();c.graphic.keys=[];renderKeys();paint()}}
 q('#tEase').onchange=e=>{const v=e.target.value;edit(true,k=>k.ease=v)}
 q('#tShape').value=data().design
 q('#tShape').onchange=e=>{if(!blocked()){commit();c.graphic.design=e.target.value;paint()}}
 const accent=q('[type=color]');accent.value=data().accent
 for(const el of root.querySelectorAll('[data-pose],[type=color]')){
  let first=true
  el.oninput=()=>{
   if(blocked())return
   const v=el.value
   if(el===accent){commit(first);c.graphic.accent=v;paint()}
   else edit(first,k=>k[el.dataset.pose]=+v)
   first=false
  }
  el.onchange=el.onblur=()=>first=true
 }
 for(const el of body.querySelectorAll('.gprops input,select,[type=color],#putKey,#clearKeys'))el.disabled=!!blocked()
 renderKeys()
 updateGraphicTime=()=>{
  if(mode!=='graphics'||!frame.isConnected)return
  const p=current(),k=titleAt(c,p)
  frame.value=Math.round(p*titleSpan(c));q('time').textContent=tc(+frame.value/seqFPS())
  const on=here()
  Array.from(q('.gline div').children).forEach((dot,i)=>dot.classList.toggle('hot',keys()[i]===on))
  q('#putKey').textContent=on?'◆ Delete':'◇ Add'
  q('#tEase').value=k.ease
  for(const el of root.querySelectorAll('[data-pose]')){
   const field=el.dataset.pose;el.value=k[field]
   el.nextElementSibling.textContent=(+el.value)+(field==='rotation'?'°':'%')
  }
 }
 updateGraphicTime()
}

const kineticModes=['Off','Karaoke','Highlight','Pop','Word rise','Progressive','Accent line','Focus shift']
function checkKinetic(v){
 if(v!==undefined&&(!v||!kineticModes.includes(v.mode)||(v.speech!==undefined&&typeof v.speech!=='boolean')||typeof v.weighted!=='boolean'||!/^#[0-9a-f]{6}$/i.test(v.accent)))throw Error('Invalid word animation')
}
function wordClock(text,p,weighted,starts){
 if(starts?.length&&starts.length===(text.match(/\S+/gu)||[]).length){
  const i=starts.findLastIndex(t=>t<=p+1e-9)
  return i<0?[-1,0]:[i,Math.min(1,Math.max(0,(p-starts[i])/((starts[i+1]??1)-starts[i])))]
 }
 const weights=(text.match(/\S+/gu)||[]).map(s=>weighted?Math.max(2,Array.from(s).length):1)
 let n=Math.min(.999999,Math.max(0,p))*weights.reduce((a,b)=>a+b,0)
 for(let i=0;i<weights.length;i++){
  if(n<weights[i])return [i,n/weights[i]]
  n-=weights[i]
 }
 return [-1,0]
}
function kineticLine(g,c,l,x,y,line,clock,offset){
 const [active,t]=clock,{mode,accent}=c.kinetic
 const rtl=g.direction==='rtl',width=g.measureText(l).width
 const left=x-width*(c.align==='left'?0:c.align==='right'?1:.5)
 g.save();g.textAlign='center'
 for(const token of l.matchAll(/\S+/gu)){
  const index=offset++,hot=index===active
  if(index>active&&(mode==='Word rise'||mode==='Progressive'))break
  const word=token[0],size=g.measureText(word).width
  const center=g.measureText(l.slice(0,token.index)).width+size/2
  const u=hot?Math.min(1,t*3):1
  g.save();g.translate(left+(rtl?width-center:center),y)
  if(mode==='Word rise'){g.globalAlpha*=u;g.translate(0,line*.4*(1-u)**2)}
  if(mode==='Pop'&&hot){const k=1+.12*Math.sin(Math.PI*t);g.scale(k,k);g.translate(0,-line*.08*Math.sin(Math.PI*t))}
  if(hot&&mode!=='Word rise')g.fillStyle=accent
  if(mode==='Accent line'){
   g.fillStyle=c.color
   if(hot){
    const enter=1-(1-Math.min(1,t*3))**3,exit=Math.max(0,3*t-2)**3
    g.save();g.shadowBlur=0;g.fillStyle=accent
    g.fillRect(size*((rtl?1-enter:exit)-.5),line*.43,size*(enter-exit),line*.055)
    g.restore()
   }
  }
  if(mode==='Focus shift'){
   const lift=hot?Math.sin(Math.PI*t)**2:0
   g.globalAlpha*=.55+.45*lift
   g.translate(0,-line*.09*lift)
   g.scale(1+.045*lift,1+.045*lift)
   g.fillStyle=c.color
   if(lift){g.fillText(word,0,0);g.globalAlpha*=lift;g.fillStyle=accent;g.shadowBlur=0}
  }
  if(mode==='Karaoke'){
   if(index<active)g.fillStyle=accent
   else if(hot){
    g.fillStyle=c.color;g.fillText(word,0,0)
    g.beginPath();g.rect(rtl?size/2-size*t:-size/2,-line,size*t,line*2);g.clip();g.fillStyle=accent
   }
  }
  g.fillText(word,0,0);g.restore()
 }
 g.restore()
}
function kineticPanel(root,c){
 const group=document.createElement('div')
 group.className='group'
 group.innerHTML='<div class="row"><b>Word animation</b><i class="grow"></i><input type="color" aria-label="Word accent" style="width:34px"></div><div class="row"><select id="kineticMode" aria-label="Word animation">'+kineticModes.map(v=>'<option>'+v+'</option>').join('')+'</select><select aria-label="Word timing"><option>Equal time</option><option>By length</option></select></div>'
 const [mode,timing]=group.querySelectorAll('select'),accent=group.querySelector('input')
 if(c.wordStarts?.length)timing.add(new Option('Speech','Speech'))
 mode.value=c.kinetic?.mode||'Off';timing.selectedIndex=c.wordStarts?.length&&c.kinetic?.speech?2:+!!c.kinetic?.weighted;accent.value=c.kinetic?.accent||'#ffce44'
 for(const el of [mode,timing,accent]){
  el.disabled=!!doc.locked[lane]
  el.onchange=()=>{
   if(doc.locked[lane]||recording||delivering||selected()!==c)return
   stop();mark();c.kinetic={mode:mode.value,speech:timing.selectedIndex===2,weighted:!!timing.selectedIndex,accent:accent.value};paint()
  }
 }
 root.prepend(group)
}
