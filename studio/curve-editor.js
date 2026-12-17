'use strict'
let graphProperty='speed'
function motionEditor(panel,c,frame,locked,update){
 const graph=panel.querySelector('canvas')
 graph.insertAdjacentHTML('beforebegin','<div class="row graphTop"><select aria-label="Graph property" id="graphProperty">'+Object.entries(motionFields).map(([k,[name]])=>'<option value="'+k+'">'+name+'</option>').join('')+'</select><button class="mini" id="editCurve">Bézier</button></div>')
 const box=document.createElement('div')
 box.className='easeBox'
 box.innerHTML='<div class="row"><span id="spanFrames"></span><i class="grow"></i><select id="curveStyle" aria-label="Segment easing">'+Object.keys(curves).map(s=>'<option>'+s+'</option>').join('')+'</select></div><canvas width="600" height="240" aria-label="Drag the outgoing and incoming easing handles"></canvas><div class="easeNumbers">'+['Out X','Out Y','In X','In Y'].map(s=>'<div>'+s+'<input type="number" aria-label="'+s+'" min="0" max="1" step="0.01"></div>').join('')+'</div>'
 graph.after(box)
 const field=panel.querySelector('#graphProperty'),button=panel.querySelector('#editCurve'),style=box.querySelector('select')
 const scope=document.createElement('select')
 scope.id='curveScope';scope.setAttribute('aria-label','Curve scope')
 scope.add(new Option('Shared','shared'));scope.add(new Option('This property','solo'))
 style.before(scope)
 scope.onchange=()=>{
  const [a]=segment()
  if(!a||locked())return render()
  stop();mark()
  const rules={...a.overrides}
  if(scope.value==='solo')rules[graphProperty]={ease:a.ease,...(a.handles?{handles:a.handles.slice()}:{})}
  else delete rules[graphProperty]
  if(Object.keys(rules).length)a.overrides=rules
  else delete a.overrides
  update()
 }
 const canvas=box.querySelector('canvas'),g=canvas.getContext('2d'),numbers=[...box.querySelectorAll('input')]
 let open=!!c.anim?.some(k=>k.ease==='Bézier'||k.overrides),dragging=null
 field.value=graphProperty
 field.onchange=()=>{graphProperty=field.value;update()}
 const templates={'Linear':[.33,.33,.67,.67],'Ease in':[1/3,0,2/3,1/3],'Ease out':[1/3,2/3,2/3,1],Smooth:[1/3,0,2/3,1]}
 function segment(){
  const a=c.anim||[]
  if(a.length<2)return []
  let i=a.findIndex(k=>k.n>frame()+1e-6)
  if(i<0)i=a.length-1
  i=Math.max(1,i)
  return [a[i-1],a[i]]
 }
 const points=a=>{
  const rule=propertyCurve(a,graphProperty)
  return rule.ease==='Bézier'?rule.handles:templates[rule.ease]||defaultHandles
 }
 function change(a,ease,handles){
  if(locked()||!c.anim?.includes(a))return
  const rule={ease,...(ease==='Bézier'?{handles:handles.slice()}:{})}
  if(a.overrides?.[graphProperty])a.overrides={...a.overrides,[graphProperty]:rule}
  else {delete a.handles;Object.assign(a,rule)}
  update()
 }
 button.onclick=()=>{
  if(locked())return
  if(!segment().length)return toast('Add two motion keys to edit the curve.')
  open=!open;render()
  if(open)box.scrollIntoView({block:"center"})
 }
 style.onchange=()=>{
  const [a]=segment(),choice=style.value
  if(!a||locked())return
  stop();mark();change(a,choice,defaultHandles)
 }
 numbers.forEach((el,i)=>el.onchange=()=>{
  const [a]=segment()
  if(!a||locked()||!Number.isFinite(el.valueAsNumber))return render()
  const h=points(a).slice();h[i]=clamp(el.valueAsNumber,0,1)
  stop();mark();change(a,'Bézier',h)
 })
 const X=x=>20+x*560,Y=y=>220-y*200
 function render(){
  const [a,b]=segment()
  button.classList.toggle('active',open&&!!a)
  box.hidden=!open||!a
  if(box.hidden)return
  const rule=propertyCurve(a,graphProperty)
  scope.value=rule===a?'shared':'solo'
  scope.title=rule===a?'Edits all properties without overrides':'Editing '+motionFields[graphProperty][0]+' only. Shared removes this override.'
  style.value=rule.ease;scope.disabled=style.disabled=field.disabled=!!locked()
  box.querySelector('#spanFrames').textContent=Math.round(a.n)+' → '+Math.round(b.n)+' f'
  const h=points(a)
  numbers.forEach((el,i)=>{el.disabled=!!locked();el.value=+h[i].toFixed(3)})
  g.fillStyle='#141517';g.fillRect(0,0,600,240)
  function line(x,y,u,v,color,w=2){
   g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
  }
  for(let i=0;i<=4;i++){
   line(X(i/4),20,X(i/4),220,'#343538');line(20,Y(i/4),580,Y(i/4),'#343538')
  }
  const u=clamp((frame()-a.n)/(b.n-a.n),0,1)
  line(X(u),16,X(u),224,'#3b89cd',3)
  g.beginPath();g.moveTo(20,220)
  if(rule.ease==='Hold')g.lineTo(580,220)
  else g.bezierCurveTo(X(h[0]),Y(h[1]),X(h[2]),Y(h[3]),580,20)
  g.lineTo(580,20);g.strokeStyle='#77c4ff';g.lineWidth=4;g.stroke()
  for(const i of [0,2]){
   const x=X(h[i]),y=Y(h[i+1]),color=i?'#efbc76':'#6ed8c4'
   line(X(i/2),Y(i/2),x,y,color)
   g.beginPath();g.arc(x,y,9,0,Math.PI*2);g.fillStyle=color;g.fill()
  }
 }
 function point(e){
  const rect=canvas.getBoundingClientRect()
  return [(e.clientX-rect.left)*600/rect.width,(e.clientY-rect.top)*240/rect.height]
 }
 canvas.onpointerdown=e=>{
  const [a]=segment()
  if(locked()||!a||e.button||dragging)return
  const h=points(a),[x,y]=point(e)
  const dist=i=>Math.hypot(X(h[i])-x,Y(h[i+1])-y)
  const i=dist(0)<=dist(2)?0:2
  if(dist(i)>30)return
  stop();canvas.setPointerCapture(e.pointerId)
  dragging={a,i,id:e.pointerId,marked:false}
 }
 canvas.onpointermove=e=>{
  if(!dragging||dragging.id!==e.pointerId||locked())return
  const {a,i}=dragging,[x,y]=point(e),h=points(a).slice()
  if(!dragging.marked){mark();dragging.marked=true}
  h[i]=clamp((x-20)/560,0,1);h[i+1]=clamp((220-y)/200,0,1)
  change(a,'Bézier',h)
 }
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>dragging=null
 return render
}
