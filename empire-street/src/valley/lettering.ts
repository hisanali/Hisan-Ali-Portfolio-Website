// Names cut from solid blocks: every letter over a shop has its own thickness, throws a shadow and
// is lit from the front after dark.

import * as THREE from 'three';
import { sans, serif } from 'virtual:shop-typefaces';
import { nightIntensity } from '../gfx/night';

export const letterMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
letterMaterial.customProgramCacheKey = () => 'valley-letters';
letterMaterial.onBeforeCompile = shader => {
  shader.uniforms.uLetterNight = nightIntensity;
  // The front of a letter is marked by the length of its normal.
  shader.vertexShader = 'varying float vFront;\n' + shader.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvFront = step(1.5, length(normal));');
  shader.fragmentShader = 'varying float vFront; uniform float uLetterNight;\n' + shader.fragmentShader
    .replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, diffuseColor.rgb, vFront * (.18 + .74 * uLetterNight));\n#include <opaque_fragment>');
};

export interface Lettering {
  /** Height of a capital, and the most the whole name may measure across. */
  high: number; wide: number; deep?: number; color: number; side?: number;
  face?: 'sans' | 'serif'; slant?: number;
  /** Radius of the arch the words follow; positive rises in the middle. */
  arch?: number;
  /** Letters stand one under another. */
  down?: boolean;
  gap?: number;
  /** What carries letters that stand clear of the wall: bars at their backs held off it by `back`, or a bar under their feet on legs `foot` long. */
  hold?: { back?: number; foot?: number };
}

/** The words, centred on x with their feet at y 0 and their backs at z 0. */
export function lettering(text: string, o: Lettering) {
  const face = o.face === 'serif' ? serif : sans, glyphs = Array.from(text, c => face[c] ?? face[c.toUpperCase()] ?? face['?']);
  const gap = o.gap ?? 5, deep = o.deep ?? 0.12, slant = o.slant ?? 0;
  const run = glyphs.reduce((n, g) => n + g.advance + gap, -gap);
  const k = o.down ? o.high / 74 : Math.min(o.high / 74, o.wide / run);
  const front = new THREE.Color(o.color), edge = new THREE.Color(o.side ?? o.color);
  if (o.side === undefined) edge.multiplyScalar(0.52);
  const pos: number[] = [], nor: number[] = [], col: number[] = [], idx: number[] = [];
  let pen = -run / 2;
  glyphs.forEach((g, n) => {
    const mid = pen + g.advance / 2, turn = o.arch ? mid * k / o.arch : 0, c = Math.cos(turn), s = Math.sin(turn);
    const place = (i: number): [number, number] => {
      const x = g.points[i * 2] + slant * g.points[i * 2 + 1], y = g.points[i * 2 + 1];
      if (o.down) return [(x - g.advance / 2) * k, y * k - n * o.high * 1.22];
      if (!o.arch) return [(pen + x) * k, y * k];
      const lx = (x - g.advance / 2) * k, r = o.arch + y * k;
      return [r * s + lx * c, r * c - lx * s - o.arch];
    };
    const base = pos.length / 3, count = g.points.length / 2;
    for (let i = 0; i < count; i++) { const [x, y] = place(i); pos.push(x, y, deep); nor.push(0, 0, 2); col.push(front.r, front.g, front.b); }
    for (const i of g.triangles) idx.push(base + i);
    let start = 0;
    for (const ring of g.rings) {
      for (let i = 0; i < ring; i++) {
        const [ax, ay] = place(start + i), [bx, by] = place(start + (i + 1) % ring), l = Math.hypot(bx - ax, by - ay) || 1, e = pos.length / 3;
        pos.push(ax, ay, deep, bx, by, deep, bx, by, 0, ax, ay, 0);
        // Outlines run clockwise, so the outside is to the left of each edge.
        for (let q = 0; q < 4; q++) { nor.push(-(by - ay) / l, (bx - ax) / l, 0); col.push(edge.r, edge.g, edge.b); }
        idx.push(e, e + 1, e + 2, e, e + 2, e + 3);
      }
      start += ring;
    }
    pen += g.advance + gap;
  });
  const geo = new THREE.BufferGeometry();
  for (const [name, data] of [['position', pos], ['normal', nor], ['color', col]] as const) geo.setAttribute(name, new THREE.Float32BufferAttribute(data, 3));
  geo.setIndex(idx);
  return { geo, width: o.down ? o.high : run * k };
}
