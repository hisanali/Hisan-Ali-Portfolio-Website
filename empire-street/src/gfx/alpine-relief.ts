import {BufferGeometry,Color,Float32BufferAttribute} from 'three';
import {Builder,MAT} from './builder';

// Each contour follows the same rock spurs. Split the vertices on the snowline
// so its overhanging lobes keep a crisp outline against the shaded stone.
export function relief(b:Builder,x:number,y:number,z:number,w:number,h:number,d:number, snowy=true){
  const phase=x*.73+z*.23, sides=18;
  const positions:number[]=[], colors:number[]=[], faces:number[]=[];
  const rock=new Color(0x596679).lerp(new Color(0x938580),.34+.26*Math.cos(phase));
  const slope=new Color(0x315b55).lerp(new Color(0x91a961),.42+.26*Math.sin(phase));
  let previous=-1;
  for(const [level,spread,snow] of [[0,1,0],[.23,.86,0],[.45,.59,0],[.60,.43,0],
    [.78,.27,0],[.78,.27,1],[.91,.14,1],[.985,.056,1]]){
    const start=positions.length/3;
    for(let i=0;i<sides;i++){
      const a=i*Math.PI*2/sides;
      const ridge=Math.sin(3*a+phase)*.51+Math.sin(7*a-phase)*.35+.14*Math.cos(5*a+phase);
      const r=spread*(.88+.12*ridge);
      const t=level+(level===.78?.103*ridge:Math.sin(level*Math.PI)*.065*Math.cos(4*a+phase));
      positions.push(w*(r*Math.sin(a)+.27*t*t*Math.sin(phase)),h*t,d*(r*Math.cos(a)+.11*t*Math.cos(phase)));
      const tone=snowy&&snow?new Color(0xfffae9).lerp(new Color(0xa6c5de),(.99-t)*2):
        slope.clone().lerp(rock,snowy?Math.min(1,level*1.9):.14);
      tone.multiplyScalar((snowy&&snow?1:.78+level*.4)+(snowy&&!snow?.32:.17)*ridge);
      colors.push(tone.r,tone.g,tone.b);
      if(previous>=0 && !(level===.78&&snow)){
        const j=(i+1)%sides;
        faces.push(previous+i,previous+j,start+i,previous+j,start+j,start+i);
      }
    }
    previous=start;
  }
  for(let i=1;i<sides-1;i++)faces.push(previous,previous+i,previous+i+1);
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(positions,3));
  g.setAttribute('color',new Float32BufferAttribute(colors,3));
  g.setIndex(faces);
  g.computeVertexNormals();
  b.custom(g,null,x,y,z);
}

// Give only the backdrop a longer atmospheric falloff. Weather still controls fog density.
export function skyline(b:Builder){
  const stone=MAT.solid.clone();
  stone.customProgramCacheKey=()=>'ridge-distance';
  stone.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <fog_vertex>',`
      #include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .56;
      #endif
    `);
  };
  const model=b.mesh(stone,false);
  model.name='Alpine skyline';
  return model;
}
