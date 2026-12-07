// Saat Atelier: the watch, modelled in code (millimetres). Local axes: +Z out of the dial, +Y to 12 o'clock,
// +X to the crown. Every part is a lathe, an extrusion with a polished bevel, or a swept profile.
import { THREE, clamp, lerp, sm, revolve, rbox, extrude, gearShape, circlePath, smoothPath, merge, ctex, fixWinding } from '/templates/saat-atelier/demo/kit.js';
import { cotes, perlage, soleil, leather, dirMap, paintDial, paintDialHeight, paintRehaut, arcText, DIALS, FONT_SANS, FONT_DISP, FONT_AR, normalFrom } from '/templates/saat-atelier/demo/tex.js';

export const METALS = {
  steel: { c: 0xd6d9dd, br: 0xc4c8cd },
  bronze: { c: 0xc48a5a, br: 0xa8764d },
  gold: { c: 0xf0c987, br: 0xdcb070 },
};
export const STRAPS = {
  espresso: { c: '#4a2c1d', kind: 'leather' }, cognac: { c: '#94532a', kind: 'leather' }, black: { c: '#1a1716', kind: 'leather' },
  oxblood: { c: '#5c1d1c', kind: 'leather' }, navy: { c: '#1e2b45', kind: 'leather' }, sand: { c: '#a98c66', kind: 'suede' }, bracelet: { kind: 'bracelet' },
};
const P = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1); // (x,y,z) -> (z,x,y)
const R_DIAL = 15.7, LUG_Y = 21.6, LUG_Z = -1.25;

