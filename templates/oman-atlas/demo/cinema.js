const stage=document.querySelector('.stage')
const atlas=document.querySelector('#atlas')
const film=stage.querySelector('video')
const chapters=[...stage.querySelectorAll('.copy')]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const clamp=x=>Math.max(0,Math.min(1,x))
const spans=[[0,0,.044,.091],[.22,.285,.49,.55],[.675,.74,.82,.875],[.88,.95,1,1]]
let target=0,position=0,raf=0
function updateFrame(){
 if(!film.duration||film.seeking)return
 const time=position*(film.duration-.025)
 if(Math.abs(time-film.currentTime)>.02)film.currentTime=time
}
function paint(){
 position+=reduced.matches?target-position:(target-position)*.245
 if(Math.abs(target-position)<.00045)position=target
 film.style.objectPosition=(70-20*clamp(position*11))+'% center'
 chapters.forEach((item,i)=>{
  const [a,b,c,d]=spans[i]
  const enter=b===a?1:clamp((position-a)/(b-a))
  const exit=c===d?0:clamp((position-c)/(d-c))
  item.style.opacity=enter-exit
  item.style.visibility=enter>exit?'visible':'hidden'
  item.style.transform='translateY('+((1-enter-exit)*26)+'px)'
 })
 updateFrame()
 raf=position===target?0:requestAnimationFrame(paint)
}
function read(){
 target=clamp(-atlas.getBoundingClientRect().top/(atlas.offsetHeight-stage.offsetHeight))
 if(!raf)raf=requestAnimationFrame(paint)
}
film.addEventListener('seeked',updateFrame)
film.addEventListener('loadeddata',updateFrame)
addEventListener('scroll',read,{passive:true})
addEventListener('resize',read)
read()
// Keep seeking independent of the host's HTTP range support.
fetch('mutrah.mp4').then(response=>{
 if(!response.ok) throw Error('Atlas unavailable')
 return response.blob()
}).then(data=>{film.src=URL.createObjectURL(data)}).catch(()=>{film.src='mutrah.mp4'})
