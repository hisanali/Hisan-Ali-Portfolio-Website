'use strict'
function validQuad(q){
 if(!Array.isArray(q)||q.length!==4||!q.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&v>=0&&v<=1)))return false
 return q.every(([x,y],i)=>{
  const [u,v]=q[(i+1)%4],[a,b]=q[(i+2)%4]
  return (u-x)*(b-y)-(v-y)*(a-x)>.0003
 })
}
function checkCorners(keys){
 if(keys===undefined)return
 if(!Array.isArray(keys)||!keys.length||keys.length>301||keys.some((k,i)=>!k||!Number.isInteger(k.n)||k.n<0||k.n>108001||i&&k.n!==keys[i-1].n+1||!validQuad(k.q)))throw Error('Invalid corner pin track')
}
function quadAt(c,t){
 const keys=c.corners
 return keys[clamp(Math.round((t-c.start)*30)-keys[0].n,0,keys.length-1)].q
}
// Inverse projective map from the destination quad to the unit square.
// The adjugate suffices because homogeneous division removes its determinant.
function inverseQuad([[x,y],[u,v],[a,b],[r,s]]){
 const dx=u-a,dy=v-b,ex=r-a,ey=s-b,D=dx*ey-dy*ex
 const g=((x-u+a-r)*ey-(y-v+b-s)*ex)/D,h=(dx*(y-v+b-s)-dy*(x-u+a-r))/D
 const A=u*(1+g)-x,B=r*(1+h)-x,C=v*(1+g)-y,E=s*(1+h)-y
 return [E-y*h,x*h-B,B*y-x*E,y*g-C,A-x*g,x*C-A*y,C*h-E*g,B*g-A*h,A*E-B*C]
}
const pinPixels=new WeakMap()
let pinSurface
const videoSurface=new WeakMap()
function edgePlanes(quad){
 return quad.map(([x,y],i)=>{
  const [u,v]=quad[(i+1)%4],length=Math.hypot(u-x,v-y)
  return [(y-v)/length,(u-x)/length,(x*v-y*u)/length]
 })
}
function edgeWeight(planes,x,y,width){
 let d=width
 for(let i=0;i<4;i++){
  const a=planes[i]
  d=Math.min(d,a[0]*x+a[1]*y+a[2])
 }
 const t=Math.max(0,d/width)
 return t*t*(3-2*t)
}
function renderCorners(ctx,img,q,w,h,feather=0,clip={},at=0){
 if(!img)return
 const video='videoWidth' in img
 if(video?img.readyState<2:!img.complete||!img.naturalWidth)return
 const ratio=video?Math.min(1,Math.max(w,h)/Math.max(img.videoWidth,img.videoHeight)):1
 const sw=video?Math.max(1,Math.round(img.videoWidth*ratio)):img.naturalWidth
 const sh=video?Math.max(1,Math.round(img.videoHeight*ratio)):img.naturalHeight
 if(video){
  if(!videoSurface.has(img))videoSurface.set(img,document.createElement('canvas'))
  const tmp=videoSurface.get(img)
  if(tmp.width!==sw||tmp.height!==sh){tmp.width=sw;tmp.height=sh}
  const g=tmp.getContext('2d',{willReadFrequently:true})
  g.globalCompositeOperation='copy';g.drawImage(img,0,0,sw,sh)
  const data=g.getImageData(0,0,sw,sh).data
  for(let i=3;i<data.length;i+=4)if(data[i]!==255){
   const a=data[i]/255
   data[i-3]*=a;data[i-2]*=a;data[i-1]*=a
  }
  pinPixels.set(img,data)
 }else if(!pinPixels.has(img)){
  const tmp=document.createElement('canvas');tmp.width=sw;tmp.height=sh
  const g=tmp.getContext('2d');g.drawImage(img,0,0)
  const data=g.getImageData(0,0,sw,sh).data
  for(let i=0;i<data.length;i+=4)for(let k=0;k<3;k++)data[i+k]*=data[i+3]/255
  pinPixels.set(img,data)
 }
 const src=pinPixels.get(img),unit=Math.max(w,h)/1280
 const exposure=pinExposure(clip,at,q)
 const frames=exposure.map(shape=>{
  const dest=shape.map(([x,y])=>[x*w,y*h])
  return {matrix:inverseQuad(dest),planes:feather?edgePlanes(dest):null,dest}
 })
 const cast=clip.castOpacity>0,blur=(clip.castBlur??10)*unit
 const offsetX=(clip.castX??8)*unit,offsetY=(clip.castY??12)*unit
 const pad=cast?Math.ceil(blur*3+Math.max(Math.abs(offsetX),Math.abs(offsetY))):0
 const bounds=frames.flatMap(frame=>frame.dest)
 const xs=bounds.map(p=>p[0]),ys=bounds.map(p=>p[1])
 const l=Math.max(0,Math.floor(Math.min(...xs))-pad),t=Math.max(0,Math.floor(Math.min(...ys))-pad)
 const width=Math.min(w,Math.ceil(Math.max(...xs))+pad)-l,height=Math.min(h,Math.ceil(Math.max(...ys))+pad)-t
 pinSurface??=document.createElement('canvas')
 if(pinSurface.width<width)pinSurface.width=width
 if(pinSurface.height<height)pinSurface.height=height
 const g=pinSurface.getContext('2d'),out=g.createImageData(width,height),pixels=out.data
 const masks=[],paths=[]
 for(const item of frontStack(clip)){
  let k=foregroundAt(clip,at,item)
  if(!item.frontPath&&k.expand){
   const change=k.expand*Math.max(w,h)/1280*200
   k={...k,width:k.width+change/w,height:k.height+change/h}
   if(k.width<=0||k.height<=0)continue
  }
  if(item.frontPath)paths.push([k,pathAt(item,Math.round((at-clip.start)*30))])
  else if(k.angle)masks.push({...k,cos:Math.cos(k.angle*Math.PI/180),sin:Math.sin(k.angle*Math.PI/180)})
  else masks.push(k)
 }
 const reflection=(clip.pinReflection||0)/100
 const plate=reflection?ctx.getImageData(l,t,width,height).data:null
 const fade=feather*unit,shade=(clip.pinShade||0)/100
 const shadow=cast?g.createImageData(width,height):null
 const sums=new Float64Array(4)
 for(let j=0;j<height;j++){
  const y=t+j+.5
  for(let i=0;i<width;i++){
   const x=l+i+.5,index=4*(j*width+i)
   sums.fill(0)
   for(let sample=0;sample<frames.length;sample++){
    const frame=frames[sample],M=frame.matrix,z=M[6]*x+M[7]*y+M[8]
    const U=(M[0]*x+M[1]*y+M[2])/z,V=(M[3]*x+M[4]*y+M[5])/z
    if(!(U>=0&&U<=1&&V>=0&&V<=1))continue
    const u=clamp(U*sw-.5,0,sw-1),v=clamp(V*sh-.5,0,sh-1)
    const X=Math.floor(u),Y=Math.floor(v),fx=u-X,fy=v-Y
    const o=4*(Y*sw+X),right=X===sw-1?0:4,down=Y===sh-1?0:4*sw
    const weight=fade?edgeWeight(frame.planes,x,y,fade):1
    const light=1-(shade<0?-shade*(1-U):shade*U)
    for(let k=0;k<4;k++){
     const s=o+k
     const value=(1-fy)*((1-fx)*src[s]+fx*src[s+right])+fy*((1-fx)*src[s+down]+fx*src[s+down+right])
     sums[k]+=value*weight*(k===3?1:light)
    }
   }
   if(!sums[3])continue
   for(let k=0;k<3;k++)pixels[index+k]=sums[k]*255/sums[3]
   pixels[index+3]=sums[3]/frames.length
   if(shadow)shadow.data[index+3]=pixels[index+3]
   if(plate){
    const light=(54*plate[index]+183*plate[index+1]+19*plate[index+2])/256
    const strength=Math.max(0,Math.min(1,(light-128)/112))
    pixels[index+3]*=1-reflection*strength*strength*(3-2*strength)
   }
   for(let j=0;j<masks.length;j++)pixels[index+3]*=foregroundAlpha(masks[j],x/w,y/h,w,h)

  }
 }
 function erasePaths(){
  if(!paths.length)return
  g.save();g.translate(-l,-t);g.globalCompositeOperation='destination-out'
  for(const [k,path] of paths){
   const softness=k.soft*Math.min(k.width*w,k.height*h)/40000
   g.filter=softness?'blur('+softness+'px)':'none'
   if(k.expand)expandedFront(g,k,path,w,h,l,t,width,height)
   else{frontOutline(g,k,path,w,h);g.fill('evenodd')}
  }
  g.restore()
 }
 ctx.save()
 ctx.globalAlpha*=(clip.pinMix??100)/100
 if(shadow){
  pinShadow??=document.createElement('canvas')
  if(pinShadow.width!==width)pinShadow.width=width
  if(pinShadow.height!==height)pinShadow.height=height
  pinShadow.getContext('2d').putImageData(shadow,0,0)
  g.clearRect(0,0,width,height)
  g.save();g.filter=blur?'blur('+blur+'px)':'none'
  g.drawImage(pinShadow,offsetX,offsetY);g.restore()
  if(masks.length){
   const image=g.getImageData(0,0,width,height)
   for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=4*(y*width+x)+3
    if(image.data[i])for(const mask of masks)image.data[i]*=foregroundAlpha(mask,(x+l+.5)/w,(y+t+.5)/h,w,h)
   }
   g.putImageData(image,0,0)
  }
  erasePaths()
  ctx.save();ctx.globalAlpha*=clip.castOpacity/100
  ctx.drawImage(pinSurface,0,0,width,height,l,t,width,height);ctx.restore()
 }
 g.putImageData(out,0,0)
 erasePaths()
 ctx.globalCompositeOperation=clip.pinBlend||'source-over'
 ctx.drawImage(pinSurface,0,0,width,height,l,t,width,height)
 ctx.restore()
}
function matchQuad(reference,prev,next,w,h,initial,points){
 const q=[]
 for(const i of [0,2]){
  const pair=points.slice(i,i+2),estimate=matchPins(prev,next,w,h,pair)
  const result=anchorPins(reference,next,w,h,initial.slice(i,i+2),estimate||pair,!estimate,true)||anchorPins(prev,next,w,h,pair,pair,true)
  if(!result)return null
  q.push(...result)
 }
 return validQuad(q)?q:null
}
function cornerPanel(body,c,blocked){
 body.innerHTML='<div class="group pinControls surfaceTools"><b>Screen replacement</b><p>Click four corners clockwise from top left.</p><div class="row"><button id="pinApply">Set corners</button><button id="pinClear">Detach</button><button id="pinBack" title="Track backward" data-direction="back">Back</button><button id="pinTrack" title="Track forward" data-direction="forward">Forward</button></div><p class="muted" id="pinStatus"></p></div>'
 screenControls(body,c,blocked)
 const keys=c.corners
 $('#pinStatus').textContent=!c.overlay&&!c.screenVideo?'Choose an image or video below.':keys?keys.length+' frames · Set corners again to correct a frame.':'Choose the top left corner.'
 $('#pinApply').onclick=()=>{
  if(blocked()||followJob||playing)return
  if(!c.overlay&&!c.screenVideo)return toast('Choose an image or video first.')
  const n=Math.round((time-c.start)*30),q=pinDraft.points
  if(time<c.start||time>=c.end)return toast('Move the playhead over the graphic.')
  if(pinDraft.time!==time||!validQuad(q))return toast('Choose four distinct corners clockwise.')
  const key={n,q},updated=keys?.length>1?keys.map(k=>k.n===n?key:k):[key]
  if(!updated.includes(key))return toast('Choose a frame within the track or detach first.')
  mark();c.corners=updated;delete c.follow;draw()
 }
 $('#pinClear').onclick=()=>{if(!blocked()&&!followJob){mark();delete c.corners;draw()}}
 for(const [id,dir] of [['pinBack',-1],['pinTrack',1]]){
  const btn=$('#'+id)
  btn.onclick=()=>followTitle(c,$('#pinStatus'),btn,dir,true)
 }
 for(const el of body.querySelectorAll('button,input'))el.disabled=!!blocked()
 paint()
}

