import * as THREE from 'three';
import { BEACH_ACCESSES, BEACH_LANE, SHORE } from '../world/beach';

const smooth = THREE.MathUtils.smoothstep;
const mix = THREE.MathUtils.lerp;
const grass = new THREE.Color(0x8fd17a), lawn = new THREE.Color(0x6fbf73);
const asphalt = new THREE.Color(0x6a7080), gravel = new THREE.Color(0xb6a68c);
const sand = new THREE.Color(0xf2e1bc), damp = new THREE.Color(0xefdab0);
const packed = new THREE.Color(0xcfb68d);
const approaches = BEACH_ACCESSES.filter(lane => lane.x !== BEACH_LANE);
export const dryBeach = { left: SHORE.left - 17, right: SHORE.right + 8, waterJoin: -21.8 };

/** One graded surface from the alley and plaza mouths down to the first row of wet sand. */
export function beachGround(alleyBack: number, alleyFront: number, plazas: {x: number, color: THREE.Color}[]) {
  const positions: number[] = [], colors: number[] = [], grain: number[] = [], indices: number[] = [];
  const sample = new THREE.Color(), beach = new THREE.Color();
  const cols = Math.ceil((dryBeach.right - dryBeach.left) / .55);
  const rows = 40;
  for (let j = 0; j <= rows; j++) {
    const z = dryBeach.waterJoin * j / rows, depth = -z;
    const taper = smooth(depth, 18.95, -dryBeach.waterJoin);
    const left = mix(dryBeach.left, SHORE.left, taper), right = mix(dryBeach.right, SHORE.right, taper);
    for (let i = 0; i <= cols; i++) {
      const x = mix(left, right, i / cols);
      const verge = smooth(x, SHORE.right - .4, SHORE.right + .4) *
        smooth(depth, 16.4, 16.7) * (1 - smooth(depth, 21.35, 21.65));
      const alley = smooth(z, alleyBack - .32, alleyBack + .32) * (1 - smooth(z, alleyFront - .32, alleyFront + .32));
      sample.copy(grass).lerp(asphalt, alley).lerp(lawn, verge);
      let y = mix(mix(-.15, -.12, alley), -.10, verge);
      // Beach grass thins at the shoulders while the hardstanding breaks down into grit.
      const side = Math.min(x - SHORE.left, SHORE.right - x);
      const undulation = .64 * Math.sin(x * .55 + depth * .43) + .38 * Math.sin(depth * 1.15);
      const shore = Math.max(taper, smooth(side + undulation, -4.6, 3.2) * smooth(depth + undulation, 10.4, 15.6));
      beach.copy(sand).lerp(damp, smooth(depth, 16.8, -dryBeach.waterJoin));
      sample.lerp(gravel, shore * (1 - shore) * 2.2).lerp(beach, shore);
      y = mix(y, -.096, shore);
      let wear = 4*shore*(1-shore);
      // Carry each square's own stone colour past its back edge before it meets the sand.
      for (const plaza of plazas) {
        const distance = Math.abs(x - plaza.x);
        const lip = (1 - smooth(distance, 6.35, 7.25)) * smooth(depth, 10, 11.9) *
          (1 - smooth(depth + undulation * .25, 12, 16.1));
        sample.lerp(plaza.color, lip);
        y = mix(y, .012, lip);
        wear = Math.max(wear, 3*lip*(1-lip));
      }
      for (const lane of approaches) {
        const flare = smooth(depth, 8, 17);
        const shoulder = Math.abs(x - lane.x) - lane.halfWidth - .52 * flare;
        const weight = (1 - smooth(shoulder, -.45, .40 + .65 * flare)) * (1 - smooth(depth, 10.5, 18.4));
        sample.lerp(packed, weight);
        y = mix(y, .045, weight);
        wear = Math.max(wear, 3*weight*(1-weight));
      }
      // Small irregular sand drifts sit over coarser grit where the surfacing changes.
      const drift = Math.sin(x*2.3+Math.sin(depth*.8))*Math.cos(depth*1.6-x*.5);
      sample.multiplyScalar(1+.052*wear*drift);
      grain.push(wear);
      positions.push(x, y, z);
      colors.push(sample.r, sample.g, sample.b);
      if (i && j) {
        const a = (j-1)*(cols+1)+i-1, b = a+1, c = a+cols+1;
        indices.push(a,b,c, b,c+1,c);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('wear', new THREE.Float32BufferAttribute(grain, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const material = new THREE.MeshLambertMaterial({vertexColors:true});
  // A tiny repeating aggregate texture mipmaps into the distance on mobile.
  const pixels = new Uint8Array(64*64*4);
  let seed = 371;
  for (let i=0; i<pixels.length; i+=4) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    pixels[i] = pixels[i+1] = pixels[i+2] = seed >>> 24;
    pixels[i+3] = 255;
  }
  const aggregate = new THREE.DataTexture(pixels,64,64);
  aggregate.wrapS = aggregate.wrapT = THREE.RepeatWrapping;
  aggregate.magFilter = THREE.LinearFilter;
  aggregate.minFilter = THREE.LinearMipmapLinearFilter;
  aggregate.generateMipmaps = aggregate.needsUpdate = true;
  material.onBeforeCompile = shader => {
    shader.uniforms.aggregate = {value:aggregate};
    const varyings = 'varying float coastWear; varying vec2 coastUV;\n';
    shader.vertexShader = 'attribute float wear;\n'+varyings+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n coastWear = wear; coastUV = position.xz * .38;');
    shader.fragmentShader = 'uniform sampler2D aggregate;\n'+varyings+shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb *= 1.0 + .21*coastWear*(texture2D(aggregate,coastUV).r-.5);');
  };
  material.customProgramCacheKey = () => 'beach-shoulder-aggregate';
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'Beach approaches and alley shoulders';
  mesh.receiveShadow = true;
  return mesh;
}
