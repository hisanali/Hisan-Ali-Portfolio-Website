import * as T from '../evermile/vendor/three.module.js'
import { radius } from './play.js'
// Spherical Voronoi pattern. Recess the shell at each seam before computing normals.
export function ballMesh() {
  const sites = [],
    gold = Math.PI * (3 - Math.sqrt(5)),
    v = new T.Vector3()
  for (let i = 0; i < 24; i++) {
    const y = (i + 0.5) / 12 - 1,
      h = Math.sqrt(1 - y * y)
    const n = new T.Vector3(h * Math.sin(i * gold), y, h * Math.cos(i * gold))
    const tangent = new T.Vector3(n.z, 0, -n.x).normalize()
    sites.push({ n, tangent, up: new T.Vector3().crossVectors(n, tangent) })
  }
  const shell = new T.SphereGeometry(radius, 160, 112)
  function panel(v) {
    let best = -2,
      second = -2,
      id = 0
    for (let j = 0; j < sites.length; j++) {
      const t = v.dot(sites[j].n)
      if (t > best) {
        second = best
        best = t
        id = j
      } else if (t > second) second = t
    }
    return [id, best - second]
  }
  const pos = shell.attributes.position
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize()
    const gap = panel(v)[1]
    v.multiplyScalar(radius - 0.00098 * Math.exp(-gap * 196))
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  shell.computeVertexNormals()
  const w = 1024,
    h = 512,
    c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d'),
    img = g.createImageData(w, h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const a = (x / w) * Math.PI * 2,
        b = (y / h) * Math.PI
      v.set(-Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b))
      const [id, gap] = panel(v),
        p = sites[id],
        u = v.dot(p.tangent),
        t = v.dot(p.up)
      const wave = Math.abs(t + 0.13 * Math.sin(6 * u))
      const dark = id % 3 === 0 && wave < 0.135 + u * 0.19
      const rgb =
        gap < 0.0025
          ? [79, 85, 91]
          : dark
            ? [9, 23, 47]
            : id % 3 === 0 && wave < 0.17 + u * 0.19
              ? [255, 67, 24]
              : id % 3 === 1 && Math.abs(u) < 0.065 && Math.abs(t) < 0.04
                ? [20, 42, 58]
                : [251, 251, 244]
      const k = (x + Math.sin(y * 2)) % 4 < 1 && y % 4 === 0 ? 0.84 : 1,
        i = (x + y * w) * 4
      img.data.set([rgb[0] * k, rgb[1] * k, rgb[2] * k, 255], i)
    }
  g.putImageData(img, 0, 0)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 8
  const m = new T.Mesh(
    shell,
    new T.MeshPhysicalMaterial({
      map: tex,
      bumpMap: tex,
      bumpScale: 0.00019,
      roughness: 0.48,
      clearcoat: 0.12,
    }),
  )
  m.castShadow = m.receiveShadow = true
  return m
}
export function contact(scene) {
  const c = document.createElement('canvas')
  c.width = c.height = 96
  const ctx = c.getContext('2d'),
    r = ctx.createRadialGradient(48, 48, 0, 48, 48, 48)
  r.addColorStop(0, 'rgba(0,0,0,.88)')
  r.addColorStop(0.42, 'rgba(0,0,0,.43)')
  r.addColorStop(1, 'transparent')
  ctx.fillStyle = r
  ctx.fillRect(0, 0, 96, 96)
  const map = new T.CanvasTexture(c),
    quad = new T.PlaneGeometry(1, 1)
  return (w, h) => {
    const m = new T.Mesh(quad, new T.MeshBasicMaterial({ map, depthWrite: false, transparent: true }))
    m.rotation.x = -Math.PI / 2
    m.scale.set(w, h, 1)
    m.renderOrder = 2
    scene.add(m)
    return (pos, alpha) => {
      m.position.set(pos.x, 0.009, pos.z)
      m.material.opacity = alpha
      m.visible = alpha > 0.015
    }
  }
}
export function audio() {
  let ac, noise, master
  return (type, strength = 1) => {
    if (type === 'init' && !ac) {
      ac = new AudioContext()
      master = ac.createGain()
      master.connect(ac.destination)
      noise = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate)
      const wave = noise.getChannelData(0)
      for (let i = 0; i < wave.length; i++) wave[i] = Math.random() * 2 - 1
      const crowd = ac.createBufferSource(),
        filter = ac.createBiquadFilter(),
        gain = ac.createGain()
      crowd.buffer = noise
      crowd.loop = true
      filter.type = 'bandpass'
      filter.frequency.value = 570
      filter.Q.value = 0.72
      gain.gain.value = 0.065
      crowd.connect(filter).connect(gain).connect(master)
      crowd.start()
    }
    if (!ac) return
    if (type === 'mute') {
      master.gain.value = strength
      return
    }
    if (type === 'init') {
      ac.resume()
      return
    }
    const now = ac.currentTime,
      whistle = type === 'whistle',
      goal = type === 'goal'
    const src = goal ? ac.createBufferSource() : ac.createOscillator(),
      gain = ac.createGain()
    const len = goal ? 3 : whistle ? 0.43 : 0.135
    if (goal) {
      src.buffer = noise
      const lp = ac.createBiquadFilter()
      lp.frequency.value = 1270
      src.connect(lp).connect(gain)
    } else {
      src.frequency.setValueAtTime(whistle ? 1970 : 175, now)
      src.frequency.exponentialRampToValueAtTime(whistle ? 2230 : 43, now + len * 0.7)
      src.connect(gain)
    }
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(
      strength * (goal ? 0.45 : whistle ? 0.21 : 0.6),
      now + (goal ? 0.38 : 0.008),
    )
    gain.gain.exponentialRampToValueAtTime(0.0001, now + len)
    gain.connect(master)
    src.start(now)
    src.stop(now + len)
  }
}
