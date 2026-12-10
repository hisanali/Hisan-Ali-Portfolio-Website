import * as THREE from 'three';

export const CABINET_GAMES = [
  { title: 'COAST RUN', body: 0x438c90, trim: 0xffae75 },
  { title: 'PINBALL', body: 0xb66582, trim: 0xffdb88 },
  { title: 'ORBIT', body: 0x55669e, trim: 0x9ce6d2 },
  { title: 'BRICKS', body: 0xbc764c, trim: 0xb5e7d9 },
];
const W = 64,
  H = 40,
  FRAMES = 12;
let shared: THREE.MeshBasicMaterial | undefined;

function drawDemo(ctx: CanvasRenderingContext2D, game: number, frame: number) {
  const box = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const phase = (frame * Math.PI * 2) / FRAMES;
  box(0, 0, W, H, '#172942');
  if (game === 0) {
    box(0, 0, W, 18, '#e6a397');
    box(0, 14, W, 5, '#af8086');
    box(44, 5, 9, 7, '#ffe2a1');
    box(42, 7, 13, 3, '#ffe2a1');
    for (let y = 18; y < H; y++) {
      const bend = (Math.sin(phase) * 3 * (H - y)) / (H - 18),
        edge = (y - 17) * 1.34 + 2;
      box(0, y, W, 1, Math.floor((y + frame) / 3) % 2 ? '#649b91' : '#78b3a0');
      box(32 - edge + bend, y, Math.ceil(edge * 2), 1, '#414259');
      box(31 - edge + bend, y, 2, 1, '#ffce9e');
      box(31 + edge + bend, y, 2, 1, '#ffce9e');
      if ((y + frame * 2) % 8 < 3) box(32 + bend, y, 2, 1, '#fff0c6');
    }
    const car = 30 + Math.sin(phase) * 6;
    box(car, 27, 7, 5, '#ef885f');
    box(car - 3, 31, 13, 5, '#ff9c67');
    box(car + 1, 28, 5, 3, '#b4e0da');
    box(car - 3, 35, 3, 2, '#24263e');
    box(car + 7, 35, 3, 2, '#24263e');
  } else if (game === 1) {
    box(6, 1, 52, 38, '#c5768e');
    box(9, 3, 46, 34, '#514165');
    for (const [x, y, c] of [
      [21, 11, '#ef9b93'],
      [40, 13, '#f1c478'],
      [31, 21, '#84ddca'],
    ] as const) {
      box(x - 5, y - 2, 11, 5, c);
      box(x - 3, y - 4, 7, 9, c);
      box(x - 2, y - 1, 5, 3, '#fff0be');
    }
    for (let i = 0; i < 7; i++) {
      box(12 + i * 2, 29 + i * 0.65, 3, 2, '#ffa891');
      box(49 - i * 2, 29 + i * 0.65, 3, 2, '#ffa891');
    }
    box(31 + Math.sin(phase) * 16, 20 - Math.cos(phase * 2) * 12, 3, 3, '#fffce5');
  } else if (game === 2) {
    for (let i = 0; i < 19; i++) box((i * 23 + frame * 2) % W, (i * 13) % H, i % 3 === 0 ? 3 : 1, 1, '#a0b5cd');
    box(44, 7, 10, 9, '#e8a16c');
    box(40, 11, 17, 2, '#ffdbad');
    const x = 16 + Math.sin(phase) * 6,
      y = 23 + Math.cos(phase) * 5;
    box(x, y, 17, 3, '#c3efde');
    box(x + 4, y - 3, 8, 9, '#87d9cd');
    box(x + 3, y - 6, 4, 15, '#d5e7ce');
    box(x - 3, y + 1, 5, 2, '#ffc564');
    box((x + 22 + frame * 3) % W, y, 5, 1, '#f6d688');
  } else {
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 7; i++) {
        if (j === 2 && (i === 2 || i === 4)) continue;
        box(4 + i * 8, 4 + j * 5, 7, 4, ['#ef9b8f', '#f3cb7d', '#82ccc8'][j]);
      }
    const x = 32 + Math.sin(phase) * 18;
    box(x - 8, 33, 16, 3, '#b5eece');
    box(x - 5, 32, 10, 1, '#f8f0c3');
    box(x + Math.sin(phase * 2) * 6, 20 + Math.cos(phase) * 10, 3, 3, '#fff3ba');
  }
}

function screenMaterial() {
  if (shared) return shared;
  const canvas = document.createElement('canvas');
  canvas.width = W * FRAMES;
  canvas.height = H * CABINET_GAMES.length;
  const ctx = canvas.getContext('2d')!;
  for (let g = 0; g < CABINET_GAMES.length; g++)
    for (let f = 0; f < FRAMES; f++) {
      ctx.save();
      ctx.translate(f * W, g * H);
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.clip();
      drawDemo(ctx, g, f);
      ctx.restore();
    }
  const atlas = new THREE.CanvasTexture(canvas);
  atlas.colorSpace = THREE.SRGBColorSpace;
  atlas.magFilter = THREE.NearestFilter;
  atlas.minFilter = THREE.LinearFilter;
  atlas.generateMipmaps = false;
  return (shared = new THREE.MeshBasicMaterial({ map: atlas, toneMapped: false }));
}

/** Only four UV pairs move. All cabinets share one texture and one material. */
export class CabinetScreen extends THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  private frame = -1;
  constructor(private game: number) {
    super(new THREE.PlaneGeometry(0.78, 0.55), screenMaterial());
    this.name = 'arcade-demo-' + game;
    this.rotation.x = -0.4;
    this.position.set(0, 1.505, 0.284);
    this.update(0, true);
  }
  update(seconds: number, powered: boolean) {
    this.visible = powered;
    const frame = Math.floor(seconds * 6) % FRAMES;
    if (!powered || frame === this.frame) return;
    this.frame = frame;
    const left = (frame + 0.5 / W) / FRAMES,
      right = (frame + 1 - 0.5 / W) / FRAMES;
    const top = 1 - (this.game + 0.5 / H) / CABINET_GAMES.length;
    const bottom = 1 - (this.game + 1 - 0.5 / H) / CABINET_GAMES.length;
    const uv = this.geometry.attributes.uv;
    uv.setXY(0, left, top);
    uv.setXY(1, right, top);
    uv.setXY(2, left, bottom);
    uv.setXY(3, right, bottom);
    uv.needsUpdate = true;
  }
}
