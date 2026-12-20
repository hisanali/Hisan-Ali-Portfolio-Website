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
  const clips = await fetch('/football/media/steps.json').then((r) => r.json())
  return Promise.all(
    files.map(async (file) => {
      const { scene } = await loader.loadAsync('/football/media/' + file + '.glb')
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
  // One phase per left/right pair. Capture offsets measured at the toe crossover.
  const cycles = {
    walk: 1.5,
    jog: 2.07,
    carry: 2.32,
    sprint: 3.48,
    back: 1.83,
    shuffleL: 2.02,
    shuffleR: 1.69,
  }
  const weights = new Map()
  const smooth = T.MathUtils.smoothstep
  let phase = p.index * 0.271,
    idle = p.index * 0.71,
    bank = 0,
    lower = 0,
    pitch = 0,
    twist = 0,
    facing,
    lastMove
  const feet = ['Left', 'Right'].map((side) => ({
    side,
    toe: bones[side + 'ToeBase'],
    foot: bones[side + 'Foot'],
    prev: new V(),
    correction: new V(),
  }))
  function animate(dt, ball, owner) {
    const s = p.vel.length(),
      move = p.action
    const fresh =
      facing === undefined ||
      group.position.distanceToSquared(p.pos) > 4 ||
      (p.now ?? 0) - (lastMove ?? 0) > 0.24
    lastMove = p.now
    if (fresh) {
      facing = p.yaw
      weights.clear()
      mixer.stopAllAction()
      for (const f of feet) {
        f.lock = null
        f.correction.setScalar(0)
      }
    }
    const offset = Math.atan2(Math.sin(p.yaw - facing), Math.cos(p.yaw - facing))
    facing += clamp(offset, -dt * 14, dt * 14)
    const forward = Math.cos(facing) * p.vel.z + Math.sin(facing) * p.vel.x
    const lateral = Math.cos(facing) * p.vel.x - Math.sin(facing) * p.vel.z
    const desired = {}
    const moving = smooth(s, 0.08, 0.88)
    const ready = p.keeper || (owner !== p && p.pos.distanceToSquared(ball) < 23)
    desired[ready ? 'guard' : 'wait'] = 1 - moving
    const side = smooth(Math.abs(lateral) / Math.max(s, 0.01), 0.44, 0.86)
    const rear = smooth(-forward / Math.max(s, 0.01), 0.25, 0.8) * (1 - side)
    const straight = moving * (1 - side - rear)
    const run = smooth(s, 1.1, 2.42),
      fast = smooth(s, 3.1, 6.6)
    desired[lateral > 0 ? 'shuffleL' : 'shuffleR'] = moving * side
    desired.back = moving * rear
    desired.walk = straight * (1 - run)
    desired[owner === p ? 'carry' : 'jog'] = straight * run * (1 - fast)
    desired.sprint = straight * fast
    let distance = 0
    for (const [name, len] of Object.entries(cycles)) distance += (desired[name] || 0) * len
    // Advance by ground distance rather than restarting the clip on each speed change.
    let cadence = clamp(s / Math.max(0.5, distance * scale), 0.42, 2.55)
    if (owner === p && p.interval && p.touch !== undefined && s > 1 && !move) {
      const progress = clamp((p.now - p.touch) / p.interval, 0, 1)
      const goal = (p.foot === 1 ? 0.26 : 0.76) + progress * 0.5
      const diff = goal - phase - Math.round(goal - phase)
      cadence = clamp(cadence + diff * 3.4, 0.48, 2.65)
    }
    phase = (phase + dt * cadence) % 2
    idle += dt * (0.85 + (p.index % 4) * 0.07)
    if (move) {
      for (const name in desired) desired[name] = 0
      desired[move.clip] = 1
    }
    const blend = fresh ? 1 : 1 - Math.exp(-dt * (move ? 33 : 17))
    for (const name in actions) {
      const old = weights.get(name) || 0
      const weight = old + ((desired[name] || 0) - old) * blend
      if (weight < 0.001) {
        if (old) {
          actions[name].stop()
          weights.delete(name)
        }
        continue
      }
      const a = actions[name],
        duration = a.getClip().duration
      if (!old) a.reset().play()
      weights.set(name, weight)
      a.timeScale = 0
      a.setEffectiveWeight(weight)
      if (move?.clip === name) a.time = clamp(move.time * move.rate, 0, duration - 0.001)
      else if (cycles[name]) {
        const position = name === 'carry' ? phase / 2 : name === 'sprint' ? phase + 0.057 : phase
        a.time = (position % 1) * duration
      } else if (name === 'wait' || name === 'guard') a.time = idle % duration
    }
    mixer.update(dt)
    group.position.copy(p.pos)
    bank = damp(bank, clamp(-p.turn * s * 0.011 - lateral * 0.018, -0.22, 0.22), 9, dt)
    pitch = damp(pitch, clamp(p.accel * 0.009, -0.09, 0.12), 10, dt)
    twist = damp(twist, clamp(offset * 0.55 + p.turn * 0.045, -0.38, 0.38), 14, dt)
    group.rotation.set(pitch, facing, bank, 'YXZ')
    const spine = bones.Spine2
    const up = new V(0, 1, 0).applyQuaternion(spine.parent.getWorldQuaternion(new Q()).invert())
    spine.quaternion.premultiply(new Q().setFromAxisAngle(up, twist))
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
        if (fresh || toe.y > 0.097 || rising > 0.95 || s < 0.17) f.lock = null
        if (!f.lock && toe.y < 0.062 && rising < 0.28 && s > 0.17) f.lock = toe.clone().setY(0.026)
        const striking = ['passball', 'kick'].includes(move?.clip) && f.side === 'Right'
        const carrying =
          owner === p && p.touch !== undefined && s > 0.5 && !move && p.foot === (f.side === 'Left' ? 1 : -1)
        const reach = striking
          ? Math.max(0, 1 - Math.abs((move.clip === 'kick' ? 0.134 : 0.47) - move.time * move.rate) * 9)
          : carrying
            ? Math.max(0, 0.83 - (p.now - p.touch) * 7)
            : 0
        if (reach) f.lock = null
        // Ease out of support instead of snapping a constrained ankle back to the raw clip.
        const weight = 1 - smooth(toe.y, 0.05, 0.105)
        const goal = reach ? ball.clone().setY(0.093) : f.lock?.clone()
        if (goal) {
          const correction = goal
            .sub(toe)
            .clampLength(0, reach ? 0.21 : 0.19)
            .multiplyScalar(reach || weight)
          f.correction.lerp(correction, 1 - Math.exp(-dt * (reach ? 39 : 94)))
        } else f.correction.multiplyScalar(Math.exp(-dt * 23))
        if (f.correction.lengthSq() < 0.000004) continue
        const aim = ankle.clone().add(f.correction)
        legTarget(bones[f.side + 'UpLeg'], bones[f.side + 'Leg'], f.foot, aim, 1)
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
      facing = undefined
      pitch = twist = 0
      weights.clear()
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
