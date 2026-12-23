// Final pass: tidewire/assets/stage/*.glb (Blender exports) -> tidewire/assets/models/*.glb (meshopt + webp).
// Usage: NODE_PATH=<node_modules with @gltf-transform/{core,extensions,functions}, meshoptimizer, sharp> node tidewire/tools/compress.mjs
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, meshopt, textureCompress, resample } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets');
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
fs.mkdirSync(path.join(root, 'models'), { recursive: true });
let total = 0;
for (const f of fs.readdirSync(path.join(root, 'stage')).filter((n) => n.endsWith('.glb')).sort()) {
  const doc = await io.read(path.join(root, 'stage', f));
  if (f.includes('_lod')) { // LODs reuse the full model's material at runtime
    for (const m of doc.getRoot().listMaterials()) { m.setBaseColorTexture(null); m.setNormalTexture(null); m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null); }
  }
  const big = f.startsWith('b_') ? 1024 : f.startsWith('ch_') ? 1024 : 1024;
  await doc.transform(dedup(), prune(), resample(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [big, big], slots: /baseColor/, quality: 80 }),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], slots: /^(?!baseColor)/, quality: 75 }),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  const out = path.join(root, 'models', f);
  await io.write(out, doc);
  total += fs.statSync(out).size;
}
console.log('models written:', (total / 1048576).toFixed(1) + ' MB');
