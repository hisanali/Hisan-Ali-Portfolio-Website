// Draws Neon Harbour, the gates and the jet. Greybox quality on purpose: simple shapes, final proportions.
// Map (x east, y south, alt) becomes three.js (x, alt, y).
import * as THREE from '../vendor/three.module.js';
import * as W from './world.js';
import {gates, solids, line} from './sim.js';

const C = {skyTop: 0x0b1436, skyMid: 0x27407e, skyLow: 0xf0906a, fog: 0x34477a, water: 0x183462, blue: 0x4aa8ff, amber: 0xffb454};

const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

const sky = () => new THREE.Mesh(new THREE.SphereGeometry(9000, 24, 12), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: {top: {value: new THREE.Color(C.skyTop)}, mid: {value: new THREE.Color(C.skyMid)}, low: {value: new THREE.Color(C.skyLow)}},
  vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 d; void main(){ vec3 n = normalize(d); float h = max(n.y, 0.0); float west = pow(max(dot(normalize(vec2(n.x, n.z)), vec2(-0.96, 0.28)), 0.0), 3.0); vec3 c = mix(mid, top, smoothstep(0.0, 0.55, h)); c = mix(c, low, (1.0 - smoothstep(0.0, 0.16, h)) * (0.25 + 0.75 * west)); gl_FragColor = vec4(c, 1.0); }'}));

const terrain = (q) => {
  const x0 = -2400, x1 = 8400, y0 = -2400, y1 = 4000, st = q.terrain, nx = Math.round((x1 - x0) / st), ny = Math.round((y1 - y0) / st), pos = [], col = [], idx = [], c = new THREE.Color();
  for (let j = 0; j <= ny; j += 1) for (let i = 0; i <= nx; i += 1) {
    const x = x0 + i * st, y = y0 + j * st, e = W.elevation(Math.max(-900, Math.min(6900, x)), Math.max(-300, y)) * (y < -300 ? Math.max(0.35, 1 + (y + 300) / 3000) : 1);
    pos.push(x, e > 0 ? e : -6, y);
    const city = Math.exp(-(((x - 3700) / 900) ** 2) - (((y - 2100) / 520) ** 2)) + Math.exp(-(((x - 4950) / 800) ** 2) - (((y - 1200) / 520) ** 2));
    c.setHSL(0.62 - 0.05 * Math.min(1, e / 500), 0.24, 0.13 + 0.13 * Math.min(1, e / 700) + 0.025 * W.noise(x / 60, y / 60) + 0.03 * Math.min(1, city)); col.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < ny; j += 1) for (let i = 0; i < nx; i += 1) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.MeshLambertMaterial({vertexColors: true}), T = W.PLACES.tunnel;
  // The tunnel is cut out of the hillside where the ground crosses its bore.
  m.onBeforeCompile = (s) => { s.uniforms.tun = {value: new THREE.Vector4(T.a.x, T.a.y, T.b.x, T.b.y)}; s.uniforms.bore = {value: new THREE.Vector3(T.w / 2, T.floor, T.floor + T.h)};
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwp = (modelMatrix * vec4(position, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 wp; uniform vec4 tun; uniform vec3 bore;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n{ vec2 ab = tun.zw - tun.xy; vec2 ap = wp.xz - tun.xy; float t = dot(ap, ab) / dot(ab, ab); float off = abs(ap.x * ab.y - ap.y * ab.x) / length(ab); if (t > -0.02 && t < 1.02 && off < bore.x && wp.y > bore.y - 1.0 && wp.y < bore.z) discard; }'); };
  return new THREE.Mesh(g, m);
};

const city = () => {
  const pos = [], uv = [], col = [], nor = [], idx = [], tint = {glass: [0.33, 0.5, 0.72], stone: [0.5, 0.46, 0.44], hotel: [0.62, 0.52, 0.42], villa: [0.6, 0.52, 0.44]};
  const quad = (p, n, u0, u1, v0, v1, k) => { const b = pos.length / 3; p.forEach((q) => pos.push(q[0], q[1], q[2])); uv.push(u0, v0, u1, v0, u1, v1, u0, v1); for (let i = 0; i < 4; i += 1) { nor.push(n[0], n[1], n[2]); col.push(k[0], k[1], k[2]); } idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
  solids.forEach((b, bi) => { const c = Math.cos(b.rot), s = Math.sin(b.rot), hw = b.w / 2, hd = b.d / 2, y0 = b.g, y1 = b.g + b.h, k = (tint[b.kind] || tint.stone).map((v) => v * (0.8 + 0.4 * ((bi * 37) % 10) / 10));
    const P = (lx, ly, y) => [b.x + lx * c - ly * s, y, b.y + lx * s + ly * c], N = (lx, ly) => [lx * c - ly * s, 0, lx * s + ly * c], o = (bi * 0.37) % 1;
    [[[-hw, hd], [hw, hd], [0, 1], b.w], [[hw, hd], [hw, -hd], [1, 0], b.d], [[hw, -hd], [-hw, -hd], [0, -1], b.w], [[-hw, -hd], [-hw, hd], [-1, 0], b.d]].forEach(([a, e, n, len]) => quad([P(a[0], a[1], y0), P(e[0], e[1], y0), P(e[0], e[1], y1), P(a[0], a[1], y1)], N(n[0], n[1]), o, o + Math.max(1, Math.round(len / 14)), 0, Math.max(1, Math.round(b.h / 14.4)), k));
    quad([P(-hw, hd, y1), P(hw, hd, y1), P(hw, -hd, y1), P(-hw, -hd, y1)], [0, 1, 0], 0.01, 0.01, 0.01, 0.01, [0.2, 0.22, 0.28]); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const lit = []; for (let i = 0; i < 64; i += 1) lit.push(rnd() < 0.42 ? (rnd() < 0.75 ? '#ffcf8a' : '#bfe0ff') : null);
  const face = (emit) => canvasTex(128, 128, (x, w, h) => { x.fillStyle = emit ? '#000' : '#39414f'; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r += 1) for (let q = 0; q < 8; q += 1) { const on = lit[r * 8 + q]; x.fillStyle = emit ? (on || '#05080f') : (on ? '#d8c8a8' : '#1c2740'); x.fillRect(q * 16 + 3, r * 16 + 4, 10, 9); } });
  const map = face(false), em = face(true); [map, em].forEach((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; });
  return new THREE.Mesh(g, new THREE.MeshLambertMaterial({map, vertexColors: true, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 1.1}));
};

const landmarks = (q) => {
  const grp = new THREE.Group(), steel = new THREE.MeshLambertMaterial({color: 0x5b6680}), glow = (c) => new THREE.MeshBasicMaterial({color: c, fog: false});
  // Signal Spire
  const S = W.PLACES.spire, sp = new THREE.Group(); sp.position.set(S.x, 8, S.y);
  [[0, 236, 30, 13, 0x3c5f96], [236, 36, 26, 26, 0x6f8fc4], [272, 28, 8, 5, 0x55607a], [300, 40, 3, 1.2, 0x8a93a8]].forEach(([y, h, r0, r1, c]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, 20), new THREE.MeshLambertMaterial({color: c, emissive: c, emissiveIntensity: 0.12})); m.position.y = y + h / 2; sp.add(m); });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(27, 1.6, 8, 40), glow(C.blue)); ring.rotation.x = Math.PI / 2; ring.position.y = 254; sp.add(ring);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(7, 12, 8), glow(0x9fd4ff)); beacon.position.y = 342; sp.add(beacon); grp.add(sp); grp.userData.beacon = beacon;
  // Sidra Strait Bridge
  const B = W.PLACES.bridge, deck = new THREE.Mesh(new THREE.BoxGeometry(B.x2 - B.x1, B.deck - B.clear, 34), steel); deck.position.set((B.x1 + B.x2) / 2, (B.deck + B.clear) / 2, B.y); grp.add(deck);
  const lamps = [];
  B.towers.forEach((tx) => { [-19, 19].forEach((o) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(11, B.towerH, 9), steel); leg.position.set(tx, B.towerH / 2, B.y + o); grp.add(leg); lamps.push(tx, B.towerH + 4, B.y + o); }); [B.towerH - 12, 130].forEach((y) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(9, 8, 38), steel); bar.position.set(tx, y, B.y); grp.add(bar); }); });
  const cable = [], sag = (x) => { const [a, b] = B.towers, top = B.towerH - 4, low = B.deck + 10; if (x < a) return B.deck + 4 + (top - B.deck - 4) * ((x - B.x1) / (a - B.x1)) ** 1.6; if (x > b) return B.deck + 4 + (top - B.deck - 4) * ((B.x2 - x) / (B.x2 - b)) ** 1.6; const u = (x - (a + b) / 2) / ((b - a) / 2); return low + (top - low) * u * u; };
  [-17, 17].forEach((o) => { for (let x = B.x1; x < B.x2; x += 34) { cable.push(x, sag(x), B.y + o, x + 34, sag(Math.min(B.x2, x + 34)), B.y + o); cable.push(x, sag(x), B.y + o, x, B.deck, B.y + o); lamps.push(x, B.deck + 5, B.y + o); } });
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cable, 3)); grp.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({color: 0x8fa2c8, transparent: true, opacity: 0.75})));
  // Roads with lamps
  const road = []; Object.values(W.ROADS).forEach((pts) => { const l = W.openLine(pts, 30).map((p) => ({x: p[0], y: p[1]})); for (let i = 0; i < l.length - 1; i += 1) { const a = l[i], b = l[i + 1], onB = (p) => p.x > B.x1 && p.x < B.x2 && Math.abs(p.y - B.y) < 30, ya = onB(a) ? B.deck + 1 : W.elevation(a.x, a.y) + 2, yb = onB(b) ? B.deck + 1 : W.elevation(b.x, b.y) + 2; road.push(a.x, ya, a.y, b.x, yb, b.y); if (i % q.lampEvery === 0 && !onB(a)) lamps.push(a.x, ya + 9, a.y); } });
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(road, 3)); grp.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({color: 0xffc98a, transparent: true, opacity: 0.55})));
  // Marina: yachts as small hulls with a masthead light
  let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const hull = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({color: 0xdfe6f2}), 60), m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0); let n = 0;
  for (let i = 0; i < 400 && n < 60; i += 1) { const a = -0.9 + rnd() * 1.5, r = 0.72 + rnd() * 0.22, x = W.BAY.x + Math.cos(a) * W.BAY.rx * r, y = W.BAY.y + Math.sin(a) * W.BAY.ry * r; if (W.shore(x, y) > -25 || line.some((p) => p.alt < 60 && Math.hypot(p.x - x, p.y - y) < 60)) continue; const len = 16 + rnd() * 26; m4.compose(new THREE.Vector3(x, 2, y), qt.setFromAxisAngle(up, rnd() * 3), new THREE.Vector3(len, 4.5, len * 0.24)); hull.setMatrixAt(n, m4); lamps.push(x, 14, y); n += 1; }
  hull.count = n; grp.add(hull);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lamps, 3));
  grp.add(new THREE.Points(lg, new THREE.PointsMaterial({color: 0xffd9a0, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.9, depthWrite: false})));
  // Qarn Tunnel bore, lit inside
  const T = W.PLACES.tunnel, len = Math.hypot(T.a.x - T.b.x, T.a.y - T.b.y), bore = new THREE.Mesh(new THREE.BoxGeometry(len + 8, T.h + 1, T.w), new THREE.MeshBasicMaterial({side: THREE.BackSide, map: canvasTex(256, 32, (x, w, h) => { x.fillStyle = '#171c28'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc070'; for (let i = 0; i < 16; i += 1) x.fillRect(i * 16 + 4, 4, 7, 3); x.fillStyle = '#4aa8ff'; x.fillRect(0, 26, w, 2); })}));
  bore.material.map.wrapS = THREE.RepeatWrapping; bore.material.map.repeat.set(6, 1); bore.position.set((T.a.x + T.b.x) / 2, T.floor + T.h / 2 - 0.5, (T.a.y + T.b.y) / 2); bore.rotation.y = -Math.atan2(T.b.y - T.a.y, T.b.x - T.a.x); grp.add(bore);
  [T.a, T.b].forEach((p) => { const f = new THREE.Mesh(new THREE.TorusGeometry(Math.hypot(T.w, T.h) / 2 + 1, 1.2, 6, 4), glow(C.amber)); f.scale.set(1, T.h / T.w * 1.25, 1); f.rotation.set(0, bore.rotation.y + Math.PI / 2, 0); f.rotateZ(Math.PI / 4); f.position.set(p.x, T.floor + T.h / 2, p.y); grp.add(f); });
  return grp;
};

const gateSet = () => {
  const grp = new THREE.Group(), items = gates.map((g) => {
    const o = new THREE.Group(), w = g.w, h = g.h, t = Math.max(1.2, Math.min(w, h) * 0.035), mat = new THREE.MeshBasicMaterial({color: C.blue, transparent: true, opacity: 0.3, fog: false});
    [[0, h / 2, w + t, t], [0, -h / 2, w + t, t], [-w / 2, 0, t, h + t], [w / 2, 0, t, h + t]].forEach(([x, y, sx, sy]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, t), mat); b.position.set(x, y, 0); o.add(b); });
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: C.blue, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false})); o.add(fill);
    const num = new THREE.Sprite(new THREE.SpriteMaterial({map: canvasTex(128, 64, (x) => { x.font = '700 46px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#eaf4ff'; x.fillText(String(g.n).padStart(2, '0'), 64, 34); }), transparent: true, depthTest: false, fog: false})); num.scale.set(h * 0.7, h * 0.35, 1); num.position.y = h / 2 + h * 0.3; o.add(num);
    o.position.set(g.x, g.alt, g.y); o.rotation.y = -g.heading; grp.add(o); return {o, mat, fill, num};
  });
  const set = (next, t) => items.forEach((it, i) => { const d = (i - next + gates.length) % gates.length, pulse = 0.5 + 0.5 * Math.sin(t * 5); it.mat.color.setHex(d === 0 ? C.blue : d === 1 ? 0x9fd4ff : 0x6f86b8); it.mat.opacity = d === 0 ? 0.85 + 0.15 * pulse : d === 1 ? 0.5 : d < 4 ? 0.22 : 0.08; it.fill.material.opacity = d === 0 ? 0.07 + 0.05 * pulse : 0; it.num.material.opacity = d < 2 ? 1 : 0.25; });
  return {grp, set};
};

