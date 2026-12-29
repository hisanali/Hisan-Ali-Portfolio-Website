// What happens to the picture between the city and the screen. On a computer it is drawn into a smooth
// buffer first: things that touch shade each other, lamps and bright skies bloom a little, a low sun
// throws shafts past whatever stands in front of it, and polished floors get to see the room. Phones
// draw straight to the screen as before, sharp and light, and only the glow of lamps is laid on top.
// The city's own colours are graded in its materials, so both ways look the same.

import * as THREE from 'three';
import { around } from './finish';

const VERT = 'varying vec2 at; void main() { at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const LINEAR = 'vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }\nvec3 enc(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(.41667)) - .055, step(.0031308, c)); }\n';
/** Bright, and warm rather than merely white: lamps, lit windows and signs before pale walls and cloud. */
const BRIGHT = 'vec3 bright(vec3 c) { float top = max(c.r, max(c.g, c.b)), low = min(c.r, min(c.g, c.b)); float warm = clamp((top - low) / (top + .001) * 1.6 * step(c.b, c.r + .02), 0., 1.); return c * smoothstep(mix(.86, .5, warm * uNight), 1.05, top) * mix(.22, 1., max(warm, uNight)); }\n';
const pass = (uniforms: Record<string, THREE.IUniform>, body: string, more: THREE.ShaderMaterialParameters = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: 'varying vec2 at;\n' + LINEAR + body, depthTest: false, depthWrite: false, toneMapped: false, ...more });
const target = (type: THREE.TextureDataType = THREE.HalfFloatType) => { const t = new THREE.WebGLRenderTarget(1, 1, { type, depthBuffer: false }); t.texture.generateMipmaps = false; return t; };

export interface Mood { night: number; indoors: number; /** Towards the sun, and how plainly it can shine through. */ sun: THREE.Vector3; shafts: number; glow: THREE.Color; fogFar: number }

