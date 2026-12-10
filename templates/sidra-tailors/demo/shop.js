/* Sidra Tailors: the shop around the tailor's form.
   A small Muscat atelier at late afternoon. Walnut shelves stacked with folded cloth and rolls on the
   left, a brass rail of finished pieces on the right, a chevron parquet floor with a wool rug, two brass
   pendant lamps, and low sun coming through a carved wooden screen, throwing its pattern on the wall.
   Everything is drawn here in code: canvas textures and simple shapes, no images. Sizes in centimetres;
   the form stands at the origin and the camera looks at it from the front (+z). */
export function buildShop(THREE, scene, renderer, canvasTex, rnd) {
  const TAU = Math.PI * 2;
  const room = new THREE.Group();
  scene.add(room);
  scene.background = new THREE.Color('#2a2119');
  const mesh = (geo, mat, x = 0, y = 0, z = 0, opts = {}) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    if (opts.ry) m.rotation.y = opts.ry; if (opts.rx) m.rotation.x = opts.rx; if (opts.rz) m.rotation.z = opts.rz;
    m.castShadow = !!opts.cast; m.receiveShadow = opts.receive !== false; room.add(m); return m;
  };
  const tiled = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };

  /* ---------- materials ---------- */
  const grain = (base, dark, w = 512, h = 512, streaks = 140) => canvasTex(w, h, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < streaks; i++) {
      const y = rnd() * h; g.strokeStyle = `rgba(${dark},${0.05 + rnd() * 0.12})`; g.lineWidth = 0.6 + rnd() * 2.4;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.01 + i) * (2 + rnd() * 4)); g.stroke();
    }
  });
  const walnutTex = tiled(grain('#5a3b25', '30,16,6'), 1, 1);
  const walnut = new THREE.MeshPhysicalMaterial({ map: walnutTex, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  const brass = new THREE.MeshStandardMaterial({ color: '#b48a4a', metalness: 1, roughness: 0.28 });
  const plasterTex = tiled(canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#cdbfa8'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3200; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,248,235' : '110,90,62'},${rnd() * 0.05})`; const r = 3 + rnd() * 30; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, r, r * (0.3 + rnd() * 0.7), rnd() * 3, 0, TAU); g.fill(); }
  }), 5, 3);
  const plaster = new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.96 });

  /* ---------- the back wall: plaster over a walnut wainscot ---------- */
  const WZ = -135;
  mesh(new THREE.PlaneGeometry(1600, 420), plaster, 0, 210, WZ);
  const panelTex = tiled(grain('#4e3220', '26,12,4', 512, 256, 90), 1, 1);
  const panel = new THREE.MeshPhysicalMaterial({ map: panelTex, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4 });
  mesh(new THREE.BoxGeometry(1600, 92, 2), panel, 0, 46, WZ + 1);
  for (let x = -760; x <= 760; x += 76) { mesh(new THREE.BoxGeometry(60, 64, 1), new THREE.MeshPhysicalMaterial({ map: panelTex, roughness: 0.45, clearcoat: 0.3, color: '#e9dccb' }), x + 38, 47, WZ + 2.4); }
  mesh(new THREE.BoxGeometry(1600, 4, 5), walnut, 0, 93, WZ + 2.5); // chair rail
  mesh(new THREE.BoxGeometry(1600, 12, 3), walnut, 0, 6, WZ + 2.5); // skirting
  mesh(new THREE.BoxGeometry(1600, 10, 8), new THREE.MeshStandardMaterial({ color: '#efe6d6', roughness: 0.8 }), 0, 375, WZ + 4); // cornice
  /* side walls, so reflections and bounce light feel enclosed */
  mesh(new THREE.PlaneGeometry(700, 420), plaster, -420, 210, 200, { ry: Math.PI / 2 });
  mesh(new THREE.PlaneGeometry(700, 420), plaster, 420, 210, 200, { ry: -Math.PI / 2 });
  mesh(new THREE.PlaneGeometry(900, 700), new THREE.MeshStandardMaterial({ color: '#efe6d6', roughness: 1 }), 0, 380, 200, { rx: Math.PI / 2 });

  /* ---------- floor: oak chevron parquet with a wool rug ---------- */
  const parquet = tiled(canvasTex(1024, 1024, (g, w, h) => {
    const cols = 8, W = w / cols, H = W * 0.36;
    g.fillStyle = '#6b4a2c'; g.fillRect(0, 0, w, h);
    for (let c = 0; c < cols; c++) for (let r = -2; r < h / H + 2; r++) {
      const x0 = c * W, x1 = x0 + W, d = c % 2 ? W * 0.5 : -W * 0.5, y = r * H, tone = 120 + rnd() * 40;
      g.fillStyle = `rgb(${tone + 46},${tone + 14},${tone - 30})`;
      g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y + d); g.lineTo(x1, y + d + H - 1.5); g.lineTo(x0, y + H - 1.5); g.closePath(); g.fill();
      g.save(); g.clip(); for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(70,40,15,${0.06 + rnd() * 0.08})`; g.lineWidth = 0.8 + rnd(); const yy = y + rnd() * H; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy + d); g.stroke(); } g.restore();
    }
  }), 3, 3);
  const floor = mesh(new THREE.PlaneGeometry(900, 700), new THREE.MeshPhysicalMaterial({ map: parquet, roughness: 0.34, clearcoat: 0.5, clearcoatRoughness: 0.22 }), 0, 0, 200, { rx: -Math.PI / 2 });
  floor.receiveShadow = true;
  const rugTex = canvasTex(1536, 1024, (g, w, h) => { // a hand-knotted wool rug: small repeating motifs, a medallion, layered borders
    const RED = '#5a211d', NAVY = '#1e2638', IVORY = '#c9b58f', GOLD = '#8f6f3c', RUST = '#7a3427', TEAL = '#2e4a4a';
    g.fillStyle = RED; g.fillRect(0, 0, w, h);
    const flower = (x, y, r, c1, c2) => { g.fillStyle = c1; for (let k = 0; k < 8; k++) { const a = k * TAU / 8; g.beginPath(); g.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.42, r * 0.2, a, 0, TAU); g.fill(); } g.fillStyle = c2; g.beginPath(); g.arc(x, y, r * 0.28, 0, TAU); g.fill(); };
    const diamond = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - ry); g.lineTo(x + rx, y); g.lineTo(x, y + ry); g.lineTo(x - rx, y); g.closePath(); g.fill(); };
    // field: a lattice of small diamonds and flowers
    for (let y = 150; y < h - 120; y += 46) for (let x = 150 + ((y / 46) % 2) * 23; x < w - 120; x += 46) { if ((x + y) % 92 < 46) diamond(x, y, 9, 13, NAVY); else flower(x, y, 12, RUST, IVORY); }
    // medallion: many rings of motifs
    const cx = w / 2, cy = h / 2;
    const lozenge = (r, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, k = 1 + 0.08 * Math.cos(a * 8); g.lineTo(cx + Math.cos(a) * r * 1.55 * k, cy + Math.sin(a) * r * 0.95 * k); } g.fill(); };
    lozenge(250, IVORY); lozenge(240, NAVY); lozenge(200, RED);
    for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; flower(cx + Math.cos(a) * 300, cy + Math.sin(a) * 182, 15, GOLD, NAVY); }
    lozenge(150, TEAL); lozenge(138, IVORY); lozenge(118, RUST);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; diamond(cx + Math.cos(a) * 160, cy + Math.sin(a) * 98, 10, 14, IVORY); }
    lozenge(60, NAVY); flower(cx, cy, 40, GOLD, RED);
    // borders: outer guard, main band with a running motif, inner guard
    const frame = (m, t, c) => { g.fillStyle = c; g.fillRect(m, m, w - 2 * m, t); g.fillRect(m, h - m - t, w - 2 * m, t); g.fillRect(m, m, t, h - 2 * m); g.fillRect(w - m - t, m, t, h - 2 * m); };
    frame(20, 10, IVORY); frame(30, 70, NAVY);
    for (let x = 70; x < w - 50; x += 40) { flower(x, 65, 13, GOLD, RED); flower(x, h - 65, 13, GOLD, RED); }
    for (let y = 105; y < h - 80; y += 40) { flower(65, y, 13, GOLD, RED); flower(w - 65, y, 13, GOLD, RED); }
    frame(100, 8, IVORY); frame(108, 6, RUST);
    const id = g.getImageData(0, 0, w, h), d = id.data; // knots, wool and wear
    for (let i = 0; i < d.length; i += 4) { const px = (i / 4) % w, py = Math.floor(i / 4 / w), knot = ((px >> 1) + (py >> 1)) % 2 ? 6 : -6, n = (rnd() - 0.5) * 22 + knot, wear = 0.88 + 0.12 * Math.sin(px * 0.004 + py * 0.003); d[i] = d[i] * wear + n; d[i + 1] = d[i + 1] * wear + n; d[i + 2] = d[i + 2] * wear + n; }
    g.putImageData(id, 0, 0);
  });
  const pile = tiled(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 60 + rnd() * 140; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); } }, false), 8, 6);
  mesh(new THREE.BoxGeometry(250, 1.2, 170), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1, bumpMap: pile, bumpScale: 2.2, color: '#e6ddd0' }), 0, 0.6, 18);
  const fringe = new THREE.MeshStandardMaterial({ color: '#e7dcc4', roughness: 1 });
  for (const z of [18 - 85 - 3, 18 + 85 + 3]) mesh(new THREE.BoxGeometry(244, 0.4, 6), fringe, 0, 0.3, z);

  /* ---------- left: walnut shelves full of cloth ---------- */
  const SX0 = -285, SX1 = -52, SZ = WZ + 26, depth = 48, H = 300;
  const board = (w, h, d, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), walnut, x, y, z, { cast: false });
  board(SX1 - SX0, H, 2, (SX0 + SX1) / 2, H / 2, SZ - depth / 2); // back
  const bays = 3, bw = (SX1 - SX0) / bays, levels = [12, 66, 120, 174, 228, H - 3];
  for (let i = 0; i <= bays; i++) board(3.4, H, depth, SX0 + i * bw, H / 2, SZ);
  for (const y of levels) board(SX1 - SX0, 3, depth, (SX0 + SX1) / 2, y, SZ);
  board(SX1 - SX0 + 6, 12, depth + 4, (SX0 + SX1) / 2, 6, SZ); // plinth
  board(SX1 - SX0 + 10, 7, depth + 8, (SX0 + SX1) / 2, H + 2, SZ); // crown
  // folded cloth, stacked
  const SHADES = ['#f4f1ea', '#fbfaf6', '#efe6d2', '#e4d8c2', '#d9cdb8', '#cbc4b6', '#c8c9c6', '#d3dde6', '#c5cdbb', '#b9ab95', '#8c7a66', '#6a5444', '#5d5f48', '#2b3550', '#3f3d3b', '#17171a', '#1c2433', '#47303e'];
  const clothTex = tiled(canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) { g.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.06})`; g.fillRect(0, y, w, 1.4); } }), 1, 1);
  const fold = new THREE.MeshStandardMaterial({ map: clothTex, roughness: 0.92 });
  const slabs = [], rolls = [];
  for (let b = 0; b < bays; b++) for (let l = 0; l < levels.length - 2; l++) {
    const y0 = levels[l] + 1.5, room2 = levels[l + 1] - levels[l] - 5, x0 = SX0 + b * bw + 4;
    if (l === levels.length - 3 || (l === 1 && b === 1)) { // top shelf: rolls lying with their ends out
      for (let x = x0 + 8; x < x0 + bw - 10; x += 15.5) { const c = SHADES[Math.floor(rnd() * SHADES.length)]; rolls.push([x, y0 + 7, SZ - 2, c]); if (rnd() > 0.45) rolls.push([x + 7.5, y0 + 20.5, SZ - 2, SHADES[Math.floor(rnd() * SHADES.length)]]); }
      continue;
    }
    let x = x0 + 2;
    while (x < x0 + bw - 22) {
      const sw = 20 + rnd() * 10, base = SHADES[Math.floor(rnd() * (l < 2 ? SHADES.length : 10))], n = 5 + Math.floor(rnd() * (room2 / 4.2 - 5)); let y = y0;
      for (let k = 0; k < n; k++) { const th = 3.4 + rnd() * 1.4; slabs.push([x + sw / 2 + (rnd() - 0.5) * 1.6, y + th / 2, SZ - 3 + (rnd() - 0.5) * 2, sw - rnd() * 2, th, depth - 12 - rnd() * 4, rnd() > 0.78 ? SHADES[Math.floor(rnd() * SHADES.length)] : base]); y += th; }
      x += sw + 2.5 + rnd() * 3;
    }
  }
  const fs = new THREE.Shape(), fw = 12, fh = 2, fr = 1.6; fs.moveTo(-fw + fr, -fh); fs.lineTo(fw - fr, -fh); fs.quadraticCurveTo(fw, -fh, fw, -fh + fr); fs.lineTo(fw, fh - fr); fs.quadraticCurveTo(fw, fh, fw - fr, fh); fs.lineTo(-fw + fr, fh); fs.quadraticCurveTo(-fw, fh, -fw, fh - fr); fs.lineTo(-fw, -fh + fr); fs.quadraticCurveTo(-fw, -fh, -fw + fr, -fh);
  const box = new THREE.ExtrudeGeometry(fs, { depth: 1, bevelEnabled: false, curveSegments: 4 }); box.translate(0, 0, -0.5); box.scale(1 / 24, 1 / 4, 1);
  const slab = new THREE.InstancedMesh(box, fold, slabs.length), m4 = new THREE.Matrix4(), col = new THREE.Color();
  slabs.forEach(([x, y, z, w, h, d, c], i) => { m4.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (rnd() - 0.5) * 0.04, 0)), new THREE.Vector3(w, h, d)); slab.setMatrixAt(i, m4); slab.setColorAt(i, col.set(c)); });
  slab.receiveShadow = true; room.add(slab);
  const rollEnd = canvasTex(128, 128, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(0,0,0,0.16)'; for (let r = 6; r < 64; r += 3.2) { g.lineWidth = 1; g.beginPath(); g.arc(64, 64, r, 0, TAU); g.stroke(); } g.fillStyle = '#c9b89a'; g.beginPath(); g.arc(64, 64, 9, 0, TAU); g.fill(); g.fillStyle = '#5a4630'; g.beginPath(); g.arc(64, 64, 4, 0, TAU); g.fill(); });
  const rollMats = [new THREE.MeshStandardMaterial({ map: clothTex, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: rollEnd, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: rollEnd, roughness: 0.9 })];
  const roll = new THREE.InstancedMesh(new THREE.CylinderGeometry(7, 7, depth - 8, 24), rollMats, rolls.length);
  rolls.forEach(([x, y, z, c], i) => { m4.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), new THREE.Vector3(1, 1, 1)); roll.setMatrixAt(i, m4); roll.setColorAt(i, col.set(c)); });
  roll.receiveShadow = true; room.add(roll);

  /* ---------- right: a brass rail of finished pieces ---------- */
  const RX0 = 70, RX1 = 245, RY = 182, RZ = WZ + 38;
  for (const x of [RX0, RX1]) { mesh(new THREE.CylinderGeometry(1.3, 1.3, RY + 6, 16), brass, x, (RY + 6) / 2, RZ, { cast: true }); mesh(new THREE.CylinderGeometry(7, 8, 2, 24), brass, x, 1, RZ); }
  mesh(new THREE.CylinderGeometry(1.2, 1.2, RX1 - RX0, 16), brass, (RX0 + RX1) / 2, RY, RZ, { rz: Math.PI / 2, cast: true });
  const robe = (w, len, sleeve) => { // a flat robe outline, softened with a bevel
    const s = new THREE.Shape(), hw = w / 2, sh = -4;
    s.moveTo(-5, 0); s.quadraticCurveTo(0, -4, 5, 0); s.lineTo(hw, sh); s.lineTo(hw + 10, sh - sleeve * 0.95); s.lineTo(hw + 3, sh - sleeve); s.lineTo(hw - 2, sh - 22);
    s.lineTo(hw * 1.18, -len); s.lineTo(-hw * 1.18, -len); s.lineTo(-hw + 2, sh - 22); s.lineTo(-hw - 3, sh - sleeve); s.lineTo(-hw - 10, sh - sleeve * 0.95); s.lineTo(-hw, sh); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: true, bevelThickness: 1.4, bevelSize: 1.2, bevelSegments: 3, curveSegments: 10, steps: 1 }); g.translate(0, 0, -0.6);
    const tri = g.toNonIndexed(), pos = tri.attributes.position; // let the cloth fall in soft pleats, deeper toward the hem
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), t = Math.min(1, -y / len); pos.setZ(i, pos.getZ(i) + Math.sin(x * 0.32 + 1) * 3.2 * t + Math.sin(x * 0.11) * 2 * t); }
    tri.computeVertexNormals(); return tri;
  };
  const hanger = new THREE.MeshStandardMaterial({ color: '#7a5434', roughness: 0.5 });
  [['#f6f3ec', 46, 140, 55], ['#d9cdb8', 46, 140, 55], ['#2b3550', 46, 138, 55], ['#17171a', 52, 150, 52], ['#6a5444', 46, 140, 55], ['#efe6d2', 46, 140, 55], ['#47303e', 52, 150, 52]].forEach(([c, w, len, sl], i) => {
    const x = RX0 + 16 + i * ((RX1 - RX0 - 32) / 6), ry = -1.28 + (rnd() - 0.5) * 0.12, y = RY - 6;
    const piece = mesh(robe(w, Math.min(len, y - 8), sl), new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, map: clothTex }), x, y, RZ, { ry, cast: true });
    
    mesh(new THREE.TorusGeometry(w / 2 - 2, 0.9, 6, 24, Math.PI * 0.8), hanger, x, y - 13, RZ, { ry, rz: Math.PI * 0.1, cast: false });
    mesh(new THREE.TorusGeometry(2.4, 0.3, 6, 16, Math.PI * 1.3), brass, x, RY + 0.6, RZ, { ry, cast: false });
  });

  /* ---------- a carved screen window off to the left, and the light it throws ---------- */
  const lattice = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#000000';
    const n = 8, s = w / n;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const x = i * s, y = j * s; g.save(); g.translate(x, y);
      g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + TAU / 16, r = k % 2 ? s * 0.2 : s * 0.42; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); // star
      g.restore();
      g.fillRect(x + s * 0.47, y, s * 0.06, s); g.fillRect(x, y + s * 0.47, s, s * 0.06); // the frame between stars
    }
    g.globalCompositeOperation = 'destination-over';
  });
  const sun = new THREE.SpotLight('#ffd6a0', 2.7, 0, 0.3, 0.45, 0);
  sun.position.set(-520, 330, 160); sun.target.position.set(150, 140, WZ); sun.map = lattice;
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 1; sun.shadow.camera.near = 200; sun.shadow.camera.far = 1200;
  scene.add(sun, sun.target);

  /* ---------- two brass pendants ---------- */
  const shadeGeo = new THREE.LatheGeometry([[0.5, 0], [3, 0.4], [10, 5], [16, 13], [18, 17], [18.4, 17.4]].map(([x, y]) => new THREE.Vector2(x, -y)), 40);
  const inside = new THREE.MeshStandardMaterial({ color: '#fff3dc', emissive: '#ffcf8a', emissiveIntensity: 1.4, side: THREE.BackSide, roughness: 0.6 });
  const bulbMat = new THREE.MeshStandardMaterial({ color: '#fff4dc', emissive: '#ffe2b0', emissiveIntensity: 3 });
  for (const [x, z] of [[-128, -24], [150, -30]]) {
    const yb = 232;
    mesh(new THREE.CylinderGeometry(0.35, 0.35, 380 - yb, 6), new THREE.MeshStandardMaterial({ color: '#1c1712', roughness: 0.6 }), x, (380 + yb) / 2, z, { receive: false });
    mesh(shadeGeo, brass, x, yb, z, { receive: false }); mesh(shadeGeo, inside, x, yb - 0.05, z, { receive: false });
    mesh(new THREE.SphereGeometry(4.2, 20, 14), bulbMat, x, yb - 13, z, { receive: false });
    const lamp = new THREE.PointLight('#ffc98a', 2.4, 520, 0); lamp.position.set(x, yb - 16, z); scene.add(lamp);
  }

  /* ---------- light on the form, and the room's warm bounce ---------- */
  const key = new THREE.SpotLight('#fff0dc', 3.1, 0, 0.36, 0.75, 0);
  key.position.set(-160, 360, 330); key.target.position.set(0, 95, 0);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0012; key.shadow.normalBias = 1.2; key.shadow.camera.near = 200; key.shadow.camera.far = 900;
  scene.add(key, key.target);
  const rim = new THREE.SpotLight('#ffe7c4', 2.2, 0, 0.32, 0.8, 0); rim.position.set(260, 300, -90); rim.target.position.set(0, 110, 0); scene.add(rim, rim.target);
  const front = new THREE.DirectionalLight('#f2ead8', 0.5); front.position.set(80, 120, 500); scene.add(front);
  scene.add(new THREE.HemisphereLight('#f4e6cf', '#4a3420', 0.3));

  /* reflections: the same room, simplified, lit warm */
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.BoxGeometry(100, 60, 100), new THREE.MeshBasicMaterial({ color: '#6d5a45', side: THREE.BackSide })));
  const glow = (x, y, z, w, h, c, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; env.add(m); };
  glow(-49, 8, 10, 30, 24, '#fff1d8', Math.PI / 2); glow(0, 29, 0, 60, 40, '#cbbba2'); glow(-14, 22, -8, 6, 6, '#ffe0b0'); glow(16, 22, -8, 6, 6, '#ffe0b0'); glow(0, 6, 49, 70, 30, '#a8957a');
  const floorGlow = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.MeshBasicMaterial({ color: '#5a3d24' })); floorGlow.rotation.x = -Math.PI / 2; floorGlow.position.y = -29; env.add(floorGlow);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(env, 0.04).texture;
  scene.environmentIntensity = 0.5;

  return { room };
}
