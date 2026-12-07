// Falak Airways: the aircraft, built entirely in code. Lofted fuselage, swept wings with
// blended winglets, turbofans with spinning blades, and a tail carrying the invented Falak emblem.
// Coordinates: nose towards -z, cabin floor at y = 0, port side at -x.
import { THREE, loft, canvasTex, drawWordmark, wordmarkWidth, drawEmblem, glowTex, rrectPts, lerp, clamp } from '/templates/falak-air/demo/gfx-util.js';

export const AC = { R: 1.95, CY: 0.55, zN: -6.6, z1: -0.8, z2: 19.6, zT: 31.6, winY: 1.08, winPitch: 0.52, winZ0: 0.75, winN: 37, winHW: 0.125, winHH: 0.18, winR: 0.1 };
AC.th = Math.asin((AC.winY - AC.CY) / AC.R);
AC.zEnd = AC.zT + 0.3;

export function fus(z) {
  const { R, CY, zN, z1, z2, zT } = AC;
  if (z < z1) { const t = clamp((z - zN) / (z1 - zN)); return [R * Math.pow(1 - Math.pow(1 - t, 2.1), 0.62), CY - 0.5 * Math.pow(1 - t, 1.9)]; }
  if (z <= z2) return [R, CY];
  const t = clamp((z - z2) / (zT - z2)), r = R * (1 - 0.93 * Math.pow(t, 1.55));
  return [r, CY + (R - r) * 0.8];
}
const surf = (z, a, off = 0) => { const [r, cy] = fus(z); return [-(r + off) * Math.sin(a), cy - (r + off) * Math.cos(a), z]; };

function airfoil(n = 20) {
  const yt = (x) => 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1036 * x * x * x * x);
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = 0.5 * (1 + Math.cos(Math.PI * i / n)); pts.push([x, yt(x), 1]); }
  for (let i = 1; i <= n; i++) { const x = 0.5 * (1 - Math.cos(Math.PI * i / n)); pts.push([x, -yt(x), -1]); }
  return pts;
}
const FOIL = airfoil(20);

// stations: [x, y, zLE, chord, thickness ratio, roll]; the section stands across the spine direction
function wingGeo(st, { mirror = false, camber = 0.018 } = {}) {
  const rings = st.map(([x, y, z, c, t, phi]) => FOIL.map(([u, h]) => {
    const hh = (h * t + camber * 4 * u * (1 - u)) * c;
    const px = x - hh * Math.sin(phi), py = y + hh * Math.cos(phi);
    return [mirror ? -px : px, py, z + u * c];
  }));
  let g = loft(rings, { closed: false, flip: mirror });
  if (g.attributes.normal.getY(FOIL.length + 6) < 0) g = loft(rings, { closed: false, flip: !mirror });
  return g;
}
function interp(a, b, n, skipFirst) {
  const out = [];
  for (let i = skipFirst ? 1 : 0; i <= n; i++) out.push(a.map((v, k) => lerp(v, b[k], i / n)));
  return out;
}

