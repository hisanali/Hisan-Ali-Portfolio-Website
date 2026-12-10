import * as THREE from 'three';
import { HOME } from '../config/home';

const poolClock = { value: 0 };
const wakeCount = 10; // Six room members plus four beachgoers.
const swimmers = { value: Array.from({ length: wakeCount }, () => new THREE.Vector4()) };
const poolColor = `
    vec2 p = poolUV * vec2(7.2, 4.8);
    float waves = sin(p.x * 3.7 + sin(p.y * 2.8 + poolClock * .55) + poolClock * .42)
                + sin(p.y * 3.9 - p.x * .8 - poolClock * .37);
    float caustic = 1.0 - smoothstep(.035, .22, abs(waves));
    float shelf = smoothstep(.69, .71, poolUV.x) + .55 * smoothstep(.82, .84, poolUV.x);
    diffuseColor.rgb *= .78 + .22 * shelf + .16 * caustic;
    diffuseColor.rgb += vec3(.015,.044,.035) * caustic;
`;
const surfColor = `
    float section = (wakePoint.x - 244.0) * 40.0 / 56.4;
    float shore = 24.10 - .46*sin(section*.37) - .19*cos(section*.81);
    float depth = wakePoint.y - shore;
    float side = sin(wakePoint.x*.84 + poolClock*.33) + .45*sin(wakePoint.x*1.70 - poolClock*.43);
    float runup = .25 + .25*sin(poolClock*.89 + wakePoint.x*.22) + side*.10;
    float lace = .68 + .32*sin(wakePoint.x*2.80 + poolClock*.77);
    float fringe = (1.0-smoothstep(.015,.17,abs(depth-runup)))*lace;
    float crest = (1.0-smoothstep(.035,.20,abs(depth-1.15-runup*.9-side*.09))) * (.37+.28*side);
    float swell = sin(wakePoint.y*2.1 - poolClock*1.10 + side*.52) +
                  .55*sin(wakePoint.y*3.5 - wakePoint.x*.18 - poolClock*.91);
    float glint = smoothstep(1.19,1.52,swell)*smoothstep(1.1,3.0,depth);
    diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.88,.96,.87),clamp(fringe*.67+crest*.48,0.0,.74));
    diffuseColor.rgb += vec3(.035,.076,.070)*glint;
    if (depth > .4 && depth < 5.0) {
      vec2 sand = wakePoint*vec2(1.25,1.72);
      float forks = sin(sand.x + sin(sand.y+poolClock*.32)) + .8*sin(sand.y*.98 - sand.x*.45 - poolClock*.28);
      float ripple = 1.0 - smoothstep(.025,.18,abs(forks));
      diffuseColor.rgb += vec3(.028,.042,.023)*ripple*smoothstep(.4,1.5,depth)*(1.0-smoothstep(2.7,5.0,depth));
    }
`;
const wake = `
    for (int i=0; i<${wakeCount}; i++) {
      vec4 swimmer = swimmers[i];
      if (swimmer.z <= 0.0) continue;
      vec2 offset = wakePoint - swimmer.xy;
      if (max(abs(offset.x),abs(offset.y)) > 2.0) continue;
      vec2 direction = vec2(sin(swimmer.w), -cos(swimmer.w));
      float along = dot(offset, direction);
      float across = dot(offset, vec2(-direction.y, direction.x));
      float pace = smoothstep(.5,1.0,swimmer.z);
      // The water darkens over the submerged torso. The bow ripple stretches into a trailing wake.
      float body = length(vec2(across/.22, (along+.05)/(.26+.32*pace)));
      diffuseColor.rgb *= 1.0-.20*(1.0-smoothstep(.55,1.15,body));
      float d = length(vec2(across*1.12, (along-.09*pace) * (1.0-.35*pace*step(along,0.0))));
      float crest = .5+.5*cos(16.0*d + .52*sin(across*4.0+float(i)) - poolClock*5.4);
      float arc = .22+.78*smoothstep(.18,.80,abs(across)/(d+.025));
      float ring = smoothstep(.64,.98,crest)*smoothstep(.14,.30,d)*(1.0-smoothstep(.36,1.15,d));
      float flank = abs(abs(across)-(.14-.32*along));
      float trail = (1.0-smoothstep(.018,.09,flank))*smoothstep(.04,.30,-along)*(1.0-smoothstep(.42,1.30,-along));
      diffuseColor.rgb += vec3(.09,.20,.18)*(ring*mix(1.0,arc,pace) + .48*trail*pace)*swimmer.z;
    }
`;

// Both water surfaces receive the same wake in world metres, including strokes from visiting swimmers.
export function swimWaterMaterial(sea: boolean) {
  const mat = new THREE.MeshLambertMaterial(sea ? { vertexColors: true } : { color: 0x58aaa9 });
  mat.customProgramCacheKey = () => (sea ? 'empire-beach-water' : 'empire-pool-water');
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.poolClock = poolClock;
    shader.uniforms.swimmers = swimmers;
    const varyings = 'varying vec2 wakePoint;\n' + (sea ? '' : 'varying vec2 poolUV;\n');
    shader.vertexShader =
      varyings +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n wakePoint = (modelMatrix * vec4(transformed, 1.0)).xz * vec2(1.0, -1.0);' +
          (sea ? '' : '\n poolUV = uv;'),
      );
    shader.fragmentShader =
      `uniform vec4 swimmers[${wakeCount}]; uniform float poolClock;\n` +
      varyings +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        '#include <color_fragment>\n' +
          (sea ? surfColor + '\nif (depth > -.10) {\n' + wake + '}\n' : poolColor + wake),
      );
  };
  return mat;
}

export function poolSurface() {
  const w = HOME.water;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w.x1 - w.x0, w.z1 - w.z0), swimWaterMaterial(false));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set((w.x0 + w.x1) / 2, 0.145, (w.z0 + w.z1) / 2);
  mesh.receiveShadow = true;
  mesh.name = 'home-pool-water';
  return mesh;
}
type Swimmer = { x: number; z: number; rot: number; waterPose?: string; stride: number };
export function setSwimTime(
  seconds: number,
  player: Swimmer,
  friends: readonly Swimmer[],
  bathers?: readonly Swimmer[],
) {
  poolClock.value = seconds;
  let i = 0;
  const track = (p: Swimmer) => {
    if (p.waterPose && i < swimmers.value.length)
      swimmers.value[i++].set(p.x, -p.z, 0.48 + 0.52 * p.stride, p.rot);
  };
  track(player);
  for (const friend of friends) track(friend);
  if (bathers) for (const bather of bathers) track(bather);
  while (i < swimmers.value.length) swimmers.value[i++].z = 0;
}