export function buildWatch({ renderer, phone }) {
  const root = new THREE.Group(); root.name = 'watch';
  const head = new THREE.Group(); root.add(head);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  /* ---------------- materials ---------------- */
  const tanDir = dirMap('tangent'), radDir = dirMap('radial');
  const pol = new THREE.MeshPhysicalMaterial({ color: METALS.steel.c, metalness: 1, roughness: 0.07, envMapIntensity: 1.25 });
  const brushed = new THREE.MeshPhysicalMaterial({ color: METALS.steel.br, metalness: 1, roughness: 0.3, anisotropy: 0.75, envMapIntensity: 1.15 });
  const steelPol = new THREE.MeshPhysicalMaterial({ color: 0xdfe2e6, metalness: 1, roughness: 0.1 });
  const steelSol = new THREE.MeshPhysicalMaterial({ color: 0xd2d6db, metalness: 1, roughness: 0.22, anisotropy: 0.85, anisotropyMap: tanDir.clone() });
  steelSol.anisotropyMap.repeat.set(1 / 10, 1 / 10); steelSol.anisotropyMap.offset.set(0.5, 0.5);
  const goldW = new THREE.MeshPhysicalMaterial({ color: 0xe2b768, metalness: 1, roughness: 0.2, map: soleil('#f1d79c'), anisotropy: 0.7, anisotropyMap: tanDir.clone() });
  goldW.map.repeat.set(1 / 12, 1 / 12); goldW.map.offset.set(0.5, 0.5); goldW.anisotropyMap.repeat.set(1 / 12, 1 / 12); goldW.anisotropyMap.offset.set(0.5, 0.5);
  const goldPol = new THREE.MeshPhysicalMaterial({ color: 0xebc37c, metalness: 1, roughness: 0.08 });
  const ct = cotes();
  const bridgeM = [
    new THREE.MeshPhysicalMaterial({ color: 0xb9bdc3, map: ct.map, roughnessMap: ct.rough, metalness: 1, roughness: 0.44, anisotropy: 0.5, anisotropyRotation: 0.42 + Math.PI / 2 }),
    new THREE.MeshPhysicalMaterial({ color: 0xe6e9ec, metalness: 1, roughness: 0.05 }), // anglage: polished bevels
  ];
  const pl = perlage();
  const plateM = [new THREE.MeshPhysicalMaterial({ color: 0x9a9ea4, map: pl.map, metalness: 1, roughness: 0.36 }), new THREE.MeshPhysicalMaterial({ color: 0xbfc3c8, metalness: 1, roughness: 0.3 })];
  const ruby = new THREE.MeshPhysicalMaterial({ color: 0xa3122a, metalness: 0, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, emissive: 0x3a0309, ior: 1.77, specularIntensity: 1 });
  const blued = new THREE.MeshPhysicalMaterial({ color: 0x24479c, metalness: 1, roughness: 0.16, envMapIntensity: 1.4 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: 0.02, specularColor: 0xd8e6ff, specularIntensity: 1, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 1.6, side: THREE.FrontSide });
  glass.userData.base = 1.6;
  const dark = new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: 0.6, metalness: 0.2 });
  const lumeM = new THREE.MeshPhysicalMaterial({ color: 0xece2c7, roughness: 0.5, metalness: 0, clearcoat: 0.3 });
  const mats = { pol, brushed, steelPol, glass };

  /* ---------------- case ---------------- */
  const caseL = new THREE.Group(); head.add(caseL);
  const mesh = (g, m, parent, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = false; parent.add(o); return o; };
  const S = phone ? 96 : 144;
  // case middle: brushed flank, polished chamfers, inner wall
  mesh(revolve([[19.5, -3.25, 1], [19.5, 2.2, 1]], S), brushed, caseL);
  mesh(revolve([[17.0, -3.8, 1], [19.0, -3.8, 1], [19.5, -3.25, 1]], S), pol, caseL);
  mesh(revolve([[19.5, 2.2, 1], [19.12, 2.9, 1], [16.95, 2.9, 1], [16.95, -3.8, 1]], S), pol, caseL);
  // lugs: side profile extruded across, with a polished bevel; four of them
  const lugSh = smoothPath([[13.4, 2.25], [17.2, 2.05], [20.2, 1.25], [22.7, 0.1], [23.75, -1.05], [23.3, -2.3], [21.6, -2.75], [18.2, -3.05], [13.4, -3.3]], 10);
  const lugG0 = new THREE.ExtrudeGeometry(lugSh, { depth: 2.0, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelOffset: -0.3, bevelSegments: 3, curveSegments: 8 });
  lugG0.translate(0, 0, 0.3); lugG0.applyMatrix4(P); // x across 0.0..2.6
  const lugs = [];
  [[10.05, 0], [-12.65, 0], [10.05, Math.PI], [-12.65, Math.PI]].forEach(([x0, rz]) => {
    const g = lugG0.clone(); g.translate(x0, 0, 0); g.rotateZ(rz); lugs.push(g);
  });
  const lugG = merge(lugs);
  lugG.clearGroups(); mesh(lugG, pol, caseL);
  // spring bars (mostly hidden by the strap ends)
  [1, -1].forEach((s) => { const g = new THREE.CylinderGeometry(0.55, 0.55, 20.3, 16); g.rotateZ(Math.PI / 2); g.translate(0, s * LUG_Y, LUG_Z); mesh(g, steelPol, caseL, false); });
  // crown: tube and fluted head, axis along +X
  const crownG = revolve([[0, 18.6, 1], [1.35, 18.6, 1], [1.35, 20.45, 1], [2.72, 20.45, 1], [3.0, 20.75, 1], [3.0, 22.85, 1], [2.78, 23.22, 1], [2.3, 23.36], [1.2, 23.43], [0, 23.45]], 120);
  flute(crownG, 3.0, 26, 0.07);
  crownG.applyMatrix4(P); crownG.translate(0, 0, -0.52);
  mesh(crownG, pol, caseL);
  // rehaut: inclined printed ring between dial and crystal (part of the case)
  const rehautTex = ctex(2048, 64, (x, w, h) => paintRehaut(x, w, h, '#2b2724', '#e9e4da'));
  rehautTex.anisotropy = maxAniso;
  const rehautM = new THREE.MeshPhysicalMaterial({ map: rehautTex, roughness: 0.42, metalness: 0.1 });
  mesh(revolve([[16.18, 3.42, 1], [15.68, 2.12, 1]], S), rehautM, caseL, false);

  /* ---------------- bezel and crystal ---------------- */
  const bezelL = new THREE.Group(); head.add(bezelL);
  const bezArc = []; for (let i = 0; i <= 14; i++) { const t = i / 14, a = lerp(-0.12, Math.PI / 2 + 0.25, t); bezArc.push([17.55 + 1.62 * Math.cos(a), 3.48 + 1.5 * Math.sin(a) * (a > Math.PI / 2 ? 1 : 1)]); }
  const bezPts = [[16.18, 4.72, 1], [16.18, 2.86, 1], [19.02, 2.86, 1], ...bezArc.map((p, i) => [p[0], p[1], i === 0 ? 1 : 0]), [16.62, 4.98, 1], [16.18, 4.72, 1]];
  mesh(revolve(bezPts, S), pol, bezelL);
  const crystalL = new THREE.Group(); head.add(crystalL);
  const dome = []; for (let i = 18; i >= 0; i--) { const r = (i / 18) * 16.2; dome.push([r, 5.42 - 0.84 * Math.pow(r / 16.2, 2), 0]); }
  const crystal = mesh(revolve(dome, S), glass, crystalL, false); crystal.renderOrder = 5;

  /* ---------------- dial (lifts away in the film) ---------------- */
  const dialL = new THREE.Group(); head.add(dialL);
  const DS = phone ? 1024 : 2048;
  let cfg = { metal: 'steel', dial: 'midnight', texture: 'sunburst', numerals: 'baton', hands: 'dauphine', finish: 'polished', strap: 'espresso', engraving: '', size: 39 };
  const dialTex = ctex(DS, DS, (x, w) => paintDial(x, w, cfg, R_DIAL)); dialTex.anisotropy = maxAniso;
  const dialH = document.createElement('canvas'); dialH.width = dialH.height = phone ? 512 : 1024;
  paintDialHeight(dialH.getContext('2d'), dialH.width, cfg, R_DIAL);
  let dialN = normalFrom(dialH, 3, false);
  const dialM = new THREE.MeshPhysicalMaterial({ map: dialTex, metalness: 0.45, roughness: 0.32, anisotropy: 0.85, anisotropyMap: radDir, normalMap: dialN, normalScale: new THREE.Vector2(0.6, 0.6), clearcoat: 0, clearcoatRoughness: 0.08 });
  const dialG = new THREE.CircleGeometry(R_DIAL, S); dialG.translate(0, 0, 2.2);
  const dialMesh = mesh(dialG, dialM, dialL, false);
  const dialEdgeM = new THREE.MeshPhysicalMaterial({ color: 0x1a1a1a, metalness: 0.5, roughness: 0.4 });
  mesh(revolve([[R_DIAL + 0.05, 1.8, 1], [R_DIAL + 0.05, 2.12, 1], [R_DIAL, 2.2, 1]], S), dialEdgeM, dialL, false);
  // applied indices: polished batons, or small studs beside printed numerals
  const batonG = rbox(0.95, 2.6, 0.42, 0.14, 2); batonG.translate(0, 0, 2.33);
  const studG = revolve([[0.42, 2.12, 1], [0.42, 2.4, 1], [0.32, 2.48], [0, 2.52]], 24);
  const batons = new THREE.InstancedMesh(batonG, pol, 13), studs = new THREE.InstancedMesh(studG, pol, 12);
  const mI = new THREE.Matrix4(), qI = new THREE.Quaternion(), vI = new THREE.Vector3(), sI = new THREE.Vector3(1, 1, 1), zA = new THREE.Vector3(0, 0, 1);
  let bi = 0;
  for (let i = 0; i < 12; i++) {
    const a = Math.PI / 2 - (i / 12) * Math.PI * 2;
    qI.setFromAxisAngle(zA, a - Math.PI / 2);
    const pos = (r, off) => vI.set(r * Math.cos(a) + off * Math.cos(a - Math.PI / 2), r * Math.sin(a) + off * Math.sin(a - Math.PI / 2), 0);
    if (i === 0) { [-0.72, 0.72].forEach((off) => { mI.compose(pos(12.4, off), qI, sI); batons.setMatrixAt(bi++, mI); }); } else { mI.compose(pos(i % 3 === 0 ? 12.3 : 12.7, 0), qI, i % 3 === 0 ? new THREE.Vector3(1.2, 1.15, 1) : sI); batons.setMatrixAt(bi++, mI); }
    mI.compose(vI.set(14.0 * Math.cos(a), 14.0 * Math.sin(a), 0), qI, sI); studs.setMatrixAt(i, mI);
  }
  batons.castShadow = studs.castShadow = false; dialL.add(batons, studs);

  /* ---------------- hands ---------------- */
  const handsL = new THREE.Group(); head.add(handsL);
  const hourP = new THREE.Group(), minP = new THREE.Group(), secP = new THREE.Group(); handsL.add(hourP, minP, secP);
  const handM = pol.clone(); handM.roughness = 0.05; handM.envMapIntensity = 1.5;
  const HANDS = { dauphine: [], leaf: [], sword: [] };
  const addHand = (style, parent, g, m = handM) => { const o = mesh(g, m, parent, false); HANDS[style].push(o); return o; };
  [['hour', hourP, 9.4, 1.55, 2.72], ['min', minP, 14.2, 1.3, 3.06]].forEach(([k, par, L, w, z0]) => {
    addHand('dauphine', par, dauphine(L, w, 2.2, z0, 0.22));
    addHand('leaf', par, extrude(leafShape(L, w * 1.05), z0, 0.2, 0.06));
    addHand('sword', par, extrude(swordShape(L, w * 0.9), z0, 0.2, 0.05));
    addHand('sword', par, extrude(swordShape(L * 0.86, w * 0.9 - 0.5, L * 0.32, true), z0 + 0.06, 0.18, 0.03), lumeM);
    const hr0 = k === 'hour' ? 1.0 : 0.8, hub = revolve([[0, z0 - 0.02], [hr0, z0 - 0.02, 1], [hr0, z0 + 0.23, 1], [0, z0 + 0.23]], 40);
    mesh(hub, handM, par, false);
  });
  const secSh = new THREE.Shape(); secSh.moveTo(-0.11, -4.2); secSh.lineTo(0.11, -4.2); secSh.lineTo(0.08, 15.0); secSh.lineTo(-0.08, 15.0); secSh.closePath();
  const secG = merge([extrude(secSh, 3.42, 0.1, 0.02), extrude(circlePath(0, -3.4, 0.85, 32, THREE.Shape), 3.42, 0.1, 0.02), revolve([[0, 3.38], [0.5, 3.38, 1], [0.5, 3.54, 1], [0, 3.56]], 32)]);
  mesh(secG, handM, secP, false);
  const capG = revolve([[0, 3.5], [0.42, 3.5, 1], [0.42, 3.66, 1], [0.3, 3.76], [0, 3.8]], 32);
  mesh(capG, handM, handsL, false);

  /* ---------------- movement ---------------- */
  const plateL = new THREE.Group(), bridgeL = new THREE.Group(), balL = new THREE.Group(), cockL = new THREE.Group(), rotorL = new THREE.Group();
  head.add(plateL, bridgeL, balL, cockL, rotorL);
  // main plate with perlage on both faces
  const plateG = extrude(circlePath(0, 0, 16.82, S, THREE.Shape), -3.3, 1.4, 0.1, S); mesh(plateG, plateM, plateL, false);
  const C = [0, 0], B = [-4.6, 5.75], T3 = [5.3, -3.0], T4 = [3.0, -7.4], E = [0.1, -9.4], PV = [-2.6, -8.2], BAL = [-7.25, -6.15];
  const wheel = (teeth, rp, z0, th, o, m = goldW) => { const g = extrude(gearShape(teeth, rp, o), z0, th, Math.min(0.05, th / 4), 6); return g; };
  const W = {};
  const spinner = (pos, parent) => { const g = new THREE.Group(); g.position.set(pos[0], pos[1], 0); parent.add(g); return g; };
  // barrel: drum, toothed rim
  W.barrel = spinner(B, plateL);
  mesh(revolve([[0, -1.82], [5.5, -1.82, 1], [5.5, -0.72, 1], [0, -0.72]], 72), goldPol, W.barrel, false);
  mesh(wheel(84, 6.05, -1.2, 0.34, { bore: 5.2 }), goldW, W.barrel, false);
  W.center = spinner(C, plateL);
  mesh(wheel(72, 5.2, -1.62, 0.26, { spokes: 5, rim: 4.35, hub: 0.95, sw: 0.32 }), goldW, W.center, false);
  W.third = spinner(T3, plateL);
  mesh(wheel(60, 4.15, -1.2, 0.24, { spokes: 4, rim: 3.4, hub: 0.7, sw: 0.26, rot: 0.3 }), goldW, W.third, false);
  mesh(wheel(10, 0.9, -1.66, 0.42, {}), steelPol, W.third, false);
  W.fourth = spinner(T4, plateL);
  mesh(wheel(64, 2.75, -1.62, 0.24, { spokes: 4, rim: 2.1, hub: 0.55, sw: 0.2 }), goldW, W.fourth, false);
  mesh(wheel(8, 0.8, -1.3, 0.38, {}), steelPol, W.fourth, false);
  W.escape = spinner(E, plateL);
  mesh(wheel(15, 2.25, -1.2, 0.2, { club: 1, tw: 0.3, add: 1.6, ded: 1.1, spokes: 3, rim: 1.25, hub: 0.45, sw: 0.18 }), steelPol, W.escape, false);
  mesh(wheel(7, 0.6, -1.62, 0.38, {}), steelPol, W.escape, false);
  // arbors (steel pins) through each wheel up into the bridges
  [[C, -1.9, 2.6, 0.62], [T3, -1.9, -0.5, 0.32], [T4, -1.9, -0.5, 0.3], [E, -1.9, -0.5, 0.26], [B, -1.9, -0.65, 0.9]].forEach(([p, z0, z1, r]) => {
    const g = new THREE.CylinderGeometry(r, r, z1 - z0, 20); g.rotateX(Math.PI / 2); g.translate(p[0], p[1], (z0 + z1) / 2); mesh(g, steelPol, plateL, false);
  });
  // pallet fork with two ruby stones
  W.pallet = spinner(PV, plateL);
  const toE = Math.atan2(E[1] - PV[1], E[0] - PV[0]), toB = Math.atan2(BAL[1] - PV[1], BAL[0] - PV[0]);
  const pf = smoothPath([[0.55 * Math.cos(toE + 1.6), 0.55 * Math.sin(toE + 1.6)], [2.25 * Math.cos(toE + 0.62), 2.25 * Math.sin(toE + 0.62)], [1.4 * Math.cos(toE), 1.4 * Math.sin(toE)], [2.25 * Math.cos(toE - 0.62), 2.25 * Math.sin(toE - 0.62)], [0.55 * Math.cos(toE - 1.6), 0.55 * Math.sin(toE - 1.6)], [3.5 * Math.cos(toB - 0.12), 3.5 * Math.sin(toB - 0.12)], [4.0 * Math.cos(toB), 4.0 * Math.sin(toB)], [3.5 * Math.cos(toB + 0.12), 3.5 * Math.sin(toB + 0.12)]], 10);
  mesh(extrude(pf, -0.94, 0.2, 0.04), steelPol, W.pallet, false);
  [toE + 0.62, toE - 0.62].forEach((a) => { const g = rbox(0.42, 0.75, 0.3, 0.08, 1); g.rotateZ(a); g.translate(2.3 * Math.cos(a), 2.3 * Math.sin(a), -0.95); mesh(g, ruby, W.pallet, false); });
  // bridges with Côtes de Genève and polished anglage
  const bridges = [
    chainShape([[-12.4, 9.7, 2.3], [-4.6, 5.75, 4.9]]),
    chainShape([[13.5, 5.6, 2.2], [5.3, -3.0, 1.75], [0.2, 0.3, 1.9]]),
    chainShape([[9.9, -11.8, 2.2], [3.0, -7.4, 1.6], [0.1, -9.4, 1.45]]),
    chainShape([[-2.6, -8.2, 1.15], [-4.1, -13.6, 1.8]]),
  ];
  mesh(groupedExtrude(bridges, -0.58, 1.18, 0.16), bridgeM, bridgeL, false);
  // ratchet wheel on the barrel bridge, with a big polished screw
  W.ratchet = spinner(B, bridgeL);
  mesh(wheel(48, 4.1, 0.62, 0.36, { tw: 0.55, add: 0.7 }), steelSol, W.ratchet, false);
  mesh(revolve([[1.25, 0.9, 1], [1.25, 1.12, 1], [1.05, 1.26], [0, 1.32]], 40), steelPol, W.ratchet, false);
  // jewels in polished gold chatons
  const jewelAt = [T3, T4, E, PV, [8.3, 1.6], [-9.9, 6.7]];
  const chatonG = revolve([[0.92, 0.5, 1], [0.92, 0.75, 1], [0.88, 0.79, 1], [0.48, 0.79]], 32);
  const jewelG = revolve([[0.48, 0.7, 1], [0.48, 0.79, 1], [0.22, 0.83], [0, 0.84]], 32);
  const chI = new THREE.InstancedMesh(chatonG, goldPol, jewelAt.length), jwI = new THREE.InstancedMesh(jewelG, ruby, jewelAt.length);
  jewelAt.forEach((p, i) => { mI.makeTranslation(p[0], p[1], 0); chI.setMatrixAt(i, mI); jwI.setMatrixAt(i, mI); });
  bridgeL.add(chI, jwI);
  // blued screws: two D-shaped halves leave a real slot between them
  const screwAt = [[-12.4, 9.7], [-8.9, 2.4], [13.5, 5.6], [9.9, -11.8], [-4.1, -13.6], [6.9, 2.6], [-1.2, 9.6]];
  const half = (s) => { const sh = new THREE.Shape(); sh.moveTo(-0.85, s * 0.08); for (let i = 0; i <= 20; i++) { const a = Math.PI - (i / 20) * Math.PI; sh.lineTo(0.85 * Math.cos(a), s * (0.08 + 0.77 * Math.sin(a))); } sh.closePath(); return sh; };
  const screwG = merge([extrude(half(1), 0.56, 0.38, 0.08, 6), extrude(half(-1), 0.56, 0.38, 0.08, 6)]);
  const scI = new THREE.InstancedMesh(screwG, blued, screwAt.length);
  screwAt.forEach((p, i) => { qI.setFromAxisAngle(zA, i * 1.7); mI.compose(vI.set(p[0], p[1], 0), qI, sI); scI.setMatrixAt(i, mI); });
  bridgeL.add(scI);
  // balance wheel: rim with timing screws, three arms, blued hairspring
  const bal = spinner(BAL, balL); W.balance = bal;
  mesh(revolve([[4.05, 0.8, 1], [4.55, 0.8, 1], [4.55, 1.22, 1], [4.05, 1.22, 1], [4.05, 0.8, 1]], 96), goldPol, bal, false);
  const armSh = new THREE.Shape(); armSh.moveTo(-0.22, 0.5); armSh.lineTo(0.22, 0.5); armSh.lineTo(0.18, 4.2); armSh.lineTo(-0.18, 4.2); armSh.closePath();
  const armGs = [0, 1, 2].map((i) => { const g = extrude(armSh, 0.9, 0.2, 0.03); g.rotateZ((i * Math.PI * 2) / 3); return g; });
  armGs.push(revolve([[0, 0.84], [0.68, 0.84, 1], [0.68, 1.18, 1], [0, 1.18]], 32));
  mesh(merge(armGs), goldPol, bal, false);
  const tsG = revolve([[0, -0.22], [0.3, -0.2, 1], [0.3, 0.2, 1], [0.26, 0.3], [0, 0.34]], 16); tsG.applyMatrix4(P);
  const tsI = new THREE.InstancedMesh(tsG, goldPol, 12);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; qI.setFromAxisAngle(zA, a); mI.compose(vI.set(4.6 * Math.cos(a), 4.6 * Math.sin(a), 1.01), qI, sI); tsI.setMatrixAt(i, mI); }
  bal.add(tsI);
  const spiral = []; for (let i = 0; i <= 420; i++) { const t = i / 420, a = t * Math.PI * 2 * 11, r = 0.85 + t * 2.75; spiral.push(new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), 0.69)); }
  W.spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiral), 840, 0.03, 4), blued); balL.add(W.spring); W.spring.position.set(BAL[0], BAL[1], 0);
  // balance cock: arm over the balance from a foot at the edge, with the top jewel
  const cockSh = chainShape([[-14.1, -1.9, 2.1], [-7.25, -6.15, 1.45]]);
  mesh(groupedExtrude([cockSh], 1.3, 0.44, 0.12), bridgeM, cockL, false);
  mesh(revolve([[0, -0.62], [2.0, -0.62, 1], [2.0, 1.32, 1], [0, 1.32]], 40).translate(-14.1, -1.9, 0), plateM[1], cockL, false);
  const cj = new THREE.Group(); cj.position.set(BAL[0], BAL[1], 1.02); cockL.add(cj); // the chaton stands 0.07 mm proud of the cock: no coplanar faces
  mesh(chatonG.clone(), goldPol, cj, false); mesh(jewelG.clone(), ruby, cj, false);
  const cs = new THREE.Mesh(screwG, blued); cs.position.set(-14.1, -1.9, 1.18); cs.rotation.z = 0.6; cockL.add(cs);

  // rotor (back of the movement) on a ball bearing, engraved
  const rotTex = ctex(1024, 1024, (x, w) => paintRotor(x, w, cfg)); rotTex.anisotropy = maxAniso;
  rotTex.repeat.set(-1 / 32, 1 / 32); rotTex.offset.set(0.5, 0.5);
  const rotorM = [new THREE.MeshPhysicalMaterial({ map: rotTex, color: 0xffffff, metalness: 1, roughness: 0.24 }), new THREE.MeshPhysicalMaterial({ color: 0xe9c47e, metalness: 1, roughness: 0.08 })];
  W.rotor = new THREE.Group(); rotorL.add(W.rotor);
  const rSh = new THREE.Shape(); rSh.absarc(0, 0, 15.3, Math.PI + 0.02, Math.PI * 2 - 0.02, false); rSh.absarc(0, 0, 3.0, -0.12, Math.PI + 0.12, true); rSh.closePath();
  mesh(groupedExtrude([rSh], -4.52, 0.5, 0.08, 96), rotorM, W.rotor, false);
  const rimSh = new THREE.Shape(); rimSh.absarc(0, 0, 15.3, Math.PI + 0.02, Math.PI * 2 - 0.02, false); rimSh.absarc(0, 0, 13.4, Math.PI * 2 - 0.04, Math.PI + 0.04, true); rimSh.closePath();
  mesh(groupedExtrude([rimSh], -4.62, 0.36, 0.06, 96), [rotorM[1], rotorM[1]], W.rotor, false);
  mesh(revolve([[0, -4.66], [2.9, -4.66, 1], [2.9, -3.34, 1], [0, -3.34]], 48), steelPol, rotorL, false);
  mesh(revolve([[0, -4.7], [1.1, -4.68, 1], [1.1, -4.6, 1]], 32), blued, rotorL, false);

  /* ---------------- caseback: engraved ring and sapphire window ---------------- */
  const backL = new THREE.Group(); head.add(backL);
  mesh(revolve([[12.2, -3.76, 1], [12.2, -4.72, 1], [12.62, -5.12, 1]], S), pol, backL);
  mesh(revolve([[17.55, -5.12, 1], [18.25, -4.95], [18.6, -4.6, 1], [18.6, -3.72, 1]], S), pol, backL);
  const engTex = ctex(1024, 1024, (x, w) => paintCaseback(x, w, cfg)); engTex.anisotropy = maxAniso;
  const engR = ctex(1024, 1024, (x, w) => paintCaseback(x, w, cfg, true), { srgb: false });
  const engM = new THREE.MeshPhysicalMaterial({ map: engTex, roughnessMap: engR, metalness: 1, roughness: 0.55, color: METALS.steel.c });
  const ringG = new THREE.RingGeometry(12.62, 17.55, S, 2); ringG.rotateY(Math.PI); ringG.translate(0, 0, -5.12);
  mesh(ringG, engM, backL);
  const winG = new THREE.CircleGeometry(12.3, 72); winG.rotateY(Math.PI); winG.translate(0, 0, -4.86);
  const backGlass = mesh(winG, glass, backL, false); backGlass.renderOrder = 5;

  /* ---------------- straps / bracelet ---------------- */
  const strap = buildStrap({ mats, phone });
  root.add(strap.group);

  /* ---------------- layers for the exploded view ---------------- */
  const layers = [
    { id: 'back', o: backL, off: 0, anchor: [17.4, 0, -4.6] },
    { id: 'rotor', o: rotorL, off: 6, anchor: [-12, -7, -4.3] },
    { id: 'case', o: caseL, off: 14, anchor: [19.6, -6, 0] },
    { id: 'plate', o: plateL, off: 22, anchor: [-15.5, 6, -2.6] },
    { id: 'bridges', o: bridgeL, off: 30, anchor: [13.6, 5.8, 0.6] },
    { id: 'balance', o: balL, off: 37, anchor: [-11.6, -6.2, 1.0] },
    { id: 'cock', o: cockL, off: 42, anchor: [-14.1, -1.9, 1.6] },
    { id: 'dial', o: dialL, off: 50, anchor: [-15.6, 2, 2.2] },
    { id: 'hands', o: handsL, off: 57, anchor: [0, 9, 3.2] },
    { id: 'bezel', o: bezelL, off: 65, anchor: [19.1, 2, 3.8] },
    { id: 'crystal', o: crystalL, off: 72, anchor: [-12, 9, 5.0] },
  ];

  /* ---------------- configuration ---------------- */
  let dialDirty = 0, engDirty = 0;
  function setConfig(next) {
    const prev = cfg; cfg = { ...cfg, ...next };
    if (cfg.metal !== prev.metal || next.force) {
      const m = METALS[cfg.metal]; pol.color.setHex(m.c); brushed.color.setHex(m.br); engM.color.setHex(m.c);
      if (cfg.finish !== 'blued') handM.color.setHex(m.c);
    }
    if (cfg.finish !== prev.finish || cfg.metal !== prev.metal || next.force) {
      if (cfg.finish === 'blued') { handM.color.setHex(0x2a4fa6); handM.roughness = 0.14; } else { handM.color.setHex(METALS[cfg.metal].c); handM.roughness = 0.05; }
    }
    if (['dial', 'texture', 'numerals'].some((k) => cfg[k] !== prev[k]) || next.force) dialDirty = 1;
    if (cfg.engraving !== prev.engraving || next.force) engDirty = 1;
    if (cfg.hands !== prev.hands || next.force) Object.keys(HANDS).forEach((k) => HANDS[k].forEach((o) => { o.visible = k === cfg.hands; }));
    if (cfg.numerals !== prev.numerals || next.force) { batons.visible = cfg.numerals === 'baton'; studs.visible = !batons.visible; }
    if (cfg.strap !== prev.strap || next.force) strap.setType(cfg.strap);
    if (cfg.size !== prev.size || next.force) head.scale.setScalar(cfg.size / 39);
    flushTextures();
  }
  function flushTextures() {
    if (dialDirty) {
      dialDirty = 0; dialTex.userData.redraw((x, w) => paintDial(x, w, cfg, R_DIAL));
      const t = cfg.texture;
      dialM.anisotropy = t === 'sunburst' ? 0.72 : 0;
      dialM.anisotropyMap = t === 'sunburst' ? radDir : null;
      dialM.metalness = t === 'enamel' ? 0 : t === 'sunburst' ? 0.5 : 0.25;
      dialM.roughness = t === 'enamel' ? 0.12 : t === 'grained' ? 0.62 : t === 'guilloche' ? 0.3 : 0.3;
      dialM.clearcoat = t === 'enamel' ? 1 : 0;
      if (t === 'guilloche' || t === 'grained') {
        paintDialHeight(dialH.getContext('2d'), dialH.width, cfg, R_DIAL);
        const n = normalFrom(dialH, t === 'grained' ? 1.5 : 3, false); dialN.dispose(); dialN = n; dialM.normalMap = n;
      } else dialM.normalMap = null;
      dialM.needsUpdate = true;
      const d = DIALS[cfg.dial]; rehautTex.userData.redraw((x, w, h) => paintRehaut(x, w, h, d.ink, d.light ? '#ece6da' : '#d9d4c9'));
      rehautM.color.set(d.light ? 0xffffff : 0x3a3936).lerp(new THREE.Color(d.c), d.light ? 0 : 0.6);
      rehautTex.userData.redraw((x, w, h) => paintRehaut(x, w, h, d.light ? d.ink : '#e6dfd2', d.light ? '#ece6da' : '#ffffff'));
    }
    if (engDirty) { engDirty = 0; engTex.userData.redraw((x, w) => paintCaseback(x, w, cfg)); engR.userData.redraw((x, w) => paintCaseback(x, w, cfg, true)); }
  }
  setConfig({ force: true });

  /* ---------------- motion ---------------- */
  const A_BAL = 3.7, F_BAL = 1.25;
  let rotorA = 0;
  function update(t, clock) {
    // clock: { h, m, s } local time; t: seconds for the movement
    const sec = clock.s, min = clock.m + sec / 60, hr = (clock.h % 12) + min / 60;
    secP.rotation.z = -(sec / 60) * Math.PI * 2; minP.rotation.z = -(min / 60) * Math.PI * 2; hourP.rotation.z = -(hr / 12) * Math.PI * 2;
    const ph = t * F_BAL * Math.PI * 2, th = A_BAL * Math.sin(ph);
    W.balance.rotation.z = th; W.spring.rotation.z = th * 0.06;
    W.spring.scale.setScalar(1 + 0.012 * Math.sin(ph));
    W.pallet.rotation.z = 0.13 * clamp(th / 0.55, -1, 1);
    const u = t * F_BAL * 2, n = Math.floor(u), fr = u - n;
    const esc = -(n + sm(0.0, 0.09, fr)) * (Math.PI * 2 / 30);
    W.escape.rotation.z = esc;
    W.fourth.rotation.z = -esc * (7 / 64) * -1;
    W.third.rotation.z = -W.fourth.rotation.z * (8 / 60);
    W.center.rotation.z = -W.third.rotation.z * (10 / 72);
    W.barrel.rotation.z = -t * 0.01;
    rotorA = t * 0.35; W.rotor.rotation.z = rotorA; W.ratchet.rotation.z = -t * 0.04;
  }

  // the exploded view: e 0..1; dial "away" 0..1 slides the dial and hands off to the side
  function setExplode(e, away, crystalFade) {
    layers.forEach((L) => { L.o.position.set(0, 0, L.off * e); L.o.rotation.set(0, 0, 0); });
    if (away > 0) {
      const a = away, lift = sm(0, 0.35, a) * 9 + sm(0.3, 1, a) * 26, side = sm(0.25, 1, a) * 62;
      [dialL, handsL].forEach((o, i) => { o.position.x += side * (1 + i * 0.06); o.position.z += lift + i * sm(0.1, 0.6, a) * 3; o.rotation.y = sm(0.2, 1, a) * 0.55; });
    }
    glass.envMapIntensity = glass.userData.base * crystalFade; crystal.visible = crystalFade > 0.01;
  }

  return { root, head, layers, strap, mats, update, setConfig, setExplode, get cfg() { return cfg; }, parts: { dialL, handsL, caseL, crystal, backL, rotorL, bridgeL, balL } };
}

