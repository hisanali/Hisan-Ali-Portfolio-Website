'use strict'
function projectLabel(){return $('#project').textContent||'Untitled'}
function setProjectName(name){
 name=name.trim()||'Untitled'
 for(const node of $$('#project,#seq,#bin .bar .muted,#timeline .bar strong[data-icon=film]')){
  const svg=node.querySelector('svg')
  node.replaceChildren(...(svg?[svg]:[]),name)
  node.title=name
 }
}
function showEditor(){
 $('#welcome').hidden=true
 for(const panel of $$('body>main,body>header,body>footer'))panel.inert=false
 $('#homeProject').focus({preventScroll:true})
}
for(const panel of $$('body>main,body>header,body>footer'))panel.inert=true
$('#startNew').onclick=()=>{setProjectName('Untitled');showEditor();draw();seek(0)}
$('#startOpen').onclick=()=>$('#json').click()
$('#startDemo').onclick=()=>{startDemo();showEditor()}
$('#homeProject').onclick=()=>{
 if(recording||delivering||saving||opening)return toast('Finish the current operation first.')
 if((dirty||assets.size)&&!confirm('Return to project home? Save a portable copy first to keep changes.'))return
 dirty=false
 location.reload()
}
