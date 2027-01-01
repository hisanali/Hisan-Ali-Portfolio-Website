// Sheets and small read-outs. Plain page elements, so they work with touch, keyboard and screen readers alike.
const $ = id => document.getElementById(id), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
let back = null, shut = null;
export const sheet = {
  get open() { return !$('sheet').hidden; },
  /** o: { title, note, rows: [{ label, note, side, off, on, swatch, pressed }], onclose }. A row's `on` may return a new sheet description to stay open. */
  show(o) {
    const S = $('sheet'), was = !S.hidden; if (!was) back = document.activeElement; shut = o.onclose; S.replaceChildren(); const h = el('div', 'head'), t = el('h2', '', o.title), x = el('button', 'x', 'Close'); t.id = 'sheet-t'; x.onclick = () => sheet.close(); h.append(t, x); S.append(h); if (o.note) S.append(el('p', 'note', o.note)); if (o.body) S.append(o.body);
    const L = el('div', o.grid ? 'grid' : 'list'); for (const r of o.rows || []) { if (r.head) { L.append(el('h3', '', r.head)); continue; } const b = el('button'), m = el('span', 'm'); if (r.swatch) { const s = el('i', 'sw'); s.style.background = r.swatch; b.append(s); } m.append(el('b', '', r.label)); if (r.note) m.append(el('small', '', r.note)); b.append(m); if (r.side) b.append(el('span', 'side', r.side)); if (r.off) b.disabled = true; if (r.pressed !== undefined) b.setAttribute('aria-pressed', !!r.pressed); b.onclick = () => { const n = r.on?.(); if (n && n.title) { const at = [...S.querySelectorAll('.list button,.grid button')].indexOf(b); sheet.show(n); S.querySelectorAll('.list button,.grid button')[at]?.focus(); } else if (n !== true) sheet.close(); }; L.append(b); } S.append(L); S.hidden = false; document.documentElement.classList.add('paper'); if (!was) (S.querySelector('.list button:not(:disabled),.grid button:not(:disabled)') || x).focus({ preventScroll: true }); S.scrollTop = 0;
  },
  close() { const S = $('sheet'); if (S.hidden) return; S.hidden = true; document.documentElement.classList.remove('paper'); const f = shut; shut = null; f?.(); if (back?.isConnected && back !== document.body) back.focus({ preventScroll: true }); else $('view').focus({ preventScroll: true }); },
};
/** black for a moment, with words over it; `f` runs while nothing can be seen */
export function fade(text, f, hold = 1100) { const v = $('veil'); v.textContent = text; v.classList.add('on'); return new Promise(r => setTimeout(() => { f?.(); setTimeout(() => { v.classList.remove('on'); r(); }, hold); }, 520)); }
