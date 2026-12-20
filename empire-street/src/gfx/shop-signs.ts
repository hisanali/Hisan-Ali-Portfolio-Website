import {tradeSculpture} from './trade-sculpture';
import * as THREE from 'three';
import { signBacklight } from './night';
import { raisedTitle, type LetterStyle } from './shop-letters';

// Sign painters work in the same coordinate system as the cut metal or timber behind the paint.
const W = 640, H = 176;
export const SIGN_ASPECT=W/H;
type Style = 'diner' | 'crest' | 'awning' | 'speed' | 'deco' | 'marquee' | 'works' | 'ribbon';
type Design = { style: Style; mark: string };
const designs: Record<string, Design> = {
  burger: { style: 'diner', mark: 'M4 25 Q6 7 26 7 Q45 7 48 25 Z M3 31 Q9 27 15 31 T27 31 T39 31 T49 31 M5 37 H47 M7 42 Q10 49 17 49 H36 Q44 49 46 42 Z M18 16 l1 -1 M27 13 l1 -1 M36 17 l1 -1' },
  coffee: { style: 'crest', mark: 'M7 23 H38 V30 Q38 43 23 43 Q8 43 7 30 Z M38 24 H42 Q51 25 46 32 Q43 35 37 35 M6 48 H43 M17 17 Q12 13 18 8 M27 16 Q23 11 29 5' },
  pizza: { style: 'diner', mark: 'M5 13 Q23 1 47 11 L28 48 Z M8 18 Q24 8 43 15 M19 23 a3 3 0 1 0 .1 0 M30 28 a3 3 0 1 0 .1 0' },
  bakery: { style: 'crest', mark: 'M26 49 V10 M26 27 Q10 25 11 13 Q23 15 26 27 Z M26 39 Q10 38 9 26 Q22 26 26 39 Z M26 33 Q41 32 43 20 Q30 20 26 33 Z M26 20 Q38 15 36 5 Q26 8 26 20 Z' },
  supermarket: { style: 'awning', mark: 'M5 25 H47 L41 45 H11 Z M13 24 L22 10 M39 24 L30 10 M18 30 l2 10 M26 30 v10 M34 30 l-2 10' },
  icecream: { style: 'awning', mark: 'M11 25 Q7 19 13 15 Q13 4 24 6 Q34 1 39 14 Q46 16 42 25 Q38 30 34 25 Q28 31 22 25 Q16 30 11 25 Z M13 30 L26 50 L39 30 M20 33 l9 10 M30 32 l-6 7' },
  carwash: { style: 'speed', mark: 'M4 35 L8 24 L12 17 H36 L42 25 L48 28 V38 H4 Z M9 25 H40 M12 32 h4 M37 32 h5 M11 39 v4 M41 39 v4 M39 9 h8 M43 5 v8' },
  petrol: { style: 'speed', mark: 'M7 46 H35 M10 44 V9 H32 V44 M14 14 H28 V25 H14 Z M33 22 Q40 22 40 32 V37 Q40 44 46 40 V20 L40 13' },
  fashion: { style: 'ribbon', mark: 'M22 14 Q21 7 27 7 Q35 7 32 14 Q31 18 26 20 V24 L5 37 Q2 40 7 41 H45 Q50 40 47 37 L26 24' },
  electronics: { style: 'works', mark: 'M30 3 L10 29 H24 L21 49 L43 20 H28 Z' },
  cinema: { style: 'marquee', mark: 'M26 3 L32 18 L49 19 L36 30 L41 47 L26 37 L11 47 L16 30 L3 19 L20 18 Z' },
  gym: { style: 'speed', mark: 'M4 20 v12 M10 13 v26 M16 9 v34 M17 26 h18 M36 9 v34 M42 13 v26 M48 20 v12' },
  furniture: { style: 'crest', mark: 'M6 28 V17 Q6 12 12 12 H39 Q46 12 46 18 V28 M6 27 Q1 24 2 31 L4 40 H48 L50 31 Q50 25 44 27 L41 33 H11 Z M9 41 L7 46 M43 41 L45 46' },
  hotel: { style: 'deco', mark: 'M23 21 A9 9 0 1 1 22 12 A9 9 0 0 1 23 21 Z M22 21 L43 43 L48 38 M36 36 L41 31' },
  factory: { style: 'works', mark: 'M4 45 V26 L18 18 V26 L31 18 V29 H46 V45 Z M37 25 V9 H43 L45 26 M11 34 v5 M20 34 v5 M29 34 v5' },
  warehouse: { style: 'works', mark: 'M5 18 L26 7 L47 18 V37 L26 48 L5 37 Z M5 18 L26 29 L47 18 M26 29 V48 M15 13 L37 24 V32' },
  mall: { style: 'deco', mark: 'M4 43 H48 M8 39 V18 L26 7 L44 18 V39 M14 39 V25 Q18 18 22 25 V39 M30 39 V25 Q34 18 38 25 V39' },
  airport: { style: 'speed', mark: 'M26 3 Q30 4 29 20 L48 32 V36 L29 29 L28 40 L34 45 V48 L26 45 L18 48 V45 L24 40 L23 29 L4 36 V32 L23 20 Q22 5 26 3 Z' },
  noodles: { style: 'ribbon', mark: 'M5 26 H47 Q46 44 26 46 Q6 44 5 26 Z M15 49 H37 M29 22 L45 4 M34 23 L49 9 M13 22 Q15 15 21 18 Q25 11 30 19' },
  arcade: { style: 'speed', mark: 'M7 30 H45 V45 H7 Z M26 30 V15 M26 6 a5 5 0 1 0 .1 0 M14 37 h5 M16.5 34.5 v5 M33 36 a2 2 0 1 0 .1 0 M39 39 a2 2 0 1 0 .1 0' },
  boba: { style: 'awning', mark: 'M12 14 H40 L36 48 H16 Z M9 14 H43 M27 14 L34 2 M19 41 a2.5 2.5 0 1 0 .1 0 M26 43 a2.5 2.5 0 1 0 .1 0 M33 41 a2.5 2.5 0 1 0 .1 0 M22 35 a2.5 2.5 0 1 0 .1 0 M30 35 a2.5 2.5 0 1 0 .1 0' },
  florist: { style: 'crest', mark: 'M26 27 Q9 34 12 20 Q0 11 14 10 Q19 0 26 10 Q38 0 40 12 Q51 17 39 23 Q43 37 29 29 M26 24 V49 M26 43 Q15 43 12 33 Q22 33 26 43 Z M24 19 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0' },
  games: { style: 'works', mark: 'M7 19 Q10 13 19 16 H33 Q43 12 46 21 L49 35 Q49 43 42 39 L34 32 H18 L10 39 Q3 42 4 35 Z M16 20 V29 M12 25 H21 M35 22 h1 M40 27 h1' },
  watches: { style: 'deco', mark: 'M17 15 L19 5 H33 L35 15 M17 38 L19 48 H33 L35 38 M26 12 A14 14 0 1 0 26.1 12 M26 18 V26 L33 29' },
  sweets: { style: 'awning', mark: 'M13 25 Q16 13 27 15 Q40 16 39 28 Q37 39 25 38 Q13 37 13 25 Z M13 22 L3 16 V35 L14 30 M39 22 L49 16 V35 L38 30 M20 32 L32 19' },
  books: { style: 'ribbon', mark: 'M26 15 Q17 8 4 11 V38 Q16 35 26 43 Q36 35 48 38 V11 Q35 8 26 15 Z M26 16 V42 M9 18 Q17 17 22 21 M30 21 Q36 17 43 18' },
};

