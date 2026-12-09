import { CanvasTexture, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial, PlaneGeometry, SRGBColorSpace } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, shade } from './builder';
import { windowGlass } from './shop-windows';

const editions = {
  maple: { title: 'Maple Post', mark: 'POST', headline: 'Lunch on Maple', enamel: 0xb15040, ink: '#873f32' },
  city: { title: 'City Ledger', mark: 'LEDGER', headline: 'Above the avenue', enamel: 0x426277, ink: '#354e64' },
  coast: { title: 'Coast Weekly', mark: 'COAST', headline: 'Sails on the horizon', enamel: 0x39847e, ink: '#326560' },
};
type Edition = keyof typeof editions;
const stock = '#f8ebcc', darkInk = '#353b37';
const slope = 0.80, sin = Math.sin(slope), cos = Math.cos(slope);

// Each front page has a two-ink illustration that also reads at the scale of the street camera.
function illustration(c: CanvasRenderingContext2D, edition: Edition) {
  const ink = editions[edition].ink;
  function cut(color: string, d: string) { c.fillStyle = color; c.fill(new Path2D(d)); }
  c.fillStyle = '#e4cfad'; c.fillRect(12, 65, 168, 83);
  if (edition === 'maple') {
    cut(ink, 'M23 138V97L118 82L166 94V138Z');
    cut(stock, 'M31 112L112 100V127L31 136Z M123 100L154 106V128L123 125Z');
    cut(darkInk, 'M22 97L117 82L168 94L162 102L114 93L24 108Z');
    for (let i = 0; i < 5; i++) {
      const x = 26 + i * 18, y = 98 - i * 2.6;
      c.fillStyle = '#d48760'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 9, y - 1.2);
      c.lineTo(x + 7, y + 6.4); c.lineTo(x - 2, y + 7.8); c.fill();
    }
    cut(ink, 'M39 122L51 120V133L39 135Z M73 115L76 115V130L73 131Z M137 103L140 104V128L137 127Z');
    cut(darkInk, 'M12 141L110 127L180 139V148H12Z');
  } else if (edition === 'city') {
    cut('#a49e88', 'M12 137V106H27V91H41V122H56V83H72V132H93V102H108V93H121V120H136V86H152V112H180V148H12Z');
    cut(ink, 'M12 140H21V120H43V136H55V93H59V85H68V78H76V85H84V93H88V135H99V108H111V98H123V108H135V136H146V112H165V136H180V148H12Z');
    c.fillStyle = stock;
    for (const x of [63, 73]) c.fillRect(x, 96, 3, 33);
    for (const x of [105, 116, 126]) for (const y of [113, 121, 129]) c.fillRect(x, y, 4, 3);
  } else {
    cut(ink, 'M12 119Q42 109 77 119T143 117Q162 113 180 118V148H12Z');
    cut(stock, 'M47 118L91 76L90 116Z M98 82L124 113L98 115Z');
    cut(darkInk, 'M92 74H95V123H92Z M46 121L131 116L115 128L64 131Z');
    cut(stock, 'M16 135Q41 129 61 135L51 136Q32 133 16 137Z M98 138Q126 132 155 135L145 137Q118 136 98 140Z');
  }
}

function makePrint(edition: Edition) {
  const e = editions[edition];
  const canvas = document.createElement('canvas'); canvas.width = 384; canvas.height = 256;
  const c = canvas.getContext('2d')!;
  c.fillStyle = stock; c.fillRect(0, 0, 384, 256);
  c.fillStyle = darkInk; c.textAlign = 'center';
  c.font = 'bold 32px Georgia, serif'; c.fillText(e.title, 96, 39, 173);
  c.fillRect(10, 46, 172, 3); c.font = 'bold 9px sans-serif'; c.fillText('EMPIRE STREET  •  LOCAL EDITION', 96, 60);
  illustration(c, edition);
  c.fillStyle = darkInk; c.font = 'bold 19px Georgia, serif'; c.fillText(e.headline, 96, 170, 170);
  c.fillRect(12, 178, 168, 1); c.fillStyle = '#898476';
  for (const x of [13, 71, 128]) {
    for (let i = 0; i < 8; i++) c.fillRect(x, 187 + i * 6, 47 - ((x + i * 5) % 9), 2);
  }
  // The enamel side plate faces the street when the reader's door faces along the kerb.
  c.fillStyle = e.ink; c.fillRect(192, 0, 192, 160);
  c.strokeStyle = stock; c.lineWidth = 3; c.strokeRect(199, 8, 178, 144);
  c.fillStyle = stock; c.font = 'bold 13px sans-serif'; c.fillText('EMPIRE STREET', 288, 38);
  c.font = 'bold 46px Georgia, serif'; c.fillText(e.mark, 288, 94, 154);
  c.fillRect(247, 108, 82, 3); c.font = 'italic 16px Georgia, serif'; c.fillText('Local press', 288, 134);
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace; texture.anisotropy = 4;
  return new MeshLambertMaterial({ map: texture });
}

