// Final pass: tidewire/assets/stage/*.glb (Blender exports) -> tidewire/assets/models/*.glb (meshopt + webp).
// Usage: NODE_PATH=<node_modules with @gltf-transform/{core,extensions,functions}, meshoptimizer, sharp> node tidewire/tools/compress.mjs
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, meshopt, textureCompress, resample, weld, simplify } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets');
await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
fs.mkdirSync(path.join(root, 'models'), { recursive: true });
let total = 0;
const strip = (doc) => { for (const m of doc.getRoot().listMaterials()) { m.setBaseColorTexture(null); m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null); } };
const write = async (doc, name, keep) => {
  await doc.transform(dedup(), prune({ keepAttributes: keep }), resample(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], slots: /baseColor/, quality: 80 }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], slots: /^(?!baseColor)/, quality: 75 }),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  const out = path.join(root, 'models', name); await io.write(out, doc); total += fs.statSync(out).size;
};
for (const f of fs.readdirSync(path.join(root, 'stage')).filter((n) => n.endsWith('.glb')).sort()) {
  const src = path.join(root, 'stage', f), lod = f.includes('_lod');
  if (lod && f.startsWith('b_')) continue; // building LODs are simplified below, which keeps silhouettes and UV seams intact
  const doc = await io.read(src);
  if (lod) strip(doc); // LODs reuse the full model's material at runtime, so they need UVs but no textures
  await write(doc, f, lod || f.startsWith('p_'));
  if (f.startsWith('b_')) {
    const d2 = await io.read(src); strip(d2);
    await d2.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: 0.2, error: 0.004 }));
    await write(d2, f.replace('.glb', '_lod.glb'), true);
  }
}
console.log('models written:', (total / 1048576).toFixed(1) + ' MB');
