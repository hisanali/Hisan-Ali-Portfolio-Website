(()=>{
 const root=document.querySelector('.pv')
 if(!root)return
 const get=s=>root.querySelector(s)
 const projects=[
 ['Mare','Watch campaign','07-MARE'],['Volt','Sports typography','06-VOLT'],['Sola','Fragrance still life','04-SOLA'],['Ombra','Fashion editorial','08-OMBRA'],['Phase','Light study','03-Phase',['slideshow']],['Iris','Color grading','02-Iris',['iris','layers']],['Dusk','Sunset composite','05-Dusk'],['Bella Stars','Night composite','09-Bella-Stars'],['Mona Lisa','Digital painting','01-Mona-Lisa',['slideshow']],['Bella Ayn','Arabic lettering','10-Bella-Ayn'],['Summit','Poster design','pixenvo-demo-2',['demo']],['Muscat','Poster design','pixenvo-demo',['demo']]
 ].map(([title,label,file,views=['workspace','steps','Native']])=>{
 const demo=views[0]==='demo'
 const path=demo?'/desk/img/'+file:'/desk/reels/'+file
 return {title,label,file,views,cover:path+(demo?'-poster.webp':'-'+(views[1]||views[0])+'.jpg'),url:v=>path+(demo?'':'-'+v)+'.mp4'}
 })
 const dialog=get('dialog'), video=get('video'), rail=get('.rail'), modes=get('.modes'), frames=get('.frames')
 video.onloadedmetadata=()=>{if(video.videoHeight)video.style.setProperty("--ratio",video.videoWidth/video.videoHeight)}
 let index=0
 const labels={workspace:'Editor',steps:'Steps',Native:'Time-lapse',iris:'Editor',layers:'Layers',slideshow:'Process',demo:'Demo · 2.4×'}
 function show(i){
 index=(i+projects.length)%projects.length
 const project=projects[index]
 get('.bar strong').textContent=project.title
 get('.bar small').textContent=project.label
 video.setAttribute('aria-label',project.title+' recording')
 dialog.style.setProperty('--art','url("'+project.cover+'")')
 Array.from(frames.children).forEach((b,n)=>b.setAttribute('aria-current',String(n===index)))
 modes.replaceChildren()
 function play(view){
 for(const b of modes.children)b.setAttribute('aria-pressed',b.value===view)
 video.classList.toggle("editorCapture",view==="workspace")
 video.poster=view==='demo'?project.cover:'/desk/reels/'+project.file+'-'+view+'.jpg'
 video.src=project.url(view)
 video.play().catch(()=>{})
 }
 for(const view of project.views){
 const b=document.createElement('button')
 b.textContent=labels[view];b.value=view;b.onclick=()=>play(view);modes.append(b)
 }
 if(!dialog.open)dialog.showModal()
 frames.children[index].scrollIntoView({block:'nearest',inline:'center'})
 play(project.views[0])
 }
 projects.forEach(({title,label,cover},i)=>{
 const thumb=document.createElement('button')
 thumb.title=title
 thumb.innerHTML=`<img src="${cover}" loading="lazy" alt="${title}">`
 thumb.onclick=()=>show(i)
 frames.append(thumb)
 const card=document.createElement('button')
 card.innerHTML=`<div><img loading="lazy" src="${cover}" alt=""><span><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 1.5 14.5 8 3 14.5Z"/></svg></span></div><b>${title}</b><small>${label}</small>`
 if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
   let timer
   const stop=()=>{
     clearTimeout(timer)
     const clip=card.querySelector('video')
     if(clip){clip.pause();clip.removeAttribute('src');clip.load();clip.remove()}
   }
   card.onmouseenter=()=>{
     timer=setTimeout(()=>{
       const clip=document.createElement('video')
       clip.muted=true
       clip.playsInline=true
       clip.loop=true
       clip.playbackRate=1.5
       clip.src=projects[i].url(projects[i].views[1]||projects[i].views[0])
       card.firstChild.querySelector('span').before(clip)
       clip.play().catch(()=>clip.remove())
     },260)
   }
   card.onmouseleave=stop
   card.addEventListener('click',stop)
 }
 card.onclick=()=>show(i);rail.append(card)
 })
 get('.watch').onclick=()=>show(10)
 get('.bar button').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(dialog.open)return;video.pause();video.removeAttribute('src');video.load()}
 dialog.onkeydown=e=>{
   if(e.target===video||!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   show(index+(e.key==='ArrowRight'?1:-1))
   frames.children[index].focus({preventScroll:true})
 }
 dialog.onclick=e=>{
   if(e.target===dialog)dialog.close()

 }
 root.querySelectorAll('.player>button').forEach((b,i)=>b.onclick=()=>show(index+(i?1:-1)))
 const arrows=root.querySelectorAll('.heading button')
 function limits(){arrows[0].disabled=rail.scrollLeft<2;arrows[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2}
 arrows.forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.firstChild.offsetWidth+18)*Math.max(1,Math.floor(rail.clientWidth/(rail.firstChild.offsetWidth+18)))}))
 rail.onscroll=limits;new ResizeObserver(limits).observe(rail)
 const slider=get('.photo input'), photo=get('.photo')
 const looks=[...root.querySelectorAll('.looks button')]
 const motion=matchMedia('(prefers-reduced-motion:no-preference)')
 const scenes=[
   ['iris','iris','Macro photograph of a green iris',62],
   ['forma','headphones','Forma Studio 01 headphones campaign on a deep red backdrop',matchMedia('(max-width:950px)').matches?91:82],
   ['forest','wolf','Wolf silhouette blending into a misty pine forest',66],
   ['coast','neutral','Silver coupe on a coastal road at sunset',matchMedia('(max-width:950px)').matches?84:77],
   ['moon','lake','A mountain lake with a giant moon reflected in the water',77],
 ]
 let frame,request=0
 slider.oninput=()=>photo.style.setProperty('--pos',slider.value+'%')
 function reveal(end){
   cancelAnimationFrame(frame)
   const start=performance.now()
   function draw(now){
     const t=motion.matches?Math.min(1,Math.max(0,(now-start)/1250)):1
     slider.value=end-(end-30)*(1-t)**3
     slider.oninput()
     if(t<1)frame=requestAnimationFrame(draw)
   }
   draw(start)
 }
 for(const event of ['pointerdown','keydown'])slider.addEventListener(event,()=>{request++;cancelAnimationFrame(frame)})
 async function selectScene(i){
   const button=looks[i]
   const id=++request
   const [after,before,alt,end]=scenes[i]
   const pair=[after,before].map(file=>{
     const img=new Image()
     if(after==='moon')img.srcset='/desk/reels/'+file+'.jpg 1x, /desk/reels/'+file+'.png 2x'
     img.src='/desk/reels/'+file+'.jpg'
     return img
   })
   try{await Promise.all(pair.map(img=>img.decode()))}
   catch{return}
   if(id!==request)return
   pair[0].alt=alt;pair[1].alt=''
   photo.querySelectorAll('img').forEach((img,n)=>img.replaceWith(pair[n]))
   photo.dataset.scene=after
   const label=button.getAttribute('aria-label')
   current=i
   slider.setAttribute('aria-label',label+' comparison, percentage of edited image')
   looks.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   reveal(end)
 }
 const hero=get('.pvHero')
 let current=0,timer,visible=false,held=false,autoPending=false
 function schedule(){
   clearTimeout(timer)
   if(autoPending){request++;autoPending=false}
   if(!visible||held||document.hidden||dialog.open||!motion.matches)return
   timer=setTimeout(async()=>{
     autoPending=true
     await selectScene((current+1)%scenes.length)
     if(autoPending){autoPending=false;schedule()}
   },6000)
 }
 looks.forEach((button,i)=>button.onclick=()=>{
   schedule()
   selectScene(i)
 })
 hero.addEventListener('pointerdown',()=>{held=true;schedule()})
 for(const type of ['pointerup','pointercancel','blur'])window.addEventListener(type,()=>{
   if(held){held=false;schedule()}
 })
 for(const type of ['pointermove','keydown','focusin','input'])hero.addEventListener(type,schedule)
 document.addEventListener('visibilitychange',schedule)
 motion.addEventListener('change',schedule)
 new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=.3
   schedule()
 },{threshold:.3}).observe(hero)
 reveal(62)
})()
