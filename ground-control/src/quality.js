// Quality tiers, decided once from the device. Shared by the renderer and the materials.
const has = typeof window !== 'undefined';
export const params = new URLSearchParams(has ? location.search : '');
export const coarse = has && matchMedia('(pointer: coarse)').matches;
const cores = has && navigator.hardwareConcurrency || 4, mem = has && navigator.deviceMemory || 4;
export const TIERS = { low: { ratio: 1, shadow: 0, aa: false, far: 2600 }, medium: { ratio: 1.5, shadow: 1024, aa: true, far: 4200 }, high: { ratio: 2, shadow: 2048, aa: true, far: 6000 } };
export const startTier = TIERS[params.get('q')] ? params.get('q') : coarse || cores <= 4 || mem <= 4 ? 'low' : cores >= 8 && mem >= 8 ? 'high' : 'medium';
// The low tier uses simple diffuse shading with no reflections. Medium and high use physically based materials.
export const LOW = startTier === 'low';
