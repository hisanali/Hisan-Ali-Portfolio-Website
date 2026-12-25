// Desert buggy: a light tube frame with long soft arms at each corner. It floats over what the others bump into.
import { hub, loft, solidOf } from './shape.js';
export { rig } from './rig.js';
const cg = [-0.3, 3.3, 0], G = { R: 2.25, W: 1.5, wheelX: 5.2, axleY: 2.1, wheelZ: 4.1, cg, maxSteer: 0.52, rise: 3.4 };
const tub = { mat: 'shell', r: 0.4, secs: [[8.1, 2.75, 3.15, 0.55], [7.2, 2.35, 3.5, 0.82], [4.0, 2.3, 3.95, 0.86], [3.1, 2.3, 4.1, 1.15], [1.9, 2.3, 4.25, 2.05], [-1.9, 2.3, 4.25, 2.15], [-3.0, 2.3, 4.2, 1.3], [-4.0, 2.3, 4.1, 0.86], [-7.2, 2.4, 3.7, 0.8]] };
export const parts = {
  more: [[0, 8.35, 8.98, 3.35, 4.08, 0.4, 1.1], [0, -1.65, 0.1, 4.0, 6.0, 0, 0.62], [0, -5.0, -4.2, 4.9, 5.55, 0, 0.36], [0, -8.35, -8.0, 3.3, 3.7, 0.3, 1.2]],
  boxes: [
    ['housing', -6.2, -3.6, 3.9, 4.95, 0, 0.62, 0.12], ['steel', -5.9, -3.9, 4.35, 4.85, 0.6, 0.95, 0.1], // engine and its two heads
    ['mud', -1.95, 0.35, 6.66, 6.78, 0, 1.5, 0.04], // roof panel
    ['steel', 3.4, 7.3, 2.22, 2.36, 0, 0.56, 0.05], // skid plate
  ],
  tubes: [
    ['frame', 0.13, [[-2.2, 3.9, 1.95], [-2.2, 6.6, 1.6], [-2.2, 6.6, -1.6]]], ['frame', 0.13, [[2.7, 3.9, 1.2], [0.5, 6.6, 1.5], [-2.2, 6.6, 1.6]]], ['frame', 0.13, [[0.5, 6.6, 1.5], [0.5, 6.6, -1.5]]],
    ['frame', 0.13, [[-2.2, 6.6, 1.6], [-6.05, 5.5, 1.28], [-7.5, 3.3, 0.7]]], ['frame', 0.11, [[-6.05, 5.5, 1.28], [-6.05, 5.5, -1.28]]], ['frame', 0.11, [[-6.05, 5.5, 1.28], [-6.05, 3.6, 0.7]]],
    ['frame', 0.12, [[6.05, 3.55, 0.7], [6.05, 5.5, 1.28], [6.05, 5.5, -1.28]]], ['frame', 0.11, [[6.05, 5.5, 1.28], [1.85, 4.94, 1.32]]], // shock towers
    ['frame', 0.13, [[7.2, 3.0, 0.7], [8.55, 3.35, 1.35], [8.55, 3.35, -1.35]]], ['frame', 0.13, [[-7.0, 3.0, 0.7], [-8.1, 3.3, 1.5], [-8.1, 3.3, -1.5]]], // bumpers
    ['frame', 0.13, [[1.75, 2.75, 2.0], [1.3, 2.7, 2.6], [-1.3, 2.7, 2.6], [-1.75, 2.75, 2.0]]], ['steel', 0.17, [[-5.0, 4.9, 0.8], [-6.7, 5.0, 0.55], [-7.7, 5.35, 0.55]]], // side rails, exhausts
  ],
};
const bar = [['gloss', 0.45, 0.85, 6.78, 7.2, 0, 1.55, 0.1]], form = { lofts: [tub], ...parts, cg }, solid = solidOf({ ...form, boxes: [...parts.boxes, ...bar] }) /* the light bar comes off */, body = loft(tub.secs, tub.r);
export const spec = {
  id: 'buggy', name: 'buggy', knock: 3.2e5, G, ch: [130, [700, 2400, 2300]], hubs: [[18, [22, 22, 22]], [18, [22, 22, 22]]], wheel: 46, reach: [10.4, 10, 6.2, 3.9, 2.3],
  arm: { lower: [[5.2, 1.55, 3.45], [5.2, 2.6, 0.92], 0.85], upper: [[5.2, 2.7, 3.3], [5.2, 3.5, 1.0], 0.36], toe: [[4.25, 2.1, 3.3], [4.25, 3.0, 0.98]], rack: -0.95, shock: [[6.05, 5.5, 1.62], 0.5, 0.85] }, bar: [0.09, 0.85],
  free: [3.75, 3.78], top: [3.95, 3.95], bump: 2.6, ks: [150000, 150000], cb: 2200, cr: 4300, roll: [14000, 20000],
  tuck: [0.9, 3.05, 0.7], servo: 6, gyro: [0.03, 0.4, 0.005], gears: { low: { top: 24, stall: 0.72e6, inertia: 260 }, high: { top: 62, stall: 0.46e6, inertia: 130 } }, hold: [0.6e6, 0.06e6, 4000], shaft: [5e6, 0.8e6, 13000], lock: [0.24e6, 0.21e6, 5500],
  rows: [[-0.66, 2.08], [-0.32, 2.23], [0.32, 2.23], [0.66, 2.08]], tyre: [52000, 190, 44000, 60], grip: 0.96, slide: 0.84, side: [0.72, [[1.85, 13], [1.2, 8], [0.6, 5]]], drum: [2.0, 0.7],
  hull: [], form, shell: solid.shell, points: solid.points, axle: hub(-0.6, 0.66, -0.98, -0.6), box: [-8.4, 8.9, -1.4, 4.2, -2.9, 2.9], axBox: [-0.6, 0.6, -1, 1.1, -1.2, 0], belly: 2.1, lens: 0.92, tall: 5.4, hum: [1.35, 0.6], eye: 0.95,
};

