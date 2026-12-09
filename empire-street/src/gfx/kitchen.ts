import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { heatPilots } from './models';
import type { ProducerDef } from '../config/types';

// Source positions sit at the grate, steam wand or flue of the actual equipment.
const ports: Partial<Record<ProducerDef['model'], [number, number, number]>> = {
  grill: [-0.44, 1.19, 0.05],
  pizzaoven: [-0.05, 2.34, -0.32],
  oven: [-0.42, 2.4, -0.2],
  espresso: [0.38, 1.18, 0.34],
  fryer: [-0.45, 1.0, 0],
  wok: [-0.45, 1.16, -0.05],
};

function vapourTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  for (const [x, y, r] of [
    [26, 36, 19],
    [40, 28, 16],
    [30, 21, 13],
    [21, 43, 11],
  ]) {
    const fill = g.createRadialGradient(x, y, 0, x, y, r);
    fill.addColorStop(0, 'rgba(255,252,244,.65)');
    fill.addColorStop(0.45, 'rgba(248,245,238,.33)');
    fill.addColorStop(1, 'rgba(248,245,238,0)');
    g.fillStyle = fill;
    g.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(c);
}
let vapour: THREE.CanvasTexture | undefined;

// A thin sheet of luminous gas sits inside the burner. Taper and lateral drift
// vary per jet; the grates and masonry naturally occlude the flame tips.
function fireMaterial(wood: boolean, count: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { clock: { value: 0 }, jets: { value: count }, wood: { value: wood ? 1 : 0 } },
    vertexShader: `varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 coord; uniform float clock,jets,wood;
      void main(){
        float lane=floor(coord.x*jets), x=fract(coord.x*jets)-.5, y=coord.y;
        float h=.74+.13*sin(lane*7.13+clock*4.)+.10*sin(lane*1.83-clock*6.);
        float rise=y/h;
        float lean=(.12*sin(lane*6.13+clock*3.3)+.09*sin(lane+rise*5.-clock*4.))*rise;
        float breadth=.46*pow(max(0.,1.-rise),.69);
        float body=(1.-smoothstep(breadth-.065,breadth+.015,abs(x-lean)))*(1.-smoothstep(.94,1.,rise));
        float core=(1.-smoothstep(.10,.32,abs(x-lean)))*(1.-smoothstep(.04,.60,rise));
        float ember=wood*.48*(1.-smoothstep(0.,.20,y));
        float alpha=max(ember,body);
        if(alpha<.015)discard;
        vec3 edge=mix(vec3(.16,.48,.84),vec3(.93,.28,.068),wood);
        vec3 center=mix(vec3(.72,.92,1.),vec3(1.,.84,.40),wood);
        gl_FragColor=vec4(mix(edge,center,core),alpha);
        #include <colorspace_fragment>
      }`,
  });
}

export class CookingEffects extends THREE.Group {
  private burner = new THREE.Group();
  private vapour: THREE.Sprite[] = [];
  private flames?: THREE.ShaderMaterial;
  private port: [number, number, number];

  static forMachine(model: ProducerDef['model']) {
    return ports[model] ? new CookingEffects(model, ports[model]!) : undefined;
  }

  private constructor(
    private model: ProducerDef['model'],
    port: [number, number, number],
  ) {
    super();
    this.port = port;
    this.name = 'cooking-effects';
    this.visible = false;
    const b = new Builder();
    if (model === 'grill' || model === 'pizzaoven' || model === 'wok') {
      const wood = model === 'pizzaoven',
        wok = model === 'wok';
      this.flames = fireMaterial(wood, wood ? 4.5 : wok ? 3 : 11);
      const height = wood ? 0.27 : wok ? 0.13 : 0.080;
      for (const x of wok ? [-0.72, -0.18] : [wood ? -0.05 : -0.43]) {
        const fire = new THREE.Mesh(new THREE.PlaneGeometry(wood ? 0.62 : wok ? 0.33 : 1.09, height), this.flames);
        fire.position.set(x, (wood ? 1.077 : wok ? 0.984 : 0.989) + height / 2, wood ? 0.683 : wok ? 0.1 : 0.245);
        this.burner.add(fire);
      }
    } else if (model === 'espresso') {
      for (const x of [-0.33, 0.17]) b.cyl(0.012, 0.014, 0.1, 0x6b3e21, x, 1.14, 0.3, { seg: 5 });
      this.burner.add(b.mesh(MAT.solid, false));
    } else if (model === 'oven') {
      for (const y of [0.53, 1.25])
        for (const dx of [-0.27, 0, 0.27]) {
          b.dome(0.11, 0xe6a358, -0.42 + dx, y, 0.512, Math.PI / 2, { sy: 0.51, sz: 0.3, seg: 8 });
        }
      this.burner.add(b.mesh(MAT.glow, false));
    }
    if (model === 'grill' || model === 'fryer' || model === 'oven') {
      const [x, y, z] = heatPilots[model];
      const lens = new Builder();
      lens.cyl(0.028, 0.028, 0.008, 0xf8ba5f, x, y - 0.004, z + 0.027, { rx: Math.PI / 2, seg: 10 });
      this.burner.add(lens.mesh(MAT.glow, false));
    }
    this.add(this.burner);
    if (model === 'grill') {
      const food = new Builder();
      for (let i = 0; i < 3; i++) {
        const x = -0.77 + (i % 2) * 0.50, z = -0.18 + Math.floor(i / 2) * 0.32;
        food.push(x, 1.14, z, i * 0.47);
        food.lathe([[0.121, 0], [0.148, 0.014], [0.143, 0.042], [0.121, 0.055], [0, 0.055]],
          i === 1 ? 0x9e613f : 0x8c5135, 0, 0, 0, { seg: 13, sz: 0.91 });
        for (const dx of [-0.055, 0.014, 0.071])
          food.box(0.013, 0.004, dx > 0.06 ? 0.10 : 0.15, 0x64412e, dx, 0.055, 0.004);
        food.pop();
      }
      this.add(food.mesh());
    }
    vapour ??= vapourTexture();
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.SpriteMaterial({
        map: vapour,
        color: model === 'pizzaoven' ? 0xb5ada8 : 0xfff8e9,
        transparent: true,
        depthWrite: false,
      });
      // Each wisp changes opacity separately and shares the same small texture.
      const sprite = new THREE.Sprite(mat);
      this.vapour.push(sprite);
      this.add(sprite);
    }
  }

  update(active: boolean, time: number) {
    this.visible = active;
    if (!active) return;
    if (this.flames) this.flames.uniforms.clock.value = time;
    const [x, y, z] = this.port;
    for (let i = 0; i < this.vapour.length; i++) {
      const p = (time * 0.73 + i / 3) % 1;
      const narrow = this.model === 'espresso';
      const size = (narrow ? 0.24 : 0.44) + p * (narrow ? 0.36 : 0.7);
      const s = this.vapour[i];
      s.position.set(x + Math.sin(p * 4.2 + i * 2) * (0.055 + p * 0.13), y + p * (narrow ? 0.72 : 1.12), z + p * 0.09);
      s.scale.set(size, size * 1.24, 1);
      s.material.opacity = Math.sin(p * Math.PI) * 0.67;
    }
  }

  release() {
    this.flames?.dispose();
    for (const s of this.vapour) {
      s.removeFromParent();
      s.material.dispose();
    }
  }
}
