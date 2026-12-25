// Drift car: a rear-engined coupe turned into a wide-bodied racer. Lamps laid back into the wings, a low bonnet between them, a
// cabin that narrows into a long sloping back, arches bolted on all round, a splitter, skirts and a tall wing. Most of the drive
// goes to the back, and the tyres are hard, so in high gear it travels sideways.
import { bumper, car, curve, hub, loft, slab, solidOf, ss } from './shape.js';
const cg = [-0.15, 1.95, 0], G = { R: 1.4, W: 1.12, wheelX: 4.7, axleY: 1.29, wheelZ: 3.12, cg, maxSteer: 0.62, rise: 1.74 };
// the arches: panels with an edge of their own. In front they follow the wheel, behind they begin in one step across the door's end
const ARCH = [4.7, 1.39, 1.8], edge = y => -2.32 - 0.16 * (y - 1), swell = (x, y) => {
  const f = Math.max(0, Math.hypot(x - ARCH[0], y - ARCH[1]) - ARCH[2]), b = Math.max(0, Math.hypot(x + ARCH[0], y - ARCH[1]) - ARCH[2]), top = 1 - ss(2.7, 3.75, y);
  const k = ss(4.4, 5.9, x);
  return Math.max((1 - k) * (0.13 * (1 - ss(0.6, 0.76, f)) + 0.42 * (1 - Math.min(1, f / 0.76) ** 1.6)) + k * 0.54 * (1 - ss(0, 0.95, f)), 0.46 * top * (1 - ss(edge(y) - 0.3, edge(y), x)) * ss(-8.3, -6.5, x) + 0.1 * (1 - ss(0, 0.5, b))); };