// The folded paper lies on the angled door. Its glass and the two enamel signs share geometry across cabinets.
function printGeometry() {
  const front = new PlaneGeometry(0.43, 0.54);
  const side = new PlaneGeometry(0.37, 0.273);
  function crop(g: PlaneGeometry, x: number, y: number, w: number, h: number) {
    const uv = g.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (x + uv.getX(i) * w) / 384, 1 - (y + (1 - uv.getY(i)) * h) / 256);
  }
  crop(front, 2, 2, 187, 248); crop(side, 194, 2, 188, 155);
  front.rotateX(-slope).translate(0, 1.025 + 0.027 * sin, 0.027 * cos);
  const left = side.clone().rotateY(-Math.PI / 2).translate(-0.291, 0.66, 0);
  side.rotateY(Math.PI / 2).translate(0.291, 0.66, 0);
  const merged = mergeGeometries([front, left, side])!;
  for (const g of [front, left, side]) g.dispose();
  return merged;
}
const printedFaces = printGeometry();
const papers = new Map<Edition, MeshLambertMaterial>();
function displayGlass() {
  const pane = new PlaneGeometry(0.485, 0.574, 4, 1);
  const pos = pane.getAttribute('position');
  const stops = [0, 0.44, 0.55, 0.66, 1], opacity = [0.09, 0.10, 0.56, 0.10, 0.12];
  const colors: number[] = [];
  // A soft strip of reflected sky falls diagonally across the otherwise clear cover.
  for (let i = 0; i < pos.count; i++) {
    const col = i % stops.length;
    const skew = col > 0 && col < stops.length - 1 ? pos.getY(i) * 0.31 : 0;
    pos.setX(i, (stops[col] - 0.5) * 0.485 + skew);
    colors.push(0.85, 0.94, 1, opacity[col]);
  }
  pane.setAttribute('color', new Float32BufferAttribute(colors, 4));
  return pane.rotateX(-slope).translate(0, 1.025 + 0.040 * sin, 0.040 * cos);
}
const pane = displayGlass();

/** Fit the cabinet to the existing kerbside obstacle, with the pull handle accessible from the pavement. */
export function newspaperBox(b: Builder, edition: Edition) {
  const enamel = editions[edition].enamel, frame = shade(enamel, -0.34), iron = 0x455052, nickel = 0xc2c5b8;
  const yaw = -Math.PI / 2;
  b.push(0, 0, 0, yaw);
  b.box(0.48, 0.068, 0.40, iron, 0, 0, -0.02, { r: 0.023 });
  b.box(0.32, 0.31, 0.28, frame, 0, 0.06, -0.04, { r: 0.022 });
  b.box(0.56, 0.065, 0.48, iron, 0, 0.35, 0, { r: 0.018 });
  b.fin([[-0.239,0.403], [0.232,0.403], [0.232,0.797], [-0.212,1.229], [-0.239,1.229]],
    0.557, enamel, 0, 0, 0, { ry: -Math.PI / 2 });
  for (const side of [-1, 1]) {
    b.box(0.011, 0.292, 0.383, frame, side * 0.278, 0.514, 0);
  }
  // Place each rail and folded sheet in the same plane as the slope of the door.
  function trim(w: number, h: number, d: number, color: number, dx: number, along: number, lift: number) {
    const cy = 1.025 + along * cos + lift * sin;
    b.box(w, h, d, color, dx, cy - h / 2, -along * sin + lift * cos, { rx: -slope });
  }
  trim(0.518, 0.607, 0.022, iron, 0, 0, 0.001);
  trim(0.447, 0.553, 0.012, 0xd9c9a8, 0.003, -0.001, 0.014);
  for (const dx of [-0.258, 0.258]) trim(0.028, 0.632, 0.05, frame, dx, 0, 0.024);
  for (const end of [-1, 1]) trim(0.506, 0.027, 0.046, nickel, 0, end * 0.301, 0.027);
  for (const dx of [-0.15, 0.15]) {
    b.cyl(0.025, 0.025, 0.112, iron, dx, 1.265 - 0.056, -0.211, { rz: Math.PI / 2, seg: 8 });
  }
  // A hinged collection door with a projecting U-pull and a coin slot beside it.
  b.box(0.38, 0.249, 0.018, frame, -0.047, 0.485, 0.235);
  b.box(0.347, 0.214, 0.014, enamel, -0.047, 0.502, 0.25);
  for (const dx of [-0.16, 0.065]) b.box(0.029, 0.035, 0.069, nickel, dx, 0.657, 0.28);
  b.box(0.25, 0.037, 0.035, iron, -0.047, 0.656, 0.315, { r: 0.012 });
  b.box(0.072, 0.135, 0.018, nickel, 0.201, 0.592, 0.244);
  b.box(0.042, 0.012, 0.008, iron, 0.201, 0.685, 0.256);
  b.pop();

  if (!papers.has(edition)) papers.set(edition, makePrint(edition));
  const group = new Group();
  group.name = 'news-box-' + edition;
  group.rotation.y = yaw;
  const print = new Mesh(printedFaces, papers.get(edition)!); print.receiveShadow = true;
  group.add(print, new Mesh(pane, windowGlass));
  return group;
}
