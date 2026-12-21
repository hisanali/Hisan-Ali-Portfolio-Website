// Temporary inspection mode. Read the same ribbon centre lines used by the map.
import * as THREE from '/evermile/vendor/three.module.js';

export function roadStart(built, p, heading) {
  let best, score = 2500;
  for (const layer of [built.mains, built.streets]) {
    for (const mesh of layer.children) {
      const a = mesh.geometry?.attributes;
      if (!a?.aS) continue;
      const x = p.x - mesh.position.x, z = p.z - mesh.position.z;
      const pts = a.position, style = a.aS;
      for (let i = 2; i < pts.count; i += 2) {
        const kind = style.getW(i) & 15;
        if (!style.getZ(i) || kind > 9) continue;
        const X = pts.getX(i-2), Z = pts.getZ(i-2);
        const dx = pts.getX(i)-X, dz = pts.getZ(i)-Z;
        const len = Math.hypot(dx,dz);
        if (len < 1) continue;
        const t = Math.max(0, Math.min(1, ((x-X)*dx+(z-Z)*dz)/(len*len)));
        const rx = X+t*dx-x, rz = Z+t*dz-z;
        const cost = Math.hypot(rx,rz) + (kind >= 8 ? 32 : 0);
        if (cost >= score) continue;
        score = cost;
        let h = Math.atan2(dx,-dz);
        if (Math.cos(h-heading)<0) h += Math.PI;
        const lane = Math.min(1.65, style.getY(i)*0.45);
        best = {x:p.x+rx+lane*Math.cos(h), z:p.z+rz+lane*Math.sin(h), h};
      }
    }
  }
  return best;
}

export class Drive {
  constructor(world) {
    this.model = new THREE.Group();
    world.add(this.model);
    this.model.visible = false;
    const box = (x,y,z,w,h,d,color) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color}));
      m.position.set(x,y,z);
      this.model.add(m);
      return m;
    };
    box(0,.64,0,1.84,.66,4.35,0xc5c9ce);
    box(0,1.18,.2,1.69,.52,2.54,0x253646);
    box(0,1.47,.2,1.71,.08,2.57,0xe6e8ea);
    box(0,.4,2.16,1.8,.16,.12,0x252932);
    box(0,.67,2.18,.48,.14,.03,0xf7bb27);
    box(0,1.49,1.48,1.76,.055,.19,0x969da3);
    box(0,1.46,1.58,.61,.035,.02,0x922724);
    box(0,.905,2.18,1.28,.03,.04,0x787e83);
    box(0,.83,2.19,.12,.08,.03,0x41484f);
    const shadow = box(0,.01,0,1.96,.015,4.51,0x14121a);
    shadow.material.transparent = true;
    shadow.material.opacity = .54;
    shadow.material.depthWrite = false;
    this.lights = [];
    for (const s of [-1,1]) {
      this.lights.push(box(.67*s,.83,2.18,.46,.15,.04,0xa81918));
      box(.81*s,1.2,1.44,.085,.53,.09,0xb8bec6);
      box(.97*s,1.11,-.91,.21,.12,.15,0x555963);
      for (const z of [-1.39,1.39]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.24,16),new THREE.MeshBasicMaterial({color:0x17191c}));
        wheel.position.set(.82*s,.34,z);
        wheel.rotation.z = Math.PI/2;
        this.model.add(wheel);
      }
    }
  }
  start(f, road) {
    this.v = 0;
    this.firstPerson = false;
    f.pos.set(road.x,0,road.z);
    f.heading = road.h;
    f.warn = false;
    f.edge = f.roll = f.pitch = f.throttle = f.speed = f.agl = 0;
    f.pos.y = f.ground = f.terrain.heightAt(road.x,road.z);
  }
  update(f, input, brake, dt) {
    const gas = -input.y;
    const braking = brake || gas*this.v < 0;
    if (braking || Math.abs(gas)<.04) {
      this.v = Math.sign(this.v)*Math.max(0,Math.abs(this.v)-dt*(braking?11:1.8));
    } else this.v = Math.max(-7,Math.min(33,this.v+dt*gas*5));
    f.heading += input.x * Math.sign(this.v)*Math.min(1.15,Math.abs(this.v)*.19)*dt;
    const x = f.pos.x + Math.sin(f.heading)*this.v*dt;
    const z = f.pos.z - Math.cos(f.heading)*this.v*dt;
    if (f.terrain.isWater(x,z)) this.v = 0;
    else f.pos.set(x, f.terrain.heightAt(x,z), z);
    f.ground = f.pos.y;
    f.speed = Math.abs(this.v);
    for (const light of this.lights) light.material.color.setHex(braking ? 0xff3318 : 0xa81918);
  }
  view(f, cam, rig) {
    const p = f.pos, h = f.heading, yaw = h+rig.yaw;
    const ground = (d) => f.terrain.heightAt(p.x+d*Math.sin(h),p.z-d*Math.cos(h));
    const pitch = Math.atan2(ground(2)-ground(-2),4);
    this.model.visible = !this.firstPerson;
    this.model.position.copy(p);
    this.model.position.y += .04;
    this.model.rotation.set(pitch,-h,0,'YXZ');
    cam.position.copy(p);
    if (this.firstPerson) {
      cam.position.y += 1.38;
      cam.rotation.set(pitch-.055-rig.tilt,-yaw,0,'YXZ');
    } else {
      cam.position.x -= 7*Math.sin(yaw);
      cam.position.z += 7*Math.cos(yaw);
      cam.position.y = Math.max(f.terrain.heightAt(cam.position.x,cam.position.z)+1.3,p.y+3.05+rig.tilt*5-pitch*7);
      cam.lookAt(p.x+4*Math.sin(yaw),p.y+.95+pitch*4,p.z-4*Math.cos(yaw));
    }
    cam.updateMatrixWorld();
  }
}
