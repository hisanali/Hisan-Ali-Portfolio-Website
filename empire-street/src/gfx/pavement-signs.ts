import * as THREE from 'three';
import type { BusinessDef } from '../config/types';
import { Builder, shade } from './builder';
import { paintTradeMark } from './shop-signs';

type Paint = CanvasRenderingContext2D;
const W = 144, H = 192;
const paper = '#fff0cb', chalk = '#f3e8cb';

function fill(c: Paint, color: string, path: string) {
  c.fillStyle = color;
  c.fill(new Path2D(path));
}

function type(c: Paint, text: string, y: number, font: string, color: string) {
  c.font = font;
  c.textAlign = 'center';
  c.fillStyle = color;
  c.save();
  c.translate(W / 2, y);
  const width = c.measureText(text).width;
  if (width > W - 16) c.scale((W - 16) / width, 1);
  c.fillText(text, 0, 0);
  c.restore();
}

function wash(c: Paint, color: string) {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
}

function diner(c: Paint) {
  wash(c, paper);
  c.fillStyle = '#ab4032';
  for (const y of [0, H - 14]) {
    for (let x = 0; x < W; x += 16) {
      c.fillRect(x, y, 8, 7); c.fillRect(x + 8, y + 7, 8, 7);
    }
  }
  type(c, 'BURGERS', 48, '900 31px Arial', '#913a2f');
  // A cut-paper burger, with enough separation to read from the street camera.
  fill(c, '#d98c38', 'M17 100 Q22 59 71 59 Q117 57 128 100 Q71 105 17 100Z');
  fill(c, '#f8d78c', 'M43 80 q4 -7 9 -5 q1 5 -9 5 M68 69 q3 -5 8 -4 q1 5 -8 4 M95 80 q1 -6 7 -4 q0 5 -7 4');
  fill(c, '#596e44', 'M15 105 Q27 98 40 105T67 104T95 105T128 104 L125 113 Q113 117 98 111T67 112T40 114T17 114Z');
  fill(c, '#723f31', 'M17 115 Q36 108 59 113L126 114Q134 129 121 132H28Q17 131 17 115Z');
  fill(c, '#f4b64e', 'M28 113 L111 115 L92 126 L81 120 L62 129Z');
  fill(c, '#d98c38', 'M20 135Q76 139 125 134Q121 150 106 150H41Q25 150 20 135Z');
  type(c, 'PATTY PALACE', 169, 'bold 13px Arial', '#73372b');
}

function chalkMenu(c: Paint, bakery: boolean) {
  wash(c, bakery ? '#443e36' : '#284439');
  c.strokeStyle = '#a99f7d';
  c.lineWidth = 1.6;
  c.strokeRect(5, 5, W - 10, H - 10);
  if (bakery) {
    type(c, 'Bakery', 43, 'italic bold 35px Georgia', chalk);
    c.save(); c.translate(72, 98); c.rotate(-0.39);
    fill(c, '#e8bb79', 'M-54 7 Q-55 -13 -34 -18 Q-10 -27 26 -19 Q50 -16 55 0 Q58 15 38 20 Q9 28 -27 23 Q-48 21 -54 7Z');
    fill(c, '#aa744a', 'M-37 9 Q-29 20 -5 20 Q34 22 50 8 Q37 26 -5 25 Q-29 25 -37 9Z');
    for (const x of [-28, -6, 17]) {
      c.save(); c.translate(x, 0);
      fill(c, '#fff0c7', 'M-6 -14Q2 -12 11 8Q0 5 -6 -14Z'); c.restore();
    }
    c.restore(); type(c, 'Golden Crumb', 159, 'italic 19px Georgia', chalk);
  } else {
    type(c, 'Coffee', 44, 'italic bold 38px Georgia', chalk);
    fill(c, '#e8dcc0', 'M29 81Q62 73 98 81L95 108Q89 123 65 124Q40 122 34 109Z');
    fill(c, '#e8dcc0', 'M96 86 Q124 78 119 98 Q117 109 98 111 L99 104 Q115 98 112 91 Q108 86 98 93Z');
    fill(c, '#95694e', 'M34 82Q61 73 92 81Q74 91 34 82Z');
    fill(c, '#faecd2', 'M55 80Q60 76 67 81Q74 75 81 79Q78 83 66 85Z');
    fill(c, '#d0a76b', 'M23 126Q67 134 109 124Q103 137 67 138Q35 137 23 126Z');
    c.strokeStyle = '#d8caa7'; c.lineWidth = 2.3; c.lineCap = 'round';
    c.stroke(new Path2D('M57 70C47 63 63 61 57 54M71 69C64 62 78 57 71 52'));
    type(c, 'Bean Scene', 159, 'italic 20px Georgia', chalk);
  }
  fill(c, '#c0a470', 'M31 169H64L66 171H31Z M78 169H113V171H78Z M69 170L72 167L75 170L72 173Z');
}

