import {avenueTrees} from '../config/sakura';
import * as THREE from 'three';
import type {Builder} from './builder';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function paint(size:number,draw:(c:CanvasRenderingContext2D)=>void){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;draw(canvas.getContext('2d')!);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return map;
}

export function streetDetails(root:THREE.Group,b:Builder,lit:Builder){
  let seed=3509;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // A continuous tiled parapet, set forward of the recessed balcony windows.
  const outline=new THREE.Shape();
  outline.moveTo(4.72,11);outline.lineTo(4.72,5.4);
  outline.absarc(6.62,5.4,1.9,Math.PI,1.5*Math.PI,false);
  outline.lineTo(12.6,3.5);outline.lineTo(12.6,11);outline.closePath();
  const tile=paint(256,c=>{
    c.fillStyle='#ad9287';c.fillRect(0,0,256,256);
    for(let i=0;i<16;i++)for(let j=0;j<16;j++){
      c.fillStyle='hsl(18 33% '+(76+rand()*8)+'%)';c.fillRect(i*16,j*16,15,15);
    }
  });
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(.57,.57);
  const slabs:THREE.BufferGeometry[]=[];
  for(let i=0;i<3;i++){
    const y=2.66+i*2.96;
    const geo=new THREE.ExtrudeGeometry(outline,{depth:.88,bevelEnabled:false,curveSegments:10});
    geo.rotateX(-Math.PI/2);geo.translate(0,y,0);slabs.push(geo);
    b.box(6.3,2.96,5.25,0x957868,9.16,y-2.75,-8.22);
    for(const side of [0,1]){
      b.push(side?6:9.15,y-2.71,side?-8.23:-5.59,side?-Math.PI/2:0);
      for(let j=-2;j<=2;j++){
        b.box(.98,2.35,.08,0x403e46,j*1.055,0,.04);
        b.box(.87,2.18,.08,j===i?0xd8af8d:0x465060,j*1.055,.08,.09);
        b.box(.9,.045,.04,0x2b2731,j*1.055,1.31,.15);
      }
      b.pop();
    }
    for(let j=0;j<=46;j++){
      const a=Math.min(1,Math.max(0,(j-17)/10))*Math.PI*.5;
      const x=6.62-1.83*Math.cos(a)+Math.max(j-27,0)*.3;
      const z=-5.4+1.83*Math.sin(a)-Math.max(17-j,0)*.32;
      b.box(.035,.51,.035,0x3d363b,x,y+.88,z);
      b.box(.045,.055,.34,0x302c32,x,y+1.36,z,{ry:a});
    }
    for(let k=0;k<4;k++){
      b.box(.54,.76,.04,[0x356785,0xb64d37,0xf4e4cc,0x8da999][k],8.4+k*.63,y+1.11,-4.35,{rz:.045*k});
    }
    b.box(3,.04,.04,0x403337,9.3,y+1.86,-4.35);
    for(let j=0;j<4;j++)b.cyl(.103,.12,2.8,0xc89c83,5.1+j*2.32,y-2.79,-4.51,{seg:10});
  }
  const wall=new THREE.Mesh(mergeGeometries(slabs),new THREE.MeshLambertMaterial({map:tile}));
  wall.castShadow=wall.receiveShadow=true;root.add(wall);slabs.forEach(g=>g.dispose());
  b.box(4.7,1.93,4.4,0xe8cab1,9.1,9.41,-8.3);
  b.box(5,.14,4.73,0x523f3c,9.1,11.3,-8.3);
  for(let level=0;level<3;level++){
    for(const slot of [-2,-1,0,1,2]){
      if((slot+level)%3===0)continue;
      const x=9.15+slot*1.055,y=level*2.96+.12;
      lit.box(.83,1.14,.014,0xf5bb81,x,y,-5.44);
      lit.box(.83,.67,.014,0xffdfae,x,y+1.21,-5.44);
    }
  }
  for(const y of [.86,3.16])for(let j=-3;j<=3;j++){
    if(j===0||j===2)continue;
    lit.box(.65,.8,.012,0xffc884,-8.3+j*.78,y,-3.38);
    lit.box(.65,.36,.012,0xffdb9b,-8.3+j*.78,y+.91,-3.38);
  }
  // Small overlapping sprays share one cutout texture and one draw.
  const flowers=paint(256,c=>{
    for(let i=0;i<345;i++){
      const a=rand()*6.28,r=Math.sqrt(rand())*109,x=128+Math.sin(a)*r,y=128+Math.cos(a)*r;
      const l=57+rand()*21+(1-y/256)*23;
      c.fillStyle='hsl(0 0% '+l+'%)';
      c.beginPath();c.ellipse(x,y,3+rand()*7,2+rand()*4,a,0,6.29);c.fill();
    }
  });
  const clouds=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),
    new THREE.MeshLambertMaterial({map:flowers,alphaTest:.36,side:THREE.DoubleSide}),3100);
  // A small leaf cluster scatters light from both sides of its supporting plane.
  clouds.material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <defaultnormal_vertex>',
      '#include <defaultnormal_vertex>\ntransformedNormal=mat3(viewMatrix)*normalize(vec3(transformedNormal.x*.27,1.,transformedNormal.z*.27));');
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',
      '#include <normal_fragment_begin>\nnormal *= faceDirection;');
  };
  const blossoms=new THREE.InstancedMesh(clouds.geometry,clouds.material.clone(),2300);
  // Face each spray to the eye without rotating the tree or its branch nodes.
  // Parallel layers avoid the sharp intersection stripes of crossed cutouts.
  blossoms.material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
      vec4 mvPosition=modelViewMatrix*instanceMatrix[3];
      vec2 axis=normalize(instanceMatrix[0].xy+vec2(.001));
      vec2 local=position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
      mvPosition.xy+=mat2(axis,vec2(-axis.y,axis.x))*local;
      gl_Position=projectionMatrix*mvPosition;
    `).replace('#include <defaultnormal_vertex>',
      '#include <defaultnormal_vertex>\ntransformedNormal=mat3(viewMatrix)*normalize(vec3(position.x*.6,1.,position.y*.3));');
  };
  blossoms.material.alphaTest=.28;
  const texture=new THREE.TextureLoader().load(new URL('./sakura-bloom.webp',import.meta.url).href,map=>{
    blossoms.material.map=map;
  });
  texture.colorSpace=THREE.SRGBColorSpace;
  const pose=new THREE.Object3D();let count=0,bloomCount=0;
  function spray(x:number,y:number,z:number,r:number,pink:boolean){
    for(let j=0;j<3;j++){
      pose.position.set(x,y,z);pose.scale.set(r*1.25,r,1);
      pose.rotation.set(rand()*1.4-.7,j*1.05,rand()*3);pose.updateMatrix();
      if(pink){
        if(j>0)continue;
        pose.scale.multiplyScalar(.91);
        pose.rotation.set(0,0,(rand()-.5)*1.03);
        pose.updateMatrix();
        blossoms.setMatrixAt(bloomCount,pose.matrix);
        const light=.62+.36*THREE.MathUtils.smoothstep(y,2.8,5.4)+rand()*.19;
        blossoms.setColorAt(bloomCount++,new THREE.Color(light,light*.92,light*.96));
        continue;
      }
      clouds.setMatrixAt(count,pose.matrix);
      clouds.setColorAt(count++,new THREE.Color([0x84a757,0x59783a,0x92b164][j]));
    }
  }
  for(const [x,z,h] of [[-5,5,5.65],[5.7,14.7,5],[-6.5,14.8,4.7],[-7,-12,6.8],[5.5,-13,4.7],[-5,-18,6.1],[6.3,-23,8],...avenueTrees]){
    b.cyl(.094,.155,h*.59,0x4e3834,x,-.1,z,{seg:8});
    for(let i=0;i<8;i++){
      const a=i*2.4,d=1+rand()*1.36,dy=h*(.19+rand()*.22);
      b.push(x,h*(.39+.018*i),z,a);
      b.cyl(.025,.084,Math.hypot(d,dy),0x503a37,d*.5,(dy-Math.hypot(d,dy))*.5,0,{rz:-Math.atan2(d,dy),seg:6});
      b.pop();
      for(let k=0;k<9;k++)spray(x+Math.cos(a)*d+rand()-.5,h*(.39+.018*i)+dy+rand()-.55,z-Math.sin(a)*d+rand()-.5,.8+rand()*.68,true);
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<58;i++)spray(s*(4.1+rand()*3),2.7+i*.13+rand(),-14-i*.42,1.8+rand(),i%9<2);
    for(let i=0;i<30;i++)spray(s*(4.62+rand()*.42),rand()**2*2.36,6.6+rand()*2,.36+rand()*.46,false);
    for(let i=0;i<12;i++)spray(5+rand()*2,9.82+rand(),-5+rand(),.76,false);
  }
  for(let i=0;i<40;i++)spray(-5.9+rand()*2.1,5+rand()*2.4,-5.5+rand()*3,1.5,true);
  for(let i=0;i<48;i++){
    const z=-13-rand()*5;
    spray((i%2?1:-1)*(3.25+rand()*2.42),1.3+rand()*3.68,z,.92+rand()*.9,i%9<3);
  }
  for(let i=0;i<160;i++){
    const z=-18-rand()*30;
    spray((i%2?1:-1)*(3.1+rand()*1.8),.207*(-z-20)+1.8+rand()*3,z,1.3+rand()*.68,i%13<3);
  }
  for(let i=0;i<38;i++)spray(2.7+rand()*3,7.2+rand()*3,-48+rand()*4,2.5,i%4!==1);
  blossoms.count=bloomCount;blossoms.receiveShadow=false;blossoms.castShadow=true;root.add(blossoms);
  clouds.count=count;clouds.receiveShadow=true;root.add(clouds);
  // Sagging utility lines, insulators and the service drops to the houses.
  const wires:THREE.BufferGeometry[]=[];
  for(let i=0;i<5;i++){
    const y=4.7+i*.38;
    const line=new THREE.CatmullRomCurve3([new THREE.Vector3(-7,y+1,-4),
      new THREE.Vector3(-1,y,-2+i*.24),new THREE.Vector3(5.7,y+.36,2.4)]);
    wires.push(new THREE.TubeGeometry(line,18,.015,4,false));
    b.cyl(.084,.065,.22,0xeee2cc,5.7,y+.28,2.4,{seg:7});
  }
  b.cyl(.083,.117,7.52,0x463638,-7,-.09,-4);
  b.box(.39,.56,.39,0x868183,5.7,-.11,2.4);
  b.cyl(.078,.12,7.1,0x463638,5.7,-.09,2.4,{seg:9});
  root.add(new THREE.Mesh(mergeGeometries(wires),new THREE.MeshLambertMaterial({color:0x2c2936})));
  wires.forEach(g=>g.dispose());
  for(let i=0;i<13;i++){
    b.box(7.96,.009,.024,0x8d7367,0,.052,-1.8+i*.3);
    for(const s of [-1,1])b.cyl(.034,.034,.012,0x534943,s*2.89,.054,-1.73+i*.3,{seg:6});
  }
  // Cover the corners with individually bedded fieldstone rather than a square grid.
  const stones=paint(512,c=>{
    c.fillStyle='#504851';c.fillRect(0,0,512,512);
    for(let row=-1;row<11;row++){
      let x=-rand()*79;
      while(x<512){
        const w=54+rand()*47,y=row*52;
        const a=6+rand()*15,d=5+rand()*10;
        c.beginPath();c.moveTo(x+a,y);c.lineTo(x+w-8,y+1);c.lineTo(x+w-1,y+d);
        c.lineTo(x+w-3,y+41);c.lineTo(x+w-14,y+50);c.lineTo(x+7,y+50);
        c.lineTo(x+1,y+42);c.lineTo(x+1,y+a);c.closePath();
        c.fillStyle='hsl('+(230+rand()*65)+' 5% '+(37+rand()*23)+'%)';c.fill();
        c.strokeStyle='#392d366e';c.lineWidth=2;c.stroke();
        c.beginPath();c.moveTo(x+2,y+a);c.lineTo(x+a,y+2);c.lineTo(x+w-10,y+3);
        c.strokeStyle='#f6e6dd70';c.stroke();x+=w;
      }
    }
    for(let i=0;i<38000;i++){
      c.fillStyle=rand()<.5?'#341a3233':'#ffeedd33';c.fillRect(rand()*512,rand()*512,2,2);
    }
  });
  stones.wrapS=stones.wrapT=THREE.RepeatWrapping;
  const walls:THREE.BufferGeometry[]=[];
  for(const side of [-1,1]){
    for(let j=0;j<6;j++){
      const h=2.58+.55*j;
      const face=new THREE.PlaneGeometry(3.61,h);
      const uv=face.attributes.uv;
      for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*.84+j*.84,uv.getY(k)*h*.24);
      face.translate(side*(6+3.6*j),h/2-.12,-13.29);walls.push(face);
    }
    const edge=new THREE.PlaneGeometry(4.81,2.63);
    edge.rotateY(-side*Math.PI/2);edge.translate(side*4.16,1.19,-15.69);walls.push(edge);
  }
  const base=new THREE.Mesh(mergeGeometries(walls),new THREE.MeshLambertMaterial({map:stones}));
  base.receiveShadow=true;root.add(base);walls.forEach(g=>g.dispose());
  // Split indigo curtains follow the lintel, with the crest printed into the weave.
  for(const s of [-1,1]){
    const fabric=paint(512,c=>{
      c.fillStyle=s>0?'#243253':'#843829';c.fillRect(0,0,512,512);
      c.fillStyle='#ffebc1';c.textAlign='center';c.textBaseline='middle';
      c.font='bold 68px "Hiragino Mincho ProN",serif';
      [...(s>0?'花見茶屋':'桜坂食堂')].forEach((letter,i)=>c.fillText(letter,64+128*i,255));
      for(let i=0;i<512;i++){
        c.fillStyle='rgba(12,5,21,'+(.11+.08*Math.sin(i*.17)+rand()*.06)+')';c.fillRect(i,0,1,512);
      }
    });
    const cloth=new THREE.MeshLambertMaterial({map:fabric,side:THREE.DoubleSide});
    const folds:THREE.BufferGeometry[]=[];
    for(let i=0;i<4;i++){
      const g=new THREE.PlaneGeometry(.74,.78,12,4),{position:p,uv}=g.attributes;
      for(let j=0;j<p.count;j++){
        const u=uv.getX(j),v=uv.getY(j);
        uv.setXY(j,(u+i)/4,.5+(v-.5)*.27);
        p.setZ(j,(.016+.032*(1-v))*Math.sin(u*11+i)+.08*(1-v)**2);
      }
      g.computeVertexNormals();g.translate((i-1.5)*.762,2.08,0);folds.push(g);
    }
    const noren=new THREE.Mesh(mergeGeometries(folds),cloth);
    noren.rotation.y=-s*Math.PI/2;noren.position.set(s*4.31,0,10);
    noren.receiveShadow=true;root.add(noren);folds.forEach(g=>g.dispose());
    b.box(.085,.105,3.37,0x442725,s*4.33,2.43,10);
    const post=s*4.35;
    b.box(.92,.082,.1,0x442421,s*4.51,3.92,7.46);
    b.box(.62,1.48,.18,0x492524,post,2.43,7.46);
    const plaque=paint(256,c=>{
      c.fillStyle=s>0?'#8a3923':'#41353a';c.fillRect(0,0,256,256);
      c.strokeStyle='#daa66d';c.lineWidth=5;c.strokeRect(6,6,244,244);
      c.textAlign='center';c.font='bold 56px "Hiragino Mincho ProN",serif';c.fillStyle='#ffe0ac';
      [...(s>0?'茶房花':'桜食堂')].forEach((letter,i)=>{
        c.save();c.translate(128,70+77*i);c.scale(2.1,1);c.fillText(letter,0,0);c.restore();
      });
    });
    const board=new THREE.Mesh(new THREE.PlaneGeometry(.57,1.42),new THREE.MeshLambertMaterial({map:plaque}));
    board.position.set(post,3.17,7.556);root.add(board);
    for(const z of [7.86,12.14]){
      const x=s*4.51;
      b.box(.32,.64,.33,0xffd482,x,1.65,z);
      for(const y of [1.59,2.28])b.box(.42,.072,.41,0x3a2526,x,y,z);
      for(const i of [-1,1])for(const j of [-1,1])b.box(.03,.66,.03,0x402526,x+.155*i,1.64,z+.157*j);
    }
  }
  // Warm shelter shadows on the stone continue onto the edge of the street.
  const occlusion=paint(256,c=>{
    const shade=c.createRadialGradient(128,128,2,128,128,128);
    shade.addColorStop(0,'#201327ac');shade.addColorStop(.55,'#31193256');shade.addColorStop(1,'#28142800');
    c.fillStyle=shade;c.fillRect(0,0,256,256);
  });
  const stains:THREE.BufferGeometry[]=[];
  for(const s of [-1,1]){
    for(const [x,z,w,d] of [[5.5,10,4.2,10],[5.45,-7,4,10],[4.3,7.3,1.8,1.6],[3.82,2.57,1.3,1.4],[4.25,12.4,1.8,1.6]]){
      const patch=new THREE.PlaneGeometry(w,d);
      patch.rotateX(-Math.PI/2);patch.translate(s*x,-.045,z===2.57?z*s:z);stains.push(patch);
    }
  }
  root.add(new THREE.Mesh(mergeGeometries(stains),new THREE.MeshBasicMaterial({map:occlusion,depthWrite:false,transparent:true})));
  stains.forEach(g=>g.dispose());
  // Worn asphalt, patched seams and soft contact at the kerbs.
  const asphalt=paint(512,c=>{
    c.fillStyle='#817777';c.fillRect(0,0,512,512);
    for(let i=0;i<65000;i++){
      c.fillStyle=rand()>.48?'#fff4e02b':'#21182238';c.fillRect(rand()*512,rand()*512,1.4,1.4);
    }
    for(let j=0;j<6;j++){
      c.beginPath();let x=rand()*512,y=rand()*512;c.moveTo(x,y);
      for(let i=0;i<20;i++){x+=rand()*12-3;y+=rand()*11-5;c.lineTo(x,y)}
      c.strokeStyle='#4c43464a';c.stroke();
    }
    for(let i=0;i<440;i++){
      const x=rand()*126,y=rand()*512;
      c.fillStyle='rgba(44,33,57,.09)';
      c.beginPath();c.ellipse(x,y,rand()*20,rand()*10,-.49,0,Math.PI*2);c.fill();
    }
    const g=c.createLinearGradient(0,0,512,0);
    g.addColorStop(0,'#271c2477');g.addColorStop(.19,'#46344300');g.addColorStop(.81,'#46344300');g.addColorStop(1,'#271c2477');
    c.fillStyle=g;c.fillRect(0,0,512,512);
  });
  asphalt.wrapT=THREE.RepeatWrapping;asphalt.repeat.y=5;
  const lane=new THREE.Mesh(new THREE.PlaneGeometry(7,32),new THREE.MeshLambertMaterial({map:asphalt}));
  lane.rotation.x=-Math.PI/2;lane.position.y=-.079;lane.receiveShadow=true;root.add(lane);
}
// Analytical eave shade, wood grain and reflected sky on the shop glazing.
// Use local metre coordinates so the material stays fixed as the camera turns.
export function facadeFinish(){
  const material=new THREE.MeshLambertMaterial({vertexColors:true});
  const noise=paint(256,c=>{
    const pixels=c.createImageData(256,256);
    let state=324;
    for(let i=0;i<pixels.data.length;i+=4){
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      const v=state>>>24;
      pixels.data.set([v,v,v,255],i);
    }
    c.putImageData(pixels,0,0);
  });
  noise.colorSpace=THREE.NoColorSpace;
  noise.wrapS=noise.wrapT=THREE.RepeatWrapping;
  material.onBeforeCompile=shader=>{
    shader.uniforms.grainField={value:noise};
    shader.vertexShader='varying vec3 place;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nplace=position;');
    shader.fragmentShader='varying vec3 place; uniform sampler2D grainField;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 wallUv=vec2(place.x+place.z,place.y);
      vec2 grainUv=mix(wallUv,place.xz,step(.72,abs(normalize(vNormal).y)));
      float mottled=texture2D(grainField,grainUv*.137).r-.5;
      float patina=texture2D(grainField,grainUv*.013).r-.5;
      float weather=texture2D(grainField,grainUv*vec2(.15,.009)).r-.5;
      float timber=step(diffuseColor.b*2.,diffuseColor.r);
      diffuseColor.rgb*=1.+mottled*.19+patina*.14+timber*weather*.29;
      float wall=smoothstep(4.,5.15,abs(place.x))*(1.-smoothstep(12.,15.,abs(place.x)));
      float edgeShade=1.-smoothstep(.0,1.05,place.y);
      float canopy=exp(-abs(place.y-2.39)*2.8)+exp(-abs(place.y-5.03)*3.);
      diffuseColor.rgb*=1.-wall*(.28*edgeShade+.29*canopy);
      // Ground bounce under the warm shop eaves.
      float pool=exp(-.62*abs(abs(place.x)-4.7)-.49*abs(place.z-9.)-.55*abs(place.y-1.7));
      diffuseColor.rgb+=vec3(.24,.092,.034)*pool;
      bool pane=diffuseColor.b>diffuseColor.r*1.35 && place.y>.25 && wall>.22;
      if(pane){
        float horizon=smoothstep(.12,.95,fract(place.y*.42+.05));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.126,.186,.255),horizon*.55);
        vec3 incident=normalize(vViewPosition);
        float band=smoothstep(.6,.97,sin(wallUv.x*.92+place.y*.7-incident.x*2.));
        diffuseColor.rgb+=vec3(.23,.126,.09)*band;
        diffuseColor.rgb+=vec3(.05,.071,.11)*pow(1.-abs(dot(incident,normalize(vNormal))),2.);
      }
      if(place.y<.19 && abs(place.z)<2.1){
        float sunlight=1.-smoothstep(.4,4.8,abs(place.x-.3));
        diffuseColor.rgb*=vec3(1.34,1.17,1.09)*(.92+.34*sunlight);
      }
    `);
  };
  return material;
}
