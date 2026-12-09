import * as THREE from 'three';
import { sans, serif } from 'virtual:shop-typefaces';
import { nightIntensity } from './night';

export type LetterStyle = 'block' | 'slanted' | 'serif' | 'italic';

const enamel = new THREE.MeshLambertMaterial({ vertexColors: true });
enamel.onBeforeCompile = shader => {
  shader.uniforms.uLetterNight = nightIntensity;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying float vLetterFace;')
    .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvLetterFace = max(0.0, normal.z);');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vLetterFace; uniform float uLetterNight;')
    .replace('#include <opaque_fragment>', `
      outgoingLight = mix(outgoingLight, diffuseColor.rgb, vLetterFace * (0.62 + 0.32 * uLetterNight));
      #include <opaque_fragment>`);
};

/** One indexed mesh for the entire name. The letter faces and side walls share a material. */
export function raisedTitle(ctx: CanvasRenderingContext2D, text: string, x: number, baseline: number,
  room: number, fontSize: number, style: LetterStyle, ink: string, width: number, height: number) {
  const face = style === 'serif' || style === 'italic' ? serif : sans;
  const slant = style === 'slanted' || style === 'italic' ? 0.17 : 0;
  const glyphs = Array.from(text, ch => face[ch] ?? face['?']);
  const tracking = 2;
  const advance = glyphs.reduce((sum, g) => sum + g.advance + tracking, -tracking);
  const scaleX = Math.min(fontSize * 0.0074, room / (advance + slant * 100));
  const scaleY = Math.min(fontSize * 0.0074, scaleX * 1.18);
  const px = width / ctx.canvas.width, py = height / ctx.canvas.height;
  const depth = 100 * scaleY * py * 0.22;
  // The front face projects down the board from the street camera. Reserve the
  // space it occupies so the subtitle stays clear of the bottom of the letters.
  const foot = baseline - depth / py;
  const transform = ctx.getTransform();
  const front = new THREE.Color(ink);
  const metal = front.clone().lerp(new THREE.Color('#a18669'), 0.28).multiplyScalar(0.64);
  const back = metal.clone().multiplyScalar(0.48);
  const positions: number[] = [], colors: number[] = [], indices: number[] = [];
  const shadow = new Path2D();
  let pen = x - (advance + slant * 85) * scaleX / 2;
  for (const glyph of glyphs) {
    const first = positions.length / 3;
    for (let i = 0; i < glyph.points.length; i += 2) {
      const gx = glyph.points[i], gy = glyph.points[i + 1];
      const u = pen + (gx + slant * gy) * scaleX, v = foot - gy * scaleY;
      positions.push((transform.a * u + transform.c * v + transform.e - ctx.canvas.width / 2) * px,
        (ctx.canvas.height / 2 - transform.b * u - transform.d * v - transform.f) * py, depth);
      colors.push(front.r, front.g, front.b);
    }
    for (const index of glyph.triangles) indices.push(first + index);
    let start = 0;
    for (const count of glyph.rings) {
      for (let i = 0; i < count; i++) {
        const a = start + i, b = start + (i + 1) % count;
        const ax = positions[(first + a) * 3], ay = positions[(first + a) * 3 + 1];
        const bx = positions[(first + b) * 3], by = positions[(first + b) * 3 + 1];
        const edge = positions.length / 3;
        // The contours run clockwise on the outside and anticlockwise around a letter's holes.
        positions.push(ax, ay, depth, bx, by, depth, bx, by, 0, ax, ay, 0);
        colors.push(metal.r, metal.g, metal.b, metal.r, metal.g, metal.b, back.r, back.g, back.b, back.r, back.g, back.b);
        indices.push(edge, edge + 1, edge + 2, edge, edge + 2, edge + 3);
        const u = pen + (glyph.points[a * 2] + slant * glyph.points[a * 2 + 1]) * scaleX;
        const v = foot - glyph.points[a * 2 + 1] * scaleY;
        if (i === 0) shadow.moveTo(u, v); else shadow.lineTo(u, v);
      }
      shadow.closePath();
      start += count;
    }
    pen += (glyph.advance + tracking) * scaleX;
  }

  // A short contact shadow on the enamel stays visible on phones with shadow maps disabled.
  ctx.save();
  ctx.translate(1.4, 2.5);
  ctx.fillStyle = 'rgba(41, 29, 27, 0.38)';
  ctx.shadowColor = 'rgba(34, 26, 25, 0.4)'; ctx.shadowBlur = 2.3;
  ctx.fill(shadow, 'evenodd'); ctx.restore();

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  const title = new THREE.Mesh(geometry, enamel);
  title.name = 'raised-shop-name';
  return title;
}

/** Flat, centred capitals batched into small signs on fixtures. */
export function flatLetters(text: string, width: number, height: number) {
  const glyphs = Array.from(text, c => sans[c] ?? sans['?']);
  const spacing = 7;
  const advance = glyphs.reduce((sum, glyph) => sum + glyph.advance + spacing, -spacing);
  const scale = Math.min(width / advance, height / 100);
  const points: number[] = [], indices: number[] = [];
  let pen = -advance / 2;
  for (const glyph of glyphs) {
    const first = points.length / 3;
    for (let i = 0; i < glyph.points.length; i += 2)
      points.push((pen + glyph.points[i]) * scale, glyph.points[i + 1] * scale, 0);
    for (const index of glyph.triangles) indices.push(first + index);
    pen += glyph.advance + spacing;
  }
  const letters = new THREE.BufferGeometry();
  letters.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  letters.setIndex(indices); letters.computeVertexNormals();
  return letters;
}
