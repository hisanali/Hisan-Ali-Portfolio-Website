import * as THREE from 'three';
import { Builder } from './builder';
import { rng } from './decor';

/** Plant in groups by species: cream daisies along the walk, blue salvia and arching grass behind. */
export function flowerDrift(b: Builder, x: number, z: number, salvia: boolean, seed: number) {
  const random = rng(seed);
  for (let i = 0; i < 5; i++) {
    const angle = i * 2.4 + random() * 0.52, spread = 0.23 * Math.sqrt(i);
    const px = x + Math.cos(angle) * spread, pz = z + Math.sin(angle) * spread * 0.70;
    const mound = new THREE.SphereGeometry(0.24, 7, 2, 0, Math.PI * 2, 0, Math.PI / 2);
    b.custom(mound, i % 2 ? 0x688457 : 0x557954, px, 0.059, pz, { sy: 0.76 });
    const stems = 2 + (i % 3 === 0 ? 1 : 0);
    for (let j = 0; j < stems; j++) {
      const a = angle + j * 2.09;
      const tx = px + 0.13 * Math.cos(a), tz = pz + 0.13 * Math.sin(a);
      const h = (salvia ? 0.30 : 0.16) + random() * 0.18;
      b.custom(new THREE.CylinderGeometry(0.013, 0.018, h, 4, 1, true), 0x627e55, tx, 0.12 + h / 2, tz);
      const y = 0.12 + h;
      if (salvia) {
        b.lathe([[0.045, 0], [0.078, 0.06], [0.057, 0.10], [0.067, 0.14], [0.018, 0.25]],
          j % 2 ? 0x8167aa : 0xa08bc2, tx, y - 0.055, tz, { seg: 5 });
      } else {
        paperBloom(b, tx, y, tz, j % 2 ? 0xfff0c8 : 0xffe4b5, .1, a);
      }
    }
  }
}

export function grasses(b: Builder, x: number, z: number, seed: number) {
  const random = rng(seed);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, h = 0.34 + 0.52 * random(), reach = 0.17 + 0.24 * random();
    // A folded leaf reads from either camera angle and needs a handful of triangles.
    const blade = new THREE.BufferGeometry();
    blade.setAttribute('position', new THREE.Float32BufferAttribute([
      0,0,-0.035, 0,0,0.035, reach*0.42,h*0.66,-0.053,
      reach*0.28,h*0.70,0, reach*0.42,h*0.66,0.053, reach,h,0,
    ], 3));
    blade.setIndex([0,3,2, 0,1,3, 1,4,3, 2,3,5, 3,4,5, 0,2,5, 1,5,4]);
    blade.computeVertexNormals();
    b.custom(blade, [0x81945c, 0xa7ab68, 0x6e8551][i % 3], x + 0.07 * Math.cos(a), 0.055, z - 0.07 * Math.sin(a), { ry: a });
  }
}

// A cupped, folded paper corolla. Tilt the whole head, including its pollen centre.
export function paperBloom(b: Builder, x:number, y:number, z:number, color:number, r:number, turn:number) {
  const points = [0,0,0], triangles:number[] = [];
  for(let k=0;k<18;k++){
    const a=k*Math.PI/9, notch=k%3===0, radius=notch?.46:1;
    points.push(radius*Math.sin(a),notch?.08:.32+.12*Math.sin(a*2),radius*Math.cos(a));
    triangles.push(0,k+1,(k+1)%18+1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  g.setIndex(triangles);
  g.computeVertexNormals();
  b.push(x,y,z,turn,r);
  const tilt=.52+.27*Math.sin(turn*3);
  b.custom(g,color,0,0,0,{rx:tilt});
  b.sphere(.37,0xe99832,0,.13*Math.cos(tilt),.13*Math.sin(tilt),{seg:5,rings:3,sy:.7,rx:tilt});
  b.pop();
}
