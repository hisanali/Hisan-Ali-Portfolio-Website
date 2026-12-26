// Painted names over the shops. Every name lives in one picture and every board in one mesh, so a
// whole town of signs costs a single draw call.

import * as THREE from 'three';
import { nightIntensity } from '../gfx/night';
import type { Trade } from './details';
import { fadeOut, sight, SIGHT_CUT } from './flock';
import { BUS_STOPS } from './plan';

type Board = Trade | 'place' | 'coast' | 'walk' | 'high' | 'rail' | 'works' | 'bus1' | 'bus2' | 'bus3' | 'bus4';
const stops = (k: number) => Object.values(BUS_STOPS).map(s => s.name).slice(k * 5, k * 5 + 5);
const NAMES: Record<Board, string[]> = {
  bread: ['Marlow & Rye', 'The Proving Drawer', 'Oat & Ember', 'Loaf Story', 'Crumb Corner'],
  tea: ['Kettle & Finch', 'The Second Cup', 'Steep House', 'Saffron Tea Room', 'Willow & Whistle'],
  book: ['Dog-Eared Books', 'The Paper Lantern', 'Foxglove Reads', 'Second Chapter', 'Ink & Idle'],
  flower: ['Petal & Post', 'Wild Stems', 'The Green Bucket', 'Bloom Street', 'Thistle & Moss'],
  fish: ['Tidewater Catch', 'The Silver Net', 'Salt & Scale', 'Harbour Fishery', 'Pike & Pepper'],
  key: ['Latch & Key', 'Turnbolt Hardware', 'The Mending Shop', 'Brass Tacks', 'Hinge & Hammer'],
  clock: ['Tick & Tumble', 'Halfpast Clocks', 'The Slow Hour', 'Pendulum House', 'Noon & Sons'],
  cheese: ['Rind & Rennet', 'The Yellow Wheel', 'Hollow Hill Dairy', 'Curd & Clover', 'Goat & Thyme'],
  music: ['Low Note Records', 'The Humming Room', 'String & Reed', 'Minor Key Music', 'Old Song Shop'],
  hat: ['Brim & Feather', 'The Tall Hat', 'Felt & Ribbon', 'Plume House', 'Mister Trilby'],
  boot: ['Cobble & Co.', 'Heel & Sole', 'The Good Boot', 'Lace & Leather', 'Puddle Shoes'],
  bottle: ['Fern & Phial', 'The Corner Chemist', 'Balm & Birch', 'Rosehip Remedies', 'Mortar Lane'],
  lamp: ['Glow & Gather', 'The Lamp Loft', 'Amber Lights', 'Wick & Wire', 'Candle Yard'],
  paper: ['Post & Parchment', 'Fold & Letter', 'The Stamp Drawer', 'Quill Paperworks', 'Dear Someone'],
  pot: ['Clay & Kiln', 'The Wobbly Pot', 'Slip & Glaze', 'Earthen House', 'Thumbprint Pottery'],
  wool: ['Knit & Nettle', 'The Yarn Basket', 'Lambswool Lane', 'Loop & Purl', 'Moth & Mitten'],
  toy: ['The Tin Rocket', 'Button Bear Toys', 'Spinning Top', 'Marble & Kite', 'Little Clockwork'],
  frame: ['The Crooked Frame', 'Gallery Nine', 'Paint & Patience', 'Studio Marigold', 'Canvas & Clay'],
  place: ['The Boathouse', 'Willow Tables', 'Rose Garden', 'Bandstand Green', 'The Great Lawn'],
  coast: ['Driftwood Café', 'The Long Pier', 'Lantern Marina', 'Surf School', 'Harbour Catch'],
  walk: ['Lantern Glade', 'Two Ways', 'Falls Basin', 'Summit Trail', 'Cloud Pass'],
  high: ['Cloud Hut', 'The Long Bell', 'Bell Chapel', 'Honey Loft', 'Mist Bridge'],
  rail: ['Airport Station', 'Westgate Halt', 'To the Trains', 'Ticket Office', 'Waiting Room'],
  works: ['Harbour Wharf', 'Alder & Sons Timber', 'Valley Joinery', 'Northgate Freight', "Cooper's Yard"],
  bus1: stops(0), bus2: stops(1), bus3: stops(2), bus4: stops(3),
};
const TRADES = Object.keys(NAMES) as Board[], COLS = 4, ROWS = 35;
const FACES = ['700 40px Georgia, "Times New Roman", serif', 'italic 700 40px Georgia, "Times New Roman", serif', '800 38px "Trebuchet MS", "Segoe UI", system-ui, sans-serif', '700 38px "Palatino Linotype", Palatino, Georgia, serif', '800 36px system-ui, sans-serif'];

