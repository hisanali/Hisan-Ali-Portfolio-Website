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

/** An original coastal flight short. Frames are drawn only while the cinema is in view. */
export class CinemaFilm extends THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  private pen: Pen;
  private lastFrame = -2;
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
  update(phase: number, doors: number, powered: boolean) {
    const frame = powered ? Math.floor(phase * 10) : -1;
    if (frame === this.lastFrame) return;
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
      const px = lobby ? 56 + Math.sin(t * 0.4) * 18 : shot === 1 ? 320 - travel * 244 : 58 + travel * 224;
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
      if (lobby) {
        c.fillStyle = 'rgba(26,43,47,.82)';
        c.fillRect(102, 34, 181, 54);
        c.textAlign = 'center';
        c.fillStyle = '#f7d698';
        c.font = 'bold 10px Arial';
        c.fillText('STARLIGHT PRESENTS', 192, 50);
        c.fillStyle = '#fff2d1';
        c.font = 'bold 25px Georgia';
        c.fillText('Coastal Air', 192, 77);
      }
      c.restore();
    }
    this.material.map!.needsUpdate = true;
  }
}
