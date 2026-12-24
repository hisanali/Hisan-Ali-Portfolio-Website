// Streamed last: flat stand-ins for the rest of the airport. Neighbouring gates, the terminal run,
// the taxilane, the sea to the north and the Jibal Al Sahab range to the south.
import { Kit, G } from './batch.js';
import { DATA as D, materials } from './world.js';
import { aster } from './aster.js';

export function build(scene) {
  const S = D.stand, kit = new Kit(), b = kit.matte, p = kit.paint;
  b.box(-1400, -0.5, -1500, 1400, -0.31, S.facadeZ, G.concrete); kit.gloss.box(-3000, -0.6, -2300, 3000, -0.5, -1500, 0x1f6f86); b.box(-3000, -0.6, -1500, 3000, -0.51, 1900, G.sand);
  b.box(-1000, -0.31, -458, 1000, -0.3, -392, G.asphalt); p.line(-1000, S.taxilaneZ, S.detail.x[0], S.taxilaneZ, 0.18, G.yellow, -0.28).line(S.detail.x[1], S.taxilaneZ, 1000, S.taxilaneZ, 0.18, G.yellow, -0.28);
  b.box(-2000, -0.31, -1180, 2000, -0.29, -1120, G.asphalt);
  b.box(-420, 0, S.facadeZ, S.detail.x[0], 15.9, -250, G.wall).box(S.detail.x[1], 0, S.facadeZ, 420, 15.9, -250, G.wall).box(S.detail.x[0], 15.9, -306, S.detail.x[1], 22, -250, G.roof).box(-60, 0, -850, 60, 12, -430, G.wall);
  for (const gate of D.neighbours) aster(kit, null, gate.nose[0], gate.nose[1], { full: false });
  // the terminal run either side: glazing band and roof edge, so the block reads as one building
  for (const [xa, xb] of [[-420, S.detail.x[0]], [S.detail.x[1], 420]]) { kit.glass.box(xa, 6.4, S.facadeZ - 0.2, xb, 15.2, S.facadeZ - 0.1, G.glass); kit.gloss.box(xa, 15.9, S.facadeZ - 5.4, xb, 16.05, -250, G.white); b.box(xa, 15.3, S.facadeZ - 5, xb, 15.9, S.facadeZ, 0xe9e6dc); kit.metal.box(xa, 4.9, S.facadeZ - 0.2, xb, 5.25, S.facadeZ - 0.1, G.bronze); }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Jibal Al Sahab: ragged ridges, paler with height so they sit back in the haze
  for (let i = 0; i < 46; i++) { const x = -2900 + i * 128 + rnd() * 60, z = 1250 + rnd() * 500, w = 300 + rnd() * 340, h = 200 + rnd() * 460, n = 9, tw = rnd() * 6;
    const ring = (y, r, j) => Array.from({ length: n }, (_, q) => { const a = q / n * 2 * Math.PI + tw, k = r * (0.75 + 0.5 * ((Math.sin(q * 12.9898 + i * 78.233 + j * 37.7) * 43758.5453) % 1 + 1) % 1); return [x + Math.cos(a) * k * 1.5, y, z + Math.sin(a) * k]; });
    b.loft([ring(-1, w, 0), ring(h * 0.35, w * 0.66, 1), ring(h * 0.7, w * 0.34, 2), ring(h * 0.93, w * 0.12, 3), ring(h, w * 0.02, 4)], (r) => [0x8f7b62, 0x96836b, 0xa08e78, 0xab9b88, 0xb3a593][r], {}); }
  scene.add(...kit.meshes(materials, { shadow: false }));
  return { triangles: kit.triangles };
}
