// Falak Airways: small shared helpers for the page (words, money, toasts, dialogs).
import { AR, L } from '/templates/falak-air/demo/i18n.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/* ----- language ----- */
export const ui = { lang: 'en' };
const EN = {}, langFns = new Set();
const fill = (s, a) => String(s).replace(/\{(\d)\}/g, (m, i) => (a[i] === undefined ? '' : a[i]));
export function t(key, ...a) {
  let v = L[ui.lang];
  for (const k of key.split('.')) v = v == null ? v : v[k];
  if (v == null) { v = L.en; for (const k of key.split('.')) v = v == null ? v : v[k]; }
  return typeof v === 'string' ? fill(v, a) : v;
}
export const omr = (n) => t('omr', Number(n).toFixed(3));
export const cityName = (d) => (ui.lang === 'ar' ? d.ar : d.en);
export const onLang = (fn) => { langFns.add(fn); };
export function setLang(lang) {
  ui.lang = lang;
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  for (const el of $$('[data-i18n]')) {
    const k = el.dataset.i18n;
    if (!(k in EN)) EN[k] = el.textContent;
    el.textContent = lang === 'ar' && AR[k] ? AR[k] : EN[k];
  }
  langFns.forEach((fn) => fn(lang));
}
export const dateFmt = (d, opt = { weekday: 'short', day: 'numeric', month: 'short' }) => new Intl.DateTimeFormat(ui.lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB', opt).format(d);

/* ----- toast ----- */
let toastT = 0;
export function toast(msg) {
  const el = $('#toast');
  el.textContent = '';
  requestAnimationFrame(() => { el.textContent = msg; el.classList.add('is-on'); });
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('is-on'), 4600);
}

/* ----- modal dialogs: trap focus, Escape closes, focus returns ----- */
const BG = ['main', '.hd-wrap', '.ft'];
let open = null;
export function openModal(el, opener, onClose) {
  if (open) closeModal();
  open = { el, opener: opener || document.activeElement, onClose };
  el.hidden = false;
  BG.forEach((s) => { const n = $(s); if (n) n.inert = true; });
  document.documentElement.style.overflow = 'hidden';
  const first = $('[data-autofocus]', el) || $('button, a[href], input, select', el);
  if (first) first.focus();
  el.addEventListener('keydown', onKey);
  el.addEventListener('click', onClick);
}
export function closeModal() {
  if (!open) return;
  const { el, opener, onClose } = open; open = null;
  el.hidden = true;
  BG.forEach((s) => { const n = $(s); if (n) n.inert = false; });
  document.documentElement.style.overflow = '';
  el.removeEventListener('keydown', onKey); el.removeEventListener('click', onClick);
  if (onClose) onClose();
  if (opener && opener.isConnected) opener.focus();
}
function onClick(e) { if (e.target.closest('[data-close]') || e.target === open.el && open.el.classList.contains('dlg')) closeModal(); }
function onKey(e) {
  if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
  if (e.key !== 'Tab') return;
  const f = $$('button, a[href], input, select, [tabindex="0"]', open.el).filter((n) => !n.disabled && n.offsetParent !== null);
  if (!f.length) return;
  const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
}
