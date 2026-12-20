import * as T from '../evermile/vendor/three.module.js';

// A repeating square of rooted blades follows the camera in whole tiles.
// Translate individual clumps at the far edge only, where their height is zero.
export function createTurf(scene,mobile){
  const count=mobile?24000:98000;
  const geometry=new T.InstancedBufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute([0,0,-.006,0,0,.006,.007,.03,.002],3));
  geometry.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));
  const roots=new Float32Array(count*4);
  let seed=275;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  for(let i=0;i<count;i++)roots.set([rand()*14,rand()*14,rand(),rand()],4*i);
  geometry.setAttribute('rootData',new T.InstancedBufferAttribute(roots,4));
  geometry.instanceCount=count;
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,color:'#609639'});
  const anchor={value:new T.Vector2()};
  mat.onBeforeCompile=s=>{
    s.uniforms.anchor=anchor;
    s.vertexShader='attribute vec4 rootData; uniform vec2 anchor; varying float lightness;\n'+s.vertexShader;
    s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`
      vec2 root=mod(rootData.xy-anchor+7.,14.)-7.;
      vec2 world=root+anchor;
      float amount=1.-smoothstep(4.,6.95,length(root));
      vec3 transformed=position;
      transformed.y*=amount*(.5+rootData.z*.65);
      transformed.xz*=amount;
      transformed.z+=(rootData.w-.5)*transformed.y;
      transformed.xz+=world;
      lightness=(.34+rootData.w*.39+position.y*10.)*(1.-.18*step(.5,fract(world.y/14.)));
      if(abs(world.y-35.)<.06||abs(length(world-vec2(0.,35.))-7.)<.06)transformed.y*=.19;
    `);
    s.fragmentShader='varying float lightness;\n'+s.fragmentShader;
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=lightness;');
  };
  const turf=new T.Mesh(geometry,mat);turf.frustumCulled=false;turf.receiveShadow=true;scene.add(turf);
  return (camera,ball,enabled)=>{
    turf.visible=enabled;
    anchor.value.set(camera.position.x*.38+ball.x*.62,camera.position.z*.38+ball.z*.62);
  };
}
