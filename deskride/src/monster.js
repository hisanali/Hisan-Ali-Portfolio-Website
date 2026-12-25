// Monster truck: huge soft tyres on two solid axles, a tube frame, and a pickup body carried high above them.
import { car, curve, solidOf } from './shape.js';
export { rig } from './rig.js';
const { PI, cos, sin, abs, max, min, sqrt } = Math, H = PI / 2, cg = [0, 5.7, 0];
const G = { R: 3.3, W: 2.6, wheelX: 5.6, axleY: 3.25, pinZ: 3.02, wheelZ: 4.5, cg, lower: [[4.9, 2.78, 1.88], [0.9, 4.55, 0.95]], upper: [[5.15, 4.4, 0.5], [1.4, 5.4, 1.05]], shock: [[5.22, 3.4, 2.12], [4.5, 7.55, 1.92]], armX: 1.32, armIn: -0.15, maxSteer: 0.46, rise: 4.45 };
export const body = car({
  sill: curve([[-9, 6.5], [-2.4, 6.2], [2.4, 6.2], [9, 6.5]]), deck: curve([[9.1, 8.35], [8.4, 8.72], [6, 8.95], [2.6, 9.12], [0, 9.15], [-2.4, 9.1], [-8.6, 9.0], [-9, 8.9]]),
  plan: curve([[9.1, 2.75], [8.2, 3.02], [6, 3.1], [0, 3.1], [-7, 3.1], [-8.8, 3.0]]), front: (y, z) => 9.05 - 0.035 * z * z - 0.05 * (y - 7.4) ** 2, rear: (y, z) => -8.8 + 0.015 * z * z,
  belly: 0.045, waist: 8, crown: 0.09, r: 0.34, arch: { x: 5.6, y: 4.62, r: 3.52 }, flare: 0.32, fade: 0.7,
  glass: { belt: 9.0, w: 2.86, lean: 0.2, mid: 0.2, r: 0.42, crown: 0.09, bow: [0.25, 0.08], ends: [-2.6, 3.6], roof: curve([[3.6, 8.5], [3.0, 9.2], [2.1, 10.5], [1.4, 11.25], [0.6, 11.42], [-1.2, 11.42], [-1.9, 11.2], [-2.3, 10.2], [-2.6, 8.7]]) },
});
export const parts = {
  more: [[0, 1.78, 2.22, 9.4, 10.04, 2.8, 3.2], [0, 4.3, 4.7, 7.3, 7.85, 1.2, 2.05], [0, -4.7, -4.3, 7.3, 7.85, 1.2, 2.05]],
  boxes: [['housing', -1.25, 1.25, 4.62, 5.7, 0, 0.72, 0.14], ['housing', 2.7, 8.2, 8.0, 8.75, 0, 1.15, 0.1], ['black', -8.3, -2.6, 8.2, 8.8, 0, 1.6, 0.1], ['chrome', 8.6, 9.25, 6.75, 7.25, 0, 2.5, 0.12], ['chrome', -9.15, -8.6, 6.75, 7.25, 0, 2.5, 0.12]],
  tubes: [
    ['frame', 0.17, [[-7.4, 8.2, 1.3], [-5.9, 6.3, 1.25], [-3.0, 5.6, 1.25], [3.0, 5.6, 1.25], [5.9, 6.3, 1.25], [7.4, 8.2, 1.3]]], ['frame', 0.15, [[-2.5, 5.6, 1.2], [-1.1, 4.42, 0.92], [1.1, 4.42, 0.92], [2.5, 5.6, 1.2]]],
    ['frame', 0.15, [[4.3, 5.9, 1.25], [4.5, 7.75, 1.32], [4.5, 7.75, -1.32]]], ['frame', 0.15, [[-4.3, 5.9, 1.25], [-4.5, 7.75, 1.32], [-4.5, 7.75, -1.32]]], ['frame', 0.15, [[4.5, 7.75, 1.32], [2.2, 5.6, 1.25]]], ['frame', 0.15, [[-4.5, 7.75, 1.32], [-2.2, 5.6, 1.25]]],
    ['frame', 0.13, [[1.1, 4.42, 0.92], [1.1, 4.42, -0.92]]], ['frame', 0.13, [[-1.1, 4.42, 0.92], [-1.1, 4.42, -0.92]]], ['frame', 0.13, [[-2.2, 9.0, 2.35], [-2.95, 11.1, 2.1], [-2.95, 11.1, -2.1]]], ['frame', 0.12, [[-2.95, 11.1, 2.1], [-6.6, 9.0, 2.3]]],
  ],
};
const bar = [['gloss', -0.25, 0.25, 11.42, 11.95, 0, 1.7, 0.12]], form = { cars: [body], ...parts, cg }, solid = solidOf({ ...form, boxes: [...parts.boxes, ...bar] }) /* the light bar comes off */;
// The axle: a tube, a round differential, the yoke at each end and the pads the links bolt to. Drawn below from the same sizes.
const PADS = [[-0.42, 0.52, 0.92, 0.2, 0, 0.8], [-0.68, 0.24, -0.35, 0.3, 1.88, 0.13], [0, 0.34, 0, 0.72, 2.84, 0.18]]; // x, half, y, half, z, half
const axle = (s, x, y, z) => { x *= s.e ? -1 : 1; z = abs(z); const r = sqrt(x * x + y * y); let d = max(r - 0.36, z - 2.75), m = max(r - 0.98, z - 0.5), k = r - 0.98 + (z - 0.34) * 0.8; d = min(d, max(m, k * 0.78)); for (const [a, b, c, e, f, g] of PADS) { const p = abs(x - a) - b, q = abs(y - c) - e, t = abs(z - f) - g; d = min(d, sqrt(max(p, 0) ** 2 + max(q, 0) ** 2 + max(t, 0) ** 2) + min(max(p, q, t), 0)); } return d; };
export const spec = {
  id: 'monster', name: 'monster truck', knock: 4.4e5, G, ch: [260, [1700, 5400, 5000]], ax: [[140, [2000, 2200, 380]], [136, [1950, 2150, 370]]], wheel: 250, reach: [12, 11.6, 8.8, 5.9, 3.6],
  free: [4.85, 4.85], top: [4.95, 4.95], bump: 3.25, ks: [88000, 92000], cb: 1700, cr: 3000, bar: [0.12, 0],
  tuck: [2.2, 3.9, 0.7], servo: 4.6, gears: { low: { top: 8.4, stall: 3.3e6, inertia: 2200 }, high: { top: 29, stall: 2.1e6, inertia: 620 } }, hold: [4.6e6, 0.55e6, 25000], shaft: [1.6e7, 1.9e6, 50000], lock: [0.8e6, 0.72e6, 24000],
  rows: [[-1.12, 3.02], [-0.55, 3.28], [0.55, 3.28], [1.12, 3.02]], tyre: [84000, 520, 70000, 150], grip: 1, slide: 0.87, side: [1.24, [[2.7, 17], [1.8, 11], [0.9, 6]]], drum: [2.95, 1.2],
  hull: [], form, shell: solid.shell, points: solid.points, axle, box: [-9.4, 9.5, -1.6, 6.5, -3.7, 3.7], axBox: [-1.1, 1.1, -1.1, 1.3, -3.2, 3.2], belly: 2.6, lens: 1.22, tall: 6.4, hum: [0.62, 1.7], eye: 1.22,
};

