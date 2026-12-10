/* The strip at the top of every template demo: back to the gallery, a clear
   "fictional business" label, and Start with this style, which opens Contact with
   the template named in the brief. Hidden when the demo runs inside a preview frame. */
(() => {
  const me = document.currentScript;
  if (!me) return;
  const embedded = window.self !== window.top || new URLSearchParams(location.search).has('embed');
  if (embedded) { document.documentElement.classList.add('is-embedded'); return; }
  const { slug = '', name = '', look = '', kind = '' } = me.dataset;
  const brief = `I like the ${name} template (${look.toLowerCase()}) and would like ${me.dataset.type === 'app' ? 'an app' : 'a website'} in this style for my ${kind || 'business'}.\n\nAbout my business: `;
  const enquire = `/contact/?service=${me.dataset.type === 'app' ? 'apps' : 'websites'}&from=/templates/${encodeURIComponent(slug)}/&brief=${encodeURIComponent(brief)}`;

  const css = `
.tdb{position:relative;z-index:2147483000;display:flex;align-items:center;gap:10px;min-height:44px;padding:6px max(12px,env(safe-area-inset-right)) 6px max(12px,env(safe-area-inset-left));color:#f3f4f8;background:#0d1122;font:500 13px/1.2 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;text-align:left}
.tdb *{box-sizing:border-box}
.tdb a{color:inherit;text-decoration:none}
.tdb-back{display:inline-flex;align-items:center;gap:6px;padding:7px 10px 7px 8px;border-radius:9px;background:rgba(255,255,255,.08);white-space:nowrap}
.tdb-back:hover{background:rgba(255,255,255,.16)}
.tdb-back svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tdb-name{display:flex;align-items:center;gap:8px;min-width:0;margin-right:auto}
.tdb-name b{overflow:hidden;font-weight:650;white-space:nowrap;text-overflow:ellipsis}
.tdb-name i{flex:none;padding:3px 7px;color:#c9cee0;border-radius:6px;background:rgba(255,255,255,.08);font:500 11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;font-style:normal}
.tdb-go{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;color:#0d1122!important;border-radius:9px;background:#fff;font-weight:650;white-space:nowrap}
.tdb-go:hover{background:#dfe5ff}
.tdb a:focus-visible{outline:2px solid #8ea2ff;outline-offset:2px}
@media (max-width:640px){.tdb-name i{display:none}.tdb-back span{display:none}.tdb-back{padding:8px}}
@media (max-width:380px){.tdb-go{padding:8px 10px;font-size:12.5px}.tdb-name b{font-size:12.5px}}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  const bar = document.createElement('div');
  bar.className = 'tdb';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Template demo');
  bar.innerHTML = `<a class="tdb-back" href="/templates/${slug ? `${slug}/` : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span>Templates</span></a>`
    + `<span class="tdb-name"><b></b><i>Demo · fictional business</i></span>`
    + `<a class="tdb-go" href="${enquire}">Start with this style</a>`;
  bar.querySelector('b').textContent = name;
  bar.querySelector('.tdb-back').setAttribute('aria-label', 'Back to the template details');
  document.body.prepend(bar);

  bar.querySelector('.tdb-go').addEventListener('click', () => {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', 'template_enquiry', { template: slug, place: 'demo' });
      else (window.dataLayer = window.dataLayer || []).push({ event: 'template_enquiry', template: slug, place: 'demo' });
    } catch (_) { /* analytics is optional */ }
  });
})();
