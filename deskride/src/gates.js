// Trails to look at and choose from: the cones, the light between them, the pointer to the next gate, the readout and the panel. Loaded last.
import { layout, Trails } from './trails.js';
const { sin, cos, PI, abs, min, max, hypot, atan2, exp } = Math, clock = t => { const m = Math.floor(t / 60), s = (t - m * 60).toFixed(1).padStart(4, '0'); return m + ':' + s; };
const CSS = `
#trail{position:fixed;left:max(12px,env(safe-area-inset-left));top:calc(max(12px,env(safe-area-inset-top)) + 56px);display:grid;grid-template-columns:auto auto;gap:0 14px;padding:9px 14px;border-radius:14px;background:#1a120ccc;pointer-events:none;font-variant-numeric:tabular-nums}
#trail b{font-size:21px;line-height:1.15}#trail span{align-self:end;color:#f3dcc0}#trail small{grid-column:1/-1;font-size:14px;color:#f3dcc0}#trail small.lost{color:#ffb38a}
#mark{position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;will-change:transform}#mark svg{position:absolute;left:-17px;top:-17px;width:34px;height:34px;overflow:visible;fill:#f0560c;stroke:#fff6e9;stroke-width:2.2;stroke-linejoin:round}#mark span{position:absolute;top:18px;left:-40px;width:80px;text-align:center;font-weight:700;font-size:14px;text-shadow:0 0 4px #1a120c,0 0 3px #1a120c,0 1px 2px #1a120c}
dialog{border:0;padding:0;margin:auto;width:min(720px,calc(100vw - 24px));max-height:calc(100dvh - 24px);border-radius:20px;background:#231810;color:#fff6e9;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}dialog::backdrop{background:#120a0499}
dialog header{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;padding:14px 14px 10px 20px;background:#231810}dialog h2{margin:0;font-size:22px;line-height:1.2}dialog h3{margin:18px 20px 8px;font-size:16px}
dialog button{background:#3a281a;border-radius:12px;min-height:48px;padding:0 18px;font-weight:600}dialog button:hover{background:#4b3423}dialog button.go{background:#d9480a}dialog button.go:hover{background:#c23f07}#shut{width:48px;padding:0;font-size:24px;line-height:1}
.list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;padding:0 14px}.list button{display:grid;grid-template-columns:1fr auto;gap:2px 10px;text-align:left;padding:11px 14px;font-weight:500}.list strong{font-size:16px}.list small{font-size:14px;color:#e3c9aa}.list em{font-style:normal;font-variant-numeric:tabular-nums;font-size:14px;color:#e3c9aa;text-align:right}.list button.now{outline:2px solid #ff7a30;outline-offset:-2px}
.stars{display:inline-flex;gap:3px;justify-content:end}.stars svg{width:18px;height:18px;fill:none;stroke:#b9987a;stroke-width:1.8;stroke-linejoin:round}.stars svg.on{fill:#ffb22e;stroke:#ffb22e}
.tries{list-style:none;margin:0;padding:0 20px 20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px 22px}.tries li{display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:start}.tries svg{width:22px;height:22px;fill:none;stroke:#b9987a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.tries .on svg{stroke:#ffb22e}.tries strong{display:block;font-size:15px}.tries small{font-size:14px;color:#e3c9aa}
#over .time{font-size:44px;font-weight:800;line-height:1.1;padding:0 20px;font-variant-numeric:tabular-nums}#over .note{padding:2px 20px 12px;color:#e3c9aa}#over ul{list-style:none;margin:0;padding:0 20px 18px;display:grid;gap:9px}#over li{display:flex;gap:11px;align-items:center}#over li .stars svg{width:24px;height:24px}.row{display:flex;flex-wrap:wrap;gap:8px;padding:0 20px 20px}
@media(pointer:coarse) and (max-height:520px){#trail{grid-template-columns:auto auto auto;align-items:baseline}#trail small{grid-column:auto}}
@media(prefers-reduced-motion:no-preference){dialog[open]{animation:up .18s ease-out}@keyframes up{from{opacity:0;transform:translateY(10px)}}}`;
const STAR = '<path d="M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.800z"/>', star = on => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}">${STAR}</svg>`;

