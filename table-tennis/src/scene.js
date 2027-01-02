// Everything you see: the hall with its baked light, the net, the balls and the paddle in your hand.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { R, TABLE, NET } from './physics.js'

export const at = (p, o = new THREE.Vector3()) => o.set(p[0], p[2], -p[1]) // court to screen axes

// Baked light already holds the soft light of the room, so reflections add shine only, and fade where the bake is dark.
THREE.ShaderChunk.lights_fragment_maps = THREE.ShaderChunk.lights_fragment_maps
  .replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '#ifndef USE_LIGHTMAP\niblIrradiance += getIBLIrradiance( geometryNormal );\n#endif')
  .replace('radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );', `radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
  #ifdef USE_LIGHTMAP
  radiance *= clamp( dot( lightMapIrradiance, vec3( .33 ) ) * .42, 0., 1. );
  #endif`)
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
  `vec3 CustomToneMapping( vec3 color ) { vec3 c = AgXToneMapping( color ); c = pow( c, vec3( 1.16 ) ) * 1.09; float l = dot( c, vec3( .2126, .7152, .0722 ) ); return clamp( mix( vec3( l ), c, 1.12 ), 0., 1. ); }`)

const FILES = { hall: 'hall.json', paddle: 'paddle.json', meta: 'meta.json', lmHall: 'lm-hall.webp', lmTable: 'lm-table.webp', env: 'env.webp', grain: 'grain-n.webp', wood: 'wood.webp', boards: 'boards.webp', hand: 'hand.webp', handN: 'hand-n.webp' }

export async function loadFiles(base, sizes, onProgress) {
  const total = Object.values(sizes).reduce((a, b) => a + b, 0); let got = 0; const out = {}
  await Promise.all(Object.entries(FILES).map(async ([k, f]) => {
    const r = await fetch(base + f); if (!r.ok) throw new Error(f + ' ' + r.status)
    let buf
    if (r.body?.getReader) {
      const rd = r.body.getReader(), parts = []; let n = 0
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got += value.length; onProgress(Math.min(1, got / total)) }
      buf = new Uint8Array(n); let o = 0; for (const p of parts) { buf.set(p, o); o += p.length }
      buf = buf.buffer
    } else { buf = await r.arrayBuffer(); got += buf.byteLength; onProgress(Math.min(1, got / total)) }
    if (f.endsWith('.json')) {
      const j = JSON.parse(new TextDecoder().decode(buf)) // models travel as text, because some hosts refuse .glb files
      out[k] = j.glb ? await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(Uint8Array.from(atob(j.glb), c => c.charCodeAt(0)).buffer, '') : j
    } else out[k] = await createImageBitmap(new Blob([buf], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
  }))
  return out
}

const lin = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace)