export const jet = () => {
  const g = new THREE.Group(), pearl = new THREE.MeshStandardMaterial({color: 0xf2f1ec, roughness: 0.35, metalness: 0.15}), carbon = new THREE.MeshStandardMaterial({color: 0x15181f, roughness: 0.5, metalness: 0.4}), blue = new THREE.MeshBasicMaterial({color: C.blue});
  const prof = [[0, 0.02], [0.6, 0.28], [1.6, 0.52], [3, 0.7], [4.6, 0.74], [6.4, 0.62], [7.6, 0.44], [8.2, 0.36]].map(([z, r]) => new THREE.Vector2(r, z)), body = new THREE.Mesh(new THREE.LatheGeometry(prof, 16), pearl); body.rotation.x = Math.PI / 2; body.position.z = -4.4; body.scale.set(1, 1, 1); g.add(body);
  const plate = (pts, th, mat) => { const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z))); const e = new THREE.ExtrudeGeometry(s, {depth: th, bevelEnabled: false}); e.rotateX(Math.PI / 2); e.translate(0, th / 2, 0); return new THREE.Mesh(e, mat); };
  const wing = [[0.5, -1.2], [3.6, 2.3], [3.6, 3.1], [0.5, 2.9]]; [1, -1].forEach((s) => { const w = plate(wing.map(([x, z]) => [x * s, z]), 0.1, pearl); g.add(w); const tip = plate([[3.3 * s, 2.2], [3.6 * s, 2.3], [3.6 * s, 3.1], [3.3 * s, 3.1]], 0.12, blue); tip.position.y = 0.01; g.add(tip); const fin = plate([[0, 1.9], [0, 3.5], [1.5, 3.7], [1.2, 3.0]], 0.08, carbon); fin.rotation.z = s * 1.05; fin.scale.x = s; fin.position.set(s * 0.3, 0.3, 0); g.add(fin); });
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 10), new THREE.MeshStandardMaterial({color: 0x0c1830, roughness: 0.1, metalness: 0.8})); canopy.scale.set(0.8, 0.62, 2.3); canopy.position.set(0, 0.48, -1.5); g.add(canopy);
  const belly = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 3.6), carbon); belly.position.set(0, -0.5, 1.2); g.add(belly);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.3, 2.4, 12, 1, true), new THREE.MeshBasicMaterial({color: 0x8fd0ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false})); flame.rotation.x = Math.PI / 2; flame.position.z = 4.9; g.add(flame); g.userData.flame = flame;
  return g;
};

