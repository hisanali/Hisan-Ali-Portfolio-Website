// Interlocking pavers, shared by the street painter (world.js) and the ground shader (terrain.js).
// The painter lays these exact colours; the ground shader recognises them and, close to the eye,
// resolves the single blocks: 20 by 10 cm, herringbone, laid at 45 degrees to the grid.
export const PAVER_GREY = 'vec3(0.345, 0.335, 0.318)';
export const PAVER_RED = 'vec3(0.40, 0.225, 0.172)';
export const PAVER_BUFF = 'vec3(0.505, 0.455, 0.365)';

// Needs hash(vec2). p in metres; returns (tone of this block 0..1, distance to its edge in metres).
export const PAVER_GLSL = /* glsl */`
vec2 herringbone(vec2 p) {
  vec2 q = mat2(0.70711, -0.70711, 0.70711, 0.70711) * p * 10.0, c = floor(q), f = q - c;
  float r = mod(c.x - c.y, 4.0);
  vec2 id; float e;
  if (r < 1.5) { id = vec2(c.x - r, c.y); e = min(min(f.y, 1.0 - f.y), r < 0.5 ? f.x : 1.0 - f.x); }
  else { id = vec2(c.x, c.y - (r - 2.0)); e = min(min(f.x, 1.0 - f.x), r < 2.5 ? 1.0 - f.y : f.y); }
  return vec2(hash(id), e * 0.1);
}
bool paverTint(vec3 c) {
  return min(distance(c, ${PAVER_GREY}), min(distance(c, ${PAVER_RED}), distance(c, ${PAVER_BUFF}))) < 0.022;
}
`;