// The second line describes what's behind the door, even where the brand
// already includes the shop category. Keep listing status on vacant shops.
const bylines:Record<string,string>={
  burger:'Burger Grill', coffee:'Espresso Bar', pizza:'Hot Slices',
  bakery:'Bread · Pastry', supermarket:'Fresh Market', icecream:'Scoops · Cones',
  carwash:'Wash · Polish', petrol:'Fuel Station', fashion:'Clothing Studio',
  electronics:'Tech Store', cinema:'Box Office', gym:'Fitness Club',
  furniture:'Home Furnishings', hotel:'Rooms · Suites', factory:'Production Works',
  warehouse:'Freight Depot', mall:'Shopping Gallery', airport:'Departures',
  noodles:'Noodle Bar', arcade:'Games · Prizes', boba:'Bubble Tea',
};

function outline(style: Style) {
  const s = new THREE.Shape();
  const polygon = (points: number[][]) => {
    s.moveTo(points[0][0], points[0][1]);
    for (const [x, y] of points.slice(1)) s.lineTo(x, y);
  };
  switch (style) {
    case 'diner':
      s.moveTo(14, 65); s.lineTo(43, 55); s.bezierCurveTo(65, -1, 142, 1, 166, 40);
      s.lineTo(620, 28); s.quadraticCurveTo(637, 28, 630, 48); s.lineTo(600, 129);
      s.lineTo(167, 142); s.bezierCurveTo(133, 177, 69, 170, 46, 128); s.lineTo(23, 125);
      s.lineTo(19, 108); s.lineTo(34, 106); s.lineTo(31, 98); s.lineTo(10, 96); break;
    case 'crest':
      s.moveTo(13, 56); s.lineTo(67, 46); s.quadraticCurveTo(81, 30, 116, 32);
      s.bezierCurveTo(226, 33, 239, 12, 320, 10); s.bezierCurveTo(401, 12, 414, 33, 524, 32);
      s.quadraticCurveTo(559, 30, 573, 46); s.lineTo(627, 56); s.lineTo(627, 129);
      s.quadraticCurveTo(596, 132, 580, 147); s.quadraticCurveTo(426, 145, 320, 163);
      s.quadraticCurveTo(214, 145, 60, 147); s.quadraticCurveTo(43, 132, 13, 129); break;
    case 'awning':
      s.moveTo(12, 65); s.quadraticCurveTo(14, 28, 56, 28); s.lineTo(584, 28);
      s.quadraticCurveTo(626, 28, 628, 65); s.lineTo(628, 129);
      for (let x = 628; x > 12; x -= 44) s.quadraticCurveTo(x - 22, 174, x - 44, 129);
      s.lineTo(12, 65); break;
    case 'speed': polygon([[9,126],[44,49],[153,24],[629,24],[585,127],[485,148],[9,148]]); break;
    case 'deco': polygon([[10,68],[44,68],[44,50],[91,50],[91,35],[238,35],[253,22],[300,22],[320,7],[340,22],[387,22],[402,35],[549,35],[549,50],[596,50],[596,68],[630,68],[630,128],[560,128],[550,141],[389,141],[375,151],[265,151],[251,141],[90,141],[80,128],[10,128]]); break;
    case 'marquee': polygon([[12,62],[48,62],[60,36],[233,36],[255,19],[296,19],[320,8],[344,19],[385,19],[407,36],[580,36],[592,62],[628,62],[608,143],[381,143],[363,159],[277,159],[259,143],[32,143]]); break;
    case 'works': polygon([[11,60],[41,30],[486,30],[500,41],[624,41],[624,118],[595,146],[163,146],[149,135],[11,135]]); break;
    case 'ribbon':
      s.moveTo(10, 35); s.quadraticCurveTo(96, 47, 159, 35); s.quadraticCurveTo(313, 8, 485, 34);
      s.quadraticCurveTo(554, 44, 630, 32); s.lineTo(614, 86); s.lineTo(630, 136);
      s.quadraticCurveTo(553, 125, 482, 138); s.quadraticCurveTo(316, 165, 158, 139);
      s.quadraticCurveTo(91, 129, 10, 142); s.lineTo(27, 90); break;
  }
  s.closePath();
  return s.getPoints(7);
}