// Expand or choke the silhouette before applying the soft edge. Work on
// a separate matte so a negative stroke never erases the source picture.
let frontMatte
function expandedFront(g,k,path,w,h,l,t,width,height){
 frontMatte??=document.createElement('canvas')
 const pad=Math.ceil(Math.abs(k.expand)*Math.max(w,h)/1280)+2
 const W=width+2*pad,H=height+2*pad
 if(frontMatte.width!==W)frontMatte.width=W
 if(frontMatte.height!==H)frontMatte.height=H
 const m=frontMatte.getContext('2d')
 m.clearRect(0,0,W,H)
 m.save();m.translate(pad-l,pad-t)
 frontOutline(m,k,path,w,h)
 m.fill('evenodd')
 m.lineJoin='round';m.lineWidth=2*Math.abs(k.expand)*Math.max(w,h)/1280
 if(k.expand<0)m.globalCompositeOperation='destination-out'
 m.stroke();m.restore()
 g.drawImage(frontMatte,l-pad,t-pad)
}

let pinShadow
// Integrate the screen's projective transform over a centered exposure.
// Reuse the current media frame. Hold outside the tracking range.
function pinExposure(clip,at,q){
 const keys=clip.corners
 if(!clip.pinShutter||!keys||keys.length<2)return [q]
 const i=Math.round((at-clip.start)*30)-keys[0].n
 if(i<0||i>=keys.length)return [q]
 const prev=keys[Math.max(0,i-1)].q,next=keys[Math.min(keys.length-1,i+1)].q
 const still=other=>q.every((p,j)=>p[0]===other[j][0]&&p[1]===other[j][1])
 if(still(prev)&&still(next))return [q]
 const samples=[]
 for(let n=-4;n<=4;n++){
  const t=Math.abs(n)*clip.pinShutter/(9*360),near=n<0?prev:next
  const shape=q.map((p,j)=>p.map((v,k)=>v+(near[j][k]-v)*t))
  samples.push(validQuad(shape)?shape:q)
 }
 return samples
}
