import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, weld, simplify, textureCompress, meshopt, prune, join, flatten } from '@gltf-transform/functions';
import { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
await MeshoptSimplifier.ready; await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const [, , src, dst, targetS, texS, texS2] = process.argv;
const doc = await io.read(src);
const tris = () => { let n = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) n += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3; return n; };
const t0 = tris(), target = +targetS;
await doc.transform(dedup(), weld());
if (t0 > target * 1.1) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: target / t0, error: 0.02, lockBorder: false }));
// drop occlusion / emissive to save bytes
for (const m of doc.getRoot().listMaterials()) { m.setOcclusionTexture(null); }
await doc.transform(prune(),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [+texS, +texS], slots: /baseColor/, quality: 82 }),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [+texS2, +texS2], slots: /^(?!baseColor)/, quality: 78 }),
  ...(process.argv[7] === 'meshopt' ? [meshopt({ encoder: MeshoptEncoder, level: 'medium' })] : []));
await io.write(dst, doc);
console.log(src.split('/').pop(), t0, '->', tris(), (fs.statSync(dst).size / 1024 | 0) + 'KB');
