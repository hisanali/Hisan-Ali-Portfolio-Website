// Rally car: low, light and quick, with a wheel on its own arms at each corner. It would rather slide than climb.
import { car, curve, hub, solidOf } from './shape.js';
const cg = [0.2, 2.25, 0], G = { R: 1.62, W: 1.12, wheelX: 5.2, axleY: 1.5, wheelZ: 3.35, cg, maxSteer: 0.5, rise: 2.15 };
export const body = car({
  sill: curve([[-8.4, 1.75], [-7.2, 1.35], [-3.2, 1.1], [3.2, 1.1], [7.4, 1.05], [8.5, 1.2]]),
  deck: curve([[8.6, 3.0], [8, 3.45], [6.8, 3.85], [5.2, 4.08], [3.4, 4.22], [0, 4.35], [-5.2, 4.5], [-7.6, 4.42], [-8.3, 4.2]]),
  plan: curve([[8.6, 2.95], [7.6, 3.32], [6, 3.5], [0, 3.52], [-6, 3.5], [-7.7, 3.34], [-8.4, 3.08]]),
  front: (y, z) => 8.45 - 0.055 * z * z - 0.09 * (y - 2.1) ** 2, rear: (y, z) => -8.15 + 0.045 * z * z + 0.05 * (y - 2.8) ** 2,
  belly: 0.035, waist: 3, crown: 0.13, r: 0.42, arch: { x: 5.2, y: 1.75, r: 2.12 }, flare: 0.44, fade: 0.75,
  glass: { belt: 4.25, w: 3.22, lean: 0.27, mid: -1.6, r: 0.5, crown: 0.1, bow: [0.42, 0.22], ends: [-7.5, 4.1], roof: curve([[4.1, 3.7], [3.5, 4.25], [2.4, 5.25], [1.4, 6.0], [0.5, 6.3], [-1.6, 6.42], [-4.2, 6.3], [-5.7, 6.05], [-6.9, 4.9], [-7.5, 4.0]]) },
});
export const parts = {
  boxes: [
    ['floor', -7.4, 7.6, 1.12, 2.9, 0, 0.82, 0.06], ['floor', -7.2, 7.2, 2.88, 3.9, 0, 1.0, 0.06], // the narrow spine between the wheels
    ['trim', 7.9, 8.75, 1.02, 1.2, 0, 2.7, 0.05], // splitter
    ['gloss', 1.95, 2.45, 4.62, 5.12, 3.25, 4.0, 0.14], ['gloss', -0.75, 0.25, 6.3, 6.72, 0, 0.62, 0.12], // mirrors, roof scoop
    ['gloss', -8.3, -7.0, 6.42, 6.6, 0, 2.86, 0.05], ['gloss', -8.45, -6.75, 6.05, 6.95, 2.8, 2.92, 0.04], ['gloss', -7.9, -7.0, 5.1, 6.5, 1.5, 1.64, 0.04], // wing
    ['mud', 2.78, 2.9, 0.62, 1.7, 2.75, 3.85, 0.02], ['mud', -7.62, -7.5, 0.72, 1.9, 2.75, 3.7, 0.02], // mud flaps
  ],
  tubes: [['steel', 0.2, [[-7.4, 1.45, 1.6], [-8.45, 1.5, 1.6]]], ['gloss', 0.06, [[2.35, 4.25, 3.0], [2.2, 4.75, 3.45]]]], // exhaust, mirror arm
  bars: [['gloss', 0.5, [[8.62, 3.5, 1.62], [8.62, 3.5, -1.62]]]], // four round lamps in a row
};
const form = { cars: [body], ...parts, cg }, solid = solidOf(form);
export const spec = {
  id: 'rally', name: 'rally car', knock: 3.6e5, G, ch: [150, [850, 3700, 3500]], hubs: [[14, [16, 16, 16]], [14, [16, 16, 16]]], wheel: 17, reach: [10.6, 10.2, 5.4, 3.4, 1.8],
  arm: { lower: [[5.2, 0.95, 2.85], [5.2, 1.3, 0.98], 0.75], upper: [[5.2, 2.05, 2.75], [5.2, 2.35, 1.1], 0.4], toe: [[4.3, 1.25, 2.75], [4.3, 1.52, 0.98]], rack: -0.9, shock: [[4.5, 3.35, 1.45], 0.55, -0.7] }, bar: [0.08, 0.75],
  free: [2.49, 2.5], top: [2.78, 2.78], bump: 2.0, ks: [330000, 330000], cb: 3800, cr: 6000, roll: [60000, 90000],
  tuck: [0.85, 1.95, 0.6], servo: 7, gyro: [0.03, 0.9, 0.002], gears: { low: { top: 42, stall: 0.36e6, inertia: 130 }, high: { top: 92, stall: 0.3e6, inertia: 90 } }, hold: [0.16e6, 0.03e6, 2000], hand: 0.35e6, coast: 0.1, tail: 0.66, shaft: [3e6, 0.5e6, 8000], lock: [0.12e6, 0.1e6, 2500],
  rows: [[-0.5, 1.53], [-0.24, 1.61], [0.24, 1.61], [0.5, 1.53]], tyre: [60000, 160, 50000, 50], grip: 0.92, slide: 0.62, side: [0.55, [[1.3, 10], [0.7, 6]]], drum: [1.45, 0.54],
  hull: [], form, shell: solid.shell, points: solid.points, axle: hub(-0.62, 0.62, -0.75, -0.4), box: [-8.8, 9.2, -1.8, 5, -4.2, 4.2], axBox: [-0.6, 0.6, -0.9, 0.9, -1, 0.1], belly: 0.9, lens: 0.8, tall: 4.7, hum: [1.5, 0.55], eye: 0.92,
};

