'use strict'
let pinDraft=null,followJob=null
function followPose(a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1]
 return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.hypot(dx,dy),r:Math.atan2(dy,dx)}
}
function checkFollow(f){
 if(f===undefined)return
 if(!f||typeof f.scale!=='boolean'||typeof f.rotate!=='boolean'||!Array.isArray(f.keys)||f.keys.length<2||f.keys.length>301)throw Error('Invalid graphic track')
 ;[...f.keys,...(f.origin!==undefined?[f.origin]:[])].forEach((k,i)=>{
  if(!k||!Number.isInteger(k.n)||k.n<0||k.n>108001||i&&i<f.keys.length&&k.n!==f.keys[i-1].n+1||![k.a,k.b].every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&v>=0&&v<=1))||Math.hypot(k.a[0]-k.b[0],k.a[1]-k.b[1])<.02)throw Error('Invalid tracking points')
 })
}
function followAt(c,t){
 const keys=c.follow.keys
 return keys[clamp(Math.round((t-c.start)*30)-keys[0].n,0,keys.length-1)]
}
function transformFollow(g,c,t,w,h){
 const pose=k=>followPose(...[k.a,k.b].map(([x,y])=>[x*w,y*h]))
 const ref=pose(c.follow.origin||c.follow.keys[0]),now=pose(followAt(c,t))
 g.translate(now.x,now.y)
 if(c.follow.rotate)g.rotate(now.r-ref.r)
 if(c.follow.scale)g.scale(now.d/ref.d,now.d/ref.d)
 g.translate(-ref.x,-ref.y)
}
function pinClick(e){
 if(!pinDraft||mode!=='graphics'||graphicPage!==2||!$('#pinStatus')||selected()!==pinDraft.c||playing||recording||delivering||doc.locked.title)return false
 if(followJob||pinDraft.trace||$("#frontVertices")?.checked)return true
 const r=canvas.getBoundingClientRect(),s=Math.min(r.width/canvas.width,r.height/canvas.height)
 const p=[.5+(e.clientX-r.left-r.width/2)/s/canvas.width,.5+(e.clientY-r.top-r.height/2)/s/canvas.height]
 if(p.some(v=>v<0||v>1))return true
 if(pinDraft.quad&&$('#frontPlace')?.checked){
  const c=selected()
  if(time>=c.start&&time<c.end){mark();setForeground(c,time,{x:p[0]*100,y:p[1]*100});paint()}
  else toast('Move the playhead over the graphic.')
  return true
 }
 if(pinDraft.time!==time||pinDraft.points.length===(pinDraft.quad?4:2))pinDraft={...pinDraft,time,points:[]}
 pinDraft.points.push(p)
 $('#pinStatus').textContent=pinDraft.quad?['','Next • top right','Next • bottom right','Next • bottom left','Set corners or start tracking.'][pinDraft.points.length]:pinDraft.points.length===1?'Choose a second detail on the same object.':'Ready to track or correct this frame.'
 paint();return true
}
function pinGuides(w,h){
 if(mode!=='graphics'||graphicPage!==2||!$('#pinStatus')||playing||recording||delivering)return
 const c=selected()
 if(!c)return
 if(pinDraft?.c===c&&pinDraft.quad&&c.corners)frontGuide(c,w,h)
 const key=c.follow&&followAt(c,time)
 const pts=pinDraft?.c===c&&pinDraft.time===time&&pinDraft.points.length?pinDraft.points:pinDraft?.quad&&c.corners?quadAt(c,time):key?[key.a,key.b]:[]
 const r=canvas.getBoundingClientRect(),s=1/Math.min(r.width/w,r.height/h)
 ctx.save();ctx.scale(s,s);ctx.strokeStyle='#5bcefa';ctx.lineWidth=1.5
 ctx.beginPath()
 for(const [x,y] of pts)ctx.lineTo(x*w/s,y*h/s)
 if(pts.length===4)ctx.closePath()
 ctx.stroke()
 pts.forEach(([u,v],i)=>{
  const x=u*w/s,y=v*h/s
  ctx.strokeRect(x-8,y-8,16,16);ctx.fillStyle='#0066bb';ctx.fillRect(x-8,y-25,16,16)
  ctx.fillStyle='white';ctx.font='bold 11px Arial';ctx.textAlign='center';ctx.fillText(pinDraft?.quad?String(i+1):i?'B':'A',x,y-13)
 })
 ctx.restore()
}
// Refine the integer correlation peak along each axis with a local parabola.
function refinePin(a,b,w,h,x,y,hit){
 function score(u,v){
  let aa=0,bb=0,ab=0,sa=0,sb=0
  for(let j=-9;j<=9;j+=2)for(let i=-9;i<=9;i+=2){
   const p=a[(y+j)*w+x+i],q=b[(v+j)*w+u+i]
   aa+=p*p;bb+=q*q;ab+=p*q;sa+=p;sb+=q
  }
  return (ab-sa*sb/100)/Math.sqrt((aa-sa*sa/100)*(bb-sb*sb/100))
 }
 const u=hit.x,v=hit.y,center=score(u,v)
 function peak(left,right){
  const k=left+right-2*center
  return k<-.00001?clamp(.5*(left-right)/k,-.5,.5):0
 }
 return [u===9||u===w-10?0:peak(score(u-1,v),score(u+1,v)),v===9||v===h-10?0:peak(score(u,v-1),score(u,v+1))]
}
function matchPins(prev,next,w,h,points){
 const moved=[]
 for(const [u,v] of points){
  const x=Math.round(u*w),y=Math.round(v*h)
  if(x<9||y<9||x>=w-9||y>=h-9)return null
  const hit=patchMatch(prev,next,w,h,x,y)
  if(!hit)return null
  const back=patchMatch(next,prev,w,h,hit.x,hit.y)
  if(!back||Math.hypot(back.x-x,back.y-y)>2)return null
  const [dx,dy]=refinePin(prev,next,w,h,x,y,hit)
  moved.push([u+(hit.x-x+dx)/w,v+(hit.y-y+dy)/h])
 }
 const pose=pts=>followPose(...pts.map(([x,y])=>[x*w,y*h]))
 const a=pose(points),b=pose(moved)
 if(b.d<10||Math.abs(b.d/a.d-1)>.25||Math.cos(b.r-a.r)<.94)return null
 return moved
}
async function followTitle(c,status,button,dir=1,quad=false,front=null){
 const label=button.textContent
 if(followJob){followJob.cancel=true;return}
 if(!c||doc.locked.title||recording||delivering||selected()!==c)return
 const shot=activeShot(),start=time,t=outputTrack()
 if(!shot||doc.off[t]||start<c.start||start>=c.end)return toast('Move the playhead over both the title and video.')
 let points=pinDraft?.time===time&&pinDraft.c===c?pinDraft.points:[]
 if(front)points=[[front.x/100,front.y/100]]
 else if(quad){
  if(!c.overlay&&!c.screenVideo)return toast('Choose an image or video first.')
  if(!points.length&&c.corners)points=quadAt(c,time)
  if(!validQuad(points))return toast('Choose four corners clockwise from top left.')
 }else if(points.length!==2)return toast('Click two details in Program first.')
 const width=doc.portrait?180:320,height=doc.portrait?320:180
 const dist=front?100:followPose(...points.map(([x,y])=>[x*width,y*height])).d
 if(dist<24)return toast('Choose points farther apart.')
 stop()
 const autoPose=front&&$('#frontPose')?.checked
 let pose=front
 const job=followJob={cancel:false},v=document.createElement('video'),snapshot=snap()
 const stale=()=>mode!=="graphics"||graphicPage!==2||job.cancel||!status.isConnected||playing||recording||delivering||doc.locked.title||selected()!==c||snap()!==snapshot
 const {frame,wait,w,h}=trackingReader(shot,v,stale,quad||front?3:1)
 const keys=[],n=fxFrame(shot),offset=Math.round((start-c.start)*30)
 button.textContent='Cancel'
 try{
  v.muted=true;v.src=assets.get(shot.file).src;await wait(()=>v.readyState>=1)
  let prev=await frame(n,!!front)
  const reference=prev,initial=points
  const end=Math.min(c.end,shot.end,...pictureRows().filter(row=>!doc.off[row]).flatMap(row=>doc[row].filter(k=>k.start>start&&pictureIDs.indexOf(row)>pictureIDs.indexOf(t)).map(k=>k.start)))
  const begin=Math.max(c.start,shot.start,...pictureRows().filter(row=>!doc.off[row]).flatMap(row=>doc[row].filter(k=>k.end<=start&&pictureIDs.indexOf(row)>pictureIDs.indexOf(t)).map(k=>k.end)))
  for(let j=0;Math.abs(j)<=300&&start+j/30<end-1e-6&&start+j/30>=begin-1e-6&&n+j>=0&&offset+j>=0;j+=dir){
   if(j){
    const next=await frame(n+j,!!front)
    if(front){
     const path=frontSamples(pathAt(activeFront(c),offset))
     const fit=autoPose&&trackPose(reference,prev,next,w,h,front,pose,path)
     if(fit){pose=fit;points=[[fit.x/100,fit.y/100]]}
     else{
      points=trackFront(prev,next,w,h,points[0],front,path,reference)
      if(points)pose={...pose,x:points[0][0]*100,y:points[0][1]*100}
     }
    }
    else if(quad)points=matchQuad(reference,prev,next,w,h,initial,points)
    else{
    const estimate=matchPins(prev,next,w,h,points)
    points=anchorPins(reference,next,w,h,initial,estimate||points,!estimate)||anchorPins(prev,next,w,h,points,points,true)
    }
    if(!points)break
    prev=next
   }
   if(stale())throw Error('Cancelled')
   keys.push(front?{...pose,n:offset+j,x:points[0][0]*100,y:points[0][1]*100}:quad?{n:offset+j,q:points}:{n:offset+j,a:points[0],b:points[1]})
   status.textContent=keys.length+' frames'
  }
  if(stale())throw Error('Cancelled')
  if(keys.length<2)throw Error(front?'No match. Include textured detail in the mask.':'Match lost. Choose two textured details away from the edges.')
  const last=keys.at(-1).n,origin=keys[0]
  if(dir<0)keys.reverse()
  if(front){
   const item=activeFront(c)
   mark()
   item.pinFront=item.pinFront.filter(k=>k.n<keys[0].n||k.n>keys.at(-1).n).concat(keys).sort((a,b)=>a.n-b.n)
  }else if(quad){checkCorners(keys);mark();c.corners=keys;delete c.follow}
  else{
  const data={keys,origin,scale:$('#pinScale').checked,rotate:$('#pinRotate').checked}
  checkFollow(data);mark();c.follow=data;delete c.corners
  }
  seek(c.start+last/30);draw()
 }catch(e){status.textContent=e.message}
 finally{v.pause();v.removeAttribute('src');v.load();followJob=null;button.textContent=label}
}
const cornerModes=new WeakMap()
function followPanel(body,c,blocked){
 pinDraft={c,time,points:[]}
 if(!c){body.textContent='Select a title to track.';return}
 const choice=document.createElement('div')
 choice.className='gtools'
 choice.innerHTML='<button id="twoPins">Two points</button><button id="fourPins">Corner pin</button>'
 body.replaceChildren(choice)
 const quad=pinDraft.quad=cornerModes.get(c)??!!(c.corners||c.screenVideo)
 for(const [i,b] of [...choice.children].entries()){
  b.classList.toggle('current',!!i===quad)
  b.onclick=()=>{if(!followJob){cornerModes.set(c,!!i);showGraphics()}}
 }
 const inner=document.createElement('div');body.append(inner);body=inner
 if(quad)return cornerPanel(body,c,blocked)
 body.innerHTML='<div class="group pinControls"><b>Two-point tracking</b><p>Click two distinct details on the same object in Program. The title keeps its starting offset.</p><div class="row"><label><input id="pinScale" type="checkbox"> Scale</label><label><input id="pinRotate" type="checkbox"> Rotation</label></div><div class="row"><button id="pinBack" data-direction="back">Backward</button><button id="pinTrack" data-direction="forward">Forward</button></div><div class="row"><button id="pinFix">Correct frame</button><button id="pinClear">Detach</button></div><p class="muted" id="pinStatus"></p></div>'
 const keys=c.follow?.keys
 $('#pinStatus').textContent=keys?keys.length+' frames · '+tc(keys[0].n/30)+' – '+tc(keys.at(-1).n/30):'Choose the first detail.'
 for(const [id,k] of [['pinScale','scale'],['pinRotate','rotate']]){
  const el=$('#'+id);el.checked=c.follow?.[k]??true
  el.onchange=()=>{if(!blocked()&&c.follow&&!followJob){stop();mark();c.follow[k]=el.checked;paint()}}
 }
 $('#pinBack').onclick=()=>followTitle(c,$('#pinStatus'),$('#pinBack'),-1)
 $('#pinFix').onclick=()=>{
  if(blocked()||followJob||playing)return
  if(!c.follow||pinDraft.time!==time||pinDraft.points.length!==2)return toast('Click two replacement points on a tracked frame.')
  try{
   const fixed=correctedFollow(c.follow,Math.round((time-c.start)*30),pinDraft.points)
   mark();c.follow=fixed;draw()
  }catch(e){toast(e.message)}
 }
 overlayControls(body,c,blocked)
 $('#pinTrack').onclick=()=>followTitle(c,$('#pinStatus'),$('#pinTrack'))
 $('#pinClear').onclick=()=>{if(blocked()||followJob)return;if(c.follow){mark();delete c.follow}draw()}
 for(const el of body.querySelectorAll('button,input'))el.disabled=!!blocked()
 paint()
}