const cream = '#fff0c8';
const golden = '#ffce78';
type Paint = CanvasRenderingContext2D;

function line(ctx: Paint, x: number, y: number, x2: number, y2: number, color: string, width: number) {
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
}

function disc(ctx: Paint, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function lettering(ctx: Paint, text: string, x: number, y: number, room: number, size: number, font: string, color: string) {
  ctx.font = font.replace('SIZE', size + 'px');
  const fit = Math.min(1, room / Math.max(1, ctx.measureText(text).width));
  ctx.font = font.replace('SIZE', Math.floor(size * fit) + 'px');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function logo(ctx: Paint, mark: string, x: number, y: number, size: number, color: string) {
  ctx.save(); ctx.translate(x - size / 2, y - size / 2); ctx.scale(size / 52, size / 52);
  ctx.strokeStyle = color; ctx.lineWidth = 3.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.stroke(new Path2D(mark)); ctx.restore();
}

/** The same trade mark identifies the business on its building and pavement sign. */
export function paintTradeMark(ctx: Paint, id: string, x: number, y: number, size: number, color: string) {
  const design = designs[id];
  if (design) logo(ctx, design.mark, x, y, size, color);
}

function titleCase(name: string) {
  return name.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

function luminance(color: THREE.Color) {
  return 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;
}

function paintSign(ctx: Paint, glow: Paint | undefined, design: Design, path: Path2D, name: string, kind: string, bg: string, fg: string, width: number, height: number) {
  const { style, mark } = design;
  const deep = new THREE.Color(bg).lerp(new THREE.Color('#212029'), 0.69).getStyle();
  const enamel = new THREE.Color(bg), letteringColor = new THREE.Color(fg);
  const darkInk = luminance(letteringColor) < luminance(enamel);
  if (!darkInk) {
    letteringColor.lerp(new THREE.Color(cream), 0.24);
    enamel.lerp(new THREE.Color('#211b24'), 0.26);
    // Fine type also needs contrast on the lighter ice cream and Bubblegum colourways.
    const maxLuminance = (luminance(letteringColor) + 0.05) / 4.5 - 0.05;
    enamel.multiplyScalar(Math.min(1, maxLuminance / Math.max(0.001, luminance(enamel))));
  }
  const ink = letteringColor.getStyle(), base = enamel.getStyle();
  const sale = name === 'FOR SALE';
  // Bleed the enamel to the edge of the extrusion; the geometry itself cuts out the silhouette.
  ctx.fillStyle = deep; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.clip(path);
  // Baked enamel and a rolled metal edge stay readable under both cameras.
  const enamelWash=ctx.createLinearGradient(0,0,0,H);
  enamelWash.addColorStop(0,enamel.clone().lerp(new THREE.Color(cream),.055).getStyle());
  enamelWash.addColorStop(.42,base);
  enamelWash.addColorStop(1,enamel.clone().multiplyScalar(.61).getStyle());
  ctx.fillStyle = enamelWash; ctx.fill(path);
  ctx.lineJoin = 'round'; ctx.strokeStyle = deep; ctx.lineWidth = 14; ctx.stroke(path);
  const edging=ctx.createLinearGradient(0,0,0,H);
  const alloy=style==='works'||style==='speed'?'#adbcc4':'#c89958';
  edging.addColorStop(0,cream);
  edging.addColorStop(.32,alloy);
  edging.addColorStop(.63,'#82583d');
  edging.addColorStop(.88,cream);
  edging.addColorStop(1,alloy);
  ctx.strokeStyle = edging; ctx.lineWidth = 7; ctx.stroke(path);
  if (glow) {
    glow.strokeStyle = darkInk ? cream : ink; glow.lineWidth = 2.4; glow.lineJoin = 'round';
    glow.shadowColor = glow.strokeStyle; glow.shadowBlur = 5; glow.stroke(path);
  }
  let title!: THREE.Mesh;
  const mount = (text: string, x: number, baseline: number, room: number, size: number, style: LetterStyle, color: string) => {
    title = raisedTitle(ctx, text, x, baseline + 5, room, size, style, color, width, height);
  };
  const subtitle = kind.toUpperCase();
  if (style === 'diner') {
    for (const [y, end] of [[66, 54], [82, 58], [98, 50]]) line(ctx, 11, y, end, y - 2, ink, 5);
    disc(ctx, 106, 87, 66, ink); disc(ctx, 106, 87, 60, deep);
    logo(ctx, mark, 106, 83, 86, golden);
    ctx.save(); ctx.translate(383, 92); ctx.rotate(-0.027);
    mount(name, 0, subtitle ? 11 : 18, 402, 56, 'slanted', ink);
    if (subtitle) lettering(ctx, subtitle, 0, 34, 343, 21, 'bold SIZE Arial', ink);
    ctx.restore();
  } else if (style === 'crest' || style === 'deco') {
    const deco = style === 'deco';
    for (const side of [-1, 1]) {
      for (let i = 0; mark && i < (deco ? 3 : 2); i++) {
        const end = deco ? 213 : 94;
        line(ctx, 320 + side * (deco ? 284 - i * 12 : 157 - i * 17), 56 + i * 5,
          320 + side * (deco ? end - i * 12 : end - i * 13), 56 + i * 5, ink, 2.5);
      }
    }
    logo(ctx, mark, 320, deco ? 34 : 33, deco ? 33 : 35, ink);
    mount(sale || deco ? name : titleCase(name), mark ? 320 : 344, 112, mark ? 506 : 473, deco ? 52 : 61, 'serif', ink);
    if (subtitle) lettering(ctx, subtitle, 320, 141, 347, 17, 'bold SIZE Arial', ink);
  } else if (style === 'awning') {
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 ? deep : ink; ctx.fillRect(i * 44 - 10, 29, 44, 14);
    }
    disc(ctx, 81, 94, 39, ink); logo(ctx, mark, 81, 92, 58, darkInk ? cream : deep);
    mount(sale ? name : titleCase(name), 375, subtitle ? 106 : 114, 424, 56, 'serif', ink);
    if (subtitle) lettering(ctx, subtitle, 366, 131, 349, 17, 'bold SIZE Arial', ink);
    for (let x = 34; x < 628; x += 44) disc(ctx, x, 142, 3, ink);
  } else if (style === 'speed' || style === 'works') {
    const speed = style === 'speed';
    ctx.fillStyle = deep;
    const badge = new Path2D(speed ? 'M10 150 L49 38 L175 19 L123 150Z' : 'M9 28 H139 L117 148 H9 Z'); ctx.fill(badge);
    line(ctx, speed ? 166 : 138, 29, speed ? 119 : 118, 143, ink, 4);
    logo(ctx, mark, speed ? 92 : 75, 88, 76, darkInk ? cream : ink);
    mount(name, speed ? 360 : 372, subtitle ? 102 : 112, speed ? 386 : 421, 56, speed ? 'slanted' : 'block', ink);
    if (subtitle) lettering(ctx, subtitle, speed ? 375 : 366, 125, 335, 18, 'bold SIZE Arial', ink);
    if (speed) {
      for (let i = 0; i < 3; i++) line(ctx, 570 + i * 11, 128, 600 + i * 11, 58, ink, 3.5);
    } else {
      for (const [x, y] of [[32, 60], [31, 116], [600, 60], [591, 123]]) disc(ctx, x, y, 3.5, ink);
    }
  } else if (style === 'marquee') {
    ctx.fillStyle = cream; ctx.fill(new Path2D('M50 70 H590 L578 122 H62 Z'));
    mount(name, 334, 119, 449, 49, 'serif', deep);
    if (sale || !mark) lettering(ctx, subtitle, 320, 55, 183, 18, 'bold SIZE Arial', ink);
    else logo(ctx, mark, 320, 44, 39, golden);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        for (const y of [56, 133]) {
          const x = 320 + side * (51 + i * 31);
          disc(ctx, x, y, 3.8, golden);
          if (glow) disc(glow, x, y, 4, golden);
        }
      }
    }
  } else {
    if(mark) for (const side of [-1, 1]) {
      line(ctx, 320 + side * 282, 55, 320 + side * 176, 49, ink, 2.5);
      line(ctx, 320 + side * 282, 117, 320 + side * 177, 123, ink, 2.5);
    }
    logo(ctx, mark, 87, 87, 68, ink);
    mount(sale ? name : titleCase(name), 379, subtitle ? 104 : 110, 419, 60, 'italic', ink);
    if (subtitle) lettering(ctx, subtitle, 368, 130, 320, 17, 'bold SIZE Arial', ink);
  }
  ctx.restore();
  return title;
}

