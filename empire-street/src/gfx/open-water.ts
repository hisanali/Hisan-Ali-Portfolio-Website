import * as THREE from 'three';

// One clock and sky sample for all open water. No extra scene renders.
export const horizon={value:new THREE.Color()};
const seconds={value:0}, wind={value:0};
export const waterClock={seconds,wind};
export function waterWeather(time:number,scene:THREE.Scene,rain:boolean){
  seconds.value=time;
  if(scene.background instanceof THREE.Color)horizon.value.copy(scene.background);
  wind.value=rain?1:0;
}

// World-space wave slopes keep the glints attached to the surface as the camera pans.
export const rippleLight=`
vec3 rippleLight(vec3 base, vec2 point, float t, float energy, vec3 sky, vec3 eye) {
  point+=vec2(.69*sin(dot(point,vec2(.29,-.44))+t*.33),.27*sin(point.x*1.16+t*.38)+.42*cos(point.y*.51-point.x*.49-t*.43));
  float a=sin(dot(point,vec2(.66,1.73))-t*1.28);
  float b=sin(dot(point,vec2(-1.37,3.92))+t*1.67+a*.88);
  float c=sin(dot(point,vec2(2.24,7.43))-t*2.31+b*1.35);
  float fine=1.-smoothstep(.28,1.32,fwidth(dot(point,vec2(2.24,7.43))));
  float slope=.46*a+.32*b+.22*c*fine;
  vec3 n=normalize(vec3((a-b)*.078*energy,1.,slope*.32*energy));
  vec3 viewRay=normalize(eye);
  float edge=1.-clamp(dot(n,viewRay),0.,1.);
  float shine=pow(max(0.,dot(reflect(-viewRay,n),normalize(vec3(-12.,26.,11.)))),68.);
  vec3 reflected=sky*(.57+.16*b+.07*c*fine);
  vec3 color=mix(base*(.91+.19*smoothstep(-.3,.35,slope)),reflected,.045+.29*edge*edge);
  color+=vec3(.86,.96,1.)*(shine*.55+.24*smoothstep(.67,.95,slope)*fine*(.5+.5*sin(point.x*2.2+t)));
  return color;
}
`;

type Kind='island'|'lake'|'falls'|'bay'|'ridge';
export function openWater(scene:THREE.Object3D,kind:Kind,x:number,y:number,z:number,rx:number,rz:number){
  const mat=new THREE.MeshLambertMaterial({color:kind==='bay'?0x147a97:0x186d7f});
  mat.customProgramCacheKey=()=> 'open-water-'+kind;
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{waveTime:seconds,skyTint:horizon,storm:wind,extent:{value:new THREE.Vector2(rx,rz)}});
    const vary='varying vec3 surfacePos; varying vec2 localPos;\n';
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      surfacePos=(modelMatrix*vec4(transformed,1.)).xyz;
      localPos=vec2(position.x,-position.y);`);
    shader.fragmentShader=vary+'uniform float waveTime,storm; uniform vec3 skyTint; uniform vec2 extent;\n'+rippleLight+
      shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec2 wp=surfacePos.xz;
        float wt=waveTime;
        float chop=sin(wp.x*.9+wp.y*.46+wt*.71)+.48*sin(wp.y*1.68-wt*.84);
        float bank=${kind==='bay'?`min(wp.x-866.,min(length(wp-vec2(886.,106.))-6.,length(wp-vec2(880.,157.))-8.))`:
          kind==='island'?'(length(localPos/vec2(50.,25.))-1.)*25.':kind==='ridge'?'min(extent.x-abs(localPos.x),extent.y-abs(localPos.y))':'(1.-length(localPos/extent))*min(extent.x,extent.y)'};
        float reach=bank+.14*chop+${kind==='bay'?'.38':'.17'}*sin(wt*.91+wp.y*.39)+.11*sin(wt*.16);
        ${kind==='lake'||kind==='falls'?'if(reach<0.) discard;':''}
        float shallow=1.-smoothstep(.05,5.6+chop,reach);
        vec3 bed=mix(diffuseColor.rgb,vec3(.12,.56,.47),shallow*.91);
        bed*=.86+.14*smoothstep(-.22,.18,chop);
        float breaker=sin(reach*4.2+wt*2.2+chop*.55);
        float froth=(1.-smoothstep(.02,.28,abs(reach-.22))+.29*smoothstep(.66,1.,breaker)*shallow*smoothstep(-.65,.75,sin(wp.x*2.1+wp.y*1.3+wt)))*(.53+.24*chop);
        ${kind==='falls'?`float radius=length(vec2(localPos.x-((wp.x < -550.)?0.:(localPos.x<-.5?-3.:2.)),localPos.y-.9));
          froth+=.64*(1.-smoothstep(1.8,3.1,radius+chop*.35));
          froth+=smoothstep(.39,.99,sin(radius*4.6-wt*3.8+chop*1.7))*(1.-smoothstep(1.,8.,radius))*(.33+.16*chop);`:''}
        bed=mix(bed,vec3(.76,.96,.88),clamp(froth,0.,.78));
        diffuseColor.rgb=rippleLight(bed,wp,wt,${kind==='bay'?'1.12':'.68'}+.42*storm,skyTint,cameraPosition-surfacePos);
      `);
  };
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(rx*2,rz*2),mat);
  mesh.name='Open water '+kind;
  mesh.rotation.x=-Math.PI/2;
  mesh.position.set(x,y,z);
  mesh.receiveShadow=true;
  scene.add(mesh);
  return mesh;
}