function liveryTex(mobile) {
  const W = mobile ? 2048 : 4096, H = W / 4, LEN = AC.zEnd - AC.zN;
  const px = (z) => (z - AC.zN) / LEN * W, py = (deg) => H * (1 - deg / 360), m = W / LEN;
  return canvasTex(W, H, (c) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#c9ced9'); g.addColorStop(0.2, '#e9e8e6'); g.addColorStop(0.5, '#f6f3ee'); g.addColorStop(0.8, '#e9e8e6'); g.addColorStop(1, '#c9ced9');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // faint panel seams
    c.strokeStyle = 'rgba(60,70,100,.07)'; c.lineWidth = Math.max(1, W / 2048);
    for (let z = -4; z < 30; z += 2.08) { c.beginPath(); c.moveTo(px(z), 0); c.lineTo(px(z), H); c.stroke(); }
    // the midnight tail sweep with champagne pinstripes
    const sweep = (off) => {
      c.beginPath();
      c.moveTo(px(15.2 + off), H);
      c.bezierCurveTo(px(18.4 + off), py(52), px(19.2 + off), py(128), px(22.7 + off), py(180));
      c.bezierCurveTo(px(19.2 + off), py(232), px(18.4 + off), py(308), px(15.2 + off), 0);
    };
    sweep(0); c.lineTo(W, 0); c.lineTo(W, H); c.closePath();
    const ng = c.createLinearGradient(px(15), 0, px(31), 0);
    ng.addColorStop(0, '#0f1a48'); ng.addColorStop(1, '#070c26');
    c.fillStyle = ng; c.fill();
    c.lineCap = 'butt';
    sweep(-0.02); c.strokeStyle = '#d8b97f'; c.lineWidth = 0.2 * m; c.stroke();
    sweep(-0.62); c.strokeStyle = '#d8b97f'; c.lineWidth = 0.055 * m; c.stroke();
    sweep(-0.95); c.strokeStyle = 'rgba(15,26,72,.9)'; c.lineWidth = 0.03 * m; c.stroke();
    // doors
    c.strokeStyle = 'rgba(40,50,84,.4)'; c.lineWidth = Math.max(1.5, 0.022 * m);
    const door = (z0, z1, a0, a1) => { for (const s of [1, -1]) { const y0 = py(s > 0 ? a0 : 360 - a0), y1 = py(s > 0 ? a1 : 360 - a1); c.beginPath(); c.roundRect(px(z0), Math.min(y0, y1), px(z1) - px(z0), Math.abs(y1 - y0), 0.16 * m); c.stroke(); } };
    door(-1.3, -0.42, 54, 121); door(20.35, 21.2, 56, 120);
    // wordmark, readable from both sides
    const h = 0.6 * m, wlen = wordmarkWidth(h, 0.62);
    c.strokeStyle = '#0f1a48'; c.lineWidth = 0.1 * m; c.lineCap = 'butt'; c.lineJoin = 'miter';
    drawWordmark(c, px(4.3), py(133) - h / 2, h, 0.62);
    c.save(); c.translate(px(4.3) + wlen, py(227)); c.rotate(Math.PI); drawWordmark(c, 0, -h / 2, h, 0.62); c.restore();
    drawEmblem(c, px(3.25), py(133), 0.36 * m, '#c9a465', 0.05 * m);
    c.save(); c.translate(px(4.3) + wlen + 1.05 * m, py(227)); c.rotate(Math.PI); drawEmblem(c, 0, 0, 0.36 * m, '#c9a465', 0.05 * m); c.restore();
  });
}

function finTex() {
  return canvasTex(1024, 1024, (c, W, H) => {
    const g = c.createLinearGradient(0, H, W * 0.4, 0);
    g.addColorStop(0, '#070c26'); g.addColorStop(0.55, '#0f1a48'); g.addColorStop(1, '#1d2a66');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.5; c.strokeStyle = '#d8b97f'; c.lineWidth = 3;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, H * (0.93 - i * 0.022)); c.bezierCurveTo(W * 0.4, H * (0.9 - i * 0.03), W * 0.7, H * (0.82 - i * 0.03), W, H * (0.6 - i * 0.04)); c.stroke(); }
    c.globalAlpha = 1;
    drawEmblem(c, W * 0.52, H * 0.55, W * 0.2, '#e3c58d', W * 0.014);
  });
}