export async function buildGates({ desk, scene, cam, renderer, target, world, room, phys, input, light, toast, snap, sound }, lib) {
  const { Bin, canvasTex, DoubleSide, Group, InstancedMesh, lathe, Matrix4, Mesh, MeshBasicMaterial, Object3D, PHONE, PlaneGeometry, rbox, seat, surface, Vector3, AdditiveBlending } = lib, L = layout(world), root = new Group();
  const $ = (tag, html, props = {}) => { const e = Object.assign(document.createElement(tag), props); e.innerHTML = html; document.body.append(e); return e; }; document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const kept = { read() { try { return JSON.parse(localStorage.getItem('deskride') || 'null'); } catch { return null; } }, write(o) { try { localStorage.setItem('deskride', JSON.stringify(o)); } catch { } } };

  // ---- cones: orange with a white sleeve, on a black rubber foot
  const matt = (color, roughness, name) => surface({ color, roughness, metalness: 0, name }, { room: 1, bump: 'vn(q.xz*50.+q.y*40.)*.001' }), n = L.cones.length, C = L.CONE, r = y => C.r + (C.tip - C.r) * (y - C.foot) / (C.h - C.foot);
  const skin = (a, b, o = 0) => lathe([[r(a) + o, a], [r(b) + o, b]], PHONE ? 24 : 36), parts = [
    [matt(0xf0560c, 0.42, 'cone orange'), [lathe([[C.r + 0.16, C.foot - 0.02], [C.r + 0.15, C.foot + 0.1], [C.r, C.foot + 0.2], [r(4.45), 4.45], [r(4.6) - 0.06, 4.6], [0.2, 4.58], [0.16, 4.2], [0, 4.2]], PHONE ? 24 : 36)]],
    [matt(0xf6f1e6, 0.35, 'cone white'), [skin(1.75, 2.75, 0.02), skin(3.35, 3.95, 0.02)]], [matt(0x161718, 0.85, 'cone foot'), [rbox(C.a * 2, C.foot, C.a * 2, 0.12, 5).translate(0, C.foot / 2, 0)]]].map(([m, g]) => { const o = new InstancedMesh(g.length > 1 ? lib.merge(g) : g[0], m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; root.add(o); return o; });
  const soft = canvasTex(64, 64, g => { const q = g.createRadialGradient(32, 32, 6, 32, 32, 32); q.addColorStop(0, '#000c'); q.addColorStop(0.45, '#0007'); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  const shade = new InstancedMesh(new PlaneGeometry(5, 5).rotateX(-PI / 2), new MeshBasicMaterial({ map: soft, color: 0x120a04, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), n); shade.frustumCulled = false; shade.renderOrder = 1; root.add(shade);
  // ---- a curtain of light hangs between the next pair; it is only light, so it is drawn as light
  const glow = canvasTex(256, 128, g => { const v = g.createLinearGradient(0, 128, 0, 0); v.addColorStop(0, '#fff'); v.addColorStop(0.12, '#999'); v.addColorStop(0.5, '#3a3a3a'); v.addColorStop(1, '#000'); g.fillStyle = v; g.fillRect(0, 0, 256, 128); const e = g.createLinearGradient(0, 0, 256, 0); e.addColorStop(0, '#000'); e.addColorStop(0.06, '#0000'); e.addColorStop(0.94, '#0000'); e.addColorStop(1, '#000'); g.fillStyle = e; g.fillRect(0, 0, 256, 128); });
  const veil = () => { const m = new Mesh(new PlaneGeometry(1, 1).translate(0, 0.5, 0), new MeshBasicMaterial({ map: glow, color: 0xff8a3c, blending: AdditiveBlending, transparent: true, depthWrite: false, side: DoubleSide, toneMapped: false })); m.renderOrder = 3; m.visible = false; root.add(m); return m; }, next = veil(), gone = veil(), hang = (m, g) => { m.position.set(g.x, g.y + 0.1, g.z); m.rotation.y = g.yaw + PI / 2; m.scale.set(g.half * 2 - 1.6, 6, 1); };
  let flash = 0, left = 0, warned = false, over = 0;

  // ---- readout, pointer and panel
  const strip = $('div', '<b></b><span></span><small></small>', { id: 'trail', hidden: true }), [time, count, state] = strip.children, mark = $('div', '<svg viewBox="-17 -17 34 34"><path d="M0 13L-12-8L0-3L12-8z"/></svg><span></span>', { id: 'mark', hidden: true }), arrow = mark.firstChild, far = mark.lastChild; mark.setAttribute('aria-hidden', 'true');
  const box = $('dialog', '', { id: 'trails' }), end = $('dialog', '', { id: 'over' }), flag = document.getElementById('b-trail'); box.setAttribute('aria-label', 'Trails'); end.setAttribute('aria-label', 'Trail finished');
  const say = (what, d) => {
    sound()?.cue(what, d); if (what === 'cone') return toast(trails.live ? 'Cone down' : 'Cone down before the start'); if (what === 'gate') { hang(gone, d); flash = 1; return; }
    if (what === 'try') { flag.classList.add('new'); setTimeout(() => flag.classList.remove('new'), 5000); return toast('Challenge done: ' + d.name, 4); } if (what === 'finish') over = 1.1; };
  const trails = new Trails(phys, L, { say, store: kept });
  const open = d => { input.free(true); d.showModal(); d.scrollTop = 0; }, close = () => { for (const d of [box, end]) if (d.open) d.close(); }; for (const d of [box, end]) { d.addEventListener('close', () => { if (!box.open && !end.open) input.free(false); }); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  const go = id => { close(); over = 0; trails.start(id); if (trails.trail.lights) light(); warned = false; snap(); sound()?.cue('start'); };
  const stop = () => { close(); trails.stop(); };
  function list() {
    if (box.open) return close(); close(); const { trails: T, tries } = trails.kept, won = L.LIST.reduce((a, t) => { const m = T[t.id] || {}; return a + !!m.done + !!m.clean + !!m.quick; }, 0), did = L.TRY.filter(t => tries[t.id]).length;
    box.innerHTML = `<header><h2>Trails</h2><button id="shut" aria-label="Close">×</button></header>${trails.trail ? `<div class="row"><button class="go" data-do="again">Restart ${trails.trail.name}</button><button data-do="stop">Drive freely</button></div>` : ''}<div class="list">${L.LIST.map(t => { const m = trails.marks(t.id), s = +m.done + m.clean + m.quick; return `<button data-go="${t.id}" class="${trails.trail === t ? 'now' : ''}" aria-label="${t.name}. ${t.where}. ${s} of 3 stars${m.best ? ', best ' + clock(m.best) : ''}"><strong>${t.name}</strong><span class="stars">${star(m.done) + star(m.clean) + star(m.quick)}</span><small>${t.where}</small><em>${m.best ? clock(m.best) : t.long.toFixed(1) + ' m'}</em></button>`; }).join('')}</div><h3>Challenges, any time while driving: ${did} of ${L.TRY.length}</h3><ul class="tries">${L.TRY.map(t => `<li class="${tries[t.id] ? 'on' : ''}"><svg viewBox="0 0 24 24" role="img" aria-label="${tries[t.id] ? 'Done' : 'Not done'}"><circle cx="12" cy="12" r="9.500"/>${tries[t.id] ? '<path d="M7.500 12.500l3 3 6-7"/>' : ''}</svg><div><strong>${t.name}</strong><small>${t.what}</small></div></li>`).join('')}</ul>`;
    box.querySelector('h2').textContent = `Trails: ${won} of ${L.LIST.length * 3} stars`; open(box);
  }
  function finish(r) {
    const line = (on, a, b) => `<li><span class="stars">${star(on)}</span>${on ? a : b}</li>`, touched = [r.cones && `${r.cones} cone${r.cones > 1 ? 's' : ''} knocked`, r.helped && 'recovery used'].filter(Boolean).join(', '), i = L.LIST.indexOf(r.trail), after = L.LIST[(i + 1) % L.LIST.length];
    end.innerHTML = `<header><h2>${r.trail.name} finished</h2><button id="shut" aria-label="Close">×</button></header><div class="time">${clock(r.time)}</div><p class="note" style="margin:0">${r.best ? r.was ? `Your best yet, down from ${clock(r.was)}` : 'Your first time here' : `Your best is ${clock(trails.marks(r.trail.id).best)}`}</p><ul>${line(true, 'Reached the finish', '')}${line(r.clean, 'Clean: no cones, no recovery', `Clean run: ${touched}`)}${line(r.quick, `Quick: under ${clock(r.trail.par)}`, `Quick run: under ${clock(r.trail.par)}`)}</ul><div class="row"><button class="go" data-do="again">Again</button><button data-go="${after.id}">Next: ${after.name}</button><button data-do="all">All trails</button><button data-do="stop">Drive freely</button></div>`; close(); open(end); end.querySelector('.go').focus();
  }
  for (const d of [box, end]) d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'shut') return d === end ? stop() : close(); if (b.dataset.go) go(b.dataset.go); else if (b.dataset.do === 'again') go(trails.trail.id); else if (b.dataset.do === 'stop') stop(); else if (b.dataset.do === 'all') { stop(); list(); } });
  end.addEventListener('cancel', () => trails.stop());

  const O = new Object3D(), v = new Vector3(), M = new Matrix4(), zero = new Matrix4().makeScale(0, 0, 0);
  function cones() { L.cones.forEach((p, i) => { const m = p.m; if (p.off || p.gone) M.copy(zero); else M.set(m[0], m[1], m[2], p.x, m[3], m[4], m[5], p.y, m[6], m[7], m[8], p.z, 0, 0, 0, 1); for (const o of parts) o.setMatrixAt(i, M);
      const h = p.home, stood = !p.off && !p.gone && h && m[4] > 0.9 && abs(p.y - h.y) < 0.3; if (stood) { O.position.set(p.x, h.y + 0.006, p.z); O.rotation.y = 0; O.updateMatrix(); shade.setMatrixAt(i, O.matrix); } else shade.setMatrixAt(i, zero); }); for (const o of [...parts, shade]) o.instanceMatrix.needsUpdate = true; }
  function tick(dt) {
    trails.update(dt); const g = trails.gate, t = trails.trail; if (root.visible || t) { root.visible = !!t; cones(); }
    if (over > 0 && (over -= dt) <= 0) finish(trails.result);
    flash = max(0, flash - dt * 1.8); gone.visible = flash > 0; gone.material.color.setRGB(1.0, 0.86, 0.5).multiplyScalar(flash * flash * 4); gone.scale.y = 6 + (1 - flash) * 5;
    next.visible = !!g; if (g) { hang(next, g); left += dt; next.material.color.setRGB(1, 0.36, 0.08).multiplyScalar(2.2 + 0.4 * sin(left * 3.2)); }
    strip.hidden = !t; if (t) { const s = trails.done ? trails.result.time : trails.t, a = clock(s), k = trails.live || trails.done ? `${trails.i} of ${t.gates.length}` : t.name, lost = trails.down.size || trails.helped, q = !trails.live && !trails.done ? 'Drive through to start' : lost ? [trails.down.size && `${trails.down.size} cone${trails.down.size > 1 ? 's' : ''} down`, trails.helped && 'recovered'].filter(Boolean).join(', ') : 'Clean so far'; put(time, a); put(count, k); put(state, q); state.className = lost ? 'lost' : ''; }
    mark.hidden = !g || box.open || end.open; if (g && !mark.hidden) point(g);
    // off the edge in the middle of a trail
    if (g && !warned && phys.ch.p[1] < g.y - 14 && phys.ch.p[1] < min(...t.gates.slice(max(0, trails.i - 1), trails.i + 1).map(g => g.y)) - 6 && phys.grounded === 4) { warned = true; toast(PHONE ? 'Hold recover to go back to the last gate' : 'Hold R to go back to the last gate', 5); }
  }
  const put = (e, s) => { if (e.textContent !== s) e.textContent = s; };
  // The pointer sits over the gate, or at the edge of a clear part of the screen, turned towards it
  function point(g) {
    v.set(g.x, g.y + 9.5, g.z).project(cam); const W = innerWidth, H = innerHeight, touch = matchMedia('(pointer:coarse)').matches, tall = H > W, x0 = touch && !tall ? 60 : 44, x1 = W - x0, y0 = touch ? tall ? 190 : 104 : 126, y1 = H - (touch ? tall ? 250 : 60 : 78); let x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, a = 0; const behind = v.z > 1;
    if (behind || x < x0 || x > x1 || y < y0 || y > y1) { const cx = W / 2, cy = (y0 + y1) / 2; let dx = x - cx, dy = y - cy; if (behind) { dx = -dx; dy = max(abs(dy), abs(dx) * 0.4); } const k = min(dx ? (dx > 0 ? x1 - cx : cx - x0) / abs(dx) : 1e9, dy ? (dy > 0 ? y1 - cy : cy - y0) / abs(dy) : 1e9); x = cx + dx * k; y = cy + dy * k; a = atan2(dy, dx) * 180 / PI - 90; }
    mark.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; arrow.style.transform = `rotate(${a.toFixed(0)}deg)`; const p = phys.ch.p, d = hypot(g.x - p[0], g.y + 3.8 - p[1], g.z - p[2]); put(far, d < 100 ? Math.round(d / 5) * 5 + ' cm' : (d / 100).toFixed(1) + ' m');
  }
  // what the desk tells us: the station's own listeners stay, ours are added
  const { key, lamp } = world.events; world.events.key = k => { key(k); trails.key(); sound()?.key(k); }; world.events.lamp = () => { lamp(); trails.lamp(); sound()?.key('lamp'); };
  cones(); renderer.setRenderTarget(target); next.visible = gone.visible = true; const built = renderer.extensions.has('KHR_parallel_shader_compile') ? renderer.compileAsync(root, cam, scene).catch(() => { }) : renderer.compile(root, cam, scene); renderer.setRenderTarget(null); await built; next.visible = gone.visible = root.visible = false; desk.root.add(root);
  return { tick, list, go, stop, trails, layout: L, get open() { return box.open || end.open; } };
}
