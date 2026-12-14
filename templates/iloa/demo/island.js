import * as T from '../../lib/three.module.min.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,330)
const gl=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true})
gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap
const {sin,cos,abs,min,max,exp,hypot,floor,PI}=Math,TAU=PI*2,V=(...v)=>new T.Vector3(...v),C=c=>new T.Color(c)
let seed=2245
const R=()=> (seed=seed*16807%2147483647)/2147483647,rand=(a,b)=>a+(b-a)*R(),sat=x=>min(1,max(0,x)),smooth=x=>sat(x)**2*(3-2*sat(x))
const sun=new T.DirectionalLight(0xffefcf,2.5),ambient=new T.HemisphereLight(0xe4f7ff,0xf1ca9e,1.48)
scene.add(sun,ambient);sun.position.set(-12,17,-6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:.1,far:55});sun.shadow.normalBias=.018;sun.shadow.bias=-.00019
const values=Float32Array.from({length:65536},R)
function noise(x,y){
 let a=floor(x),b=floor(y),u=smooth(x-a),v=smooth(y-b)
 const at=(i,j)=>values[(i&255)+256*(j&255)]
 return (at(a,b)*(1-u)+at(a+1,b)*u)*(1-v)+(at(a,b+1)*(1-u)+at(a+1,b+1)*u)*v
}
function height(x,z){
 let d=hypot(x*.88,z*1.1),a=Math.atan2(z,x)
 let coast=8.35+.87*sin(3*a+1)+.63*cos(5*a)-2.6*exp(-((x-1)**2+(z-6)**2)*.1)+.74*(noise(x*.53,z*.53)-.5)+.25*noise(x*2,z*2)-d
 let ridge=5.5*exp(-((x+1)**2*.098+(z+2.5)**2*.16))+3.6*exp(-((x-4)**2*.25+(z+1.6)**2*.23))+2.8*exp(-((x+5.4)**2*.22+(z+1)**2*.38))
 return coast*.18+min(0,coast)*-.07+smooth(coast*.5)*ridge*(.68+.45*noise(x*.8,z*.8)+.14*noise(x*3,z*3))+.038*noise(x*7,z*7)
}
const terrain=new T.PlaneGeometry(32,32,300,300);terrain.rotateX(-PI/2)
const p=terrain.attributes.position,col=[],depth=new Uint8Array(p.count)
for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),h=height(x,z);depth[i]=floor(sat(.5+h*.32)*255);p.setY(i,h)
 let c=C('#fff0bf').lerp(C('#dab77a'),smooth((h-.15)*4)).lerp(C('#536939'),smooth((h-.29)*4)).lerp(C('#726654'),smooth((h-1.4)*.8))
 c.multiplyScalar(.74+.22*noise(x,z)+R()*.16);col.push(c.r,c.g,c.b)
}
terrain.setAttribute('color',new T.Float32BufferAttribute(col,3));terrain.computeVertexNormals()
function mesh(geo,mat,g=scene){const o=new T.Mesh(geo,mat);o.castShadow=o.receiveShadow=true;g.add(o);return o}
mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,flatShading:true}))
function tex(arr,n){const t=new T.DataTexture(arr,n,n,T.RedFormat);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t}
let nt=tex(Uint8Array.from(values,v=>v*255),256);nt.wrapS=nt.wrapT=T.RepeatWrapping
const un={mapH:{value:tex(depth,301)},noiseMap:{value:nt},time:{value:0},dusk:{value:0}}
let water=new T.Mesh(new T.PlaneGeometry(460,460),new T.ShaderMaterial({uniforms:un,vertexShader:`
varying vec3 w;
void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
fragmentShader:`
uniform sampler2D mapH,noiseMap;
uniform float time,dusk;
varying vec3 w;
float n(vec2 p){return texture2D(noiseMap,p/256.).r;}
float fb(vec2 p){return n(p)*.54+n(p*2.11)*.26+n(p*4.03)*.13+n(p*8.)*.07;}
void main(){
vec2 p=w.xz;float t=time;
float ripple=fb(p*vec2(4.,15.)+vec2(t*.6,t*1.5))+.34*fb(p*vec2(11.,23.)-t);
float reef=fb(p*.59+.6*fb(p*2.));
float h=texture2D(mapH,p/32.+.5).r;
float d=length(p*vec2(.86,1.12))+(reef-.5)*6.+sin(p.y*.86);
float deep=smoothstep(8.,21.,d);
vec3 c=mix(vec3(.04,.72,.71),vec3(.012,.265,.394),deep);
c=mix(c,vec3(.022,.164,.298),smoothstep(18.,38.,d));
c=mix(c,vec3(.55,.91,.79),smoothstep(.30,.5,h+.055*ripple));
c*=.85+.26*reef+.21*(ripple-.58);
float reefMask=smoothstep(.54,.72,reef)*smoothstep(6.,11.,d)*(1.-smoothstep(14.,19.,d));
c*=1.-.55*reefMask;
float foam=sin(195.*h-t*1.9+1.2*reef+1.9*ripple);
float surf=smoothstep(.39,.51,h)*smoothstep(.4,1.,foam)*smoothstep(.36,.81,ripple);
c=mix(c,vec3(.94,1.,.95),surf*.92);
float glint=smoothstep(.92,1.13,ripple);
c+=glint*(.26+.65*smoothstep(.1,.95,abs(normalize(cameraPosition-w).z)));
c=mix(c,c*vec3(.8,.49,.57)+vec3(.29,.108,.057)+vec3(1.,.52,.16)*pow(max(0.,dot(normalize(cameraPosition-w),normalize(vec3(.63,.48,.62)))),18.)*(.1+ripple*.54),dusk);
c=mix(c,mix(vec3(.66,.88,.9),vec3(.94,.62,.44),dusk),smoothstep(64.,176.,length(w-cameraPosition)));
gl_FragColor=vec4(c,1.);
}`}))
water.rotation.x=-PI/2;scene.add(water)
scene.background=C('#c9ebf5');scene.fog=new T.FogExp2('#c8e9eb',.007)
const batches=new Map(),tmp=new T.Object3D(),cube=new T.BoxGeometry(),stone=new T.DodecahedronGeometry(.5,0),leafBall=new T.IcosahedronGeometry(.5,1),post=new T.CylinderGeometry(.5,.5,1,7),roof=new T.ConeGeometry(.73,1,4)
roof.rotateY(PI/4)
function part(geo,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!batches.has(geo))batches.set(geo,[])
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.updateMatrix()
 batches.get(geo).push([tmp.matrix.clone(),C(color)])
}
function beam(a,b,d,c){const v=b.clone().sub(a),pos=a.clone().lerp(b,.5);let e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()),'YXZ');part(post,c,...pos,d,a.distanceTo(b),d,e.x,e.y,e.z)}
const wood='#835038',deck='#c99a66',dark='#362b23',sand='#f8e9c8'
const windows=new T.MeshBasicMaterial({color:0x34555b})
// Extend piles past the terrain, including at the deeper end of the lagoon.
function pile(x,z,top,width){
 const foot=min(height(x,z)-.18,-.15)
 part(post,dark,x,(top+foot)/2,z,width,top-foot,width)
 if(top>.08&&height(x,z)<0)part(post,'#251911',x,.028,z,width*1.05,.07,width*1.05)
}
function steps(x,y,z,s,overwater){
 const cx=x+.395*s,edge=z+.92*s,top=y+.053,run=.106
 // Beach stairs meet the lower side of the actual sand slope.
 let count=3
 const landing=n=>min(...[-.18,0,.18].map(dx=>height(cx+dx,edge+n*run)))
 while(!overwater&&count<14&&top-landing(count)>count*.075)count++
 if(overwater)count=7
 const end=overwater?-.086:landing(count)-.008
 const rise=(top-end)/count,span=count*run
 if(!overwater){
  const base=landing(count)+.022
  part(cube,'#bc986b',cx,base-.14,edge+span+.065,.49,.28,.28)
 }
 for(let k=0;k<count;k++){
  const level=top-rise*(k+1),depth=edge+run*(k+.5)
  part(cube,k%2?deck:'#bb8857',cx,level-.016,depth,.398,.032,run+.006)
  part(cube,wood,cx,level+rise*.5-.012,depth-run*.5,.371,rise,.018)
 }
 for(let dir of [-1,1]){
  const side=cx+dir*.181
  part(cube,wood,side,(top+end)/2-.052,edge+span/2,.04,.094,hypot(span,top-end)+.07,Math.atan2(top-end,span))
  pile(side,edge+span-run*.5,end,.05)
  if(count>7)pile(side,edge+span*.5,top-(top-end)*.5-.015,.05)
  const a=V(side,top+.31,edge-.04),b=V(side,end+.31,edge+span-.045)
  beam(a,b,.029,'#995f31')
  for(let f of [0,.5,1]){
   const tip=a.clone().lerp(b,f)
   beam(tip.clone().add(V(0,-.408,0)),tip,.023,wood)
   part(post,'#bc8c51',tip.x,tip.y-.026,tip.z,.028,.032,.028)
  }
 }
}
function hut(x,y,z,s,overwater=false){
 const glass=mesh(cube,windows);glass.scale.set(.35*s,.41*s,.018);glass.position.set(x,y+.32*s,z+.465*s)
 for(let k of [-1,0,1])part(cube,dark,x+k*.17*s,y+.315*s,z+.48*s,.024,.47*s,.027)
 part(cube,wood,x,y+.079*s,z+.49*s,.415*s,.065,.102)
 part(cube,dark,x,y+.493*s,z+.48*s,.95*s,.044,.039)

 for(let i of [-1,1])for(let j of [-1,0,1]){
  const px=x+i*.55*s,pz=z+(.19+j*.65)*s
  pile(px,pz,y,.086)
  beam(V(px,y-.32,pz),V(px-i*.32,y-.048,pz),.042,wood)
  if(i===1)part(cube,wood,x,y-.073,pz,1.2*s,.072,.09)
 }
 for(let k=0;k<23;k++)part(cube,C(deck).multiplyScalar(rand(.8,1.18)),x,y+.047,z+(-.52+k*.063)*s,1.21*s,.012,.06*s)
 for(let dir of [-1,1]){
  part(cube,wood,x+dir*.59*s,y+.19,z+.41*s,.02,.02,.92*s)
  for(let k=0;k<6;k++)part(post,dark,x+dir*.59*s,y+.15,z+k*.17*s,.025,.3,.025)
  part(cube,wood,x+dir*.59*s,y+.3,z+.41*s,.034,.03,.92*s)
  part(cube,'#f6dfac',x+dir*.23*s,y+.34*s,z+.45*s,.115,.44*s,.014)
  part(cube,'#305458',x+dir*.093*s,y+.34*s,z+.45*s,.133,.43*s,.014)
  for(let k=0;k<18;k++)part(cube,wood,x+dir*.45*s,y+.29*s,z+(-.4+k*.047)*s,.032,.5*s,.038)
 }
 steps(x,y,z,s,overwater)

 part(cube,deck,x,y,z+.18*s,1.23*s,.09,1.48*s)
 part(cube,dark,x,y+.28*s,z,.87*s,.53*s,.86*s)
 for(let i=-3;i<4;i++)part(cube,wood,x+i*.14*s,y+.28*s,z+.44*s,.032,.53*s,.05)
 part(roof,'#caa471',x,y+.866*s,z,1.24*s,.715*s,1.24*s)
 for(let k=0;k<4;k++)for(let j=0;j<85;j++){
 let a=k*PI/2,v=rand(-.62,.62),w=rand(.62,.68)
 beam(V(x+s*(w*sin(a)+v*cos(a)),y+rand(.465,.5)*s,z+s*(w*cos(a)-v*sin(a))),V(x+s*(.49*sin(a)+v*.76*cos(a)),y+.68*s,z+s*(.49*cos(a)-v*.76*sin(a))),.014,C('#b88652').multiplyScalar(rand(.56,1.17)))
 }

 for(let i of [-1,1]){
  const px=x+(i*.185-.135)*s
  part(cube,wood,px,y+.077,z+.7*s,.21*s,.055,.39*s)
  part(cube,sand,px,y+.124,z+.7*s,.2*s,.048,.38*s)
  part(cube,'#fff5e6',px,y+.162,z+.565*s,.17*s,.04,.09*s,.15)
 }
}
const villas=[]
for(let i=0;i<6;i++){
 let x=-6.25+i*2.36,z=7.04+.92*cos(x*.44);villas.push([x,z+1.22]);hut(x,.35,z+1.22,1.18,true)
 part(cube,deck,x,.33,z+.42,.37,.083,.64,-.078)
 for(let side of [-1,1])pile(x+.14*side,z+.46,.33,.055)
}
for(let i=0;i<148;i++){
 let x=-7+i*.088,z=7.04+.92*cos(x*.44)
 part(cube,deck,x,.3,z,.086,.075,.49,0,.37*sin(x*.44))
 for(let k of [-1,1]){
  part(cube,wood,x,.242,z+k*.168,.118,.066,.053,0,.37*sin(x*.44))
  if(i%8===0||i===147)pile(x,z+k*.168,.313,.072)
 }
}
for(let i=0;i<38;i++){
 const z=7.69-i*.088
 part(cube,deck,0,.3,z,.51,.08,.085)
 if(i%7===0)for(let side of [-1,1]){
  pile(side*.208,z,.38,.073)
  beam(V(side*.208,.05,z),V(side*.208,.26,z+.21),.04,wood)
 }
}
for(let side of [-1,1])part(cube,wood,side*.208,.23,6.065,.066,.092,3.36)
const huts=[]
for(let x of [-6,-4.4,-2.8,1.8,3.5,5.3]){
 let z=x>0?2.85:3.55;while(height(x,z)<.36&&z>0)z-=.1
 huts.push([x,z]);hut(x,height(x,z)+.12,z,1.16)
}
const palmLeaf=new T.BufferGeometry(),verts=[]
for(let k=0;k<16;k++){
 const point=(t,s)=>[s*.113*sin(t*PI),t*.75-t*t*1.06,t]
 let a=k/16,b=(k+.88)/16
 for(let side of [-1,1])verts.push(...point(a,0),...point(b,0),...point(a+.085,side),...point(a+.085,side),...point(b,0),...point(b+.071,side))
}
palmLeaf.setAttribute('position',new T.Float32BufferAttribute(verts,3));palmLeaf.computeVertexNormals()
function palm(x,y,z,s){
 if(huts.some(([a,b])=>abs(x-a)<.94&&z>b&&z<b+2.55))s*=.14
 let dx=rand(-.22,.22)*s,tip=V(x+dx,y+s,z)
 beam(V(x,y-.05,z),tip,.048*s,'#866042')
 for(let j=0;j<12;j++){
 const a=j*2.4,l=s*rand(.47,.68)
 part(palmLeaf,C('#6b9a34').multiplyScalar(rand(.45,1.13)),...tip,l,l,l,rand(-.5,.29),a,0)
 }
}
for(let j=0;j<7000;j++){
 let x=rand(-10,10),z=rand(-8,8),y=height(x,z)
 if(y<.29||huts.some(([a,b])=>hypot(a-x,b-z)<1.08||abs(x-a)<.85&&z>b&&z<b+2.4))continue
 let steep=hypot(height(x+.14,z)-y,height(x,z+.14)-y)
 if((steep>.24&&R()<.84)||y>5.2&&R()<.62||z<0&&y<.45){
 let s=rand(.17,.86)
 part(stone,C('#877969').multiplyScalar(rand(.6,1.34)),x,y-.07,z,s,s*rand(1,2.5),s,rand(-.4,.4),R()*6,.17)
 }else if(y>.46){
 let s=rand(.24,.61),color=C('#235032').lerp(C('#99ac33'),R()*.73+noise(x,z)*.24)
 part(leafBall,color,x,y+.085,z,s,s*.95,s,R(),R()*6,R())
 for(let k=0;k<3;k++)part(stone,color.clone().multiplyScalar(rand(.83,1.33)),x+rand(-.19,.19),y+.31,z+rand(-.19,.19),s*.54,s*.5,s*.56,R(),R(),R())
 }else if(R()<.29&&abs(x)>.55)palm(x,y,z,rand(.81,1.72))
}
for(let i=0;i<92;i++){let x=rand(-8,8),z=rand(-5,4),h=height(x,z);if(h>1.1&&h<3)palm(x,h,z,rand(.85,1.72))}
for(let i=0;i<120;i++){
 let x=rand(8,10),z=rand(-3,1),s=rand(.2,1)
 part(stone,'#776655',x,height(x,z),z,s,s*.87,s,R(),R(),R())
}
const shadow=mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.39}))
shadow.rotation.x=-PI/2;shadow.position.y=.006;shadow.castShadow=false
function detail(material,straw){
 material.onBeforeCompile=shader=>{
 shader.uniforms.pattern={value:nt}
 shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
 surface=(instanceMatrix*vec4(position,1.)).xyz;`)
 shader.fragmentShader='uniform sampler2D pattern; varying vec3 surface;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 coord=surface.xz+surface.y*vec2(.41,.13);
 float n1=texture2D(pattern,coord*.071).r;
 float n2=texture2D(pattern,coord*.271).r;
 float n3=texture2D(pattern,coord*.013).r;
 diffuseColor.rgb*=.35+.49*n1+.46*n2+.33*n3;
 ${straw?'float straw=texture2D(pattern,vec2(surface.x+surface.z,surface.y)*vec2(.92,.061)).r;diffuseColor.rgb*=.35+straw*1.08;':''}`)
 }
 material.customProgramCacheKey=()=>straw?'straw':'foliage'
}
for(let [geo,items] of batches){
 const m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({flatShading:true,side:geo===palmLeaf?T.DoubleSide:T.FrontSide}),items.length)
 detail(m.material,geo===roof);items.forEach(([mat,c],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,c)})
 m.castShadow=m.receiveShadow=true;scene.add(m)
}
batches.clear()
const boats=[]
function boat(x,z,s){
 let g=new T.Group();scene.add(g);g.position.set(x,.09,z);g.scale.setScalar(s)
 const sail=new T.MeshStandardMaterial({color:0xfff5dd,side:T.DoubleSide})
 let hull=mesh(leafBall,sail,g);hull.scale.set(1.8,.36,.56)
 let mast=mesh(post,new T.MeshStandardMaterial({color:dark}),g);mast.scale.set(.027,1.93,.027);mast.position.y=.88
 for(let dir of [-1,1]){
 let shape=new T.Shape();shape.moveTo(dir*.04,.26);shape.lineTo(dir*.04,dir>0?1.65:1.85);shape.quadraticCurveTo(dir*.27,.88,dir*.78,.31);shape.closePath()
 mesh(new T.ShapeGeometry(shape),sail,g).rotation.y=dir*.26
 }
 boats.push(g)
}
boat(8.8,6.2,.93);boat(-10.9,1.75,.69);boat(-9.8,6.9,.53)
const birds=[]
for(let i=0;i<11;i++){
 let g=new T.Group();scene.add(g)
 for(let side of [-1,1]){
 let wing=mesh(stone,new T.MeshBasicMaterial({color:0xfffff0}),g);wing.scale.set(.29,.038,.092);wing.position.x=side*.11
 }
 birds.push(g)
}
const stops=[
 ['Lagoon villas','From the deck, seven steps lead down into the water. The boats pass just beyond the last villa.',V(3.19,.92,8.4),5.5,.37],
 ['Beach villas','The two closest to the jetty have the shortest walk to the boats. The others sit farther along the beach.',V(-4.4,1.07,huts[1][1]),6.7,.61],
 ['The ridge','Look for the pale ring around the island. That’s where the reef meets deeper water.',V(-1,5.8,-2.55),10,.44],
 ['The reef','The boat picks you up at the jetty. On the way back, look for the lights in the villas along the shore.',V(8.8,1,6.2),7,.22]
]
const icons=[
 'M3 12 12 4l9 8M6 10v6h12v-6M9 16v4m6-4v4M2 20q2-2 5 0t5 0 5 0 5 0',
 'M9 21q5-6 3-14M4 20q5-2 13 0M3 10q1-7 9-3-3-6-7-4m7 4q4-7 9-2-6-1-9 2 8-1 8 6-4-5-8-6-6 2-6 7',
 'M2 19 10 5l8 14H2m12-8 3-4 5 12h-4M7 11l3 1 2-2',
 'M2 16h20l-3 4H6zM11 3v10H4zM14 6v7h6z'
]
const pins=stops.map(([title],i)=>{
 const b=document.createElement('button')
 b.className='pin'
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg><span>'+title+'</span>'
 b.ariaLabel=title;b.onclick=()=>go(i);$('#pins').append(b);return b
})
let index=-1,angle=0,destAngle=0,twilight=0,dusk=0,drag=null,t=0,last=performance.now(),radius=30,pitch=.61,offset=.14,target=V(0,1,0),paused=false,compact=false
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 compact=w<=760
 gl.setPixelRatio(min(devicePixelRatio,1.6));gl.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
resize();addEventListener('resize',resize)
function go(i){
 index=i;destAngle=Math.round(angle/TAU)*TAU+(i===1?-.6:i===3?.88:i===2?-.53:0)
 $('#intro').hidden=i!==-1;$('#pins').hidden=i!==-1;$('#place').hidden=i===-1
 if(i<0)return
 let [name,copy]=stops[i]
 $('#next').textContent=stops[(i+1)%4][0];$('#place h2').textContent=name;$('#place p').textContent=copy
 $('#place').animate([{opacity:0},{opacity:1}],{duration:650})
}
$('#reset').onclick=()=>go(-1)
$('#next').onclick=()=>go((index+1)%4)
$('footer a').onclick=()=>go(-1)
$('.brand').onclick=()=>go(-1)
$('#light').onclick=()=>{dusk=1-dusk;$('#light span').textContent=dusk?'See morning':'See sunset'}
document.querySelectorAll('.orbit button').forEach((b,i)=>b.onclick=()=>destAngle+=i?.63:-.63)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,destAngle]}
canvas.onpointermove=e=>{if(drag)destAngle=drag[1]-(e.clientX-drag[0])*5/canvas.clientWidth}
canvas.onlostpointercapture=()=>drag=null
document.querySelectorAll('.photo').forEach(b=>b.onclick=()=>{go(+b.dataset.view);$('#island').scrollIntoView()})
const activities=[['Morning','Walk up to the ridge',2],['Midday','Swim in the lagoon',0],['Afternoon','Follow the beach',1],['Evening','Sail out to the reef',3]]
activities.forEach(([hour,name,id])=>{
 let b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[id]+'"/></svg><span>'+name+'</span><small>'+hour+'</small>';b.onclick=()=>{go(id);$('#island').scrollIntoView();if(dusk!==Number(id===3))$('#light').click()};$('#list').append(b)
})
const dialog=$('dialog'),date=$('#date'),nights=$('#nights'),villa=$('#villa')
date.min=date.value=new Date(Date.now()+86400000).toISOString().slice(0,10)
function update(){
 const n=Number(nights.value)
 $('#total').textContent=nights.validity.valid?'$'+villa.value+' × '+n+(n===1?' night':' nights')+' = $'+(+villa.value*n).toLocaleString('en-US'):'Choose between 1 and 30 nights.'
}
dialog.oninput=update
document.querySelectorAll('.book').forEach(b=>b.onclick=()=>{villa.selectedIndex=b.closest('article')?+b.closest('article').querySelector('.photo').dataset.view:Number(index===1);update();dialog.showModal()})
$('#save').onclick=()=>{
 if(!date.reportValidity()||!nights.reportValidity())return
 let file=new Blob([['Iloa Island','Room estimate (USD) — no reservation','Arrival: '+date.value+' · '+$('#guests').value+($('#guests').value==='1'?' guest':' guests'),villa.selectedOptions[0].text,$('#total').textContent,'','Around the island',...activities.map(a=>a[0]+'  '+a[1])].join('\n')],{type:'text/plain'})
 let link=document.createElement('a');link.href=URL.createObjectURL(file);link.download='Iloa-estimate.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
date.required=nights.required=true
const morning=C('#fff2d9'),evening=C('#ff8740')
function render(now){
 requestAnimationFrame(render)
 const dt=min(.07,(now-last)/1000);last=now;if(document.hidden||paused)return
 t+=dt
 const mix=1-exp(-dt*3.2),stop=stops[index],w=canvas.clientWidth,h=canvas.clientHeight
 let normal=!stop
 angle+=(destAngle-angle)*(1-exp(-dt*(drag?12:3.5)))
 twilight+=(dusk-twilight)*mix*.65
 windows.color.set('#32545a').lerp(C('#ffbd62'),twilight);un.time.value=t;un.dusk.value=twilight
 sun.position.set(-12,17-12*twilight,-6+12*twilight);sun.color.copy(morning).lerp(evening,twilight);ambient.intensity=1.48-.5*twilight
 gl.shadowMap.needsUpdate=abs(dusk-twilight)>.002||t<.2||gl.shadowMap.needsUpdate
 target.lerp(normal?V(0,1,0):stop[2],mix)
 radius+=((normal?max(29,compact?32/camera.aspect:46/camera.aspect):stop[3]*(compact?1.46:1))-radius)*mix
 pitch+=((normal?.62:stop[4]+(index===0||index===1||index===3?.65*smooth((.5-cos(angle))*1.1):0))-pitch)*mix
 offset+=((compact?0:normal?.135:.175)-offset)*mix
 let a=angle+.075*sin(t*.18)
 camera.position.copy(target).add(V(sin(a)*cos(pitch),sin(pitch),cos(a)*cos(pitch)).multiplyScalar(radius))
 camera.lookAt(target)
 camera.setViewOffset(w,h,-offset*w,compact?(normal?-.105:.14)*h:0,w,h)
 camera.updateMatrixWorld()
 boats.forEach((b,i)=>{b.rotation.z=.05*sin(t+i);b.rotation.y=.56+i*.79+.14*sin(t*.4);b.position.y=.096+.027*cos(t*2+i)})
 birds.forEach((g,i)=>{let u=t*.21+i*.49;g.position.set(7*sin(u),5.6+1.1*cos(i)+.32*sin(t+i),5*cos(u));g.rotation.y=u;g.children.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.32+.45*sin(t*5+i)))})
 if(normal)pins.forEach((b,i)=>{let pt=stops[i][2].clone();pt.y+=.67;pt.project(camera);b.style.left=min(94,max(6,(pt.x+1)*50))+'%';b.style.top=(1-pt.y)*50+'%'})
 gl.render(scene,camera)
}
new IntersectionObserver(([e])=>paused=!e.isIntersecting).observe(canvas)
requestAnimationFrame(render)