// ---------------------------------------------------------------- what it looks like
const paint = `float sd=abs(q.z);float up=vG.y;vec3 blk=vec3(.012,.012,.014);float wv=q.y-(3.15+.09*q.x);col=mix(col,blk,ed(-wv)*step(q.x,6.4)*(1.-step(.75,up)));col=mix(col,vec3(.9,.9,.86),ln(wv-.09,.05)*step(q.x,6.4)*step(-3.4,q.x)*(1.-step(.75,up)));
col=mix(col,blk,ed(.34-sd)*step(3.2,q.x)*step(.4,up));col=mix(col,blk,(1.-smoothstep(2.62,2.64,q.y)));col*=1.-.92*ln(q.x-3.1,.022);col*=1.-.92*ln(q.x+3.1,.022);coat=1.-max(ln(q.x-3.1,.022),ln(q.x+3.1,.022));`;
const cockpit = 'float hole=bx(q.xz,vec2(-1.75,-1.72),vec2(1.62,1.72),.5);if(hole<0.&&q.y>3.6)discard;float rim=(1.-smoothstep(.09,.12,hole))*step(3.6,q.y);col=mix(col,vec3(.015),rim);rough=mix(rough,.7,rim);';
const number = (x, w, h) => { x.fillStyle = '#f7f6f1'; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.46, h * 0.46, 0, 0, 7); x.fill(); x.strokeStyle = '#111'; x.lineWidth = w * 0.035; x.stroke(); x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${h * 0.56}px system-ui,sans-serif`; x.fillText('8', w / 2, h * 0.54); };
const { PI, cos, sin } = Math, H = PI / 2;
export const look = {
  lamps: { flares: [[0.95, 6.99, 0.5, 2.0], [0.95, 6.99, 1.15, 2.0]], at: [0.9, 6.9, 0.9], to: [30, 0.3, 3.2] },
  materials(surface, { BackSide, MeshStandardMaterial, LINE }) {
    const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, shade: '(1.-.42*smoothstep(3.2,2.2,vL.y))', ...o });
    return {
      shell: S('buggy paint', 0xf5b108, 0.32, 0, { pars: LINE, color: paint + cockpit }, { clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 }), inside: S('tub lining', 0x0b0c0d, 0.95, 0, { shade: '.5', color: 'if(bx(q.xz,vec2(-1.75,-1.72),vec2(1.62,1.72),.5)<0.&&q.y>3.6)discard;', pars: LINE }, { side: BackSide, envMapIntensity: 0.25 }), frame: S('buggy tube', 0x17181a, 0.34, 0.25, { shade: '.9' }), mud: S('roof panel', 0xf5b108, 0.4, 0, { shade: '.95' }),
      arm: S('red arm', 0xb5131a, 0.38, 0.35, { shade: '.8' }), spring: S('spring', 0xf4f2ea, 0.35, 0.1, { shade: '.9' }), wheel: S('beadlock', 0x24262a, 0.34, 0.6, { shade: '.9' }), ring: S('beadlock ring', 0xf5b108, 0.36, 0.1, { shade: '.9' }), belt: S('belt', 0xf5b108, 0.8), stripe: S('helmet stripe', 0xf4f2ea, 0.3), caliper: S('caliper', 0xf5b108, 0.35, 0.1), suit: S('race suit', 0x23262d, 0.85), helmet: new MeshStandardMaterial({ name: 'helmet', color: 0xd8231c, roughness: 0.18 }),
    };
  },
  rim: 1.24,
  wheel: (m, K) => K.wheel(m, { rim: 1.24, wall: [1.42, 1.64, ['DESKRIDE', 'DUNE 36 x 12']], lip: 'ring', cap: 'steel', face: 0.45, tread(block, R, W) { const n = 24, o = PI / n; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; block(0.26, 0.16, 0.3, R + 0.02, -0.2, a, 0.25); block(0.26, 0.16, 0.3, R + 0.02, 0.2, a + o, -0.25); for (const s of [-1, 1]) block(0.24, 0.16, 0.24, R + 0.005, s * W * 0.7, a + (s > 0 ? 0 : o), 0, s * 0.2, 0.05); } },
    spokes(b, m, r, z) { const { plate, ring, bolt } = K.L, h = []; for (let i = 0; i < 6; i++) { const P = (q, d) => [cos(i / 6 * PI * 2 + d) * q, sin(i / 6 * PI * 2 + d) * q]; h.push([P(0.5, -0.24), P(0.5, 0.24), P(r - 0.12, 0.36), P(r - 0.12, -0.36)]); } b.add(m.wheel, plate(ring(r, 48), 0.14, 0.04, h), 0, 0, z); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; b.add(m.dark, bolt(0.04, 0.05).rotateX(H), cos(a) * (r + 0.09), sin(a) * (r + 0.09), 0.68); } } }),
  body(b, m, K, truck) {
    const { rbox, cyl, rod, tube, lathe, Mesh, SphereGeometry, PHONE } = K.L, o = new Mesh(K.loft(tub, PHONE ? 60 : 90, PHONE ? 44 : 64), m.shell); o.castShadow = o.receiveShadow = true; truck.body.add(o, new Mesh(o.geometry, m.inside)); K.parts(b, m, parts);
    // ---- cockpit: seat, driver, dash, shifter
    b.add(m.trim, rbox(4.0, 0.1, 3.3, 0.04), -0.1, 2.5, 0); K.seat(b, m, -0.75, 3.05, 0, 1.25); K.driver(b, m, -0.55, 3.2, 0, 'suit', 'helmet', 1.2); b.add(m.trim, rbox(0.5, 0.5, 3.0, 0.14, 5), 1.75, 4.05, 0); b.add(m.gloss, cyl(0.17, 0.06, 20).rotateZ(H), 1.48, 4.18, 0.62).add(m.gloss, cyl(0.17, 0.06, 20).rotateZ(H), 1.48, 4.18, -0.62); b.add(m.steel, rod([0.6, 2.6, -0.95], [0.75, 3.7, -0.95], 0.04)).add(m.gloss, new SphereGeometry(0.11, 12, 8), 0.75, 3.74, -0.95);
    // ---- lamps: six pods in the bar, two on the nose; tail lamps on the rear hoop
    const B = K.extra('bar'); K.parts(B, m, { boxes: bar }); for (let i = 0; i < 6; i++) { const z = (i - 2.5) * 0.5; B.add(m.pod, rbox(0.05, 0.3, 0.42, 0.03), 0.85, 6.99, z).add(m.lens, rbox(0.03, 0.34, 0.46, 0.01, 1), 0.89, 6.99, z); }
    b.pair(s => { b.add(m.gloss, lathe([[0.001, -0.2], [0.24, -0.14], [0.34, 0.02], [0.34, 0.1], [0.29, 0.12], [0.27, 0.04]], 26).rotateZ(-H), 8.72, 3.72, s * 0.75).add(m.head, K.face(0.29, 8.77, 3.72, s * 0.75, 0.02)).add(m.lens, lathe([[0.29, 0.08], [0.15, 0.13], [0.001, 0.15]], 26).rotateZ(-H), 8.72, 3.72, s * 0.75).add(m.dark, cyl(0.05, 0.2, 8), 8.6, 3.46, s * 0.75);
      b.add(m.tail, rbox(0.12, 0.2, 0.5, 0.05), -8.22, 3.55, s * 0.95).add(m.back, rbox(0.12, 0.2, 0.28, 0.05), -8.22, 3.55, s * 0.45).add(m.dark, rbox(0.12, 0.12, 0.9, 0.03), -8.17, 3.42, s * 0.75); b.add(m.amber, rbox(0.12, 0.12, 0.3, 0.04), 8.68, 3.35, s * 1.1); });
    // ---- engine: cooling fins, belt drive, air boxes; gearboxes for the shafts; suspension pick-ups
    for (let i = 0; i < 6; i++) b.pair(s => b.add(m.steel, rbox(0.06, 0.62, 0.44, 0.02, 1), -5.75 + i * 0.34, 4.6, s * 0.8)); b.add(m.gloss, cyl(0.42, 0.14, 28).rotateZ(H), -6.28, 4.45, 0).add(m.dark, cyl(0.2, 0.16, 20).rotateZ(H), -6.3, 4.0, 0.3); b.add(m.mud, cyl(0.34, 0.6, 24), -4.6, 5.2, 0).add(m.steel, cyl(0.37, 0.08, 24), -4.6, 5.5, 0);
    for (const e of [1, -1]) { b.add(m.housing, cyl(0.6, 1.0, 24).rotateX(H), 5.2 * e, 2.62, 0); b.pair(s => { for (const x of [6.05, 4.35]) b.add(m.steel, rbox(0.3, 0.34, 0.2, 0.05), x * e, 2.6, s * 0.86); b.add(m.steel, rbox(0.95, 0.3, 0.2, 0.05), 5.2 * e, 3.5, s * 0.86); b.add(m.dark, cyl(0.08, 0.5, 10).rotateX(H), 6.05 * e, 5.5, s * 1.45); }); }
    b.add(m.black, cyl(0.028, 3.2, 6, 0.012), -6.9, 5.2, -0.62); // whip aerial
    for (const s of [-1, 1]) K.sticker(body.skin, 0.1, 1.3, 2.75, 3.95, s, number, 256);
    const name = (x, w, h) => { x.fillStyle = '#111316'; x.font = `italic 800 ${h * 0.9}px system-ui,sans-serif`; x.textAlign = 'center'; x.fillText('DESKRIDE', w / 2, h * 0.85, w); }; for (const s of [-1, 1]) K.sticker(body.skin, -1.75, -0.05, 2.7, 2.97, s, name);
    K.onTop((x, y) => y - 6.78, -1.45, -0.15, -0.65, 0.65, number, 256, 0.006); for (const x of [-1.8, 0.2]) for (const z of [-1.3, -0.45, 0.45, 1.3]) b.add(m.steel, K.L.bolt(0.05, 0.03), x, 6.79, z); // roof number and its bolts
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b.add(m.steel, K.L.bolt(0.04, 0.03).rotateX(s * H), 4.4 + i * 0.7, 2.75 + i * 0.03, s * (body.w(4.4 + i * 0.7) + 0.0)); b.pair(s => b.add(m.black, cyl(0.12, 0.03, 16).rotateZ(H + 0.35), -7.86, 5.41, s * 0.55));
  },
};
