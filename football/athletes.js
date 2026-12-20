import * as T from '../evermile/vendor/three.module.js'
import { GLTFLoader } from '../evermile/vendor/loaders/GLTFLoader.js'
import { clone } from '../evermile/vendor/utils/SkeletonUtils.js'
const V = T.Vector3,
  Q = T.Quaternion,
  { clamp, damp } = T.MathUtils
const files = ['bryce', 'brian', 'remy'],
  loader = new GLTFLoader()
const key = (o) => o.name.replace(/^mixamorig:?/, '')
export async function academy() {
  const clips = await fetch('./media/steps.json').then((r) => r.json())
  return Promise.all(
    files.map(async (file) => {
      const { scene } = await loader.loadAsync('./media/' + file + '.glb')
      scene.updateMatrixWorld(true)
      const bind = {},
        bones = []
      scene.traverse((o) => {
        if (!o.isBone) return
        bones.push(o)
        bind[key(o)] = o.getWorldQuaternion(new Q())
      })
      const hip = bones.find((o) => key(o) === 'Hips'),
        height = hip.getWorldPosition(new V()).y
      const library = {}
      // Express the captured joint deltas in the bind frame of each new skeleton.
      for (const [name, data] of Object.entries(clips)) {
        const times = data.root.map((_, i) => i / data.fps),
          tracks = []
        const duration = times.at(-1)
        for (const bone of bones) {
          const id = key(bone),
            src = data.q[id]
          if (!src) continue
          const parent = bone.parent,
            base = parent.getWorldQuaternion(new Q()),
            parentTrack = data.q[key(parent)]
          const values = [],
            prev = new Q()
          for (let i = 0; i < times.length; i++) {
            const world = new Q().fromArray(src, 4 * i).multiply(bind[id])
            const basis = parentTrack ? new Q().fromArray(parentTrack, 4 * i).multiply(base) : base.clone()
            const local = basis.invert().multiply(world).normalize()
            if (local.dot(prev) < 0) local.set(-local.x, -local.y, -local.z, -local.w)
            values.push(...local.toArray())
            prev.copy(local)
          }
          tracks.push(new T.QuaternionKeyframeTrack(bone.name + '.quaternion', times, values))
        }
        const root = data.root,
          positions = [],
          start = root[0],
          end = root.at(-1)
        root.forEach(([x, y, z], i) => {
          const f = i / (root.length - 1)
          const sway = clamp(x - start[0] - (end[0] - start[0]) * f, -0.1, 0.1)
          const shift = clamp(z - start[2] - (end[2] - start[2]) * f, -0.09, 0.09)
          const point = new V(sway, height * y, shift)
          positions.push(...hip.parent.worldToLocal(point).toArray())
        })
        tracks.push(new T.VectorKeyframeTrack(hip.name + '.position', times, positions))
        library[name] = new T.AnimationClip(name, duration, tracks)
      }
      return { scene, library }
    }),
  )
}
function jersey(p, main, detail) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = main
  g.fillRect(0, 0, 1024, 512)
  g.fillStyle = '#ffffff10'
  for (let i = 0; i < 1024; i += 13) g.fillRect(i, 0, 3, 512)
  g.fillStyle = '#00000016'
  for (let x = 0; x < 1024; x += 5) for (let y = 0; y < 512; y += 6) g.fillRect(x + (y % 4), y, 1, 2)
  g.fillStyle = detail
  for (const x of [0, 512]) {
    g.fillRect(x, 0, 512, 13)
    for (const k of [0, 1]) {
      g.save()
      g.translate(x + 256, 16)
      g.scale(k ? -1 : 1, 1)
      g.beginPath()
      g.moveTo(75, 0)
      g.lineTo(256, 64)
      g.lineTo(256, 89)
      g.lineTo(75, 9)
      g.fill()
      g.restore()
    }
  }
  g.textAlign = 'center'
  g.font = '900 177px Arial'
  g.fillText(p.number, 768, 332, 235)
  g.font = 'bold 37px Arial'
  g.fillText(p.name.toUpperCase(), 768, 158, 252)
  g.font = '900 46px Arial'
  g.fillText(p.side ? 'SOL' : 'NORTH', 256, 252, 193)
  g.beginPath()
  g.moveTo(163, 129)
  g.lineTo(205, 129)
  g.lineTo(202, 163)
  g.lineTo(184, 180)
  g.lineTo(166, 163)
  g.fill()
  g.fillStyle = main
  g.font = '900 24px Arial'
  g.fillText(p.side ? 'S' : 'N', 184, 158)
  g.fillStyle = detail
  g.font = 'bold 26px Arial'
  g.fillText(p.number, 331, 160)
  const tex = new T.CanvasTexture(c)
  tex.center.set(0.5, 0.5)
  tex.rotation = Math.PI
  tex.offset.x = 0.5
  tex.wrapS = T.RepeatWrapping
  tex.anisotropy = 4
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
export function athlete(models, p) {
  const src = models[(p.index * 5 + p.side) % 3],
    model = clone(src.scene),
    group = new T.Group()
  const main = p.keeper ? (p.side ? '#48be80' : '#ffbd27') : p.side ? '#fcf6e6' : '#bb1034',
    detail = p.side || p.keeper ? '#12233c' : '#fff5db'
  const scale = (p.keeper ? 1.93 : 1.74 + ((p.index * 13 + p.side * 5) % 15) * 0.01) / 1.81
  group.scale.set(scale * (0.96 + ((p.index * 3) % 8) * 0.012), scale, scale)
  group.add(model)
  const bones = {}
  model.traverse((o) => {
    if (o.isBone) bones[key(o)] = o
    if (!o.isMesh) return
    o.frustumCulled = false
    o.castShadow = true
    o.receiveShadow = true
    const m = (o.material = o.material.clone()),
      n = m.name.toLowerCase()
    m.metalness = 0
    m.roughness = 0.79
    m.transparent = false
    m.depthWrite = true
    m.opacity = 1
    if (n === 'jersey') {
      m.color.set('white')
      m.map = jersey(p, main, detail)
      m.side = T.DoubleSide
    } else if (n === 'shorts') {
      m.color.set(p.side ? '#11223d' : '#f3efe1')
      m.side = T.DoubleSide
    } else if (n.startsWith('band')) m.color.set(detail)
    else if (n.startsWith('sock')) m.color.set(main)
    else if (n === 'sole') {
      m.color.set('#172032')
      m.roughness = 0.57
    } else if (n === 'stud') {
      m.color.set('#b7bfc9')
      m.metalness = 0.55
    } else if (n === 'cleat') {
      m.color.set(['#fb8c30', '#20242b', '#e5ff61', '#009cdc', '#f7f2ec'][p.index % 5])
      m.roughness = 0.43
    } else if (n.includes('hair') || n.includes('lash')) {
      m.alphaTest = 0.46
      m.transparent = false
      m.depthWrite = true
      m.side = T.DoubleSide
      m.color.set(['#392219', '#291d1c', '#816348', '#e2aa72'][p.index % 4])
    } else if (n.includes('body'))
      m.color.set(['#ffead9', '#ac6e52', '#eab392', '#ffdfcf', '#754936'][(p.index + 2 * p.side) % 5])
  })
  if (p.keeper) {
    for (const side of ['Left', 'Right']) {
      const hand = bones[side + 'Hand']
      const glove = new T.Mesh(
        new T.SphereGeometry(1, 12, 8),
        new T.MeshStandardMaterial({ color: '#f7fcf6', roughness: 0.7 }),
      )
      const unit = 1 / hand.getWorldScale(new V()).x
      glove.scale.set(0.067 * unit, 0.1 * unit, 0.041 * unit)
      glove.position.y = 0.075 * unit
      hand.add(glove)
    }
  }
  const mixer = new T.AnimationMixer(model),
    actions = {}
  for (const [n, clip] of Object.entries(src.library)) actions[n] = mixer.clipAction(clip)
  let active = '',
    phase = p.index * 0.271,
    bank = 0,
    lower = 0
  const feet = ['Left', 'Right'].map((side) => ({
    side,
    toe: bones[side + 'ToeBase'],
    foot: bones[side + 'Foot'],
    prev: new V(),
  }))
  function animate(dt, ball, owner) {
    const s = p.vel.length(),
      move = p.action
    let next =
      move?.clip ||
      (p.keeper && s < 0.55
        ? 'guard'
        : s < 0.32
          ? 'wait'
          : p.jockey && s > 0.45
            ? Math.cos(p.yaw) * p.vel.x - Math.sin(p.yaw) * p.vel.z > 0
              ? 'shuffleR'
              : 'shuffleL'
            : s < 1.8
              ? 'walk'
              : s > 5.8
                ? 'sprint'
                : owner === p
                  ? 'carry'
                  : 'jog')
    if (!move && s < 0.3 && owner !== p && p.pos.distanceTo(ball) < 4.5 && !p.keeper) next = 'guard'
    const a = actions[next],
      length = a.getClip().duration
    if (active !== next) {
      const old = actions[active]
      if (old) old.fadeOut(move ? 0.07 : 0.16)
      a.reset().setEffectiveWeight(1).play()
      if (old) a.fadeIn(move ? 0.07 : 0.16)
      a.time = move ? 0 : (phase % 1) * length
      active = next
    }
    if (move) {
      a.time = Math.min(length - 0.001, move.time * move.rate)
      a.timeScale = 0
    } else {
      const stride = { walk: 1.5, jog: 2.07, sprint: 3.48, carry: 4.64, shuffleL: 1.72, shuffleR: 1.72 }[next]
      a.timeScale = stride ? clamp((s * length) / (stride * scale), 0.55, 1.65) : 0.85 + (p.index % 4) * 0.07
    }
    // The carry capture has four alternating boot contacts across 52 frames.
    if (next === 'carry' && p.touchCount) {
      const marker = [18, 31, 44, 57][(p.touchCount - 1) % 4]
      const progress = clamp(1 - (p.next - p.now) / p.interval, 0, 1)
      const phaseTime = ((marker + progress * 13) % 52) / 30
      let error = phaseTime - a.time
      error -= Math.round(error / length) * length
      a.timeScale = 0
      a.time = (a.time + clamp(error, -dt * 2.2, dt * 2.2) + length) % length
    }
    mixer.update(dt)
    phase = a.time / length
    group.position.copy(p.pos)
    bank = damp(bank, clamp(-p.turn * s * 0.009, -0.17, 0.17), 9, dt)
    group.rotation.set(clamp(p.accel * 0.008, -0.055, 0.08), p.yaw, bank, 'YXZ')
    group.updateMatrixWorld(true)
    // Foot and toe height are sampled after blending. Retain flight during sprint.
    let low = 10
    for (const f of feet) {
      low = Math.min(
        low,
        f.toe.getWorldPosition(new V()).y - 0.027,
        f.foot.getWorldPosition(new V()).y - 0.103,
      )
    }
    const airborne = move && ['head', 'left', 'right', 'tackle'].includes(move.clip)
    if (airborne) {
      for (const id of ['Hips', 'Head', 'Spine2'])
        low = Math.min(low, bones[id].getWorldPosition(new V()).y - 0.115)
    }
    lower = damp(lower, clamp(low, -0.16, airborne ? 0 : s > 3 ? 0.038 : 0.12), 24, dt)
    group.position.y = -Math.min(low, lower)
    group.updateMatrixWorld(true)
    if (!move || move.clip === 'passball' || move.clip === 'kick') {
      // Project each planted boot to its contact point until the heel lifts.
      for (const f of feet) {
        const toe = f.toe.getWorldPosition(new V()),
          ankle = f.foot.getWorldPosition(new V())
        const rising = (toe.y - f.prev.y) / Math.max(0.001, dt)
        f.prev.copy(toe)
        if (toe.y > 0.097 || rising > 0.95 || s < 0.17 || f.lock?.distanceTo(toe) > 0.23) f.lock = null
        if (!f.lock && toe.y < 0.062 && rising < 0.28 && s > 0.17) f.lock = toe.clone().setY(0.026)
        const striking = ['passball', 'kick'].includes(move?.clip) && f.side === 'Right'
        const carrying = owner === p && next === 'carry' && p.foot === (f.side === 'Left' ? 1 : -1)
        const reach = striking
          ? Math.max(0, 1 - Math.abs((move.clip === 'kick' ? 0.134 : 0.47) - move.time * move.rate) * 9)
          : carrying
            ? Math.max(0, 0.83 - (p.now - p.touch) * 7)
            : 0
        if (!f.lock && !reach) continue
        const goal = reach ? ball.clone().setY(0.093) : f.lock.clone()
        const aim = ankle.clone().add(goal.sub(toe).clampLength(0, 0.25))
        legTarget(bones[f.side + 'UpLeg'], bones[f.side + 'Leg'], f.foot, aim, reach || 0.82)
      }
    }
    if (owner === p && (p.caught || p.holding) && !move) {
      for (const [side, sign] of [
        ['Left', 1],
        ['Right', -1],
      ]) {
        const target = ball
          .clone()
          .add(new V(0.145 * sign * Math.cos(p.yaw), -0.04, -0.145 * sign * Math.sin(p.yaw)))
        legTarget(bones[side + 'Arm'], bones[side + 'ForeArm'], bones[side + 'Hand'], target, 0.98)
      }
    }
    if (!move) {
      const angle = Math.atan2(ball.x - p.pos.x, ball.z - p.pos.z) - p.yaw
      const look = clamp(Math.atan2(Math.sin(angle), Math.cos(angle)), -0.48, 0.48)
      const axis = new V(0, 1, 0).applyQuaternion(bones.Head.parent.getWorldQuaternion(new Q()).invert())
      bones.Head.quaternion.premultiply(new Q().setFromAxisAngle(axis, look * 0.7))
    }
  }
  return {
    group,
    animate,
    bones,
    feet,
    bind(player) {
      p = player
      active = ''
      phase = p.index * 0.271
      lower = bank = 0
      mixer.stopAllAction()
      for (const f of feet) {
        f.lock = null
        f.prev.setScalar(0)
      }
    },
  }
}

