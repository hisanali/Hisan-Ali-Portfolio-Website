import * as THREE from 'three';

type Pen = CanvasRenderingContext2D;
const W = 384,
  H = 132;
function shape(c: Pen, color: string, points: number[]) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  c.fill();
}
function oval(c: Pen, color: string, x: number, y: number, rx: number, ry = rx) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
}

export const FEATURE_TITLES = { coast: 'Coastal Air', express: 'Night Express' } as const;
export type CinemaFeature = keyof typeof FEATURE_TITLES;

function coastalAir(c: Pen, story: number, lobby: boolean, shot: number, travel: number) {
  const sky = c.createLinearGradient(0, 6, 0, 110);
  sky.addColorStop(0, shot === 1 ? '#517c9f' : '#e59070');
  sky.addColorStop(1, shot === 1 ? '#d3ded1' : '#ffdf9e');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  oval(c, '#ffedc5', 292 - travel * 9, 32, 14);
  for (let layer = 0; layer < 2; layer++) {
    const off = (story * (layer ? 5 : 2)) % 96,
      ridge = [-98, 104];
    for (let i = -1; i < 6; i++)
      ridge.push(
        i * 96 - off,
        83 - layer * 5,
        i * 96 + 24 - off,
        64 + layer * 8,
        i * 96 + 52 - off,
        74,
        i * 96 + 72 - off,
        58 + layer * 13,
      );
    ridge.push(490, 111);
    shape(c, layer ? '#597d83' : '#999c98', ridge);
  }
  c.fillStyle = '#397e8b';
  c.fillRect(0, 91, W, 41);
  for (let i = 0; i < 26; i++) {
    const x = ((i * 83 + 512 - story * 9) % 444) - 24;
    c.fillStyle = i % 2 ? '#7aafac' : '#b1cac0';
    c.fillRect(x, 96 + (i % 6) * 5, 5 + (i % 5) * 3, 1.4);
  }
  const beacon = 322 - travel * 60;
  shape(c, '#324e57', [beacon - 23, 103, beacon - 6, 92, beacon + 10, 92, beacon + 31, 103]);
  shape(c, '#f4dfb8', [beacon - 5, 94, beacon - 3, 61, beacon + 3, 61, beacon + 5, 94]);
  c.fillStyle = '#b84d3d';
  c.fillRect(beacon - 4, 70, 8, 7);
  c.fillRect(beacon - 4, 60, 8, 5);
  shape(c, '#354250', [beacon - 6, 60, beacon, 54, beacon + 6, 60]);
  if (shot === 1) {
    const boat = 62 + travel * 78;
    shape(c, '#d3a469', [boat - 17, 99, boat + 20, 99, boat + 14, 104, boat - 11, 104]);
    shape(c, '#f7e5c0', [boat, 98, boat, 72, boat - 16, 97]);
    shape(c, '#bc6651', [boat + 2, 78, boat + 14, 97, boat + 2, 97]);
  }
  const px = lobby ? 56 + Math.sin(story * 0.4) * 18 : shot === 1 ? 320 - travel * 244 : 58 + travel * 224;
  const py = shot === 2 ? 57 + travel * 31 : 47 + Math.sin(story * 0.8) * 9;
  if (!lobby && shot === 2 && travel > 0.66) {
    for (let i = 0; i < 5; i++) oval(c, '#d7e0ca', px - 14 - i * 6, py + 15 - (i % 2) * 2, 2 + i * 0.5, 1.2);
  }
  c.save();
  c.translate(px, py);
  const size = !lobby && shot === 1 ? 1.38 : 1;
  c.scale(shot === 1 && !lobby ? -size : size, size);
  c.rotate(Math.cos(story * 0.8) * 0.07);
  c.fillStyle = '#523c37';
  c.fillRect(-7, 3, 2, 12);
  c.fillRect(9, 3, 2, 12);
  shape(c, '#f2c578', [-23, 14, 18, 14, 23, 11, 17, 18, -18, 18]);
  shape(c, '#bc4636', [-25, -5, -20, -15, -17, -15, -14, -5, 12, -4, 20, 0, 13, 5, -15, 4]);
  shape(c, '#cee6dc', [-6, -5, -2, -11, 6, -10, 11, -4]);
  shape(c, '#f4bd67', [-18, -6, 6, -8, 18, -6, 6, -3, -17, -3]);
  c.fillStyle = '#484343';
  c.fillRect(20, -7, 2, 15);
  c.restore();
}