function boutique(c: Paint) {
  wash(c, '#eee2ce');
  type(c, 'THREAD & CO.', 26, 'bold 14px Georgia', '#423d39');
  fill(c, '#c78f78', 'M12 41H89V134H12Z');
  fill(c, '#d3bd9e', 'M92 41H132V134H92Z');
  fill(c, '#316665', 'M49 57L61 52Q73 62 85 52L98 57L118 76L104 90L96 84L97 126Q75 129 49 126L49 84L40 91L26 77Z');
  fill(c, '#224e4c', 'M50 82L53 93L52 120L92 120L95 125Q75 128 49 125Z M61 53Q73 65 85 53Q78 72 66 61Z');
  type(c, 'The Tee', 169, 'italic 32px Georgia', '#433d39');
}

function cinema(c: Paint) {
  wash(c, '#233d49');
  c.fillStyle = '#e7b37f'; c.fillRect(7, 7, 130, 123);
  fill(c, '#fff0b5', 'M104 22a13 13 0 1 0 .1 0Z');
  fill(c, '#748a85', 'M7 99L36 73L50 83L81 56L117 85L137 69V109H7Z');
  fill(c, '#396e75', 'M7 108L62 90L86 97L137 85V130H7Z');
  fill(c, '#f7eacb', 'M102 104L106 75H112L116 104Z');
  fill(c, '#a9503d', 'M105 86H113L114 92H104Z M103 75L109 68L115 75Z');
  // Match the red floatplane and lighthouse in the in-game short.
  c.save(); c.translate(49, 54); c.rotate(-0.13);
  fill(c, '#593e35', 'M-10 3H-7V14H-10Z M11 3H14V14H11Z M25 -10H28V10H25Z');
  fill(c, '#faf0c8', 'M-20 13H21L28 10L22 18H-16Z');
  fill(c, '#ac4235', 'M-32 -9L-29 -21H-24L-17 -8H10Q19 -8 25 -1L18 5H-18L-33 -3Z');
  fill(c, '#d5e8d7', 'M-9 -8L-4 -16H7L15 -8Z');
  fill(c, '#f4bb63', 'M-21 -7L6 -10L19 -7L7 -4L-20 -4Z');
  c.restore();
  type(c, 'COASTAL', 156, '900 27px Arial', paper);
  type(c, 'AIR', 183, '900 29px Arial', paper);
}

const headings: Record<string, string> = {
  supermarket: 'Market', electronics: 'Electronics', gym: 'Day passes', furniture: 'Furniture',
  hotel: 'Reception', carwash: 'Car wash', petrol: 'Fuel', factory: 'Works', warehouse: 'Freight',
  mall: 'Arcade', airport: 'Departures', pizza: 'Pizza', icecream: 'Ice cream',
  noodles: 'Noodles', arcade: 'Tokens', boba: 'Bubble tea',
};

