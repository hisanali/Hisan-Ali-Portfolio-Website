'use strict'
// Compare each moving patch with the starting frame in the estimated local
// coordinate system. A low score leaves the frame-to-frame estimate intact.
function anchorPins(start,current,w,h,initial,guess,recover=false,independent=false){
 const pixels=p=>p.map(([x,y])=>[x*w,y*h])
 const src=pixels(initial),dst=pixels(guess)
 const a=followPose(...src),b=followPose(...dst)
 const cos=Math.cos(b.r-a.r)*b.d/a.d,sin=Math.sin(b.r-a.r)*b.d/a.d
 if(b.d/a.d<.5||b.d/a.d>2)return recover?null:guess
 let matched=0
 const result=dst.map(([x,y],i)=>{
  const [u,v]=src[i].map(Math.round),samples=[]
  if(u<9||v<9||u>=w-9||v>=h-9)return guess[i]
  for(let j=-9;j<=9;j+=2)for(let k=-9;k<=9;k+=2){
   const dx=k+u-src[i][0],dy=j+v-src[i][1]
   samples.push([cos*dx-sin*dy,sin*dx+cos*dy,start[(v+j)*w+u+k]])
  }
  function score(cx,cy){
   let xy=0,xx=0,yy=0,s=0,t=0
   for(const [dx,dy,p] of samples){
    const X=cx+dx,Y=cy+dy
    if(X<0||Y<0||X>=w-1||Y>=h-1)return -1
    const l=Math.floor(X),m=Math.floor(Y),f=X-l,g=Y-m,o=m*w+l
    const q=(1-g)*((1-f)*current[o]+f*current[o+1])+g*((1-f)*current[o+w]+f*current[o+w+1])
    s+=p;t+=q;xx+=p*p;yy+=q*q;xy+=p*q
   }
   return (xy-s*t/100)/Math.sqrt((xx-s*s/100)*(yy-t*t/100))
  }
  let best=recover?.92:.84,point=null
  for(let pass=0;pass<=(independent?1:0);pass++){
  if(pass)for(let j=0;j<samples.length;j++){samples[j][0]=(j%10)*2-9+u-src[i][0];samples[j][1]=Math.floor(j/10)*2-9+v-src[i][1]}
  for(const step of [1,.33,.11]){
   const [cx,cy]=point||[x,y],r=step===1?3:1
   for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){
    const X=cx+step*k,Y=cy+step*j,value=score(X,Y)-.001*Math.hypot(X-x,Y-y)
    if(value>best){point=[X,Y];best=value}
   }
  }
  }
  if(point)matched++
  return point?[point[0]/w,point[1]/h]:guess[i]
 })
 return recover&&matched!==2?null:result
}
function correctedFollow(f,n,points){
 const current=f.keys.find(k=>k.n===n)
 if(!current||points.length!==2)throw Error('Choose two details on a tracked frame.')
 const keys=f.keys.map(k=>{
  const weight=Math.max(0,1-Math.abs(k.n-n)/6)
  if(!weight||k.fixed&&k.n!==n)return k
  const out={...k}
  for(const [i,id] of ['a','b'].entries())out[id]=k[id].map((v,j)=>clamp(v+weight*(points[i][j]-current[id][j]),0,1))
  if(k.n===n)out.fixed=true
  return out
 })
 const result={...f,keys,origin:f.origin||f.keys[0]}
 checkFollow(result)
 return result
}
const overlayImages=new Map()
function validateOverlay(o){
 if(o===undefined)return
 if(!o||typeof o.src!=='string'||o.src.length>3000000||!/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(o.src)||!Number.isInteger(o.width)||o.width<1||o.width>100)throw Error('Invalid overlay')
}
function overlayImage(o){
 if(!overlayImages.has(o.src)){
  validateOverlay(o)
  const img=new Image()
  img.onload=()=>{if(!playing&&!recording&&!delivering&&doc.title.some(c=>c.overlay?.src===o.src))paint()}
  img.src=o.src;overlayImages.set(o.src,img)
  if(overlayImages.size>32)for(const src of overlayImages.keys()){if(src!==o.src&&!doc.title.some(c=>c.overlay?.src===src)){overlayImages.delete(src);break}}
 }
 return overlayImages.get(o.src)
}
async function prepareOverlays(d){
 for(const c of d.title)if(c.overlay)await overlayImage(c.overlay).decode()
}
async function attachOverlay(c,file,blocked){
 if(!file||blocked())return
 try{
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>25000000)throw Error('Choose a PNG, JPEG or WebP under 25 MB.')
  const bmp=await createImageBitmap(file),s=Math.min(1,1536/Math.max(bmp.width,bmp.height))
  const sheet=document.createElement('canvas')
  sheet.width=Math.max(1,Math.round(s*bmp.width));sheet.height=Math.max(1,Math.round(s*bmp.height))
  sheet.getContext('2d').drawImage(bmp,0,0,sheet.width,sheet.height);bmp.close()
  const overlay={src:sheet.toDataURL(),width:c.overlay?.width||22}
  if(overlay.src.length>3000000)throw Error('Use a smaller image for the embedded overlay.')
  await overlayImage(overlay).decode()
  if(blocked()||followJob||mode!=='graphics')return
  stop();mark();c.overlay=overlay;draw()
 }catch(e){toast(e.message)}
}
function overlayControls(body,c,blocked){
 const box=document.createElement('div')
 box.className='group pinControls'
 box.innerHTML='<b>Image overlay</b><div class="row"><button id="attachPin">'+(c.overlay?'Replace image':'Choose image…')+'</button><input hidden type="file" accept="image/png,image/jpeg,image/webp">'+(c.overlay?'<button id="restoreText">Restore text</button>':'')+'</div>'+(c.overlay?'<div class="row">Width <input type="range" aria-label="Overlay width" min="1" max="100" value="'+c.overlay.width+'"><output>'+c.overlay.width+'%</output></div>':'<p>Use an image in place of this title. Its text is preserved.</p>')
 body.append(box)
 const file=box.querySelector('input')
 $('#attachPin').onclick=()=>file.click()
 file.onchange=()=>attachOverlay(c,file.files[0],blocked)
 if(!c.overlay)return
 $('#restoreText').onclick=()=>{if(!blocked()&&!followJob){mark();delete c.overlay;delete c.corners;draw()}}
 const range=box.querySelector('[type=range]')
 let moving=false
 range.oninput=()=>{
  if(blocked()||followJob)return
  if(!moving){stop();mark();moving=true}
  c.overlay.width=+range.value;range.nextSibling.textContent=range.value+'%';paint()
 }
 range.onchange=range.onblur=()=>moving=false
}
