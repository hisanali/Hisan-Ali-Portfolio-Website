// Streamed last: flat stand-ins for the rest of the airport. Neighbouring gates, the terminal run,
// the taxilane, the sea to the north and the Jibal Al Sahab range to the south.
import { Batch, G } from './batch.js';
import { DATA as D, materials, aircraft } from './world.js';

export function build(scene) {
  const S = D.stand, b = new Batch(), p = new Batch(), none = [];
  b.box(-1400, -0.5, -1500, 1400, -0.31, S.facadeZ, G.concrete).box(-3000, -0.6, -2300, 3000, -0.5, -1500, G.sea).box(-3000, -0.6, -1500, 3000, -0.51, 1900, G.sand);
  b.box(-1000, -0.31, -458, 1000, -0.3, -392, G.asphalt); p.line(-1000, S.taxilaneZ, S.detail.x[0], S.taxilaneZ, 0.18, G.yellow, -0.28).line(S.detail.x[1], S.taxilaneZ, 1000, S.taxilaneZ, 0.18, G.yellow, -0.28);
  b.box(-2000, -0.31, -1180, 2000, -0.29, -1120, G.asphalt);
  b.box(-420, 0, S.facadeZ, S.detail.x[0], 15.9, -250, G.wall).box(S.detail.x[1], 0, S.facadeZ, 420, 15.9, -250, G.wall).box(S.detail.x[0], 15.9, -306, S.detail.x[1], 22, -250, G.roof).box(-60, 0, -850, 60, 12, -430, G.wall);
  for (const gate of D.neighbours) aircraft(b, none, gate.nose[0], gate.nose[1]);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) { const x = -2900 + i * 128 + rnd() * 60, z = 1250 + rnd() * 500, w = 260 + rnd() * 320, h = 180 + rnd() * 420;
    b.prism([[x - w, z + w], [x + w, z + w], [x + w * 0.5, z - w], [x - w * 0.6, z - w]], 0, h * 0.45, G.rock).prism([[x - w * 0.55, z + w * 0.6], [x + w * 0.5, z + w * 0.6], [x + w * 0.2, z - w * 0.5], [x - w * 0.3, z - w * 0.5]], h * 0.45, h, 0x8a7459); }
  scene.add(b.mesh(materials.solid, { shadow: false }), p.mesh(materials.paint, { shadow: false }));
  return { triangles: b.triangles + p.triangles };
}
