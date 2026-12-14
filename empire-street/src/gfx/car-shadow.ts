import * as THREE from 'three';

// A car can travel half a metre between mobile sun-shadow updates. Draw its ground
// shadow with the car itself, projecting the body and the roof in the sun's direction.
const ground = new THREE.PlaneGeometry(4.3, 5.9, 8, 14).rotateX(-Math.PI / 2);
const material = new THREE.ShaderMaterial({
  uniforms: { fogRange: {value:new THREE.Vector2(30,65)}, sunOffset: { value: new THREE.Vector2() }, daylight: { value: 1 } },
  transparent: true, depthWrite: false,
  vertexShader: `
    uniform vec2 sunOffset;
    varying vec2 localXZ, projectionOffset;
    float roadHeight(float z) {
      return -0.12 * max(smoothstep(3.3, 3.6, z), 1.0 - smoothstep(-13.6, -13.3, z));
    }
    void main() {
      vec4 world = modelMatrix * vec4(position, 1.0);
      localXZ = position.xz;
      projectionOffset = vec2(dot(modelMatrix[0].xz, sunOffset), dot(modelMatrix[2].xz, sunOffset));
      // Sample the kerb per vertex, so the leading tyres can be on the ramp while
      // the rear ones are still on the road. The home driveway has its own elevation.
      if (modelMatrix[3].y < 0.001) world.y = roadHeight(world.z);
      world.y += 0.027;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: `
    uniform float daylight;
    uniform vec2 fogRange;
    varying vec2 localXZ, projectionOffset;
    float footprint(vec2 point, vec2 halfSize, float corner, float blur) {
      vec2 q = abs(point) - halfSize + corner;
      float distanceToEdge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
      return 1.0 - smoothstep(-blur, blur, distanceToEdge);
    }
    void main() {
      float body = footprint(localXZ - 0.56 * projectionOffset, vec2(0.87, 1.80), 0.22, 0.15);
      float roof = footprint(localXZ - 1.30 * projectionOffset + vec2(0.0, 0.20), vec2(0.62, 1.04), 0.20, 0.21);
      float under = footprint(localXZ, vec2(0.85, 1.67), 0.34, 0.24);
      vec2 wheel = abs(localXZ + vec2(0.0, 0.015)) - vec2(0.82, 1.155);
      float tyres = 1.0 - smoothstep(0.55, 1.65, length(wheel / vec2(0.15, 0.22)));
      float contact = max(0.30 * under, 0.53 * tyres);
      float alpha = contact + (1.0 - contact) * daylight * 0.34 * max(body, roof);
      alpha *= 1.0 - smoothstep(fogRange.x, fogRange.y, 1.0 / gl_FragCoord.w);
      if (alpha < 0.005) discard;
      gl_FragColor = vec4(0.012, 0.015, 0.021, alpha);
      #include <colorspace_fragment>
    }`,
});

export function setCarShadowLight(direction: THREE.Vector3, intensity: number, fog:THREE.Fog) {
  material.uniforms.fogRange.value.set(fog.near, fog.far);
  material.uniforms.sunOffset.value.set(direction.x / -direction.y, direction.z / -direction.y);
  material.uniforms.daylight.value = THREE.MathUtils.smoothstep(intensity, 0.40, 1.95);
}

export function carGroundShadow() {
  const shadow = new THREE.Mesh(ground, material);
  shadow.name = 'car-ground-shadow';
  shadow.renderOrder = -1;
  return shadow;
}
