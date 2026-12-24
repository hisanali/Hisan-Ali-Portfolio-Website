// Quality tiers, decided once from the device. Shared by the renderer and the materials.
const has = typeof window !== 'undefined';
export const params = new URLSearchParams(has ? location.search : '');
export const coarse = has && matchMedia('(pointer: coarse)').matches;
const cores = has && navigator.hardwareConcurrency || 4, mem = has && navigator.deviceMemory || 4;
// post: 0 none, 1 bloom and film grade, 2 adds ambient occlusion (soft contact shading where things meet)
export const TIERS = { low: { ratio: 1.25, shadow: 1024, aa: false, far: 2600, post: 0 }, medium: { ratio: 1.5, shadow: 2048, aa: true, far: 4200, post: 1 }, high: { ratio: 2, shadow: 4096, aa: true, far: 6000, post: 2 } };
const small = has && Math.min(screen.width, screen.height) < 600; // phones; tablets get the medium tier
export const startTier = TIERS[params.get('q')] ? params.get('q') : (coarse ? small : cores <= 4 || mem <= 4) ? 'low' : !coarse && cores >= 8 && mem >= 8 ? 'high' : 'medium';
// The low tier uses simple diffuse shading with no reflections. Medium and high use physically based materials.
export const LOW = startTier === 'low';
