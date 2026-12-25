// Drift car: a small rear-engined coupe with round lamps, wide hips and a ducktail. Most of the drive goes to the back,
// and the tyres are hard, so in high gear it travels sideways.
import { car, curve, hub, loft, solidOf } from './shape.js';
const cg = [-0.15, 1.95, 0], G = { R: 1.4, W: 1.12, wheelX: 4.7, axleY: 1.29, wheelZ: 3.12, cg, maxSteer: 0.62, rise: 1.74 };
export const body = car({
  sill: curve([[-7.4, 1.75], [-6.4, 1.2], [-2.9, 0.92], [2.9, 0.92], [6.6, 0.9], [7.6, 1.05]]),
  deck: curve([[7.8, 2.2], [7.35, 2.66], [6.4, 3.08], [4.7, 3.43], [2.8, 3.7], [0, 3.88], [-3, 3.96], [-4.7, 3.84], [-6.2, 3.5], [-7.2, 3.12], [-7.6, 2.85]]),
  plan: curve([[7.6, 2.7], [6.8, 2.98], [5, 3.12], [0, 3.1], [-3, 3.16], [-4.8, 3.26], [-6.4, 3.12], [-7.5, 2.78]]),
  front: (y, z) => 7.72 - 0.05 * z * z - 0.003 * z ** 4 - 0.1 * (y - 1.85) ** 2 - 0.2 * Math.max(0, y - 1.95) ** 2, rear: (y, z) => -7.4 + 0.055 * z * z + 0.07 * (y - 2.4) ** 2,
  belly: 0.04, waist: 2.6, crown: curve([[-3, 0.1], [0, 0], [2.6, -0.2], [4.7, -0.4], [6.4, -0.42], [7.6, -0.2]]), r: 0.6, arch: { x: 4.7, y: 1.43, r: 1.81 }, flare: 0.5, fade: 0.85, pods: [[4.9, 7.6, 2.73, 2.2, 0.6, 0.55]], // the wings run forward round the lamps
  glass: { belt: 3.85, w: 2.82, lean: 0.3, mid: -0.9, taper: 0.02, r: 0.55, crown: 0.12, bow: [0.4, 0.25], ends: [-7.1, 2.95], roof: curve([[2.95, 3.55], [2.5, 4.0], [1.6, 4.88], [0.85, 5.42], [0.1, 5.63], [-0.9, 5.66], [-2.2, 5.45], [-3.6, 4.95], [-5, 4.32], [-6.2, 3.72], [-7.1, 3.2]]) },
});
const tail = { mat: 'coat', r: 0.14, secs: [[-4.9, 3.75, 4.2, 1.8], [-5.8, 3.3, 3.98, 2.2], [-6.8, 3.0, 4.02, 2.45], [-7.65, 3.84, 4.2, 2.42]] };
export const parts = {
  boxes: [
    ['floor', -6.5, 6.8, 0.96, 2.5, 0, 0.55, 0.06], ['floor', -6.0, 6.0, 2.48, 3.1, 0, 0.72, 0.06], // the narrow spine between the wheels
    ['trim', 6.7, 7.75, 0.8, 0.98, 0, 2.1, 0.05], ['trim', -2.75, 2.75, 0.8, 0.98, 2.6, 3.24, 0.05], // splitter, skirts
    ['coat', 1.5, 1.92, 4.08, 4.5, 2.95, 3.5, 0.14], ['gloss', 1.6, 1.78, 3.98, 4.18, 2.6, 3.1, 0.04], // mirrors
    ['gloss', -7.8, -7.2, 4.13, 4.24, 0, 2.38, 0.04], ['trim', -7.6, -6.9, 1.0, 1.16, 0, 1.9, 0.04], ['trim', -7.62, -6.95, 1.1, 1.4, 0.82, 0.88, 0.02], ['trim', -7.62, -6.95, 1.1, 1.4, 1.5, 1.56, 0.02], // diffuser and its fins
  ],
  tubes: [['steel', 0.19, [[-6.7, 1.42, 0.36], [-7.7, 1.45, 0.36]]]], // exhausts
};
const form = { cars: [body], lofts: [tail], ...parts, cg }, solid = solidOf(form);
export const spec = {
  id: 'drift', name: 'drift car', knock: 3.2e5, G, ch: [125, [620, 2500, 2400]], hubs: [[12, [12, 12, 12]], [12, [12, 12, 12]]], wheel: 12, reach: [9.8, 9.4, 4.8, 3.2, 1.7],
  arm: { lower: [[4.7, 0.76, 2.58], [4.7, 1.09, 0.7], 0.7], upper: [[4.7, 1.8, 2.48], [4.7, 2.1, 0.82], 0.4], toe: [[3.85, 1.04, 2.48], [3.85, 1.31, 0.7]], rack: -0.85, shock: [[4.0, 3.1, 1.17], 0.55, -0.7] }, bar: [0.08, 0.75],
  free: [2.47, 2.48], top: [2.74, 2.74], bump: 2.0, ks: [290000, 310000], cb: 3400, cr: 5200, roll: [70000, 60000],
  tuck: [0.72, 1.74, 0.6], servo: 9, gyro: [0.05, 1.1, 0.001], gears: { low: { top: 48, stall: 0.28e6, inertia: 100 }, high: { top: 124, stall: 0.3e6, inertia: 60 } }, hold: [0.14e6, 0.025e6, 1600], hand: 0.3e6, coast: 0.08, tail: 0.6, share: 0.12, shaft: [2.5e6, 0.45e6, 6000], lock: [0.1e6, 0.02e6, 2500],
  rows: [[-0.48, 1.31], [-0.22, 1.39], [0.22, 1.39], [0.48, 1.31]], tyre: [60000, 150, 50000, 46], grip: 0.86, slide: 0.6, side: [0.55, [[1.1, 10], [0.6, 6]]], drum: [1.23, 0.54],
  hull: [], form, shell: solid.shell, points: solid.points, axle: hub(-0.59, 0.57, -0.72, -0.38), box: [-8, 8, -1.4, 4, -4, 4], axBox: [-0.6, 0.6, -0.9, 0.9, -1, 0.1], belly: 0.8, lens: 0.78, tall: 4, hum: [1.75, 0.5], eye: 0.86,
};

