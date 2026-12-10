import * as THREE from 'three';
import { lightBicycleRoute } from './bicycle';

type Point = [number, number];
const CELL = 0.30;
const CELLS = 8;
let stone: THREE.CanvasTexture | undefined;

/** A repeat of 2:1 pavers. The horizontal heads interlock with the vertical ones. */
function stoneTile() {
  if (stone) return stone;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ad9983';
  ctx.fillRect(0, 0, 256, 256);
  const unit = canvas.width / CELLS;
  const colors = ['#d8ba99', '#dfc7aa', '#d5b898', '#e2c8ab', '#d7b293', '#dac1a3', '#e3cdb1'];
  // Draw across the repeat boundary so a paver wraps without an extra mortar seam.
  for (let z = -1; z < CELLS; z++) for (let x = -1; x < CELLS; x++) {
    const band = (x + z + 4) % 4;
    if (band !== 0 && band !== 2) continue;
    const col = (x + CELLS) % CELLS, row = (z + CELLS) % CELLS;
    const w = (band === 0 ? 2 : 1) * unit, h = (band === 0 ? 1 : 2) * unit;
    const left = x * unit + 1, top = z * unit + 1;
    ctx.fillStyle = colors[(col * 13 + row * 7 + col * row) % colors.length];
    ctx.fillRect(left, top, w - 2, h - 2);
    ctx.fillStyle = 'rgba(255,246,218,.38)';
    ctx.fillRect(left + 1, top, w - 4, 1.4);
    ctx.fillRect(left, top + 1, 1.4, h - 4);
    ctx.fillStyle = 'rgba(115,81,59,.16)';
    ctx.fillRect(left + 1, top + h - 3.4, w - 4, 1.4);
  }
  stone = new THREE.CanvasTexture(canvas);
  stone.colorSpace = THREE.SRGBColorSpace;
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping;
  stone.anisotropy = 4;
  return stone;
}

/** One footprint per garden keeps curves, gates and overlapping junctions on the same surface. */
export class GardenPaving {
  private outlines: Point[][] = [];

  polygon(points: Point[]) {
    this.outlines.push(points);
  }

  rect(x: number, z: number, w: number, d: number) {
    this.polygon([[x-w/2,z-d/2], [x+w/2,z-d/2], [x+w/2,z+d/2], [x-w/2,z+d/2]]);
  }

  oval(x: number, z: number, w: number, d: number) {
    this.polygon(Array.from({ length: 40 }, (_, i) => {
      const a = i * Math.PI / 20;
      return [x + Math.cos(a)*w/2, z + Math.sin(a)*d/2];
    }));
  }

  ribbon(points: Point[], radius: number) {
    const left: Point[] = [], right: Point[] = [];
    points.forEach(([x,z], i) => {
      const a = points[Math.max(0, i-1)], c = points[Math.min(points.length-1, i+1)];
      const dx = c[0]-a[0], dz = c[1]-a[1], k = radius / Math.hypot(dx,dz);
      left.push([x-dz*k,z+dx*k]); right.push([x+dz*k,z-dx*k]);
    });
    this.polygon([...left, ...right.reverse()]);
  }

  mesh(y: number) {
    const points = this.outlines.flat();
    const x0 = Math.floor(Math.min(...points.map(p => p[0]))) - .25;
    const z0 = Math.floor(Math.min(...points.map(p => p[1]))) - .25;
    const w = Math.ceil(Math.max(...points.map(p => p[0])) - x0) + .25;
    const d = Math.ceil(Math.max(...points.map(p => p[1])) - z0) + .25;
    // The small mask holds only the curb outline. All surface detail comes from one shared tile.
    const scale = 16;
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(w*scale); canvas.height = Math.ceil(d*scale);
    const ctx = canvas.getContext('2d')!;
    ctx.scale(canvas.width/w, canvas.height/d);
    ctx.translate(-x0, -z0);
    ctx.fillStyle = 'white';
    for (const poly of this.outlines) {
      ctx.beginPath();
      ctx.moveTo(poly[0][0], poly[0][1]);
      for (let i=1; i<poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]);
      ctx.closePath(); ctx.fill();
    }
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    // Only exposed edges get the darker course. Branches and plazas join seamlessly.
    const stride = canvas.width, data = pixels.data;
    for (let z=3; z<canvas.height-3; z++) for (let x=3; x<stride-3; x++) {
      const i = z*stride+x, offset = i*4;
      if (!data[offset+3]) continue;
      const inside = Math.min(data[(i-3)*4+3], data[(i+3)*4+3], data[(i-stride*3)*4+3], data[(i+stride*3)*4+3],
        data[(i-2*stride-2)*4+3], data[(i+2*stride+2)*4+3], data[(i-2*stride+2)*4+3], data[(i+2*stride-2)*4+3]) / 255;
      data[offset] = 195 + 60*inside;
      data[offset+1] = 168 + 87*inside;
      data[offset+2] = 145 + 110*inside;
    }
    ctx.putImageData(pixels,0,0);
    const mask = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshLambertMaterial({map:mask, alphaTest:.47});
    lightBicycleRoute(material);
    const prepare = material.onBeforeCompile.bind(material);
    const map = stoneTile();
    material.onBeforeCompile = (shader, renderer) => {
      prepare(shader, renderer);
      shader.uniforms.gardenStone = {value:map};
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 gardenUV;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n gardenUV = mat2(.707107,.707107,-.707107,.707107) * position.xz / '+(CELL*CELLS).toFixed(1)+';');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D gardenStone; varying vec2 gardenUV;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= texture2D(gardenStone, gardenUV).rgb;');
    };
    material.customProgramCacheKey = () => 'garden-interlock-v1';
    const geo = new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2).translate(x0+w/2,y,z0+d/2);
    const mesh = new THREE.Mesh(geo,material);
    mesh.receiveShadow = true;
    mesh.name = 'Interlocking garden paving';
    return mesh;
  }
}