// An overnight train crosses a viaduct, passes a station and runs beside the hills.
// The carriage windows, rails and scenery move at different speeds in each shot.
function nightExpress(c: Pen, t: number) {
  const shot = Math.floor(t / 9) % 3,
    beat = (t % 9) / 9;
  const sky = c.createLinearGradient(0, 4, 0, H);
  sky.addColorStop(0, '#192746');
  sky.addColorStop(1, shot === 1 ? '#b4978c' : '#738e99');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  oval(c, '#f5dfa8', 298 - beat * 5, 30, 13);
  for (let i = 0; i < 13; i++) {
    c.fillStyle = i % 3 ? '#9daeb9' : '#ead9ba';
    c.fillRect((i * 71 + 27) % W, 14 + ((i * 13) % 32), 1.6, 1.6);
  }
  for (let layer = 0; layer < 2; layer++) {
    const offset = (t * (layer ? 9 : 3)) % 122,
      ridge = [-130, H];
    for (let i = -1; i < 5; i++) {
      const x = i * 122 - offset,
        y = layer ? 85 : 67;
      ridge.push(x, y + 7, x + 24, y - 2, x + 48, y - 16, x + 65, y - 7, x + 80, y - 14);
    }
    ridge.push(520, H);
    shape(c, layer ? '#385364' : '#576b80', ridge);
  }
  if (shot === 1) {
    const x = 164 - beat * 114;
    c.fillStyle = '#756360';
    c.fillRect(x, 62, 94, 34);
    shape(c, '#364650', [x - 10, 64, x + 18, 49, x + 78, 49, x + 103, 64]);
    for (let w = 0; w < 5; w++) {
      c.fillStyle = '#e6b675';
      c.fillRect(x + 8 + w * 17, 70, 8, 14);
    }
  }
  c.fillStyle = '#314352';
  c.fillRect(0, 91, W, 7);
  for (let i = -1; i < 10; i++) {
    const x = i * 55 - ((t * 18) % 55);
    shape(c, '#3d4b58', [x, 98, x + 38, 98, x + 27, 104, x + 22, 116, x + 22, H, x + 14, H, x + 14, 115, x + 9, 104]);
  }
  c.save();
  const size = shot === 1 ? 1.22 : shot === 2 ? 0.9 : 1.0;
  c.translate(112 + beat * (shot === 1 ? 118 : 210), 91);
  c.scale(size, size);
  for (let car = 1; car <= 3; car++) {
    const x = -car * 52;
    c.fillStyle = '#325b60';
    c.fillRect(x, -20, 50, 15);
    c.fillStyle = '#d7ab74';
    c.fillRect(x, -8, 51, 3);
    c.fillStyle = '#4b5154';
    c.fillRect(x + 1, -23, 48, 3);
    for (let i = 0; i < 5; i++) {
      c.fillStyle = i % 3 ? '#f3ca77' : '#bc9d70';
      c.fillRect(x + 5 + i * 9, -17, 6, 6);
    }
    for (const dx of [8, 41]) oval(c, '#27303c', x + dx, -3, 3);
  }
  shape(c, '#bd7857', [-1, -5, -1, -22, 17, -23, 29, -18, 42, -10, 43, -5]);
  shape(c, '#83b4bc', [13, -20, 20, -19, 28, -15, 15, -15]);
  shape(c, '#eed6a1', [0, -9, 33, -9, 41, -6, 0, -6]);
  for (const dx of [7, 30]) oval(c, '#28333a', dx, -3, 3);
  oval(c, '#ffdc91', 39, -10, 2);
  c.restore();
  if (shot === 2) {
    // Passing signal posts in the foreground frame the train without flashing the whole picture.
    const x = W - ((t * 46) % (W + 46));
    c.fillStyle = '#263740';
    c.fillRect(x, 67, 4, 55);
    c.fillRect(x - 3, 64, 10, 17);
    oval(c, '#79b19c', x + 2, 70, 2.1);
  }
}

/** Both shorts share one small canvas, updated at ten frames per second while in view. */
export class CinemaFilm extends THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  private pen: Pen;
  private lastFrame = -2;
  feature: CinemaFeature = 'coast';
  constructor(width: number) {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.generateMipmaps = false;
    map.minFilter = THREE.LinearFilter;
    super(new THREE.PlaneGeometry(width, 2.1), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
    this.material.userData.ownTexture = true;
    this.pen = canvas.getContext('2d')!;
    this.name = 'cinema-film';
    this.position.set(0, 2.15, 0.088);
    this.update(0, 24, true);
  }
  update(phase: number, doors: number, powered: boolean, feature: CinemaFeature = 'coast') {
    const frame = powered ? Math.floor(phase * 10) : -1;
    if (frame === this.lastFrame && this.feature === feature) return;
    this.feature = feature;
    this.lastFrame = frame;
    const c = this.pen,
      t = frame / 10;
    c.fillStyle = '#1a202a';
    c.fillRect(0, 0, W, H);
    if (powered) {
      const lobby = t < doors,
        story = lobby ? t : t - doors,
        shot = Math.floor(story / 8) % 3,
        travel = (story % 8) / 8;
      c.save();
      c.beginPath();
      c.rect(0, 6, W, H - 12);
      c.clip();
      if (feature === 'express') nightExpress(c, story);
      else coastalAir(c, story, lobby, shot, travel);
      if (lobby) {
        c.fillStyle = 'rgba(26,43,47,.82)';
        c.fillRect(102, 34, 181, 54);
        c.textAlign = 'center';
        c.fillStyle = '#f7d698';
        c.font = 'bold 10px Arial';
        c.fillText('STARLIGHT PRESENTS', 192, 50);
        c.fillStyle = '#fff2d1';
        c.font = 'bold 25px Georgia';
        c.fillText(FEATURE_TITLES[feature], 192, 77);
      }
      c.restore();
    }
    this.material.map!.needsUpdate = true;
  }
}