export class Film {
  /** 2 everything, 1 glow and shafts only, 0 straight to the screen. */
  level: 0 | 1 | 2;
  readonly most: 0 | 1 | 2;
  private scene?: THREE.WebGLRenderTarget; private last?: THREE.WebGLRenderTarget; private shade = [target(THREE.UnsignedByteType), target(THREE.UnsignedByteType)]; private glows = [target(), target(), target(), target()]; private rays = target(THREE.UnsignedByteType);
  private copy?: THREE.FramebufferTexture; private size = new THREE.Vector2(); private wide = 0; private high = 0;
  private quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))); private flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private full = 0; private lit = 0; private sunAt = new THREE.Vector4(); private at = new THREE.Vector3();
  private u = {
    tScene: { value: null as THREE.Texture | null }, tDepth: { value: null as THREE.Texture | null }, tFrom: { value: null as THREE.Texture | null }, tGlow: { value: null as THREE.Texture | null }, tShade: { value: null as THREE.Texture | null }, tRays: { value: null as THREE.Texture | null },
    uTexel: { value: new THREE.Vector2() }, uLens: { value: new THREE.Vector4() }, uNight: { value: 0 }, uShade: { value: 0 }, uGlow: { value: 0 }, uSun: { value: this.sunAt }, uSunColor: { value: new THREE.Color() }, uAlong: { value: new THREE.Vector2() }, uFar: { value: 100 },
  };
  private look = pass(this.u, 'uniform sampler2D tScene, tDepth; uniform vec4 uLens; void main() { float d = texture2D(tDepth, at).r; gl_FragColor = vec4(lin(texture2D(tScene, at).rgb), uLens.z * uLens.w / (uLens.w - d * (uLens.w - uLens.z))); }');
  private occlude = pass(this.u, /* glsl */`uniform sampler2D tFrom; uniform vec4 uLens; uniform vec2 uTexel; uniform float uFar;
    vec3 spot(vec2 q) { float z = texture2D(tFrom, q).a; return vec3((q * 2. - 1.) * z / uLens.xy, -z); }
    void main() { vec3 p = spot(at); float z = -p.z; if (z > uFar * .8) { gl_FragColor = vec4(1.); return; }
      // The flatter neighbour on each side tells which way the surface faces, so edges do not smear.
      vec3 a = spot(at + vec2(uTexel.x, 0.)) - p, b = p - spot(at - vec2(uTexel.x, 0.)), c = spot(at + vec2(0., uTexel.y)) - p, e = p - spot(at - vec2(0., uTexel.y));
      vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e));
      float turn = fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) * 6.2832, sum = 0.;
      vec2 reach = .62 * uLens.xy / z * .5; reach *= min(1., .16 / max(reach.x, reach.y));
      for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., w = turn + float(i) * 2.39996; vec3 v = spot(at + vec2(cos(w), sin(w)) * reach * k) - p; float d2 = dot(v, v), d = sqrt(d2) + 1e-4;
        sum += max(0., dot(v, n) / d - .09 - z * .0014) * (1. - smoothstep(.12, .85, d2)); }
      float open = 1. - clamp(sum / 12. * 2.5, 0., .8); gl_FragColor = vec4(mix(open, 1., smoothstep(.35, .8, z / uFar)), 0., 0., 1.); }`);
  private smooth = pass(this.u, /* glsl */`uniform sampler2D tFrom, tShade; uniform vec2 uAlong; void main() { float z = texture2D(tFrom, at).a, sum = 0., all = 0.;
      for (int i = -3; i <= 3; i++) { vec2 q = at + uAlong * float(i); float w = (1. - abs(float(i)) * .2) * (1. - smoothstep(.015, .06, abs(texture2D(tFrom, q).a - z) / z)) + .0001; sum += texture2D(tShade, q).r * w; all += w; } gl_FragColor = vec4(sum / all, 0., 0., 1.); }`);
  private pick = pass(this.u, 'uniform sampler2D tScene; uniform vec2 uTexel; uniform float uNight;\n' + BRIGHT + /* glsl */`void main() { vec3 sum = vec3(0.); float all = 0.;
      // Averaged so that a single sparkling dot does not flicker through the glow.
      for (int x = 0; x < 2; x++) for (int y = 0; y < 2; y++) { vec3 c = bright(lin(texture2D(tScene, at + (vec2(x, y) * 2. - 1.) * uTexel).rgb)); float w = 1. / (1. + max(c.r, max(c.g, c.b))); sum += c * w; all += w; } gl_FragColor = vec4(sum / all, 1.); }`);
  private down = pass(this.u, 'uniform sampler2D tFrom; uniform vec2 uTexel; void main() { vec3 s = texture2D(tFrom, at).rgb * 4.; for (int x = 0; x < 2; x++) for (int y = 0; y < 2; y++) s += texture2D(tFrom, at + (vec2(x, y) * 2. - 1.) * uTexel).rgb; gl_FragColor = vec4(s / 8., 1.); }');
  private up = pass(this.u, 'uniform sampler2D tFrom; uniform vec2 uTexel; void main() { vec3 s = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; s += texture2D(tFrom, at + vec2(cos(a), sin(a)) * uTexel * (i / 2 * 2 == i ? 2. : 1.4)).rgb; } gl_FragColor = vec4(s / 8. * .8, 1.); }', { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
  private beam = pass(this.u, /* glsl */`uniform sampler2D tFrom; uniform vec4 uSun; uniform float uFar; void main() { vec2 step = (uSun.xy - at) / 28.; float sum = 0.; vec2 q = at + step * fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
      for (int i = 0; i < 24; i++) { vec4 s = texture2D(tFrom, q); sum += smoothstep(uFar * .8, uFar, s.a) * smoothstep(.25, .8, dot(s.rgb, vec3(.33))) * (1. - float(i) / 30.); q += step; }
      float away = length((at - uSun.xy) * vec2(1.6, 1.)); gl_FragColor = vec4(sum / 16. * exp(-away * 1.9) * uSun.z, 0., 0., 1.); }`);
  private finish = pass(this.u, /* glsl */`uniform sampler2D tScene, tShade, tGlow, tRays; uniform float uShade, uGlow, uNight; uniform vec4 uSun; uniform vec3 uSunColor; void main() { vec3 c = lin(texture2D(tScene, at).rgb);
      float light = dot(c, vec3(.21, .72, .07)); if (uShade > .001) { float shade = mix(1., texture2D(tShade, at).r, uShade * (1. - smoothstep(.55, .95, light))); c *= mix(vec3(shade), vec3(1.), (1. - shade) * vec3(.16, .05, 0.)); }
      vec3 add = texture2D(tGlow, at).rgb * uGlow; if (uSun.w > .001) add += uSunColor * texture2D(tRays, at).r * uSun.w; c += add * (1. - .75 * min(c, 1.));
      vec2 v = at - .5; c *= 1. - dot(v, v) * .22; gl_FragColor = vec4(enc(c), 1.);
      // Less than one step of colour: keeps wide skies from banding, and cannot be seen itself.
      gl_FragColor.rgb += (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.; }`);
  private over = pass(this.u, 'uniform sampler2D tGlow; uniform float uGlow; void main() { gl_FragColor = vec4(enc(texture2D(tGlow, at).rgb * uGlow) * .8, 1.); }', { blending: THREE.CustomBlending, blendSrc: THREE.OneMinusDstColorFactor, blendDst: THREE.OneFactor, transparent: true });

  constructor(private renderer: THREE.WebGLRenderer, private coarse: boolean) { this.quad.frustumCulled = false; this.level = this.most = coarse ? 1 : 2; }

  private fit() {
    this.renderer.getDrawingBufferSize(this.size); const w = this.size.x, h = this.size.y; if (w === this.wide && h === this.high) return; this.wide = w; this.high = h;
    this.scene?.setSize(w, h); this.last?.setSize(w >> 1, h >> 1); for (const s of this.shade) s.setSize(this.coarse ? 1 : w >> 1, this.coarse ? 1 : h >> 1); this.rays.setSize(this.coarse ? 1 : w >> 2, this.coarse ? 1 : h >> 2);
    this.glows.forEach((g, i) => g.setSize(Math.max(1, w >> (i + 2)), Math.max(1, h >> (i + 2)))); this.copy?.dispose(); this.copy = undefined;
  }
  private draw(material: THREE.ShaderMaterial, into: THREE.WebGLRenderTarget | null) { this.quad.material = material; this.renderer.setRenderTarget(into); this.renderer.render(this.quad, this.flat); }
  private bloom(from: THREE.Texture) {
    const { u, glows } = this; u.tScene.value = from; u.uTexel.value.set(1 / this.wide, 1 / this.high); this.draw(this.pick, glows[0]);
    for (let i = 1; i < glows.length; i++) { u.tFrom.value = glows[i - 1].texture; u.uTexel.value.set(1 / glows[i - 1].width, 1 / glows[i - 1].height); this.draw(this.down, glows[i]); }
    for (let i = glows.length - 1; i > 0; i--) { u.tFrom.value = glows[i].texture; u.uTexel.value.set(1 / glows[i].width, 1 / glows[i].height); this.draw(this.up, glows[i - 1]); }
    u.tGlow.value = glows[0].texture;
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, dt: number, mood: Mood) {
    const { renderer, u } = this, ease = Math.min(1, dt * 2.5);
    this.full += ((this.level > 1 ? 1 : 0) - this.full) * ease; this.lit += ((this.level > 0 ? 1 : 0) - this.lit) * ease;
    const dark = Math.max(mood.night, mood.indoors * 0.3); u.uNight.value = dark; u.uGlow.value = this.lit * (0.2 + 0.42 * dark);
    if (this.level === 0 && this.lit < 0.02) { around.uLastLens.value.w = 0; renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    this.fit(); const count = renderer.info.autoReset, shadow = renderer.shadowMap.autoUpdate, clear = renderer.autoClear;
    if (this.coarse) {
      renderer.setRenderTarget(null); renderer.render(scene, camera);
      // In plain daylight nothing glows enough to be worth a phone's while.
      if (dark < 0.12) return;
      if (!this.copy) { const c = this.copy = new THREE.FramebufferTexture(this.wide, this.high); c.format = THREE.RGBFormat; c.internalFormat = 'RGB8'; c.minFilter = c.magFilter = THREE.LinearFilter; c.generateMipmaps = false; }
      renderer.info.autoReset = false; renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
      renderer.copyFramebufferToTexture(this.copy); u.uGlow.value *= THREE.MathUtils.smoothstep(dark, 0.12, 0.4); this.bloom(this.copy); this.draw(this.over, null);
    } else {
      if (!this.scene) {
        // Marked so that three finishes the colours in it exactly as it would on the screen.
        const s = this.scene = new THREE.WebGLRenderTarget(this.wide, this.high, { samples: 4, colorSpace: THREE.SRGBColorSpace, depthTexture: new THREE.DepthTexture(this.wide, this.high, THREE.UnsignedIntType), generateMipmaps: false }); s.texture.internalFormat = 'RGBA8'; (s as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true;
        this.last = target(); this.last.texture.minFilter = this.last.texture.magFilter = THREE.LinearFilter; this.last.setSize(this.wide >> 1, this.high >> 1);
      }
      renderer.setRenderTarget(this.scene); renderer.render(scene, camera);
      renderer.info.autoReset = false; renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
      const p = camera.projectionMatrix.elements; u.uLens.value.set(p[0], p[5], camera.near, camera.far); u.uFar.value = Math.min(camera.far * 0.98, mood.fogFar * 1.2);
      u.tScene.value = this.scene.texture; u.tDepth.value = this.scene.depthTexture; this.draw(this.look, this.last!);
      around.uLast.value = this.last!.texture; around.uLastEye.value.copy(camera.matrixWorldInverse); around.uLastLens.value.set(p[0], p[5], 0, this.full > 0.5 ? 1 : 0);
      const near = this.last!.texture; u.uShade.value = this.full * 0.85;
      if (this.full > 0.02) {
        u.tFrom.value = near; u.uTexel.value.set(1 / this.last!.width, 1 / this.last!.height); this.draw(this.occlude, this.shade[0]);
        u.tShade.value = this.shade[0].texture; u.uAlong.value.set(1 / this.last!.width, 0); this.draw(this.smooth, this.shade[1]); u.tShade.value = this.shade[1].texture; u.uAlong.value.set(0, 1 / this.last!.height); this.draw(this.smooth, this.shade[0]); u.tShade.value = this.shade[0].texture;
      }
      // Where the sun stands in the picture, and how far outside it may be before its shafts are gone.
      const q = this.at.copy(mood.sun).transformDirection(camera.matrixWorldInverse), ahead = -q.z, x = ahead > 0.05 ? q.x * p[0] / ahead : 9, y = ahead > 0.05 ? q.y * p[5] / ahead : 9;
      this.sunAt.set(x * 0.5 + 0.5, y * 0.5 + 0.5, 1, this.full * mood.shafts * (1 - mood.indoors) * (1 - THREE.MathUtils.smoothstep(Math.hypot(x, y), 1.1, 1.9)) * 0.5); u.uSunColor.value.copy(mood.glow);
      if (this.sunAt.w > 0.01) { u.tFrom.value = near; u.uFar.value = camera.far * 0.9; this.draw(this.beam, this.rays); u.tRays.value = this.rays.texture; } else this.sunAt.w = 0;
      this.bloom(this.scene.texture); u.tScene.value = this.scene.texture; this.draw(this.finish, null);
    }
    renderer.info.autoReset = count; renderer.shadowMap.autoUpdate = shadow; renderer.autoClear = clear;
  }
}
