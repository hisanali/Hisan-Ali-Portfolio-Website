import * as T from '../evermile/vendor/three.module.js'
import { academy, athlete, supporters } from '../football/athletes.js?v=4'
import { ground, stadium, goals } from '../football/arena.js?v=4'
import { ballMesh, contact, audio } from '../football/equipment.js'
import { aimShot, trajectory, winner, rate, mark } from './shootout.js'
const $ = (s) => document.querySelector(s),
  V = T.Vector3,
  { clamp, smoothstep } = T.MathUtils
const pitch = $('#pitch'),
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(38, 1, 0.08, 310)
const renderer = new T.WebGLRenderer({ canvas: pitch, antialias: true, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true
renderer.localClippingEnabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.toneMapping = T.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.06
const mobile = matchMedia('(pointer:coarse)').matches
const sound = audio(),
  shadow = contact(scene),
  ball = ballMesh(),
  shade = shadow(0.49, 0.42)
scene.add(ball)
let grass,
  fans,
  net,
  teams,
  muted = false,
  mode = 'menu',
  state = 'menu',
  attack = true,
  red = [],
  white = [],
  streak = 0,
  shot,
  path,
  t = 0,
  clock = 0,
  replaying = false,
  finished = false,
  previous = 0,
  drag
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.35 : 1.65))
  renderer.setSize(innerWidth, innerHeight, false)
  camera.aspect = innerWidth / innerHeight
}
resize()
onresize = resize
function frameCamera() {
  const portrait = camera.aspect < 1,
    menu = state === 'menu'
  const close = menu && !portrait,
    zoom = state === 'flight' ? smoothstep(t, 0.73, 1.46) : state === 'result' ? 1 : 0
  const width = Math.max(8.5, camera.aspect * 9.2)
  const dist = 24 - zoom * (portrait ? 2 : 10)
  camera.position.set(
    close ? -4.6 : replaying ? 2.3 : portrait ? -0.36 : 0.74,
    close ? 1.35 : portrait ? 3.05 : 1.72,
    close ? -36.6 : -52.5 + dist,
  )
  camera.fov = close ? 35 : T.MathUtils.radToDeg(2 * Math.atan(width / (2 * 24 * camera.aspect)))
  camera.lookAt(
    close ? -1.43 : 0,
    close ? 0.92 : menu ? -0.68 : portrait ? 0.15 + zoom : 0.01 + zoom * 0.99,
    close ? -39.14 : -52.5,
  )
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
}
function build(models, side, keeper) {
  const p = {
    index: keeper ? 0 : 10,
    side,
    number: keeper ? 1 : 11,
    name: side ? 'COSTA' : 'TARIQ',
    keeper,
    pos: new V(),
    vel: new V(),
    yaw: keeper ? 0 : Math.PI,
    turn: 0,
    accel: 0,
  }
  p.rig = athlete(models, p)
  p.shadow = shadow(0.94, 0.6)
  scene.add(p.rig.group)
  return p
}
function animate(dt) {
  const running = state === 'flight' || state === 'result',
    u = running ? t : 0
  const a = teams[attack ? 0 : 1][0],
    k = teams[attack ? 1 : 0][1]
  for (const pair of teams)
    for (const p of pair) {
      p.rig.group.visible = p === a || p === k
      if (!p.rig.group.visible) p.shadow(p.pos, 0)
    }
  const progress = clamp(u / 0.79, 0, 1),
    travel = progress * progress * (2 - progress)
  a.pos.set(-1.38 + 1.24 * travel, 0, mark + 3.22 - 2.76 * travel)
  a.yaw = Math.PI - (1 - progress) * 0.43
  a.vel.set(1.24, 0, -2.76).multiplyScalar((4 * progress - 3 * progress ** 2) / 0.79)
  a.action = u > 0.53 && u < 1.51 ? { clip: 'passball', time: u - 0.53, rate: 1.65 } : null
  if (u > 0.79) {
    const follow = smoothstep(u, 0.79, 1.33)
    a.pos.x += 0.17 * follow
    a.pos.z -= 0.75 * follow
    a.vel.setScalar(0)
  }
  const elapsed = u - 0.815,
    eta = shot?.time ?? 0.5
  const dive = running ? shot.dive : 0
  const phase = clamp((elapsed + 0.16) / (eta + 0.13), 0, 1.68)
  const reach = running ? clamp(Math.abs(shot.x) - 0.82, 1.13, shot.reach - 0.6) : 0
  const matching = running && Math.sign(shot.x) === dive
  const lunge = dive * (matching ? reach : 1.82) * smoothstep(phase, 0.36, 1.12)
  k.pos.set(
    running ? lunge + shot.startX * (1 - smoothstep(u, 0, 0.6)) : 0.17 * Math.sin(clock * 2.9),
    0,
    -52.32 + 0.42 * smoothstep(phase, 0.22, 1),
  )
  k.action =
    phase > 0
      ? {
          clip: dive < 0 ? 'left' : dive > 0 ? 'right' : 'catch',
          time: phase * (dive ? 0.94 : 0.59),
          rate: 1,
        }
      : null
  if (dive && matching && shot.y > 1.38)
    k.pos.y = Math.min(0.56, shot.y - 1.38) * Math.sin(Math.PI * smoothstep(phase, 0.54, 1.46))
  const idx = Math.max(0, elapsed * rate)
  if (running) {
    const i = Math.floor(idx)
    ball.position.copy(path.frames[i]).lerp(path.frames[i + 1], idx - i)
    ball.rotation.set(elapsed > 0 ? elapsed * 8 : 0, elapsed > 0 ? elapsed * shot.bend : 0, 0)
  } else {
    ball.position.set(0, 0.11, mark)
    ball.rotation.set(0, 0, 0)
  }
  for (const p of [a, k]) {
    p.now = clock
    p.rig.animate(dt, ball.position, null)
    p.rig.group.position.y += p.pos.y
    p.shadow(p.pos, 0.58)
  }
  shade(ball.position, 0.76 / (1 + ball.position.y * 2))
  frameCamera()
  const goal = running && path.result === 'Goal' && elapsed > path.impact
  grass(camera, ball.position)
  fans(clock, goal, camera)
  net(ball.position, goal, goal ? 3.4 - elapsed + path.impact : 0, camera)
  renderer.render(scene, camera)
}
function scoreboard() {
  $('#homeName').textContent = mode === 'practice' ? 'IN' : 'NOR'
  $('#awayName').textContent = mode === 'practice' ? 'OUT' : 'SOL'

  for (const [scores, id, total] of [
    [red, 'red', 'home'],
    [mode === 'practice' ? red.map((goal) => !goal) : white, 'white', 'away'],
  ]) {
    $('#' + total).textContent = scores.filter(Boolean).length
    const start = Math.max(0, scores.length - 5)
    $('#' + id).innerHTML = Array.from(
      { length: 5 },
      (_, i) =>
        '<i class="' + (scores[i + start] === undefined ? '' : scores[i + start] ? 'hit' : 'miss') + '"></i>',
    ).join('')
  }
  $('#round').textContent =
    mode === 'practice'
      ? 'STREAK ' + streak
      : Math.min(red.length, white.length) - (state === 'result' && !attack ? 1 : 0) >= 5
        ? 'SUDDEN DEATH'
        : 'KICK ' + (white.length + (state === 'result' && !attack ? 0 : 1)) + ' / 5'
}
function ready() {
  state = 'aim'
  t = 0
  replaying = false
  $('#hint').textContent = attack ? 'Shoot · Tap the goal or choose a side' : 'Save · Choose where to dive'
  $('#directions').hidden = false
  $('#result').hidden = true
  scoreboard()
  frameCamera()
}
function start(kind) {
  mode = kind
  red = []
  white = []
  streak = 0
  attack = true
  finished = false
  sound('init')
  sound('mute', muted ? 0 : 1)
  sound('whistle', 0.35)
  $('main').hidden = true
  $('article').hidden = $('#quit').hidden = false
  ready()
}
function launch(selection) {
  if (state !== 'aim') return
  shot = aimShot(attack, selection, $('#level').selectedIndex)
  shot.startX = 0.17 * Math.sin(clock * 2.9)
  path = trajectory(shot)
  run(false)
}
function run(replay) {
  replaying = replay
  t = 0
  state = 'flight'
  cancel()
  $('#directions').hidden = $('#result').hidden = true
  $('#hint').textContent = replay ? 'Slow motion' : attack ? 'North · Shooting' : 'North · In goal'
}
function finish() {
  state = 'result'
  const goal = path.result === 'Goal'
  if (!replaying) {
    ;(attack ? red : white).push(goal)
    streak = goal ? streak + 1 : 0
    finished = mode === 'match' ? winner(red, white) : 0
  }
  scoreboard()
  $('#result').hidden = false
  $('#hint').textContent = (attack ? 'North' : 'Sol') + '  ·  ' + path.result + '  ·  ' + path.speed + ' km/h'
  $('strong').textContent = finished
    ? finished > 0
      ? 'North win!'
      : 'Sol win'
    : goal
      ? attack
        ? 'Goal!'
        : 'Sol score'
      : path.result === 'Saved' && !attack
        ? 'Great save!'
        : path.result
  $('#next').textContent = finished
    ? 'Play again'
    : mode === 'practice'
      ? 'Next kick →'
      : attack
        ? 'Defend →'
        : 'Shoot →'
}
$('#next').onclick = () => {
  if (finished) return start(mode)
  if (mode === 'match') attack = !attack
  ready()
}
$('#play').onclick = () => start('match')
$('#practice').onclick = () => start('practice')
$('#replay').onclick = () => run(true)
$('#quit').onclick = () => {
  cancel()
  state = 'menu'
  attack = true
  replaying = false
  $('main').hidden = false
  $('article').hidden = $('#quit').hidden = true
}
$('#audio').onclick = () => {
  muted = !muted
  sound('mute', muted ? 0 : 1)
  $('#audio').textContent = muted ? 'Muted' : 'Sound on'
}
function choose(dir) {
  launch({ dir, x: dir * 2.68, y: dir ? 1.42 : 0.71 })
}
for (const el of document.querySelectorAll('[data-dir]')) el.onclick = () => choose(Number(el.dataset.dir))
function cancel() {
  drag = null
  $('#reticle').hidden = true
}
const ray = new T.Raycaster(),
  plane = new T.Plane(new V(0, 0, 1), 52.5)
