'use strict'
let storedZoom=2
function zoomSequence(next,anchor){
 const sc=$('#scroll'),before=zoom
 const x=anchor??time/duration()*before*sc.clientWidth-sc.scrollLeft
 const pin=x>=0&&x<sc.clientWidth?x:sc.clientWidth/2
 const fraction=anchor==null?time/duration():(pin+sc.scrollLeft)/(before*sc.clientWidth)
 zoom=clamp(next,1,+$('#zoom').max)
 $('#zoom').value=zoom
 timeline()
 sc.scrollLeft=fraction*zoom*sc.clientWidth-pin
}
function focusDesk(id){
 const el=$('#'+id)
 if($('main.isolated'))document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
 if(!el.getClientRects().length)switchMode('edit')
 $('main section.focus')?.classList.remove('focus')
 el.classList.add('focus')
 el.tabIndex=-1
 el.focus({preventScroll:true})
}
const deskPanels=['bin','source','timeline','player','inspector']
function deskShortcut(e){
 if(e.metaKey||e.ctrlKey||e.altKey||recording||delivering)return false
 const p=e.shiftKey&&deskPanels[Number(e.code?.replace('Digit','')||e.key)-1]
 if(p)focusDesk(p)
 else if(e.key==='?')showKeys()
 else if(['+','=','-'].includes(e.key))zoomSequence(zoom+(e.key==='-'?-.5:.5))
 else if(e.key==='\\'){
  if(zoom>1){storedZoom=zoom;zoomSequence(1)}
  else zoomSequence(storedZoom)
 }else return false
 e.preventDefault()
 return true
}
function showKeys(){
 popup('Keyboard shortcuts','<div id="keyDesk"><input type="search" placeholder="Search commands" aria-label="Search commands"><div></div></div>')
 const search=$('#keyDesk input'),body=$('#keyDesk div')
 const rows=[...['Project','Source','Timeline','Program','Properties'].map((name,i)=>['Focus '+name,'Shift + '+(i+1),()=>focusDesk(deskPanels[i])]),
 ['Zoom in','=',()=>zoomSequence(zoom+.5)],['Zoom out','−',()=>zoomSequence(zoom-.5)],['Fit or restore timeline','\\',()=>deskShortcut(new KeyboardEvent('keydown',{key:'\\'}))],
 ['Maximize hovered panel','`'],['Selection','V'],['Razor','C'],['Toggle snapping','S'],['Mark in','I'],['Mark out','O'],['Previous or next edit','↑ / ↓'],['Add edit','Ctrl / ⌘ + K'],['Default transition','Ctrl / ⌘ + D'],['Keyboard shortcuts','?']]
 search.oninput=()=>{
  body.replaceChildren()
  for(const [label,key,run] of rows){
   if(!(label+' '+key).toLowerCase().includes(search.value.trim().toLowerCase()))continue
   const row=document.createElement(run?'button':'div')
   row.textContent=label
   const cap=document.createElement('kbd');cap.textContent=key;row.append(cap)
   if(run)row.onclick=()=>{dialog.close();run()}
   body.append(row)
  }
  if(!body.children.length)body.textContent='No matching commands'
 }
 search.oninput();search.focus()
}
$('#deskKeys').onclick=showKeys
$('#scroll').addEventListener('wheel',e=>{
 if(!e.altKey||!e.deltaY||recording||delivering||drag)return
 e.preventDefault()
 const rect=e.currentTarget.getBoundingClientRect()
 zoomSequence(zoom-.25*Math.sign(e.deltaY),e.clientX-rect.left)
},{passive:false})
