import * as THREE from 'three';
import { STUDIO_MARKS, type Postcard } from '../config/sunprint';
import { avatarLook } from '../online/avatar';
import { CharacterRenderer, PLAYER_LOOK } from './characters';
import { MAT } from './builder';

const W = 960,
  H = 690,
  margin = 32,
  photoW = W - margin * 2,
  photoH = 502;

// Reuse the game's WebGL context. Only the marked players and the studio set enter the exposure.
export class CardPrinter {
  private scene = new THREE.Scene();
  private ink = new THREE.MeshLambertMaterial({ vertexColors: true });
  private chars = new CharacterRenderer(this.scene, 4, this.ink);
  private sky = new THREE.HemisphereLight();
  private key = new THREE.DirectionalLight();
  private fill = new THREE.DirectionalLight(0xffcb91, 1);
  private contacts: THREE.Mesh[] = [];
  constructor(set: THREE.Group) {
    const backdrop = set.clone(true);
    backdrop.traverse((part) => {
      if (!(part instanceof THREE.Mesh)) return;
      if (part.material === MAT.solid) part.material = this.ink;
      else if (part.material instanceof THREE.MeshLambertMaterial && part.material.emissiveMap) {
        // Expose the cloth under the saved portrait lighting, independent of the live lamps.
        const cloth = part.material.clone();
        cloth.emissiveIntensity = 0;
        part.material = cloth;
      }
    });
    this.scene.add(backdrop, this.sky, this.key, this.fill);
    this.key.position.set(-3, 5, 4);
    this.fill.position.set(3, 2, 1);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 24),
      new THREE.MeshLambertMaterial({ color: 0x809876 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.16;
    this.scene.add(ground);
    const mask = document.createElement('canvas');
    mask.width = mask.height = 64;
    const ink = mask.getContext('2d')!;
    const fade = ink.createRadialGradient(32, 32, 2, 32, 32, 32);
    fade.addColorStop(0, 'rgba(64,44,31,.43)');
    fade.addColorStop(0.48, 'rgba(64,44,31,.22)');
    fade.addColorStop(1, 'rgba(64,44,31,0)');
    ink.fillStyle = fade;
    ink.fillRect(0, 0, 64, 64);
    const stain = new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(mask),
      transparent: true,
      depthWrite: false,
    });
    const shadow = new THREE.PlaneGeometry(0.86, 0.48).rotateX(-Math.PI / 2);
    for (const x of STUDIO_MARKS) {
      const contact = new THREE.Mesh(shadow, stain);
      contact.position.set(x, 0.027, -0.025);
      this.contacts.push(contact);
      this.scene.add(contact);
    }
  }
  develop(renderer: THREE.WebGLRenderer, card: Postcard) {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    const dx = card.subjects.map((s) => STUDIO_MARKS[s.mark]);
    const lo = Math.min(...dx),
      hi = Math.max(...dx),
      center = (hi + lo) / 2;
    const width = Math.max(3.91, hi - lo + 2.14);
    const height = (width * photoH) / photoW;
    const camera = new THREE.OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 0.1, 25);
    camera.position.set(center, 1.39, 7.4);
    camera.lookAt(center, 1.015, 0);
    this.scene.background = new THREE.Color(card.night ? 0x405660 : 0xc6d8c7);
    this.sky.color.setHex(card.night ? 0xbfcedc : 0xfff7e7);
    this.sky.groundColor.setHex(card.night ? 0xa88068 : 0xf0dbc2);
    this.sky.intensity = card.night ? 1.45 : 1.91;
    this.key.color.setHex(card.night ? 0xffcc94 : 0xffeed1);
    this.key.intensity = card.night ? 1.48 : 1.71;
    this.fill.intensity = card.night ? 0.78 : 0.32;
    this.chars.begin();
    for (const contact of this.contacts) contact.visible = false;
    for (const s of card.subjects) {
      const x = STUDIO_MARKS[s.mark];
      this.contacts[s.mark].visible = true;
      this.chars.draw(x, 0, 0, -0.11 * x, s.profile ? avatarLook(s.profile) : PLAYER_LOOK, {
        phase: 0.9 + s.mark * 0.3,
        stride: 0,
        sitting: false,
        carrying: false,
        hop: 0,
        wave: x < 0 ? -1 : 1,
      });
    }
    this.chars.end();
    const target = new THREE.WebGLRenderTarget(photoW, photoH, { samples: 2 });
    target.texture.colorSpace = THREE.SRGBColorSpace;
    const old = renderer.getRenderTarget(),
      pixels = new Uint8Array(photoW * photoH * 4);
    try {
      renderer.setRenderTarget(target);
      renderer.render(this.scene, camera);
      renderer.readRenderTargetPixels(target, 0, 0, photoW, photoH, pixels);
    } finally {
      renderer.setRenderTarget(old);
      target.dispose();
    }
    const image = ctx.createImageData(photoW, photoH),
      stride = photoW * 4;
    for (let y = 0; y < photoH; y++)
      image.data.set(pixels.subarray((photoH - 1 - y) * stride, (photoH - y) * stride), y * stride);
    ctx.fillStyle = '#f8edda';
    ctx.fillRect(0, 0, W, H);
    ctx.putImageData(image, margin, margin);
    ctx.strokeStyle = '#aa946e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(margin - 0.75, margin - 0.75, photoW + 1.5, photoH + 1.5);
    ctx.fillStyle = '#30574b';
    ctx.font = 'bold 43px Georgia, serif';
    ctx.fillText('Sunprint Studio', margin, 596);
    const names = card.subjects
      .slice()
      .sort((a, b) => STUDIO_MARKS[a.mark] - STUDIO_MARKS[b.mark])
      .map((s) => '\u2068' + (s.profile?.name ?? 'You') + '\u2069')
      .join('   ·   ');
    ctx.font = '23px system-ui, sans-serif';
    const textW = W - 195;
    if (ctx.measureText(names).width > textW)
      ctx.font = Math.max(15, Math.floor((23 * textW) / ctx.measureText(names).width)) + 'px system-ui, sans-serif';
    ctx.fillStyle = '#48453b';
    ctx.fillText(names, margin, 635, textW);
    ctx.fillStyle = '#756a55';
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillText('Empire Street  /  ' + (card.night ? 'Evening portrait' : 'Garden portrait'), margin, 663);
    ctx.save();
    ctx.translate(W - 93, 604);
    ctx.rotate(-0.13);
    ctx.strokeStyle = ctx.fillStyle = '#9c583e';
    ctx.lineWidth = 2;
    for (const r of [42, 36]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, -2, 9, Math.PI, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-16, -1);
    ctx.lineTo(16, -1);
    ctx.stroke();
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('No. ' + String(card.serial).padStart(3, '0'), 0, 18);
    ctx.restore();
    return canvas;
  }
}
