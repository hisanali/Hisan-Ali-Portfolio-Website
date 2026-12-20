import * as T from '../evermile/vendor/three.module.js'
import { academy, athlete, supporters } from './athletes.js?v=4'
import { ground, stadium, goals } from './arena.js?v=4'
import { Match } from './play.js?v=3'
import { ballMesh, contact, audio } from './equipment.js'
const $ = (s) => document.querySelector(s),
  V = T.Vector3,
  { clamp, damp } = T.MathUtils
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(40, 1, 0.08, 310)
const mobile = matchMedia('(pointer:coarse)').matches || innerWidth < 750
const renderer = new T.WebGLRenderer({
  canvas: $('#world'),
  powerPreference: 'high-performance',
  antialias: false,
})
renderer.localClippingEnabled = true
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.toneMapping = T.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.04
let ratio = Math.min(devicePixelRatio, mobile ? 1.2 : 1.45)
const target = new T.WebGLRenderTarget(1, 1, {
  type: T.HalfFloatType,
  samples: mobile ? 0 : 2,
  depthTexture: new T.DepthTexture(1, 1),
})
const post = new T.Scene(),
  screen = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
const grade = new T.ShaderMaterial({
  uniforms: {
    colorMap: { value: target.texture },
    distanceMap: { value: target.depthTexture },
    focus: { value: 5 },
    strength: { value: 1 },
  },
  vertexShader: 'varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `varying vec2 tex;uniform sampler2D colorMap,distanceMap;uniform float focus,strength;
 void main(){
  float d=texture2D(distanceMap,tex).x;
  float z=.08*310./(310.-d*(310.-.08));
  vec2 pixel=1./vec2(textureSize(colorMap,0));
  float blur=strength*smoothstep(1.5,focus*2.4+4.,abs(z-focus));
  vec3 c=texture2D(colorMap,tex).rgb;
  if(blur>.04){
   float total=1.;
   for(int i=1;i<=14;i++){
    float a=float(i)*2.39996;
    vec2 at=tex+pixel*vec2(sin(a),cos(a))*sqrt(float(i))*blur;
    vec3 t=texture2D(colorMap,at).rgb;
    float w=1.+min(2.,max(0.,t.g-.75));
    c+=w*t;total+=w;
   }
   c/=total;
  }
  c*=1.-.34*dot(tex-.5,tex-.5);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,
})
post.add(new T.Mesh(new T.PlaneGeometry(2, 2), grade))
function resize() {
  renderer.setPixelRatio(ratio)
  renderer.setSize(innerWidth, innerHeight, false)
  target.setSize(renderer.domElement.width, renderer.domElement.height)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
resize()
addEventListener('resize', resize)
const sound = audio(),
  shadow = contact(scene),
  ball = ballMesh(),
  underBall = shadow(0.47, 0.47)
scene.add(ball)
let game,
  models,
  grass,
  fans,
  net,
  selectedTime = 0,
  setup = true,
  paused = false,
  muted = false,
  view = 0,
  elapsed = 0,
  last = 0,
  acc = 0,
  hold = null
const pool = new Map(),
  input = new V(),
  stick = new V(),
  keys = new Set(),
  controller = new Set()
const toast = (text) => ($('#message').textContent = text)
function build(size) {
  game = new Match(size, +$('#length').value, toast, sound)
  for (const a of pool.values()) {
    a.group.visible = false
    for (const c of a.shadows) c(a.group.position, 0)
  }
  for (const p of game.players) {
    const id = p.side * 20 + p.index
    if (!pool.has(id)) {
      const a = athlete(models, p)
      scene.add(a.group)
      a.shadows = [shadow(0.8, 0.86), shadow(0.27, 0.34), shadow(0.27, 0.34)]
      pool.set(id, a)
    }
    p.avatar = pool.get(id)
    p.avatar.group.visible = true
    p.avatar.bind(p)
  }
}
function start() {
  if (!models) return
  sound('init')
  setup = false
  clear()
  build(+$('#size').value)
  $('#splash').hidden = true
  $('#hud').hidden = false
  paused = false
  acc = 0
  selectedTime = 0
  last = performance.now()
}
const aimPoint = new V(),
  look = new V(),
  eye = new V()
function cameraStep(dt) {
  const b = game.ball,
    portrait = camera.aspect < 0.9
  if (setup) {
    const spin = 0.22 * Math.sin(elapsed * 0.24),
      r = portrait ? 3.86 : 4.18
    eye.set(-r * Math.sin(0.92 + spin), portrait ? 1.02 : 0.88, r * Math.cos(0.92 + spin))
    look.set(portrait ? 0 : -0.53, portrait ? 0.23 : 0.86, portrait ? 0 : -0.74)
    camera.fov = portrait ? 58 : 36
    grade.uniforms.strength.value = 1.26
  } else {
    const speed = b.vel.length(),
      loft = Math.min(4, b.pos.y * 0.52)
    const wide = view === 1,
      close = view === 2,
      goal = game.state === 'goal'
    const range = goal
      ? 6
      : (wide ? 25 : close ? 6.6 : 18.7) + (portrait ? 3 : 0) + clamp((speed - 9) * 0.19, 0, 5) + loft
    const rise = goal
      ? 1.5
      : (wide ? 12 : close ? 3.35 : 8.9) +
        (portrait ? 1.6 : 0) +
        loft +
        Math.min(3, Math.max(0, speed - 9) * 0.12)
    aimPoint.copy(goal ? game.last.pos : b.pos)
    const lead = game.owner?.vel || b.vel
    if (!goal) {
      aimPoint.z += clamp(lead.z * 0.21, -4, 4)
      if (!close) {
        aimPoint.z += game.selected.dir * (game.attacking ? 1.65 : -0.65)
        if (game.target?.side === 0) aimPoint.lerp(game.destination, 0.2)
      }
      aimPoint.x += clamp(lead.x * 0.17, -3, 3)
    }
    aimPoint.y = goal ? 1.04 : 0.83 + loft
    const cut = selectedTime === 0 || look.distanceTo(aimPoint) > 23
    const smooth = cut ? 1 : 1 - Math.exp(-dt * 7.5)
    look.lerp(aimPoint, smooth)
    const chase = close ? 0.45 : wide ? 0.05 : 0.08
    const dest = new V(look.x - range, rise, look.z - range * chase)
    eye.lerp(dest, cut ? 1 : 1 - Math.exp(-dt * 5.9))
    camera.fov = portrait ? 58 : wide ? 41 : close ? 38 : 39
    grade.uniforms.strength.value = wide ? 0.18 : goal ? 1.4 : close ? 1.12 : 0.72
    selectedTime += dt
  }
  camera.position.copy(eye)
  camera.lookAt(look)
  camera.updateProjectionMatrix()
  grade.uniforms.focus.value = camera.position.distanceTo(look)
}
function setupScene() {
  setup = true
  paused = false
  $('#splash').hidden = false
  $('#hud').hidden = true
  build(5)
  const hero = game.teams[0][3]
  hero.pos.set(0, 0, 0)
  hero.yaw = -0.57
  game.owner = hero
  game.ball.pos.set(-0.29, 0.11, 0.3)
  for (const p of game.players)
    if (p !== hero) {
      p.pos.set(9 + p.index * 4, 0, (p.side ? -1 : 1) * (3 + p.index * 4))
      p.yaw = Math.PI * 0.5
    }
}
const visible = new T.Frustum(),
  bounds = new T.Sphere(new V(), 1.85),
  vp = new T.Matrix4()
function draw(dt) {
  const b = game.ball
  cameraStep(dt)
  grass(camera, b.pos)
  fans(elapsed, game.state === 'goal', camera)
  net(b.pos, game.state === 'goal', game.delay, camera)
  camera.updateMatrixWorld()
  visible.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
  for (const p of game.players) {
    const a = p.avatar
    bounds.center.copy(p.pos).setY(0.9)
    a.group.visible = visible.intersectsSphere(bounds)
    if (!a.group.visible) {
      for (const f of a.shadows) f(p.pos, 0)
      continue
    }
    p.now = game.time
    p.holding = game.throwIn
    a.animate(dt, b.pos, game.owner)
    a.shadows[0](p.pos, 0.56)
    for (let i = 0; i < 2; i++) {
      const foot = a.feet[i].toe.getWorldPosition(new V())
      a.shadows[i + 1](foot, clamp(0.86 - foot.y * 3.8, 0, 0.8))
    }
  }
  ball.position.copy(b.pos)
  const carrier = game.owner
  if (carrier && (game.throwIn || carrier.caught) && carrier.action && carrier.avatar.group.visible) {
    const arms = carrier.avatar.bones
    const palm = arms.RightHand.getWorldPosition(new V())
    if (game.throwIn) palm.lerp(arms.LeftHand.getWorldPosition(new V()), 0.5)
    else palm.y += 0.055
    ball.position.copy(palm)
  }
  underBall(ball.position, 0.83 / (1 + 4 * Math.max(0, ball.position.y - 0.11)))
  renderer.setRenderTarget(target)
  renderer.render(scene, camera)
  renderer.setRenderTarget(null)
  renderer.render(post, screen)
}
const radar = $('#map').getContext('2d')
function hud() {
  const p = game.selected
  $('#goals').textContent = game.score.join(' – ')
  const time = Math.min(5400, Math.floor((game.elapsed * 90) / game.minutes))
  $('time').textContent = [Math.floor(time / 60), time % 60].map((n) => String(n).padStart(2, '0')).join(':')
  $('#tag strong').textContent = p.number + '   ' + p.name.toUpperCase()
  $('meter').value = p.energy
  const attack = game.attacking
  const option =
    attack && game.owner === p
      ? game.receiver(p, input, hold?.kind === 'through', hold ? power() : 0.28, hold?.kind === 'lob')
      : null
  const active = hold?.kind === 'shoot' ? null : option
  guide($('#cursor'), p, 2.12)
  guide($('#option'), active, 0.05)
  const status = game.pending
    ? 'Queued · ' + display(game.pending.kind)
    : game.target === p
      ? 'Receiving'
      : game.pressUntil > game.time
        ? 'Team press'
        : game.pressHeld && !attack
          ? 'Closing down'
          : active
            ? 'Pass · ' + active.name
            : attack
              ? 'Attack'
              : 'Defend'
  $('#context').textContent = status
  $('#hud').dataset.attack = String(attack)
  $('#direction').textContent = p.dir > 0 ? '→' : '←'
  for (const [key, title] of Object.entries({
    KeyJ: attack ? 'Pass' : 'Switch',
    KeyK: attack ? 'Shoot' : 'Pressure',
    KeyO: attack ? 'Lob' : 'Slide',
    KeyI: attack ? 'Through' : 'Help',
  })) {
    const el = $('[data-key="' + key + '"]')
    if (el.textContent !== title) el.textContent = title
  }
  $('#charge').hidden = !hold
  if (hold) {
    $('#charge i').style.width = power() * 100 + '%'
    $('#charge span').textContent = display(hold.kind)
  }
  const r = radar
  r.clearRect(0, 0, 300, 188)
  r.strokeStyle = '#ffffff66'
  r.lineWidth = 2
  r.strokeRect(9, 5, 282, 178)
  r.fillStyle = '#fff'
  r.beginPath()
  r.moveTo(150, 5)
  r.lineTo(150, 183)
  r.stroke()
  const dot = (v, size, c) => {
    r.fillStyle = c
    r.beginPath()
    r.arc(150 + v.z * 2.66, 94 - v.x * 2.6, size, 0, Math.PI * 2)
    r.fill()
  }
  for (const q of game.players) dot(q.pos, q === p ? 8 : 5, q === p ? '#ffc45f' : q.side ? '#fff' : '#ff4168')
  if (active) dot(active.pos, 6, '#6bffdf')
  dot(game.ball.pos, 3.5, '#fff698')
}
function guide(el, p, h) {
  if (!p || game.state === 'goal') {
    el.hidden = true
    return
  }
  const at = p.pos.clone().setY(h).project(camera)
  el.hidden = Math.abs(at.x) > 0.99 || Math.abs(at.y) > 0.98 || Math.abs(at.z) > 1
  el.style.left = (at.x + 1) * 50 + '%'
  el.style.top = (1 - at.y) * 50 + '%'
}
function display(kind) {
  return {
    oneTwo: 'One-two',
    curl: 'Curve',
    chip: 'Chip',
    pass: 'Pass',
    through: 'Through',
    lob: 'Lob',
    shoot: 'Shot',
  }[kind]
}
function power() {
  return clamp(0.26 + (performance.now() - hold.at) / 900, 0.26, 1)
}
function cycle() {
  view = (view + 1) % 3
  $('#view').textContent = ['Field', 'Wide', 'Close'][view]
}
function clear() {
  hold = null
  keys.clear()
  if (game) {
    game.pressHeld = false
    game.pending = null
  }
  for (const el of document.querySelectorAll('#pad button')) el.classList.remove('down')
  resetStick()
  input.setScalar(0)
  $('#stick b').style.transform = 'none'
}
function pause() {
  if (setup || $('#instructions').open) return
  if (paused) {
    if (game.state === 'end') return startAgain()
    $('#menu').close()
    paused = false
    last = performance.now()
    return
  }
  paused = true
  clear()
  const done = game.state === 'end'
  $('#menu h2').textContent = done ? 'Full time' : 'Paused'
  $('#stats').textContent = 'North  ' + game.score.join(' – ') + '  Sol'
  $('#resume').textContent = done ? 'Rematch' : 'Resume'
  $('#menu').showModal()
}
function startAgain() {
  $('#menu').close()
  start()
}
function press(k) {
  if (k === 'Escape') {
    pause()
    return
  }
  if (paused || setup || keys.has(k)) return
  keys.add(k)
  if (k === 'KeyC') cycle()
  readDirection()
  const action = {
    Space: 'pass',
    KeyJ: 'pass',
    KeyK: 'shoot',
    KeyI: 'through',
    KeyO: 'lob',
    KeyR: 'oneTwo',
    Tab: 'switch',
  }[k]
  if (!action) return
  if (action === 'switch') {
    game.button('switch', input)
    return
  }
  if (!game.attacking) {
    if (action === 'shoot') game.pressHeld = true
    game.button(action === 'through' ? 'press' : action, input)
    return
  }
  const kind =
    action === 'pass' && (fast || keys.has('ShiftLeft') || keys.has('ShiftRight'))
      ? 'oneTwo'
      : action === 'shoot'
        ? keys.has('KeyZ')
          ? 'curl'
          : keys.has('KeyX')
            ? 'chip'
            : 'shoot'
        : action
  if (!hold) hold = { key: k, at: performance.now(), kind, player: game.selected }
}
function release(k) {
  keys.delete(k)
  if (k === 'KeyK' && game) game.pressHeld = false
  if (hold?.key !== k) return
  readDirection()
  if (game.attacking && game.selected === hold.player) game.button(hold.kind, input, power())
  hold = null
}
function readDirection() {
  const pad = navigator.getGamepads?.()[0]
  let x = stick.x,
    z = stick.z
  if (pad) {
    if (Math.abs(pad.axes[0]) > 0.16) z += pad.axes[0]
    if (Math.abs(pad.axes[1]) > 0.16) x -= pad.axes[1]
  }
  if (keys.has('KeyW') || keys.has('ArrowUp')) x++
  if (keys.has('KeyS') || keys.has('ArrowDown')) x--
  if (keys.has('KeyD') || keys.has('ArrowRight')) z++
  if (keys.has('KeyA') || keys.has('ArrowLeft')) z--
  input.set(x, 0, z).clampLength(0, 1)
}
function poll() {
  const pad = navigator.getGamepads?.()[0]
  readDirection()
  for (const [i, k] of [
    [7, 'ShiftLeft'],
    [4, 'Tab'],
    [5, 'KeyZ'],
    [6, 'KeyX'],
    [0, 'KeyJ'],
    [1, 'KeyK'],
    [2, 'KeyO'],
    [3, 'KeyI'],

    [9, 'Escape'],
  ]) {
    if (pad?.buttons[i]?.pressed) {
      if (!controller.has(i)) {
        controller.add(i)
        press(k)
      }
    } else if (controller.delete(i)) release(k)
  }
}
addEventListener('keydown', (e) => {
  if (setup || $('#instructions').open || e.repeat || (paused && e.code !== 'Escape')) return
  if (['Tab', 'Space', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code))
    e.preventDefault()
  press(e.code)
})
addEventListener('keyup', (e) => release(e.code))
addEventListener('blur', () => {
  clear()
  if (!paused && !setup) pause()
})
$('#menu').oncancel = (e) => {
  e.preventDefault()
  if (paused && game.state !== 'end') pause()
}
$('#play').onclick = start
$('#resume').onclick = pause
$('#pause').onclick = pause
$('#view').onclick = cycle
$('#leave').onclick = () => {
  $('#menu').close()
  setupScene()
}
$('#sound').onclick = () => {
  muted = !muted
  sound('mute', muted ? 0 : 1)
  $('#sound').textContent = muted ? 'Muted' : 'Sound on'
}
$('#full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    toast('Use landscape for a wider view')
    setTimeout(() => toast(''), 2200)
  }
}
for (const el of document.querySelectorAll('.help')) el.onclick = () => $('#instructions').showModal()
$('#back').onclick = () => $('#instructions').close()
for (const el of document.querySelectorAll('[data-key]')) {
  el.onpointerdown = (e) => {
    e.preventDefault()
    el.setPointerCapture(e.pointerId)
    el.classList.add('down')
    press(el.dataset.key)
  }
  el.onpointercancel = () => {
    if (hold?.key === el.dataset.key) hold = null
  }
  el.onlostpointercapture = () => {
    el.classList.remove('down')
    release(el.dataset.key)
  }
}
const joy = $('#stick'),
  zone = $('#zone')
let thumb = null,
  fast = false
function resetStick() {
  thumb = null
  fast = false
  stick.setScalar(0)
  joy.classList.remove('fast')
  joy.style.transform = $('#stick b').style.transform = 'none'
}
function point(e) {
  const x = e.clientX - thumb.x,
    y = e.clientY - thumb.y,
    d = Math.hypot(x, y),
    r = thumb.radius
  const pressure = T.MathUtils.smoothstep(d, 4, r * 0.64)
  stick.set(-y, 0, x).normalize().multiplyScalar(pressure)
  fast = d > r * (fast ? 0.81 : 0.99)
  joy.classList.toggle('fast', fast)
  $('#stick b').style.transform = 'translate(' + stick.z * r * 0.62 + 'px,' + -stick.x * r * 0.62 + 'px)'
}
zone.onpointerdown = (e) => {
  if (thumb) return
  zone.setPointerCapture(e.pointerId)
  const rect = joy.getBoundingClientRect(),
    r = rect.width / 2,
    cx = rect.x + r,
    cy = rect.y + r
  const inside = Math.hypot(e.clientX - cx, e.clientY - cy) < r
  thumb = { id: e.pointerId, x: inside ? cx : e.clientX, y: inside ? cy : e.clientY, radius: r }
  joy.style.transform = 'translate(' + (thumb.x - cx) + 'px,' + (thumb.y - cy) + 'px)'
  point(e)
}
zone.onpointermove = (e) => {
  if (thumb?.id === e.pointerId) point(e)
}
zone.onlostpointercapture = (e) => {
  if (thumb?.id === e.pointerId) resetStick()
}
let samples = 0,
  wall = 0
function frame(now) {
  const dt = last ? clamp((now - last) / 1000, 0, 0.125) : 0.016
  last = now
  if (!setup) poll()
  if (paused) return
  if (!setup) {
    wall += dt
    if (++samples >= 48) {
      const hz = samples / wall
      if (hz < 31 && ratio > 0.76) {
        ratio = Math.max(0.75, ratio * 0.84)
        resize()
      } else if (hz > 55 && ratio < Math.min(devicePixelRatio, 1.15)) {
        ratio = Math.min(devicePixelRatio, 1.15, ratio + 0.07)
        resize()
      }
      wall = samples = 0
    }
  }
  elapsed += dt
  if (!setup) {
    acc += dt
    while (acc >= 1 / 120) {
      game.step(1 / 120, input, fast || keys.has('ShiftLeft') || keys.has('ShiftRight'))
      const w = game.ball.spin
      if (w.lengthSq() > 0.001) ball.rotateOnWorldAxis(w.clone().normalize(), w.length() / 120)
      acc -= 1 / 120
    }
  }
  draw(dt)
  if (!setup) hud()
  if (game.state === 'end') pause()
}
async function init() {
  const [roster, field] = await Promise.all([academy(), ground(scene, renderer, mobile)])
  models = roster
  grass = field
  fans = stadium(scene, mobile, supporters(models, renderer))
  net = goals(scene)
  setupScene()
  draw(0.016)
  $('#play').disabled = false
  $('#play').textContent = 'Kick off   →'
  if (location.hostname === '127.0.0.1' && location.search.includes('inspect'))
    window.review = {
      get game() {
        return game
      },
      camera,
      renderer,
      scene,
      draw,
    }
  renderer.setAnimationLoop(frame)
}
init().catch((e) => {
  console.error(e)
  $('#play').textContent = 'Reload match'
  $('#play').disabled = false
  $('#play').onclick = () => location.reload()
})