// Bake seated rows from this squad on load. Each fan retains depth against
// neighbouring rows while distant stands only need a pair of triangles per seat.
export function supporters(models, renderer) {
  const scene = new T.Scene(),
    light = new T.DirectionalLight('#ffe9d8', 2)
  light.position.set(2, 4, 3)
  scene.add(light, new T.HemisphereLight(0xe9eefc, 0x9a8178, 1.5))
  const camera = new T.OrthographicCamera(-0.43, 0.43, 2.06, 0.65, 0.01, 7)
  camera.position.set(0, 0, 3)
  const target = new T.WebGLRenderTarget(1024, 848, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  const shirts = ['#f8ebdd', '#ee3950', '#243242', '#92755d', '#ae142d', '#6192ab', '#efc373', '#151923']
  const initial = renderer.getClearColor(new T.Color()),
    alpha = renderer.getClearAlpha()
  renderer.setClearColor(0, 0)
  renderer.setRenderTarget(target)
  renderer.clear()
  renderer.autoClear = false
  for (let i = 0; i < 32; i++) {
    const p = {
      index: i % 11,
      side: i % 2,
      keeper: false,
      vel: new V(),
      pos: new V(),
      yaw: Math.sin(i * 3.4) * 0.45,
      number: 2,
      name: '',
      turn: 0,
      accel: 0,
    }
    const a = athlete(models, p)
    scene.add(a.group)
    a.group.traverse((o) => {
      if (o.material?.name === 'jersey') {
        o.material.map.dispose()
        o.material.map = null
        o.material.color.set(shirts[(i * 3) % 8])
      }
    })
    p.action = {
      clip: ['wait', 'celebrate', 'catch', 'guard'][i % 4],
      time: 0.12 + ((i * 0.37) % 1.8),
      rate: 1,
    }
    a.animate(0.03, new V(0, 1, 3), null)
    target.viewport.set((i % 8) * 128, Math.floor(i / 8) * 212, 128, 212)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    scene.remove(a.group)
    a.group.traverse((o) => {
      o.material?.dispose()
      o.skeleton?.dispose()
    })
  }
  renderer.autoClear = true
  renderer.setRenderTarget(null)
  renderer.setClearColor(initial, alpha)
  return target.texture
}

function legTarget(thigh, shin, foot, destination, weight) {
  const a = thigh.getWorldPosition(new V()),
    b = shin.getWorldPosition(new V()),
    c = foot.getWorldPosition(new V())
  const tip = c.clone().lerp(destination, weight),
    axis = tip.clone().sub(a)
  const first = a.distanceTo(b),
    second = b.distanceTo(c)
  const reach = clamp(axis.length(), Math.abs(first - second) + 0.001, first + second - 0.001)
  axis.normalize()
  const side = b.clone().sub(a)
  side.addScaledVector(axis, -side.dot(axis)).normalize()
  const t = (first ** 2 + reach ** 2 - second ** 2) / (2 * reach)
  const knee = a
    .clone()
    .addScaledVector(axis, t)
    .addScaledVector(side, Math.sqrt(Math.max(0, first ** 2 - t ** 2)))
  const orientation = foot.getWorldQuaternion(new Q())
  for (const [joint, child, dest] of [
    [thigh, shin, knee],
    [shin, foot, tip],
  ]) {
    const pivot = joint.getWorldPosition(new V())
    const before = child.getWorldPosition(new V()).sub(pivot).normalize()
    const after = dest.clone().sub(pivot).normalize()
    const rot = new Q().setFromUnitVectors(before, after).multiply(joint.getWorldQuaternion(new Q()))
    joint.quaternion.copy(joint.parent.getWorldQuaternion(new Q()).invert().multiply(rot))
    joint.updateWorldMatrix(false, true)
  }
  foot.quaternion.copy(shin.getWorldQuaternion(new Q()).invert().multiply(orientation))
  foot.updateWorldMatrix(false, true)
}