export class Signs {
  readonly names: string[] = [];
  private used: Partial<Record<Trade, number>> = {};
  private pos: number[] = []; private nor: number[] = []; private uv: number[] = []; private col: number[] = []; private idx: number[] = [];
  private tint = new THREE.Color();

  /** The next name for a trade, so a street never repeats one before the whole list has been used. */
  next(trade: Trade) { const n = this.used[trade] ?? 0; this.used[trade] = n + 1; return n % NAMES[trade].length; }

  /** Paint a name on a board centred at x, y, z that faces `ry`. */
  add(trade: Board, which: number, x: number, y: number, z: number, ry: number, w: number, h: number, dark: boolean) {
    const cell = TRADES.indexOf(trade) * 5 + which, wide = Math.min(w, h * 8), tall = wide / 8;
    const u = (cell % COLS) / COLS, v = 1 - Math.floor(cell / COLS) / ROWS, c = Math.cos(ry), s = Math.sin(ry), base = this.pos.length / 3;
    this.names.push(NAMES[trade][which]);
    this.tint.setHex(dark ? 0xfbeccb : 0x46342a);
    for (const [px, py] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      this.pos.push(x + px * wide / 2 * c, y + py * tall / 2, z - px * wide / 2 * s); this.nor.push(s, 0, c);
      this.uv.push(u + (px + 1) / 2 / COLS, v - (1 - py) / 2 / ROWS); this.col.push(this.tint.r, this.tint.g, this.tint.b);
    }
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  mesh(small: boolean) {
    const canvas = document.createElement('canvas'), k = small ? 0.5 : 1;
    canvas.width = 2048 * k; canvas.height = ROWS * 64 * k;
    const g = canvas.getContext('2d')!;
    g.scale(k, k); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    TRADES.forEach((trade, t) => NAMES[trade].forEach((name, i) => {
      const cell = t * 5 + i, x = (cell % COLS + 0.5) * 512, y = (Math.floor(cell / COLS) + 0.5) * 64;
      g.font = FACES[cell % FACES.length];
      if ('letterSpacing' in g) g.letterSpacing = ['2px', '1px', '4px', '3px', '6px'][cell % 5];
      const words = cell % 5 === 4 ? name.toUpperCase() : name, w = g.measureText(words).width;
      g.save(); g.translate(x, y + 2); if (w > 440) g.scale(440 / w, 1);
      // A hand-lettered wobble: each name leans and sits a hair differently.
      g.rotate(Math.sin(cell * 2.7) * 0.007); g.fillText(words, 0, 0); g.restore();
      const half = Math.min(w, 440) / 2 + 14;
      if (cell % 3 === 0 && half < 214) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * (half + 8), y, 9, 5, s * 0.5, 0, 7); g.fill(); }
      else if (cell % 3 === 1 && half < 200) for (const s of [-1, 1]) g.fillRect(x + s * (half + 14) - 14, y - 2, 28, 4);
    }));
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const geo = new THREE.BufferGeometry();
    for (const [name, data, n] of [['position', this.pos, 3], ['normal', this.nor, 3], ['uv', this.uv, 2], ['color', this.col, 3]] as const) geo.setAttribute(name, new THREE.Float32BufferAttribute(data, n));
    geo.setIndex(this.idx);
    const mat = new THREE.MeshLambertMaterial({ map, vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, { uEye: sight.eye, uWho: sight.who, uSight: sight.radius, uLate: nightIntensity });
      shader.vertexShader = 'varying vec3 vSnowW;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSnowW = (modelMatrix * vec4(transformed, 1.)).xyz;');
      shader.fragmentShader = 'varying vec3 vSnowW; uniform vec3 uEye, uWho; uniform float uSight, uLate;\n' + shader.fragmentShader
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + SIGHT_CUT)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1., .86, .62) * uLate * .7;');
      fadeOut(mat, shader);
    };
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'shop-names'; mesh.receiveShadow = true;
    return mesh;
  }
}