function poster(def: BusinessDef, theme: BusinessDef['theme']) {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d')!;
  switch (def.id) {
    case 'burger': diner(c); break;
    case 'coffee': chalkMenu(c, false); break;
    case 'bakery': chalkMenu(c, true); break;
    case 'supermarket':
      wash(c, '#f3e5c6');
      type(c, 'Fresh Basket', 39, 'bold italic 24px Georgia', '#345c46');
      fill(c, '#53774f', 'M15 77Q20 46 56 56Q49 79 20 81Z M67 74Q83 42 113 53Q102 77 73 81Z');
      for (const [x,y,r,tint] of [[40,91,21,'#c85541'],[74,84,22,'#ecac41'],[103,96,21,'#a4ab55']] as const) {
        c.fillStyle = tint; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
      }
      fill(c, '#aa7851', 'M14 103L131 103L121 139H25Z');
      fill(c, '#d2a775', 'M18 107H128L126 113H20Z M22 122H124L122 129H24Z');
      type(c, 'PRODUCE', 169, '900 24px Arial', '#345c46');
      break;
    case 'fashion': boutique(c); break;
    case 'icecream':
      wash(c, '#f6e8cf');
      type(c, 'Polar Scoop', 34, 'italic bold 23px Georgia', '#92495a');
      fill(c,'#87b3a4','M8 46H136V151H8Z');
      fill(c,'#cf9456','M48 100H95L76 143Z');
      fill(c,'#ac7553','M56 105L80 130L77 136L54 110Z M63 103L84 124L87 119L71 103Z');
      fill(c,'#db8b96','M42 97Q34 88 51 78Q44 67 59 61Q69 57 67 48Q84 49 85 65Q99 69 92 79Q108 94 94 102Q69 111 42 97Z');
      fill(c,'#fff1d9','M44 85Q75 94 91 80Q101 90 83 94Q61 101 41 93Z M53 74Q73 78 83 65Q87 79 66 81Z');
      type(c,'SOFT SERVE',178,'bold 18px Arial','#485e58'); break;
    case 'cinema': cinema(c); break;
    default:
      wash(c, '#f4e9d3');
      c.fillStyle = theme.signBg; c.fillRect(8, 8, W - 16, 118);
      paintTradeMark(c, def.id, W / 2, 67, 83, theme.signFg);
      type(c, headings[def.id] ?? def.kind, 161, 'bold 25px Georgia', '#393d3e');
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new THREE.MeshLambertMaterial({ map });
  material.userData.ownTexture = true;
  return material;
}

/** The panels lean towards a shared hinge. Both printed sides share one draw call. */
export function pavementSign(b: Builder, def: BusinessDef, theme: BusinessDef['theme'], x: number) {
  const timber = ['coffee', 'bakery', 'supermarket'].includes(def.id);
  const frame = timber ? 0x926844 : def.id === 'fashion' ? 0xa28a60 : 0x536063;
  const slope = 0.165, yaw = -0.2, z = 0.32;
  const depth = (y: number) => 0.184 - Math.tan(slope) * y;
  const positions: number[] = [], uv: number[] = [], indices: number[] = [];
  b.push(x, 0, z, yaw);
  for (const side of [-1, 1]) {
    const rx = -side * slope;
    for (const px of [-0.266, 0.266]) {
      b.box(0.047, 1.015, 0.044, frame, px, 0, side * depth(0.5075), { rx });
    }
    for (const y of [0.175, 0.956]) {
      b.box(0.49, 0.048, 0.043, frame, 0, y - 0.024, side * depth(y), { rx });
    }
    // The print is the surface of the inset panel; it never shares a plane with a backing face.
    const v = positions.length / 3;
    for (const y of [0.189, 0.944]) {
      for (const px of [-0.248, 0.248]) positions.push(side * px, y, side * (depth(y) + 0.005));
    }
    uv.push(0, 0, 1, 0, 0, 1, 1, 1);
    indices.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
  }
  const hingeLength = 0.584;
  b.cyl(0.024, 0.024, hingeLength, 0xb19c72, 0, 0.989 - hingeLength / 2, 0, { rz: Math.PI / 2, seg: 8 });
  for (const px of [-0.266, 0.266]) {
    b.box(0.024, 0.024, 2 * depth(0.44), shade(frame, -0.25), px, 0.434, 0);
  }
  b.pop();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const print = new THREE.Mesh(geometry, poster(def, theme));
  print.name = 'pavement-sign-' + def.id;
  print.receiveShadow = true;
  print.rotation.y = yaw;
  print.position.set(x, 0, z);
  return print;
}
