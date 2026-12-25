// Drift car: a small rear-engined coupe of the early seventies. Upright round lamps at the ends of tall wings, a low bonnet between
// them, a cabin that narrows into a long sloping back, wide hips and a ducktail. Most of the drive goes to the back, and the
// tyres are hard, so in high gear it travels sideways.
import { bumper, car, curve, hub, loft, solidOf, ss } from './shape.js';
const cg = [-0.15, 1.95, 0], G = { R: 1.4, W: 1.12, wheelX: 4.7, axleY: 1.29, wheelZ: 3.12, cg, maxSteer: 0.62, rise: 1.74 };
export const body = car({
  sill: curve([[-8.3, 1.75], [-6.6, 1.35], [-2.9, 0.95], [2.9, 0.95], [6.6, 1.1], [7.8, 1.3]]),
  deck: curve([[7.84, 1.7], [7.74, 2.02], [7.55, 2.34], [7.25, 2.59], [6.8, 2.81], [6, 3.1], [4.7, 3.38], [2.8, 3.62], [1.5, 3.7], [-2, 3.72], [-3.6, 3.74], [-5, 3.66], [-6.4, 3.4], [-7.5, 3.02], [-8.3, 2.6]]),
  plan: curve([[7.8, 2.8], [7.2, 3.02], [6.6, 3.2], [5.6, 3.16], [4.4, 3.08], [0, 3.06], [-3, 3.14], [-4.9, 3.3], [-6.6, 3.14], [-7.6, 2.92], [-8.2, 2.74]]),
  front: (y, z) => Math.max(6.64, 7.72 - 0.035 * z * z - 0.0028 * z ** 4 - 0.06 * (y - 1.85) ** 2 - 0.15 * Math.max(0, y - 2.0) ** 2 * ss(0.8, 1.9, Math.abs(z))), rear: (y, z) => -8.05 + 0.03 * z * z + 0.0075 * z ** 4 + 0.05 * (y - 2.3) ** 2 + 0.3 * Math.max(0, y - 2.75) ** 2,
  nose: 6.55, soft: 0.34, belly: 0.05, waist: 2.5, crown: curve([[-7, 0.35], [-4.6, 0.1], [0, 0], [2.4, -0.1], [4.7, -0.36], [6.4, -0.62], [7.6, -0.7]]), r: 0.5, arch: { x: 4.7, y: 1.43, r: 1.81 }, flare: 0.52, fade: 0.7, pods: [[4.6, 7.42, 2.7, 2.3, 0.56, 0.7]], // the wings run forward round the lamps
  glass: { belt: 3.7, w: 2.84, lean: 0.36, mid: -1.0, taper: 0.026, r: 0.5, crown: 0.16, bow: [0.5, 0.3], ends: [-7.4, 2.4], roof: curve([[2.4, 3.42], [2.05, 3.8], [1.3, 4.6], [0.72, 5.16], [0.25, 5.44], [-0.35, 5.6], [-1.1, 5.65], [-2.2, 5.52], [-3.4, 5.18], [-4.6, 4.66], [-5.7, 4.08], [-6.6, 3.56], [-7.4, 3.1]]) },
});
const nose = bumper(body, 1, 1.0, 2.1, 6.53, 0.2), stern = bumper(body, -1, 1.38, 2.06, 6.53, 0.24);
const tail = { mat: 'coat', r: 0.16, secs: [[-5.9, 3.3, 3.86, 1.6], [-6.6, 3.0, 3.62, 1.95], [-7.2, 2.86, 3.58, 2.12], [-7.7, 3.0, 3.78, 2.18], [-8.1, 3.42, 4.04, 2.14], [-8.22, 3.66, 4.07, 1.98]] };
export const parts = {
  boxes: [
    ['floor', -6.9, 6.8, 1.0, 2.5, 0, 0.55, 0.06], ['floor', -6.0, 5.2, 2.48, 3.1, 0, 0.72, 0.06], // the narrow spine between the wheels
    ['trim', -2.75, 2.75, 0.84, 1.02, 2.6, 3.18, 0.05], // sill strips
    ['coat', 1.32, 1.7, 3.98, 4.38, 2.95, 3.46, 0.14], ['gloss', 1.42, 1.6, 3.86, 4.06, 2.62, 3.1, 0.04], // mirrors
    ['black', -8.52, -8.1, 1.5, 2.2, 0.98, 1.14, 0.06], // overriders beside the plate
  ],
  tubes: [['steel', 0.17, [[-7.0, 1.28, 1.7], [-8.4, 1.24, 1.7]]]], // exhausts
};
const form = { cars: [body], lofts: [tail], skins: [nose.solid, stern.solid], ...parts, cg }, solid = solidOf(form);
export const spec = {
  id: 'drift', name: 'drift car', knock: 3.2e5, G, ch: [125, [620, 2500, 2400]], hubs: [[12, [12, 12, 12]], [12, [12, 12, 12]]], wheel: 12, reach: [10.2, 9.8, 4.8, 3.2, 1.7],
  arm: { lower: [[4.7, 0.76, 2.58], [4.7, 1.09, 0.7], 0.7], upper: [[4.7, 1.8, 2.48], [4.7, 2.1, 0.82], 0.4], toe: [[3.85, 1.04, 2.48], [3.85, 1.31, 0.7]], rack: -0.85, shock: [[4.0, 3.1, 1.17], 0.55, -0.7] }, bar: [0.08, 0.75],
  free: [2.47, 2.48], top: [2.74, 2.74], bump: 2.0, ks: [290000, 310000], cb: 3400, cr: 5200, roll: [70000, 60000],
  tuck: [0.72, 1.74, 0.6], servo: 9, gyro: [0.05, 1.1, 0.001], gears: { low: { top: 48, stall: 0.28e6, inertia: 100 }, high: { top: 124, stall: 0.3e6, inertia: 60 } }, hold: [0.14e6, 0.025e6, 1600], hand: 0.3e6, coast: 0.08, tail: 0.6, share: 0.12, shaft: [2.5e6, 0.45e6, 6000], lock: [0.1e6, 0.02e6, 2500],
  rows: [[-0.48, 1.31], [-0.22, 1.39], [0.22, 1.39], [0.48, 1.31]], tyre: [60000, 150, 50000, 46], grip: 0.86, slide: 0.6, side: [0.55, [[1.1, 10], [0.6, 6]]], drum: [1.23, 0.54],
  hull: [], form, shell: solid.shell, points: solid.points, axle: hub(-0.59, 0.57, -0.72, -0.38), box: [-8.7, 8.4, -1.4, 4, -4, 4], axBox: [-0.6, 0.6, -0.9, 0.9, -1, 0.1], belly: 0.8, lens: 0.78, tall: 4, hum: [1.75, 0.5], eye: 0.86,
};