// ---------------------------------------------------------------- what it looks like
const paint = `float sd=abs(q.z);float up=vG.y;vec3 hot=vec3(.95,.62,.03),red=vec3(.8,.05,.01);// flames: long tongues licking back from the nose, over the wings and the bonnet alike
float x=q.x,v=q.y+max(0.,2.8-sd)*step(6.,q.y);v+=.13*sin(x*1.25+.6)+.05*sin(x*3.1);float k=v/.78,tn=abs(fract(k)*2.-1.),n=floor(k),L=5.2+2.6*sin(n*2.4+1.),e=pow(1.-tn,1.7);float f=(x-(5.6-L*e))/(1.+L*1.7*pow(1.-tn,.7)*2.56);f*=step(q.y,9.4);
float fr=smoothstep(-1.5,6.5,x);float aa=max(length(fwidth(q))*.6,.004);col=mix(col,red,smoothstep(-.05-aa,-.05,f));col=mix(col,mix(vec3(.95,.22,.01),hot,fr),smoothstep(0.,aa,f));`;
const lines = `float side=step(1.6,sd)*(1.-smoothstep(.5,.8,abs(up)));float g=0.;if(q.x<-8.4)g=max(g,ln(bx(vec2(sd,q.y),vec2(-2.16,7.42),vec2(2.16,8.72),.12),.024)*step(up,.4));if(q.z>0.)g=max(g,ln(length(q.xy-vec2(-3.05,8.45))-.24,.02)*side);g=max(g,ln(q.x-1.95+.1*max(0.,8.-q.y),.024)*side);g=max(g,ln(q.x+1.75,.024)*side);g=max(g,ln(q.y-6.62,.022)*side*step(-1.75,q.x)*step(q.x,1.95));g=max(g,ln(q.x+2.55,.026)*side);
g=max(g,ln(q.x-8.15-.06*(3.-sd),.024)*step(.3,up)*step(sd,2.6));g=max(g,ln(sd-2.5,.022)*step(.5,up)*step(3.4,q.x)*step(q.x,8.15));float gv=clamp(g,0.,1.);coat=1.-gv;col*=1.-.94*gv;rough=mix(rough,.95,gv);float ton=step(q.x,-2.75)*step(-8.55,q.x)*step(sd,2.62)*step(.5,up);col=mix(col,vec3(.013)+.02*ln(fract(q.x*.9)-.5,.03),ton);rough=mix(rough,.8,ton);coat*=1.-ton;
float ar=min(length(q.xy-vec2(5.6,4.62)),length(q.xy-vec2(-5.6,4.62)));float tr=max(1.-smoothstep(6.4,6.42,q.y-.05*max(0.,abs(q.x)-3.)),1.-smoothstep(3.6,3.62,ar));col=mix(col,vec3(.012),tr);rough=mix(rough,.6,tr);coat*=1.-tr;if(!gl_FrontFacing){col=vec3(.02);rough=.9;}`;
const holes = `float w1=max(bx(q.xy,vec2(.02,9.28),vec2(2.5,10.95),.16),(q.x+(q.y-9.2)*.6-2.3)*.857),w2=bx(q.xy,vec2(-1.75,9.28),vec2(-.3,10.95),.16);float wf=bx(vec2(q.z,q.y),vec2(-2.4+.18*(q.y-9.2),9.42),vec2(2.4-.18*(q.y-9.2),11.02),.2),wr=bx(vec2(q.z,q.y),vec2(-2.0,9.5),vec2(2.,10.9),.2);float edge=2.86-.2*(q.y-9.);float win=sd>edge-.28?min(w1,w2):q.x>0.?wf:wr;`;
const bold = (t, fill, line) => (x, w, h) => { x.font = `italic 900 ${h * 0.86}px system-ui,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = h * 0.14; x.strokeStyle = line; x.strokeText(t, w / 2, h * 0.54, w * 0.9); x.fillStyle = fill; x.fillText(t, w / 2, h * 0.54, w * 0.9); };
export const look = {
  lamps: { flares: [[9.25, 7.85, 2.05, 3.2], [0.4, 11.7, 1.2, 2.4]], at: [9.2, 7.8, 2.0], to: [40, 0.5, 4.6] },
  materials(surface, { DoubleSide, MeshStandardMaterial, LINE }) {
    const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, shade: '(1.-.42*smoothstep(7.2,6.,vL.y))', ...o }), coat = { clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.15, side: DoubleSide };
    return {
      shell: S('monster paint', 0x0b3fc4, 0.3, 0.1, { pars: LINE, color: paint + lines + 'if(q.y>8.7&&sd<2.5&&q.x<2.6&&q.x>-2.2&&up>.3)discard;' }, coat), cabin: S('monster cab', 0x0b3fc4, 0.3, 0.1, { pars: LINE, color: 'float sd=abs(q.z);' + holes + 'if(win<0.)discard;float rb=1.-smoothstep(.05,.07,win);col=mix(col,vec3(.01),rb);coat*=1.-.8*rb;rough=mix(rough,.4,rb);if(!gl_FrontFacing){col=vec3(.03);rough=.9;}' }, coat),
      window: surface({ name: 'monster glass', color: 0x20282b, roughness: 0.04, transparent: true, opacity: 0.36, envMapIntensity: 1.5, depthWrite: false }, { world: false, pars: LINE, color: 'float sd=abs(q.z);' + holes + 'if(win>.02)discard;' }),
      frame: S('monster tube', 0xe8a50c, 0.34, 0.1, { shade: '.75' }), lining: S('arch lining', 0x0d0e0f, 0.9, 0, { shade: '.6' }, { side: DoubleSide }), chrome: S('chrome', 0xd9dde2, 0.14, 1, { shade: '.95' }), wheel: S('polished rim', 0xcfd3d8, 0.2, 0.95, { shade: '.9' }), spring: S('spring', 0xf0a90c, 0.35, 0.1, { shade: '.9' }), belt: S('belt', 0xf0a90c, 0.8), stripe: S('helmet stripe', 0xf0a90c, 0.3), caliper: S('caliper', 0xd01822, 0.35, 0.1), arm: S('link', 0xc9cdd2, 0.25, 0.95, { shade: '.7' }), suit: S('race suit', 0x99161b, 0.85), helmet: new MeshStandardMaterial({ name: 'helmet', color: 0x1551d8, roughness: 0.18 }),
    };
  },
  rim: 1.62,
  wheel: (m, K) => K.wheel(m, { rim: 1.62, groove: 0.22, wall: [1.86, 2.2, ['BIG DESK', '66 x 26']], lip: 'chrome', cap: 'chrome', face: 0.4, tread(block, R, W) { const n = 21, o = PI / n; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; for (const s of [-1, 1]) { const q = a + (s > 0 ? 0 : o); block(0.36, 0.44, W * 0.66, R + 0.08, s * W * 0.36, q, s * 0.45, 0, 0.05); block(0.5, 0.46, 0.44, R + 0.02, s * W * 0.76, q + 0.11, s * 0.12, s * 0.2, 0.06); block(0.34, 0.5, 0.16, R * 0.93, s * W * 0.95, q + 0.11, 0, s * 0.08, 0.05); block(0.16, 0.2, W * 0.3, R + 0.02, s * W * 0.42, q + o, s * 0.45, 0, 0.04); } } },
    spokes(b, m, r, z) { const { plate, ring, bolt } = K.L, h = []; for (let i = 0; i < 5; i++) { const P = (q, d) => [cos(i / 5 * PI * 2 + d) * q, sin(i / 5 * PI * 2 + d) * q]; h.push([P(0.62, -0.3), P(0.62, 0.3), P(r - 0.16, 0.42), P(r - 0.16, -0.42)]); } b.add(m.wheel, plate(ring(r, 52), 0.2, 0.06, h), 0, 0, z); for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; b.add(m.steel, bolt(0.05, 0.05).rotateX(H), cos(a) * (r + 0.1), sin(a) * (r + 0.1), 1.15); } } }),
  body(b, m, K, truck) {
    const { rbox, cyl, rod, lathe, plate, ring, Mesh } = K.L, g = K.car(body, { bay: 1.45 }), F = body.P.front, B = body.P.rear, add = (geo, mat, cast = true) => { const o = new Mesh(geo, mat); o.castShadow = cast; o.receiveShadow = !mat.transparent; if (mat.transparent) o.renderOrder = 2; truck.body.add(o); };
    add(g.lower, m.shell); add(g.house, m.cabin); add(g.house, m.window, false); add(g.lining, m.lining); K.parts(b, m, parts);
    // ---- nose: barred grille between square lamps
    b.add(m.black, K.patch(F, 1, 7.42, 8.3, -1.5, 1.5, 0.02, 9)); for (let i = 0; i < 5; i++) b.add(m.chrome, K.patch(F, 1, 7.5 + i * 0.165, 7.57 + i * 0.165, -1.42, 1.42, 0.06, 9)); b.add(m.orange, K.patch(F, 1, 7.72, 8.02, -0.42, 0.42, 0.09, 4));
    for (const s of [-1, 1]) { b.add(m.chrome, K.patch(F, 1, 7.45, 8.27, s * 2.05 - 0.5, s * 2.05 + 0.5, 0.02, 7)).add(m.head, K.patch(F, 1, 7.53, 8.19, s * 2.05 - 0.42, s * 2.05 + 0.42, 0.045, 7)).add(m.lens, K.patch(F, 1, 7.47, 8.25, s * 2.05 - 0.48, s * 2.05 + 0.48, 0.08, 7)).add(m.amber, K.patch(F, 1, 7.28, 7.39, s * 2.05 - 0.4, s * 2.05 + 0.4, 0.03));
      b.add(m.tail, K.patch(B, -1, 7.7, 8.5, s * 2.55 - 0.24, s * 2.55 + 0.24, 0.03, 5)).add(m.back, K.patch(B, -1, 7.42, 7.64, s * 2.55 - 0.24, s * 2.55 + 0.24, 0.03, 5)); b.add(m.dark, rbox(0.3, 0.4, 0.14, 0.04), 8.75, 6.72, s * 1.4).add(m.dark, rbox(0.3, 0.4, 0.14, 0.04), -8.7, 6.72, s * 1.4); }
    const top = K.extra('bar'); K.parts(top, m, { boxes: bar }); for (let i = 0; i < 5; i++) { const z = (i - 2) * 0.66; top.add(m.pod, cyl(0.21, 0.06, 24).rotateZ(H), 0.25, 11.69, z).add(m.lens, cyl(0.23, 0.03, 24).rotateZ(H), 0.29, 11.69, z); }
    b.pair(s => { b.add(m.chrome, rbox(0.4, 0.62, 0.12, 0.06), 2.0, 9.72, s * 3.1).add(m.dark, rod([2.0, 9.45, s * 3.05], [2.15, 9.2, s * 2.8], 0.05)); b.add(m.chrome, rbox(0.42, 0.07, 0.07, 0.03), -1.2, 8.5, s * 3.13).add(m.black, rbox(0.56, 0.2, 0.03, 0.012), -1.2, 8.48, s * 3.09); for (const x of [7.6, 3.6]) K.pin(b, m, x, body.deck(x, 1.9), s * 1.9); });
    // ---- cab: floor, seat, driver
    b.add(m.trim, rbox(4.6, 0.1, 5.0, 0.04), 0.1, 6.5, 0).add(m.trim, rbox(0.8, 0.8, 4.9, 0.2, 5), 2.2, 8.75, 0).add(m.trim, rbox(0.1, 2.7, 5.0, 0.03), -2.1, 7.8, 0); K.seat(b, m, -0.75, 7.35, 0, 1.3); K.driver(b, m, -0.55, 7.5, 0, 'suit', 'helmet', 1.35);
    // ---- frame hardware: gearbox plates, shock pins, link pins
    b.add(m.steel, cyl(0.42, 2.9, 24).rotateZ(H), 0, 5.2, 0); for (const e of [1, -1]) b.pair(s => { b.add(m.dark, cyl(0.1, 0.7, 12).rotateX(H), 4.5 * e, 7.55, s * 1.66).add(m.frame, rbox(0.3, 0.4, 0.14, 0.04), 4.5 * e, 7.6, s * 1.42); b.add(m.dark, cyl(0.09, 0.4, 10).rotateX(H), 1.4 * e, 5.4, s * 1.05).add(m.dark, cyl(0.1, 0.4, 10).rotateX(H), 0.9 * e, 4.55, s * 0.95); });
    for (const s of [-1, 1]) { K.sticker(body.side, -1.55, 1.75, 7.35, 8.22, s, bold('BIG DESK', '#fff', '#0a1440')); }
    K.badge(B, -1, 7.72, 8.42, -1.9, 1.9, bold('DESKRIDE', '#ffd34a', '#0a1440')); b.add(m.chrome, rbox(0.08, 0.1, 0.7, 0.03), -8.84, 8.58, 0);
  },
  axles(m, K, truck) {
    const { rbox, cyl, lathe, rod, bolt, Bin, Group } = K.L; truck.axles = [0, 1].map(e => { const g = new Group(), b = new Bin(), s = e ? -1 : 1; truck.root.add(g); b.add(m.housing, cyl(0.36, 5.5, 22).rotateX(H)); b.add(m.housing, lathe([[0.36, -0.86], [0.62, -0.79], [0.85, -0.5], [0.97, -0.34], [0.97, 0.34], [0.85, 0.5], [0.62, 0.79], [0.36, 0.86]], 32).rotateX(H));
      for (const [x, a, y, c, z, d] of PADS) for (const q of z ? [1, -1] : [1]) b.add(m.housing, rbox(a * 2, c * 2, d * 2, 0.07), x * s, y, z * q);
      b.add(m.chrome, lathe([[0.001, 1.12], [0.26, 1.105], [0.42, 1.05], [0.5, 0.97], [0.62, 0.95], [0.64, 0.92], [0.64, 0.72]].reverse(), 40).rotateZ(-s * H)); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; b.add(m.dark, bolt(0.045, 0.05).rotateZ(-s * H), s * 0.94, cos(a) * 0.57, sin(a) * 0.57); } b.add(m.dark, cyl(0.22, 0.4, 16).rotateZ(H), -s * 1.1, 0.12, 0);
      b.pair(z => b.add(m.dark, cyl(0.08, 0.5, 10).rotateX(H), -s * 0.45, 1.15, z * 0.5).add(m.dark, cyl(0.08, 0.5, 10).rotateX(H), -s * 0.7, -0.47, z * 1.88).add(m.dark, cyl(0.09, 0.5, 10).rotateX(H), -s * 0.38, 0.15, z * 2.12).add(m.housing, rbox(0.3, 0.4, 0.12, 0.04), -s * 0.3, 0.12, z * 1.82));
      if (e) b.pair(z => b.add(m.housing, cyl(0.5, 0.3, 22).rotateX(H), 0, 0, z * 3.05)); else b.add(m.housing, cyl(0.17, 1.7, 16).rotateX(H), 1.47, 0.17, 0).pair(z => b.add(m.steel, rbox(0.7, 0.24, 0.14, 0.04), 1.12, 0.17, z * 0.55)); // steering ram, its rod running right through
      b.build(g); return g; });
    truck.knuckles = [-1, 1].map(z => { const g = new Group(), b = new Bin(); b.add(m.chrome, rbox(0.6, 0.95, 0.34, 0.1), 0, 0, z * 0.12).add(m.dark, cyl(0.26, 0.8, 16).rotateX(H), 0, 0, z * 0.35).add(m.chrome, rod([0.1, 0, z * 0.1], [G.armX, 0, -z * G.armIn], 0.13, 10)).add(m.dark, bolt(0.1, 0.3), G.armX, 0.1, -z * G.armIn); g.position.z = z * G.pinZ; b.build(g); truck.axles[0].add(g); return g; });
    const g = new Group(), b = new Bin(); b.add(m.chrome, cyl(0.09, 1, 12), 0, 0.5, 0); g.userData.rod = b.build(g)[0]; const j = new Bin(); j.add(m.dark, cyl(0.15, 0.18, 14).rotateX(H)); const [a] = j.build(g), c = a.clone(); g.add(c); g.userData.end = c; truck.tie = g; truck.axles[0].add(g);
  },
  links(m, K, truck) {
    const { Bin, Group, cyl, rbox, Vector3, SphereGeometry } = K.L; truck.links = truck.phys.links.map(l => { const g = new Group(), b = new Bin(), r = l.kind === 'lower' ? 0.12 : 0.1; b.add(m.arm, cyl(r, l.len - 0.3, 14), 0, l.len / 2, 0); for (const y of [0, l.len]) b.add(m.dark, new SphereGeometry(r * 1.5, 14, 10), 0, y, 0); b.build(g); truck.root.add(g); return g; }); truck.coils = truck.phys.shocks.map(() => K.coil(m, spec.lens, truck.root));
    truck.shafts = [1, -1].map(s => { const g = new Group(), hi = new Group(), lo = new Group(), a = new Bin(); a.add(m.dark, cyl(0.2, 2.1, 16), 0, -1.05, 0).add(m.steel, rbox(0.4, 0.24, 0.24, 0.04), 0, -0.05, 0).add(m.steel, rbox(0.08, 0.34, 0.42, 0.02), 0, -0.22, 0); a.build(hi); const d = new Bin(); d.add(m.chrome, cyl(0.13, 2.1, 14), 0, 1.05, 0).add(m.steel, rbox(0.4, 0.24, 0.24, 0.04), 0, 0.05, 0); d.build(lo); g.add(hi, lo); truck.root.add(g); return { g, hi, a: new Vector3(s * 1.45, 5.0 - G.cg[1], 0), b: new Vector3(-s * 1.32, 0.12, 0) }; });
  },
};