/* ---------------- helpers ---------------- */
function flute(g, r0, n, amp) {
  const p = g.attributes.position, nm = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y);
    if (Math.abs(r - r0) > 1e-3 || Math.abs(nm.getZ(i)) > 0.2) continue;
    const t = Math.atan2(y, x), f = 1 - amp * (0.5 + 0.5 * Math.cos(n * t)), df = amp * 0.5 * n * Math.sin(n * t);
    const rr = r0 * f, dr = r0 * df;
    p.setXYZ(i, rr * Math.cos(t), rr * Math.sin(t), p.getZ(i));
    const nx = rr * Math.cos(t) + dr * Math.sin(t), ny = rr * Math.sin(t) - dr * Math.cos(t), l = Math.hypot(nx, ny);
    nm.setXYZ(i, nx / l, ny / l, 0);
  }
}
// Outline around a chain of circles [x, y, r]: a smooth bridge shape.
function chainShape(chain) {
  const pts = [], n = chain.length;
  if (n === 1) return circlePath(chain[0][0], chain[0][1], chain[0][2], 48, THREE.Shape);
  const dirAt = (i) => { const a = chain[Math.max(0, i - 1)], b = chain[Math.min(n - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  for (let i = 0; i < n; i++) { const [dx, dy] = dirAt(i), c = chain[i]; pts.push([c[0] - dy * c[2], c[1] + dx * c[2]]); }
  { const c = chain[n - 1], [dx, dy] = dirAt(n - 1), a0 = Math.atan2(dx, -dy); for (let k = 1; k < 6; k++) { const a = a0 - (k / 6) * Math.PI; pts.push([c[0] + c[2] * Math.cos(a), c[1] + c[2] * Math.sin(a)]); } }
  for (let i = n - 1; i >= 0; i--) { const [dx, dy] = dirAt(i), c = chain[i]; pts.push([c[0] + dy * c[2], c[1] - dx * c[2]]); }
  { const c = chain[0], [dx, dy] = dirAt(0), a0 = Math.atan2(-dx, dy); for (let k = 1; k < 6; k++) { const a = a0 - (k / 6) * Math.PI; pts.push([c[0] + c[2] * Math.cos(a), c[1] + c[2] * Math.sin(a)]); } }
  return smoothPath(pts, 10);
}
// Extrude several shapes into one geometry, keeping the two material groups (faces, sides).
function groupedExtrude(shapes, z0, depth, bevel, curve = 8) {
  const g = new THREE.ExtrudeGeometry(shapes, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: curve });
  g.translate(0, 0, z0 + bevel);
  return g;
}
function dauphine(L, w, tail, z0, h) {
  const tip = [0, L], le = [-w / 2, L * 0.15], ri = [w / 2, L * 0.15], bo = [0, -tail];
  const zt = z0 + h, ze = z0 + h * 0.3;
  const P3 = [], N3 = [];
  const tri = (a, b, c, hint) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { const t = b; b = c; c = t; n = n.map((q) => -q); }
    const l = Math.hypot(...n); n = n.map((q) => q / l);
    P3.push(...a, ...b, ...c); N3.push(...n, ...n, ...n);
  };
  const T = (p, z) => [p[0], p[1], z];
  tri(T(tip, zt), T(le, ze), T(bo, zt), [-0.3, 0, 1]);
  tri(T(tip, zt), T(ri, ze), T(bo, zt), [0.3, 0, 1]);
  const ring = [tip, le, bo, ri], top = [zt, ze, zt, ze];
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4], hint = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - L * 0.3, 0];
    tri(T(a, top[i]), T(b, top[(i + 1) % 4]), T(b, z0), hint); tri(T(a, top[i]), T(b, z0), T(a, z0), hint);
  }
  tri(T(tip, z0), T(le, z0), T(bo, z0), [0, 0, -1]); tri(T(tip, z0), T(bo, z0), T(ri, z0), [0, 0, -1]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N3, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((P3.length / 3) * 2).fill(0), 2));
  return g;
}
function leafShape(L, w) {
  const s = new THREE.Shape(); s.moveTo(0, -1.6);
  s.bezierCurveTo(w * 0.7, -0.6, w * 0.85, L * 0.45, 0, L);
  s.bezierCurveTo(-w * 0.85, L * 0.45, -w * 0.7, -0.6, 0, -1.6);
  return s;
}
function swordShape(L, w, y0 = -1.8, inner = false) {
  const s = new THREE.Shape(), hw = w / 2;
  s.moveTo(-hw * (inner ? 1 : 0.8), y0); s.lineTo(hw * (inner ? 1 : 0.8), y0); s.lineTo(hw, L * 0.84); s.lineTo(0, L); s.lineTo(-hw, L * 0.84); s.closePath();
  return s;
}
function paintRotor(x, S, cfg) {
  // the texture spans 32 mm; centre is the rotor axis
  const k = S / 32, C = S / 2;
  x.fillStyle = '#e8c27c'; x.fillRect(0, 0, S, S);
  for (let r = 3; r < 16; r += 0.32) { x.strokeStyle = `rgba(${Math.round(r / 0.32) % 2 ? '255,246,220' : '120,80,30'},.18)`; x.lineWidth = 0.16 * k; x.beginPath(); x.arc(C, C, r * k, 0, Math.PI * 2); x.stroke(); }
  // engraved text and a crescent-and-star mark, frosted (darker)
  x.fillStyle = '#8c6a35';
  arcText(x, 'SAAT ATELIER · MUSCAT', `500 ${1.25 * k}px ${FONT_SANS}`, C, C, 11.4 * k, Math.PI / 2, 2.4, -1, '#7d5d2c');
  arcText(x, 'CALIBRE SA-21 · 31 JEWELS', `400 ${0.9 * k}px ${FONT_SANS}`, C, C, 8.8 * k, Math.PI / 2, 2.2, -1, '#7d5d2c');
  x.save(); x.translate(C, C + 5.6 * k);
  x.font = `700 ${2.3 * k}px ${FONT_AR}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#7d5d2c'; x.fillText('ساعة', 0, 0);
  x.restore();
}
// Caseback ring: user engraving along the top, fixed details along the bottom. rough=true paints the roughness map.
function paintCaseback(x, S, cfg, rough = false) {
  const k = S / 35.2, C = S / 2;
  x.fillStyle = rough ? '#5a5a5a' : '#ffffff'; x.fillRect(0, 0, S, S);
  if (!rough) { for (let r = 12.6; r < 17.6; r += 0.12) { x.strokeStyle = `rgba(0,0,0,${0.02 + ((r * 50) % 3) * 0.01})`; x.lineWidth = 0.06 * k; x.beginPath(); x.arc(C, C, r * k, 0, Math.PI * 2); x.stroke(); } }
  const ink = rough ? '#ffffff' : '#7a7d82';
  x.strokeStyle = ink; x.lineWidth = 0.08 * k;
  [13.0, 17.15].forEach((r) => { x.beginPath(); x.arc(C, C, r * k, 0, Math.PI * 2); x.stroke(); });
  // the ring geometry faces backwards (rotated about Y), so draw mirrored to read correctly from behind
  x.save();
  const txt = (cfg.engraving || '').trim();
  const isAr = /[؀-ۿ]/.test(txt);
  if (txt) arcText(x, txt, `${isAr ? 700 : 500} ${isAr ? 1.9 * k : 1.45 * k}px ${isAr ? FONT_AR : FONT_DISP}`, C, C, 15.1 * k, -Math.PI / 2, 2.6, 1, ink);
  else arcText(x, '· · ·', `500 ${1.4 * k}px ${FONT_DISP}`, C, C, 15.1 * k, -Math.PI / 2, 0.6, 1, ink);
  arcText(x, 'SAPPHIRE · 50 M · No. 0427 · STEEL 316L', `500 ${0.95 * k}px ${FONT_SANS}`, C, C, 15.1 * k, Math.PI / 2, 2.6, -1, ink);
  x.restore();
}

/* ---------------- straps: one sweep, two shapes (flat on the tray, or closed round a wrist) ---------------- */
function buildStrap({ mats, phone }) {
  const group = new THREE.Group();
  const NS = phone ? 70 : 96, NC = 28, side = { 1: {}, '-1': {} };
  const FLAT = { 1: 70, '-1': 100 };
  let mode = 0, circ = 170, type = 'espresso';
  const matCache = {};
  const strapMat = (t) => {
    if (matCache[t]) return matCache[t];
    const d = STRAPS[t], L = leather(d.c, d.kind);
    const m = new THREE.MeshPhysicalMaterial({ map: L.map, normalMap: L.normalMap, normalScale: new THREE.Vector2(0.3, 0.3), roughnessMap: L.roughnessMap, roughness: d.kind === 'suede' ? 1 : 0.64, metalness: 0, sheen: d.kind === 'suede' ? 0.5 : 0.08, sheenColor: new THREE.Color(d.c).lerp(new THREE.Color(0xffffff), 0.35), sheenRoughness: 0.6, clearcoat: 0, envMapIntensity: 0.4 });
    L.map.repeat.set(1, 1 / 9.3); L.normalMap.repeat.set(1, 1 / 9.3); L.roughnessMap.repeat.set(1, 1 / 9.3);
    return (matCache[t] = m);
  };
  // fixed-size buffers, rewritten when the shape changes
  [1, -1].forEach((sd) => {
    const S = side[sd], cols = NC + 1, n = NS * cols;
    S.pos = new Float32Array(n * 3); S.nor = new Float32Array(n * 3); S.uv = new Float32Array(n * 2);
    const idx = [];
    for (let i = 0; i < NS - 1; i++) for (let j = 0; j < NC; j++) { const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1; if (sd > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(S.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(S.nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(S.uv, 2));
    g.setIndex(idx);
    S.grp = new THREE.Group(); group.add(S.grp);
    S.mesh = new THREE.Mesh(g, strapMat(type)); S.mesh.castShadow = true; S.mesh.frustumCulled = false; S.grp.add(S.mesh);
    S.path = new Float32Array(NS * 2); S.flat = new Float32Array(NS * 2); S.loop = new Float32Array(NS * 2); S.tan = new Float32Array(NS * 2); S.len = new Float32Array(NS);
  });
  // buckle (tang) on the 12 o'clock strap, keeper loop
  const buckle = new THREE.Group(); side[1].grp.add(buckle);
  const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
  const frameSh = rr(20.6, 8.4, 2.6); frameSh.holes.push(rr(17.2, 5.2, 1.4));
  const frameG = extrude(frameSh, -0.75, 1.5, 0.45, 10);
  const tangG = rbox(1.1, 7.2, 0.9, 0.4, 2); tangG.translate(0, 0.6, 0.9);
  buckle.add(new THREE.Mesh(frameG, mats.pol), new THREE.Mesh(tangG, mats.pol));
  buckle.children.forEach((m) => { m.castShadow = true; });
  // holes on the 6 o'clock strap: small dark rings floated above the leather with polygon offset
  const holeM = new THREE.MeshBasicMaterial({ color: 0x050403, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  const holes = new THREE.InstancedMesh(new THREE.CircleGeometry(0.85, 20), holeM, 5); side[-1].grp.add(holes); holes.frustumCulled = false;
  // bracelet links (instanced), placed along the same path
  const NL = 34;
  const linkO = rbox(6.0, 4.4, 3.2, 0.9, 2), linkC = rbox(6.4, 4.0, 3.5, 1.1, 2);
  [1, -1].forEach((sd) => {
    const S = side[sd];
    S.lo = new THREE.InstancedMesh(linkO, mats.brushed, NL * 2); S.lc = new THREE.InstancedMesh(linkC, mats.pol, NL);
    [S.lo, S.lc].forEach((m) => { m.castShadow = true; m.frustumCulled = false; S.grp.add(m); });
  });
  const clasp = new THREE.Mesh(rbox(18, 26, 2.2, 0.9, 2), mats.brushed); clasp.castShadow = true; side[-1].grp.add(clasp);

  const wristEll = (c) => { // ellipse semi-axes for a wrist circumference c (mm), ratio 1.28:1
    const k = 1.28; const per = (b) => Math.PI * (3 * (k * b + b) - Math.sqrt((3 * k * b + b) * (k * b + 3 * b)));
    const b = c / per(1); return [k * b, b];
  };
  function flatPath(sd, out) {
    const L = FLAT[sd], zF = -5.2 + 1.55;
    for (let i = 0; i < NS; i++) { const s = (i / (NS - 1)) * L; out[i * 2] = sd * (LUG_Y + s); out[i * 2 + 1] = lerp(LUG_Z, zF, sm(0, 13, s)); }
  }
  function loopPath(sd, out) {
    const [a, b] = wristEll(circ), A = a + 1.6, Bv = b + 1.6, zc = -5.5 - b;
    // dense polyline: lug -> blend -> ellipse down to the bottom (and for the tail, past it on the outer layer)
    const pts = [], ly = LUG_Y, lz = LUG_Z;
    const ph1 = Math.asin(clamp((LUG_Y + 6) / A, -1, 1));
    const e = (ph, off = 0) => [sd * (A + off) * Math.sin(ph), zc + (Bv + off) * Math.cos(ph)];
    const p1 = e(ph1), t1 = [sd * A * Math.cos(ph1), -Bv * Math.sin(ph1)], tl = Math.hypot(t1[0], t1[1]);
    const c1 = [sd * (ly + 3.5), lz - 0.6], c2 = [p1[0] - (t1[0] / tl) * 4, p1[1] - (t1[1] / tl) * 4];
    for (let i = 0; i <= 20; i++) { const t = i / 20, u = 1 - t; pts.push([u * u * u * sd * ly + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0], u * u * u * lz + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1]]); }
    const end = sd > 0 ? Math.PI - 0.16 : Math.PI + 0.95;
    for (let i = 1; i <= 160; i++) { const ph = lerp(ph1, end, i / 160), off = sd < 0 ? 3.0 * sm(Math.PI - 0.3, Math.PI + 0.05, ph) : 0; pts.push(e(ph, off)); }
    resample(pts, out);
  }
  function resample(pts, out) {
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = L[L.length - 1]; let j = 0;
    for (let i = 0; i < NS; i++) {
      const s = (i / (NS - 1)) * tot; while (j < pts.length - 2 && L[j + 1] < s) j++;
      const t = (s - L[j]) / (L[j + 1] - L[j] || 1); out[i * 2] = lerp(pts[j][0], pts[j + 1][0], t); out[i * 2 + 1] = lerp(pts[j][1], pts[j + 1][1], t);
    }
  }
  // cross-section: rounded "padded" rectangle; u runs top (0-.4), edge (.4-.5), bottom (.5-.9), edge (.9-1)
  const sec = [];
  for (let j = 0; j <= NC; j++) {
    const u = j / NC; let px, py, nx, ny;
    const seg = (u0, u1) => clamp((u - u0) / (u1 - u0));
    if (u <= 0.4) { const t = seg(0, 0.4); px = lerp(-0.5, 0.5, t) * 0.86; py = 0.5 - 0.06 * Math.pow(2 * t - 1, 2); nx = (2 * t - 1) * 0.12; ny = 1; }
    else if (u <= 0.5) { const a = Math.PI / 2 - seg(0.4, 0.5) * Math.PI; px = 0.43 + 0.07 * Math.cos(a); py = 0.5 * Math.sin(a) * 0.88; nx = Math.cos(a); ny = Math.sin(a); }
    else if (u <= 0.9) { const t = seg(0.5, 0.9); px = lerp(0.5, -0.5, t) * 0.86; py = -0.44; nx = 0; ny = -1; }
    else { const a = -Math.PI / 2 - seg(0.9, 1.0) * Math.PI; px = -0.43 + 0.07 * Math.cos(a); py = 0.5 * Math.sin(a) * 0.88; nx = Math.cos(a); ny = Math.sin(a); }
    const l = Math.hypot(nx, ny); sec.push([px, py, nx / l, ny / l, u]);
  }
  const widthAt = (s, Ltot, sd) => { const w = lerp(19.6, 16.2, sm(0, 55, s)); const end = Ltot - s; const tip = sd < 0 || mode < 0.5 ? Math.sqrt(clamp(end / 7.5)) : Math.sqrt(clamp(end / 2.2)); return w * (0.25 + 0.75 * tip); };
  const thickAt = (s, Ltot) => { const t = lerp(3.5, 2.6, sm(0, 40, s)); const end = Ltot - s; return t * (0.35 + 0.65 * Math.sqrt(clamp(end / 5))) * (0.6 + 0.4 * Math.sqrt(clamp(s / 1.2))); };
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3(), basis = new THREE.Matrix4();
  const ax = new THREE.Vector3(), ay = new THREE.Vector3(), az = new THREE.Vector3();
  function rebuild() {
    const bracelet = type === 'bracelet';
    [1, -1].forEach((sd) => {
      const S = side[sd];
      flatPath(sd, S.flat); loopPath(sd, S.loop);
      if (bracelet && sd < 0 && mode > 0) { /* bracelet closes at the bottom: no tail */ }
      for (let i = 0; i < NS * 2; i++) S.path[i] = lerp(S.flat[i], S.loop[i], mode);
      let L = 0; S.len[0] = 0;
      for (let i = 1; i < NS; i++) { L += Math.hypot(S.path[i * 2] - S.path[i * 2 - 2], S.path[i * 2 + 1] - S.path[i * 2 - 1]); S.len[i] = L; }
      for (let i = 0; i < NS; i++) {
        const a = Math.max(0, i - 1), b = Math.min(NS - 1, i + 1); let ty = S.path[b * 2] - S.path[a * 2], tz = S.path[b * 2 + 1] - S.path[a * 2 + 1]; const l = Math.hypot(ty, tz) || 1;
        S.tan[i * 2] = ty / l; S.tan[i * 2 + 1] = tz / l;
      }
      const cols = NC + 1;
      for (let i = 0; i < NS; i++) {
        const y = S.path[i * 2], z = S.path[i * 2 + 1], ty = S.tan[i * 2], tz = S.tan[i * 2 + 1];
        const ny = sd * -tz, nz = sd * ty; // strap "up" (outer face)
        const w = widthAt(S.len[i], L, sd), th = thickAt(S.len[i], L);
        for (let j = 0; j < cols; j++) {
          const c = sec[j], k = (i * cols + j);
          const ox = c[0] * w, oy = c[1] * th;
          S.pos[k * 3] = ox; S.pos[k * 3 + 1] = y + ny * oy; S.pos[k * 3 + 2] = z + nz * oy;
          S.nor[k * 3] = c[2]; S.nor[k * 3 + 1] = ny * c[3]; S.nor[k * 3 + 2] = nz * c[3];
          S.uv[k * 2] = c[4]; S.uv[k * 2 + 1] = S.len[i] / 10;
        }
      }
      S.mesh.geometry.attributes.position.needsUpdate = true; S.mesh.geometry.attributes.normal.needsUpdate = true; S.mesh.geometry.attributes.uv.needsUpdate = true;
      S.mesh.geometry.computeBoundingSphere();
      S.mesh.visible = !bracelet;
      // bracelet links: every 4.6 mm along the path
      if (bracelet) {
        const LL = sd < 0 && mode > 0.5 ? S.len[NS - 1] - (mode) * 13 : S.len[NS - 1];
        let o = 0, c = 0;
        for (let n = 0; n < NL; n++) {
          const s = 2.4 + n * 4.7, on = s < LL - 2.2;
          const at = frameAt(S, s, sd);
          const wv = lerp(19.6, 16.6, sm(0, 60, s));
          [[-1, linkScale(wv)], [1, linkScale(wv)]].forEach(([sx, sc]) => { tmpS.set(on ? sc : 0, on ? 1 : 0, on ? 1 : 0); tmpM.compose(tmpV.copy(at.p).addScaledVector(at.x, sx * wv * 0.34), at.q, tmpS); S.lo.setMatrixAt(o++, tmpM); });
          tmpS.set(on ? wv / 19.6 : 0, on ? 1 : 0, on ? 1 : 0); tmpM.compose(tmpV.copy(at.p).addScaledVector(at.n, 0.12), at.q, tmpS); S.lc.setMatrixAt(c++, tmpM);
        }
        S.lo.instanceMatrix.needsUpdate = S.lc.instanceMatrix.needsUpdate = true;
      }
      S.lo.visible = S.lc.visible = bracelet;
    });
    // buckle at the end of the 12 o'clock strap; clasp for the bracelet
    const S1 = side[1], Sm = side[-1];
    const fb = frameAt(S1, S1.len[NS - 1] - 3.2, 1);
    buckle.position.copy(fb.p); buckle.quaternion.copy(fb.q); buckle.visible = type !== 'bracelet';
    const fc = frameAt(Sm, Sm.len[NS - 1] - 14, -1);
    clasp.position.copy(fc.p).addScaledVector(fc.n, 0.6); clasp.quaternion.copy(fc.q); clasp.visible = type === 'bracelet';
    // holes near the free end of the 6 o'clock strap
    for (let i = 0; i < 5; i++) {
      const f = frameAt(Sm, Sm.len[NS - 1] - 46 + i * 6.5, -1);
      const th = thickAt(Sm.len[NS - 1] - 46 + i * 6.5, Sm.len[NS - 1]);
      tmpM.compose(tmpV.copy(f.p).addScaledVector(f.n, th * 0.49 + 0.01), f.q, tmpS.set(1, 1.25, 1)); holes.setMatrixAt(i, tmpM);
    }
    holes.instanceMatrix.needsUpdate = true; holes.visible = type !== 'bracelet';
    if (!wound) { wound = true; [1, -1].forEach((sd) => { fixWinding(side[sd].mesh.geometry); side[sd].mesh.geometry.index.needsUpdate = true; }); }
  }
  let wound = false;
  const linkScale = (w) => w / 19.6;
  const fr = { p: new THREE.Vector3(), q: new THREE.Quaternion(), x: new THREE.Vector3(1, 0, 0), n: new THREE.Vector3() };
  function frameAt(S, s, sd) {
    let i = 0; while (i < NS - 2 && S.len[i + 1] < s) i++;
    const t = clamp((s - S.len[i]) / (S.len[i + 1] - S.len[i] || 1));
    const y = lerp(S.path[i * 2], S.path[i * 2 + 2], t), z = lerp(S.path[i * 2 + 1], S.path[i * 2 + 3], t);
    const ty = lerp(S.tan[i * 2], S.tan[i * 2 + 2], t), tz = lerp(S.tan[i * 2 + 1], S.tan[i * 2 + 3], t), l = Math.hypot(ty, tz) || 1;
    fr.p.set(0, y, z);
    ax.set(sd, 0, 0); ay.set(0, ty / l, tz / l); az.crossVectors(ax, ay);
    basis.makeBasis(ax, ay, az); fr.q.setFromRotationMatrix(basis); fr.n.copy(az);
    return fr;
  }
  function setType(t) {
    type = t;
    if (t !== 'bracelet') { const m = strapMat(t); side[1].mesh.material = side[-1].mesh.material = m; }
    rebuild();
  }
  return {
    group, side,
    setMode(k, c) { if (Math.abs(k - mode) < 1e-4 && (c == null || Math.abs(c - circ) < 0.05)) return false; mode = k; if (c != null) circ = c; rebuild(); return true; },
    setCirc(c) { if (Math.abs(c - circ) < 0.05) return false; circ = c; rebuild(); return true; },
    wrist: () => { const [a, b] = wristEll(circ); return { a, b, zc: -5.5 - b }; },
    setType,
    slide(d) { side[1].grp.position.y = d; side[-1].grp.position.y = -d; },
  };
}
