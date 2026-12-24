// The garage: a sheet along the bottom while the camera walks round whichever RC is picked. It changes over where it stands.
const CSS = `
#garage{position:fixed;z-index:2;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(700px,calc(100vw - 24px));padding:14px;border-radius:20px;background:#231810f2;display:grid;gap:12px}
#garage div{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}#garage button{min-height:48px;padding:0 10px;border-radius:12px;background:#3a281a;font-weight:600}#garage button:hover{background:#4b3423}
#garage [aria-checked=true]{background:#fff6e9;color:#2a1a0c}#garage [aria-checked=true]:hover{background:#fff6e9}#garage [aria-busy=true]{animation:wait .8s ease-in-out infinite alternate}@keyframes wait{to{opacity:.45}}
#garage footer{display:flex;gap:16px;align-items:center;justify-content:space-between}#garage p{margin:0;min-height:2.7em;color:#f3dcc0;text-wrap:pretty}#garage p b{display:block;color:#fff6e9;font-size:17px}#garage .go{background:#d9480a;padding:0 26px;flex:none}#garage .go:hover{background:#c23f07}
body.garage .pad,body.garage #stop,body.garage #keys,body.garage #mark{visibility:hidden}
@media(max-width:560px){#garage div{grid-template-columns:repeat(6,1fr)}#garage div button{grid-column:span 2}#garage div button:nth-child(n+4){grid-column:span 3}#garage p{min-height:6.2em}}
@media(max-height:520px){#garage{gap:8px;padding:10px}#garage p{min-height:2.7em}}
@media(prefers-reduced-motion:reduce){#garage [aria-busy=true]{animation:none;opacity:.6}}`;
const ABOUT = {
  crawler: ['Crawler', 'Slow and sure-footed. It climbs almost anything if you take your time.'],
  buggy: ['Buggy', 'Light, quick and soft on its springs. It skims over bumps, but the boulders are hard work.'],
  monster: ['Monster truck', 'Huge tyres and plenty of pull. It rolls over what the others go round, and jumps.'],
  rally: ['Rally car', 'Low, quick and planted. Brake while you turn and the tail slides out. Keep it on smooth ground: it cannot climb the steep trails.'],
  drift: ['Drift car', 'The fastest, driven from the back. In high gear, hold the throttle and turn: it slides until you let go. Best on the open floor, so drive it off the desk.'],
};
export function open({ now, wear, toast, show }) {
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS })); const box = document.createElement('section'); box.id = 'garage'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Garage');
  box.innerHTML = `<div role="radiogroup" aria-label="Choose an RC">${Object.entries(ABOUT).map(([id, [n]]) => `<button role="radio" data-id="${id}">${n}</button>`).join('')}</div><footer><p aria-live="polite"></p><button class="go">Drive</button></footer>`; document.body.append(box);
  const tabs = [...box.querySelectorAll('[data-id]')], say = box.querySelector('p'), go = box.querySelector('.go'); let want = null;
  const mark = () => { const id = want || now(); for (const t of tabs) { const on = t.dataset.id === id; t.setAttribute('aria-checked', on); t.tabIndex = on ? 0 : -1; t.setAttribute('aria-busy', on && !!want); } say.innerHTML = `<b>${ABOUT[id][0]}</b>${ABOUT[id][1]}`; go.disabled = !!want; };
  // one change at a time; a newer pick made meanwhile follows on
  async function pick(id) { const busy = want; want = id; mark(); if (busy) return; while (want && want !== now()) { const id = want; try { await wear(id); } catch (e) { console.warn(e); toast('That one could not be loaded. Check your connection'); want = null; } if (want === id) want = null; } want = null; mark(); }
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b === go) toggle(); else pick(b.dataset.id); });
  box.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], i = tabs.indexOf(document.activeElement); if (e.key === 'Escape') toggle(); else if (d && i >= 0) { const t = tabs[(i + d + tabs.length) % tabs.length]; t.focus(); pick(t.dataset.id); } else return; e.preventDefault(); });
  function toggle() { box.hidden = !box.hidden; document.body.classList.toggle('garage', !box.hidden); if (!box.hidden) { mark(); tabs.find(t => t.tabIndex === 0).focus({ preventScroll: true }); } show(!box.hidden, box.getBoundingClientRect().height); }
  return { toggle, pick, get open() { return !box.hidden; } };
}
