import { Hall, loadFiles } from './scene.js'
import { FreeHit } from './game.js'
import { Match } from './match.js'
import { Room, cleanCode, makeCode } from './online.js'
import { Input } from './input.js'
import { Sound } from './sound.js'
import { WORDS } from './words.js'
import { TABLE, R } from './physics.js'

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tt.' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('tt.' + k, JSON.stringify(v)) } catch {} } } // tt. keeps these apart from every other game
const set = { help: 'casual', pace: 'easy', spin: 'none', hand: 'right', speed: 1, sound: true, trail: false, facts: false, lang: (document.documentElement.lang || 'en').startsWith('ar') ? 'ar' : 'en', ...store.get('settings', {}) }
const phone = matchMedia('(pointer: coarse)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches
let T = WORDS[set.lang], hall, game, input, mode = 'load', last = 0, sayT = 0, practice, room, match = null, seat = null, quiet = 0, views = null, vi = 0, padBall
const sound = new Sound(); sound.on = set.sound

function words() {
  T = WORDS[set.lang]; document.documentElement.lang = set.lang; document.documentElement.dir = set.lang === 'ar' ? 'rtl' : 'ltr'; document.title = T.title
  for (const e of $$('[data-w]')) e.textContent = T[e.dataset.w]
  for (const e of $$('[data-l]')) e.setAttribute('aria-label', T[e.dataset.l])
  $('#tip').textContent = phone ? T.tipTouch : T.tipMouse; $('#helpText').textContent = T['help' + { casual: 'C', professional: 'P', simulation: 'S' }[set.help]]
  if (mode === 'look') showView(); if (seat) lobby()
}
const show = m => { mode = m; document.body.dataset.mode = m; if (input) input.active = m === 'play'; if (game) game.hand.soft = false }
const num = n => n.toLocaleString(set.lang === 'ar' ? 'ar-EG' : 'en')
function score() {
  if (match) { const a = match.score[match.me], b = match.score[1 - match.me], s = match.myServe; $('#ptA').textContent = num(a); $('#ptB').textContent = num(b); $('#srvA').className = s ? 'on' : ''; $('#srvB').className = s ? '' : 'on'; return }
  $('#good').textContent = num(game.good); $('#fed').textContent = num(game.fed - (game.state === 'wait' || game.state === 'idle' ? 0 : 1)); $('#row').textContent = num(game.streak) }
function say(a, b, ok, secs = 1.5) { const e = $('#say'); $('#sayA').textContent = a; $('#sayB').textContent = b || ''; e.dataset.ok = ok; e.classList.add('on'); sayT = secs }

function onGame(n, e) {
  if (n === 'windup') sound.windup()
  else if (n === 'feed') sound.play('feed', 7, e.b.p)
  else if (n === 'hit') {
    sound.play(e.name, e.speed, e.p, e.name === 'paddle' ? e.off * 0.8 : 0)
    if (e.name === 'net' || e.name === 'tape') hall.net.hit(e.p, e.speed, Math.sign(e.b.v[1]) || 1)
    if (e.name === 'paddle' && phone && !e.far) navigator.vibrate?.(8)
  } else if (n === 'result') {
    const s = e.shot; score(); if (e.good && game.streak > store.get('best', 0)) store.set('best', game.streak)
    const coach = !set.facts && game.fed <= 12 && s && !s.swung && e.good ? T[phone ? 'coachTouch' : 'coachMouse'] : ''
    say(T[e.why], coach || (set.facts && s ? `${num(Math.round(s.speed * 3.6))} ${T.kmh} · ${T['k' + s.kind]} · ${num(Math.round(s.spin))} ${T.turns}` : ''), e.good)
  } else if (n === 'ready') { score(); say(e.mine ? T[phone ? 'serveTouch' : 'serveMouse'] : T.theyServe, '', e.mine, e.mine ? 6 : 2) }
  else if (n === 'begin') { score(); if (mode === 'end' || mode === 'lobby') play(); say(T.newGame, '', true) }
  else if (n === 'point') {
    score(); if (e.let) say(T.let, '', true); else say(e.won ? T.yourPoint : T.theirPoint, T[e.why] && e.why !== 'missed' && e.why !== 'in' ? T[e.why] : '', e.won)
    if (e.over) setTimeout(() => { if (match && match.state === 'over') { $('#endTitle').textContent = e.champion ? T.won : T.lost; $('#endScore').textContent = `${num(match.score[match.me])} – ${num(match.score[1 - match.me])}`; show('end'); $('#rematch').focus({ preventScroll: true }) } }, 1300)
  }
}
const play = () => { show('play'); hall.view = null }

// ---- playing a friend
const keep = { get: () => { try { return JSON.parse(sessionStorage.getItem('tt.seat')) } catch { return null } }, set: v => { try { v ? sessionStorage.setItem('tt.seat', JSON.stringify(v)) : sessionStorage.removeItem('tt.seat') } catch {} } }
const invite = new URLSearchParams(location.search).get('room')
const roomUrl = code => { const u = new URL(location.href); u.hash = ''; code ? u.searchParams.set('room', code) : u.searchParams.delete('room'); return u.href }
function lobby(state, error) { // what the panel shows
  const wait = !!seat; document.body.dataset.room = match ? 'match' : wait ? 'wait' : 'none'
  $('#lobbyStart').hidden = wait; $('#lobbyWait').hidden = !wait; if (seat) $('#roomCode').textContent = seat.code
  if (state !== undefined) { $('#lobbyState').dataset.k = state; $('#lobbyError').textContent = error ? T[error] : '' } const k = $('#lobbyState').dataset.k; $('#lobbyState').textContent = k ? T[k] : ''
}
async function enter(code, host) {
  sound.start(); seat = { code, host }; lobby('connecting')
  try { await room.open(code, host); if (!seat) return; keep.set(seat); history.replaceState(null, '', roomUrl(code)); if (!match) lobby('waitJoin') }
  catch (e) { console.warn(e); room.leave(); seat = null; lobby('', 'offline') }
}
function leave(error) {
  room.leave(); seat = match = null; keep.set(null); history.replaceState(null, '', roomUrl('')); game = input.game = practice; hall.setMatch(false); $('#say').classList.remove('on'); lobby('', error); show(error ? 'lobby' : 'title')
}
const hello = () => room.send('hello', { ev: match.ev })
function onPeer(here) {
  quiet = 0; if (!here) { if (match && match.state !== 'over') say(T.gone, '', false, 1e9); return }
  if (!match) { match = new Match(set, onGame, seat.host ? 0 : 1, ev => room.send('ev', { ev })); hall.setMatch(true); game = input.game = match; lobby(''); score(); play() } else if (mode !== 'end') say(T.newGame, '', true, 0.01)
  hello(); room.send('ping', { at: performance.now() })
}
function onMessage(m) {
  if (!match) return; quiet = 0
  if (m.t === 'pose') match.look(m)
  else if (m.t === 'ev') match.receive(m.ev)
  else if (m.t === 'hello') { const theirs = m.ev?.seq || 0; if (theirs > match.seq) match.receive(m.ev); else if (match.seq > theirs) room.send('ev', { ev: match.ev }); else if (!match.seq) { if (seat.host) match.open(); else hello() } }
  else if (m.t === 'ping') room.send('pong', { at: m.at })
  else if (m.t === 'pong') { const r = (performance.now() - m.at) / 1000; if (r > 0 && r < 2) match.rtt += (r - match.rtt) * 0.4 }
}
let poseT = 0, pingT = 0
function online(dt) { // what the friend needs to see, and noticing when they go quiet
  if ((poseT -= dt) <= 0) { poseT = 0.08; room.send('pose', match.pose()) }
  if ((pingT -= dt) <= 0) { pingT = 2.5; room.send('ping', { at: performance.now() }) }
  if ((quiet += dt) > 4 && room.peer) { say(room.up ? T.slow : T.lost1, '', false, 0.5) }
}
function friendControls() {
  room = new Room({ peer: onPeer, message: onMessage, full: () => leave('full'), link: up => { if (match && !up) say(T.lost1, '', false, 3); else if (match && up) hello() } })
  $('.friend').onclick = () => { sound.start(); lobby(''); show('lobby'); if (!seat) { const code = cleanCode(invite); $('#code').value = code; (code ? $('#joinForm button') : $('#create')).focus({ preventScroll: true }) } }
  $('#create').onclick = () => enter(makeCode(), true)
  $('#joinForm').onsubmit = e => { e.preventDefault(); const code = cleanCode($('#code').value); if (code.length !== 6) return lobby('', 'badCode'); const k = keep.get(); enter(code, k?.code === code && k.host) }
  $('#share').onclick = async () => { const url = roomUrl(seat.code); try { if (phone && navigator.share) await navigator.share({ title: T.title, url }); else { await navigator.clipboard.writeText(url); lobby('copied'); setTimeout(() => { if (seat && !match) lobby('waitJoin') }, 1800) } } catch {} }
  $('#lobbyBack').onclick = () => leave(); for (const b of $$('.leave')) b.onclick = () => leave()
  $('#rematch').onclick = () => { match.again() }; lobby('')
}

function controls() {
  for (const g of $$('[data-set]')) g.addEventListener('change', e => {
    const k = g.dataset.set, v = e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? +e.target.value : e.target.value
    set[k] = v; store.set('settings', set); if (k === 'sound') sound.set(v); if (k in game.set) game.set[k] = v; words()
  })
  for (const g of $$('[data-set]')) for (const i of g.querySelectorAll('input')) { const v = set[g.dataset.set]; if (i.type === 'checkbox') i.checked = v; else if (i.type === 'range') i.value = v; else i.checked = i.value === v }
  const begin = () => { sound.start(); play(); if (match) return; if (game.state === 'idle') game.start() }
  $('#play').onclick = begin; $('#go').onclick = begin; $('#again').onclick = () => { game.reset(); score(); begin() }
  $('#pause').onclick = pause; for (const b of $$('.look')) b.onclick = () => { show('look'); vi = 0; showView() }
  $('#lookDone').onclick = () => { hall.view = null; padBall = null; show(game.fed || match ? 'pause' : 'title') }
  $('#lookNext').onclick = () => { vi = (vi + 1) % views.length; showView() }; $('#lookPrev').onclick = () => { vi = (vi + views.length - 1) % views.length; showView() }
  addEventListener('keydown', e => {
    if (e.code === 'Escape') { if (mode === 'play') pause(); else if (mode === 'pause') begin(); else if (mode === 'look') $('#lookDone').click() }
    else if (mode === 'look' && e.code.startsWith('Arrow')) $(e.code === 'ArrowRight' === (set.lang !== 'ar') ? '#lookNext' : '#lookPrev').click()
  })
  document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') pause() })
}
function pause() { show('pause'); $('#go').focus({ preventScroll: true }) }

views = [
  ['vHall', { p: [3.6, -6.2, 2.6], t: [-0.9, 1.5, 1.1], f: 62 }], ['vTable', { p: [0.55, -1.72, 0.93], t: [0.69, -1.31, 0.752], f: 26 }], ['vNet', { p: [1.16, -0.36, 0.93], t: [0.85, 0, 0.795], f: 26 }],
  ['vPaddle', { p: [-0.1, -2.48, 1.36], t: [-0.075, -2.0, 1.075], f: 32 }], ['vBall', { p: [0.12, -0.86, 0.825], t: [0.12, -0.62, 0.781], f: 18 }], ['vFloor', { p: [-1.6, -1.95, 0.55], t: [-1.0, -1.0, 0], f: 36 }], ['vMachine', { p: [-0.75, 0.75, 1.42], t: [0, 1.95, 1.08], f: 36 }],
]
function showView() { const [k, v] = views[vi]; $('#lookName').textContent = T[k]; hall.view = v; padBall = k === 'vBall' ? { p: [0.12, -0.62, TABLE.top + R], prev: [0.12, -0.62, TABLE.top + R], q: [0.02, 0, 0.12, 0.99], still: true } : null; if (still) hall.jump = true }

// Lowers sharpness first when frames run slow; play itself always runs at the same rate.
const pace = { list: [], wait: 90, hold: 0, before: 0, capped: false }
function adapt(dt) {
  if (dt > 0.2 || mode === 'look' || pace.wait-- > 0) return
  pace.list.push(dt * 1000); if (pace.list.length < 60) return
  const ms = pace.list.sort((a, b) => a - b)[30], old = hall.scale; pace.list.length = 0
  if (pace.before) { // did the last drop help? If not, the device is holding the rate itself (low power mode), so give the sharpness back
    if (ms > pace.before * 0.9) { hall.scale = pace.from; pace.capped = true }
    pace.before = 0
  } else if (ms > 21 && hall.scale > 0.6 && !pace.capped) { pace.before = ms; pace.from = old; hall.scale = Math.max(0.6, old - 0.16); pace.hold = 12 }
  else if (ms < 17.4 && hall.scale < 1 && --pace.hold < 0) { hall.scale = Math.min(1, old + 0.08); pace.hold = 12 }
  if (old !== hall.scale) { resize(); pace.wait = 20 }
}
function resize() { hall.resize(innerWidth, innerHeight) }

let tail = []
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now
  if (document.hidden) return
  let f = 1
  if (mode === 'play') {
    input.frame(dt); if (match) online(dt); if (!match || room.peer) f = game.update(dt); score()
    if (sayT > 0 && (sayT -= dt) <= 0) $('#say').classList.remove('on')
    if (set.trail && game.live && !game.live.still) { tail.push([...game.live.p]); if (tail.length > 14) tail.shift() } else tail.length = 0
  }
  const p = game.pad
  if (mode === 'look' && views[vi][0] === 'vPaddle') hall.setPaddle([-0.1, -2, 1.1], -0.62, -0.55, set.hand === 'left', dt)
  else hall.setPaddle([p.x, p.y, p.z], p.pitch, p.yaw, set.hand === 'left', dt)
  if (match) { const q = match.far; hall.setPaddle([-q.x, -q.y, q.z], q.pitch, q.yaw, q.left, dt, hall.farPad) }
  hall.pad.visible = mode !== 'look' || views[vi][0] === 'vPaddle' || views[vi][0] === 'vHall'
  hall.setBalls(padBall ? [...game.balls, padBall] : game.balls, f, set.trail ? tail : null, mode === 'play' && !game.live?.held ? game.live : null, mode !== 'play' ? [] : match ? [p, match.far] : [p]); hall.render(dt, p.x); adapt(dt)
}

async function boot() {
  words(); show('load')
  const probe = document.createElement('canvas'); if (!probe.getContext('webgl2')) return fail('no3d')
  try {
    const base = new URL('../assets/', import.meta.url).href, files = await loadFiles(base, SIZES, p => { $('#bar').style.transform = `scaleX(${p})` })
    hall = new Hall($('#view'), files, { phone, still })
  } catch (e) { console.error(e); return fail('failed') }
  game = practice = new FreeHit(set, onGame); input = new Input($('#view'), hall, game, { speed: () => set.speed })
  controls(); friendControls(); words(); resize(); addEventListener('resize', resize); hall.jump = true; hall.gl.compile(hall.scene, hall.cam)
  $('#view').addEventListener('webglcontextlost', e => { e.preventDefault(); fail('turn') })
  show('title'); if (cleanCode(invite).length === 6) $('.friend').click(); requestAnimationFrame(frame); window.__tt = { hall, get game() { return game }, set, input, show, sound, room }
}
function fail(k) { show('fail'); $('#why').textContent = T[k]; $('#retry').onclick = () => location.reload() }
boot()