export const body = car({
  sill: curve([[-8.3, 1.75], [-6.6, 1.35], [-2.9, 0.95], [2.9, 0.95], [6.6, 1.1], [7.8, 1.3]]),
  deck: curve([[7.84, 1.7], [7.72, 2.0], [7.45, 2.26], [7.05, 2.48], [6.6, 2.67], [6, 2.92], [4.7, 3.3], [2.8, 3.58], [1.5, 3.7], [-2, 3.72], [-3.6, 3.74], [-5, 3.66], [-6.4, 3.4], [-7.5, 3.02], [-8.3, 2.6]]),
  plan: curve([[7.8, 2.8], [7.2, 3.04], [6.6, 3.2], [5.6, 3.16], [4.4, 3.08], [0, 3.04], [-3, 3.12], [-4.9, 3.26], [-6.6, 3.16], [-7.6, 2.94], [-8.2, 2.76]]),
  front: (y, z) => Math.max(6.64, 7.72 - 0.035 * z * z - 0.0028 * z ** 4 - 0.06 * (y - 1.85) ** 2 - 0.15 * Math.max(0, y - 2.0) ** 2 * ss(0.8, 1.9, Math.abs(z))), rear: (y, z) => -8.05 + 0.03 * z * z + 0.0042 * z ** 4 + 0.05 * (y - 2.3) ** 2 + 0.3 * Math.max(0, y - 2.75) ** 2,
  nose: 6.55, soft: 0.34, belly: 0.05, waist: 2.5, crown: curve([[-7, 0.35], [-4.6, 0.1], [0, 0], [2.4, -0.1], [4.7, -0.36], [6.4, -0.6], [7.6, -0.6]]), r: 0.5, arch: { x: 4.7, y: 1.39, r: 1.8 }, step: 0.5, swell, pods: [[4.6, 6.62, 2.36, 2.26, 0.86, 0.6]], // the wings run forward round the lamps
  glass: { belt: 3.7, w: 2.84, lean: 0.36, mid: -1.0, taper: 0.026, r: 0.5, crown: 0.16, bow: [0.5, 0.3], ends: [-7.4, 2.4], roof: curve([[2.4, 3.42], [2.05, 3.8], [1.3, 4.6], [0.72, 5.16], [0.25, 5.44], [-0.35, 5.6], [-1.1, 5.65], [-2.2, 5.52], [-3.4, 5.18], [-4.6, 4.66], [-5.7, 4.08], [-6.6, 3.56], [-7.4, 3.1]]) },
});
const nose = bumper(body, 1, 1.02, 2.12, 6.53, 0.17, 0.26), stern = bumper(body, -1, 1.3, 2.14, 6.53, 0.2, 0.22), lip = bumper(body, 1, 0.92, 1.1, 6.53, 0.44, 0.04);
const tail = { mat: 'coat', r: 0.14, secs: [[-6.1, 3.2, 3.72, 1.7], [-6.8, 2.95, 3.6, 2.0], [-7.5, 2.9, 3.62, 2.14], [-8.0, 3.1, 3.76, 2.16], [-8.25, 3.4, 3.82, 2.06]] }, skirt = { mat: 'coat', r: 0.14, z: 2.85, secs: [[-2.84, 0.86, 1.62, 0.6], [-2.2, 0.86, 1.56, 0.5], [0, 0.88, 1.52, 0.43], [2.2, 0.88, 1.54, 0.46], [2.84, 0.88, 1.6, 0.54]] };
const blade = { mat: 'black', r: 0.05, secs: [[-7.2, 5.3, 5.42, 3.0], [-7.45, 5.2, 5.44, 3.0], [-8.0, 5.18, 5.42, 3.0], [-8.5, 5.32, 5.5, 3.0], [-8.68, 5.44, 5.56, 3.0]] };
// the wing's stands, swept back out of the tail, the black posts that carry the blade, and its end plates
const stand = [[-6.5, 3.45], [-7.9, 3.45], [-8.5, 4.42], [-8.5, 4.72], [-7.75, 4.72], [-7.45, 4.3], [-7.05, 3.9]], post = [[-7.75, 4.6], [-8.25, 4.6], [-8.2, 5.3], [-7.6, 5.3]], ear = [[-7.02, 5.22], [-7.2, 5.02], [-8.35, 4.98], [-8.72, 5.28], [-8.8, 5.86], [-8.55, 5.9], [-7.2, 5.62]], plates = [['coat', stand, 1.96, 2.12], ['black', post, 1.98, 2.1], ['black', ear, 2.98, 3.08]];
export const parts = {
  boxes: [
    ['floor', -6.9, 6.8, 1.0, 2.5, 0, 0.55, 0.06], ['floor', -6.0, 5.0, 2.48, 2.98, 0, 0.72, 0.06], // the narrow spine between the wheels
    ['black', 1.3, 1.72, 3.98, 4.38, 2.95, 3.5, 0.17], ['black', 1.42, 1.6, 3.86, 4.06, 2.62, 3.1, 0.04], // mirrors
  ],
  tubes: [['steel', 0.19, [[-7.0, 1.24, 1.3], [-8.42, 1.2, 1.3]]]], // exhausts
};
const form = { cars: [body], lofts: [tail, skirt, blade], skins: [nose.solid, stern.solid, lip.solid, ...plates.map(([, P, a, b]) => slab(P, a, b))], ...parts, cg }, solid = solidOf(form);
export const spec = {
  id: 'drift', name: 'drift car', knock: 3.2e5, G, ch: [125, [620, 2500, 2400]], hubs: [[12, [12, 12, 12]], [12, [12, 12, 12]]], wheel: 12, reach: [10.2, 9.8, 4.8, 3.2, 1.7],
  arm: { lower: [[4.7, 0.76, 2.58], [4.7, 1.09, 0.7], 0.7], upper: [[4.7, 1.8, 2.48], [4.7, 2.1, 0.82], 0.4], toe: [[3.85, 1.04, 2.48], [3.85, 1.31, 0.7]], rack: -0.85, shock: [[4.14, 3.1, 1.17], 0.55, -0.56] }, bar: [0.08, 0.75],
  free: [2.45, 2.46], top: [2.74, 2.74], bump: 2.04, ks: [290000, 310000], cb: 3400, cr: 5200, roll: [70000, 60000],
  tuck: [0.72, 1.74, 0.6], servo: 9, gyro: [0.05, 1.1, 0.001], gears: { low: { top: 48, stall: 0.28e6, inertia: 100 }, high: { top: 124, stall: 0.3e6, inertia: 60 } }, hold: [0.14e6, 0.025e6, 1600], hand: 0.3e6, coast: 0.08, tail: 0.6, share: 0.12, shaft: [2.5e6, 0.45e6, 6000], lock: [0.1e6, 0.02e6, 2500],
  rows: [[-0.48, 1.31], [-0.22, 1.39], [0.22, 1.39], [0.48, 1.31]], tyre: [60000, 150, 50000, 46], grip: 0.86, slide: 0.6, side: [0.55, [[1.1, 10], [0.6, 6]]], drum: [1.23, 0.54],
  hull: [], form, shell: solid.shell, points: solid.points, axle: hub(-0.59, 0.57, -0.72, -0.38), box: [-8.7, 8.4, -1.4, 4, -4, 4], axBox: [-0.6, 0.6, -0.9, 0.9, -1, 0.1], belly: 0.8, lens: 0.78, tall: 4, hum: [1.75, 0.5], eye: 0.86,
};