// ---------------------------------------------------------------- what it looks like
const lines = `float side=step(1.6,sd)*(1.-smoothstep(.6,.85,abs(up)));float g=0.;
g=max(g,ln(q.x-1.95+.06*max(0.,q.y-2.8),.02)*side*step(1.15,q.y));g=max(g,ln(q.x+1.32+.3*max(0.,q.y-3.),.02)*side*step(1.15,q.y));g=max(g,ln(q.y-1.17,.02)*side*step(-1.32,q.x)*step(q.x,1.95));
float bw=1.68+.078*(7.-q.x);float bc=length(max(vec2(sd-bw+.35,2.61-q.y),0.))-.35;g=max(g,ln(max(bc,2.36-q.x),.019)*step(2.3,q.x)*step(0.,vG.y+vG.x));
if(q.z<0.)g=max(g,ln(length(q.xy-vec2(2.62,3.02))-.21,.016)*side);
float gv=clamp(g,0.,1.);col*=1.-.94*gv;coat*=1.-gv;rough=mix(rough,.95,gv);float ar=min(length(q.xy-vec2(4.7,1.43)),length(q.xy-vec2(-4.7,1.43)));float tr=1.-smoothstep(1.85,1.87,ar);col=mix(col,vec3(.012),tr);rough=mix(rough,.6,tr);coat*=1.-tr;if(!gl_FrontFacing){col=vec3(.02);rough=.9;}`;
// side glass: the door's, upright in front, and the quarter light that runs to a point under the roof; then screen and back window
const holes = `float s1=q.x+(q.y-3.86)*.98,bk=max(0.,-1.-q.x),tpp=5.2-.075*bk*bk-.04*max(0.,q.x+.4);float k=16.;float w0=log(exp(k*(3.88-q.y))+exp(k*(q.y-tpp))+exp(k*(s1-1.56))+exp(k*(-4.12-q.x+.55*(q.y-3.88))))/k;float w1=max(w0,.055-abs(q.x+1.42+.12*(q.y-3.9)));float ln2=2.84-.36*(q.y-3.7)-.026*bk*bk;
float wf=bx(vec2(q.z,q.y),vec2(-2.3+.3*(q.y-3.8),3.84),vec2(2.3-.3*(q.y-3.8),5.2),.2),wr=bx(vec2(q.z,q.y),vec2(-1.72+.02*(q.y-4.2),4.2),vec2(1.72-.02*(q.y-4.2),5.14),.26);
float ws=step(ln2-.34,sd);float win=ws>.5?w1:q.x>0.?wf:wr;`;
const word = (t, font, fill) => (x, w, h) => { x.fillStyle = fill; x.font = font.replace('#', Math.round(h * 0.78)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + h * 0.04, w * 0.96); };
// the name cut out of a solid stripe, along the sills
const script = (x, w, h) => { x.fillStyle = '#101314'; x.fillRect(0, h * 0.86, w, h * 0.06); x.fillRect(0, h * 0.06, w, h * 0.72); x.globalCompositeOperation = 'destination-out'; x.font = `italic 700 ${h * 0.66}px Georgia,"Times New Roman",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Deskride', w / 2, h * 0.44, w * 0.8); };
const plate = (x, w, h) => { x.fillStyle = '#f7f4ea'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.12); x.fill(); x.lineWidth = h * 0.05; x.strokeStyle = '#111416'; x.stroke(); x.fillStyle = '#111416'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${h * 0.72}px system-ui,sans-serif`; x.fillText('DR 46', w / 2, h * 0.55); };
const crest = (x, w, h) => { x.fillStyle = '#d9b45a'; x.beginPath(); x.moveTo(w * 0.08, h * 0.06); x.lineTo(w * 0.92, h * 0.06); x.quadraticCurveTo(w * 0.95, h * 0.7, w / 2, h * 0.97); x.quadraticCurveTo(w * 0.05, h * 0.7, w * 0.08, h * 0.06); x.fill(); x.fillStyle = '#121416'; x.fillRect(w * 0.18, h * 0.14, w * 0.64, h * 0.2); x.fillStyle = '#c22318'; x.fillRect(w * 0.2, h * 0.4, w * 0.28, h * 0.22); x.fillStyle = '#121416'; x.fillRect(w * 0.52, h * 0.4, w * 0.28, h * 0.22); };
const slats = (x, w, h) => { x.fillStyle = '#0b0c0d'; x.beginPath(); x.roundRect(0, 0, w, h, w * 0.06); x.fill(); x.fillStyle = '#35393c'; for (let i = 1; i < 12; i++) x.fillRect(w * 0.05, h * i / 12, w * 0.9, h * 0.025); };
export const look = {
  lamps: { flares: [[7.5, 2.7, 2.28, 2.6]], at: [7.45, 2.7, 2.24], to: [36, 0.3, 3.4] },
  materials(surface, { DoubleSide, MeshStandardMaterial, LINE }) {
    const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, shade: '(1.-.42*smoothstep(1.4,.75,vL.y))', ...o }), coat = { clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1, side: DoubleSide }, C = 0x2fae8c;
    return {
      shell: S('drift paint', C, 0.32, 0, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + lines + 'if(q.y>3.4&&sd<2.4&&q.x<1.88-.055*sd*sd&&q.x>-3.&&up>.3)discard;' }, coat), coat: S('drift lacquer', C, 0.32, 0, {}, coat),
      cabin: S('drift roof', C, 0.32, 0, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + holes + 'if(win<0.)discard;float g=ln(bx(vec2(q.z,q.x),vec2(-1.62,-8.),vec2(1.62,-5.72),.3),.018)*step(.3,up)*step(q.x,-5.);col*=1.-.94*g;coat=1.-g;float rb=1.-smoothstep(.055,.07,win);col=mix(col,vec3(ws>.5?.5:.012),rb);coat*=1.-.8*rb;rough=mix(rough,.28,rb);if(!gl_FrontFacing){col=vec3(.03);rough=.9;}' }, coat),
      window: Object.assign(surface({ name: 'drift glass', color: 0x1c2526, roughness: 0.04, transparent: true, opacity: 0.36, envMapIntensity: 1.5, depthWrite: false }, { world: false, pars: LINE, color: 'float sd=abs(q.z);' + holes + 'if(win>.02)discard;' })),
      floor: S('drift floor', 0x1b1c1f, 0.55, 0.3, { shade: '.6' }), lining: S('arch lining', 0x0d0e0f, 0.9, 0, { shade: '.6' }, { side: DoubleSide }),
      arm: S('alloy arm', 0xa9adb1, 0.36, 0.9, { shade: '.7' }), spring: S('spring', 0xf2c230, 0.35, 0.3, { shade: '.85' }), belt: S('belt', 0xc22318, 0.8), stripe: S('helmet stripe', 0x2fae8c, 0.3), caliper: S('caliper', 0xf2c230, 0.35, 0.1), wheel: S('forged rim', 0xd3d6d8, 0.24, 0.85, { shade: '.9' }), suit: S('race suit', 0x23272b, 0.85), helmet: new MeshStandardMaterial({ name: 'helmet', color: 0xf0efe9, roughness: 0.2 }),
    };
  },
  // nearly slick: ribs with short cuts at the shoulders
  rim: 0.98,
  wheel: (m, K) => K.wheel(m, { rim: 0.98, face: 0.5, wall: [1.1, 1.22, ['DESKRIDE', 'SLICK 28 R']], tread(block, R, W) { const n = 26, o = PI / n; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; for (const s of [-1, 1]) { block(0.31, 0.07, 0.17, R + 0.03, s * 0.115, a, s * 0.14); block(0.27, 0.08, 0.17, R + 0.015, s * W * 0.68, a + o, s * 0.2, s * 0.14); } } },
    // five broad petals, forged and polished, with a slim dark slot between each
    spokes(b, m, r, z) { const { plate, ring } = K.L, at = (i, q, d) => { const a = i / 5 * PI * 2 + d; return [cos(a) * q, sin(a) * q]; }, h = [], R = r - 0.13; for (let i = 0; i < 5; i++) { h.push([at(i + 0.5, 0.36, 0), at(i + 0.5, 0.5, 0.13), at(i + 0.5, R - 0.1, 0.2), at(i + 0.5, R, 0.12), at(i + 0.5, R, -0.12), at(i + 0.5, R - 0.1, -0.2), at(i + 0.5, 0.5, -0.13)]);  } b.add(m.wheel, plate(ring(r, 48), 0.14, 0.05, h), 0, 0, z); b.add(m.gloss, cyl2(K, 0.27, 0.06).rotateX(H), 0, 0, z + 0.09); for (let i = 0; i < 5; i++) b.add(m.steel, K.L.bolt(0.04, 0.05).rotateX(H), ...at(i + 0.5, 0.21, 0), z + 0.13); } }),
  body(b, m, K, truck) {
    const { rbox, cyl, rod, tube, lathe, Mesh, PHONE } = K.L, g = K.car(body, { bay: 0.6, face: 14 }), F = body.P.front, B = body.P.rear, FB = nose.face, BB = stern.face, add = (geo, mat, cast = true) => { const o = new Mesh(geo, mat); o.castShadow = cast; o.receiveShadow = !mat.transparent; if (mat.transparent) o.renderOrder = 2; truck.body.add(o); return o; };
    add(g.lower, m.shell); add(g.house, m.cabin); add(g.house, m.window, false); add(g.lining, m.lining); K.parts(b, m, parts); for (const p of [nose, stern]) b.add(m.coat, band(K, p)); b.add(m.coat, K.loft(tail, PHONE ? 24 : 36, PHONE ? 24 : 36));
    // ---- nose: round lamps in bright rings, and in the bumper the indicators, horn grilles and cooler
    const Y = 2.7, Z = 2.28; for (const s of [-1, 1]) { const oval = (r, off) => K.patch(F, 1, Y - r, Y + r, s * Z - r, s * Z + r, off, 2);
      b.add(m.coat, K.grid(4, 40, (u, v) => { const a = v * PI * 2, c = cos(a), n = sin(a), y = Y + 0.5 * n, z = s * Z + 0.5 * c; return [F(y, z) + 0.02 - u * 0.7, y, z, 0, n, c]; })).add(m.steel, rim3(K, F, Y, s * Z, 0.46, 0.05)).add(m.head, oval(0.44, 0.022)).add(m.lens, K.patch((y, z) => F(y, z) + 0.15 * Math.max(0, 1 - ((y - Y) ** 2 + (z - s * Z) ** 2) / 0.2), 1, Y - 0.44, Y + 0.44, s * Z - 0.44, s * Z + 0.44, 0.035, 2));
      b.add(m.gloss, K.patch(FB, 1, 1.66, 1.96, s * 2.24 - 0.46, s * 2.24 + 0.46, 0.012, 8)).add(m.amber, K.patch(FB, 1, 1.69, 1.93, s * 2.36 - 0.31, s * 2.36 + 0.31, 0.03, 8)).add(m.pod, K.patch(FB, 1, 1.69, 1.93, s * 1.93 - 0.11, s * 1.93 + 0.11, 0.03, 8));
      b.add(m.gloss, K.patch(FB, 1, 1.66, 1.96, s * 1.42 - 0.27, s * 1.42 + 0.27, 0.012, 8)); for (let i = 0; i < 4; i++) b.add(m.steel, K.patch(FB, 1, 1.7 + i * 0.065, 1.73 + i * 0.065, s * 1.42 - 0.24, s * 1.42 + 0.24, 0.03, 9)); }
    b.add(m.black, K.patch(FB, 1, 1.14, 1.5, -1.05, 1.05, 0.012, 7)); for (let i = 0; i < 4; i++) b.add(m.gloss, K.patch(FB, 1, 1.19 + i * 0.08, 1.215 + i * 0.08, -0.98, 0.98, 0.03, 9)); K.badge(FB, 1, 1.68, 1.94, -0.62, 0.62, plate); K.onTop(body.side, 7.05, 7.32, -0.12, 0.12, crest, 128);
    b.add(m.black, K.patch(FB, 1, 1.985, 2.03, -2.5, 2.5, 0.012, 14)); // rubber strip
    // ---- tail: a lamp at each corner, red with amber outside and white inside; plate, bumper strip, exhausts
    for (const s of [-1, 1]) b.add(m.gloss, K.patch(B, -1, 2.24, 2.74, s * 2.06 - 0.68, s * 2.06 + 0.68, 0.015, 7)).add(m.tail, K.patch(B, -1, 2.29, 2.69, s * 2.0 - 0.3, s * 2.0 + 0.3, 0.05, 9)).add(m.amber, K.patch(B, -1, 2.29, 2.69, s * 2.5 - 0.18, s * 2.5 + 0.18, 0.05, 9)).add(m.back, K.patch(B, -1, 2.29, 2.69, s * 1.55 - 0.13, s * 1.55 + 0.13, 0.05, 9));
    K.badge(B, -1, 2.32, 2.62, -0.72, 0.72, plate); b.add(m.black, K.patch(BB, -1, 1.94, 1.99, -2.5, 2.5, 0.012, 14)); K.badge((y, z) => -7.9 + 0.62 * (3.42 - y), -1, 3.18, 3.36, -0.85, 0.85, word('DESKRIDE', '800 #px system-ui,sans-serif', '#0d1512'));
    b.pair(s => { b.add(m.gloss, cyl(0.125, 0.04, 16).rotateZ(H), -8.57, 1.24, s * 1.7); b.add(m.steel, rbox(0.03, 0.27, 0.4, 0.01, 1), 1.29, 4.18, s * 3.2); b.add(m.black, rbox(0.6, 0.2, 0.03, 0.012), -0.9, 3.12, s * (body.wide(-0.9, 3.12) + 0.005)).add(m.steel, rbox(0.52, 0.08, 0.06, 0.025), -0.9, 3.14, s * (body.wide(-0.9, 3.14) + 0.05)); });
    // laid on the glass: wipers, and the gutters over the doors
    const screen = (x, z) => [x, body.roof(x, z) + 0.05, z], wall = (x, y, o) => { let a = 0, c = 4; for (let i = 0; i < 24; i++) { const n = (a + c) / 2; if (body.top(x, y, n) < o) a = n; else c = n; } return a; }, line = (k, w, P) => { for (let i = 1; i < P.length; i++) b.add(m[k], rod(P[i - 1], P[i], w, 6)); };
    for (const z of [0.95, -0.75]) line('gloss', 0.026, [0, 1, 2, 3].map(i => screen(2.0 - i * 0.24, z - i * 0.26)));
    for (const s of [-1, 1]) line('coat', 0.035, Array.from({ length: 30 }, (_, i) => { const x = 1.62 - i * 0.196, q = Math.max(0, -1 - x), e = 5.34 - 0.075 * q * q - 0.04 * Math.max(0, x + 0.4), p = 3.86 + (1.7 - x) / 0.98, h = Math.max(0.3 - Math.abs(e - p), 0), y = Math.min(e, p) - h * h / 1.2; return [x, y, s * wall(x, y, 0.015)]; }));
    // ---- inside: floor, dash, two seats, half cage, a driver
    b.add(m.trim, rbox(5.3, 0.12, 5.1, 0.04), 0, 1.12, 0); b.add(m.trim, rbox(0.7, 0.55, 4.6, 0.18, 5), 1.5, 3.38, 0); b.add(m.gloss, rbox(0.1, 0.26, 0.9, 0.04), 1.15, 3.56, -1.05); b.add(m.trim, rbox(0.1, 2.5, 5.0, 0.03), -2.75, 2.45, 0); b.add(m.trim, rbox(1.6, 0.1, 4.4, 0.04), -3.5, 3.72, 0);
    b.pair(s => { const z = s * 1.12; K.seat(b, m, -0.75, 2.2, z, 0.96); b.add(m.gloss, tube([[-1.85, 1.2, s * 2.35], [-1.85, 3.9, s * 2.36], [-1.8, 4.98, s * 1.95]], 0.08, 8, 5)); b.add(m.gloss, rod([-1.8, 4.95, s * 1.95], [-3.6, 3.8, s * 1.8], 0.07)); }); K.driver(b, m, -0.6, 2.3, -1.12, 'suit', 'helmet', 0.96); b.add(m.gloss, rod([-1.8, 4.98, -1.95], [-1.8, 4.98, 1.95], 0.08));
    // ---- running gear on the spine: diffs and shock towers
    for (const e of [1, -1]) { b.add(m.housing, cyl(0.52, 0.8, 24).rotateX(H), 4.7 * e, 1.42, 0); b.add(m.arm, K.L.plate([[-0.95, 2.4], [-0.45, 3.3], [0.45, 3.3], [0.95, 2.4]], 0.12, 0.03).rotateY(H), 3.66 * e, 0, 0); b.pair(s => b.add(m.dark, cyl(0.07, 0.62, 10).rotateX(H), 4.0 * e, 3.1, s * 0.98).add(m.arm, rbox(0.4, 0.28, 0.3, 0.05), 3.85 * e, 3.1, s * 0.68)); }
    // ---- the name along the sills, and the engine grille
    for (const s of [-1, 1]) K.sticker(body.side, -2.62, 2.62, 1.24, 2.0, s, script, 1024);
    K.onTop(body.top, -6.35, -5.8, -1.15, 1.15, slats);
  },
};
const { PI, cos, sin } = Math, H = PI / 2;
// a bright ring lying on an end face
function rim3(K, F, y, z, r, w) { return K.grid(8, 40, (u, v) => { const a = v * 2 * PI, b = u * 2 * PI, q = r + cos(b) * w, Y = y + sin(a) * q, Z = z + cos(a) * q, e = 0.02, k = -(F(Y + e, Z) - F(Y - e, Z)) / 2 / e, j = -(F(Y, Z + e) - F(Y, Z - e)) / 2 / e; return [F(Y, Z) + sin(b) * w + 0.02, Y, Z, sin(b), sin(a) * cos(b) + k * sin(b), cos(a) * cos(b) + j * sin(b)]; }); }
const cyl2 = (K, r, h) => K.L.cyl(r, h, 24);
// a bumper's surface, from one wheel arch round to the other
function band(K, p) {
  const { e, yc, h, r, x0 } = p, O = x0 - 1, reach = (a, c) => { let u = 0, v = 9; for (let i = 0; i < 26; i++) { const m = (u + v) / 2; if (p.plan(O + cos(a) * m, Math.abs(sin(a) * m)) < c) u = m; else v = m; } return u; };
  let lo = 0, hi = H; for (let i = 0; i < 26; i++) { const a = (lo + hi) / 2; if (O + cos(a) * reach(a, 0) > x0) lo = a; else hi = a; } const row = [[-0.4, h], ...[90, 60, 30, 0].map(a => [r * cos(a * PI / 180) - r, h - r + r * sin(a * PI / 180)])], rows = [...row, ...row.map(([c, y]) => [c, -y]).reverse()];
  return K.grid(K.L.PHONE ? 48 : 72, rows.length - 1, (u, v, i, j) => { const a = lo * (u * 2 - 1), [c, y] = rows[j], q = reach(a, c), x = O + cos(a) * q, z = sin(a) * q, k = 0.01, nx = p.plan(x + k, Math.abs(z)) - p.plan(x - k, Math.abs(z)), nz = p.plan(x, Math.abs(z + k)) - p.plan(x, Math.abs(z - k)), l = Math.hypot(nx, nz) || 1, t = c < -r ? 0 : (c + r) / r, s = Math.sign(y) * Math.sqrt(1 - t * t); return [x * e, yc + y, z, nx / l * t * e, s, nz / l * t]; });
}
export { rig } from './rig.js';
