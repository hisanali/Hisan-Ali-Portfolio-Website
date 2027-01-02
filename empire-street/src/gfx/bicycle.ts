import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { nightIntensity } from './night';

const paint = 0x178c88,
  steel = 0xaeb8b6,
  tyre = 0x27313a;
export const WHEEL_HEIGHT = 0.302;
export const AXLES = [-0.45, 0.49] as const;
export const SADDLE_LIFT = 0.415;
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

const brass=0xe7ac56, hide=0x8f4629, iron=0x303639;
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
  // A tall post, so that a grown-up rides with an almost straight leg, and a sprung leather saddle with a narrow nose.
  tube(b, saddle, [0, 0.825, -0.1], 0.019, steel);
  for (const side of [-1, 1]) tube(b, [side * 0.052, 0.782, -0.15], [side * 0.06, 0.832, -0.16], 0.019, iron);
  b.box(0.2, 0.05, 0.15, hide, 0, 0.822, -0.148, { r: 0.024 });
  b.box(0.082, 0.042, 0.2, hide, 0, 0.827, -0.022, { r: 0.02 });
  b.box(0.22, 0.027, 0.4, steel, 0, 0.618, -0.43, { r: 0.009 });
  for (const side of [-1, 1]) tube(b, [side * 0.07, 0.31, -0.45], [side * 0.09, 0.61, -0.55], 0.011, steel);
  // Slatted ash carrier with a brass lip and two leather tie-downs.
  for(let i=-2;i<=2;i++)b.box(.054,.021,.226,0xc68a53,i*.058,.915,.50,{r:.005});
  for(const side of [-1,1]){
    b.box(.022,.012,.23,hide,side*.093,.935,.50,{r:.004});
    tube(b,[side*.143,.93,.4],[side*.143,.93,.61],.01,brass);
  }
  tube(b,[-.144,.93,.61],[.144,.93,.61],.01,brass);
  for (const side of [-1, 1]) tube(b, [side*0.05, 0.60, 0.43], [side*0.12, 0.915, 0.54], 0.012, steel);
  // Reflector housing on the rear edge of the rack, below the passenger cushion.
  b.box(.214, .083, .069, tyre, 0, REAR_LAMP.y - .042, REAR_LAMP.z + .036, { r: .014 });
  b.box(0.26, 0.062, 0.37, 0x53453a, 0, 0.646, -0.47, { r: 0.028 });
  // Two tangent runs around the drive and freewheel, clear of the stays.
  const x=.07;
  for(const sign of [-1,1]){
    const a=[x,.34+sign*.089,.075], d=[x,WHEEL_HEIGHT+sign*.041,AXLES[0]];
    tube(b,a,d,.008,iron);
    for(let i=0;i<22;i++){
      const t=i/22;
      tube(b,[x-.009,a[1]+t*(d[1]-a[1]),a[2]+t*(d[2]-a[2])],
        [x+.009,a[1]+t*(d[1]-a[1]),a[2]+t*(d[2]-a[2])],.004,brass);
    }
    tube(b,[sign*.053,.302,-.45],[sign*.092,.302,-.45],.024,brass);
    tube(b,[sign*.08,.62,-.58],[sign*.08,.62,-.28],.009,brass);
    tube(b,[sign*.076,.314,-.45],[sign*.078,.59,-.33],.008,steel);
  }
  b.torus(.041,.009,iron,x,WHEEL_HEIGHT,AXLES[0],{ry:Math.PI/2,seg:20,rings:5});
  tube(b,[x-.012,WHEEL_HEIGHT,-.45],[x+.006,WHEEL_HEIGHT,-.45],.036,steel);
  b.box(.249,.014,.353,hide,0,.704,-.47,{r:.006});
  for(let i=0;i<5;i++)b.box(.243,.009,.009,0xb86c40,0,.716,-.59+i*.061,{r:.004});
  tube(b,[0,.69,-.05],[0,.69,.08],.028,brass);
  tube(b,[0,.343,.073],[0,.391,.11],.035,brass);
  tube(b,[0,.686,.345],stem,.034,brass);
  // Rolled enamel rear mudguard
  for(let i=0;i<16;i++){
    const edge=(j:number)=>[0,.302+.321*Math.cos(-1.35+j*.126),-.45+.321*Math.sin(-1.35+j*.126)];
    for(const side of [-1,1])tube(b,[side*.017,...edge(i).slice(1)],[side*.017,...edge(i+1).slice(1)],.019,paint);
  }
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
  for(const side of [-1,1])tube(b,[side*x,y,z],[side*x,y,z-length],.025,hide);
  for(const side of [-1,1]) {
    tube(b,[side*x,y,z],[side*x,y,z-.013],.027,brass);
    tube(b,[side*.051,.302,.49],[side*.075,.302,.49],.021,brass);
    tube(b,[side*.18,y,z],[side*.196,y-.049,z-.076],.008,steel);
  }
  const guard=(i:number)=>[0,.302+.325*Math.cos(i*.1),.49+.325*Math.sin(i*.1)];
  for(let i=-11;i<6;i++)
    for(const side of [-1,1])tube(b,[side*.017,...guard(i).slice(1)],[side*.017,...guard(i+1).slice(1)],.019,paint);
  for(const side of [-1,1]){
    const cable=new THREE.QuadraticBezierCurve3(new THREE.Vector3(side*.18,y-.03,z),
      new THREE.Vector3(side*.23,.77,.68),new THREE.Vector3(side*.031,.707,.39));
    b.custom(new THREE.TubeGeometry(cable,10,.005,4,false),iron,0,0,0);
  }
  b.sphere(.036,brass,.145,1.035,.437,{seg:10});
  tube(b,[0,.84,.527],[0,.84,.552],.079,brass);
}

export function bicycleWheel(b: Builder) {
  b.torus(0.279, 0.023, tyre, 0, 0, 0, { ry: Math.PI / 2, seg: 24, rings: 6 });
  b.torus(.265,.009,0xe9cd98,0,0,0,{ry:Math.PI/2,seg:32,rings:6});
  tube(b,[-.05,0,0],[.05,0,0],.029,steel);
  b.torus(0.25, 0.01, steel, 0, 0, 0, { ry: Math.PI / 2, seg: 20, rings: 4 });
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 10,
      y = Math.cos(a) * 0.247,
      z = Math.sin(a) * 0.247;
    tube(b, [0, -y, -z], [0, y, z], 0.004, steel);
  }
}

export function bicycleCrank(b: Builder) {
  tube(b,[-.086,0,0],[.086,0,0],.022,steel);
  b.torus(.089,.009,iron,.07,0,0,{ry:Math.PI/2,seg:28,rings:6});
  b.torus(.079,.009,brass,.07,0,0,{ry:Math.PI/2,seg:24,rings:6});
  for(let i=0;i<5;i++){
    const a=i*Math.PI*.4;
    tube(b,[.07,0,0],[.07,.079*Math.cos(a),.079*Math.sin(a)],.009,steel);
  }
  for (const side of [-1, 1]) {
    const z = -side * 0.1;
    tube(b, [side * 0.085, 0, 0], [side * 0.085, 0, z], 0.012, steel);
    tube(b,[side*.085,0,z],[side*.12,0,z],.009,steel);
  }
}