// ---------------------------------------------------------------- what it looks like
const band = 'float bd=max(ed(sd-.56),ln(sd-.7,.035))*step(.25,up)*step(2.35,q.y);col=mix(col,vec3(.9,.86,.74),bd);';
const lines = `float side=step(1.6,sd)*(1.-smoothstep(.55,.8,abs(up)));float g=0.;
g=max(g,ln(q.x-2.2+.1*max(0.,q.y-2.8),.02)*side*step(1.2,q.y));g=max(g,ln(q.x+.8+.08*max(0.,q.y-2.8),.02)*side*step(1.2,q.y));g=max(g,ln(q.y-1.22,.02)*side*step(-.8,q.x)*step(q.x,2.2));
g=max(g,ln(q.x-6.55-.12*(2.-sd),.02)*step(.3,up)*step(sd,1.72));g=max(g,ln(sd-1.72-.05*(6.5-q.x),.018)*step(.5,up)*step(2.95,q.x)*step(q.x,6.55));g=max(g,ln(q.x-6.95,.018)*side*step(q.y,2.05));g=max(g,ln(q.x+6.75,.018)*side*step(q.y,2.2));g=max(g,ln(q.y-2.2,.018)*step(q.x,-6.75));if(q.z>0.)g=max(g,ln(length(q.xy-vec2(2.75,3.12))-.2,.016)*side);
float inl=bx(q.xy+vec2(.35*(q.y-2.7),0.),vec2(-2.78,2.35),vec2(-2.36,3.12),.1);float iw=ed(inl)*side;col=mix(col,vec3(.008)+.05*step(.6,fract(q.y*7.5)),iw);coat=1.-iw;rough=mix(rough,.8,iw);
float strip=step(q.y,1.62)*step(1.32,q.y)*side*step(-2.75,q.x)*step(q.x,2.75);col=mix(col,vec3(.012),strip);
float gv=clamp(g,0.,1.);col*=1.-.94*gv;coat*=1.-gv;rough=mix(rough,.95,gv);float ar=min(length(q.xy-vec2(4.7,1.43)),length(q.xy-vec2(-4.7,1.43)));float tr=max(1.-smoothstep(1.12,1.15,q.y+.05*abs(q.x)*step(6.,abs(q.x))),1.-smoothstep(1.86,1.88,ar));col=mix(col,vec3(.012),tr);rough=mix(rough,.6,tr);coat*=1.-tr;if(!gl_FrontFacing){col=vec3(.02);rough=.9;}`;
const holes = `float tp=.02*pow(max(0.,-.9-q.x),2.);float s1=q.x+(q.y-3.9)*1.0;float w1=max(bx(vec2(s1,q.y),vec2(-2.4,4.06),vec2(2.35,5.18),.14),-.6-q.x);float s2=q.x-(q.y-4.)*1.15;float w2=max(bx(vec2(s2,q.y),vec2(-3.15,4.1),vec2(1.,5.14),.2),q.x+.86);float ln2=2.82-.3*(q.y-3.85)-tp;
float wf=bx(vec2(q.z,q.y),vec2(-2.42+.26*(q.y-3.9),3.98),vec2(2.42-.26*(q.y-3.9),5.24),.18),wr=bx(vec2(q.z,q.y),vec2(-1.95+.22*(q.y-4.4),4.7),vec2(1.95-.22*(q.y-4.4),5.26),.24);
float win=sd>ln2-.3?min(w1,w2):q.x>0.?wf:wr;`;
const word = (t, font, fill) => (x, w, h) => { x.fillStyle = fill; x.font = font.replace('#', Math.round(h * 0.78)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + h * 0.04, w * 0.96); };
const roundel = (x, w, h) => { x.fillStyle = '#f7f4ea'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.47, 0, 7); x.fill(); x.fillStyle = '#111416'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${h * 0.6}px system-ui,sans-serif`; x.fillText('46', w / 2, h * 0.53); };
const plate = (x, w, h) => { x.fillStyle = '#f7f4ea'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.12); x.fill(); x.lineWidth = h * 0.05; x.strokeStyle = '#111416'; x.stroke(); x.fillStyle = '#111416'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${h * 0.72}px system-ui,sans-serif`; x.fillText('DR 46', w / 2, h * 0.55); };
const crest = (x, w, h) => { x.fillStyle = '#d9b45a'; x.beginPath(); x.moveTo(w * 0.08, h * 0.06); x.lineTo(w * 0.92, h * 0.06); x.quadraticCurveTo(w * 0.95, h * 0.7, w / 2, h * 0.97); x.quadraticCurveTo(w * 0.05, h * 0.7, w * 0.08, h * 0.06); x.fill(); x.fillStyle = '#121416'; x.fillRect(w * 0.18, h * 0.14, w * 0.64, h * 0.2); x.fillStyle = '#c22318'; x.fillRect(w * 0.2, h * 0.4, w * 0.28, h * 0.22); x.fillStyle = '#121416'; x.fillRect(w * 0.52, h * 0.4, w * 0.28, h * 0.22); };
const slats = (x, w, h) => { x.fillStyle = '#0b0c0d'; x.beginPath(); x.roundRect(0, 0, w, h, w * 0.06); x.fill(); x.fillStyle = '#35393c'; for (let i = 1; i < 12; i++) x.fillRect(w * 0.05, h * i / 12, w * 0.9, h * 0.025); };
export const look = {
  lamps: { flares: [[7.45, 2.74, 2.2, 2.6]], at: [7.4, 2.74, 2.15], to: [36, 0.3, 3.4] },
  materials(surface, { DoubleSide, MeshStandardMaterial, LINE }) {
    const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, shade: '(1.-.42*smoothstep(1.4,.75,vL.y))', ...o }), coat = { clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1, side: DoubleSide }, C = 0x2fae8c;
    return {
      shell: S('drift paint', C, 0.32, 0, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + band + lines + 'if(q.y>3.6&&sd<2.5&&q.x<2.3&&q.x>-2.9&&up>.3)discard;' }, coat), coat: S('drift lacquer', C, 0.32, 0, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + band }, coat),
      cabin: S('drift roof', C, 0.32, 0, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + band + holes + 'if(win<0.)discard;float g=ln(bx(vec2(q.z,q.x),vec2(-1.5,-7.),vec2(1.5,-4.02),.3),.018)*step(.3,up)*step(q.x,-3.9);col*=1.-.94*g;coat=1.-g;float rb=1.-smoothstep(.05,.07,win);col=mix(col,vec3(.01),rb);coat*=1.-.8*rb;rough=mix(rough,.4,rb);if(!gl_FrontFacing){col=vec3(.03);rough=.9;}' }, coat),
      window: Object.assign(surface({ name: 'drift glass', color: 0x1c2526, roughness: 0.04, transparent: true, opacity: 0.36, envMapIntensity: 1.5, depthWrite: false }, { world: false, pars: LINE, color: 'float sd=abs(q.z);' + holes + 'if(win>.02)discard;' })),
      floor: S('drift floor', 0x1b1c1f, 0.55, 0.3, { shade: '.6' }), lining: S('arch lining', 0x0d0e0f, 0.9, 0, { shade: '.6' }, { side: DoubleSide }),
      arm: S('alloy arm', 0xa9adb1, 0.36, 0.9, { shade: '.7' }), spring: S('spring', 0xf2c230, 0.35, 0.3, { shade: '.85' }), belt: S('belt', 0xc22318, 0.8), stripe: S('helmet stripe', 0x2fae8c, 0.3), caliper: S('caliper', 0xf2c230, 0.35, 0.1), wheel: S('bronze rim', 0xb98a45, 0.3, 0.75, { shade: '.9' }), suit: S('race suit', 0x23272b, 0.85), helmet: new MeshStandardMaterial({ name: 'helmet', color: 0xf0efe9, roughness: 0.2 }),
    };
  },
  // nearly slick: ribs with short cuts at the shoulders
  rim: 0.98,
  wheel: (m, K) => K.wheel(m, { rim: 0.98, face: 0.5, wall: [1.1, 1.22, ['DESKRIDE', 'SLICK 28 R']], tread(block, R, W) { const n = 26, o = PI / n; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; for (const s of [-1, 1]) { block(0.31, 0.07, 0.17, R + 0.03, s * 0.115, a, s * 0.14); block(0.27, 0.08, 0.17, R + 0.015, s * W * 0.68, a + o, s * 0.2, s * 0.14); } } },
    spokes(b, m, r, z) { const { plate, ring } = K.L, h = []; for (let i = 0; i < 5; i++) { const P = (q, d) => { const a = (i + 0.5) / 5 * PI * 2 + d; return [cos(a) * q, sin(a) * q]; }; h.push([P(0.44, -0.16), P(0.44, 0.16), P(r - 0.15, 0.4), P(r - 0.15, -0.4)]); } b.add(m.wheel, plate(ring(r, 48), 0.14, 0.05, h), 0, 0, z); for (let i = 0; i < 15; i++) { const a = (i + 0.5) / 15 * PI * 2; b.add(m.steel, K.L.bolt(0.026, 0.035).rotateX(H), cos(a) * (r - 0.045), sin(a) * (r - 0.045), z + 0.07); } } }),
  body(b, m, K, truck) {
    const { rbox, cyl, rod, tube, lathe, Mesh, PHONE } = K.L, g = K.car(body, { bay: 0.6 }), F = body.P.front, B = body.P.rear, add = (geo, mat, cast = true) => { const o = new Mesh(geo, mat); o.castShadow = cast; o.receiveShadow = !mat.transparent; if (mat.transparent) o.renderOrder = 2; truck.body.add(o); return o; };
    add(g.lower, m.shell); add(g.house, m.cabin); add(g.house, m.window, false); add(g.lining, m.lining); K.parts(b, m, parts); b.add(m.coat, K.loft(tail, PHONE ? 24 : 36, PHONE ? 24 : 36));
    // ---- nose: round lamps, slim running lamps, intakes
    const oval = (r, off) => K.patch(F, 1, 2.74 - r, 2.74 + r, s0 * 2.2 - r, s0 * 2.2 + r, off, 2); let s0 = 1;
    for (const s of [-1, 1]) { s0 = s; b.add(m.coat, oval(0.53, 0.012)).add(m.steel, rim3(K, F, 2.74, s * 2.2, 0.47, 0.045)).add(m.head, oval(0.45, 0.022)).add(m.lens, K.patch((y, z) => F(y, z) + 0.13 * Math.max(0, 1 - ((y - 2.74) ** 2 + (z - s * 2.2) ** 2) / 0.21), 1, 2.29, 3.19, s * 2.2 - 0.45, s * 2.2 + 0.45, 0.035, 2));
      b.add(m.gloss, K.patch(F, 1, 1.24, 1.56, s * 1.95 - 0.16, s * 1.95 + 0.16, 0.04, 2)).add(m.pod, K.patch(F, 1, 1.27, 1.53, s * 1.95 - 0.13, s * 1.95 + 0.13, 0.06, 2));
      b.add(m.amber, K.patch(F, 1, 1.86, 2.0, s * 1.95 - 0.42, s * 1.95 + 0.42, 0.03)); b.add(m.black, K.patch(F, 1, 1.18, 1.62, s * 1.95 - 0.44, s * 1.95 + 0.44, 0.02)); }
    b.add(m.black, K.patch(F, 1, 1.14, 1.64, -1.3, 1.3, 0.02)); for (let i = 0; i < 3; i++) b.add(m.gloss, K.patch(F, 1, 1.23 + i * 0.13, 1.27 + i * 0.13, -1.22, 1.22, 0.05, 9));
    b.add(m.spring, K.L.plate([[0, -0.16], [0.34, -0.12], [0.34, 0.12], [0, 0.16]], 0.05, 0.02), 7.4, 1.62, 1.0); K.badge(F, 1, 1.95, 2.17, -0.62, 0.62, word('DESKRIDE', 'italic 800 #px system-ui,sans-serif', '#0d1512')); K.badge(B, -1, 1.86, 2.13, -0.52, 0.52, plate); K.onTop(body.side, 6.62, 6.95, -0.15, 0.15, crest, 128);
    // ---- tail: one lamp right across, plate, vents, exhausts
    b.add(m.gloss, K.patch(B, -1, 2.36, 2.86, -2.5, 2.5, 0.02, 8)).add(m.tail, K.patch(B, -1, 2.45, 2.77, -2.4, 2.4, 0.04, 8)); for (const s of [-1, 1]) b.add(m.amber, K.patch(B, -1, 2.5, 2.72, s * 2.1 - 0.22, s * 2.1 + 0.22, 0.06)).add(m.back, K.patch(B, -1, 2.12, 2.27, s * 1.7 - 0.3, s * 1.7 + 0.3, 0.03)).add(m.black, K.patch(B, -1, 1.4, 1.75, s * 1.75 - 0.45, s * 1.75 + 0.45, 0.02));
    b.pair(s => { b.add(m.gloss, cyl(0.14, 0.04, 16).rotateZ(H), -7.87, 1.45, s * 0.36); b.add(m.steel, rbox(0.03, 0.27, 0.4, 0.01, 1), 1.49, 4.29, s * 3.22); b.add(m.black, rbox(0.74, 0.2, 0.03, 0.012), -0.35, 3.2, s * (body.wide(-0.35, 3.2) + 0.005)).add(m.coat, rbox(0.62, 0.09, 0.06, 0.025), -0.35, 3.22, s * (body.wide(-0.35, 3.2) + 0.05)); b.add(m.black, cyl(0.1, 0.02, 16).rotateZ(H), -7.9, 1.45, s * 0.36); for (const x of [6.35, 5.6]) K.pin(b, m, x, body.deck(x, 1.45), s * 1.45); });
    for (const z of [0.95, -0.75]) b.add(m.gloss, rod([2.62, 3.98, z], [1.72, 4.84, z - 0.75], 0.028, 6));
    // ---- inside: floor, dash, two seats, half cage, a driver
    b.add(m.trim, rbox(5.3, 0.12, 5.1, 0.04), 0, 1.12, 0); b.add(m.trim, rbox(0.7, 0.55, 4.7, 0.18, 5), 1.95, 3.4, 0); b.add(m.gloss, rbox(0.1, 0.26, 0.9, 0.04), 1.6, 3.58, -1.05); b.add(m.trim, rbox(0.1, 2.5, 5.0, 0.03), -2.75, 2.45, 0); b.add(m.trim, rbox(1.6, 0.1, 4.4, 0.04), -3.5, 3.72, 0);
    b.pair(s => { const z = s * 1.12; K.seat(b, m, -0.75, 2.2, z, 0.96); b.add(m.gloss, tube([[-1.85, 1.2, s * 2.35], [-1.85, 3.9, s * 2.36], [-1.8, 4.98, s * 1.95]], 0.08, 8, 5)); b.add(m.gloss, rod([-1.8, 4.95, s * 1.95], [-3.6, 3.8, s * 1.8], 0.07)); }); K.driver(b, m, -0.6, 2.3, -1.12, 'suit', 'helmet', 0.96); b.add(m.gloss, rod([-1.8, 4.98, -1.95], [-1.8, 4.98, 1.95], 0.08));
    // ---- running gear on the spine: diffs and shock towers
    for (const e of [1, -1]) { b.add(m.housing, cyl(0.52, 0.8, 24).rotateX(H), 4.7 * e, 1.42, 0); b.add(m.arm, K.L.plate([[-0.95, 2.4], [-0.45, 3.3], [0.45, 3.3], [0.95, 2.4]], 0.12, 0.03).rotateY(H), 3.66 * e, 0, 0); b.pair(s => b.add(m.dark, cyl(0.07, 0.62, 10).rotateX(H), 4.0 * e, 3.1, s * 0.98).add(m.arm, rbox(0.4, 0.28, 0.3, 0.05), 3.85 * e, 3.1, s * 0.68)); }
    // ---- names, a race number and the engine grille
    for (const s of [-1, 1]) { K.sticker(body.side, -0.1, 1.45, 1.95, 3.0, s, (x, w, h) => { x.translate((w - h) / 2, 0); roundel(x, h, h); }); K.sticker(body.side, -2.35, -0.95, 1.66, 1.93, s, word('DESKRIDE', 'italic 800 #px system-ui,sans-serif', '#111416')); }
    K.onTop(body.top, -4.95, -4.3, -1.0, 1.0, slats);
  },
};
const { PI, cos, sin } = Math, H = PI / 2;
// a bright ring lying on an end face
function rim3(K, F, y, z, r, w) { return K.grid(8, 40, (u, v) => { const a = v * 2 * PI, b = u * 2 * PI, q = r + cos(b) * w, Y = y + sin(a) * q, Z = z + cos(a) * q, e = 0.02, k = -(F(Y + e, Z) - F(Y - e, Z)) / 2 / e, j = -(F(Y, Z + e) - F(Y, Z - e)) / 2 / e; return [F(Y, Z) + sin(b) * w + 0.02, Y, Z, sin(b), sin(a) * cos(b) + k * sin(b), cos(a) * cos(b) + j * sin(b)]; }); }
export { rig } from './rig.js';
