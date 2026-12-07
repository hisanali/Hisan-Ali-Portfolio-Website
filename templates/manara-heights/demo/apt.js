// Manara Heights: apartment 602, furnished and lit in code. Local space: x across the facade, z out toward the view (the glass is z = 0).
import { THREE, rbox, Batch, ctex, glow, glowTex, grey1px, rng, lathe, tube, clamp, lerp } from '/templates/manara-heights/demo/kit.js';

const FIN = {
  sand: { floor: 'sand', rough: 0.44, fronts: 0xe6ddcc, counter: 0xf1ede5, fabric: 0xc9bba3, accent: 0x1f6d69, wood: 0xb58a5c, rug: 0xece4d6, head: 0xbfae93 },
  stone: { floor: 'stone', rough: 0.3, fronts: 0x3b4046, counter: 0xdedfe0, fabric: 0x8d9399, accent: 0xd2b27e, wood: 0x8b8377, rug: 0xdcdcda, head: 0x6e757c },
  walnut: { floor: 'walnut', rough: 0.36, fronts: 0x6b4a33, counter: 0xece5d8, fabric: 0x2a5a5e, accent: 0xcf9d55, wood: 0x60412a, rug: 0xd9cab1, head: 0x3a4a4c },
};

function floorTex(kind) {
  return ctex(1024, 1024, (x, w) => {
    const r = rng(kind.length * 977 + 5);
    if (kind === 'stone') {
      x.fillStyle = '#b3b4b5'; x.fillRect(0, 0, w, w);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = 168 + Math.round(r() * 16); x.fillStyle = `rgb(${v},${v + 1},${v + 3})`; x.fillRect(i * 512 + 2, j * 512 + 2, 508, 508); }
      for (let i = 0; i < 60; i++) { x.strokeStyle = `rgba(${r() < 0.5 ? '255,255,255' : '90,95,100'},${0.04 + r() * 0.07})`; x.lineWidth = 0.6 + r() * 2.4; x.beginPath(); const sx = r() * w, sy = r() * w; x.moveTo(sx, sy); x.bezierCurveTo(sx + (r() - 0.5) * 400, sy + (r() - 0.5) * 300, sx + (r() - 0.5) * 500, sy + (r() - 0.5) * 400, sx + (r() - 0.5) * 700, sy + (r() - 0.5) * 500); x.stroke(); }
      x.fillStyle = '#8e9092'; x.fillRect(0, 0, w, 2); x.fillRect(0, 510, w, 3); x.fillRect(0, 0, 2, w); x.fillRect(510, 0, 3, w); x.fillRect(0, w - 1, w, 1); x.fillRect(w - 1, 0, 1, w);
      return;
    }
    const cols = kind === 'sand' ? ['#b99f7e', '#b2977a', '#bfa687', '#b59b7b', '#ad9374'] : ['#6b4a31', '#63432c', '#72503a', '#674730', '#5e3f29'];
    const rows = kind === 'sand' ? 8 : 10, rh = w / rows;
    for (let j = 0; j < rows; j++) {
      let x0 = -r() * 420;
      while (x0 < w) {
        const len = 300 + r() * 380, c = cols[Math.floor(r() * cols.length)];
        for (const off of [0, -w]) {
          x.fillStyle = c; x.fillRect(x0 + off, j * rh, len, rh);
          for (let k = 0; k < 9; k++) { x.fillStyle = `rgba(${kind === 'sand' ? '90,60,30' : '20,10,5'},${0.03 + r() * 0.06})`; x.fillRect(x0 + off + r() * len * 0.3, j * rh + r() * rh, len * (0.3 + r() * 0.6), 1 + r() * 1.5); }
          x.fillStyle = 'rgba(30,18,8,.32)'; x.fillRect(x0 + off, j * rh, 1.5, rh);
        }
        x0 += len;
      }
      x.fillStyle = 'rgba(30,18,8,.3)'; x.fillRect(0, j * rh, w, 1.5);
    }
  }, { repeat: [1, 1] });
}

