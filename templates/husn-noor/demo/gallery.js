// Husn Al Noor: inside the great tower. The round gallery with its beamed ceiling, the display cases, the lanterns,
// the stair to the roof and the roof terrace, plus the sunbeams and dust that hang in the doorways.
import { THREE, clamp, lerp, rng, ctex, glow, rbox, lathe, Batch, Geo, discShape, worldMat } from '/templates/husn-noor/demo/kit.js';
import { plaster, mat as matTex, rug, beamPaint, teak } from '/templates/husn-noor/demo/tex.js';
import { PLAN, lanternGeo } from '/templates/husn-noor/demo/world.js';
import { SUN } from '/templates/husn-noor/demo/sky.js';
import { buildArtefacts, artefactMats } from '/templates/husn-noor/demo/objects.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function buildGallery({ scene, M, burj, phone }) {
  const [bx, bz] = PLAN.BC, B = new Batch(), angles = burj.angles;
  const W = (dx, y, dz) => [bx + dx, y, bz + dz];
  const inner = burj.lower.inner.build(); B.add(inner, M.plasterIn);

  /* floor, ceiling slab with the hatch, roof deck */
  const fl = new Geo();
  for (let i = 0; i < angles.length - 1; i++) {
    const a0 = angles[i], a1 = angles[i + 1], n = [0, 1, 0];
    const p0 = W(Math.cos(a0) * PLAN.rIn, PLAN.floor, Math.sin(a0) * PLAN.rIn), p1 = W(Math.cos(a1) * PLAN.rIn, PLAN.floor, Math.sin(a1) * PLAN.rIn), c = W(0, PLAN.floor, 0);
    fl.tri(p1, p0, c, n, n, n, [p1[0], p1[2]], [p0[0], p0[2]], [c[0], c[2]]);
  }
  const floorMat = worldMat({ map: plaster([190, 160, 122], 'floor').map, roughness: 0.62, color: 0xffffff }, { key: 'floor' });
  B.add(fl.build(), floorMat);
  const H = PLAN.hatch;
  const slab = new THREE.ExtrudeGeometry(discShape(PLAN.rTop, angles, [H]), { depth: PLAN.deck - PLAN.ceil, bevelEnabled: false, curveSegments: 1 });
  slab.rotateX(Math.PI / 2); slab.translate(bx, PLAN.deck, bz);
  // the slab's underside carries the woven mat, its top is the plastered roof
  const mt = matTex(), ceilMat = new THREE.MeshStandardMaterial({ map: mt, roughness: 0.9, color: 0xd8c0a0 });
  const slabMesh = new THREE.Mesh(slab, [M.plaster, M.plasterIn]);
  slabMesh.castShadow = slabMesh.receiveShadow = true; slabMesh.name = 'slab'; scene.add(slabMesh);
  // ceiling mat as its own plane just under the slab, cut around the hatch
  const cg = new THREE.ShapeGeometry(discShape(PLAN.rIn + 0.02, angles, [[H[0] - 0.02, H[1] - 0.02, H[2] + 0.02, H[3] + 0.02]]), 1);
  cg.rotateX(Math.PI / 2); cg.translate(bx, PLAN.ceil - 0.012, bz);
  B.add(cg, ceilMat);

  /* beams, girder, central column */
  const bp = beamPaint(), beamMat = new THREE.MeshStandardMaterial({ map: bp, roughness: 0.7 });
  const beam = (x0, x1, z, r, y) => {
    const L = x1 - x0, g = new THREE.CylinderGeometry(r, r, L, 10, 1); g.rotateZ(Math.PI / 2);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i), uv.getY(i) * L);
    B.add(g, beamMat, W((x0 + x1) / 2, y, z));
  };
  for (let z = -5.75; z <= 5.76; z += 0.46) {
    const half = Math.sqrt(Math.max(0, PLAN.rIn * PLAN.rIn - z * z)) + 0.12;
    if (half < 0.6) continue;
    if (z > H[1] - 0.12 && z < H[3] + 0.12) beam(-half, H[0] - 0.12, z, 0.085, PLAN.ceil - 0.07);
    else beam(-half, half, z, 0.085, PLAN.ceil - 0.07);
  }
  { const g = new THREE.CylinderGeometry(0.11, 0.11, H[3] - H[1] + 1.2, 10); g.rotateX(Math.PI / 2); B.add(g, M.teak, W(H[0] - 0.2, PLAN.ceil - 0.2, (H[1] + H[3]) / 2)); }
  { const g = new THREE.CylinderGeometry(0.17, 0.17, PLAN.rIn * 2 + 0.2, 14); g.rotateX(Math.PI / 2); B.add(g, M.teak, W(-0.4, PLAN.ceil - 0.32, 0)); }

  /* rug */
  const rg = new THREE.Mesh(rbox(3.2, 0.025, 2.1, 0.008, 1), new THREE.MeshStandardMaterial({ map: rug(), roughness: 0.95 }));
  { const t = rg.material.map; t.repeat.set(1 / 3.2, 1 / 2.1); t.offset.set(0.5, 0.5); t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  rg.position.set(...W(-0.4, PLAN.floor + 0.0075, 1.4)); rg.rotation.y = 0.35; rg.receiveShadow = true; scene.add(rg);

  /* the stair to the roof (a solid plastered flight along the east wall) */
  const S = PLAN.stair, rise = PLAN.deck - PLAN.floor, steps = 27, run = S.z0 - S.z1;
  const sh = new THREE.Shape(); sh.moveTo(0, 0);
  for (let i = 0; i < steps; i++) { sh.lineTo((i * run) / steps, ((i + 1) * rise) / steps); sh.lineTo(((i + 1) * run) / steps, ((i + 1) * rise) / steps); }
  sh.lineTo(run + 0.15, rise); sh.lineTo(run + 0.15, rise - 0.5); sh.lineTo(0.9, 0); sh.closePath();
  const sg = new THREE.ExtrudeGeometry(sh, { depth: S.w, bevelEnabled: false });
  sg.applyMatrix4(new THREE.Matrix4().makeBasis(V(0, 0, -1), V(0, 1, 0), V(1, 0, 0)).setPosition(S.x - S.w / 2, PLAN.floor, S.z0));
  B.add(sg, M.plasterIn);
  // a teak hand rail on the open side
  // it stops where the flight passes under the ceiling, so nothing pokes up through the hatch
  { const t1 = 0.66, L = Math.hypot(run, rise) * t1, g = new THREE.CylinderGeometry(0.03, 0.03, L, 8); const ang = Math.atan2(rise, run); g.rotateX(Math.PI / 2 + ang); B.add(g, M.teak, [S.x - S.w / 2 - 0.05, PLAN.floor + rise * t1 / 2 + 0.92, S.z0 - run * t1 / 2]); }
  [0.04, 0.35, 0.66].forEach((t) => B.add(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 6), M.teak, [S.x - S.w / 2 - 0.05, PLAN.floor + rise * t + 0.46 + 0.02, S.z0 - run * t]));

  /* the tower door, open against the reveal; the window shutters */
  const D = PLAN.door, dw = 2 * D.w * PLAN.rIn;
  const flat = (a, r0, y, w, h, d, mat) => B.add(rbox(w, h, d, 0.012), mat, W(Math.cos(a) * r0, y, Math.sin(a) * r0), [0, Math.atan2(-Math.cos(a), -Math.sin(a)), 0]);
  flat(D.a + D.w + (dw * 0.48) / PLAN.rIn + 0.012, PLAN.rIn - 0.075, (D.y0 + D.y1) / 2, dw * 0.94, D.y1 - D.y0 - 0.06, 0.08, M.teak);
  PLAN.wins.forEach((a) => {
    const r0 = PLAN.rIn - 0.04, wy = (PLAN.winY[0] + PLAN.winY[1]) / 2, half = PLAN.winW * 2.2 * PLAN.rIn;
    void r0;
    [-1, 1].forEach((s) => flat(a + s * (PLAN.winW * 2.2 + (half * 0.5) / PLAN.rIn + 0.01), PLAN.rIn - 0.05, wy, half * 0.96, PLAN.winY[1] - PLAN.winY[0] - 0.04, 0.05, M.teak));
    flat(a, PLAN.rIn + 0.1, PLAN.winY[1] + 0.08, half * 2 + 0.3, 0.14, 0.3, M.teak);
  });

  /* display cases, each with its piece */
  const AM = artefactMats(), arts = buildArtefacts(AM);
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.1, envMapIntensity: 2.2, depthWrite: false, side: THREE.DoubleSide });
  glassMat.userData.noCast = true; glassMat.userData.order = 5;
  const velvet = new THREE.MeshStandardMaterial({ color: 0x23284a, roughness: 1 });
  const caseLight = new THREE.MeshStandardMaterial({ color: 0x1a1008, emissive: 0xffd9a0, emissiveIntensity: 2.2 });
  const cases = [];
  PLAN.cases.forEach((a, i) => {
    const art = arts[i], cw = Math.max(0.6, art.w + 0.16), cd = 0.6, gh = Math.max(0.56, art.h + 0.14), ph = 0.92;
    const p = W(Math.cos(a) * PLAN.caseR, PLAN.floor, Math.sin(a) * PLAN.caseR), ry = Math.atan2(-Math.cos(a), -Math.sin(a));
    B.push(p, ry);
    B.add(rbox(cw, ph, cd, 0.02), M.darkWood, [0, ph / 2, 0]);
    B.add(rbox(cw + 0.06, 0.06, cd + 0.06, 0.015), M.darkWood, [0, 0.03, 0]);
    B.add(rbox(cw - 0.05, 0.03, cd - 0.05, 0.008), velvet, [0, ph + 0.005, 0]);
    B.add(rbox(0.16, 0.045, 0.01, 0.004), M.brass, [0, ph - 0.16, cd / 2 + 0.004]);
    // only the four sides: the lid covers the top
    const sides = new THREE.BoxGeometry(cw, gh, cd).toNonIndexed(); const keep = [];
    const pa = sides.attributes.position, na = sides.attributes.normal;
    for (let k = 0; k < pa.count; k += 3) if (Math.abs(na.getY(k)) < 0.5) keep.push(k);
    const gg = new THREE.BufferGeometry(), pp = [], nn = [], uu = [];
    keep.forEach((k) => { for (let m = 0; m < 3; m++) { pp.push(pa.getX(k + m), pa.getY(k + m), pa.getZ(k + m)); nn.push(na.getX(k + m), na.getY(k + m), na.getZ(k + m)); uu.push(0, 0); } });
    gg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); gg.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); gg.setAttribute('uv', new THREE.Float32BufferAttribute(uu, 2));
    B.add(gg, glassMat, [0, ph + gh / 2, 0]);
    // brass edges
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => B.add(rbox(0.018, gh, 0.018, 0.004), M.brass, [sx * cw / 2, ph + gh / 2, sz * cd / 2]));
    B.add(rbox(cw + 0.05, 0.07, cd + 0.05, 0.012), M.darkWood, [0, ph + gh + 0.035, 0]);
    B.add(rbox(cw - 0.12, 0.012, 0.05, 0.004), caseLight, [0, ph + gh - 0.006, -cd / 2 + 0.09]);
    B.pop();
    const piece = art.group; piece.position.set(p[0], PLAN.floor + ph + 0.02, p[2]); piece.rotation.y = ry; scene.add(piece);
    const halo = glow(0xffd9a8, Math.max(0.9, art.h * 2.4), 0.22); halo.position.set(p[0], PLAN.floor + ph + art.h * 0.6, p[2]); scene.add(halo);
    cases.push({ art, pos: V(p[0], PLAN.floor + ph + 0.02, p[2]), ry, top: PLAN.floor + ph + gh + 0.07, center: V(p[0], PLAN.floor + ph + gh / 2, p[2]), halo });
  });

  /* wall boards with text lines (the exhibition labels) */
  const board = ctex(512, 320, (x, w, h) => {
    x.fillStyle = '#5a3418'; x.fillRect(0, 0, w, h); x.fillStyle = '#e6d6b8'; x.fillRect(16, 16, w - 32, h - 32);
    x.fillStyle = '#7a2e14'; x.fillRect(48, 52, 120, 10); x.fillStyle = '#3a2414'; x.fillRect(48, 74, 250, 20); x.fillStyle = 'rgba(58,36,20,.55)';
    for (let i = 0; i < 7; i++) x.fillRect(48, 118 + i * 24, 300 - (i % 3) * 46, 7);
    x.strokeStyle = '#8a5a2c'; x.lineWidth = 4; x.strokeRect(w - 170, 50, 120, 150);
    x.fillStyle = '#c8a26a'; x.fillRect(w - 162, 58, 104, 134); x.fillStyle = '#7a4a26'; x.beginPath(); x.moveTo(w - 150, 180); x.lineTo(w - 110, 90); x.lineTo(w - 70, 180); x.fill();
  }, { repeat: false });
  const boardMat = new THREE.MeshStandardMaterial({ map: board, roughness: 0.7 });
  [[215, 1.25], [300, 1.0]].forEach(([deg, wdt]) => {
    const a = (deg * Math.PI) / 180, r0 = PLAN.rIn - 0.06;
    const g = rbox(wdt * 1.6, wdt, 0.04, 0.01); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) / (wdt * 1.6) + 0.5, uv.getY(k) / wdt + 0.5);
    B.add(g, boardMat, W(Math.cos(a) * r0, PLAN.floor + 2.35, Math.sin(a) * r0), [0, Math.atan2(-Math.cos(a), -Math.sin(a)), 0]);
  });

  /* lanterns: two wall sconces, one hanging; three on the roof parapet */
  const L = lanternGeo(), lampMat = new THREE.MeshStandardMaterial({ color: 0x2a1a0a, emissive: 0xffa448, emissiveIntensity: 2.6, roughness: 0.4 });
  const lamps = [];
  const addLamp = (p, hang, s = 1) => {
    B.add(L.brass, M.brass, p, [0, 0, 0], s); B.add(L.glass, lampMat, p, [0, 0, 0], s);
    if (hang) B.add(new THREE.CylinderGeometry(0.006, 0.006, hang, 4), M.iron, [p[0], p[1] + 0.62 * s + hang / 2, p[2]]);
    const g2 = glow(0xffa040, 1.5 * s, 0.85); g2.position.set(p[0], p[1] + 0.22 * s, p[2]); scene.add(g2); lamps.push(g2);
  };
  [[178, 0], [262, 0], [338, 0]].forEach(([deg]) => {
    const a = (deg * Math.PI) / 180, r0 = PLAN.rIn - 0.3, p = W(Math.cos(a) * r0, PLAN.floor + 2.55, Math.sin(a) * r0);
    B.add(rbox(0.05, 0.05, 0.34, 0.01), M.iron, W(Math.cos(a) * (PLAN.rIn - 0.15), PLAN.floor + 3.25, Math.sin(a) * (PLAN.rIn - 0.15)), [0, Math.atan2(Math.cos(a), Math.sin(a)), 0]);
    addLamp(p, 0.08);
  });
  addLamp(W(1.6, PLAN.floor + 2.9, -1.6), PLAN.ceil - PLAN.floor - 2.9 - 0.62 - 0.08, 1.3);
  const roofLamps = [];
  const nmB = Math.round((2 * Math.PI * (PLAN.rTop + 0.26)) / 1.18);
  [1, 6, 10, 13, 17, 28, 33].forEach((k) => {
    const a = 0.05 + ((k + 0.5) * Math.PI * 2) / nmB, r0 = (PLAN.rTop + PLAN.rOut(PLAN.top)) / 2, p = W(Math.cos(a) * r0, PLAN.top - 0.025, Math.sin(a) * r0);
    B.add(L.brass, M.brass, p, [0, 0, 0], 1.2); B.add(L.glass, lampMat, p, [0, 0, 0], 1.2);
    const g2 = glow(0xffa040, 2.2, 0); g2.position.set(p[0], p[1] + 0.27, p[2]); scene.add(g2); roofLamps.push(g2);
  });
  // a low curb around the hatch on the roof
  const hc = [H[0] - 0.12, H[1] - 0.12, H[2] + 0.12, H[3] + 0.12];
  [[hc[0], hc[1], hc[0] + 0.12, hc[3]], [hc[2] - 0.12, hc[1], hc[2], hc[3]], [hc[0], hc[3] - 0.12, hc[2], hc[3]]].forEach(([x0, z0, x1, z1]) => B.add(rbox(x1 - x0, 0.3, z1 - z0, 0.03), M.plaster, W((x0 + x1) / 2, PLAN.deck + 0.13, (z0 + z1) / 2)));
  // the hatch is lined with teak boards and the curb carries a teak cap, like the old roof openings
  { const y0 = PLAN.ceil - 0.03, y1 = PLAN.deck + 0.3, yc = (y0 + y1) / 2, hh = y1 - y0, t = 0.05, dx = H[2] - H[0], dz = H[3] - H[1];
    B.add(rbox(t, hh, dz, 0.012), M.teak, W(H[0] + t / 2, yc, (H[1] + H[3]) / 2));
    B.add(rbox(t, hh, dz, 0.012), M.teak, W(H[2] - t / 2, yc, (H[1] + H[3]) / 2));
    B.add(rbox(dx, PLAN.deck - y0 + 0.02, t, 0.012), M.teak, W((H[0] + H[2]) / 2, (y0 + PLAN.deck + 0.02) / 2, H[1] + t / 2));
    B.add(rbox(dx, hh, t, 0.012), M.teak, W((H[0] + H[2]) / 2, yc, H[3] - t / 2));
    [[hc[0] + 0.06, (hc[1] + hc[3]) / 2, 0.2, hc[3] - hc[1]], [hc[2] - 0.06, (hc[1] + hc[3]) / 2, 0.2, hc[3] - hc[1]], [(hc[0] + hc[2]) / 2, hc[3] - 0.06, hc[2] - hc[0], 0.2]].forEach(([x, z, w, d]) => B.add(rbox(w, 0.045, d, 0.012), M.teak, W(x, PLAN.deck + 0.3, z))); }
  // a plastered coping round the inside of the parapet, where the merlons sit
  B.add(lathe([[PLAN.rTop + 0.02, PLAN.top + 0.005], [PLAN.rTop - 0.08, PLAN.top - 0.03], [PLAN.rTop - 0.07, PLAN.top - 0.17], [PLAN.rTop + 0.02, PLAN.top - 0.2]], 96), M.plaster, [bx, 0, bz]);
  B.add(lathe([[PLAN.rTop + 0.02, PLAN.deck - 0.01], [PLAN.rTop - 0.1, PLAN.deck - 0.01], [PLAN.rTop - 0.09, PLAN.deck + 0.14], [PLAN.rTop + 0.02, PLAN.deck + 0.16]], 96), M.plaster, [bx, 0, bz]);
  // rugs, cushions, a coffee tray and floor lanterns on the roof, laid out for the night tours
  const rugM = new THREE.MeshStandardMaterial({ map: rug(), roughness: 0.95 });
  B.add(rbox(2.8, 0.03, 1.6, 0.01), rugM, W(-3.3, PLAN.deck + 0.01, 1.7), [0, 1.95, 0]);
  B.add(rbox(1.9, 0.03, 1.2, 0.01), rugM, W(-1.6, PLAN.deck + 0.012, -2.3), [0, 0.5, 0]);
  const cushion = new THREE.MeshStandardMaterial({ color: 0x8e2f24, roughness: 0.95 }), cushion2 = new THREE.MeshStandardMaterial({ color: 0x2f4a5a, roughness: 0.95 });
  [[-4.6, 1.2, 1.95, cushion], [-4.2, 2.6, 2.3, cushion2], [-2.2, 0.7, 1.4, cushion2], [-1.0, -1.6, 0.5, cushion], [-2.3, -3.0, 0.5, cushion]].forEach(([x, z, r, m]) => B.add(rbox(0.72, 0.2, 0.46, 0.09), m, W(x, PLAN.deck + 0.12, z), [0, r, 0]));
  B.add(lathe([[0, 0], [0.3, 0], [0.32, 0.03], [0.3, 0.04], [0, 0.04]], 24), M.brass, W(-3.3, PLAN.deck + 0.03, 1.7));
  B.add(L.brass, M.brass, W(-3.2, PLAN.deck + 0.07, 1.62), [0, 0, 0], 0.32);
  [[-3.05, 1.85], [-3.45, 1.9], [-3.5, 1.5]].forEach(([x, z]) => B.add(lathe([[0, 0], [0.03, 0], [0.045, 0.05], [0.04, 0.05], [0.026, 0.005], [0, 0.005]], 12), M.clay, W(x, PLAN.deck + 0.07, z)));
  [[-5.15, 0.55], [-2.05, 3.0]].forEach(([x, z]) => {
    const p = W(x, PLAN.deck + 0.02, z);
    B.add(L.brass, M.brass, p, [0, 0, 0], 1.25); B.add(L.glass, lampMat, p, [0, 0, 0], 1.25);
    const g2 = glow(0xffa040, 1.9, 0); g2.position.set(p[0], p[1] + 0.3, p[2]); scene.add(g2); roofLamps.push(g2);
  });

  B.build(scene, { cast: true, receive: true });

  /* sunbeams through the windows (and through the gate once it opens) */
  const beamTex = ctex(64, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.25, 'rgba(255,255,255,.75)'); g.addColorStop(0.5, 'rgba(255,255,255,1)'); g.addColorStop(0.75, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    const f = x.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.12, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = f; x.fillRect(0, 0, w, h);
  }, { repeat: false });
  const beamMatL = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xffc890, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const sunIn = SUN.clone().negate();
  const beams = new THREE.Group(); beams.name = 'beams';
  const mkBeam = (origin, w, h, len, mat) => {
    const g = new THREE.Group();
    [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4].forEach((rot) => {
      const pg = new THREE.PlaneGeometry(rot === 0 ? w : h, len); pg.translate(0, -len / 2, 0);
      const m = new THREE.Mesh(pg, mat); m.rotation.y = rot; g.add(m);
    });
    // align the group's -y with the sun direction
    g.quaternion.setFromUnitVectors(V(0, -1, 0), sunIn); g.position.copy(origin);
    beams.add(g); return g;
  };
  PLAN.wins.forEach((a) => mkBeam(V(...W(Math.cos(a) * (PLAN.rIn + 0.4), (PLAN.winY[0] + PLAN.winY[1]) / 2, Math.sin(a) * (PLAN.rIn + 0.6))), 0.5, 1.0, 9, beamMatL));
  scene.add(beams);

  /* dust motes drifting in the light */
  const r = rng(808), dp = [], ds = [];
  const addDust = (center, axis, len, rad, n) => {
    for (let i = 0; i < n; i++) {
      const t = r() * len, o = V((r() - 0.5) * rad, (r() - 0.5) * rad, (r() - 0.5) * rad);
      const p = center.clone().addScaledVector(axis, t).add(o); dp.push(p.x, p.y, p.z); ds.push(r());
    }
  };
  PLAN.wins.forEach((a) => addDust(V(...W(Math.cos(a) * PLAN.rIn, (PLAN.winY[0] + PLAN.winY[1]) / 2, Math.sin(a) * PLAN.rIn)), sunIn, 7, 0.9, phone ? 90 : 160));
  addDust(V(0, 2.2, 20.5), V(0, -0.15, -1).normalize(), 6, 2.6, phone ? 120 : 220);
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); dg.setAttribute('aSeed', new THREE.Float32BufferAttribute(ds, 1));
  const dustU = { uTime: { value: 0 }, uGate: { value: 0 }, uIn: { value: 1 }, uScale: { value: 300 }, map: { value: ctex(32, 32, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, { repeat: false }) } };
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
    uniforms: dustU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aSeed; uniform float uTime, uScale, uGate, uIn; varying float vA;
void main(){ vec3 p = position; float s = aSeed * 6.283;
 p += vec3(sin(uTime * .21 + s * 3.) * .12, sin(uTime * .13 + s * 5.) * .1 + mod(uTime * .015 + aSeed, 1.) * .2, cos(uTime * .17 + s * 2.) * .12);
 vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
 float gate = p.z > 15. ? uGate : uIn;
 vA = gate * (.35 + .65 * fract(aSeed * 13.)) * smoothstep(.2, 1.2, -mv.z) * (1. - smoothstep(9., 16., -mv.z));
 gl_PointSize = uScale * (.012 + .016 * fract(aSeed * 7.)) / -mv.z; }`,
    fragmentShader: `uniform sampler2D map; varying float vA; void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vec3(1., .86, .62) * a, a); }`,
  }));
  dust.frustumCulled = false; dust.name = 'dust'; scene.add(dust);

  return { cases, lamps, roofLamps, beams, beamMat: beamMatL, dustU, lampMat };
}