export const QUALITY = {low: {terrain: 150, lampEvery: 4, ratio: 1, far: 7000}, medium: {terrain: 100, lampEvery: 2, ratio: 1.5, far: 9500}, high: {terrain: 60, lampEvery: 1, ratio: 2, far: 12000}};

export const createView = (canvas, quality) => {
  const q = QUALITY[quality] || QUALITY.medium, renderer = new THREE.WebGLRenderer({canvas, antialias: quality !== 'low', powerPreference: 'high-performance'});
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(C.fog, 900, q.far * 0.92);
  const camera = new THREE.PerspectiveCamera(62, 1, 1.5, q.far + 9500), dome = sky(); scene.add(dome);
  scene.add(new THREE.HemisphereLight(0x8fa8ee, 0x2a2f44, 2.1)); const sun = new THREE.DirectionalLight(0xffb48a, 1.4); sun.position.set(-0.9, 0.22, 0.3); scene.add(sun);
  scene.add(terrain(q)); const sea = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.MeshLambertMaterial({color: C.water})); sea.rotation.x = -Math.PI / 2; sea.position.set(3000, 0, 2000); scene.add(sea);
  scene.add(city()); const marks = landmarks(q); scene.add(marks); const G = gateSet(); scene.add(G.grp);
  const plane = jet(); scene.add(plane);
  // The racing line as a faint dotted guide
  const gp = []; line.forEach((p, i) => { if (i % 2 === 0) gp.push(p.x, p.alt, p.y); }); const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); const guide = new THREE.Points(gg, new THREE.PointsMaterial({color: C.blue, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.4, depthWrite: false})); scene.add(guide);
  const camPos = new THREE.Vector3(), look = new THREE.Vector3(), fwd = new THREE.Vector3(), tmp = new THREE.Vector3(); let first = true, shake = 0, pr = 0;
  const CAMS = {chase: {back: 26, up: 7.5, ahead: 60, fov: 62}, close: {back: 14, up: 3.6, ahead: 80, fov: 68}, cockpit: {back: -3.2, up: 0.9, ahead: 200, fov: 78}};
  const resize = (ratio = 1) => { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, r = Math.min(devicePixelRatio || 1, q.ratio) * ratio; if (r !== pr) { renderer.setPixelRatio(r); pr = r; } renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const frame = (s, cam, dt, t, draw = true) => {
    plane.position.set(s.x, s.alt, s.y); plane.rotation.set(0, 0, 0); plane.rotateY(-s.heading); plane.rotateX(s.pitch); plane.rotateZ(-s.bank);
    plane.visible = cam !== 'cockpit' && !(s.safe > 0 && Math.floor(t * 12) % 2 === 0 && s.hits > 0); plane.userData.flame.scale.set(1, 0.6 + (s.speed - 55) / 50 + 0.1 * Math.sin(t * 40), 1);
    const c = CAMS[cam] || CAMS.chase, cp = Math.cos(s.pitch); fwd.set(Math.sin(s.heading) * cp, Math.sin(s.pitch), -Math.cos(s.heading) * cp);
    tmp.copy(plane.position).addScaledVector(fwd, -c.back); tmp.y += c.up * (cam === 'cockpit' ? 1 : cp) ; if (cam !== 'cockpit') tmp.y = Math.max(tmp.y, Math.max(0, W.elevation(tmp.x, tmp.z)) + 3);
    const k = first || cam === 'cockpit' ? 1 : Math.min(1, dt * 7); camPos.lerp(tmp, k); first = false; if (s.safe > 1.4) camPos.copy(tmp);
    shake = Math.max(0, shake - dt * 2.5); camera.position.copy(camPos); if (shake > 0) camera.position.add(tmp.set(Math.sin(t * 91), Math.sin(t * 77), Math.sin(t * 63)).multiplyScalar(shake * 0.8));
    look.copy(plane.position).addScaledVector(fwd, c.ahead); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-s.bank * (cam === 'cockpit' ? 0.85 : 0.28));
    const fov = c.fov + (s.speed - 85) * 0.22; if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix(); }
    dome.position.copy(camera.position); G.set(s.next, t); marks.userData.beacon.scale.setScalar(1 + 0.25 * Math.sin(t * 3));
    if (draw) renderer.render(scene, camera);
  };
  return {renderer, scene, camera, frame, resize, bump: (v = 1) => { shake = v; }, guide, snap: () => { first = true; }};
};