export function buildApartment(ctx) {
  const { scene, envInt, origin, uDay } = ctx;
  const group = new THREE.Group(); group.position.set(...origin); group.name = 'apartment'; scene.add(group);
  const rig = new THREE.Group(); rig.position.set(...origin); scene.add(rig);
  const R = rng(602);
  const ao = grey1px(84), intMats = [];
  const im = (o) => { const m = new THREE.MeshStandardMaterial(o); m.envMap = envInt; m.envMapIntensity = 0.5; m.aoMap = ao; intMats.push(m); return m; };
  const noise = ctex(128, 128, (x, w) => { const d = x.createImageData(w, w); for (let i = 0; i < d.data.length; i += 4) { const v = 110 + Math.random() * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); }, { repeat: [1, 1], srgb: false });
  const grain = ctex(256, 256, (x, w) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, w); for (let i = 0; i < 150; i++) { x.fillStyle = `rgba(60,35,15,${0.03 + Math.random() * 0.08})`; x.fillRect(0, Math.random() * w, w, 1 + Math.random() * 2); } }, { repeat: [1, 1] });

  /* ---------- materials ---------- */
  const mPaint = im({ color: 0xe9e3d8, roughness: 0.92 });
  const mCeil = im({ color: 0xf1ede6, roughness: 0.95 });
  const mAccentWall = im({ color: 0x2f4a4f, roughness: 0.9 });
  const floors = { sand: floorTex('sand'), stone: floorTex('stone'), walnut: floorTex('walnut') };
  const mFloor = im({ map: floors.sand, roughness: 0.44, metalness: 0 }); mFloor.userData.noCast = true;
  const tileTex = ctex(512, 512, (x, w) => { x.fillStyle = '#d8d2c8'; x.fillRect(0, 0, w, w); const r = rng(9); for (let i = 0; i < 14; i++) { x.strokeStyle = `rgba(255,255,255,${0.03 + r() * 0.05})`; x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(r() * w, r() * w); x.bezierCurveTo(r() * w, r() * w, r() * w, r() * w, r() * w, r() * w); x.stroke(); } x.fillStyle = '#b9b2a7'; x.fillRect(0, 0, w, 3); x.fillRect(0, 0, 3, w); x.fillRect(254, 0, 3, w); }, { repeat: [1, 1] });
  const mTile = im({ map: tileTex, roughness: 0.28, color: 0xf2eee8 }); mTile.userData.noCast = true;
  const mTileDark = im({ map: tileTex, roughness: 0.3, color: 0x8f8a82 });
  const mFab = im({ color: FIN.sand.fabric, roughness: 0.96, bumpMap: noise, bumpScale: 0.35 });
  const mAccent = im({ color: FIN.sand.accent, roughness: 0.92, bumpMap: noise, bumpScale: 0.35 });
  const mHead = im({ color: FIN.sand.head, roughness: 0.95, bumpMap: noise, bumpScale: 0.3 });
  const mLinen = im({ color: 0xf3efe8, roughness: 0.95, bumpMap: noise, bumpScale: 0.6 });
  const mLinen2 = im({ color: 0xe6dfd3, roughness: 0.95, bumpMap: noise, bumpScale: 0.6 });
  const mWood = im({ color: FIN.sand.wood, roughness: 0.55, map: grain });
  const mFront = im({ color: FIN.sand.fronts, roughness: 0.5 });
  const mCounter = im({ color: FIN.sand.counter, roughness: 0.22 });
  const mMatte = im({ color: 0x17181b, roughness: 0.7 });
  const mBlack = im({ color: 0x050608, roughness: 0.06, metalness: 0.4 });
  const mBrass = im({ color: 0xb08a4e, roughness: 0.28, metalness: 0.95, side: THREE.DoubleSide });
  const mSteel = im({ color: 0x2c2e31, roughness: 0.35, metalness: 0.85 });
  const mCeramic = im({ color: 0xf5f3ef, roughness: 0.18 });
  const mLeaf = im({ color: 0x3f6a45, roughness: 0.6, side: THREE.DoubleSide });
  const mPot = im({ color: 0xd9d0c2, roughness: 0.8 });
  const mTerr = im({ color: 0xa8623a, roughness: 0.8 });
  const mRugTex = ctex(512, 512, (x, w) => {
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, w); const r = rng(31);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(120,100,70,${r() * 0.07})`; x.fillRect(r() * w, r() * w, 2 + r() * 5, 2); }
    x.strokeStyle = 'rgba(60,90,90,.35)'; x.lineWidth = 3; x.strokeRect(26, 26, w - 52, w - 52); x.lineWidth = 1.5; x.strokeRect(40, 40, w - 80, w - 80);
    x.strokeStyle = 'rgba(150,110,60,.2)'; x.lineWidth = 4; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(90 + i * 84, w + 60 - i * 12, 300 + i * 22, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
  });
  const mRug = im({ color: FIN.sand.rug, roughness: 1, map: mRugTex, bumpMap: noise, bumpScale: 0.8 }); mRug.userData.noCast = true;
  const mCurtain = im({ color: 0xece6da, roughness: 1, side: THREE.DoubleSide, emissive: 0xfff0d8, emissiveIntensity: 0 });
  const mFacade = new THREE.MeshStandardMaterial({ color: 0x4b433c, roughness: 0.9 });
  const mFrame = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.45, metalness: 0.6 });
  const mGlass = new THREE.MeshStandardMaterial({ color: 0xdff1f4, roughness: 0.02, transparent: true, opacity: 0.085, envMap: envInt, envMapIntensity: 0.55, depthWrite: false, side: THREE.DoubleSide });
  const mShower = new THREE.MeshStandardMaterial({ color: 0xbfe6e0, roughness: 0.03, transparent: true, opacity: 0.24, envMap: envInt, envMapIntensity: 1.2, depthWrite: false, side: THREE.DoubleSide });
  const mMirror = im({ color: 0xeef4f5, roughness: 0.03, metalness: 1 }); mMirror.envMapIntensity = 1.6;
  // outdoor pieces take the real sky light
  const mDeck = new THREE.MeshStandardMaterial({ color: 0x9a8468, roughness: 0.7, map: ctex(256, 256, (x, w) => { x.fillStyle = '#d6c7b0'; x.fillRect(0, 0, w, w); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#c9b89e' : '#d9ccb6'; x.fillRect(0, i * 32, w, 30); x.fillStyle = 'rgba(40,25,10,.45)'; x.fillRect(0, i * 32 + 30, w, 2); } }, { repeat: [6, 1] }) });
  const mOut = new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: 0.95 });
  const mTeak = new THREE.MeshStandardMaterial({ color: 0x8a6a47, roughness: 0.6 });
  const mPlanter = new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.7 });
  const mBush = new THREE.MeshStandardMaterial({ color: 0x3c5f3f, roughness: 1 });

  /* ---------- rooms, their lights and glowing parts ---------- */
  const rooms = {}; ['living', 'kitchen', 'bedroom', 'bath', 'balcony'].forEach((k) => { rooms[k] = { lights: [], em: [], glows: [], lvl: 1, tgt: 1 }; });
  const emit = (room, hex, k, map) => { const m = new THREE.MeshBasicMaterial(map ? { map, side: THREE.DoubleSide } : undefined); m.userData = { noCast: true, noReceive: true }; rooms[room].em.push([m, new THREE.Color(hex).multiplyScalar(k)]); return m; };
  const halo = (room, hex, size, op, x, y, z) => { const s = glow(hex, size, op); s.position.set(x, y, z); group.add(s); rooms[room].glows.push(s); return s; };
  const wash = (room, hex, w, h, k, pos, ry, tex) => {
    const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    rooms[room].em.push([m, new THREE.Color(hex).multiplyScalar(k)]);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(...pos); p.rotation.y = ry; p.renderOrder = 4; group.add(p); return p;
  };
  const gradUp = ctex(8, 128, (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#777'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const gradDown = ctex(8, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff'); g.addColorStop(0.4, '#666'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const shadeTex = ctex(8, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8a7a66'); g.addColorStop(0.3, '#e9dcc8'); g.addColorStop(0.62, '#ffffff'); g.addColorStop(1, '#a89880'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const WARM = 0xffcf96;
  const eLiving = emit('living', WARM, 2.6), eLivShade = emit('living', 0xffd9a6, 2.0, shadeTex), eKitchen = emit('kitchen', WARM, 3.0), eBed = emit('bedroom', WARM, 2.4), eBedShade = emit('bedroom', 0xffd9a6, 1.9, shadeTex), eBath = emit('bath', 0xffe2bd, 2.8), eBalc = emit('balcony', WARM, 2.6);
  const spot = (room, x, y, z, I, angle, size) => {
    const l = new THREE.SpotLight(0xffd3a0, I, 10, angle, 0.9, 1.7); l.position.set(x, y, z); l.target.position.set(x, 0, z);
    l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.camera.near = 0.2; l.shadow.camera.far = 10; l.shadow.bias = -0.0008; l.shadow.normalBias = 0.025; l.shadow.radius = 5;
    rig.add(l, l.target); rooms[room].lights.push([l, I]); return l;
  };
  const point = (room, x, y, z, I, dist, hex = 0xffc98f) => { const l = new THREE.PointLight(hex, I, dist, 1.8); l.position.set(x, y, z); rig.add(l); rooms[room].lights.push([l, I]); return l; };
  const sz = ctx.phone ? 512 : 1024;
  spot('living', -0.4, 2.88, -2.5, 36, 1.16, sz);
  spot('kitchen', 0.2, 1.72, -6.0, 9, 1.26, sz);
  spot('bedroom', -5.4, 2.88, -2.3, 22, 1.12, sz);
  point('living', -3.1, 1.52, -0.66, 7, 5.5);
  point('kitchen', 0.6, 1.4, -8.55, 5, 4.5);
  point('bedroom', -6.8, 1.0, -2.15, 3.5, 4);
  point('bath', -5.1, 2.1, -6.3, 8, 5, 0xffdcb4);
  point('balcony', -1.4, 2.5, 0.9, 5, 6);

  const B = new Batch(), O = new Batch();
  const box = (w, h, d, mat, x, y, z, r = 0, k = 2) => B.add(r > 0 ? rbox(w, h, d, r, k) : new THREE.BoxGeometry(w, h, d), mat, [x, y, z]);
  const cyl = (r1, r2, h, mat, x, y, z, seg = 18) => B.add(new THREE.CylinderGeometry(r1, r2, h, seg), mat, [x, y, z]);
  const fplane = (w, d, mat, x, z, k = 1.6) => { const g = new THREE.PlaneGeometry(w, d); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (-p.getY(i) + z) / k, (p.getX(i) + x) / k); B.add(g, mat, [x, 0.004, z], [-Math.PI / 2, 0, 0]); };
  const wplane = (w, h, mat, x, y, z, ry) => { const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.2, uv.getY(i) * h / 2.4); B.add(g, mat, [x, y, z], [0, ry, 0]); };

  /* ---------- shell ---------- */
  fplane(7.2, 9.2, mFloor, 0, -4.6); fplane(3.54, 4.6, mFloor, -5.43, -2.3); fplane(3.54, 2.8, mTile, -5.43, -6.0, 1.2);
  box(10.92, 0.06, 9.3, mCeil, -1.8, 2.96, -4.62);
  // unseen, inside the slab: keeps the sun off through the "ceiling" of the balcony. Kept 2 cm inside every
  // face of the slab; flush faces fought the slab edge for the same pixels and flickered as the camera moved.
  box(10.86, 0.16, 1.56, mMatte, -1.8, 3.1, 0.78);
  box(0.12, 2.95, 10.4, mPaint, -7.26, 1.475, -5.2); box(0.12, 2.95, 9.2, mPaint, 3.66, 1.475, -4.6);
  box(7.4, 2.95, 0.12, mPaint, 0, 1.475, -9.26);
  [[-0.28, -3.6], [-4.45, -5.35], [-6.2, -9.2]].forEach(([a, b]) => box(0.12, 2.95, a - b, mPaint, -3.6, 1.475, (a + b) / 2));
  box(0.12, 0.85, 0.85, mPaint, -3.6, 2.525, -4.025); box(0.12, 0.85, 0.85, mPaint, -3.6, 2.525, -5.775);
  box(3.54, 2.95, 0.12, mPaint, -5.43, 1.475, -4.6); box(3.54, 2.95, 0.12, mPaint, -5.43, 1.475, -7.46);
  [[-7.26, -7.0], [-3.8, -3.4], [-0.2, 0.2], [3.4, 3.66]].forEach(([a, b]) => { box(b - a, 2.95, 0.14, mFacade, (a + b) / 2, 1.475, -0.07); box(b - a, 2.95, 0.14, mPaint, (a + b) / 2, 1.475, -0.21); });
  box(10.92, 0.2, 0.14, mFacade, -1.8, 2.85, -0.07); box(10.92, 0.2, 0.14, mPaint, -1.8, 2.85, -0.21);
  // door linings and thresholds for the two pocket doors, and the closed doors (second bedroom, entrance)
  [-4.025, -5.775].forEach((z) => {
    box(0.15, 2.1, 0.016, mWood, -3.6, 1.05, z + 0.417); box(0.15, 2.1, 0.016, mWood, -3.6, 1.05, z - 0.417); box(0.15, 0.016, 0.85, mWood, -3.6, 2.092, z); box(0.14, 0.012, 0.85, mSteel, -3.6, 0.006, z);
  });
  box(0.04, 2.1, 0.86, mFront, -3.53, 1.05, -8.4, 0.004, 1); cyl(0.012, 0.012, 0.14, mBrass, -3.49, 1.02, -8.08, 8);
  box(0.04, 2.1, 0.9, mFront, 3.59, 1.05, -5.8, 0.004, 1); cyl(0.012, 0.012, 0.14, mBrass, 3.55, 1.02, -5.45, 8);
  // recessed downlights
  const dl = (room, m, pts) => pts.forEach(([x, z]) => { B.add(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 16), m, [x, 2.927, z]); B.add(new THREE.TorusGeometry(0.058, 0.008, 6, 20), mCeil, [x, 2.929, z], [Math.PI / 2, 0, 0]); });
  dl('living', eLiving, [[-2.2, -1.4], [0.6, -1.4], [-2.2, -3.6], [0.6, -3.6], [2.4, -1.4], [2.4, -3.6]]);
  dl('kitchen', eKitchen, [[-2.2, -7.2], [2.2, -7.2], [2.8, -5.6]]);
  dl('bedroom', eBed, [[-5.4, -1.1], [-5.4, -3.3], [-4.3, -2.2]]);
  dl('bath', eBath, [[-5.0, -6.1], [-6.66, -6.2], [-4.3, -5.4]]);

  // soft contact shading where walls meet floor and ceiling, and skirting boards
  {
    const aoTex = ctex(8, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,1)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const mAO = new THREE.MeshBasicMaterial({ color: 0x1c120a, map: aoTex, transparent: true, opacity: 0.26, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    mAO.userData = { noCast: true, noReceive: true, order: 3 };
    const wallAO = (x0, z0, x1, z1, nx, nz, f = 'sfbt') => {
      const len = Math.hypot(x1 - x0, z1 - z0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = Math.atan2(nx, nz), has = (c) => f.includes(c);
      if (has('b')) B.add(new THREE.PlaneGeometry(len, 0.4), mAO, [mx + nx * 0.004, 0.2, mz + nz * 0.004], [0, ry, 0]);
      if (has('t')) {
        B.add(new THREE.PlaneGeometry(len, 0.5), mAO, [mx + nx * 0.004, 2.68, mz + nz * 0.004], [0, ry, Math.PI]);
        B.add(new THREE.PlaneGeometry(len, 0.55), mAO, [mx + nx * 0.275, 2.926, mz + nz * 0.275], [Math.PI / 2, ry, 0]);
      }
      if (has('f')) B.add(new THREE.PlaneGeometry(len, 0.5), mAO, [mx + nx * 0.25, 0.016, mz + nz * 0.25], [-Math.PI / 2, ry, Math.PI]);
      if (has('s')) B.add(new THREE.BoxGeometry(len, 0.07, 0.012), mCeil, [mx + nx * 0.006, 0.035, mz + nz * 0.006], [0, ry, 0]);
    };
    // the wall between living room and bedrooms: the foot of each piece, then one unbroken strip along the top
    [[-0.28, -3.6], [-4.45, -5.35], [-6.2, -9.2]].forEach(([a, b]) => wallAO(-3.54, a, -3.54, b, 1, 0, 'sfb'));
    wallAO(-3.54, -0.28, -3.54, -9.2, 1, 0, 't');
    wallAO(3.6, -0.28, 3.6, -9.2, -1, 0); wallAO(-3.54, -9.2, 3.6, -9.2, 0, 1, 't'); wallAO(-3.54, -0.28, 3.6, -0.28, 0, -1, 't');
    wallAO(-7.2, -0.28, -7.2, -4.54, 1, 0); wallAO(-3.66, -0.28, -3.66, -3.6, -1, 0, 'sfb'); wallAO(-3.66, -0.28, -3.66, -4.54, -1, 0, 't'); wallAO(-7.2, -4.54, -3.66, -4.54, 0, 1); wallAO(-7.2, -0.28, -3.66, -0.28, 0, -1, 't');
    wallAO(-7.19, -4.67, -7.19, -7.39, 1, 0, 'fbt'); wallAO(-7.2, -7.39, -3.66, -7.39, 0, 1, 'fbt'); wallAO(-7.2, -4.67, -3.66, -4.67, 0, -1, 'fbt'); wallAO(-3.67, -6.2, -3.67, -7.39, -1, 0, 'fb'); wallAO(-3.67, -4.67, -3.67, -7.39, -1, 0, 't');
  }

  /* ---------- glazing ---------- */
  const glassOf = (w, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.66), mGlass); m.position.set(x, 1.375, z); m.renderOrder = 8; return m; };
  const frameOf = (Bx, x0, x1, z) => {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    Bx.add(new THREE.BoxGeometry(w, 0.05, 0.06), mFrame, [cx, 0.025, z]); Bx.add(new THREE.BoxGeometry(w, 0.05, 0.06), mFrame, [cx, 2.725, z]);
    Bx.add(new THREE.BoxGeometry(0.05, 2.75, 0.06), mFrame, [x0 + 0.025, 1.375, z]); Bx.add(new THREE.BoxGeometry(0.05, 2.75, 0.06), mFrame, [x1 - 0.025, 1.375, z]);
  };
  const F = new Batch();
  [[-7.0, -5.4], [-5.4, -3.8], [-3.4, -1.8], [0.2, 1.8], [1.8, 3.4]].forEach(([a, b]) => { frameOf(F, a, b, -0.06); group.add(glassOf(b - a - 0.08, (a + b) / 2, -0.06)); });
  F.build(group);
  const door = new THREE.Group(); { const D = new Batch(); frameOf(D, -1.8, -0.2, -0.125); D.add(new THREE.BoxGeometry(0.02, 0.5, 0.03), mBrass, [-0.3, 1.1, -0.165]); D.build(door); door.add(glassOf(1.52, -1.0, -0.125)); } group.add(door);

  /* ---------- curtains ---------- */
  const curtains = [];
  const curtain = (anchor, width, dir, openScale) => {
    const g = new THREE.PlaneGeometry(width, 2.86, Math.round(width * 28), 1); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + width / 2; p.setX(i, x * dir); p.setZ(i, 0.05 * Math.sin(x * 28.6) + 0.018 * Math.sin(x * 71 + 1)); }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mCurtain); m.position.set(anchor, 1.45, -0.42); m.castShadow = true; m.receiveShadow = true; group.add(m);
    curtains.push({ m, open: openScale }); return m;
  };
  curtain(-3.5, 3.5, 1, 0.15); curtain(3.52, 3.52, -1, 0.15); curtain(-7.16, 1.78, 1, 0.2); curtain(-3.7, 1.72, -1, 0.2);
  box(7.1, 0.03, 0.08, mCeil, 0, 2.93, -0.42); box(3.5, 0.03, 0.08, mCeil, -5.43, 2.93, -0.42);

  /* ---------- living room ---------- */
  const leaf = new THREE.SphereGeometry(1, 14, 8);
  const plant = (Bx, x, z, h, n, seed, pot = mPot, lf = mLeaf, s = 1) => {
    const r = rng(seed);
    Bx.add(lathe([[0, 0], [0.16 * s, 0], [0.22 * s, 0.4 * s], [0.2 * s, 0.42 * s], [0.18 * s, 0.38 * s], [0, 0.38 * s]], 18), pot, [x, 0, z]);
    Bx.add(new THREE.CylinderGeometry(0.014, 0.02, h, 6), mSteel, [x, 0.4 * s + h / 2, z]);
    for (let i = 0; i < n; i++) { const a = i * 2.4 + r(), yy = 0.4 * s + h * (0.3 + 0.75 * (i / n)), rad = (0.14 + r() * 0.2) * (1.15 - i / n * 0.5); Bx.add(leaf, lf, [x + Math.cos(a) * rad, yy, z + Math.sin(a) * rad], [0.5 + r() * 0.5, -a, 0.3], [0.1 + r() * 0.05, 0.012, 0.19 + r() * 0.08]); }
  };
  // sofa, facing the media wall
  B.push([-3.0, 0, -2.15], Math.PI / 2);
  [[-1.15, 0.38], [1.15, 0.38], [-1.15, -0.38], [1.15, -0.38]].forEach(([x, z]) => cyl(0.02, 0.016, 0.13, mSteel, x, 0.065, z, 8));
  box(2.5, 0.2, 0.96, mFab, 0, 0.22, 0, 0.05); box(2.5, 0.52, 0.2, mFab, 0, 0.6, -0.38, 0.08, 3);
  box(0.2, 0.42, 0.96, mFab, -1.15, 0.5, 0, 0.08, 3); box(0.2, 0.42, 0.96, mFab, 1.15, 0.5, 0, 0.08, 3);
  [-0.525, 0.525].forEach((x) => { box(1.03, 0.18, 0.74, mFab, x, 0.4, 0.09, 0.07, 3); B.add(rbox(1.0, 0.44, 0.2, 0.09, 3), mFab, [x, 0.7, -0.2], [-0.2, 0, 0]); });
  B.add(rbox(0.44, 0.44, 0.14, 0.065, 3), mAccent, [-0.8, 0.68, 0.0], [-0.32, 0.3, 0.06]);
  B.add(rbox(0.4, 0.4, 0.13, 0.06, 3), mLinen2, [-0.42, 0.66, 0.04], [-0.3, -0.15, -0.05]);
  B.add(rbox(0.5, 0.3, 0.13, 0.06, 3), mAccent, [0.82, 0.62, 0.05], [-0.36, -0.25, 0]);
  B.add(rbox(0.9, 0.03, 0.62, 0.012, 1), mLinen2, [0.62, 0.505, 0.14], [0, 0.12, 0]);
  B.pop();
  B.add(new THREE.BoxGeometry(2.9, 0.016, 2.9), mRug, [-1.45, 0.013, -2.2]);
  // coffee tables
  cyl(0.5, 0.5, 0.035, mCounter, -1.35, 0.375, -2.3, 40); cyl(0.47, 0.47, 0.02, mSteel, -1.35, 0.35, -2.3, 40);
  for (let i = 0; i < 3; i++) cyl(0.014, 0.014, 0.35, mSteel, -1.35 + Math.cos(i * 2.094) * 0.36, 0.175, -2.3 + Math.sin(i * 2.094) * 0.36, 8);
  cyl(0.3, 0.3, 0.03, mWood, -0.72, 0.29, -2.9, 32); for (let i = 0; i < 3; i++) cyl(0.012, 0.012, 0.28, mSteel, -0.72 + Math.cos(i * 2.094 + 1) * 0.21, 0.14, -2.9 + Math.sin(i * 2.094 + 1) * 0.21, 8);
  B.add(rbox(0.3, 0.035, 0.22, 0.006, 1), mAccent, [-1.5, 0.41, -2.42], [0, 0.3, 0]); B.add(rbox(0.26, 0.03, 0.19, 0.006, 1), mLinen, [-1.5, 0.443, -2.42], [0, 0.5, 0]);
  B.add(lathe([[0, 0], [0.06, 0], [0.13, 0.06], [0.135, 0.075], [0.12, 0.07], [0.055, 0.015], [0, 0.015]], 24), mBrass, [-1.16, 0.393, -2.14]);
  B.add(lathe([[0, 0], [0.05, 0], [0.07, 0.1], [0.035, 0.2], [0.03, 0.24], [0, 0.24]], 18), mTerr, [-0.72, 0.305, -2.9]);
  // floor lamp
  cyl(0.15, 0.16, 0.025, mSteel, -3.12, 0.0125, -0.66, 24); cyl(0.011, 0.011, 1.42, mBrass, -3.12, 0.73, -0.66, 8);
  B.add(new THREE.CylinderGeometry(0.19, 0.23, 0.3, 28, 1, true), eLivShade, [-3.12, 1.52, -0.66]);
  halo('living', 0xffc98a, 1.5, 0.55, -3.12, 1.52, -0.66);
  // art above the sofa
  const art1 = ctex(512, 320, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#16284f'); g.addColorStop(0.5, '#3f5f95'); g.addColorStop(0.72, '#e9a877'); g.addColorStop(1, '#f1d2a4'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#f6e7c8'; x.beginPath(); x.arc(360, 120, 34, 0, 7); x.fill();
    [['#274f57', 200, 60], ['#b6703f', 236, 40], ['#d9b98a', 268, 30], ['#1f3c44', 296, 22]].forEach(([c, y, a], i) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); x.lineTo(0, y); for (let px = 0; px <= w; px += 16) x.lineTo(px, y + Math.sin(px * 0.011 + i * 1.7) * a * 0.5 + Math.sin(px * 0.027 + i) * a * 0.2); x.lineTo(w, h); x.fill(); });
  });
  box(0.03, 1.04, 1.64, mSteel, -3.525, 1.62, -2.15, 0.006, 1);
  B.add(new THREE.PlaneGeometry(1.56, 0.96), im({ map: art1, roughness: 0.9 }), [-3.505, 1.62, -2.15], [0, Math.PI / 2, 0]);
  // media wall: timber slats, screen, floating console
  B.push([3.6, 0, -2.4], -Math.PI / 2);
  box(3.2, 2.7, 0.03, mMatte, 0, 1.36, 0.02);
  for (let i = 0; i < 40; i++) box(0.04, 2.7, 0.03, mWood, -1.56 + i * 0.08, 1.36, 0.05);
  box(1.72, 0.97, 0.035, mBlack, 0, 1.42, 0.105, 0.012, 1);
  box(2.7, 0.34, 0.44, mFront, 0, 0.44, 0.25, 0.012, 1); box(2.74, 0.028, 0.46, mCounter, 0, 0.625, 0.25, 0.006, 1);
  box(2.6, 0.012, 0.02, eLiving, 0, 0.262, 0.42);
  [-0.675, 0, 0.675].forEach((x) => box(0.004, 0.3, 0.004, mMatte, x, 0.44, 0.472));
  B.add(lathe([[0, 0], [0.06, 0], [0.1, 0.12], [0.05, 0.3], [0.035, 0.36], [0.045, 0.38], [0, 0.38]], 20), mCeramic, [-1.0, 0.64, 0.25]);
  B.add(new THREE.SphereGeometry(0.09, 20, 14), mBrass, [-0.72, 0.73, 0.28]);
  [[0.9, 0.3, '#'], [0.93, 0.26, '#']].forEach(([x, w2], i) => B.add(rbox(w2, 0.035, 0.21, 0.005, 1), i ? mAccent : mLinen, [x, 0.657 + i * 0.036, 0.25], [0, i * 0.3, 0]));
  B.pop();
  wash('living', 0xffb873, 3.1, 2.0, 0.55, [3.5, 1.42, -2.4], -Math.PI / 2, glowTex());
  // open shelves by the entrance
  B.push([3.6, 0, -4.6], -Math.PI / 2);
  box(0.9, 2.3, 0.02, mAccentWall, 0, 1.15, 0.012); box(0.03, 2.3, 0.32, mWood, -0.435, 1.15, 0.16); box(0.03, 2.3, 0.32, mWood, 0.435, 1.15, 0.16);
  const bookC = [im({ color: 0x244a50, roughness: 0.8 }), im({ color: 0xd8c8a8, roughness: 0.8 }), im({ color: 0x9c4f2c, roughness: 0.8 }), im({ color: 0x1c2740, roughness: 0.8 })];
  [0.015, 0.47, 0.93, 1.39, 1.85, 2.285].forEach((y, i) => {
    box(0.84, 0.03, 0.3, mWood, 0, y, 0.17);
    if (i > 0 && i < 5) box(0.78, 0.008, 0.012, eLiving, 0, y + 0.44, 0.03);
    if (i === 1 || i === 3) { let x = -0.36; while (x < 0.1) { const w2 = 0.028 + R() * 0.03, hh = 0.22 + R() * 0.12; box(w2, hh, 0.19, bookC[Math.floor(R() * 4)], x + w2 / 2, y + 0.015 + hh / 2, 0.15); x += w2 + 0.003; } B.add(lathe([[0, 0], [0.05, 0], [0.075, 0.08], [0.03, 0.2], [0, 0.2]], 16), i === 1 ? mTerr : mCeramic, [0.26, y + 0.015, 0.16]); }
    if (i === 2) { B.add(rbox(0.3, 0.03, 0.2, 0.005, 1), bookC[1], [-0.18, y + 0.03, 0.16]); B.add(rbox(0.27, 0.03, 0.19, 0.005, 1), bookC[0], [-0.18, y + 0.06, 0.16], [0, 0.2, 0]); B.add(new THREE.SphereGeometry(0.075, 18, 12), mBrass, [0.2, y + 0.09, 0.16]); }
    if (i === 4) { B.add(new THREE.BoxGeometry(0.3, 0.24, 0.02), mSteel, [-0.15, y + 0.135, 0.1], [-0.12, 0, 0]); B.add(lathe([[0, 0], [0.06, 0], [0.085, 0.1], [0.07, 0.16], [0, 0.16]], 16), mPot, [0.22, y + 0.015, 0.16]); }
  });
  B.pop();
  plant(B, 3.05, -0.9, 1.25, 15, 4, mPot, mLeaf, 1.15);
  // smart home panel between the two doors
  const panelTex = ctex(128, 192, (x, w, h) => { x.fillStyle = '#06141a'; x.fillRect(0, 0, w, h); x.fillStyle = '#5ff0dc'; x.font = '600 44px sans-serif'; x.textAlign = 'center'; x.fillText('22°', w / 2, 74); x.fillStyle = '#ffc98a'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(30 + i * 34, 124, 9, 0, 7); x.fill(); } x.fillStyle = '#2a6f78'; x.fillRect(18, 152, w - 36, 8); x.fillStyle = '#5ff0dc'; x.fillRect(18, 152, (w - 36) * 0.6, 8); });
  box(0.014, 0.2, 0.135, mBlack, -3.533, 1.4, -4.9, 0.004, 1);
  B.add(new THREE.PlaneGeometry(0.115, 0.172), new THREE.MeshBasicMaterial({ map: panelTex, color: new THREE.Color(1.5, 1.5, 1.5) }), [-3.5255, 1.4, -4.9], [0, Math.PI / 2, 0]);

  /* ---------- kitchen ---------- */
  B.push([0.2, 0, -6.0]);
  box(2.3, 0.1, 0.7, mMatte, 0, 0.05, -0.05); box(2.4, 0.78, 0.8, mFront, 0, 0.49, -0.05, 0.006, 1);
  [-0.6, 0, 0.6].forEach((x) => box(0.005, 0.74, 0.004, mMatte, x, 0.49, -0.452)); box(2.4, 0.016, 0.004, mMatte, 0, 0.8, -0.452);
  box(2.56, 0.04, 1.04, mCounter, 0, 0.9, 0, 0.008, 1); box(0.04, 0.9, 1.04, mCounter, -1.26, 0.45, 0, 0.008, 1); box(0.04, 0.9, 1.04, mCounter, 1.26, 0.45, 0, 0.008, 1);
  box(2.3, 0.01, 0.02, eKitchen, 0, 0.874, 0.38);
  B.add(lathe([[0, 0], [0.07, 0], [0.17, 0.07], [0.18, 0.09], [0.165, 0.085], [0.065, 0.016], [0, 0.016]], 28), mWood, [-0.6, 0.92, 0.02]);
  [[0, 0, 0xe38a2e], [0.07, 0.03, 0xe6c44e], [-0.06, 0.05, 0xd9792a], [0.01, -0.07, 0xe9cf63]].forEach(([dx, dz, c], i) => B.add(new THREE.SphereGeometry(0.043, 14, 10), bookC[4 + i] || (bookC[4 + i] = im({ color: c, roughness: 0.55 })), [-0.6 + dx, 0.975 + (i === 0 ? 0.03 : 0), 0.02 + dz]));
  B.add(lathe([[0, 0], [0.045, 0], [0.06, 0.12], [0.03, 0.22], [0.035, 0.24], [0, 0.24]], 16), mCeramic, [0.72, 0.92, -0.12]);
  for (let i = 0; i < 5; i++) B.add(new THREE.CylinderGeometry(0.003, 0.003, 0.32, 4), mLeaf, [0.72 + (i - 2) * 0.02, 1.28, -0.12 + (i % 2) * 0.02], [0, 0, (i - 2) * 0.12]);
  for (let i = 0; i < 5; i++) B.add(leaf, mLeaf, [0.72 + (i - 2) * 0.055, 1.44 + (i % 2) * 0.04, -0.12 + (i % 2) * 0.02], [0, i, 0.4], [0.035, 0.008, 0.06]);
  B.pop();
  [-0.6, 0.2, 1.0].forEach((x) => {
    B.push([x, 0, -5.3]);
    B.add(lathe([[0, 0], [0.17, 0], [0.195, 0.02], [0.195, 0.045], [0.17, 0.065], [0, 0.065]], 26), mAccent, [0, 0.64, 0]);
    [[0.13, 0.13], [-0.13, 0.13], [0.13, -0.13], [-0.13, -0.13]].forEach(([a, b]) => B.add(new THREE.CylinderGeometry(0.011, 0.011, 0.66, 8), mSteel, [a * 1.08, 0.32, b * 1.08], [b * 0.6, 0, -a * 0.6]));
    B.add(new THREE.TorusGeometry(0.168, 0.008, 6, 28), mBrass, [0, 0.24, 0], [Math.PI / 2, 0, 0]);
    B.pop();
    cyl(0.004, 0.004, 0.98, mMatte, x, 2.46, -6.0, 6);
    B.add(lathe([[0.012, 0.2], [0.05, 0.19], [0.12, 0.12], [0.16, 0]], 28), mBrass, [x, 1.78, -6.0]);
    B.add(new THREE.CircleGeometry(0.15, 24), eKitchen, [x, 1.80, -6.0], [Math.PI / 2, 0, 0]);
    B.add(new THREE.SphereGeometry(0.04, 12, 8), eKitchen, [x, 1.79, -6.0]);
    halo('kitchen', 0xffc27a, 1.0, 0.5, x, 1.75, -6.0);
  });
  B.push([0, 0, -9.2]);
  box(7.2, 0.6, 0.62, mPaint, 0, 2.65, 0.31);
  box(1.2, 2.35, 0.57, mMatte, -3.0, 1.175, 0.285);
  box(0.594, 2.24, 0.02, mFront, -3.3, 1.22, 0.585, 0.003, 1); box(0.594, 0.9, 0.02, mFront, -2.7, 0.55, 0.585, 0.003, 1); box(0.594, 0.34, 0.02, mFront, -2.7, 2.17, 0.585, 0.003, 1);
  box(0.56, 0.46, 0.02, mBlack, -2.7, 1.27, 0.587, 0.008, 1); box(0.56, 0.4, 0.02, mBlack, -2.7, 1.76, 0.587, 0.008, 1);
  box(0.012, 0.9, 0.022, mBrass, -3.045, 1.3, 0.61); box(0.46, 0.012, 0.022, mBrass, -2.7, 1.525, 0.61); box(0.46, 0.012, 0.022, mBrass, -2.7, 1.985, 0.61);
  box(6.0, 0.78, 0.55, mMatte, 0.6, 0.49, 0.275); box(6.0, 0.1, 0.5, mMatte, 0.6, 0.05, 0.25);
  for (let i = 0; i < 10; i++) {
    const x = -2.1 + 0.6 * i;
    if (i === 4) { box(0.56, 0.5, 0.02, mBlack, x, 0.56, 0.572, 0.008, 1); box(0.594, 0.12, 0.02, mFront, x, 0.165, 0.57, 0.003, 1); box(0.46, 0.012, 0.022, mBrass, x, 0.835, 0.595); } else box(0.594, 0.776, 0.02, mFront, x, 0.49, 0.57, 0.003, 1);
    box(0.594, 0.846, 0.02, mFront, x, 1.925, 0.345, 0.003, 1);
  }
  box(6.0, 0.85, 0.33, mMatte, 0.6, 1.925, 0.165);
  box(6.02, 0.04, 0.63, mCounter, 0.6, 0.9, 0.315, 0.006, 1); box(6.0, 0.58, 0.02, mCounter, 0.6, 1.21, 0.012);
  box(5.9, 0.008, 0.02, eKitchen, 0.6, 1.494, 0.3); box(0.6, 0.03, 0.3, mSteel, 0.3, 1.482, 0.17);
  const hobTex = ctex(256, 168, (x, w, h) => { x.fillStyle = '#060709'; x.fillRect(0, 0, w, h); x.strokeStyle = '#4c5057'; x.lineWidth = 2; [[62, 52, 30], [62, 120, 22], [190, 54, 24], [190, 118, 32]].forEach(([a, b, r2]) => { x.beginPath(); x.arc(a, b, r2, 0, 7); x.stroke(); x.beginPath(); x.arc(a, b, r2 * 0.55, 0, 7); x.stroke(); }); x.fillStyle = '#ff8a4a'; for (let i = 0; i < 4; i++) x.fillRect(104 + i * 14, 150, 6, 3); });
  box(0.76, 0.008, 0.5, mBlack, 0.3, 0.924, 0.33, 0.003, 1);
  B.add(new THREE.PlaneGeometry(0.74, 0.48), im({ map: hobTex, roughness: 0.08, metalness: 0.3 }), [0.3, 0.9295, 0.33], [-Math.PI / 2, 0, 0]);
  box(0.54, 0.006, 0.4, mSteel, 2.2, 0.922, 0.33, 0.002, 1); box(0.46, 0.004, 0.32, mBlack, 2.2, 0.9245, 0.33);
  B.add(tube([[2.2, 0.92, 0.1], [2.2, 1.2, 0.1], [2.2, 1.28, 0.16], [2.2, 1.24, 0.3], [2.2, 1.16, 0.32]], 0.012, 24, 8), mBrass);
  [[-1.7, 0.11, 0.2], [-1.52, 0.08, 0.16], [-1.37, 0.065, 0.12]].forEach(([x, r2, h2], i) => { cyl(r2 * 0.6, r2 * 0.6, h2, i === 1 ? mTerr : mCeramic, x, 0.92 + h2 / 2, 0.2, 18); cyl(r2 * 0.62, r2 * 0.62, 0.02, mWood, x, 0.93 + h2, 0.2, 18); });
  B.add(rbox(0.3, 0.42, 0.022, 0.008, 1), mWood, [1.15, 1.13, 0.07], [-0.14, 0, 0]); B.add(rbox(0.22, 0.32, 0.02, 0.008, 1), mCounter, [1.33, 1.08, 0.1], [-0.16, 0, 0.04]);
  B.pop();
  wash('kitchen', 0xffb873, 5.9, 0.56, 0.38, [0.6, 1.21, -9.165], 0, gradUp);

  /* ---------- bedroom ---------- */
  B.push([-7.2, 0, -2.15], Math.PI / 2);
  [-0.98, 0, 0.98].forEach((x) => box(0.96, 1.02, 0.09, mHead, x, 0.8, 0.06, 0.035, 3));
  box(2.92, 0.012, 0.03, eBed, 0, 1.33, 0.07);
  box(1.6, 0.06, 1.8, mMatte, 0, 0.03, 1.15); box(1.92, 0.24, 2.08, mWood, 0, 0.2, 1.14, 0.02, 1);
  box(1.8, 0.24, 2.0, mLinen, 0, 0.44, 1.14, 0.09, 3);
  box(1.9, 0.14, 1.42, mLinen2, 0, 0.585, 1.44, 0.065, 3); box(1.9, 0.075, 0.3, mLinen, 0, 0.665, 0.78, 0.036, 2);
  [-0.46, 0.46].forEach((x) => { B.add(rbox(0.74, 0.18, 0.44, 0.085, 3), mLinen, [x, 0.68, 0.36], [-0.72, 0, 0]); });
  B.add(rbox(0.42, 0.42, 0.13, 0.062, 3), mAccent, [-0.3, 0.74, 0.6], [-0.42, 0.12, 0]); B.add(rbox(0.42, 0.42, 0.13, 0.062, 3), mFab, [0.26, 0.74, 0.6], [-0.42, -0.1, 0]);
  B.add(rbox(0.52, 0.2, 0.12, 0.058, 3), mHead, [0, 0.68, 0.78], [-0.3, 0, 0]);
  box(1.93, 0.03, 0.44, mAccent, 0, 0.668, 1.8, 0.012, 1); box(0.03, 0.34, 0.44, mAccent, -0.958, 0.51, 1.8, 0.012, 1); box(0.03, 0.34, 0.44, mAccent, 0.958, 0.51, 1.8, 0.012, 1);
  [-1.25, 1.25].forEach((x, i) => {
    box(0.46, 0.34, 0.42, mWood, x, 0.42, 0.25, 0.01, 1); box(0.4, 0.004, 0.004, mMatte, x, 0.42, 0.462);
    B.add(lathe([[0, 0], [0.07, 0], [0.075, 0.015], [0.02, 0.035], [0.014, 0.3], [0, 0.3]], 18), mBrass, [x, 0.59, 0.22]);
    B.add(new THREE.CylinderGeometry(0.1, 0.135, 0.19, 24, 1, true), eBedShade, [x, 0.97, 0.22]);
    if (!i) { B.add(rbox(0.2, 0.03, 0.14, 0.005, 1), bookC[0], [x + 0.02, 0.605, 0.38], [0, 0.2, 0]); }
  });
  B.pop();
  halo('bedroom', 0xffc98a, 1.1, 0.5, -6.98, 0.97, -0.9); halo('bedroom', 0xffc98a, 1.1, 0.5, -6.98, 0.97, -3.4);
  wash('bedroom', 0xffb873, 2.9, 0.7, 0.26, [-7.185, 1.69, -2.15], Math.PI / 2, gradUp);
  B.add(new THREE.BoxGeometry(2.5, 0.016, 2.7), mRug, [-5.45, 0.013, -2.15]);
  B.push([-5.95, 0, -4.54]);
  box(2.5, 2.6, 0.56, mMatte, 0, 1.3, 0.28); box(2.5, 0.35, 0.6, mPaint, 0, 2.775, 0.3);
  for (let i = 0; i < 4; i++) { box(0.619, 2.5, 0.02, mFront, -0.9375 + 0.625 * i, 1.3, 0.575, 0.003, 1); box(0.012, 1.1, 0.022, mBrass, -0.9375 + 0.625 * i + (i % 2 ? -0.27 : 0.27), 1.25, 0.598); }
  B.pop();
  const art2 = ctex(256, 320, (x, w, h) => { x.fillStyle = '#efe6d6'; x.fillRect(0, 0, w, h); x.lineWidth = 7; ['#2b8a84', '#c9905a', '#1f3a5c'].forEach((c, i) => { x.strokeStyle = c; x.beginPath(); x.arc(w / 2, h * 0.78 + i * 6, 46 + i * 30, Math.PI, 0); x.stroke(); }); x.fillStyle = '#c9905a'; x.beginPath(); x.arc(w * 0.68, h * 0.22, 20, 0, 7); x.fill(); });
  box(0.03, 0.94, 0.74, mSteel, -3.675, 1.55, -1.9, 0.006, 1);
  B.add(new THREE.PlaneGeometry(0.68, 0.88), im({ map: art2, roughness: 0.9 }), [-3.692, 1.55, -1.9], [0, -Math.PI / 2, 0]);
  plant(B, -4.15, -0.95, 0.9, 11, 21, mTerr, mLeaf, 0.95);

  /* ---------- bathroom ---------- */
  wplane(3.48, 2.95, mTile, -5.43, 1.475, -4.665, Math.PI); wplane(3.48, 2.95, mTile, -5.43, 1.475, -7.395, 0); wplane(2.74, 2.95, mTile, -7.195, 1.475, -6.03, Math.PI / 2);
  wplane(0.69, 2.95, mTile, -3.665, 1.475, -5.005, -Math.PI / 2); wplane(1.2, 2.95, mTile, -3.665, 1.475, -6.8, -Math.PI / 2); wplane(0.85, 0.85, mTile, -3.665, 2.525, -5.775, -Math.PI / 2);
  B.push([-5.0, 0, -7.4]);
  box(1.5, 0.36, 0.48, mWood, 0, 0.62, 0.25, 0.01, 1); box(1.56, 0.035, 0.5, mCounter, 0, 0.82, 0.25, 0.006, 1); box(0.005, 0.3, 0.004, mMatte, 0, 0.62, 0.492);
  B.add(lathe([[0, 0.02], [0.12, 0.02], [0.2, 0.1], [0.21, 0.13], [0.195, 0.13], [0.11, 0.045], [0, 0.04]], 30), mCeramic, [0, 0.838, 0.27]);
  B.add(tube([[0, 1.06, 0.0], [0, 1.06, 0.13], [0, 1.03, 0.19], [0, 0.99, 0.2]], 0.011, 16, 8), mBrass); cyl(0.03, 0.03, 0.012, mBrass, 0, 1.06, 0.006, 16);
  box(1.4, 0.01, 0.02, eBath, 0, 0.432, 0.42);
  B.add(new THREE.CircleGeometry(0.42, 48), mMirror, [0, 1.56, 0.032]); B.add(new THREE.RingGeometry(0.42, 0.45, 56), eBath, [0, 1.56, 0.026]);
  B.add(new THREE.TorusGeometry(0.422, 0.008, 6, 56), mBrass, [0, 1.56, 0.034]);
  cyl(0.03, 0.035, 0.15, mCeramic, 0.52, 0.915, 0.2, 14); cyl(0.008, 0.008, 0.04, mBrass, 0.52, 1.01, 0.2, 6);
  B.pop();
  halo('bath', 0xffdcb4, 1.7, 0.22, -5.0, 1.56, -7.3);
  box(1.05, 0.015, 2.0, mTileDark, -6.66, 0.012, -6.38);
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.1), mShower); g.position.set(-6.12, 1.05, -6.38); g.rotation.y = Math.PI / 2; g.renderOrder = 7; group.add(g); }
  box(0.016, 0.016, 2.0, mBrass, -6.12, 2.108, -6.38); box(0.016, 2.1, 0.016, mBrass, -6.12, 1.05, -5.385); box(0.016, 0.016, 2.0, mBrass, -6.12, 0.02, -6.38); cyl(0.15, 0.15, 0.012, mBrass, -6.66, 2.2, -6.5, 28); cyl(0.011, 0.011, 0.74, mBrass, -6.66, 2.575, -6.5, 8);
  B.add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16), mBrass, [-6.66, 1.1, -7.385], [Math.PI / 2, 0, 0]); B.add(new THREE.BoxGeometry(0.012, 0.012, 0.08), mBrass, [-6.66, 1.1, -7.34]);
  box(0.5, 0.28, 0.012, mTileDark, -6.66, 1.4, -7.39); cyl(0.028, 0.028, 0.14, mCeramic, -6.76, 1.34, -7.36, 12); cyl(0.024, 0.024, 0.11, mTerr, -6.62, 1.325, -7.36, 12);
  box(0.62, 0.018, 0.018, mBrass, -4.6, 1.2, -4.72); box(0.27, 0.58, 0.035, mLinen, -4.76, 0.93, -4.735, 0.014, 1); box(0.27, 0.5, 0.035, mAccent, -4.45, 0.97, -4.735, 0.014, 1);
  box(0.34, 0.03, 0.34, mWood, -4.05, 0.44, -7.02, 0.008, 1); [[0.13, 0.13], [-0.13, 0.13], [0.13, -0.13], [-0.13, -0.13]].forEach(([a, b]) => cyl(0.014, 0.012, 0.43, mWood, -4.05 + a, 0.215, -7.02 + b, 8));
  box(0.26, 0.05, 0.2, mLinen, -4.05, 0.48, -7.02, 0.02, 2); box(0.26, 0.05, 0.2, mAccent, -4.05, 0.53, -7.02, 0.02, 2);

  /* ---------- balcony ---------- */
  O.add(new THREE.PlaneGeometry(10.78, 1.5), mDeck, [-1.8, 0.008, 0.78], [-Math.PI / 2, 0, 0]);
  const chair = (x, z, ry) => {
    O.push([x, 0, z], ry);
    [[0.31, 0.3], [-0.31, 0.3], [0.31, -0.3], [-0.31, -0.3]].forEach(([a, b]) => O.add(new THREE.BoxGeometry(0.035, 0.32, 0.035), mTeak, [a, 0.16, b]));
    O.add(rbox(0.7, 0.04, 0.68, 0.012, 1), mTeak, [0, 0.3, 0]); O.add(rbox(0.05, 0.03, 0.68, 0.012, 1), mTeak, [-0.33, 0.52, 0]); O.add(rbox(0.05, 0.03, 0.68, 0.012, 1), mTeak, [0.33, 0.52, 0]);
    O.add(new THREE.BoxGeometry(0.035, 0.22, 0.035), mTeak, [-0.33, 0.41, 0.3]); O.add(new THREE.BoxGeometry(0.035, 0.22, 0.035), mTeak, [0.33, 0.41, 0.3]);
    O.add(rbox(0.6, 0.12, 0.6, 0.05, 3), mOut, [0, 0.38, 0.02]); O.add(rbox(0.6, 0.5, 0.12, 0.05, 3), mOut, [0, 0.62, -0.27], [-0.24, 0, 0]);
    O.pop();
  };
  chair(1.25, 0.68, 0.22); chair(2.65, 0.7, -0.22); chair(-5.5, 0.7, 0.1);
  O.add(new THREE.CylinderGeometry(0.24, 0.24, 0.025, 28), mTeak, [1.95, 0.44, 1.0]); O.add(new THREE.CylinderGeometry(0.02, 0.02, 0.43, 8), mPlanter, [1.95, 0.215, 1.0]); O.add(new THREE.CylinderGeometry(0.15, 0.17, 0.02, 20), mPlanter, [1.95, 0.01, 1.0]);
  O.add(lathe([[0, 0], [0.04, 0], [0.045, 0.1], [0, 0.1]], 14), mOut, [1.9, 0.453, 0.97]);
  O.add(rbox(0.34, 0.5, 1.3, 0.03, 2), mPlanter, [3.33, 0.25, 0.78]); [0.34, 0.78, 1.22].forEach((z, i) => O.add(new THREE.IcosahedronGeometry(0.25 - (i === 1 ? 0 : 0.03), 2), mBush, [3.33, 0.66, z]));
  O.add(lathe([[0, 0], [0.2, 0], [0.27, 0.5], [0.25, 0.52], [0.22, 0.48], [0, 0.48]], 20), mPlanter, [-2.95, 0, 1.0]);
  O.add(new THREE.CylinderGeometry(0.02, 0.03, 0.9, 7), mTeak, [-2.95, 0.93, 1.0]);
  [[0, 1.55, 0, 0.34], [0.2, 1.38, 0.1, 0.24], [-0.18, 1.42, -0.08, 0.25], [0.04, 1.8, 0.04, 0.22]].forEach((b) => O.add(new THREE.IcosahedronGeometry(b[3], 2), mBush, [-2.95 + b[0], b[1], 1.0 + b[2]]));
  O.add(lathe([[0, 0], [0.16, 0], [0.2, 0.36], [0.18, 0.38], [0, 0.36]], 18), mPlanter, [-6.75, 0, 0.95]); O.add(new THREE.IcosahedronGeometry(0.3, 2), mBush, [-6.75, 0.6, 0.95]);
  [0, -3.6].forEach((x) => { O.add(rbox(0.09, 0.3, 0.05, 0.015, 1), eBalc, [x, 2.2, 0.03]); halo('balcony', 0xffc98a, 1.6, 0.5, x, 2.2, 0.12); });

  B.build(group, { cast: true, receive: true }); O.build(group, { cast: true, receive: true });

  /* ---------- hotspots (world positions) ---------- */
  const W = (x, y, z) => new THREE.Vector3(origin[0] + x, origin[1] + y, origin[2] + z);
  const hotspots = [
    { id: 'smart', v: W(-3.5, 1.4, -4.9), ch: ['living'] },
    { id: 'appliances', v: W(0.3, 0.98, -8.72), ch: ['kitchen'] },
    { id: 'storage', v: W(1.8, 1.95, -8.84), ch: ['kitchen'] },
    { id: 'wardrobe', v: W(-6.6, 0.85, -2.15), ch: ['bedroom'] },
    { id: 'shower', v: W(-6.45, 1.75, -6.5), ch: ['bath'] },
  ];

  /* ---------- state ---------- */
  const fin = { cur: { ...FIN.sand }, from: null, to: null, t: 1 };
  const cA = new THREE.Color(), cB = new THREE.Color();
  const paint = (f) => {
    mFab.color.setHex(f.fabric); mAccent.color.setHex(f.accent); mWood.color.setHex(f.wood); mFront.color.setHex(f.fronts); mCounter.color.setHex(f.counter); mRug.color.setHex(f.rug); mHead.color.setHex(f.head);
  };
  const mixFin = (a, b, t) => { const o = {}; ['fronts', 'counter', 'fabric', 'accent', 'wood', 'rug', 'head'].forEach((k) => { o[k] = cA.setHex(a[k]).lerp(cB.setHex(b[k]), t).getHex(); }); return o; };
  let cur = 1, curT = 1, doorO = -1, day = 0, envK = -1, lightsDirty = true;
  const applyLights = () => {
    Object.values(rooms).forEach((r) => {
      const v = r.lvl;
      r.lights.forEach(([l, I]) => { l.intensity = I * v; });
      r.em.forEach(([m, c]) => { m.color.copy(c).multiplyScalar(0.035 + 0.965 * v); });
      r.glows.forEach((s) => { s.material.opacity = s.userData.base * v; });
    });
    const k = 0.3 + 1.0 * (rooms.living.lvl * 0.45 + rooms.kitchen.lvl * 0.3 + rooms.bedroom.lvl * 0.25) + 0.9 * day;
    if (Math.abs(k - envK) > 0.004) { envK = k; intMats.forEach((m) => { m.envMapIntensity = m === mMirror ? k * 1.3 : k; }); mGlass.envMapIntensity = 0.25 + k * 0.25; }
  };
  const api = {
    group, hotspots, rooms,
    setLights(l, instant) { Object.keys(rooms).forEach((k) => { rooms[k].tgt = l[k] ? 1 : 0; if (instant) rooms[k].lvl = rooms[k].tgt; }); lightsDirty = true; },
    setCurtains(open, instant) { curT = open ? 1 : 0; if (instant) cur = curT + 0.001; },
    setFinish(name, instant) {
      const f = FIN[name] || FIN.sand; if (fin.name === name) return; fin.name = name;
      mFloor.map = floors[f.floor]; mFloor.roughness = f.rough; mFloor.needsUpdate = true;
      if (instant) { fin.cur = { ...f }; fin.t = 1; paint(f); } else { fin.from = { ...fin.cur }; fin.to = f; fin.t = 0; }
    },
    setDay(d) { day = d; mCurtain.emissiveIntensity = 0.42 * d; lightsDirty = true; },
    update(dt, p, still) {
      let moving = false;
      Object.values(rooms).forEach((r) => { if (r.lvl !== r.tgt) { r.lvl = still ? r.tgt : clamp(r.lvl + Math.sign(r.tgt - r.lvl) * dt / 0.45, 0, 1); lightsDirty = true; moving = true; } });
      if (lightsDirty) { lightsDirty = false; applyLights(); moving = true; }
      // curtains step aside for the camera whenever it is close to the glass
      const pass = Math.max(1 - Math.min(1, Math.abs(p - 0.36) / 0.06), p > 0.9 ? 1 : 0);
      const want = Math.max(curT, pass > 0 ? 1 : 0);
      if (cur !== want) {
        cur = still ? want : clamp(cur + Math.sign(want - cur) * dt / 0.9, 0, 1);
        const e = cur * cur * (3 - 2 * cur);
        curtains.forEach((c) => { c.m.scale.x = lerp(1, c.open, e); });
        if (window.MH && window.MH.requestShadow) window.MH.requestShadow(); moving = true;
      }
      const dO = clamp((p - 0.275) / 0.05, 0, 1), de = dO * dO * (3 - 2 * dO);
      if (de !== doorO) { doorO = de; door.position.x = -1.52 * de; moving = true; }
      if (fin.t < 1) { fin.t = still ? 1 : Math.min(1, fin.t + dt / 0.6); const e = fin.t * fin.t * (3 - 2 * fin.t); fin.cur = mixFin(fin.from, fin.to, e); paint(fin.cur); moving = true; }
      return moving;
    },
  };
  return api;
}