export class Hall {
  constructor(canvas, files, { phone = false, still = false } = {}) {
    this.still = still
    const r = this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    r.toneMapping = THREE.CustomToneMapping; r.toneMappingExposure = 1.06; r.info.autoReset = true
    this.cap = 2; this.scale = 1
    this.scene = new THREE.Scene(); this.scene.background = lin(0.02, 0.03, 0.03)
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.03, 40); this.lookAt = new THREE.Vector3()
    this.eye = { p: [0, -3.35, 1.95], t: [0, 0.55, 0.86], f: 42 }; this.sway = 0; this.view = null
    const aniso = Math.min(phone ? 4 : 8, r.capabilities.getMaxAnisotropy())
    const tex = (img, srgb, repeat, flip = false) => {
      const t = new THREE.Texture(img); t.flipY = flip; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = aniso
      if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat) }
      t.needsUpdate = true; return t
    }
    this.tex = tex
    const env = tex(files.env, true); env.mapping = THREE.EquirectangularReflectionMapping; env.anisotropy = 1; env.generateMipmaps = false; env.minFilter = THREE.LinearFilter
    env.flipY = false
    const pm = new THREE.PMREMGenerator(r); this.envRT = pm.fromEquirectangular(this.flipEnv(files.env)); pm.dispose(); env.dispose()
    this.scene.environment = this.envRT.texture; this.scene.environmentIntensity = files.meta.env
    this.build(files, tex); this.net = new Net(this.scene, files.meta.env); this.ballsInit(); this.padInit(files, tex); this.outside()
  }

  // The picture starts at the top; the reflection builder expects the bottom row first and looks along a different axis.
  flipEnv(img) {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d')
    const s = Math.round(img.width * 0.25); x.drawImage(img, -s, 0); x.drawImage(img, img.width - s, 0)
    const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; return t
  }

  build(files, tex) {
    this.noMachine = { value: 0 }
    const g = s => tex(files.grain, false, [1 / s, 1 / s]), m = files.meta
    const std = (c, rough, o = {}) => new THREE.MeshStandardMaterial({ color: lin(...c), roughness: rough, ...o })
    const wood = tex(files.wood, true, [1 / 0.4, 1 / 1.3]), n = (s, k) => ({ normalMap: g(s), normalScale: new THREE.Vector2(k, k) })
    const M = {
      boards: std([0.62, 0.38, 0.19], 0.42, { map: tex(files.boards, true, [1 / 1.2, 1 / 2.4]) }),
      oak: std([0.66, 0.41, 0.205], 0.5, { map: wood }), oakd: std([0.33, 0.185, 0.095], 0.55, { map: wood }),
      vinyl: std([0.2, 0.062, 0.045], 0.55, n(0.16, 0.22)), wall: std([0.72, 0.68, 0.6], 0.92, n(0.9, 0.25)), back: std([0.035, 0.075, 0.08], 0.85, n(0.9, 0.3)),
      lamp: new THREE.MeshBasicMaterial({ color: lin(5, 4.65, 4.1) }), steel: std([0.03, 0.032, 0.036], 0.38, { metalness: 0.6 }), dark: std([0.02, 0.028, 0.04], 0.8, n(0.05, 0.4)),
      cloth: std([0.55, 0.6, 0.58], 0.95, n(0.06, 0.8)), ink: std([0.02, 0.05, 0.2], 0.4), rubber: std([0.015, 0.015, 0.016], 0.7), ball: std([0.88, 0.88, 0.84], 0.5),
      table: std([0.0062, 0.0175, 0.056], 0.42, n(0.045, 0.34)), chrome: std([0.7, 0.7, 0.72], 0.22, { metalness: 1 }), shell: std([0.035, 0.075, 0.08], 0.42), accent: std([0.75, 0.22, 0.03], 0.5),
    }
    paint(M.table, `
      vec2 q = vec2( vW.x, vW.z ), e = vec2( ${TABLE.halfW}, ${TABLE.halfL} ) - abs( q ), w = fwidth( q ) * .6 + 1e-5; float up = smoothstep( .7572 - fwidth( vW.y ), .7586, vW.y );
      float ln = max( 1. - smoothstep( .02 - w.x, .02 + w.x, e.x ), 1. - smoothstep( .02 - w.y, .02 + w.y, e.y ) );
      float cw = max( .0015, w.x * .75 ); ln = max( ln, ( 1. - smoothstep( cw - w.x * .5, cw + w.x * .5, abs( q.x ) ) ) * min( 1., .0015 / cw + .25 ) ) * up;
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .8, .8, .77 ), ln );`, 'roughnessFactor = mix( roughnessFactor, .62, ln );')
    paint(M.vinyl, `
      float sx = abs( abs( abs( vW.x ) - 1.8 ) - .9 ), sw = max( .002, fwidth( vW.x ) * .7 ), sm = ( 1. - smoothstep( sw * .6, sw * 1.2, sx ) ) * min( 1., .002 / sw + .15 );
      float mo = sin( vW.x * 2.1 + sin( vW.z * 1.3 ) * 1.7 ) * sin( vW.z * 1.7 + sin( vW.x * 1.1 ) * 2.1 );
      diffuseColor.rgb *= ( 1. + mo * .05 ) * ( 1. - sm * .5 );`, 'roughnessFactor += mo * .03;')
    const lm = { hall: tex(files.lmHall, true), table: tex(files.lmTable, true) }, k = { hall: m.lm_hall, table: m.lm_table }
    for (const t of Object.values(lm)) { t.channel = 1; t.anisotropy = 2 }
    const made = {}
    files.hall.scene.updateMatrixWorld(true)
    files.hall.scene.traverse(o => {
      if (!o.isMesh) return
      let root = o; while (root.parent && root.parent !== files.hall.scene) root = root.parent
      const grp = root.name.startsWith('table') ? 'table' : 'hall', name = o.material.name, key = grp + name
      if (name !== 'lamp' && !made[key]) { const c = made[key] = M[name].clone(); const was = M[name].onBeforeCompile; c.onBeforeCompile = (s, r) => { was?.call(c, s, r); if (name !== 'vinyl' && name !== 'wall') this.cut(s) }; c.customProgramCacheKey = () => grp + name; c.lightMap = lm[grp]; c.lightMapIntensity = k[grp] * Math.PI }
      o.material = made[key] || M.lamp; o.matrixAutoUpdate = false
    })
    this.scene.add(files.hall.scene)
  }

  // hides the feeding machine, which is part of the hall model
  cut(s) {
    s.uniforms.noMachine = this.noMachine; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCut = ( modelMatrix * vec4( position, 1. ) ).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut; uniform float noMachine;').replace('#include <map_fragment>', 'if ( noMachine > .5 && abs( vCut.x ) < .45 && vCut.z < -1.5 && vCut.z > -2.6 && vCut.y > .003 ) discard;\n#include <map_fragment>')
  }

  // soft daylight and trees behind the windows, never sharp enough to pull the eye
  outside() {
    const m = new THREE.ShaderMaterial({ vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
      fragmentShader: `varying vec3 p; float h( float x ){ return sin( x * 1.3 ) * .5 + sin( x * 2.9 + 1. ) * .28 + sin( x * 6.1 + 2. ) * .14; }
      void main(){ float z = p.y; vec3 sky = mix( vec3( 3.3, 3.45, 4. ), vec3( 2., 2.6, 3.8 ), smoothstep( 1., 6., z ) );
      float a = smoothstep( .5, -.5, z - 2.1 - h( p.x ) * .7 ), b = smoothstep( .45, -.45, z - 1.35 - h( p.x * 1.7 + 4. ) * .5 );
      vec3 c = mix( sky, vec3( 1.7, 2.1, 1.95 ), a * .55 ); c = mix( c, vec3( .9, 1.2, .85 ), b * .55 ); gl_FragColor = vec4( c, 1. );
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })
    const q = new THREE.Mesh(new THREE.PlaneGeometry(22, 9), m); q.position.set(-4.6, 2.5, 0); q.rotation.y = Math.PI / 2; this.scene.add(q)
    // sunlight hanging in the air between each window and its patch on the floor
    const pos = [], uv = [], k = Math.cos(58 * Math.PI / 180) / Math.sin(58 * Math.PI / 180), dx = k * Math.cos(25 * Math.PI / 180), dy = k * Math.sin(25 * Math.PI / 180)
    for (const y of [-4.8, -2.4, 0, 2.4, 4.8]) for (const s of [-0.45, -0.15, 0.15, 0.45]) { // four thin sheets across each window
      const a = [-3.45, y + s, 4.15], b = [-3.45, y + s, 1.15], e = p => [p[0] + dx * p[2], p[1] + dy * p[2], 0], c = e(b), d = e(a)
      const v = [a, b, c, d].map(p => at(p).toArray()), t = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...v[i]); uv.push(...t[i]) }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    this.shafts = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
      fragmentShader: 'varying vec2 u; void main(){ float e = smoothstep( 0., .25, u.x ) * smoothstep( 1., .75, u.x ) * ( 1. - u.y * .75 ); gl_FragColor = vec4( vec3( 1., .86, .66 ) * e * .03, 1. ); }' })); this.shafts.renderOrder = 4; this.scene.add(this.shafts)
  }

  ballsInit() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d')
    x.fillStyle = '#f0efe9'; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#e3e2da'; x.fillRect(0, 254, 1024, 3)
    x.fillStyle = '#1d3a86'; x.textAlign = 'center'; x.font = '700 74px Arial, sans-serif'
    for (const [u, r] of [[256, 0], [768, 0]]) { x.save(); x.translate(u, 178); x.fillText('40+', 0, 0); x.font = '700 40px Arial, sans-serif'; x.fillText('\u2605 \u2605 \u2605', 0, -62); x.font = '700 74px Arial, sans-serif'; x.restore() }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
    this.ballMat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.52, color: lin(1.05, 1.05, 1.05) })
    this.balls = new THREE.InstancedMesh(new THREE.SphereGeometry(R, 40, 26), this.ballMat, 14); this.balls.frustumCulled = false; this.scene.add(this.balls)
    const sh = new THREE.PlaneGeometry(1, 1); sh.rotateX(-Math.PI / 2)
    this.shade = new THREE.InstancedMesh(sh, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: 'varying vec2 u; varying float a; void main(){ u = uv * 2. - 1.; a = instanceColor.r; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1. ); }',
      fragmentShader: 'varying vec2 u; varying float a; void main(){ float d = clamp( 1. - dot( u, u ), 0., 1. ); gl_FragColor = vec4( vec3( 1. - a * d * d * ( 3. - 2. * d ) ), 1. ); }',
    }), 16); this.shade.setColorAt(0, new THREE.Color()); this.shade.frustumCulled = false; this.scene.add(this.shade)
    this.tail = new THREE.InstancedMesh(new THREE.SphereGeometry(R * 0.8, 12, 8), new THREE.MeshBasicMaterial({ color: lin(1.6, 1.25, 0.45), transparent: true, opacity: 0.4, depthWrite: false }), 16); this.tail.frustumCulled = false; this.tail.count = 0; this.scene.add(this.tail)
    const cone = new THREE.CylinderGeometry(R * 0.96, R * 0.35, 1, 20, 1, true), a = new Float32Array(cone.attributes.position.count * 4).fill(1); for (let i = 0; i < a.length / 4; i++) a[i * 4 + 3] = cone.attributes.position.getY(i) + 0.5
    cone.setAttribute('color', new THREE.BufferAttribute(a, 4)); this.streak = new THREE.Mesh(cone, new THREE.MeshBasicMaterial({ color: lin(0.62, 0.62, 0.6), vertexColors: true, transparent: true, depthWrite: false })); this.streak.frustumCulled = false; this.scene.add(this.streak)
  }

  padInit(files, tex) {
    const g = s => ({ normalMap: tex(files.grain, false, [1 / s, 1 / s]), normalScale: new THREE.Vector2(0.4, 0.4) }), std = (c, r, o) => new THREE.MeshStandardMaterial({ color: lin(...c), roughness: r, ...o })
    const [ox, oy, sx, sy] = files.meta.hand, skin = (i, s) => { const t = tex(i, s); t.repeat.set(1 / sx, 1 / sy); t.offset.set(-ox / sx, -oy / sy); return t }
    const M = {
      red: std([0.46, 0.014, 0.018], 0.34, g(0.016)), blk: std([0.02, 0.02, 0.023], 0.32, g(0.016)), sponge: std([0.75, 0.42, 0.09], 0.9), ply1: std([0.62, 0.43, 0.24], 0.55), ply2: std([0.36, 0.21, 0.1], 0.55),
      grip: std([0.72, 0.45, 0.23], 0.48, { map: tex(files.wood, true, [1 / 0.05, 1 / 0.2]) }), hand: std([1.12, 1.05, 1.02], 0.58, { map: skin(files.hand, true), normalMap: skin(files.handN, false), transparent: true }),
    }
    M.hand.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 color; varying float vFade;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFade = color.r;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFade;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.a *= smoothstep( .3, 1., vFade );') }
    this.pad = new THREE.Group(); this.pad.matrixAutoUpdate = false; const s = files.paddle.scene; s.rotation.x = Math.PI / 2 // back to blade axes: x right, y up the blade, z out of the red side
    s.traverse(o => { if (o.isMesh) { o.material = M[o.material.name]; o.frustumCulled = false; if (o.material === M.hand) o.renderOrder = 3 } })
    this.pad.add(s); this.scene.add(this.pad); this.pad.userData.flip = 1
    // the friend's paddle is the same paddle seen from the other end
    this.far = new THREE.Group(); this.far.rotation.y = Math.PI; this.farPad = this.pad.clone(); this.farPad.matrixAutoUpdate = false; this.farPad.userData = { flip: 1 }; this.far.add(this.farPad); this.far.visible = false; this.scene.add(this.far)
  }

  // pose: centre, angle of the face, and where the forearm comes from
  setPaddle(p, pitch, yaw, left, dt, pad = this.pad) {
    const side = left ? -1 : 1, fore = p[0] * side > 0.02 ? 1 : p[0] * side < -0.08 ? -1 : Math.sign(pad.userData.flip) || 1
    pad.userData.flip += (fore - pad.userData.flip) * (1 - Math.exp(-dt * 16))
    const n = V1.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch))
    const el = V2.set(p[0] + side * (0.2 - p[0] * side * 0.22), p[2] - 0.3, -(p[1] - 0.42)), c = V3.set(p[0], p[2], -p[1])
    const y = V4.copy(c).sub(el); y.addScaledVector(n, -y.dot(n)).normalize()
    const a = (1 - pad.userData.flip) * Math.PI / 2; const z = V5.copy(n).applyAxisAngle(y, side * a), x = V6.crossVectors(y, z)
    pad.matrix.makeBasis(x.multiplyScalar(side), y, z).setPosition(c); pad.matrixWorldNeedsUpdate = true
  }

  // a match has a friend at the far end instead of the feeding machine
  setMatch(on) { this.far.visible = on; this.noMachine.value = on ? 1 : 0 }

  setBalls(list, f, trail, live, pads = []) {
    let i = 0, s = 0; const shade = (x, y, z, h, a) => { const w = 0.05 + h * 0.34; O.position.set(x, y, z); O.quaternion.identity(); O.scale.set(w, 1, w); O.updateMatrix(); this.shade.setMatrixAt(s, O.matrix); this.shade.setColorAt(s++, C.setRGB(a, a, a)) }
    for (const b of list) {
      if (i >= 14) break
      const p = b.p.map((v, k) => b.prev[k] + (v - b.prev[k]) * (b.still ? 1 : f) + (b.off ? b.off[k] : 0)); at(p, O.position); O.quaternion.set(b.q[0], b.q[2], -b.q[1], b.q[3]); O.scale.setScalar(1); O.updateMatrix(); this.balls.setMatrixAt(i++, O.matrix)
      // light comes mostly from the lamps and a little from the windows on the left
      const over = (h, top) => { const x = p[0] + h * 0.22; return top ? Math.abs(x) < TABLE.halfW - 0.01 && Math.abs(p[1]) < TABLE.halfL - 0.01 : true }
      const ht = p[2] - TABLE.top - R, hf = p[2] - R
      if (ht > -0.01 && over(ht, true)) shade(p[0] + ht * 0.22, TABLE.top + 0.0006, -p[1], ht, 0.62 / (1 + ht * 5)); else if (hf < 1.6) shade(p[0] + hf * 0.22, 0.0015, -p[1], hf, 0.6 / (1 + hf * 5))
    }
    for (const pad of pads) { const over = Math.abs(pad.y) < TABLE.halfL + 0.05 && Math.abs(pad.x) < TABLE.halfW, h = pad.z - (over ? TABLE.top : 0); O.position.set(pad.x + h * 0.15, over ? TABLE.top + 0.0006 : 0.0015, -pad.y); O.quaternion.identity(); O.scale.set(0.2 + h * 0.3, 1, 0.12 + h * 0.3); O.updateMatrix(); this.shade.setMatrixAt(s, O.matrix); const a = 0.34 / (1 + h * 1.6); this.shade.setColorAt(s++, C.setRGB(a, a, a)) }
    // the eye, like a camera, sees a fast ball as a short streak
    const sp = live && !live.still ? Math.hypot(...live.v) : 0; this.streak.visible = sp > 2.5 && !trail
    if (this.streak.visible) {
      const len = Math.min(0.2, sp / 75), p = live.p.map((v, k) => live.prev[k] + (v - live.prev[k]) * f + (live.off ? live.off[k] : 0)); at(live.v, V1).divideScalar(sp); at(p, this.streak.position).addScaledVector(V1, -len / 2)
      this.streak.quaternion.setFromUnitVectors(UP, V1); this.streak.scale.set(1, len, 1); this.streak.material.opacity = Math.min(0.5, sp * 0.045)
    }
    this.balls.count = i; this.balls.instanceMatrix.needsUpdate = true; this.shade.count = s; this.shade.instanceMatrix.needsUpdate = true; this.shade.instanceColor.needsUpdate = true
    let k = 0; if (trail) for (const p of trail) { at(p, O.position); O.quaternion.identity(); O.scale.setScalar((k + 1) / trail.length); O.updateMatrix(); this.tail.setMatrixAt(k++, O.matrix) }
    this.tail.count = k; this.tail.instanceMatrix.needsUpdate = true
  }

  playerEye() { // upright screens stand further back and higher, so both side lines stay in view
    const a = this.cam.aspect, t = Math.min(1, Math.max(0, (1.45 - a) / (1.45 - 0.46))), m = (x, y) => x + (y - x) * t
    return { p: [0, m(-3.35, -4.3), m(1.95, 2.35)], t: [0, m(0.55, 0.45), m(0.86, 0.93)], f: m(42, 60) }
  }

  resize(w, h) { this.w = w; this.h = h; this.gl.setPixelRatio(Math.min(this.cap, devicePixelRatio || 1) * this.scale); this.gl.setSize(w, h, false); this.cam.aspect = w / h }

  render(dt, padX) {
    const to = this.view || this.playerEye(), k = this.still || this.jump ? 1 : 1 - Math.exp(-dt * 5); this.jump = false
    for (let i = 0; i < 3; i++) { this.eye.p[i] += (to.p[i] - this.eye.p[i]) * k; this.eye.t[i] += (to.t[i] - this.eye.t[i]) * k } this.eye.f += (to.f - this.eye.f) * k
    this.sway += ((this.still || this.view ? 0 : padX * 0.05) - this.sway) * (1 - Math.exp(-dt * 4))
    at(this.eye.p, this.cam.position); this.cam.position.x += this.sway; at(this.eye.t, this.lookAt); this.lookAt.x += this.sway * 0.4
    const wide = this.cam.aspect < 1 && this.view ? 1.35 : 1; this.cam.fov = Math.min(80, this.eye.f * wide); this.cam.updateProjectionMatrix(); this.cam.lookAt(this.lookAt)
    this.net.update(dt); this.gl.render(this.scene, this.cam)
  }
}
const UP = new THREE.Vector3(0, 1, 0), O = new THREE.Object3D(), C = new THREE.Color(), [V1, V2, V3, V4, V5, V6] = Array.from({ length: 6 }, () => new THREE.Vector3())

function paint(m, color, rough) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = ( modelMatrix * vec4( position, 1. ) ).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <map_fragment>', '#include <map_fragment>\n' + color).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough)
  }
}

// Woven net and white band. Both bend where the ball hits.
class Net {
  constructor(scene, light) {
    const px = 128, c = document.createElement('canvas'); c.width = c.height = px * 2; const x = c.getContext('2d'), w = 17
    const cord = (vert, at, over) => { const g = vert ? x.createLinearGradient(at - w / 2, 0, at + w / 2, 0) : x.createLinearGradient(0, at - w / 2, 0, at + w / 2); g.addColorStop(0, '#0c1016'); g.addColorStop(0.45, '#5a6776'); g.addColorStop(1, '#0a0d12'); x.fillStyle = g; for (const [a, b] of over) vert ? x.fillRect(at - w / 2, a, w, b - a) : x.fillRect(a, at - w / 2, b - a, w) }
    const h = px / 2, all = px * 2 // vertical cords pass over one crossing and under the next
    cord(false, h, [[0, all]]); cord(false, h + px, [[0, all]]); cord(true, h, [[0, h + px - w / 2], [h + px + w / 2, all]]); cord(true, h + px, [[0, h - w / 2], [h + w / 2, all]])
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8
    const W = (NET.halfW - 0.014) * 2, H = NET.h - NET.band; this.W = W; t.repeat.set(W / 0.022, H / 0.022)
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H, 60, 6), new THREE.MeshStandardMaterial({ map: t, color: lin(0.32, 0.36, 0.42), roughness: 0.85, transparent: true, side: THREE.DoubleSide, depthWrite: false }))
    this.mesh.geometry.translate(0, TABLE.top + 0.002 + H / 2, 0); this.mesh.renderOrder = 1; scene.add(this.mesh)
    const s = new THREE.Shape(), a = 0.0024, z = NET.band; s.moveTo(-a, 0); s.lineTo(-a, z - a); s.absarc(0, z - a, a, Math.PI, 0, true); s.lineTo(a, 0)
    const g = new THREE.ExtrudeGeometry(s, { depth: W + 0.012, steps: 60, bevelEnabled: false, curveSegments: 5 }); g.translate(0, TABLE.top + NET.h - z, -W / 2 - 0.006); g.rotateY(Math.PI / 2)
    this.band = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: lin(0.92, 0.91, 0.87), roughness: 0.88, envMapIntensity: light * 2, emissive: lin(0.16, 0.16, 0.15) })); scene.add(this.band)
    this.parts = [this.mesh, this.band].map(m => ({ m, base: m.geometry.attributes.position.array.slice() })); this.hits = []; this.calm = true
    for (const m of [this.mesh, this.band]) m.frustumCulled = false
  }
  hit(p, speed, dir) { this.hits.push({ x: p[0], t: 0, a: Math.min(0.055, 0.008 + speed * 0.006) * dir }); if (this.hits.length > 3) this.hits.shift(); this.calm = false }
  update(dt) {
    if (this.calm) return
    for (const h of this.hits) h.t += dt; this.hits = this.hits.filter(h => h.t < 1.3); this.calm = !this.hits.length
    for (const { m, base } of this.parts) {
      const q = m.geometry.attributes.position
      for (let i = 0; i < q.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1], v = Math.max(0, (y - TABLE.top) / NET.h), ends = Math.max(0, 1 - (x / (this.W / 2)) ** 2); let d = 0
        for (const h of this.hits) d += h.a * Math.cos(h.t * 34) * Math.exp(-h.t * 5) * Math.exp(-(((x - h.x) / 0.22) ** 2))
        q.array[i * 3 + 2] = base[i * 3 + 2] - d * v * ends
      }
      q.needsUpdate = true
    }
  }
}
