import * as T from '../evermile/vendor/three.module.js'
import { mergeGeometries } from '../evermile/vendor/utils/BufferGeometryUtils.js'
import { HDRLoader } from '/football/media/HDRLoader.js'
import { edge, end } from './play.js'
const V = T.Vector3,
  pi = Math.PI
let seed = 6097
function rand() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return seed / 4294967296
}
function fabric(w, h, paint) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  paint(c.getContext('2d'), w, h)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 8
  return t
}
function solid(color, params = {}) {
  return new T.MeshStandardMaterial({ color, roughness: 0.85, ...params })
}
function plane(scene, w, h, mat, y) {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), mat)
  m.rotation.x = -pi / 2
  m.position.y = y
  m.receiveShadow = true
  scene.add(m)
  return m
}
export async function ground(scene, renderer, mobile) {
  const loader = new T.TextureLoader()
  const [map, normalMap, sky] = await Promise.all([
    loader.loadAsync('/football/media/Diffuse.jpg'),
    loader.loadAsync('/football/media/nor_gl.jpg'),
    new HDRLoader().loadAsync('/football/media/clouds.bin'),
  ])
  sky.mapping = T.EquirectangularReflectionMapping
  scene.background = sky
  scene.environment = sky
  scene.backgroundIntensity = 0.82
  scene.environmentIntensity = 0.48
  scene.fog = new T.FogExp2('#c9d3da', 0.0041)
  const sun = new T.DirectionalLight('#ffe1ac', 3.65)
  sun.castShadow = true
  sun.position.set(52, 48, -46)
  scene.add(sun, sun.target)
  const size = mobile ? 2048 : 4096
  sun.shadow.mapSize.set(size, size)
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 0.5, far: 190 })
  sun.shadow.bias = -0.00018
  sun.shadow.normalBias = 0.016
  sun.shadow.radius = 3
  scene.add(new T.HemisphereLight('#d4e6ff', '#95995a', 1.07))
  map.colorSpace = T.SRGBColorSpace
  for (const t of [map, normalMap]) {
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.repeat.set(12, 16)
    t.anisotropy = 8
  }
  const grass = solid('#ffffff', { map, normalMap, normalScale: new T.Vector2(0.48, 0.48) })
  grass.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec2 site;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nsite=vec2(position.x,-position.y);',
      )
    s.fragmentShader =
      'varying vec2 site;\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
    vec2 q=site;
    float cut=smoothstep(-.07,.07,sin(q.y*.5983986+.003*sin(q.x*.9)));
    float rut=exp(-pow((52.5-abs(q.y)-2.)*.38,2.)-q.x*q.x*.049);
    float l=dot(diffuseColor.rgb,vec3(.26,.67,.07));
    float stripe=.91+.12*cut+.026*sin(q.x*1.5)+.018*sin(q.y*32.);
    vec3 turf=mix(vec3(.27,.69,.175),vec3(.29,.79,.22),cut);
    diffuseColor.rgb=mix(turf,vec3(.78,.66,.29),rut*.59)*(.039+l*.76)*stripe;
   `.replace('pow((52.5-abs(q.y)-2.)*.38,2.)', 'pow(abs(50.5-abs(q.y))*.38,2.)'),
      )
  }
  plane(scene, 108, 144, grass, 0)
  const lines = fabric(mobile ? 2048 : 3072, mobile ? 3072 : 4608, (g, w, h) => {
    g.translate(w / 2, h / 2)
    g.scale(w / 72, h / 108)
    g.lineWidth = 0.115
    g.strokeStyle = 'white'
    g.fillStyle = 'white'
    const arc = (x, z, r, a = 0, b = pi * 2) => {
      g.beginPath()
      g.arc(x, z, r, a, b)
      if (r < 0.3) g.fill()
      else g.stroke()
    }
    g.strokeRect(-34, -52.5, 68, 105)
    g.fillRect(-34, -0.058, 68, 0.116)
    arc(0, 0, 9.15)
    arc(0, 0, 0.17)
    for (let i = 0; i < 2; i++) {
      g.strokeRect(-20.16, -52.5, 40.32, 16.5)
      g.strokeRect(-9.16, -52.5, 18.32, 5.5)
      arc(0, -41.5, 0.16)
      const a = Math.asin(5.5 / 9.15)
      arc(0, -41.5, 9.15, a, pi - a)
      arc(-34, -52.5, 1, 0, pi / 2)
      arc(34, -52.5, 1, pi / 2, pi)
      g.rotate(pi)
    }
  })
  plane(
    scene,
    72,
    108,
    solid('#e9eae2', { map: lines, transparent: true, opacity: 0.91, depthWrite: false }),
    0.004,
  )
  const updateBlades = blades(scene, mobile)
  return (cam, b) => {
    const x = Math.round(b.x / 3) * 3,
      z = Math.round(b.z / 3) * 3
    sun.position.set(x + 52, 48, z - 46)
    sun.target.position.set(x, 0, z)
    updateBlades(cam, b)
  }
}
function blades(scene, mobile) {
  const geometry = new T.InstancedBufferGeometry(),
    count = mobile ? 34000 : 134000
  const attr = (n, a) => geometry.setAttribute(n, new T.Float32BufferAttribute(a, 3))
  attr('position', [-0.002, 0, -0.002, 0.002, 0, 0.002, 0.007, 0.025, -0.002])
  attr('normal', [0, 1, 0, 0, 1, 0, 0, 1, 0])
  const coords = Float32Array.from({ length: count * 4 }, rand)
  geometry.setAttribute('tuft', new T.InstancedBufferAttribute(coords, 4))
  geometry.instanceCount = count
  const material = new T.MeshLambertMaterial({ color: '#6d9a55', side: T.DoubleSide }),
    focus = { value: new T.Vector2() }
  material.onBeforeCompile = (s) => {
    s.uniforms.focus = focus
    s.vertexShader =
      'uniform vec2 focus;attribute vec4 tuft;varying float tone;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
   vec2 v=mod(tuft.xy*16.-focus+8.,16.)-8.;
   float k=1.-smoothstep(4.,7.97,length(v));
   vec3 transformed=position*k;
   transformed.y*=.46+.6*tuft.z;
   transformed.z+=transformed.y*(tuft.w-.5);
   transformed.xz+=focus+v;
   tone=(.55+.26*tuft.w+10.*position.y)*(.85+.15*step(0.,sin(transformed.z*.5984)));
  `,
      )
    s.fragmentShader =
      'varying float tone;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        '#include <color_fragment>\ndiffuseColor.rgb*=tone;',
      )
  }
  const patch = new T.Mesh(geometry, material)
  patch.frustumCulled = false
  patch.receiveShadow = true
  scene.add(patch)
  return (c, b) => {
    patch.visible = c.position.y < 8
    focus.value.set(b.x * 0.54 + c.position.x * 0.46, b.z * 0.54 + c.position.z * 0.46)
  }
}
function beams(scene) {
  const pieces = new Map(),
    dummy = new T.Object3D(),
    up = new V(0, 1, 0)
  function put(m, g, pos, rot) {
    dummy.position.copy(pos)
    dummy.quaternion.identity()
    if (rot) dummy.quaternion.copy(rot)
    dummy.updateMatrix()
    g.applyMatrix4(dummy.matrix)
    if (!pieces.has(m)) pieces.set(m, [])
    pieces.get(m).push(g)
  }
  return {
    box(m, x, y, z, w, h, d, a = 0, r = 0) {
      put(
        m,
        new T.BoxGeometry(w, h, d),
        new V(x, y, z),
        new T.Quaternion().setFromEuler(new T.Euler(r, a, 0, 'YXZ')),
      )
    },
    tube(m, a, b, r) {
      const axis = b.clone().sub(a)
      put(
        m,
        new T.CylinderGeometry(r, r, axis.length(), 8),
        a.clone().lerp(b, 0.5),
        new T.Quaternion().setFromUnitVectors(up, axis.normalize()),
      )
    },
    finish(cast = false) {
      for (const [m, geos] of pieces) {
        const mesh = new T.Mesh(mergeGeometries(geos), m)
        mesh.receiveShadow = true
        mesh.castShadow = cast
        scene.add(mesh)
        for (const g of geos) g.dispose()
      }
    },
  }
}
export function stadium(scene, mobile, atlas) {
  const first = scene.children.length
  const { box, tube, finish } = beams(scene)
  const concrete = solid('#475462'),
    rail = solid('#92a0a8', { metalness: 0.47 }),
    slate = solid('#172437'),
    shade = solid('#283440'),
    roof = solid('#9da7aa'),
    glass = solid('#203244', { metalness: 0.5, roughness: 0.23 })
  const lamp = new T.MeshBasicMaterial({ color: '#fffbe7', toneMapped: false })
  const banner = new T.MeshBasicMaterial({
    map: fabric(2048, 128, (g, w, h) => {
      g.fillStyle = '#08162b'
      g.fillRect(0, 0, w, h)
      g.font = 'italic 900 68px Arial'
      g.textAlign = 'center'
      for (let i = 0; i < 4; i++) {
        g.fillStyle = i % 2 ? '#f4f2e4' : '#ffc744'
        g.fillText(i % 2 ? 'NORTH  /  SOL' : 'HISAN ALI', 256 + i * 512, 89)
      }
    }),
  })
  const crowd = [],
    seatColors = [
      '#9b2338',
      '#dd3647',
      '#93263b',
      '#f9e8db',
      '#c8c4bb',
      '#192939',
      '#273d51',
      '#38495a',
      '#c18f52',
    ]
  for (let side = 0; side < 4; side++) {
    const a = (side * pi) / 2,
      depth = side % 2 ? 42 : 61,
      width = side % 2 ? 119 : 82
    const point = (x, y, z) => new V(x, y, -depth - z).applyAxisAngle(new V(0, 1, 0), a)
    const block = (m, x, y, z, w, h, d, r = 0) => {
      const v = point(x, y, z)
      box(m, v.x, y, v.z, w, h, d, a, r)
    }
    const strut = (m, x, y, z, u, v, w, r) => tube(m, point(x, y, z), point(u, v, w), r)
    for (let i = 0; i < Math.ceil(width / 18); i++) {
      const n = Math.ceil(width / 18),
        span = width / n
      block(banner, (i + 0.5) * span - width / 2, 0.54, -3.35, span, 1.03, 0.16)
    }
    block(slate, 0, 0.78, 0, width, 1.56, 0.55)
    block(glass, 0, 9.5, 12.4, width + 14, 3, 0.8)
    for (let x = -width / 2; x < width / 2; x += 3) block(rail, x, 9.45, 11.95, 0.09, 2.7, 0.15)
    for (const y of [8.36, 10.62]) block(rail, 0, y, 11.86, width + 12, 0.13, 1)
    for (let k = 0; k < 6; k++) {
      const section = (width + 12) / 6
      block(banner, (k - 2.5) * section, 11.26, 11.9, section, 0.94, 0.35)
    }
    for (let row = 0; row < 32; row++) {
      const top = row >= 15,
        z = row * 0.79 + (top ? 1.35 : 0),
        y = 1.46 + row * 0.475 + (top ? 3.1 : 0)
      const w = width + z * 1.94
      block(concrete, 0, y - 0.25, z, w, 0.54, 0.82)
      const seats = Math.floor(w / 0.535)
      for (let j = 0; j < seats; j++) {
        const x = (j - seats / 2) * 0.59,
          k = Math.abs((x / (w / 2)) * 9) % 1
        if (k < 0.064 || rand() < 0.022) continue
        if (row % 16 < 3 && k > 0.82 && k < 1) continue
        const v = point(x + (rand() - 0.5) * 0.14, y + rand() * 0.18, z)
        const color = seatColors[Math.floor(rand() * (side === 0 ? 4 : seatColors.length))]
        crowd.push({ v, color, angle: a, scale: 0.88 + 0.23 * rand() })
      }
    }
    block(slate, 0, 12, 28, width + 54, 25, 0.5)
    block(roof, 0, 24.1, 11, width + 47, 0.44, 35, 0.069)
    block(shade, 0, 22.93, -6.3, width + 12, 0.98, 0.85)
    for (let x = -width / 2; x < width / 2; x += 5) {
      block(lamp, x, 22.45, -6.36, 3.85, 0.36, 0.8)
      strut(rail, x, 22.5, -6, x, 24.7, 26, 0.115)
      strut(rail, x, 20.05, 26, x, 22.5, -6, 0.12)
      for (let j = 0; j < 8; j++)
        strut(rail, x, 22.5 - 0.3 * j, -6 + j * 4, x, 22.5 + 0.275 * (j + 1), -2 + j * 4, 0.063)
    }
    for (let x = -width / 2; x < width / 2; x += 12) {
      strut(rail, x, 0, 26, x, 25, 26, 0.28)
      strut(rail, x, 1.4, 0.1, x, 2.12, 0.1, 0.032)
    }
    strut(rail, -width / 2, 2.12, 0.1, width / 2, 2.12, 0.1, 0.037)
  }
  finish()
  const clock = { value: 0 },
    roar = { value: 0 }
  const geometry = new T.PlaneGeometry(0.92, 1.43)
  geometry.translate(0, 0.71, 0)
  const material = new T.MeshBasicMaterial({ map: atlas, alphaTest: 0.38, side: T.DoubleSide })
  material.onBeforeCompile = (s) => {
    s.uniforms.crowdTime = clock
    s.uniforms.roar = roar
    s.vertexShader =
      'uniform float crowdTime,roar;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
     float phase=float(gl_InstanceID)*34.61;
     float cell=floor(32.*fract(sin(phase)*421.86));
     vMapUv=(vMapUv+vec2(mod(cell,8.),floor(cell/8.)))/vec2(8.,4.);
     transformed.y+=(.024+roar*.28)*max(0.,sin(phase+crowdTime*(2.1+sin(phase))));
     transformed.x+=.037*sin(phase+crowdTime);
   `,
      )
  }
  const fans = new T.InstancedMesh(geometry, material, crowd.length)
  const obj = new T.Object3D()
  crowd.forEach(({ v, color, angle, scale }, i) => {
    obj.position.copy(v)
    obj.rotation.y = angle
    obj.scale.setScalar(scale)
    obj.updateMatrix()
    fans.setMatrixAt(i, obj.matrix)
    fans.setColorAt(
      i,
      new T.Color(color).lerp(new T.Color(0xffffff), 0.63).multiplyScalar(0.31 + 0.54 * rand()),
    )
  })
  scene.add(fans)
  // Prevent the camera-side grandstand and end wall from blocking the ball.
  const cutX = new T.Plane(new V(1, 0, 0), 200),
    cutZ = new T.Plane(new V(0, 0, 1), 200)
  for (const mesh of scene.children.slice(first)) mesh.material.clippingPlanes = [cutX, cutZ]
  return (t, goal, cam) => {
    cutX.constant = cam.position.x < -37 ? 37 : 200
    cutZ.constant = cam.position.z < -56 ? 56 : 200
    clock.value = t
    roar.value = T.MathUtils.damp(roar.value, goal ? 1 : 0, 4, 0.016)
  }
}
export function goals(scene) {
  const { tube, finish } = beams(scene),
    paint = solid('#fffcf5'),
    wire = solid('#a9afb5')
  const nets = []
  for (const d of [-1, 1]) {
    const z = end * d
    for (const x of [-3.72, 3.72]) {
      tube(paint, new V(x, 0, z), new V(x, 2.5, z), 0.06)
      tube(wire, new V(x, 0, z), new V(x, 0, z + d * 2.25), 0.04)
      tube(wire, new V(x, 0, z + d * 2.25), new V(x, 2.45, z + d * 1.58), 0.025)
    }
    tube(paint, new V(-3.72, 2.5, z), new V(3.72, 2.5, z), 0.06)
    const coords = []
    function net(a, b, c, e, n, m) {
      for (let j = 0; j < 2; j++) {
        for (let i = 0; i <= n; i++) {
          const start = a.clone().lerp(b, i / n),
            stop = c.clone().lerp(e, i / n)
          for (let k = 0; k < m; k++)
            coords.push(
              ...start
                .clone()
                .lerp(stop, k / m)
                .toArray(),
              ...start
                .clone()
                .lerp(stop, (k + 1) / m)
                .toArray(),
            )
        }
        ;[b, c] = [c, b]
        ;[m, n] = [n, m]
      }
    }
    const rear = (x, y) => new V(x, y, z + (y ? 1.58 : 2.25) * d),
      front = (x, y) => new V(x, y, z)
    net(rear(-3.72, 0), rear(3.72, 0), rear(-3.72, 2.48), rear(3.72, 2.48), 70, 24)
    net(front(-3.72, 2.48), front(3.72, 2.48), rear(-3.72, 2.48), rear(3.72, 2.48), 70, 15)
    for (const x of [-3.72, 3.72]) net(front(x, 0), rear(x, 0), front(x, 2.48), rear(x, 2.48), 18, 24)
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
    const lines = new T.LineSegments(
      g,
      new T.LineBasicMaterial({ color: '#fdfdfa', transparent: true, opacity: 0.68 }),
    )
    scene.add(lines)
    nets.push({ d, z, coords, g, lines })
    for (const x of [-edge, edge]) {
      tube(paint, new V(x, 0, z), new V(x, 1.52, z), 0.019)
      const flag = new T.Mesh(new T.PlaneGeometry(0.42, 0.29), solid('#ff4e31', { side: T.DoubleSide }))
      flag.position.set(x + Math.sign(x) * 0.21, 1.36, z)
      scene.add(flag)
    }
  }
  finish(true)
  return (b, goal, delay, cam) => {
    for (const n of nets) {
      const distance = Math.hypot(cam.position.x, cam.position.y, cam.position.z - n.z)
      n.lines.material.opacity = T.MathUtils.clamp(3.2 / distance, 0.055, 0.47)
      if (!goal && !n.moving) continue
      n.moving = goal
      const a = n.g.attributes.position,
        c = n.coords,
        t = 3.4 - delay
      const force = goal && b.z * n.d > 52.7 ? 0.57 * Math.exp(-t * 2.3) * Math.sin(18 * t) : 0
      for (let i = 0; i < c.length; i += 3)
        a.array[i + 2] =
          c[i + 2] +
          force *
            n.d *
            Math.min(1, Math.abs(c[i + 2] - n.z), c[i + 1]) *
            Math.exp(-0.42 * ((b.x - c[i]) ** 2 + (b.y - c[i + 1]) ** 2))
      a.needsUpdate = true
    }
  }
}
