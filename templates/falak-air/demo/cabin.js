// Falak Airways: the cabin interior, built in code. Curved lining with real window openings,
// overhead bins, mood-lit ceiling, a Business cabin of twelve suites and sixty Economy seats (instanced).
import { THREE, loft, sweepZ, smooth2, rrectPts, rbox, merge, mat4, mirrorX, canvasTex, drawEmblem, drawWordmark, wordmarkWidth, glowTex, lerp, clamp, sstep, easeIO, rng } from '/templates/falak-air/demo/gfx-util.js';
import { AC } from '/templates/falak-air/demo/aircraft.js';
import { SEATS, CABIN, ROWS } from '/templates/falak-air/demo/seats.js';

const Ri = 1.86, CY = AC.CY, L = CABIN.L, TH = AC.th;
const WIN_N = 33, WIN_Z0 = AC.winZ0, WIN_P = AC.winPitch;
const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

export const SEAT_COLORS = {
  economy: { free: new THREE.Color(0x2c3f95), taken: new THREE.Color(0x4b5162), hover: new THREE.Color(0x5b78e6), head: new THREE.Color(0xe7d2a8), headTaken: new THREE.Color(0x676d7c) },
  business: { free: new THREE.Color(0xe9dac1), taken: new THREE.Color(0x565c6c), hover: new THREE.Color(0xfff1d2), head: new THREE.Color(0x1b2760), headTaken: new THREE.Color(0x3f4452) }
};

