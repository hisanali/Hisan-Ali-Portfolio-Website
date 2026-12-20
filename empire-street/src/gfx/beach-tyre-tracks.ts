import { SEAFRONT, COAST_OFFSET } from '../config/coast';
import * as THREE from 'three';
import { dryBeach, shorelineDepth, tyreSandHeight } from '../world/beach';
import { submerged, tidalContact, type TidalContact } from './beach-swash';

type Car = { x: number; z: number; rot: number; driving: boolean; mesh: { visible: boolean } };
type Wheel = { x: number; z: number; toNext: number };
const spacing = 0.28,
  lifetime = 45,
  capacity = 4096;

// Keep a single upload range, including when a remote car is on a beach outside the camera.
function dirty(attribute: THREE.InstancedBufferAttribute, i: number) {
  const start = i * attribute.itemSize;
  const range = attribute.updateRanges[0];
  if (range) {
    const end = Math.max(range.start + range.count, start + attribute.itemSize);
    range.start = Math.min(range.start, start);
    range.count = end - range.start;
  } else attribute.addUpdateRange(start, attribute.itemSize);
  attribute.needsUpdate = true;
}

// One instanced draw for all tyres. The fixed buffer reuses the oldest prints on a busy beach.
export class BeachTyreTracks {
  private contact = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(
    THREE.DynamicDrawUsage,
  );
  private life = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3), 3).setUsage(
    THREE.DynamicDrawUsage,
  );
  private clock = { value: 0 };
  private wheels = new WeakMap<Car, [Wheel, Wheel]>();
  private wet = new Map<number, TidalContact>();
  private next = 0;
  private lastPrint = -Infinity;
  private lastWash = -Infinity;
  private mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, 0.5, 0], 3),
    );
    geometry.setIndex([0, 2, 1, 2, 3, 1]);
    geometry.setAttribute('contact', this.contact);
    geometry.setAttribute('life', this.life);
    geometry.instanceCount = 0;
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(270, 0, -18), 39);
    const material = new THREE.ShaderMaterial({
      uniforms: { clock: this.clock },
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      vertexShader: `
        attribute vec4 contact;
        attribute vec3 life;
        uniform float clock;
        varying vec2 tread;
        varying float strength, firm, grain;
        void main() {
          // contact.zw follows the wheel's path; the perpendicular spans the tyre.
          vec2 ahead = contact.zw, right = vec2(ahead.y,-ahead.x);
          vec2 ground = contact.xy + right * position.x * .31 + ahead * position.y * ${spacing.toFixed(2)};
          strength = (1.0-smoothstep(life.y+34.0,life.y+${lifetime.toFixed(1)},clock))
                   * (1.0-smoothstep(life.z-.24,life.z,clock));
          if (strength <= 0.0) {
            gl_Position = vec4(2.,2.,2.,1.);
            return;
          }
          tread = position.xy;
          firm = smoothstep(21.3,23.4,-contact.y);
          grain = fract(sin(dot(contact.xy,vec2(8.51,5.27)))*1453.7);
          gl_Position = projectionMatrix * viewMatrix * vec4(ground.x,life.x+.009,ground.y,1.);
        }`,
      fragmentShader: `
        varying vec2 tread;
        varying float strength, firm, grain;
        void main() {
          float across = abs(tread.x);
          float edge = 1.0-smoothstep(.35,.49,across);
          // Stagger the shoulder blocks around a narrow centre rib. Dry sand crumbles at their tips.
          float offset = tread.x < 0.0 ? -.082 : .082;
          float cut = abs(tread.y + .20 - .74*across + offset + (grain-.5)*.045);
          float bite = 1.0-smoothstep(.083,.11+clamp(fwidth(cut),.035,.25),cut);
          float lug = bite * smoothstep(.028,.11,across);
          float lip = smoothstep(.24,.34,across)*(1.0-smoothstep(.34,.43,across));
          float pressure = .067 + .027*lip + mix(.18,.26,firm)*lug;
          float alpha = strength*edge*pressure*mix(.85,1.08,grain);
          if (alpha < .004) discard;
          gl_FragColor = vec4(.060,.037,.016,alpha);
        }`,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = 'Tyre imprints in beach sand';
    this.mesh.visible = false;
    this.mesh.renderOrder = -2;
    scene.add(this.mesh);
  }

  update(cars: Iterable<Car>, time: number) {
    this.clock.value = time;
    for (const car of cars) {
      if (
        !car.driving ||
        !car.mesh.visible ||
        car.z > -9 ||
        car.z < -27-COAST_OFFSET ||
        car.x < SEAFRONT.left ||
        car.x > SEAFRONT.right
      ) {
        this.wheels.delete(car);
        continue;
      }
      const sin = Math.sin(car.rot),
        cos = Math.cos(car.rot);
      const axleX = car.x - 1.17 * sin,
        axleZ = car.z - 1.17 * cos;
      let pair = this.wheels.get(car);
      if (!pair) {
        pair = [
          { x: axleX - 0.82 * cos, z: axleZ + 0.82 * sin, toNext: spacing / 2 },
          { x: axleX + 0.82 * cos, z: axleZ - 0.82 * sin, toNext: spacing / 2 },
        ];
        this.wheels.set(car, pair);
      }
      this.roll(pair[0], axleX - 0.82 * cos, axleZ + 0.82 * sin, sin, cos, time);
      this.roll(pair[1], axleX + 0.82 * cos, axleZ - 0.82 * sin, sin, cos, time);
    }
    if (time - this.lastWash >= 0.08) {
      for (const [i, contact] of this.wet) {
        if (time >= this.life.getY(i) + lifetime) this.wet.delete(i);
        else if (submerged(contact)) {
          this.life.setZ(i, time + 0.24);
          dirty(this.life, i);
          this.wet.delete(i);
        }
      }
      this.lastWash = time;
    }
    this.mesh.visible = time < this.lastPrint + lifetime;
    if (!this.mesh.visible) {
      this.mesh.geometry.instanceCount = 0;
      this.next = 0;
    }
  }

  private roll(wheel: Wheel, x: number, z: number, sin: number, cos: number, time: number) {
    const dx = x - wheel.x,
      dz = z - wheel.z,
      length = Math.hypot(dx, dz);
    if (length < 0.0001) return;
    // A recalled car or a snapped remote pose starts fresh at its new location.
    if (length > 2.8) wheel.toNext = spacing / 2;
    else {
      const ux = dx / length,
        uz = dz / length,
        sign = ux * sin + uz * cos < 0 ? -1 : 1;
      while (wheel.toNext <= length) {
        this.stamp(wheel.x + ux * wheel.toNext, wheel.z + uz * wheel.toNext, ux * sign, uz * sign, time);
        wheel.toNext += spacing;
      }
      wheel.toNext -= length;
    }
    wheel.x = x;
    wheel.z = z;
  }

  private stamp(x: number, z: number, dx: number, dz: number, time: number) {
    const y = tyreSandHeight(x, z);
    if (y === undefined) return;
    const wash =
      z < dryBeach.waterJoin-COAST_OFFSET && x >= SEAFRONT.left && x <= SEAFRONT.right
        ? tidalContact(x, z, shorelineDepth(x))
        : undefined;
    if (wash && submerged(wash)) return;
    const i = this.next;
    this.wet.delete(i);
    if (wash) this.wet.set(i, wash);
    this.contact.setXYZW(i, x, z, dx, dz);
    this.life.setXYZ(i, y, time, time + lifetime);
    dirty(this.contact, i);
    dirty(this.life, i);
    this.mesh.geometry.instanceCount = Math.max(this.mesh.geometry.instanceCount, i + 1);
    this.next = (i + 1) % capacity;
    this.lastPrint = time;
  }
}