// ---------------------------------------------------------------- what it looks like
const paint = `float up=vG.y,sd=abs(q.z);float bon=max(step(2.,q.x)*step(sd,2.86)*step(.35,up)*step(q.x,8.3),step(5.7,q.y));vec3 red=vec3(.62,.012,.018),navy=vec3(.008,.016,.075);
float sw=q.y-(2.05+.018*(q.x+8.)*(q.x+8.)*.62);float sv=step(q.y,4.9)*(1.-bon);col=mix(col,navy,ed(-sw)*sv);col=mix(col,red,ed(abs(sw-.34)-.2)*sv);
col=mix(col,navy,ed(abs(sd-.72)-.3)*bon);col=mix(col,red,ed(abs(sd-1.18)-.09)*bon);`;
const lines = `float side=step(1.6,sd)*(1.-smoothstep(.55,.8,abs(up)));float g=0.;
g=max(g,ln(q.x-2.25+.12*max(0.,q.y-3.),.022)*side*step(1.45,q.y));g=max(g,ln(q.x+.95+.1*max(0.,q.y-3.),.022)*side*step(1.45,q.y));g=max(g,ln(q.y-1.45,.022)*side*step(-.95,q.x)*step(q.x,2.3));
g=max(g,ln(q.x-7.1-.09*(3.-sd),.022)*step(.3,up)*step(sd,3.0));g=max(g,ln(sd-2.86,.02)*step(.5,up)*step(3.6,q.x)*step(q.x,7.1));g=max(g,ln(q.x-7.45,.02)*side*step(2.0,q.y));g=max(g,ln(q.x+7.35,.02)*side*step(2.0,q.y));
float ven=bx(vec2(q.x,sd),vec2(4.35,1.62),vec2(5.75,2.4),.1),iv=ed(ven)*step(.4,up)*step(3.6,q.y);g=max(g,ln(ven-.05,.014)*step(.4,up)*step(3.6,q.y));col=mix(col,vec3(.008)+.05*step(.55,fract(q.x*5.)),iv);if(q.x<-7.){g=max(g,ln(bx(vec2(q.z,q.y),vec2(-2.02,2.38),vec2(2.02,4.6),.12),.02)*step(up,.5)*step(2.1,q.y));}if(q.z<0.)g=max(g,ln(length(q.xy-vec2(-3.45,3.95))-.2,.018)*side);
float gv=clamp(g,0.,1.);coat=(1.-gv)*(1.-iv);col*=1.-.94*gv;rough=mix(rough,.95,max(gv,iv));float ar=min(length(q.xy-vec2(5.2,1.75)),length(q.xy-vec2(-5.2,1.75)));float tr=max(1.-smoothstep(1.42,1.45,q.y+.06*abs(q.x)*step(6.,abs(q.x))),1.-smoothstep(2.17,2.19,ar));col=mix(col,vec3(.012),tr);rough=mix(rough,.6,tr);coat*=1.-tr;if(!gl_FrontFacing){col=vec3(.02);rough=.9;}`;
const holes = `float w1=max(bx(q.xy,vec2(-.95,4.52),vec2(2.9,5.9),.16),(q.x+(q.y-4.4)*1.12-2.62)*.666);float w2=max(bx(q.xy,vec2(-5.2,4.52),vec2(-1.35,5.9),.16),(-4.95-q.x+(q.y-4.4)*.42)*.92);float ln2=3.22-.27*(q.y-4.25);
float wf=bx(vec2(q.z,q.y),vec2(-2.62+.2*(q.y-4.4),4.5),vec2(2.62-.2*(q.y-4.4),5.93),.2),wr=bx(vec2(q.z,q.y),vec2(-2.45+.2*(q.y-4.6),4.72),vec2(2.45-.2*(q.y-4.6),5.85),.2);
float win=sd>ln2-.3?min(w1,w2):q.x>0.?wf:wr;`;
const word = (t, font, fill, bg) => (x, w, h) => { if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); } x.fillStyle = fill; x.font = font.replace('#', Math.round(h * 0.78)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + h * 0.04, w * 0.94); };
const number = (x, w, h) => { x.fillStyle = '#f6f5f0'; x.strokeStyle = '#0b1030'; x.lineWidth = w * 0.03; x.beginPath(); x.roundRect(w * 0.03, h * 0.03, w * 0.94, h * 0.94, w * 0.1); x.fill(); x.stroke(); x.fillStyle = '#0b1030'; x.textAlign = 'center'; x.font = `800 ${h * 0.62}px system-ui,sans-serif`; x.fillText('17', w / 2, h * 0.7); x.fillStyle = '#c4131d'; x.font = `700 ${h * 0.13}px system-ui,sans-serif`; x.fillText('DESK RALLY', w / 2, h * 0.88, w * 0.84); };
export const look = {
  lamps: { flares: [[8.95, 3.5, 0.55, 2.4], [8.95, 3.5, 1.62, 2.4]], at: [8.9, 3.4, 1.5], to: [36, 0.4, 3.6] },
  materials(surface, { DoubleSide, MeshStandardMaterial, LINE }) {
    const S = (name, color, roughness, metalness = 0, o = {}, x = {}) => surface({ name, color, roughness, metalness, ...x }, { world: false, shade: '(1.-.42*smoothstep(1.6,.9,vL.y))', ...o }), coat = { clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1, side: DoubleSide };
    return {
      shell: S('rally paint', 0xf2f1ec, 0.34, 0, { pars: LINE, color: paint + lines + 'if(q.y>4.18&&sd<2.9&&q.x<3.1&&q.x>-6.7&&up>.3)discard;' }, coat),
      cabin: S('rally roof', 0xf2f1ec, 0.34, 0, { pars: LINE, color: paint + holes + 'if(win<0.)discard;float rb=1.-smoothstep(.05,.07,win);col=mix(col,vec3(.01),rb);coat*=1.-.8*rb;rough=mix(rough,.4,rb);if(!gl_FrontFacing){col=vec3(.03);rough=.9;}' }, coat),
      window: Object.assign(surface({ name: 'rally glass', color: 0x20282b, roughness: 0.04, transparent: true, opacity: 0.34, envMapIntensity: 1.5, depthWrite: false }, { world: false, pars: LINE, color: 'float sd=abs(q.z);' + holes + 'if(win>.02)discard;' })),
      floor: S('rally floor', 0x1b1c1f, 0.55, 0.3, { shade: '.6' }), lining: S('arch lining', 0x0d0e0f, 0.9, 0, { shade: '.6' }, { side: DoubleSide }), mud: S('mud flap', 0xb3121b, 0.6, 0, { shade: '.8' }, { side: DoubleSide }),
      belt: S('belt', 0xc4131d, 0.8), stripe: S('helmet stripe', 0x14235c, 0.3), caliper: S('caliper', 0xc4131d, 0.35, 0.1), arm: S('alloy arm', 0xa9adb1, 0.36, 0.9, { shade: '.7' }), spring: S('spring', 0xd01822, 0.35, 0.3, { shade: '.85' }), wheel: S('gold rim', 0xe9e6dd, 0.3, 0.1, { shade: '.85' }), suit: S('race suit', 0x14235c, 0.85), helmet: new MeshStandardMaterial({ name: 'helmet', color: 0xf0efe9, roughness: 0.2 }), helmet2: new MeshStandardMaterial({ name: 'helmet 2', color: 0xc4131d, roughness: 0.2 }),
    };
  },
  rim: 1.02,
  wheel: (m, K) => K.wheel(m, { rim: 1.02, face: 0.5, wall: [1.13, 1.27, ['DESKRIDE', 'GRAVEL 26 R']], tread(block, R, W) { const n = 30, o = PI / n; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; block(0.24, 0.1, 0.2, R + 0.03, -0.13, a, 0.3); block(0.24, 0.1, 0.2, R + 0.03, 0.13, a + o, -0.3); for (const s of [-1, 1]) block(0.2, 0.11, 0.2, R + 0.015, s * W * 0.68, a + (s > 0 ? o * 0.6 : o * 1.6), 0, s * 0.16); } },
    spokes(b, m, r, z) { const { plate, ring } = K.L, h = []; for (let i = 0; i < 8; i++) { const P = (q, d) => [Math.cos(i / 8 * PI * 2 + d) * q, Math.sin(i / 8 * PI * 2 + d) * q]; h.push([P(0.42, -0.2), P(0.42, 0.2), P(0.66, 0.29), P(r - 0.09, 0.3), P(r - 0.09, -0.3), P(0.66, -0.29)]); } b.add(m.wheel, plate(ring(r, 48), 0.12, 0.04, h), 0, 0, z); } }),
  body(b, m, K, truck) {
    const { rbox, cyl, rod, tube, lathe, bolt, Mesh, PHONE } = K.L, g = K.car(body, { bay: 0.8 }), P = body.P, add = (geo, mat, cast = true) => { const o = new Mesh(geo, mat); o.castShadow = cast; o.receiveShadow = !mat.transparent; if (mat.transparent) o.renderOrder = 2; truck.body.add(o); return o; };
    add(g.lower, m.shell); add(g.house, m.cabin); add(g.house, m.window, false); add(g.lining, m.lining); K.parts(b, m, parts);
    // ---- nose: grille and intake, slim headlamps, four big rally lamps on their pod
    const F = P.front, B = P.rear; b.add(m.black, K.patch(F, 1, 2.35, 2.85, -1.7, 1.7, 0.02)).add(m.black, K.patch(F, 1, 1.32, 2.05, -2.3, 2.3, 0.02)); for (let i = 0; i < 4; i++) b.add(m.gloss, K.patch(F, 1, 1.4 + i * 0.17, 1.46 + i * 0.17, -2.2, 2.2, 0.05, 9));
    for (const s of [-1, 1]) { b.add(m.gloss, K.patch(F, 1, 2.42, 3.0, s * 2.35 - 0.52, s * 2.35 + 0.52, 0.02, 4)).add(m.head, K.patch(F, 1, 2.5, 2.92, s * 2.35 - 0.42, s * 2.35 + 0.42, 0.04, 4)).add(m.lens, K.patch(F, 1, 2.43, 2.99, s * 2.35 - 0.51, s * 2.35 + 0.51, 0.07, 4)); b.add(m.amber, K.patch(F, 1, 2.15, 2.27, s * 2.55 - 0.3, s * 2.55 + 0.3, 0.03)); b.add(m.orange, rbox(0.3, 0.16, 0.1, 0.03), 8.5, 1.4, s * 1.2); }
    b.add(m.gloss, rbox(0.1, 0.16, 3.5, 0.04), 8.42, 3.62, 0); for (const z of [-1.62, -0.55, 0.55, 1.62]) { b.add(m.gloss, lathe([[0.001, -0.42], [0.2, -0.4], [0.36, -0.28], [0.44, -0.08], [0.45, 0.02]], 36).rotateZ(-H), 8.85, 3.52, z).add(m.steel, lathe([[0.45, -0.01], [0.48, 0.02], [0.47, 0.07], [0.42, 0.08], [0.41, 0.03]], 44).rotateZ(-H), 8.85, 3.52, z).add(m.pod, K.face(0.42, 8.86, 3.52, z, 0.02)).add(m.lens, lathe([[0.42, 0.06], [0.22, 0.1], [0.001, 0.11]], 32).rotateZ(-H), 8.85, 3.52, z); b.add(m.dark, rbox(0.3, 0.3, 0.12, 0.03), 8.44, 3.24, z); }
    // ---- tail: lamps, bumper intake, plate, wing stays, exhaust
    for (const s of [-1, 1]) { b.add(m.tail, K.patch(B, -1, 3.05, 3.85, s * 2.5 - 0.36, s * 2.5 + 0.36, 0.03, 4)).add(m.back, K.patch(B, -1, 2.78, 2.97, s * 2.5 - 0.34, s * 2.5 + 0.34, 0.03)); b.add(m.amber, K.patch(B, -1, 3.42, 3.56, s * 2.5 - 0.3, s * 2.5 + 0.3, 0.05)); } b.add(m.black, K.patch(B, -1, 1.75, 2.2, -2.4, 2.4, 0.02)); b.add(m.gloss, cyl(0.15, 0.5, 16).rotateZ(H), -8.3, 1.5, 1.6);
    b.pair(s => { b.add(m.gloss, rbox(1.3, 0.05, 0.12, 0.02), -7.6, 6.63, s * 1.1); b.add(m.shell, rbox(0.5, 0.36, 0.05, 0.02), 2.2, 4.88, s * 3.62); b.add(m.steel, rbox(0.03, 0.36, 0.56, 0.01, 1), 1.93, 4.87, s * 3.62); });
    b.add(m.black, rbox(0.05, 0.28, 0.9, 0.02), 0.27, 6.52, 0); K.extra('aerial').add(m.black, cyl(0.025, 2.6, 6, 0.012), -3.6, 7.6, 0.8, 0, 0, 0.35); // scoop mouth, aerial
    for (const z of [1.2, -0.9]) b.add(m.gloss, rod([3.75, 4.36, z], [2.55, 5.32, z - 0.9], 0.03, 6)); // wipers
    b.pair(s => { for (const x of [6.75, 3.95]) K.pin(b, m, x, body.deck(x, 2.55), s * 2.55); });
    // ---- inside: floor, dash, two seats, roll cage, two crew
    b.add(m.trim, rbox(6.0, 0.12, 5.9, 0.04), -0.1, 1.3, 0); b.add(m.trim, rbox(0.8, 0.7, 5.6, 0.2, 5), 2.5, 3.9, 0); b.add(m.gloss, rbox(0.12, 0.3, 0.9, 0.04), 2.08, 4.1, -1.35); b.add(m.trim, rbox(0.1, 3, 5.9, 0.03), -3.1, 2.75, 0); b.add(m.trim, rbox(3.8, 0.1, 5.6, 0.04), -5.0, 4.2, 0);
    b.pair(s => { const z = s * 1.35; K.seat(b, m, -0.6, 2.35, z, 1.05); K.driver(b, m, -0.45, 2.45, z, 'suit', s < 0 ? 'helmet' : 'helmet2', 1.06); b.add(m.gloss, tube([[-1.75, 1.4, s * 2.7], [-1.75, 4.4, s * 2.72], [-1.7, 5.75, s * 2.35], [0.5, 5.8, s * 2.3], [2.6, 4.3, s * 2.6], [2.6, 1.4, s * 2.65]], 0.09, 8, 5)); b.add(m.gloss, rod([-1.7, 5.7, s * 2.35], [-5.2, 4.3, s * 2.3], 0.08)); }); b.add(m.gloss, rod([-1.75, 5.82, -2.2], [-1.75, 5.82, 2.2], 0.09)).add(m.gloss, rod([-1.75, 2.0, -2.6], [-1.75, 5.7, 2.3], 0.08));
    // ---- running gear on the spine: motor, battery, shock towers, diffs
    for (const e of [1, -1]) { b.add(m.housing, cyl(0.62, 0.9, 24).rotateX(H), 5.2 * e, 1.62, 0); b.add(m.arm, plateOf(K.L, [[-1.3, 2.7], [-0.55, 3.72], [0.55, 3.72], [1.3, 2.7]], 0.12), 4.15 * e, 0, 0); b.pair(s => b.add(m.dark, cyl(0.07, 0.72, 10).rotateX(H), 4.5 * e, 3.35, s * 1.25).add(m.arm, rbox(0.4, 0.3, 0.3, 0.05), 4.35 * e, 3.35, s * 0.98)); }
    // ---- numbers and names
    for (const s of [-1, 1]) { K.sticker(body.side, 0.0, 1.7, 2.2, 3.75, s, number); K.sticker(body.side, -2.5, -1.12, 1.62, 1.92, s, word('DESKRIDE', 'italic 800 #px system-ui,sans-serif', '#0b1030')); b.add(m.black, rbox(0.7, 0.2, 0.03, 0.012), -0.45, 3.98, s * (body.wide(-0.45, 3.98) + 0.004)).add(m.steel, rbox(0.56, 0.08, 0.06, 0.025), -0.45, 4.0, s * (body.wide(-0.45, 3.98) + 0.045)); }
    K.badge(B, -1, 3.2, 3.62, -1.55, 1.55, word('DESKRIDE', 'italic 800 #px system-ui,sans-serif', '#f6f5f0')); K.badge(B, -1, 2.5, 2.76, -1.55, 1.55, word('SMALL MACHINES', '700 #px system-ui,sans-serif', '#f6f5f0'));
    K.onTop(body.top, -3.4, -1.2, -1.1, 1.1, number);
  },
};
const { PI } = Math, H = PI / 2, plateOf = ({ plate }, pts, t) => plate(pts, t, 0.03).rotateY(H);
export { rig } from './rig.js';