// ---------------------------------------------------------------- what it looks like
const lines = `float side=step(1.6,sd)*(1.-smoothstep(.6,.85,abs(up)));float g=0.;
g=max(g,ln(q.x-1.95+.06*max(0.,q.y-2.8),.02)*side*step(1.15,q.y));g=max(g,ln(q.x+1.32+.3*max(0.,q.y-3.),.02)*side*step(1.15,q.y));float ax=length(q.xy-vec2(4.7,1.39));g=max(g,ln(ax-2.58,.017)*side*step(1.05,q.y)*(1.-step(5.2,q.x)));g=max(g,ln(q.x+2.25+.16*(q.y-1.),.017)*step(1.6,sd)*step(1.05,q.y)*(1.-smoothstep(3.3,3.5,q.y)));
float bw=1.68+.078*(7.-q.x);float bc=length(max(vec2(sd-bw+.35,2.61-q.y),0.))-.35;g=max(g,ln(max(bc,2.36-q.x),.019)*step(2.3,q.x)*step(0.,vG.y+vG.x));
float gv=clamp(g,0.,1.);col*=1.-.94*gv;coat*=1.-gv;rough=mix(rough,.95,gv);float ar=min(length(q.xy-vec2(4.7,1.39)),length(q.xy-vec2(-4.7,1.39)));if(q.y<1.12&&ar<1.79)discard;float tr=1.-smoothstep(1.84,1.86,ar);col=mix(col,vec3(.012),tr);rough=mix(rough,.6,tr);coat*=1.-tr;if(!gl_FrontFacing){col=vec3(.02);rough=.9;}`;
// side glass: the door's, upright in front, and the quarter light that runs to a point under the roof; then screen and back window
const holes = `float s1=q.x+(q.y-3.86)*.98,bk=max(0.,-1.-q.x),tpp=5.2-.075*bk*bk-.04*max(0.,q.x+.4);float k=16.;float w0=log(exp(k*(3.88-q.y))+exp(k*(q.y-tpp))+exp(k*(s1-1.56))+exp(k*(-4.12-q.x+.55*(q.y-3.88))))/k;float w1=max(w0,.055-abs(q.x+1.42+.12*(q.y-3.9)));float ln2=2.84-.36*(q.y-3.7)-.026*bk*bk;
float wf=bx(vec2(q.z,q.y),vec2(-2.3+.3*(q.y-3.8),3.84),vec2(2.3-.3*(q.y-3.8),5.2),.2),wr=bx(vec2(q.z,q.y),vec2(-1.72+.02*(q.y-4.2),4.2),vec2(1.72-.02*(q.y-4.2),5.14),.26);
float ws=step(ln2-.34,sd);float win=ws>.5?w1:q.x>0.?wf:wr;`;
const word = (t, font, fill) => (x, w, h) => { x.fillStyle = fill; x.font = font.replace('#', Math.round(h * 0.78)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + h * 0.04, w * 0.96); };
// the wire mesh in the bumpers
const mesh = (x, w, h) => { x.fillStyle = '#060707'; x.fillRect(0, 0, w, h); x.strokeStyle = '#565c5f'; const s = 13, k = s * sqrt(3); x.lineWidth = 2.6; for (let j = -1; j < h / s / 1.5 + 1; j++) for (let i = -1; i < w / k + 1; i++) { x.beginPath(); for (let a = 0; a < 6; a++) x.lineTo((i + (j & 1) / 2) * k + sin(a * PI / 3) * s, j * s * 1.5 + cos(a * PI / 3) * s); x.closePath(); x.stroke(); } };
const plate = (x, w, h) => { x.fillStyle = '#f7f4ea'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.12); x.fill(); x.lineWidth = h * 0.05; x.strokeStyle = '#111416'; x.stroke(); x.fillStyle = '#111416'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${h * 0.72}px system-ui,sans-serif`; x.fillText('DR 46', w / 2, h * 0.55); };
const slats = (x, w, h) => { x.fillStyle = '#0b0c0d'; x.beginPath(); x.roundRect(0, 0, w, h, w * 0.06); x.fill(); x.fillStyle = '#35393c'; for (let i = 1; i < 12; i++) x.fillRect(w * 0.05, h * i / 12, w * 0.9, h * 0.025); };
export const look = {
  lamps: { flares: [[7.5, 2.86, 2.34, 2.6]], at: [7.45, 2.8, 2.28], to: [36, 0.3, 3.4] },
  materials(surface, { DoubleSide, MeshStandardMaterial, LINE }) {
    const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, shade: '(1.-.42*smoothstep(1.4,.75,vL.y))', ...o }), coat = { clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1, side: DoubleSide }, C = 0x646b6e;
    return {
      shell: S('drift paint', C, 0.27, 0.36, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + lines + 'if(q.y>3.4&&sd<2.4&&q.x<1.88-.055*sd*sd&&q.x>-3.&&up>.3)discard;' }, coat), coat: S('drift lacquer', C, 0.27, 0.36, {}, coat),
      cabin: S('drift roof', C, 0.27, 0.36, { pars: LINE, color: 'float up=vG.y,sd=abs(q.z);' + holes + 'if(win<0.)discard;coat=1.;float rb=1.-smoothstep(.055,.07,win);col=mix(col,vec3(.012),rb);coat*=1.-.8*rb;rough=mix(rough,.28,rb);if(!gl_FrontFacing){col=vec3(.03);rough=.9;}' }, coat),
      clear: Object.assign(surface({ name: 'lamp glass', color: 0xffffff, roughness: 0.04, transparent: true, opacity: 0.1, depthWrite: false }, { world: false })),
      window: Object.assign(surface({ name: 'drift glass', color: 0x060808, roughness: 0.04, transparent: true, opacity: 0.92, envMapIntensity: 1.5, depthWrite: false }, { world: false, pars: LINE, color: 'float sd=abs(q.z);' + holes + 'if(win>.02)discard;' })),
      floor: S('drift floor', 0x1b1c1f, 0.55, 0.3, { shade: '.6' }), lining: S('arch lining', 0x0d0e0f, 0.9, 0, { shade: '.6' }, { side: DoubleSide }),
      arm: S('alloy arm', 0xa9adb1, 0.36, 0.9, { shade: '.7' }), spring: S('spring', 0xa31d14, 0.35, 0.3, { shade: '.85' }), belt: S('belt', 0xc22318, 0.8), stripe: S('helmet stripe', 0xc22318, 0.3), caliper: S('caliper', 0x9a9fa2, 0.35, 0.5), disc: S('brake disc', 0x54585a, 0.4, 0.8), reflector: S('reflector', 0x4a0a08, 0.2), wheel: S('forged rim', 0x74797b, 0.26, 0.9, { shade: '.95' }), suit: S('race suit', 0x23272b, 0.85), helmet: new MeshStandardMaterial({ name: 'helmet', color: 0xf0efe9, roughness: 0.2 }),
    };
  },
  // nearly slick: ribs with short cuts at the shoulders
  rim: 1.06,
  wheel: (m, K) => K.wheel(m, { rim: 1.06, face: 0.55, wall: [1.11, 1.262, ['DESKRIDE', 'DESKRIDE', 1]], tread(block, R, W) { const n = 26, o = PI / n; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; for (const s of [-1, 1]) { block(0.325, 0.07, 0.19, R + 0.03, s * 0.115, a, s * 0.08); block(0.315, 0.07, 0.17, R + 0.018, s * W * 0.68, a + o, s * 0.08, s * 0.14); } } },
    // five thin forged spokes, each forking twice on its way out to a deep rim
    spokes(b, m, r, z) { const { plate, ring } = K.L, P = (q, a) => [cos(a) * q, sin(a) * q], bar = (p, q, w, v, t = 0.11) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = -(q[1] - p[1]) / l, y = (q[0] - p[0]) / l; b.add(m.wheel, plate([[p[0] + x * w, p[1] + y * w], [q[0] + x * v, q[1] + y * v], [q[0] - x * v, q[1] - y * v], [p[0] - x * w, p[1] - y * w]], t, 0.025), 0, 0, z); };
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + PI / 10; for (const s of [-1, 1]) { bar(P(0.2, a + s * 0.25), P(r * 0.62, a + s * 0.17), 0.06, 0.048, 0.13); bar(P(r * 0.6, a + s * 0.17), P(r, a + s * 0.09), 0.046, 0.04); bar(P(r * 0.6, a + s * 0.17), P(r, a + s * 0.42), 0.046, 0.04); } }
      b.add(m.wheel, plate(ring(0.33, 32), 0.12, 0.04), 0, 0, z); b.add(m.gloss, cyl2(K, 0.2, 0.06).rotateX(H), 0, 0, z + 0.07); } }),
  body(b, m, K, truck) {
    const { rbox, cyl, rod, tube, lathe, Mesh, PHONE } = K.L, g = K.car(body, { bay: 0.6, face: 14 }), F = body.P.front, B = body.P.rear, FB = nose.face, BB = stern.face, add = (geo, mat, cast = true) => { const o = new Mesh(geo, mat); o.castShadow = cast; o.receiveShadow = !mat.transparent; if (mat.transparent) o.renderOrder = 2; truck.body.add(o); return o; };
    add(g.lower, m.shell); add(g.house, m.cabin); add(g.house, m.window, false); add(g.lining, m.lining); K.parts(b, m, parts); b.add(m.coat, band(K, nose)).add(m.coat, band(K, stern)).add(m.black, band(K, lip)); for (const l of [tail, blade]) b.add(m[l.mat], K.loft(l, PHONE ? 24 : 36, PHONE ? 24 : 36));
    b.pair(s => { b.add(m.coat, K.loft(skirt, 20, 24), 0, 0, s * skirt.z); for (const [k, P, a, c] of plates) b.add(m[k], K.L.plate(P, c - a, 0.03), 0, 0, s * (a + c) / 2); });
    // ---- nose: lamps under glass that carries on the line of the wings, wire mesh in the bumper
    for (const s of [-1, 1]) { const at = spot(K, [6.62, 2.36, s * 2.26], [0.8, 0.56, s * 0.2]), pane = (r, off, dome = 0) => K.grid(8, 40, (u, v) => at(u * r, v * PI * 2, off + dome * (1 - u * u))), hoop = (r, w, off) => tube(Array.from({ length: 48 }, (_, i) => at(r, i / 48 * PI * 2, off).slice(0, 3)), w, 2, 8, true);
      b.add(m.gloss, pane(0.55, 0.022)).add(m.disc, pane(0.4, 0.03, -0.01)).add(m.gloss, hoop(0.27, 0.035, 0.03)).add(m.steel, hoop(0.41, 0.018, 0.03)).add(m.head, pane(0.2, 0.035, 0.03)).add(m.steel, hoop(0.2, 0.024, 0.045)).add(m.clear, pane(0.55, 0.05, 0.04));
      for (const [a, c, y0, y1] of [[1.86, 2.66, 1.28, 1.92], [0.86, 1.6, 1.24, 1.78]]) { b.add(m.gloss, K.patch(FB, 1, y0 - 0.04, y1 + 0.04, s > 0 ? a - 0.04 : -c - 0.04, s > 0 ? c + 0.04 : -a + 0.04, 0.01, 6)); K.badge(FB, 1, y0, y1, s > 0 ? a : -c, s > 0 ? c : -a, mesh, 256, 0.024, 6); } }
    b.add(m.gloss, K.patch(FB, 1, 1.3, 1.56, -0.17, 0.17, 0.006, 9)).add(m.coat, K.patch(FB, 1, 1.315, 1.545, -0.155, 0.155, 0.014, 9)); // towing eye's cover
    // ---- tail: one band of red from corner to corner, lamps at its ends; plate and mesh in the bumper
    b.add(m.gloss, K.patch(B, -1, 2.24, 2.72, -2.76, 2.76, 0.012, 14)).add(m.reflector, K.patch(B, -1, 2.3, 2.66, -1.42, 1.42, 0.03, 14));
    for (const s of [-1, 1]) b.add(m.tail, K.patch(B, -1, 2.29, 2.67, s * 2.0 - 0.36, s * 2.0 + 0.36, 0.05, 9)).add(m.amber, K.patch(B, -1, 2.29, 2.67, s * 2.55 - 0.15, s * 2.55 + 0.15, 0.05, 9)).add(m.back, K.patch(B, -1, 2.33, 2.63, s * 1.52 - 0.09, s * 1.52 + 0.09, 0.05, 9));
    K.badge(B, -1, 2.36, 2.6, -0.95, 0.95, word('DESKRIDE', '800 #px system-ui,sans-serif', '#d9d4c8'), 512, 0.045); K.badge(BB, -1, 1.62, 1.94, -0.74, 0.74, plate);
    for (const s of [-1, 1]) K.badge(BB, -1, 1.5, 1.86, s * 2.05 - 0.36, s * 2.05 + 0.36, mesh, 256, 0.02, 6);
    b.pair(s => { b.add(m.gloss, cyl(0.145, 0.04, 18).rotateZ(H), -8.61, 1.2, s * 1.3); b.add(m.steel, rbox(0.03, 0.27, 0.4, 0.01, 1), 1.29, 4.18, s * 3.2); b.add(m.black, rbox(0.6, 0.2, 0.03, 0.012), -0.9, 3.12, s * (body.wide(-0.9, 3.12) + 0.005)).add(m.coat, rbox(0.52, 0.09, 0.07, 0.03), -0.9, 3.14, s * (body.wide(-0.9, 3.14) + 0.05)); });
    // laid on the glass: wipers, and the gutters over the doors
    const screen = (x, z) => [x, body.roof(x, z) + 0.05, z], wall = (x, y, o) => { let a = 0, c = 4; for (let i = 0; i < 24; i++) { const n = (a + c) / 2; if (body.top(x, y, n) < o) a = n; else c = n; } return a; }, line = (k, w, P) => { for (let i = 1; i < P.length; i++) b.add(m[k], rod(P[i - 1], P[i], w, 6)); };
    for (const z of [0.95, -0.75]) line('gloss', 0.026, [0, 1, 2, 3].map(i => screen(2.0 - i * 0.24, z - i * 0.26)));
    for (const s of [-1, 1]) line('coat', 0.035, Array.from({ length: 30 }, (_, i) => { const x = 1.62 - i * 0.196, q = Math.max(0, -1 - x), e = 5.34 - 0.075 * q * q - 0.04 * Math.max(0, x + 0.4), p = 3.86 + (1.7 - x) / 0.98, h = Math.max(0.3 - Math.abs(e - p), 0), y = Math.min(e, p) - h * h / 1.2; return [x, y, s * wall(x, y, 0.015)]; }));
    // ---- inside: floor, dash, two seats, half cage, a driver
    b.add(m.trim, rbox(5.3, 0.12, 5.1, 0.04), 0, 1.12, 0); b.add(m.trim, rbox(0.7, 0.55, 4.6, 0.18, 5), 1.5, 3.38, 0); b.add(m.gloss, rbox(0.1, 0.26, 0.9, 0.04), 1.15, 3.56, -1.05); b.add(m.trim, rbox(0.1, 2.5, 5.0, 0.03), -2.75, 2.45, 0); b.add(m.trim, rbox(1.6, 0.1, 4.4, 0.04), -3.5, 3.72, 0);
    b.pair(s => { const z = s * 1.12; K.seat(b, m, -0.75, 2.2, z, 0.96); b.add(m.gloss, tube([[-1.85, 1.2, s * 2.35], [-1.85, 3.9, s * 2.36], [-1.8, 4.98, s * 1.95]], 0.08, 8, 5)); b.add(m.gloss, rod([-1.8, 4.95, s * 1.95], [-3.6, 3.8, s * 1.8], 0.07)); }); K.driver(b, m, -0.6, 2.3, -1.12, 'suit', 'helmet', 0.96); b.add(m.gloss, rod([-1.8, 4.98, -1.95], [-1.8, 4.98, 1.95], 0.08));
    // ---- running gear on the spine: diffs and shock towers
    for (const e of [1, -1]) { b.add(m.housing, cyl(0.52, 0.8, 24).rotateX(H), 4.7 * e, 1.42, 0); b.add(m.arm, K.L.plate([[-0.95, 2.4], [-0.45, 3.3], [0.45, 3.3], [0.95, 2.4]], 0.12, 0.03).rotateY(H), 3.66 * e, 0, 0); b.pair(s => b.add(m.dark, cyl(0.07, 0.62, 10).rotateX(H), 4.14 * e, 3.1, s * 0.98).add(m.arm, rbox(0.56, 0.28, 0.3, 0.05), 3.94 * e, 3.1, s * 0.68)); }
    // ---- the name along the skirts, repeaters behind the front wheels, and the engine grille
    const S = loft(skirt.secs, skirt.r), sk = (x, y, z) => S.skin(x, y, z - skirt.z); for (const s of [-1, 1]) { K.sticker(sk, -2.0, 2.0, 1.03, 1.37, s, word('SIDEWAYS  BY  DESIGN', '800 #px ui-monospace,Menlo,Consolas,monospace', '#0c0e0e'), 1024); const z = body.wide(2.12, 2.72) * s; b.add(m.black, rbox(0.3, 0.19, 0.04, 0.015), 2.12, 2.72, z).add(m.amber, rbox(0.24, 0.13, 0.05, 0.02), 2.12, 2.72, z + s * 0.012); }
    K.onTop(body.top, -5.95, -5.3, -1.15, 1.15, slats);
  },
};
const { PI, abs, cos, sin, sqrt } = Math, H = PI / 2;
// points on the bodywork round where a ray from o along d comes out: r away from it, at angle a, standing off the skin
function spot(K, o, d) { const l = Math.hypot(...d), n = d.map(v => v / l), h = Math.hypot(n[0], n[2]), e = [-n[2] / h, 0, n[0] / h], f = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]].map(v => -v), k = f[1] < 0 ? -1 : 1, F = (x, y, z) => body.body(x, y, abs(z));
  return (r, a, off) => { const c = cos(a) * r, s = sin(a) * r * k, p = o.map((v, i) => v + e[i] * c + f[i] * s); let u = 0, w = 2.5; for (let i = 0; i < 26; i++) { const t = (u + w) / 2; if (F(...p.map((v, i) => v + n[i] * t)) < 0) u = t; else w = t; } const q = p.map((v, i) => v + n[i] * u), g = K.slope(F, ...q); return [...q.map((v, i) => v + g[i] * off), ...g, 0.5 + cos(a) * r / 0.86, 0.5 + sin(a) * r / 0.86]; }; }
const cyl2 = (K, r, h) => K.L.cyl(r, h, 24);
// a bumper's surface, from one wheel arch round to the other
function band(K, p) {
  const { e, yc, h, r, x0 } = p, O = x0 - 1, reach = (a, c) => { let u = 0, v = 9; for (let i = 0; i < 26; i++) { const m = (u + v) / 2; if (p.plan(O + cos(a) * m, Math.abs(sin(a) * m)) < c) u = m; else v = m; } return u; };
  let lo = 0, hi = H; for (let i = 0; i < 26; i++) { const a = (lo + hi) / 2; if (O + cos(a) * reach(a, 0) > x0) lo = a; else hi = a; } const row = [[-0.4, h], ...[90, 60, 30, 0].map(a => [r * cos(a * PI / 180) - r, h - r + r * sin(a * PI / 180)])], rows = [...row, ...row.map(([c, y]) => [c, -y]).reverse()];
  return K.grid(K.L.PHONE ? 48 : 72, rows.length - 1, (u, v, i, j) => { const a = lo * (u * 2 - 1), [c, y] = rows[j], q = reach(a, c), x = Math.max(x0, O + cos(a) * q), z = sin(a) * q, k = 0.01, nx = p.plan(x + k, Math.abs(z)) - p.plan(x - k, Math.abs(z)), nz = p.plan(x, Math.abs(z + k)) - p.plan(x, Math.abs(z - k)), l = Math.hypot(nx, nz) || 1, t = c < -r ? 0 : (c + r) / r, s = Math.sign(y) * Math.sqrt(1 - t * t); return [x * e, yc + y, z, nx / l * t * e, s, nz / l * t]; });
}
export { rig } from './rig.js';
