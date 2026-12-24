// Builds the Ground Control grey-box.  node ground-control/tools/build.mjs
// 1. Writes data/a01.json from the Phase 00 plan, so the game and the drawings share coordinates.
// 2. Bundles src/ into dist/ as one critical chunk plus streamed chunks.
import { build } from 'esbuild';
import { writeFileSync, rmSync, readdirSync, readFileSync } from 'node:fs';
import { brotliCompressSync, constants } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const plan = await import(path.join(root, '../docs/ground-control/phase-00/src/data.mjs'));
const data = { note: 'Generated from docs/ground-control/phase-00/src/data.mjs. Do not edit by hand. 1 unit = 1 m, +X east, +Z south, +Y up.',
  gate: plan.A01, aircraft: plan.ASTER, tractor: plan.TRACTOR, cart: plan.CART, stand: plan.STAND, mission: plan.MISSION, cameras: plan.CAMERAS,
  neighbours: plan.GATES.filter(g => /^A0[2-8]$/.test(g.id)) };
writeFileSync(path.join(root, 'data/a01.json'), JSON.stringify(data, null, 1) + '\n');

rmSync(path.join(root, 'dist'), { recursive: true, force: true });
await build({ entryPoints: [path.join(root, 'src/main.js')], outdir: path.join(root, 'dist'), bundle: true, splitting: true, format: 'esm', target: 'es2020', minify: true,
  entryNames: '[name]', chunkNames: '[name]-[hash]', legalComments: 'linked', logLevel: 'warning' });

const br = b => brotliCompressSync(b, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;
let raw = 0, packed = 0;
for (const f of ['index.html', ...readdirSync(path.join(root, 'dist')).filter(f => f.endsWith('.js')).map(f => 'dist/' + f)]) {
  const b = readFileSync(path.join(root, f)); raw += b.length; packed += br(b); console.log(f.padEnd(38), String(b.length).padStart(8), 'bytes', String(br(b)).padStart(8), 'brotli');
}
console.log('total'.padEnd(38), String(raw).padStart(8), 'bytes', String(packed).padStart(8), 'brotli');