function windowGlowTex() {
  return canvasTex(64, 128, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#f6e6cf'); g.addColorStop(0.3, '#f2cf9c'); g.addColorStop(0.62, '#b98a5e'); g.addColorStop(1, '#2c1e22');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const v = c.createRadialGradient(W / 2, H * 0.42, 4, W / 2, H / 2, H * 0.62);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
}

// A window-shaped patch lying on the fuselage (port side, centred on z = 0), built from
// concentric rings so highlights slide across it smoothly. With `inner` it is a frame.
export function paneGeo(hw, hh, r, off, inner) {
  const R = AC.R + off, rings = [];
  const put = (pts) => rings.push(pts.map(([u, v]) => { const th = AC.th + v / AC.R; return [-R * Math.cos(th), AC.CY + R * Math.sin(th), u]; }));
  if (inner) { put(rrectPts(inner[0], inner[1], inner[2], 10)); put(rrectPts(hw, hh, r, 10)); }
  else for (const k of [0.001, 0.34, 0.67, 1]) put(rrectPts(hw * k, hh * k, r * k, 10));
  let g = loft(rings, { closed: true });
  if (g.attributes.normal.getX(50) > 0) g = loft(rings, { closed: true, flip: true });
  const P = g.attributes.position, N = g.attributes.normal, UV = g.attributes.uv;
  for (let i = 0; i < P.count; i++) {
    const th = Math.asin((P.getY(i) - AC.CY) / R);
    N.setXYZ(i, -Math.cos(th), Math.sin(th), 0);
    UV.setXY(i, P.getZ(i) / (2 * hw) + 0.5, (th - AC.th) * AC.R / (2 * hh) + 0.5);
  }
  return g;
}

export function buildAircraft({ mobile = false, env }) {
  const { R, CY, zN, z1, z2, zT } = AC;
  const group = new THREE.Group();
  const shadow = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const paintOpts = { roughness: 0.36, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, envMap: env, envMapIntensity: 1.05 };
  const M = {
    paint: new THREE.MeshPhysicalMaterial({ ...paintOpts, map: liveryTex(mobile) }),
    pearl: new THREE.MeshPhysicalMaterial({ ...paintOpts, color: 0xdcdfe6, roughness: 0.4 }),
    navy: new THREE.MeshPhysicalMaterial({ ...paintOpts, color: 0x0f1a48, roughness: 0.3 }),
    fin: new THREE.MeshPhysicalMaterial({ ...paintOpts, map: finTex(), roughness: 0.3 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe9ebf0, metalness: 1, roughness: 0.14, envMap: env, envMapIntensity: 1.2 }),
    champagne: new THREE.MeshStandardMaterial({ color: 0xd8b97f, metalness: 1, roughness: 0.26, envMap: env }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0a0c12, metalness: 0.4, roughness: 0.6, envMap: env, side: THREE.DoubleSide }),
    blade: new THREE.MeshStandardMaterial({ color: 0x6b7180, metalness: 0.95, roughness: 0.3, envMap: env, side: THREE.DoubleSide }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x05070c, metalness: 0, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMap: env, envMapIntensity: 1.6 }),
    gasket: new THREE.MeshStandardMaterial({ color: 0x2a2f3c, metalness: 0.2, roughness: 0.5, envMap: env }),
    pane: new THREE.MeshPhysicalMaterial({ color: 0x140d08, emissive: 0xffb872, emissiveMap: windowGlowTex(), emissiveIntensity: 0.95, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 1.3 })
  };

  /* fuselage */
  const zs = [];
  for (let i = 0; i < 34; i++) zs.push(zN + (z1 - zN) * Math.pow(i / 33, 1.7));
  zs[0] = zN + 0.004;
  zs.push(z2 * 0.5);
  for (let i = 0; i <= 26; i++) zs.push(z2 + (zT - z2) * i / 26);
  const NA = 72;
  const rings = zs.map((z) => { const out = []; for (let j = 0; j < NA; j++) out.push(surf(z, j / NA * Math.PI * 2)); return out; });
  const cyT = fus(zT)[1];
  rings.push(Array.from({ length: NA }, (_, j) => { const a = j / NA * Math.PI * 2; return [-0.06 * Math.sin(a), cyT - 0.06 * Math.cos(a), AC.zEnd - 0.02]; }));
  rings.push(Array.from({ length: NA }, () => [0, cyT, AC.zEnd]));
  let fg = loft(rings, { closed: true });
  { // make sure it faces outwards
    const P = fg.attributes.position, N = fg.attributes.normal, k = 40 * (NA + 1) + 18;
    if (N.getX(k) * P.getX(k) + N.getY(k) * (P.getY(k) - CY) < 0) fg = loft(rings, { closed: true, flip: true });
    const U = fg.attributes.uv, P2 = fg.attributes.position;
    for (let i = 0; i < U.count; i++) U.setX(i, (P2.getZ(i) - zN) / (AC.zEnd - zN));
  }
  group.add(shadow(new THREE.Mesh(fg, M.paint)));

  /* wing-to-body fairing */
  const fair = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), M.pearl);
  fair.scale.set(2.16, 1.02, 5.9); fair.position.set(0, CY - 1.12, 11.9);
  group.add(shadow(fair));

  /* cockpit visor */
  {
    const NU = 44, NV = 8, pm = 1.2, rr = [];
    for (let i = 0; i <= NU; i++) {
      const s = i / NU * 2 - 1, phi = s * pm, zc = -4.15 + 1.5 * Math.pow(Math.abs(s), 1.6), w = 0.45 * Math.pow(1 - Math.pow(Math.abs(s), 2.4), 0.75) + 0.012;
      const row = [];
      for (let j = 0; j <= NV; j++) row.push(surf(zc + (j / NV * 2 - 1) * w, Math.PI + phi, 0.012));
      rr.push(row);
    }
    let vg = loft(rr, { closed: false });
    const N = vg.attributes.normal, k = Math.floor(NU / 2) * (NV + 1) + 4;
    if (N.getY(k) < 0) vg = loft(rr, { closed: false, flip: true });
    group.add(new THREE.Mesh(vg, M.glass));
  }

  /* wings */
  const dih = Math.tan(5.2 * Math.PI / 180), swp = Math.tan(27 * Math.PI / 180);
  const root = [1.2, -0.47, 8.4, 6.4, 0.14, 0], kink = [5.6, -0.47 + 4.4 * dih, 8.4 + 4.4 * swp, 3.9, 0.12, 0], tip = [16.4, -0.47 + 15.2 * dih, 8.4 + 15.2 * swp, 1.55, 0.1, 0];
  const st = [...interp(root, kink, 6), ...interp(kink, tip, 12, true)];
  const rw = 0.95, pMax = 72 * Math.PI / 180;
  for (let i = 1; i <= 8; i++) { const p = pMax * i / 8; st.push([tip[0] + rw * Math.sin(p), tip[1] + rw * (1 - Math.cos(p)), tip[2] + 0.42 * i / 8, lerp(1.55, 1.18, i / 8), 0.09, p]); }
  const ex = tip[0] + rw * Math.sin(pMax), ey = tip[1] + rw * (1 - Math.cos(pMax));
  for (let i = 1; i <= 6; i++) { const d = 1.75 * i / 6; st.push([ex + Math.cos(pMax) * d, ey + Math.sin(pMax) * d, tip[2] + 0.42 + 1.2 * Math.pow(i / 6, 1.2), lerp(1.18, 0.5, Math.pow(i / 6, 0.9)), 0.085, pMax]); }
  const last = st[st.length - 1];
  st.push([last[0] + Math.cos(pMax) * 0.1, last[1] + Math.sin(pMax) * 0.1, last[2] + 0.2, 0.2, 0.05, pMax]);
  st.push([last[0] + Math.cos(pMax) * 0.13, last[1] + Math.sin(pMax) * 0.13, last[2] + 0.32, 0.02, 0.01, pMax]);
  const wingR = wingGeo(st), wingL = wingGeo(st, { mirror: true });
  const tipTop = [last[0], last[1], last[2] + 0.3];
  group.add(shadow(new THREE.Mesh(wingR, M.pearl)), shadow(new THREE.Mesh(wingL, M.pearl)));

  /* tail */
  const finSt = interp([1.9, 0, 22.6, 5.6, 0.085, 0], [8.35, 0, 28.2, 2.0, 0.08, 0], 9);
  finSt.push([8.56, 0, 28.62, 1.45, 0.06, 0], [8.63, 0, 29.2, 0.5, 0.02, 0]);
  const finRings = finSt.map(([y, , z, c, t]) => FOIL.map(([u, h]) => [h * t * c, y, z + u * c]));
  let finG = loft(finRings, { closed: false });
  { const N = finG.attributes.normal, P = finG.attributes.position, k = 4 * FOIL.length + 8; if (N.getX(k) * P.getX(k) < 0) finG = loft(finRings, { closed: false, flip: true }); }
  { const P = finG.attributes.position, U = finG.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (P.getZ(i) - 22.4) / 8.3, (P.getY(i) - 1.9) / 6.9); }
  group.add(shadow(new THREE.Mesh(finG, M.fin)));
  const hsSt = interp([0.5, 1.35, 25.6, 3.5, 0.09, 0], [6.4, 1.97, 29.43, 1.25, 0.085, 0], 8);
  hsSt.push([6.55, 1.985, 29.72, 0.8, 0.05, 0], [6.6, 1.99, 30.1, 0.1, 0.01, 0]);
  group.add(shadow(new THREE.Mesh(wingGeo(hsSt, { camber: 0 }), M.pearl)), shadow(new THREE.Mesh(wingGeo(hsSt, { mirror: true, camber: 0 }), M.pearl)));

  /* engines */
  const EX = 5.6, EY = -1.56, EZ = 7.15;
  const lathe = (pts, mat, seg = 56) => { const c = new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(p[0], p[1]))); const g = new THREE.LatheGeometry(c.getPoints(pts.length * 6), seg).rotateX(Math.PI / 2); return new THREE.Mesh(g, mat); };
  const bladeGeo = (() => {
    const NB = 20, pos = [], idx = [], NR = 6;
    for (let b = 0; b < NB; b++) {
      const a0 = b / NB * Math.PI * 2, base = pos.length / 3;
      for (let i = 0; i <= NR; i++) {
        const v = i / NR, r = lerp(0.3, 0.822, v), ch = lerp(0.2, 0.34, Math.sin(v * 2.2)), beta = lerp(1.05, 0.5, v), sw = a0 + v * 0.34;
        for (const u of [-0.5, 0.5]) {
          const tang = u * ch * Math.cos(beta), ax = u * ch * Math.sin(beta), a = sw + tang / r;
          pos.push(Math.cos(a) * r, Math.sin(a) * r, ax);
        }
      }
      for (let i = 0; i < NR; i++) { const k = base + i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  })();
  const fans = [];
  function engine(side) {
    const e = new THREE.Group();
    e.position.set(side * EX, EY, EZ);
    e.add(shadow(lathe([[0.84, 0.95], [0.83, 0.5], [0.845, 0.2], [0.9, 0.05], [0.955, 0.0], [1.0, 0.07], [1.035, 0.3], [1.06, 0.9], [1.05, 1.6], [0.98, 2.4], [0.86, 3.2], [0.8, 3.45]], M.navy)));
    e.add(lathe([[0.846, 0.2], [0.9, 0.046], [0.957, -0.006], [1.006, 0.068], [1.04, 0.3]], M.chrome));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.064, 0.012, 8, 64), M.champagne); ring.position.z = 0.62; e.add(ring);
    e.add(shadow(lathe([[0.62, 2.6], [0.6, 3.3], [0.52, 4.0], [0.44, 4.35]], M.chrome)));
    e.add(lathe([[0.36, 4.1], [0.3, 4.5], [0.16, 4.95], [0.0, 5.2]], M.blade, 40));
    const back = new THREE.Mesh(new THREE.CircleGeometry(0.85, 48), M.dark); back.position.z = 1.05; back.rotation.y = Math.PI; e.add(back);
    const rear = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.82, 48), M.dark); rear.position.z = 3.2; e.add(rear);
    const fan = new THREE.Group(); fan.position.z = 0.62;
    fan.add(new THREE.Mesh(bladeGeo, M.blade));
    fan.add(lathe([[0.0, -0.42], [0.1, -0.36], [0.22, -0.2], [0.3, 0.0], [0.31, 0.1]], M.gasket, 40));
    e.add(fan); fans.push(fan);
    // pylon
    const py = [[-0.56, 7.95, 3.4], [-0.34, 9.0, 3.3], [-0.2, 9.5, 3.2]].map(([y, z, c]) => FOIL.map(([u, h]) => [side * EX + h * 0.085 * c, y, z + u * c]));
    let pg = loft(py, { closed: false });
    { const N = pg.attributes.normal, P = pg.attributes.position, k = FOIL.length + 8; if (N.getX(k) * (P.getX(k) - side * EX) < 0) pg = loft(py, { closed: false, flip: true }); }
    const pm = shadow(new THREE.Mesh(pg, M.pearl));
    const out = new THREE.Group(); out.add(e, pm);
    return out;
  }
  const engL = engine(-1), engR = engine(1);
  group.add(engL, engR);

  /* windows */
  const mk = (geo, mat, side, skipHero) => {
    const n = AC.winN - (skipHero ? 1 : 0), im = new THREE.InstancedMesh(geo, mat, n), m = new THREE.Matrix4(), ry = new THREE.Matrix4().makeRotationY(Math.PI);
    let k = 0;
    for (let i = 0; i < AC.winN; i++) {
      if (skipHero && i === 0) continue;
      const z = AC.winZ0 + i * AC.winPitch;
      if (side < 0) m.makeTranslation(0, 0, z); else m.makeTranslation(0, 0, z).multiply(ry);
      im.setMatrixAt(k++, m);
    }
    im.frustumCulled = false;
    return im;
  };
  const pg = paneGeo(AC.winHW, AC.winHH, AC.winR, 0.004);
  const gg = paneGeo(AC.winHW + 0.022, AC.winHH + 0.022, AC.winR + 0.022, 0.006, [AC.winHW - 0.004, AC.winHH - 0.004, AC.winR - 0.004]);
  const panes = new THREE.Group();
  panes.add(mk(pg, M.pane, -1, true), mk(pg, M.pane, 1, false), mk(gg, M.gasket, -1, false), mk(gg, M.gasket, 1, false));
  group.add(panes);

  /* lights */
  const glow = glowTex();
  const lights = [];
  const lamp = (x, y, z, color, size, kind) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    s.position.set(x, y, z); s.scale.setScalar(size); s.userData = { kind, size }; group.add(s); lights.push(s);
  };
  lamp(-tipTop[0], tipTop[1], tipTop[2], 0xff3a2a, 1.5, 'nav'); lamp(tipTop[0], tipTop[1], tipTop[2], 0x3cff8a, 1.5, 'nav');
  lamp(-tipTop[0], tipTop[1], tipTop[2] + 0.2, 0xffffff, 2.3, 'strobe'); lamp(tipTop[0], tipTop[1], tipTop[2] + 0.2, 0xffffff, 2.3, 'strobe');
  lamp(0, CY + R + 0.12, 10.5, 0xff3322, 2.4, 'beacon'); lamp(0, fus(zT)[1], zT + 0.4, 0xffffff, 1.6, 'nav');

  const heroZ = AC.winZ0;
  return {
    group, M, fans, lights, paneGeo: pg,
    hero: { center: new THREE.Vector3(-R * Math.cos(AC.th), AC.winY, heroZ), normal: new THREE.Vector3(-Math.cos(AC.th), Math.sin(AC.th), 0) },
    // the port wing and engine again, for the view out of the cabin windows
    outside() { const g = new THREE.Group(); g.add(new THREE.Mesh(wingL, M.pearl)); g.add(engine(-1)); return g; },
    tick(dt, t, calm) {
      for (const f of fans) f.rotation.z -= dt * (calm ? 0 : 9);
      for (const s of lights) {
        const k = s.userData.kind;
        let v = 1;
        if (k === 'strobe') { const ph = t % 1.6; v = (ph < 0.06 || (ph > 0.16 && ph < 0.22)) && !calm ? 1 : 0; }
        if (k === 'beacon') v = calm ? 0.6 : Math.pow(Math.max(0, Math.sin(t * 3.6)), 6);
        s.material.opacity = v;
      }
    }
  };
}