/* ---------- textures ---------- */
function floorTex() {
  const W = 512, H = 2560, sx = W / 3.6, sz = H / L;
  return canvasTex(W, H, (c) => {
    c.fillStyle = '#141a3b'; c.fillRect(0, 0, W, H);
    const r = rng(5);
    for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + r() * 0.035})`; c.fillRect(r() * W, r() * H, 1.5, 1.5); }
    // aisle runners with a small star lattice
    const runner = (x0, x1, z0, z1) => {
      c.fillStyle = '#1b2350'; c.fillRect(W / 2 + x0 * sx, z0 * sz, (x1 - x0) * sx, (z1 - z0) * sz);
      c.strokeStyle = 'rgba(216,185,127,.22)'; c.lineWidth = 1;
      const cx = W / 2 + (x0 + x1) / 2 * sx;
      for (let z = z0 + 0.15; z < z1; z += 0.3) { const y = z * sz, s = 7; c.beginPath(); c.moveTo(cx, y - s); c.lineTo(cx + s, y); c.lineTo(cx, y + s); c.lineTo(cx - s, y); c.closePath(); c.stroke(); }
    };
    runner(-0.25, 0.25, 8.3, L); runner(-1.1, -0.65, 0, 8.3); runner(0.65, 1.1, 0, 8.3); runner(-1.8, 1.8, 0, 1.3); runner(-1.8, 1.8, 7.35, 8.55);
    // soft contact shadows under every seat
    c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 16; c.fillStyle = '#000';
    for (const s of SEATS) {
      const w = s.cabin === 'business' ? 0.66 : 0.5, z0 = s.cabin === 'business' ? s.z - 1.44 : s.z - 0.28, d = s.cabin === 'business' ? 2.02 : 0.66;
      c.shadowOffsetX = 3000; c.fillRect(W / 2 + (s.x - w / 2) * sx - 3000, z0 * sz, w * sx, d * sz);
    }
  }, { aniso: 8 });
}
function binTex() {
  return canvasTex(256, 256, (c, W, H) => {
    const g = c.createLinearGradient(0, H, 0, 0);
    g.addColorStop(0, '#b9b1a4'); g.addColorStop(0.3, '#e3dbcf'); g.addColorStop(0.62, '#f3ede3'); g.addColorStop(1, '#d6cec2');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(40,36,48,.5)'; c.fillRect(0, 0, 2, H * 0.74); c.fillRect(W - 2, 0, 2, H * 0.74);
    c.fillStyle = 'rgba(40,36,48,.28)'; c.fillRect(0, H * 0.255, W, 2);
    c.fillStyle = '#c9a868'; c.beginPath(); c.roundRect(W / 2 - 22, H * 0.56, 44, 7, 3.5); c.fill();
  }, { repeat: true });
}
function psuTex() {
  return canvasTex(256, 64, (c, W, H) => {
    c.fillStyle = '#8f887f'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2630'; c.beginPath(); c.roundRect(40, 14, 176, 36, 18); c.fill();
    for (const x of [70, 128, 186]) { const g = c.createRadialGradient(x, 32, 1, x, 32, 15); g.addColorStop(0, '#fff3d6'); g.addColorStop(0.45, '#ffcf8a'); g.addColorStop(1, 'rgba(60,40,20,0)'); c.fillStyle = g; c.fillRect(x - 16, 16, 32, 32); }
  }, { repeat: true });
}
function bulkheadTex(rear) {
  return canvasTex(1024, 660, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#26306c'); g.addColorStop(0.4, '#141c4a'); g.addColorStop(1, '#0a0f2c');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 9) { c.fillStyle = 'rgba(255,255,255,.022)'; c.fillRect(x, 0, 1.5, H); c.fillStyle = 'rgba(0,0,0,.09)'; c.fillRect(x + 4, 0, 1.5, H); }
    const wash = c.createRadialGradient(W / 2, H * 0.36, 10, W / 2, H * 0.36, W * 0.36);
    wash.addColorStop(0, 'rgba(255,214,150,.34)'); wash.addColorStop(1, 'rgba(255,214,150,0)');
    c.fillStyle = wash; c.fillRect(0, 0, W, H);
    if (rear) {
      // curtained doorway to the galley
      c.fillStyle = '#0a0d22'; c.beginPath(); c.roundRect(W / 2 - 92, H * 0.2, 184, H * 0.8, [70, 70, 0, 0]); c.fill();
      for (let i = 0; i < 12; i++) { const x = W / 2 - 84 + i * 14; const pg = c.createLinearGradient(x, 0, x + 14, 0); pg.addColorStop(0, '#3a2f45'); pg.addColorStop(0.5, '#9a8463'); pg.addColorStop(1, '#3a2f45'); c.fillStyle = pg; c.fillRect(x, H * 0.24, 14, H * 0.76); }
    } else {
      c.shadowColor = 'rgba(255,205,130,.9)'; c.shadowBlur = 26;
      drawEmblem(c, W / 2, H * 0.37, 92, '#f1d7a0', 6.5);
      c.shadowBlur = 0;
      c.strokeStyle = '#e3c58d'; c.lineWidth = 4.2; c.lineCap = 'butt';
      const h = 30, w = wordmarkWidth(h, 0.7); drawWordmark(c, W / 2 - w / 2, H * 0.6, h, 0.7);
    }
    c.fillStyle = 'rgba(216,185,127,.5)'; c.fillRect(0, H * 0.925, W, 2.5);
  });
}
function screenTex(seat) {
  return canvasTex(512, 320, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0b1340'); g.addColorStop(0.6, '#2a2468'); g.addColorStop(1, '#c2603a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const sun = c.createRadialGradient(W * 0.8, H * 0.9, 4, W * 0.8, H * 0.9, 190);
    sun.addColorStop(0, 'rgba(255,214,140,.95)'); sun.addColorStop(1, 'rgba(255,170,90,0)');
    c.fillStyle = sun; c.fillRect(0, 0, W, H);
    drawEmblem(c, 66, 64, 30, '#f1d7a0', 3);
    c.fillStyle = '#f7ecd8'; c.textBaseline = 'alphabetic';
    c.font = '500 30px system-ui,sans-serif'; c.fillText('Welcome aboard', 116, 58);
    c.font = '400 20px system-ui,sans-serif'; c.fillStyle = 'rgba(247,236,216,.8)'; c.fillText(seat && seat.cabin === 'business' ? 'Business Suite' : 'Economy', 116, 86);
    c.font = '600 108px system-ui,sans-serif'; c.fillStyle = '#fff'; c.fillText(seat ? seat.id : '', 40, 232);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.5; c.setLineDash([3, 7]); c.beginPath(); c.moveTo(44, 274); c.quadraticCurveTo(W / 2, 236, W - 60, 274); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(44, 274, 5, 0, 7); c.arc(W - 60, 274, 5, 0, 7); c.fill();
    c.font = '500 16px system-ui,sans-serif'; c.fillText('MCT', 34, 302); c.fillText('Flying the quiet hour', W - 196, 302);
  }, { mip: false });
}

/* ---------- shell ---------- */
function liningGeo(side) {
  const th = (y) => Math.asin((y - CY) / Ri), dW = 0.245 / Ri;
  const ths = [0, 0.15, 0.3, 0.45, 0.6, 0.62, 0.72].map(th);
  for (let i = 0; i <= 4; i++) ths.push(TH - dW + 2 * dW * i / 4);
  const yTop = CY + Ri * Math.sin(TH + dW);
  for (let i = 1; i <= 3; i++) ths.push(th(lerp(yTop, 1.6, i / 3)));
  const w0 = 7, w1 = 11; // rows of the window band
  const zs = [0];
  for (let k = 0; k < WIN_N; k++) zs.push(WIN_Z0 + k * WIN_P - 0.165, WIN_Z0 + k * WIN_P + 0.165);
  zs.push(L);
  const nz = zs.length, nt = ths.length, pos = [], nor = [], cols = [], idx = [];
  const dado = new THREE.Color(0x77727c), dado2 = new THREE.Color(0x55515c), wall = new THREE.Color(0xe6dfd2), top = new THREE.Color(0xf2ece1), tmp = new THREE.Color();
  for (let i = 0; i < nz; i++) for (let j = 0; j < nt; j++) {
    const t = ths[j], y = CY + Ri * Math.sin(t);
    pos.push(side * Ri * Math.cos(t), y, zs[i]); nor.push(-side * Math.cos(t), -Math.sin(t), 0);
    if (y <= 0.605) tmp.copy(dado2).lerp(dado, clamp(y / 0.5)); else tmp.copy(wall).lerp(top, sstep(1.2, 1.6, y));
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  for (let i = 0; i < nz - 1; i++) for (let j = 0; j < nt - 1; j++) {
    if (i % 2 === 1 && j >= w0 && j < w1) continue;
    const a = i * nt + j, b = a + nt, c = a + 1, d = b + 1;
    if (side < 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.setIndex(idx);
  return g;
}
// port-side window surround, centred on z = 0: flange, raised bezel and the tunnel out to the glass
function surroundGeo() {
  const defs = [[Ri - 0.003, 0.2, 0.275, 0.03], [Ri - 0.016, 0.182, 0.257, 0.1], [Ri - 0.016, 0.16, 0.234, 0.106], [Ri + 0.006, 0.143, 0.215, 0.105], [AC.R - 0.004, 0.129, 0.184, 0.1]];
  const rings = defs.map(([rho, hw, hh, r]) => rrectPts(hw, hh, r, 10).map(([u, v]) => { const t = TH + v / Ri; return [-rho * Math.cos(t), CY + rho * Math.sin(t), u]; }));
  let g = loft(rings, { closed: true });
  const N = g.attributes.normal;
  if (N.getX(45 + 3) < 0) g = loft(rings, { closed: true, flip: true }); // the bezel faces into the cabin
  return g;
}
function glassGeo() {
  const rho = AC.R - 0.008, pts = rrectPts(0.129, 0.184, 0.1, 10);
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))), 4);
  const P = g.attributes.position, N = g.attributes.normal;
  for (let i = 0; i < P.count; i++) { const u = P.getX(i), v = P.getY(i), t = TH + v / Ri; P.setXYZ(i, -rho * Math.cos(t), CY + rho * Math.sin(t), u); N.setXYZ(i, Math.cos(t), -Math.sin(t), 0); }
  return g;
}
function sectionShape(x0) {
  // cabin cross-section (to the bin line), optionally only the part beyond |x| > x0 on the starboard side
  const s = new THREE.Shape(), a0 = Math.asin((0 - CY) / Ri), a1 = Math.asin((1.6 - CY) / Ri);
  if (x0 == null) {
    s.moveTo(-Ri * Math.cos(a0), 0); s.lineTo(Ri * Math.cos(a0), 0);
    for (let i = 1; i <= 40; i++) { const a = lerp(a0, Math.PI - a0, i / 40); s.lineTo(Ri * Math.cos(a), CY + Ri * Math.sin(a)); }
  } else {
    s.moveTo(x0, 0); s.lineTo(Ri * Math.cos(a0), 0);
    for (let i = 1; i <= 14; i++) { const a = lerp(a0, a1, i / 14); s.lineTo(Ri * Math.cos(a), CY + Ri * Math.sin(a)); }
    s.lineTo(1.08, 1.6); s.lineTo(x0 + 0.06, 1.6); s.quadraticCurveTo(x0, 1.6, x0, 1.54);
  }
  return s;
}

/* ---------- seats ---------- */
const RECL = 0.16, PREC = 0.2;
function ecoParts() {
  const pan = rbox(0.44, 0.115, 0.46, 0.05, 2), back = rbox(0.44, 0.7, 0.09, 0.045, 2), head = rbox(0.31, 0.2, 0.07, 0.035, 2);
  const shell = rbox(0.446, 0.64, 0.035, 0.03, 1), tray = rbox(0.36, 0.23, 0.018, 0.008, 1), screen = new THREE.PlaneGeometry(0.25, 0.155);
  const arm = rbox(0.05, 0.04, 0.36, 0.018, 1), beam = rbox(1.36, 0.05, 0.34, 0.02, 1), leg = rbox(0.045, 0.36, 0.3, 0.02, 1);
  const piv = mat4(0, 0.47, 0.215, RECL, 0, 0);
  const P = {
    pan: { g: pan, m: mat4(0, 0.445, -0.01, 0.06) }, back: { g: back, m: mat4(0, 0.35, 0.02) }, head: { g: head, m: mat4(0, 0.6, -0.032) },
    shell: { g: shell, m: mat4(0, 0.33, 0.066) }, tray: { g: tray, m: mat4(0, 0.25, 0.094) }, screen: { g: screen, m: mat4(0, 0.475, 0.0845) }
  };
  const inPiv = (p) => piv.clone().multiply(p.m);
  return {
    P, piv,
    fabric: merge([P.pan, { g: back, m: inPiv(P.back) }]),
    head: merge([{ g: head, m: inPiv(P.head) }]),
    hard: merge([{ g: shell, m: inPiv(P.shell) }]),
    tray: merge([{ g: tray, m: inPiv(P.tray) }]),
    screen: merge([{ g: screen, m: inPiv(P.screen) }]),
    frame: merge([{ g: beam, m: mat4(0, 0.36, 0) }, { g: leg, m: mat4(-0.47, 0.18, 0) }, { g: leg, m: mat4(0.47, 0.18, 0) },
      ...[-0.705, -0.235, 0.235, 0.705].map((x) => ({ g: arm, m: mat4(x, 0.63, -0.02) }))])
  };
}

const XS = -0.06, XC = 0.205; // seat and console offsets inside a suite (console on the aisle side)
function shellWall() {
  // plan-view path of the privacy shell: aisle side, around the back, along the window side
  const pts = [], add = (x, z, h) => pts.push([x, z, h]);
  add(0.302, -0.34, 0.66); add(0.302, -0.1, 0.9); add(0.302, 0.12, 1.14); add(0.302, 0.4, 1.22);
  for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI / 2; add(0.302 - 0.12 + Math.cos(a) * 0.12, 0.4 + Math.sin(a) * 0.12, 1.22); }
  add(-0.182, 0.52, 1.22);
  for (let i = 1; i <= 6; i++) { const a = Math.PI / 2 + i / 6 * Math.PI / 2; add(-0.182 + Math.cos(a) * 0.12, 0.4 + Math.sin(a) * 0.12, 1.22); }
  add(-0.302, 0.1, 1.16); add(-0.302, -0.2, 0.96); add(-0.302, -0.45, 0.78);
  const T = 0.034, n = pts.length, rings = [], top = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz); tx /= l; tz /= l;
    const nx = -tz, nz = tx, [x, z, h] = pts[i]; // normal pointing into the suite
    rings.push([[x, 0, z], [x, h, z], [x, h, z], [x + nx * T, h, z + nz * T], [x + nx * T, h, z + nz * T], [x + nx * T, 0, z + nz * T]]);
    top.push(new THREE.Vector3(x + nx * T / 2, h + 0.004, z + nz * T / 2));
  }
  let g = loft(rings, { closed: false });
  // outer wall of the first segment must face out towards the aisle (+x)
  if (g.attributes.normal.getX(0) < 0) g = loft(rings, { closed: false, flip: true });
  const cap = (r) => { const q = new THREE.BufferGeometry(); const [a, b, , c, , d] = r; q.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d, ...a, ...c, ...b, ...a, ...d, ...c], 3)); q.computeVertexNormals(); q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(24), 2)); return q; };
  const c0 = cap(rings[0]), c1 = cap(rings[n - 1]);
  const trim = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(top, false, 'centripetal'), 60, 0.011, 6, false);
  return { wall: merge([{ g }, { g: c0 }, { g: c1 }]), trim };
}
function podParts() {
  const sw = shellWall();
  const front = rbox(0.62, 1.12, 0.06, 0.02, 1), console_ = rbox(0.13, 0.6, 0.86, 0.03, 1), top = rbox(0.134, 0.02, 0.868, 0.008, 1), plinth = rbox(0.4, 0.3, 0.5, 0.04, 1), otb = rbox(0.42, 0.34, 0.38, 0.04, 1);
  const pan = rbox(0.42, 0.13, 0.52, 0.055, 2), back = rbox(0.42, 0.74, 0.12, 0.055, 2), pillow = rbox(0.28, 0.2, 0.08, 0.04, 2), ott = rbox(0.4, 0.12, 0.36, 0.05, 2), legrest = rbox(0.4, 0.07, 0.21, 0.03, 1);
  const screen = new THREE.PlaneGeometry(0.42, 0.26), lamp = new THREE.CylinderGeometry(0.03, 0.042, 0.07, 16, 1, true), stem = new THREE.CylinderGeometry(0.008, 0.012, 0.09, 8), trayG = rbox(0.3, 0.016, 0.36, 0.007, 1);
  const piv = mat4(XS, 0.46, 0.25, PREC, 0, 0);
  const P = {
    pan: { g: pan, m: mat4(XS, 0.42, -0.02) }, back: { g: back, m: mat4(0, 0.37, 0.03) }, pillow: { g: pillow, m: mat4(0, 0.62, -0.05) },
    ott: { g: ott, m: mat4(XS, 0.41, -1.15) }, legrest: { g: legrest, m: mat4(0, -0.105, 0, Math.PI / 2) }
  };
  const inPiv = (p) => piv.clone().multiply(p.m);
  const hard = merge([{ g: sw.wall }, { g: front, m: mat4(0, 0.56, -1.39) }, { g: console_, m: mat4(XC, 0.3, 0.1) }, { g: plinth, m: mat4(XS, 0.17, 0) }, { g: otb, m: mat4(XS, 0.17, -1.16) }]);
  const trim = merge([{ g: sw.trim }, { g: top, m: mat4(XC, 0.61, 0.1) }, { g: stem, m: mat4(XC, 0.665, 0.44) }]);
  return {
    P, piv, pan, back, pillow, legrest, trayG, screen,
    hard, trim,
    leather: merge([P.pan, { g: back, m: inPiv(P.back) }, P.ott]),
    pillowG: merge([{ g: pillow, m: inPiv(P.pillow) }]),
    screenG: merge([{ g: screen, m: mat4(XS + 0.02, 0.86, -1.358) }]),
    lampG: merge([{ g: lamp, m: mat4(XC, 0.735, 0.44) }])
  };
}

export function buildCabin({ renderer, mobile = false, skyEnv }) {
  const group = new THREE.Group();
  const cut = new THREE.Plane(new THREE.Vector3(0, -1, 0), 9);
  const clip = [cut];

  /* reflections: a small light studio standing in for the cabin */
  const env = (() => {
    const s = new THREE.Scene(); s.background = new THREE.Color(0x15121c);
    const pl = (w, h, c, x, y, z, rx, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m); };
    pl(3, 14, [2.6, 2.1, 1.5], 0, 3, 0, Math.PI / 2, 0); pl(14, 1.6, [3.4, 1.6, 0.7], -4, 0.6, 0, 0, Math.PI / 2); pl(14, 1.4, [0.3, 0.42, 1.1], 4, 0.6, 0, 0, Math.PI / 2);
    pl(8, 14, [0.03, 0.035, 0.08], 0, -2, 0, Math.PI / 2, 0); pl(1.2, 1.2, [3, 2.4, 1.6], 0, 1.4, -5, 0, 0);
    const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.03).texture; pm.dispose();
    return t;
  })();

  const std = (o) => new THREE.MeshStandardMaterial({ envMap: env, envMapIntensity: 0.55, roughness: 0.8, metalness: 0, ...o });
  const M = {
    lining: std({ vertexColors: true, roughness: 0.82, clippingPlanes: clip }),
    surround: std({ color: 0xf0eadf, roughness: 0.55, clippingPlanes: clip, envMapIntensity: 0.8 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, roughness: 0.03, metalness: 0, envMap: env, envMapIntensity: 1.4, depthWrite: false, side: THREE.DoubleSide, clippingPlanes: clip }),
    bins: std({ map: binTex(), roughness: 0.42, clippingPlanes: clip, envMapIntensity: 0.9 }),
    ceiling: std({ color: 0xf1ebe0, roughness: 0.7, clippingPlanes: clip, emissive: 0x6a4a52, emissiveIntensity: 0.55 }),
    cove: new THREE.MeshBasicMaterial({ vertexColors: true, clippingPlanes: clip, side: THREE.DoubleSide }),
    psu: std({ map: psuTex(), emissive: 0xffffff, emissiveMap: psuTex(), emissiveIntensity: 1.3, roughness: 0.4, clippingPlanes: clip }),
    floor: std({ map: floorTex(), roughness: 0.96, envMapIntensity: 0.2 }),
    bulk: std({ map: bulkheadTex(false), roughness: 0.75, clippingPlanes: clip }),
    bulkRear: std({ map: bulkheadTex(true), roughness: 0.75, clippingPlanes: clip }),
    navy: std({ color: 0x151d4d, roughness: 0.62, envMapIntensity: 0.7 }),
    navyClip: std({ color: 0x151d4d, roughness: 0.62, envMapIntensity: 0.7, clippingPlanes: clip }),
    champagne: new THREE.MeshStandardMaterial({ color: 0xd8b97f, metalness: 1, roughness: 0.24, envMap: env, envMapIntensity: 1.3 }),
    champagneClip: new THREE.MeshStandardMaterial({ color: 0xd8b97f, metalness: 1, roughness: 0.24, envMap: env, envMapIntensity: 1.3, clippingPlanes: clip }),
    fabric: std({ color: 0xffffff, roughness: 0.92 }),
    leather: std({ color: 0xffffff, roughness: 0.5, envMapIntensity: 0.75 }),
    hard: std({ color: 0x1a1d2c, roughness: 0.45, envMapIntensity: 0.9 }),
    tray: std({ color: 0x2a2d3c, roughness: 0.5 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x04050a, roughness: 0.08, metalness: 0.2, envMap: env, envMapIntensity: 1.3, emissive: 0x18224a, emissiveIntensity: 0.5 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x3a3e4c, metalness: 0.9, roughness: 0.4, envMap: env }),
    lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.25, 0.62), side: THREE.DoubleSide }),
    floorLight: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.2) }),
    skin: new THREE.MeshPhysicalMaterial({ color: 0xf1eee8, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.08, envMap: skyEnv, clippingPlanes: clip })
  };

  /* shell */
  group.add(new THREE.Mesh(liningGeo(-1), M.lining), new THREE.Mesh(liningGeo(1), M.lining));
  const sg = surroundGeo(), gg = glassGeo(), ry = new THREE.Matrix4().makeRotationY(Math.PI), m4 = new THREE.Matrix4();
  const sur = new THREE.InstancedMesh(sg, M.surround, WIN_N * 2), gls = new THREE.InstancedMesh(gg, M.glass, WIN_N * 2 - 1);
  const warm = new THREE.Color(1.0, 0.86, 0.7), cool = new THREE.Color(0.8, 0.86, 1.0);
  let gi = 0;
  for (let k = 0; k < WIN_N; k++) {
    const z = WIN_Z0 + k * WIN_P;
    m4.makeTranslation(0, 0, z); sur.setMatrixAt(k * 2, m4); sur.setColorAt(k * 2, warm); if (k) gls.setMatrixAt(gi++, m4);
    m4.makeTranslation(0, 0, z).multiply(ry); sur.setMatrixAt(k * 2 + 1, m4); sur.setColorAt(k * 2 + 1, cool); gls.setMatrixAt(gi++, m4);
  }
  sur.frustumCulled = gls.frustumCulled = false; gls.renderOrder = 3;
  group.add(sur, gls);

  // bins, ceiling, cove light and service strip
  const binP = smooth2([[1.565, 1.59], [1.34, 1.566], [1.08, 1.585], [0.9, 1.67], [0.81, 1.84], [0.785, 2.0], [0.8, 2.085], [0.87, 2.112]], 30);
  const mkSweep = (prof, want) => { let g = sweepZ(prof, 0, L); const N = g.attributes.normal, k = Math.floor(prof.length / 2); if (!want(N.getX(k), N.getY(k))) g = sweepZ(prof, 0, L, { flip: true }); return g; };
  const binR = mkSweep(binP, (x, y) => x < 0 || y < 0), binL = mkSweep(binP.map(([x, y]) => [-x, y]), (x, y) => x > 0 || y < 0);
  M.bins.map.repeat.set(1 / 1.04, 1);
  group.add(new THREE.Mesh(binR, M.bins), new THREE.Mesh(binL, M.bins));
  const ceilP = []; for (let i = 0; i <= 24; i++) { const x = lerp(0.75, -0.75, i / 24); ceilP.push([x, 2.14 + 0.1 * (1 - (x / 0.75) ** 2)]); }
  group.add(new THREE.Mesh(mkSweep(ceilP, (x, y) => y < 0), M.ceiling));
  // cove light: colour runs from warm champagne at the front to twilight violet at the back
  const coveCols = [[2.9, 2.0, 1.2], [2.9, 1.55, 1.2], [2.3, 1.15, 1.7], [1.25, 1.0, 2.4]];
  const coveColor = (t, out) => { const f = clamp(t) * 3, i = Math.min(2, Math.floor(f)), u = f - i; out[0] = lerp(coveCols[i][0], coveCols[i + 1][0], u); out[1] = lerp(coveCols[i][1], coveCols[i + 1][1], u); out[2] = lerp(coveCols[i][2], coveCols[i + 1][2], u); return out; };
  for (const s of [1, -1]) {
    const NZ = 24, rings = [], cc = [], t3 = [0, 0, 0];
    for (let i = 0; i <= NZ; i++) { const z = L * i / NZ; rings.push([[s * 0.735, 2.165, z], [s * 0.885, 2.118, z]]); coveColor(i / NZ, t3); cc.push(...t3, ...t3); }
    const g = loft(rings, { closed: false }); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
    group.add(new THREE.Mesh(g, M.cove));
    const psu = sweepZ([[s * 1.31, 1.562], [s * 1.11, 1.578]], 0, L, { flip: s > 0 });
    group.add(new THREE.Mesh(psu, M.psu));
  }
  M.psu.map.repeat.set(1 / WIN_P, 1); M.psu.emissiveMap.repeat.set(1 / WIN_P, 1);
  M.psu.side = THREE.DoubleSide;

  // dado trim lines
  for (const s of [1, -1]) {
    const y = 0.61, x = s * (Math.sqrt(Ri * Ri - (y - CY) ** 2) - 0.004);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, L, 6).rotateX(Math.PI / 2), M.champagneClip); t.position.set(x, y, L / 2); group.add(t);
  }

  /* floor */
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.6, L).rotateX(-Math.PI / 2), M.floor); floor.position.set(0, 0, L / 2); group.add(floor);
  const strips = [];
  const strip = (x, z0, z1) => strips.push({ g: new THREE.BoxGeometry(0.014, 0.006, z1 - z0), m: mat4(x, 0.004, (z0 + z1) / 2) });
  strip(-0.262, 8.75, 17.85); strip(0.262, 8.75, 17.85);
  for (const x of [0.655, 1.095]) { strip(x, 1.35, 7.3); strip(-x, 1.35, 7.3); }
  group.add(new THREE.Mesh(merge(strips), M.floorLight));

  /* bulkheads and partitions */
  const bulkGeo = (flip) => { const g = new THREE.ShapeGeometry(sectionShape(), 1); const P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (flip ? -1 : 1) * P.getX(i) / 3.8 + 0.5, P.getY(i) / 2.42); return g; };
  const bf = new THREE.Mesh(bulkGeo(false), M.bulk); bf.position.z = 0.002; group.add(bf);
  const br = new THREE.Mesh(bulkGeo(true), M.bulkRear); br.rotation.y = Math.PI; br.position.z = L - 0.002; group.add(br);
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.006, 8, 96), M.champagneClip); orbit.scale.set(1, 0.46, 1); orbit.rotation.z = 0.42; orbit.position.set(0, 1.525, 0.03); group.add(orbit);
  const divShape = sectionShape(0.31), divGeoR = new THREE.ExtrudeGeometry(divShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 6 });
  const divR = new THREE.Mesh(divGeoR, M.navyClip); divR.position.z = CABIN.dividerZ; group.add(divR);
  const divL = new THREE.Mesh(mirrorX(divGeoR), M.navyClip); divL.position.z = CABIN.dividerZ; group.add(divL);
  for (const s of [1, -1]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.78, 6).rotateZ(Math.PI / 2), M.champagneClip); t.position.set(s * 0.7, 1.607, CABIN.dividerZ + 0.025); group.add(t); }
  // the bar between the cabins
  const bar = new THREE.Mesh(merge([{ g: rbox(1.1, 1.0, 0.46, 0.06, 2), m: mat4(0, 0.5, 7.95) }]), M.navy); group.add(bar);
  const barTop = new THREE.Mesh(merge([{ g: rbox(1.12, 0.025, 0.48, 0.01, 1), m: mat4(0, 1.012, 7.95) }]), M.champagne); group.add(barTop);

  /* outer skin: only seen when the roof is lifted for seat selection */
  const skin = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(AC.R, AC.R, L + 0.2, 72, 1, true).rotateX(Math.PI / 2), M.skin); tube.position.set(0, CY, L / 2); skin.add(tube);
  const capA = new THREE.Mesh(new THREE.CircleGeometry(AC.R, 72), M.skin); capA.rotation.y = Math.PI; capA.position.set(0, CY, -0.1); skin.add(capA);
  const capB = new THREE.Mesh(new THREE.CircleGeometry(AC.R, 72), M.skin); capB.position.set(0, CY, L + 0.1); skin.add(capB);
  skin.visible = false; group.add(skin);

  /* economy seats */
  const E = ecoParts(), eco = SEATS.filter((s) => s.cabin === 'economy'), biz = SEATS.filter((s) => s.cabin === 'business');
  const inst = (geo, mat, list, mfn) => { const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((s, i) => im.setMatrixAt(i, mfn(s))); im.frustumCulled = false; group.add(im); return im; };
  const at = (s) => m4.makeTranslation(s.x, 0, s.z).clone();
  const ecoFabric = inst(E.fabric, M.fabric, eco, at), ecoHead = inst(E.head, M.fabric, eco, at);
  inst(E.hard, M.hard, eco, at);
  const ecoTray = inst(E.tray, M.tray, eco, at);
  inst(E.screen, M.screen, eco, at);
  const triples = []; for (const row of CABIN.ecoRows) for (const x of [-0.955, 0.955]) triples.push({ x, z: eco.find((s) => s.row === row).z });
  inst(E.frame, M.metal, triples, at);
  // screens for the front row, on the divider
  inst(merge([{ g: new THREE.PlaneGeometry(0.25, 0.155), m: mat4(0, 0.95, 0) }]), M.screen, eco.filter((s) => s.row === 10), (s) => m4.makeTranslation(s.x, 0, CABIN.dividerZ + 0.058).clone());

  /* business suites */
  const Pd = podParts();
  const bizA = biz.filter((s) => s.aisle > 0), bizB = biz.filter((s) => s.aisle < 0);
  inst(Pd.hard, M.navy, bizA, at); inst(mirrorX(Pd.hard), M.navy, bizB, at);
  inst(Pd.trim, M.champagne, bizA, at); inst(mirrorX(Pd.trim), M.champagne, bizB, at);
  const podLeatherA = inst(Pd.leather, M.leather, bizA, at), podLeatherB = inst(mirrorX(Pd.leather), M.leather, bizB, at);
  const podPillowA = inst(Pd.pillowG, M.fabric, bizA, at), podPillowB = inst(mirrorX(Pd.pillowG), M.fabric, bizB, at);
  inst(Pd.screenG, M.screen, bizA, at); inst(mirrorX(Pd.screenG), M.screen, bizB, at);
  inst(Pd.lampG, M.lamp, bizA, at); inst(mirrorX(Pd.lampG), M.lamp, bizB, at);
  // soft halos on the suite lamps and the bar
  {
    const pts = biz.map((s) => [s.x + s.aisle * XC, 0.735, s.z + 0.44]); pts.push([-0.4, 1.1, 7.95], [0.4, 1.1, 7.95]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3));
    const halo = new THREE.Points(g, new THREE.PointsMaterial({ map: glowTex(), color: new THREE.Color(1.0, 0.7, 0.36), size: 0.42, sizeAttenuation: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.frustumCulled = false; halo.renderOrder = 4; group.add(halo);
    const dots = new THREE.Mesh(merge(pts.slice(-2).map((p) => ({ g: new THREE.SphereGeometry(0.03, 12, 8), m: mat4(p[0], p[1], p[2]) }))), M.lamp); group.add(dots);
  }

  /* seat state: colours follow free / taken / hover / filter */
  const bizIndex = new Map(); bizA.forEach((s, i) => bizIndex.set(s.id, [podLeatherA, podPillowA, i])); bizB.forEach((s, i) => bizIndex.set(s.id, [podLeatherB, podPillowB, i]));
  const tc = new THREE.Color(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  let heroSeat = null;
  function paint({ hover = null, filter = null, selected = null, match }) {
    for (const s of SEATS) {
      const C = SEAT_COLORS[s.cabin], on = match(s, filter), dim = filter && !on ? 0.34 : 1;
      const body = s.taken ? C.taken : s.id === hover ? C.hover : C.free, head = s.taken ? C.headTaken : C.head;
      if (s.cabin === 'economy') {
        ecoFabric.setColorAt(s.idx, tc.copy(body).multiplyScalar(dim)); ecoHead.setColorAt(s.idx, tc.copy(head).multiplyScalar(dim));
      } else {
        const [lm, pm, i] = bizIndex.get(s.id);
        lm.setColorAt(i, tc.copy(body).multiplyScalar(dim)); pm.setColorAt(i, tc.copy(head).multiplyScalar(dim));
      }
    }
    for (const im of [ecoFabric, ecoHead, podLeatherA, podLeatherB, podPillowA, podPillowB]) im.instanceColor.needsUpdate = true;
  }

  /* hero rigs: the selected seat is swapped for an articulated one */
  const heroMat = {
    fabric: std({ color: 0x3550c4, roughness: 0.9, emissive: 0x1a2a80, emissiveIntensity: 0.25 }),
    head: std({ color: 0xf2dcae, roughness: 0.85 }),
    leather: std({ color: 0xf4e5ca, roughness: 0.48, envMapIntensity: 0.8 }),
    pillow: std({ color: 0x1f2c6e, roughness: 0.9 }),
    ui: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })
  };
  const mesh = (p, mat) => { const m = new THREE.Mesh(p.g || p, mat); if (p.m) m.applyMatrix4(p.m); return m; };
  const heroEco = new THREE.Group(), ecoBack = new THREE.Group(), ecoFront = new THREE.Group(), ecoTrayPiv = new THREE.Group();
  heroEco.add(mesh(E.P.pan, heroMat.fabric), ecoBack, ecoFront);
  ecoBack.position.set(0, 0.47, 0.215);
  ecoBack.add(mesh(E.P.back, heroMat.fabric), mesh(E.P.head, heroMat.head), mesh(E.P.shell, M.hard), mesh(E.P.tray, M.tray), mesh(E.P.screen, M.screen));
  const ecoUI = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.155), heroMat.ui); ecoUI.position.set(0, 0.475, 0.0865);
  const ecoTrayMesh = new THREE.Mesh(rbox(0.36, 0.23, 0.018, 0.008, 1), M.tray); ecoTrayMesh.position.set(0, 0.115, 0);
  ecoTrayPiv.position.set(0, 0.135, 0.095); ecoTrayPiv.add(ecoTrayMesh); ecoFront.add(ecoUI, ecoTrayPiv);
  const heroPod = new THREE.Group(), podSeat = new THREE.Group(), podBack = new THREE.Group(), podLeg = new THREE.Group(), podTray = new THREE.Mesh(Pd.trayG, M.champagne);
  const podUI = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.26), heroMat.ui);
  const podPan = mesh(Pd.P.pan, heroMat.leather); podSeat.add(podPan, podBack, podLeg);
  podBack.position.set(XS, 0.46, 0.25); podBack.add(mesh(Pd.P.back, heroMat.leather), mesh(Pd.P.pillow, heroMat.pillow));
  podLeg.position.set(XS, 0.455, -0.28); podLeg.add(mesh(Pd.P.legrest, heroMat.leather));
  heroPod.add(podSeat, mesh(Pd.P.ott, heroMat.leather), podTray, podUI);
  podUI.position.set(XS + 0.02, 0.86, -1.3565);
  heroEco.visible = heroPod.visible = false; group.add(heroEco, heroPod);
  const reading = new THREE.PointLight(0xffd9a0, 0, 2.6, 1.6); group.add(reading);
  const marker = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 8, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.9, 1.0), transparent: true, opacity: 0, depthWrite: false })); marker.renderOrder = 5; group.add(marker);
  let uiTex = null, markerOn = 0, delay = 0;
  const st = { relax: 0, bed: 0, dine: 0, ui: 0 }, tg = { relax: 0, bed: 0, dine: 0, ui: 0 }, rate = { relax: 1 / 1.3, bed: 1 / 2.3, dine: 1 / 1.1, ui: 1 / 0.9 };

  function restore(s) {
    if (!s) return;
    if (s.cabin === 'economy') {
      m4.makeTranslation(s.x, 0, s.z); ecoFabric.setMatrixAt(s.idx, m4); ecoHead.setMatrixAt(s.idx, m4); ecoFabric.instanceMatrix.needsUpdate = ecoHead.instanceMatrix.needsUpdate = true;
      const f = frontOf(s);
      if (f) { m4.makeTranslation(f.x, 0, f.z); ecoTray.setMatrixAt(f.idx, m4); ecoTray.instanceMatrix.needsUpdate = true; }
    } else {
      const [lm, pm, i] = bizIndex.get(s.id); m4.makeTranslation(s.x, 0, s.z); lm.setMatrixAt(i, m4); pm.setMatrixAt(i, m4); lm.instanceMatrix.needsUpdate = pm.instanceMatrix.needsUpdate = true;
    }
  }
  const frontOf = (s) => eco.find((q) => q.letter === s.letter && Math.abs(q.z - (s.frontZ - 0.3)) < 0.02);
  function setHero(s, instant) {
    if (heroSeat === s) return;
    restore(heroSeat); heroSeat = s;
    heroEco.visible = heroPod.visible = false;
    for (const k in st) { st[k] = 0; tg[k] = 0; }
    if (!s) { pose(); return; }
    if (uiTex) uiTex.dispose();
    uiTex = screenTex(s); heroMat.ui.map = uiTex; heroMat.ui.needsUpdate = true;
    tg.ui = 1; delay = 0.75;
    if (s.cabin === 'economy') {
      tg.relax = 1;
      ecoFabric.setMatrixAt(s.idx, zero); ecoHead.setMatrixAt(s.idx, zero); ecoFabric.instanceMatrix.needsUpdate = ecoHead.instanceMatrix.needsUpdate = true;
      const f = frontOf(s);
      if (f) { ecoTray.setMatrixAt(f.idx, zero); ecoTray.instanceMatrix.needsUpdate = true; }
      heroEco.position.set(s.x, 0, s.z); heroEco.visible = true;
      // the screen and tray live on whatever is in front: the next seat back, or the divider
      if (f) { ecoFront.position.set(0, 0.47, f.z + 0.215 - s.z); ecoFront.rotation.x = RECL; ecoUI.position.y = 0.475; ecoTrayPiv.position.y = 0.135; }
      else { ecoFront.position.set(0, 0.47, s.frontZ - s.z - 0.085); ecoFront.rotation.x = 0; ecoUI.position.y = 0.48; ecoTrayPiv.position.y = 0.2; }
    } else {
      tg.bed = 1;
      const [lm, pm, i] = bizIndex.get(s.id); lm.setMatrixAt(i, zero); pm.setMatrixAt(i, zero); lm.instanceMatrix.needsUpdate = pm.instanceMatrix.needsUpdate = true;
      heroPod.position.set(s.x, 0, s.z); heroPod.scale.x = s.aisle; heroPod.visible = true;
      uiTex.wrapS = THREE.RepeatWrapping; uiTex.repeat.x = s.aisle; uiTex.offset.x = s.aisle < 0 ? 1 : 0;
    }
    if (instant) { delay = 0; for (const k in st) st[k] = tg[k]; }
    pose();
  }
  function pose() {
    const s = heroSeat; if (!s) { reading.intensity = 0; return; }
    heroMat.ui.opacity = easeIO(st.ui);
    reading.intensity = 2.2 * st.ui;
    if (s.cabin === 'economy') {
      const e = easeIO(st.relax);
      ecoBack.rotation.x = RECL + 0.3 * e;
      ecoTrayPiv.rotation.x = (Math.PI / 2 - ecoFront.rotation.x) * easeIO(sstep(0.25, 1, st.relax));
      reading.position.set(s.x, 1.5, s.z - 0.25);
    } else {
      const bed = easeIO(st.bed), dine = easeIO(st.dine);
      podSeat.position.z = -0.5 * bed; podBack.rotation.x = lerp(PREC, Math.PI / 2, bed); podLeg.rotation.x = Math.PI / 2 * easeIO(sstep(0.1, 0.8, st.bed));
      podTray.position.set(lerp(XC, XS + 0.03, dine), lerp(0.585, 0.665, sstep(0, 0.35, st.dine)), lerp(-0.02, -0.34, dine));
      podTray.visible = st.dine > 0.02;
      reading.position.set(s.x + s.aisle * XS, 1.45, s.z - 0.3);
    }
  }

  /* lights */
  const hemi = new THREE.HemisphereLight(0xffe7c8, 0x2a2c52, 0.95); group.add(hemi);
  const sun = new THREE.DirectionalLight(0xffa860, 1.5); group.add(sun, sun.target);
  const moods = [];
  [[1.2, 0xffd9a6], [5.2, 0xffc79a], [9.4, 0xffb0a8], [13.4, 0xd9a4e8], [16.8, 0xa9a6ff]].forEach(([z, c], i) => {
    if (mobile && i % 2) return;
    const p = new THREE.PointLight(c, mobile ? 5.2 : 3.4, 9, 1.7); p.position.set(0, 1.55, z); group.add(p); moods.push(p);
  });

  /* picking boxes */
  const boxes = SEATS.map((s) => (s.cabin === 'economy'
    ? { s, min: [s.x - 0.235, 0.05, s.z - 0.28], max: [s.x + 0.235, 1.22, s.z + 0.42] }
    : { s, min: [s.x - 0.32, 0.05, s.z - 1.42], max: [s.x + 0.32, 1.24, s.z + 0.56] }));
  function pick(o, d) {
    let best = null, bt = 1e9;
    for (const b of boxes) {
      let t0 = 0, t1 = 1e9, ok = true;
      for (let a = 0; a < 3 && ok; a++) {
        const oa = a === 0 ? o.x : a === 1 ? o.y : o.z, da = a === 0 ? d.x : a === 1 ? d.y : d.z;
        if (Math.abs(da) < 1e-8) { if (oa < b.min[a] || oa > b.max[a]) ok = false; continue; }
        let ta = (b.min[a] - oa) / da, tb = (b.max[a] - oa) / da; if (ta > tb) { const t = ta; ta = tb; tb = t; }
        if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 > t1) ok = false;
      }
      if (ok && t0 < bt) { bt = t0; best = b.s; }
    }
    return best;
  }

  return {
    group, env, M, cut, skin, sun, pick, paint, setHero,
    get hero() { return heroSeat; },
    setMode(m) { tg.relax = m === 'relax' ? 1 : 0; tg.bed = m === 'bed' ? 1 : 0; tg.dine = m === 'dine' ? 1 : 0; delay = 0; },
    setMarker(s) { markerOn = s ? 1 : 0; if (s) { const b = s.cabin === 'business'; marker.position.set(s.x + (b ? s.aisle * XS : 0), b ? 1.34 : 1.3, s.z + (b ? -0.1 : 0.05)); marker.scale.setScalar(b ? 1.15 : 0.82); } },
    tick(dt, t, calm) {
      if (heroSeat) {
        if (delay > 0) delay -= dt;
        else { let ch = false; for (const k in st) if (st[k] !== tg[k]) { st[k] = calm ? tg[k] : clamp(st[k] + Math.sign(tg[k] - st[k]) * dt * rate[k], Math.min(st[k], tg[k]), Math.max(st[k], tg[k])); ch = true; } if (ch) pose(); }
      }
      marker.material.opacity = lerp(marker.material.opacity, markerOn * 0.9, calm ? 1 : 1 - Math.exp(-dt * 12));
      marker.visible = marker.material.opacity > 0.01; marker.rotation.y = t * 0.8;
    },
    get animating() { return !!heroSeat && (delay > 0 || Object.keys(st).some((k) => st[k] !== tg[k])); }
  };
}
