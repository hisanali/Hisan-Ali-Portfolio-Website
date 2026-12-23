// Packs the retargeted Tidewire citizens for Evermile: WebP textures, quantized geometry, no mesh compression
// (Evermile's loader has no meshopt decoder). Run after build-tidewire-citizens.py.
//   npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
//   node scripts/evermile/pack-tidewire-citizens.mjs [stageDir]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, resample, weld, simplify, quantize, textureCompress } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const stage = process.argv[2] || path.join(here, 'source', 'tidewire-characters', 'retargeted');
const out = path.join(here, '..', '..', 'evermile', 'assets', 'models');
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
for (const f of fs.readdirSync(stage).filter((n) => /^citizen-tw-.*\.glb$/.test(n)).sort()) {
  const doc = await io.read(path.join(stage, f));
  const tris = () => doc.getRoot().listMeshes().reduce((n, m) => n + m.listPrimitives().reduce((k, p) => k + (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3, 0), 0);
  const before = tris();
  const steps = [dedup(), weld()];
  if (before > 20000) steps.push(simplify({ simplifier: MeshoptSimplifier, ratio: 16000 / before, error: 0.002 }));
  steps.push(prune({ keepAttributes: false }), resample(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 82 }),
    quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12, quantizeWeight: 8 }));
  await doc.transform(...steps);
  await io.write(path.join(out, f), doc);
  console.log(f, Math.round(before), '->', Math.round(tris()), 'tris', (fs.statSync(path.join(out, f)).size / 1024).toFixed(0) + ' KB', doc.getRoot().listAnimations().map((a) => a.getName()).join(','));
}