function surface() {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  return canvas.getContext('2d')!;
}

function texture(ctx: Paint) {
  const map = new THREE.CanvasTexture(ctx.canvas);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  return map;
}

/** Cut, print and mount a trade-specific sign once, when its shop shell is built. */
export function shopSign(id: string, name: string, kind: string, bg: string, fg: string, width: number, height: number, lit: boolean) {
  const design = designs[id] ?? { style: 'crest', mark: '' };
  const sculpture = (lit || kind) && name !== 'FOR SALE' ? tradeSculpture(id) : undefined;
  const points = outline(design.style);
  const path = new Path2D();
  path.moveTo(points[0].x, points[0].y);
  for (const p of points.slice(1)) path.lineTo(p.x, p.y);
  path.closePath();
  const face = surface(), glow = lit ? surface() : undefined;
  const caption = lit && kind && !/for sale/i.test(kind) ? bylines[id] ?? kind : kind;
  const title = paintSign(face, glow, sculpture ? {...design,mark:''} : design, path, name, caption, bg, fg, width, height);
  const shape = new THREE.Shape(points.map(p => new THREE.Vector2((p.x / W - 0.5) * width, (0.5 - p.y / H) * height)));
  const depth = width * 0.021;
  const lip = Math.min(.016,height*.012);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth:depth-2*lip, bevelEnabled:true, bevelThickness:lip, bevelSize:lip, bevelSegments:1
  });
  geometry.translate(0, 0, lip-depth);
  const pos = geometry.getAttribute('position'), normals = geometry.getAttribute('normal'), uv = geometry.getAttribute('uv');
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, 0.5 + pos.getX(i) / width, 0.5 + pos.getY(i) / height);
    const shade = normals.getZ(i) > 0.9 ? 1 : 0.31 + Math.max(0, normals.getY(i)) * 0.20;
    colors.fill(shade, i * 3, i * 3 + 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.MeshBasicMaterial({ map: texture(face), vertexColors: true });
  material.userData.ownTexture = true;
  const sign = new THREE.Mesh(geometry, material);
  sign.name = 'shop-sign-' + id;
  sign.add(title);
  if(sculpture){
    const {style}=design;
    const wing=style==='crest'||style==='deco'||style==='marquee';
    const anchor=wing?22:style==='diner'?102:style==='works'?73:85;
    sculpture.position.set(width*(anchor/W-.5),0,.018);
    sculpture.scale.setScalar(height*(wing?1.04:.91));
    sign.add(sculpture);
  }
  if (glow) {
    const rim = signBacklight(width, height, texture(glow));
    rim.position.z = 0.014; sign.add(rim);
  }
  return sign;
}
