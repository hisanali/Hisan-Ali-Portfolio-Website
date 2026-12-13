import * as T from '../../lib/three.module.min.js';
const $=s=>document.querySelector(s),canvas=$('canvas'),scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.5,3000);
const renderer=new T.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const sun=new T.DirectionalLight(0xffedd4,2.6),sky=new T.HemisphereLight(0xfff9f1,0xe7d4c1,1.65);
sun.position.set(230,360,205);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-350,right:350,top:350,bottom:-350,near:1,far:1000});sun.shadow.normalBias=.22;sun.shadow.bias=-.00015;
scene.add(sun,sky);const rack=new T.Group();scene.add(rack);
const defaults={wall:240,height:245,cols:3,rows:4,wood:'Natural oak',frame:0,contents:{}};
let state=structuredClone(defaults);
try{const data=JSON.parse(localStorage.getItem('bay-01'));if(data?.contents)state=data}catch{}
const finishes=['#bd401b','#263c55','#717c46','#e8dbbb','#232326'],names=['Vermilion','Marine','Olive','Sand','Graphite'];
const modes=['Books','Vase','Lamp','Plant','Records','Cabinet','Empty'];
const stock=['Cabinet','Records','Cabinet','Books','Vase','Plant','Lamp','Books','Records','Vase','Plant','Books'];
const woodColors={'Natural oak':'#d6a16a',Walnut:'#754631',Chalk:'#f2ead9'};
const materials=new Map(),geometries=new Map();
function material(color){
 if(typeof color!=='string')return color;
 if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.68}));
 return materials.get(color)
}
function mesh(parent,geo,color,x,y,z){
 const m=new T.Mesh(geo,material(color));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m
}
const cube=new T.BoxGeometry(1,1,1),ball=new T.SphereGeometry(1,18,14);
function box(p,x,y,z,w,h,d,c){const m=mesh(p,cube,c,x,y,z);m.scale.set(w,h,d);return m}
function orb(p,x,y,z,w,h,d,c){const m=mesh(p,ball,c,x,y,z);m.scale.set(w,h,d);return m}
function lathe(p,x,y,z,profile,c){
 const key=JSON.stringify(profile);if(!geometries.has(key))geometries.set(key,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),48));
 return mesh(p,geometries.get(key),c,x,y,z)
}
function group(p,x,y,z){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
const wall=box(scene,0,210,-34,2000,470,4,'#dfd6c5'),floor=box(scene,0,-2,0,2000,4,2000,'#c2ad94');
wall.castShadow=floor.castShadow=false;
box(scene,0,4,-30,2000,8,4,'#ebe2d0');
for(let j=-14;j<15;j++)box(scene,j*36,.015,220,.13,.03,500,'#988776');
const lamp=new T.MeshStandardMaterial({color:'#fff1b8',emissive:'#ffb14b',emissiveIntensity:.32});
function grain(){
 const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,128);
 for(let i=0;i<300;i++){g.strokeStyle='rgba(75,35,0,'+(Math.random()*.12)+')';g.beginPath();const y=Math.random()*128;g.moveTo(0,y);g.bezierCurveTo(160,y+Math.random()*7,300,y-5,512,y);g.stroke()}
 const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;return texture
}
const wood=new T.MeshStandardMaterial({map:grain(),roughness:.65});
const covers=['#e8d5ae','#35435b','#e5af36','#b33723','#f4e5c5','#698877','#312728'];
function furnish(g,kind,n){
 const red=finishes[state.frame];
 if(kind==='Cabinet'){
 box(g,0,17,0,56,34,31,wood);
 for(const x of [-14,14]){box(g,x,17,16,27.7,33,1.5,red);orb(g,x*.26,19,17.4,1.1,1.1,.8,'#292521')}
 }else if(kind==='Books'||kind==='Records'){
 const vinyl=kind==='Records',count=vinyl?23:8;
 for(let i=0;i<count;i++){
 const h=vinyl?29:18+(i*13+n)%12,w=vinyl?1.2:3.8,x=-21+i*(w+.33);
 const book=group(g,x,h/2,1);book.rotation.z=i===count-1?-.21:0;
 box(book,0,0,0,w,h,vinyl?27:18,covers[(i+n)%7]);box(book,0,h*.26,vinyl?13.55:9.06,w*.79,.65,.1,'#f7eaca')
 }
 if(!vinyl)for(let i=0;i<3;i++)box(g,18,i*2.9+1.45,2,16,2.8,17,covers[(n+i)%7]).rotation.y=i*.06
 }else if(kind==='Vase'){
 lathe(g,-5,0,0,[[0,0],[6,0],[10,4],[11,10],[10,15],[5,21],[4,29],[3,29],[3,23]],n%2?'#2a55a1':'#ae4427');
 lathe(g,14,0,6,[[0,0],[4,0],[8,7],[8,8],[7,8],[3,2],[0,2]],'#e7c986')
 }else if(kind==='Lamp'){
 lathe(g,0,0,1,[[0,0],[10,0],[10,2],[3,3],[2,18],[0,18]],red);
 lathe(g,0,16,1,[[0,0],[17,0],[16,5],[13,9],[9,12],[0,13]],lamp);
 const light=new T.PointLight(0xffae4a,180,68,1.6);light.position.set(0,15,3);g.add(light)
 }else if(kind==='Plant'){
 lathe(g,0,0,0,[[0,0],[7,0],[10,14],[0,14]],'#c68b61');
 for(let i=0;i<18;i++){const a=i*2.4,r=6+i%5*2;const leaf=orb(g,Math.cos(a)*r,17+i%7*1.8,Math.sin(a)*r,3,10,2,['#3c632d','#597638','#829453'][i%3]);leaf.rotation.order='YXZ';leaf.rotation.y=-a;leaf.rotation.z=-.4-(i%4)*.28}
 }
}
let parts=[],targets=[],selected='0-0',split=0,manual=null,yaw=null,night=false,rotation=false,section='home';
const hitMaterial=new T.MeshBasicMaterial({visible:false});
const keyFor=(x,y)=>x+'-'+y;
function build(){
 rack.clear();parts=[];targets=[];$('#cell').replaceChildren();wood.color.set(woodColors[state.wood]);
 const {cols,rows}=state,w=cols*60,h=rows*40+12,frame=finishes[state.frame];
 function part(x,y,z,dx,dy,dz){const p=group(rack,x,y,z);parts.push({p,base:p.position.clone(),delta:new T.Vector3(dx,dy,dz)});return p}
 for(let i=0;i<=cols;i++){
 const x=i*60-w/2,p=part(x,0,0,(i-cols/2)*10,0,0);
 for(const z of [-16,16]){
 box(p,0,h/2,z,2.6,h,2.6,frame);box(p,0,1,z,3,2,3,'#322d26');
 for(let j=0;j<=rows;j++)orb(p,0,8+j*40,z+1.3,.52,.52,.35,'#c8bd9e')
 }
 for(let j=0;j<=rows;j++)box(p,0,8+j*40,0,2,2,32,frame)
 }
 for(let x=0;x<cols;x++)for(let y=0;y<=rows;y++){
 const cx=x*60-w/2+30,p=part(cx,9+y*40,0,(x-(cols-1)/2)*10,y*7,22);
 box(p,0,0,0,57.6,2.6,34,wood);
 if(y===rows)continue;
 const k=keyFor(x,y),item=group(p,0,1.35,0);item.userData.contents=true;
 furnish(item,state.contents[k]??stock[(y*3+x)%stock.length],y*3+x);
 const hit=box(p,0,20,0,56,36,34,hitMaterial);hit.castShadow=false;hit.userData.cell=k;targets.push(hit);
 $('#cell').add(new Option('Bay '+(x+1)+' · Level '+(y+1),k))
 }
 if(!targets.some(m=>m.userData.cell===selected))selected='0-0';
 $('#cell').value=selected;refresh()
}
const bill=()=>[[state.cols+1,'Side frames',22+state.rows*5],[state.cols*(state.rows+1),'Shelves',state.wood==='Walnut'?18:12],[state.cols*state.rows,'Fitting sets',3],[targets.filter(m=>state.contents[m.userData.cell]==='Cabinet'||(!state.contents[m.userData.cell]&&stock[(+m.userData.cell.split('-')[1]*3+Number(m.userData.cell[0]))%stock.length]==='Cabinet')).length,'Door modules',32]];
function refresh(){
 for(const k of ['cols','rows','wall','height']){$('#'+k).value=state[k];$('#'+k+'Value').textContent=state[k]+(['wall','height'].includes(k)?' cm':'')}
 const w=state.cols*60+3,h=state.rows*40+12,dx=state.wall-w,dy=state.height-h;
 $('#measure').textContent=w+' × '+h+' × 35 cm';$('#dimensions').textContent=names[state.frame]+' frame · '+state.wood+' · '+$('#measure').textContent;
 const issues=[];
 if(dx<0)issues.push(-dx+' cm too wide');
 if(dy<0)issues.push(-dy+' cm too tall');
 $('#clearance').textContent=issues.length
   ? 'This layout is '+issues.join(' and ')+'.'
   : 'You have '+dx+' cm left across the wall and '+dy+' cm above the shelves.';
 $('#clearance').dataset.error=String(dx<0||dy<0);$('#wood').value=state.wood;
 $('#list').replaceChildren();let total=0;
 for(const [qty,name,price] of bill()){if(!qty)continue;const row=document.createElement('div');row.innerHTML='<span>'+qty+' × '+name+'</span><b>'+qty*price+' OMR</b>';$('#list').append(row);total+=qty*price}
 $('#total').textContent=total+' OMR';
 const [x,y]=selected.split('-').map(Number);
 [...$('#items').children].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===(state.contents[selected]??stock[(y*3+x)%stock.length]))));
 [...$('#swatches').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.frame)));
 try{localStorage.setItem('bay-01',JSON.stringify(state))}catch{$('#status').textContent='Saved for this visit only.'}
}
for(const k of ['wall','height','cols','rows'])$('#'+k).oninput=e=>{state[k]=+e.target.value;if(k==='wall'||k==='height')refresh();else build()};
$('#auto').onclick=()=>{state.cols=Math.min(5,Math.floor((state.wall-3)/60));state.rows=Math.min(6,Math.floor((state.height-12)/40));build()};
$('#wood').onchange=e=>{state.wood=e.target.value;build()};
$('#cell').onchange=e=>{selected=e.target.value;refresh()};
for(const [i,color] of finishes.entries()){const b=document.createElement('button');b.style.background=color;b.title=names[i];b.setAttribute('aria-label',names[i]);b.onclick=()=>{state.frame=i;build()};$('#swatches').append(b)}
for(const name of modes){const b=document.createElement('button');b.textContent=name;b.onclick=()=>{state.contents[selected]=name;build()};$('#items').append(b)}
let previousPlan;
$('#reset').onclick=()=>{
 const undo=Boolean(previousPlan);
 const next=undo?previousPlan:structuredClone(defaults);
 previousPlan=undo?null:state;
 state=next;
 $('#reset').textContent=undo?'Start over':'Undo reset';
 build();
};
$('#download').onclick=()=>{
 const content=['Bay workshop plan',$('#dimensions').textContent,'Wall '+state.wall+' × '+state.height+' cm',$('#clearance').textContent,...bill().map(([qty,n,price])=>qty+' × '+n+' @ '+price+' OMR = '+qty*price+' OMR'),'Estimated total '+$('#total').textContent,'Sample prices exclude accessories, delivery and fitting.','',...Array.from($('#cell').options,o=>{const [x,y]=o.value.split('-').map(Number);return o.text+': '+(state.contents[o.value]??stock[(y*3+x)%stock.length])})];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content.join('\n')],{type:'text/plain'}));a.download='Bay-shelving-plan.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
};
$('#split').oninput=e=>manual=+e.target.value/100;$('#assemble').onclick=()=>manual=0;
$('#turn').onclick=()=>{rotation=!rotation;$('#turn').textContent=rotation?'Stop':'Rotate';yaw=null};
$('#front').onclick=()=>{rotation=false;yaw=0;$('#turn').textContent='Rotate'};
$('#light').onclick=()=>{night=!night;$('#light').textContent=night?'Daylight':'Evening light'};
const ray=new T.Raycaster();let start,initial;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=e.clientX;initial=rack.rotation.y};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){yaw=initial+(e.clientX-start)*.008;rotation=false;$('#turn').textContent='Rotate'}};
canvas.onpointerup=e=>{if(Math.abs(e.clientX-start)>5)return;const r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);const hit=ray.intersectObjects(targets,false)[0];if(hit){selected=hit.object.userData.cell;$('#cell').value=selected;refresh();if(section!=='style')$('#style').scrollIntoView()}};
const outline=new T.BoxHelper(new T.Mesh(cube),0xff8019);scene.add(outline);
build();
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),angles={home:-.39,join:.38,fit:0,style:-.24,plan:.22};
let last=0;
function frame(t){
 requestAnimationFrame(frame);if(t-last<28)return;last=t;
 const w=canvas.clientWidth,h=canvas.clientHeight,mobile=w<=760;
 if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);
 const focus=innerHeight*(mobile?.72:.5);
 const active=[...document.querySelectorAll('article')].find(el=>{const r=el.getBoundingClientRect();return r.top<=focus&&r.bottom>focus});
 if(active&&section!==active.id){section=active.id;yaw=null;manual=null}
 const ease=reduced.matches?1:.12,r=$('#join').getBoundingClientRect();
 const desired=section==='join'?(manual??Math.max(0,Math.sin(Math.PI*(focus-r.top)/r.height))):0;
 split+=(desired-split)*ease;$('#split').value=Math.round(desired*100);$('#percent').textContent=Math.round(split*100)+'% apart';
 for(const {p,base,delta} of parts){p.position.copy(base).addScaledVector(delta,split);for(const c of p.children)if(c.userData.contents)c.scale.setScalar(Math.max(.001,1-split*1.5))}
 const turn=rotation?Math.sin(t*.0007)*.95:yaw??(angles[section]+(reduced.matches?0:.055*Math.sin(t*.00048)));
 rack.rotation.y+=(turn-rack.rotation.y)*ease;
 rack.position.z=12+Math.abs(Math.sin(rack.rotation.y))*state.cols*31;
 const tall=state.rows*40+12,wide=state.cols*60+4;
 const distance=Math.max((tall+30)*2.15,(wide+28)/(w/h)*(mobile?2.04:3.34))*(1+split*.25);
 camera.aspect=w/h;camera.position.set(0,tall*.64+34,distance+rack.position.z+Math.abs(Math.sin(rack.rotation.y))*wide*.28);camera.lookAt(0,tall*.5,rack.position.z);camera.setViewOffset(w,h,mobile?0:-w*.18,0,w,h);camera.updateProjectionMatrix();
 sun.intensity+=((night?.18:2.6)-sun.intensity)*ease;sky.intensity+=((night?.35:1.65)-sky.intensity)*ease;lamp.emissiveIntensity=night?2:.3;
 outline.visible=section==='style';if(outline.visible)outline.setFromObject(targets.find(o=>o.userData.cell===selected));
 renderer.render(scene,camera)
}
requestAnimationFrame(frame);
