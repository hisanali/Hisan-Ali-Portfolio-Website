// Streamed after control on the medium and high tiers: the finishing a camera gives a picture. Soft contact
// shading where things meet (high tier), a little glow around bright light, then a film grade with a faint
// vignette and grain. Tone mapping moves here from the renderer so all of it works on real light levels.
import { WebGLRenderTarget, HalfFloatType, Vector2 } from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const Grade = { uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: 0.018 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, grain; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;
  c = mix(c, c * c * (3. - 2. * c), 0.22);                                   // gentle contrast curve
  float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, 1.06);    // a touch more colour
  vec2 q = vUv - 0.5; c *= 1. - dot(q, q) * 0.38;                            // vignette
  c += (h(vUv * 917. + time) - 0.5) * grain;                                 // grain
  gl_FragColor = vec4(c, 1.); }` };

// Sun glints off gloss paint and glass can overflow the picture's number range; left alone, the glow pass smears them into black blocks.
const Clamp = { uniforms: { tDiffuse: { value: null } }, vertexShader: Grade.vertexShader,
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; c = mix(vec3(0.), clamp(c, 0., 48.), vec3(greaterThanEqual(c, vec3(0.)))); gl_FragColor = vec4(c, 1.); }' };

export function create(renderer, scene, camera, level) {
  const size = renderer.getDrawingBufferSize(new Vector2()), target = new WebGLRenderTarget(size.x, size.y, { type: HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target); composer.setPixelRatio(1); composer.addPass(new RenderPass(scene, camera)); composer.addPass(new ShaderPass(Clamp));
  let ao = null; if (level >= 2) { ao = new GTAOPass(scene, camera, size.x, size.y); ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12 }); ao.blendIntensity = 0.9; composer.addPass(ao); }
  const bloom = new UnrealBloomPass(new Vector2(size.x / 2, size.y / 2), 0.16, 0.7, 1.15); composer.addPass(bloom);
  composer.addPass(new OutputPass()); const grade = new ShaderPass(Grade); composer.addPass(grade);
  return { render(time) { grade.uniforms.time.value = time % 10; composer.render(); },
    resize() { renderer.getDrawingBufferSize(size); composer.setSize(size.x, size.y); },
    set ao(on) { if (ao) ao.enabled = on; } };
}