function aim(e) {
  ray.setFromCamera({ x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 }, camera)
  const p = ray.ray.intersectPlane(plane, new V())
  if (!p) return
  const x = clamp(p.x, -3.39, 3.39),
    y = clamp(p.y, 0.26, 2.2)
  const point = new V(x, y, -52.5).project(camera)
  const el = $('#reticle')
  el.hidden = false
  el.style.left = (point.x + 1) * 50 + '%'
  el.style.top = (1 - point.y) * 50 + '%'
  drag.selection = {
    x,
    y,
    dir: Math.abs(x) < 1.12 ? 0 : Math.sign(x),
    power: clamp((performance.now() - drag.start) / 850, 0.21, 1),
    bend: clamp((e.clientX - drag.x) * 0.18, -32, 32),
  }
}
pitch.onpointerdown = (e) => {
  if (state !== 'aim' || drag) return
  pitch.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, start: performance.now() }
  aim(e)
}
pitch.onpointermove = (e) => {
  if (drag?.id === e.pointerId) aim(e)
}
pitch.onpointerup = (e) => {
  if (drag?.id === e.pointerId) {
    aim(e)
    if (drag.selection) launch(drag.selection)
    cancel()
  }
}
pitch.onpointercancel = cancel
addEventListener('keydown', (e) => {
  if (e.repeat || state === 'menu') return
  if (e.key === 'Escape') $('#quit').click()
  if (state === 'result' && e.key === 'Enter') {
    e.preventDefault()
    $('#next').click()
    return
  }
  const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 0, a: -1, d: 1, w: 0 }[e.key]
  if (d !== undefined) choose(d)
})
function frame(now) {
  const dt = Math.min(0.1, (now - previous) / 1000)
  previous = now
  clock += dt
  if (state === 'flight') {
    const old = t
    t += dt * (replaying ? 0.47 : 1)
    if (old < 0.815 && t >= 0.815) sound('boot', 0.9)
    if (old < 0.815 + path.impact && t >= 0.815 + path.impact)
      sound(path.result === 'Goal' ? 'goal' : 'boot', 0.66)
    if (t >= 2.18) finish()
  }
  animate(dt)
}
async function init() {
  const [models, field] = await Promise.all([academy(), ground(scene, renderer, mobile)])
  grass = field
  fans = stadium(scene, mobile, supporters(models, renderer))
  net = goals(scene)
  teams = [0, 1].map((s) => [build(models, s, false), build(models, s, true)])
  animate(0.016)
  renderer.setAnimationLoop(frame)
  $('#play').disabled = $('#practice').disabled = false
  $('#play').textContent = 'Shootout →'
}
init().catch((e) => {
  console.error(e)
  $('#play').textContent = 'Reload pitch'
  $('#play').disabled = false
  $('#play').onclick = () => location.reload()
})
