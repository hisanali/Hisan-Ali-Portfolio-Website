// Tidewire — asset loading: meshopt-compressed GLB models and ground textures.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const BUILDINGS = ['apartment', 'arcade', 'bank', 'bungalow', 'cannery', 'diner', 'gas', 'hotel', 'lighthouse', 'motel', 'radio', 'records', 'shops', 'surf', 'tower'];
const CARS = ['marlin', 'sedan', 'patrol', 'wagon', 'van', 'pickup', 'convertible', 'hatch'];
export const PEOPLE = ['juno', 'tourist', 'sundress', 'suit', 'tracksuit', 'fisher', 'skater', 'officer'];
const PROPS = ['palm_a', 'palm_b', 'palm_c', 'lamp', 'signal', 'bench', 'hydrant', 'bin', 'meter', 'umbrella_a', 'umbrella_b', 'ferris', 'boat_a', 'boat_b'];
const TEX = { asphalt: 'asphalt.webp', sidewalk: 'sidewalk.webp', sand: 'sand.webp', grass: 'grass.webp', frond: 'frond.png' };

export async function loadAssets(renderer, onProgress, opts = {}) {
  const base = opts.base || 'assets/';
  const names = [];
  for (const b of BUILDINGS) names.push('b_' + b, 'b_' + b + '_lod');
  for (const c of CARS) names.push('car_' + c, 'car_' + c + '_lod');
  for (const p of (opts.people || PEOPLE)) names.push('ch_' + p);
  for (const p of PROPS) names.push('p_' + p);
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const tl = new THREE.TextureLoader();
  const A = { models: {}, tex: {} };
  const total = names.length + Object.keys(TEX).length; let done = 0;
  const tick = () => { done++; if (onProgress) onProgress(done / total); };
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const jobs = names.map((n) => loader.loadAsync(base + 'models/' + n + '.glb').then((g) => {
    g.scene.traverse((m) => {
      if (!m.isMesh) return;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      for (const mt of mats) { if (mt.map) mt.map.anisotropy = aniso; if (mt.metalness > 0.6 && !mt.metalnessMap) mt.metalness = 0.6; mt.envMapIntensity = 1; }
    });
    A.models[n] = g; tick();
  }));
  for (const k in TEX) jobs.push(tl.loadAsync(base + 'textures/' + TEX[k]).then((t) => {
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
    if (k !== 'frond') t.wrapS = t.wrapT = THREE.RepeatWrapping;
    A.tex[k] = t; tick();
  }));
  await Promise.all(jobs);
  return A;
}
