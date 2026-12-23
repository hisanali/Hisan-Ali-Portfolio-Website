import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { nightIntensity } from './night';

const paint = 0x2d9187,
  steel = 0xaeb8b6,
  tyre = 0x27313a;
export const WHEEL_HEIGHT = 0.302;
export const AXLES = [-0.45, 0.49] as const;
export const SADDLE_LIFT = 0.18;
export const STEER_Z = 0.38;

// Both lenses sit just outside their housings. The headlamp swivels with the fork.
export const FRONT_LAMP = { y: .84, z: .566 };
export const REAR_LAMP = { y: .628, z: -.679 };
export const bicycleLens = new THREE.MeshLambertMaterial({ vertexColors: true });
bicycleLens.onBeforeCompile = shader => {
  shader.uniforms.uLampNight = nightIntensity;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float brakeGlow; varying vec2 vBrakeLens;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBrakeLens = vec2(brakeGlow, position.x);');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform float uLampNight; varying vec2 vBrakeLens;')
    .replace('#include <opaque_fragment>', `
      outgoingLight += diffuseColor.rgb * 1.7 * uLampNight;
      float core = 1.0 - smoothstep(0.15, 0.9, abs(vBrakeLens.y));
      outgoingLight += vBrakeLens.x * (vec3(1.45, 0.035, 0.025) + core * vec3(0.75, 0.16, 0.11));
      #include <opaque_fragment>`);
};

// There are at most six riders in a room. The road and both pavements share this list.
const beams = { value: Array.from({length: 6}, () => new THREE.Vector4()) };
const beamCount = { value: 0 };

export function beginBicycleLights() { beamCount.value = 0; }

export function aimBicycleLight(lens: THREE.Matrix4) {
  if (nightIntensity.value <= 0 || beamCount.value >= beams.value.length) return;
  const m = lens.elements;
  const length = Math.hypot(m[8], m[10]);
  beams.value[beamCount.value++].set(m[12], m[14], m[8] / length, m[10] / length);
}

/** Add a feathered headlamp footprint to the surface itself, preserving its texture and elevation. */
export function lightBicycleRoute(material: THREE.MeshLambertMaterial) {
  material.onBeforeCompile = (shader, renderer) => {
    MAT.solid.onBeforeCompile(shader, renderer);
    shader.uniforms.uBikeBeams = beams;
    shader.uniforms.uBikeCount = beamCount;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec4 uBikeBeams[${beams.value.length}];
        uniform int uBikeCount;`)
      .replace('#include <opaque_fragment>', `
        if (uBikeCount > 0 && vSnowW.y < 0.20 && vSnowW.z >= 0.0 && vSnowW.z < 15.6) {
          for (int i = 0; i < ${beams.value.length}; ++i) {
            if (i >= uBikeCount) break;
            vec4 beam = uBikeBeams[i];
            vec2 delta = vSnowW.xz - beam.xy;
            float ahead = dot(delta, beam.zw);
            if (ahead <= 0.0 || ahead >= 4.5) continue;
            float across = abs(dot(delta, vec2(beam.w, -beam.z)));
            float width = 0.13 + 0.29 * ahead;
            float feather = 1.0 - smoothstep(0.05 * width, width, across);
            float falloff = smoothstep(0.06, 0.85, ahead) * (1.0 - smoothstep(1.0, 4.5, ahead));
            outgoingLight += diffuseColor.rgb * vec3(1.45, 1.20, 0.85) * feather * falloff * uNightSpill;
          }
        }
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => 'snow-street-and-bicycle-lights';
}

function tube(b: Builder, from: number[], to: number[], radius: number, color: number) {
  const start = new THREE.Vector3(...from),
    end = new THREE.Vector3(...to);
  const axis = end.clone().sub(start);
  const geo = new THREE.CylinderGeometry(radius, radius, axis.length(), 8);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize()));
  start.lerp(end, 0.5);
  b.custom(geo, color, start.x, start.y, start.z);
}

export function bicycleFrame(b: Builder) {
  const hub = [0, 0.34, 0.075],
    saddle = [0, 0.665, -0.06],
    stem = [0, 0.73, STEER_Z];
  tube(b, hub, saddle, 0.029, paint);
  tube(b, hub, stem, 0.032, paint);
  tube(b, saddle, stem, 0.024, paint);
  for (const side of [-1, 1]) {
    const rear = [side * 0.055, WHEEL_HEIGHT, AXLES[0]];
    tube(b, hub, rear, 0.018, paint);
    tube(b, saddle, rear, 0.017, paint);
  }
  tube(b, saddle, [0, 0.735, -0.09], 0.02, steel);
  b.box(0.19, 0.054, 0.25, tyre, 0, 0.715, -0.08, { r: 0.025 });
  b.box(0.22, 0.027, 0.4, steel, 0, 0.618, -0.43, { r: 0.009 });
  for (const side of [-1, 1]) tube(b, [side * 0.07, 0.31, -0.45], [side * 0.09, 0.61, -0.55], 0.011, steel);
  b.box(0.29, 0.024, 0.22, steel, 0, 0.915, 0.50, { r: 0.008 });
  for (const side of [-1, 1]) tube(b, [side*0.05, 0.60, 0.43], [side*0.12, 0.915, 0.54], 0.012, steel);
  // Reflector housing on the rear edge of the rack, below the passenger cushion.
  b.box(.214, .083, .069, tyre, 0, REAR_LAMP.y - .042, REAR_LAMP.z + .036, { r: .014 });
  b.box(0.26, 0.062, 0.37, 0x53453a, 0, 0.646, -0.47, { r: 0.028 });
  tube(b, [-0.215, 0.26, -0.33], [0.215, 0.26, -0.33], 0.024, steel);
  b.cyl(0.091, 0.091, 0.035, steel, 0.05, 0.3225, 0.075, { rz: Math.PI / 2, seg: 12 });
}

export const HANDLE={x:.244,y:1.01,z:.442,length:.096};

/** The fork and grips turn together around the head tube. */
export function bicycleFork(b: Builder) {
  const stem = [0, 0.73, STEER_Z];
  for (const side of [-1, 1]) tube(b, stem, [side * 0.051, WHEEL_HEIGHT, AXLES[1]], 0.021, paint);
  tube(b, [0, .82, .369], [0, FRONT_LAMP.y, .49], .019, steel);
  tube(b, [0, FRONT_LAMP.y, .47], [0, FRONT_LAMP.y, FRONT_LAMP.z], .076, tyre);
  const {x,y,z,length}=HANDLE;
  tube(b, stem, [0,y,z], .022, steel);
  tube(b, [-x,y,z], [x,y,z], .017, steel);
  for(const side of [-1,1])tube(b,[side*x,y,z],[side*x,y,z-length],.025,tyre);
}

export function bicycleWheel(b: Builder) {
  b.torus(0.279, 0.023, tyre, 0, 0, 0, { ry: Math.PI / 2, seg: 24, rings: 6 });
  b.torus(0.25, 0.01, steel, 0, 0, 0, { ry: Math.PI / 2, seg: 20, rings: 4 });
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 6,
      y = Math.cos(a) * 0.247,
      z = Math.sin(a) * 0.247;
    tube(b, [0, -y, -z], [0, y, z], 0.006, steel);
  }
}

export function bicycleCrank(b: Builder) {
  for (const side of [-1, 1]) {
    const z = -side * 0.1;
    tube(b, [side * 0.085, 0, 0], [side * 0.085, 0, z], 0.012, steel);
    b.box(0.085, 0.022, 0.061, tyre, side * 0.12, -0.011, z, { r: 0.009 });
  }
}
