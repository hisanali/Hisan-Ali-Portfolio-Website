(() => {
  'use strict';
  if (window.__portfolioActivity || /^\/(admin|api)(\/|$)/.test(location.pathname)) return;
  window.__portfolioActivity = true;
  const queue = [];
  let busy = false, session = null, pageId = crypto.randomUUID();
  let lastInteraction = Date.now(), lastTick = Date.now(), maxScroll = 0;
  let entry = null, wasVisible = !document.hidden;
  const preferenceKey = 'portfolio-journey-choice', sessionKey = 'portfolio-journey-session';
  const read = (key) => { try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; } };
  let preference = null; try { preference = JSON.parse(localStorage.getItem(preferenceKey)); } catch {}
  function startSession() {
    const saved = read(sessionKey);
    const reuse = saved && Date.now()-saved.seen < 1800000;
    if(!reuse)try{sessionStorage.removeItem('portfolio-journey-entry');}catch{}
    session = reuse ? saved.id : crypto.randomUUID();
    touch();
  }
  function touch() { if (session) try { sessionStorage.setItem(sessionKey,JSON.stringify({id:session,seen:lastInteraction})); } catch {} }
  if (preference?.allowed && Date.now()-preference.at < 180*86400000) startSession();
  function interaction() {
    const expired=Date.now()-lastInteraction>1800000;lastInteraction=Date.now();
    if(session&&expired){try{sessionStorage.removeItem(sessionKey);sessionStorage.removeItem('portfolio-journey-entry');}catch{}entry=null;startSession();pageId=crypto.randomUUID();lastTick=Date.now();maxScroll=0;emit('page_view',{label:'New visit after inactivity', visitStart:true});}
  }
  const ua = navigator.userAgent || '';
  const appleTablet = /iPad/i.test(ua) || (/Mac/.test(navigator.platform || ua) && navigator.maxTouchPoints > 1);
  const os = appleTablet ? 'iPadOS' : /iPhone|iPod/i.test(ua) ? 'iOS' : /Android/i.test(ua) ? 'Android' :
    /CrOS/.test(ua) ? 'ChromeOS' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Other';
  function device() {
    if (appleTablet || /Tablet|Kindle|Silk\//i.test(ua)) return 'tablet';
    if (os === 'Android') return /Mobile/i.test(ua) || navigator.userAgentData?.mobile ? 'mobile' : 'tablet';
    if (os === 'iOS' || /Mobile|Phone/i.test(ua) || navigator.userAgentData?.mobile) return 'mobile';
    if (os !== 'Other') return 'desktop';
    return innerWidth < 768 ? 'mobile' : innerWidth < 1100 ? 'tablet' : 'desktop';
  }
  const context = () => {
    let referrer = ''; try { referrer = new URL(document.referrer).hostname; } catch {}
    const params = new URLSearchParams(location.search);
    if(!entry){entry=read('portfolio-journey-entry') || {referrer,source:params.get('utm_source')||'',medium:params.get('utm_medium')||'',campaign:params.get('utm_campaign')||''};if(session)try{sessionStorage.setItem('portfolio-journey-entry',JSON.stringify(entry));}catch{}}
    return { state:document.hidden ? 'away' : Date.now()-lastInteraction>60000 ? 'idle' : 'active',
      browser:/Edg(?:A|iOS)?\//i.test(ua)?'Edge':/(?:Firefox|FxiOS)\//i.test(ua)?'Firefox':/(?:Chrome|CriOS)\//i.test(ua)?'Chrome':/Safari\//.test(ua)?'Safari':'Other',
      os,
      language:navigator.language, ...entry };
  };
  const scrub = (text, max = 100) => String(text || '').replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '[email]').replace(/\+?\d[\d ().-]{6,}\d/g, '[number]').replace(/\s+/g, ' ').trim().slice(0, max);
  const page = () => scrub(location.pathname, 240);
  const target = (url) => !url ? '' : /^(mailto|tel|whatsapp):$/.test(url.protocol) ? url.protocol.slice(0, -1) : url.origin === location.origin ? scrub(url.pathname, 240) : /^https?:$/.test(url.protocol) ? url.hostname : '';
  // Identify the guide a visitor used, without inferring their physical location.
  function guideContext() {
    let path = location.pathname;
    if (/^\/(?:ar\/)?contact\/?$/.test(path)) {
      try {
        const previous = new URL(document.referrer);
        if (previous.origin !== location.origin) return {};
        path = previous.pathname;
      } catch { return {}; }
    }
    if (/^\/(?:ar\/)?(?:best-digital-marketer-oman|freelance-digital-marketer-oman|blog\/digital-marketing-tools-oman)\/?$/.test(path))
      return { guide_market: 'oman', guide_language: path.startsWith('/ar/') ? 'ar' : 'en' };
    const article = path.match(/^\/(ar\/)?blog\/(digital-marketing-services-oman|lead-generation-services-oman|google-business-profile-oman|digital-marketing-agency-oman|facebook-marketing-oman-2026)\/?$/);
    if (article) return { guide_market: 'oman', guide_language: article[1] ? 'ar' : 'en' };
    const country = path.match(/^\/(gcc|ar)\/(oman|uae|ksa|qatar|kuwait|bahrain)\/?$/);
    if (country) return { guide_market: country[2], guide_language: country[1] === 'ar' ? 'ar' : 'en' };
    if (/^\/(seo-expert-oman|google-ads-oman|social-media-oman)\/?$/.test(path)) return { guide_market: 'oman', guide_language: 'en' };
    if (/^\/ar\/(seo-oman|google-ads-oman|social-media-oman)\/?$/.test(path)) return { guide_market: 'oman', guide_language: 'ar' };
    return {};
  }
  function emit(event, detail = {}) {
    const item = { id: crypto.randomUUID(), event, occurred_at: new Date().toISOString(), page: page(), label: scrub(detail.label), target: detail.target || '', area: detail.area || 'content', device: device(), ...(session ? {consent:true, session_id:session,page_id:pageId,metadata:{...context(),...detail.metadata}} : {}) };
    if (event === 'page_view' && session) item.metadata.brief_funnel = 1;
    if (event === 'page_view' && detail.visitStart) item.visit_start = true;
    if (detail.ownerContact) item.contact_scope = 'owner';
    touch();
    if (queue.length < 100) queue.push(item);
    if (event === 'share') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event:'share', method:detail.method, content_type:detail.contentType});
    }
    if (['lead_whatsapp','lead_email','lead_phone','lead_form','cta_contact','file_download'].includes(event)) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, ...(detail.ownerContact ? {contact_scope:'owner'} : {}), ...(event === 'file_download' ? {} : guideContext()), lead_location: page(), link_text: item.label, ...(event === 'lead_form' ? { form_name: 'contact_form' } : {}), ...(event === 'file_download' ? { file_url: item.target } : {}) });
    }
    flush();
  }
  async function flush() {
    if (busy || !queue.length) return;
    busy = true; const batch = queue.splice(0, 20);
    try {
      const response = await fetch('/api/site-activity/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ events: batch }), credentials: 'omit', keepalive: true });
      if (!response.ok && response.status >= 500) queue.unshift(...batch);
    } catch { queue.unshift(...batch); }
    finally { queue.splice(100); busy = false; }
  }
  // Labels from user-editable surfaces are never read. IDs and generic control types suffice there.
  const controls = 'a[href],button,summary,input,select,textarea,[role="button"],[role="tab"],[role="switch"],[role="checkbox"],[onclick],[data-analytics-label],canvas';
  function detailFor(el, url) {
    const sensitive = !el.matches(controls) || el.closest('form,[contenteditable],.ct-chat-log,.ct-composer,[data-analytics-private]');
    return { label: sensitive ? (el.getAttribute('data-analytics-label') || `${el.tagName.toLowerCase()} control`) : (el.getAttribute('data-analytics-label') || el.getAttribute('aria-label') || (/^(INPUT|SELECT|TEXTAREA|CANVAS)$/.test(el.tagName) ? el.tagName.toLowerCase() + ' control' : el.textContent)), target: target(url), area: el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : sensitive ? 'form' : 'content' };
  }
  function contactClick(url) {
    if (!url) return '';
    const ownerPhone = value => typeof value === 'string' && value.replace(/[+().\s-]/g,'') === '96896110846';
    if (url.protocol === 'mailto:') return url.pathname.toLowerCase() === 'workhisan@gmail.com' ? 'lead_email' : '';
    if (url.protocol === 'tel:') return ownerPhone(url.pathname) ? 'lead_phone' : '';
    if (url.protocol === 'whatsapp:' || (/^https?:$/.test(url.protocol) && ['api.whatsapp.com','web.whatsapp.com'].includes(url.hostname)))
      return ownerPhone(url.searchParams.get('phone')) ? 'lead_whatsapp' : '';
    if (/^https?:$/.test(url.protocol) && url.hostname === 'wa.me')
      return ownerPhone(url.pathname.replace(/^\/|\/$/g,'')) ? 'lead_whatsapp' : '';
    return '';
  }
  const contactPage = /^\/(?:ar\/)?contact(?:\/(?:index\.html)?)?$/.test(location.pathname);
  let startedPage;
  function startBrief() {
    if (!session || !contactPage) return;
    interaction();
    if (startedPage === pageId) return;
    startedPage = pageId;
    emit('brief_start', {label:'Brief started', area:'form'});
  }
  if (contactPage) document.addEventListener('input', event => {
    if (event.target.closest?.('[data-ct-composer] input, [data-ct-composer] textarea, #project-brief [name]')) startBrief();
  }, true);
  function click(event) {
    const el = event.target?.closest?.(controls);
    if (!el?.tagName || el.closest('[data-analytics-ignore]')) return;
    let url; try { if (el.matches('a[href]')) url = new URL(el.getAttribute('href'), location.href); } catch {}
    if (contactPage && el.matches('[data-ct-composer] .ct-quick-btn')) startBrief();
    const owner = contactClick(url);
    const shareMethod = el.hasAttribute('data-gx-wa') ? 'WhatsApp' : el.hasAttribute('data-gx-mail') ? 'Email' : el.hasAttribute('data-gx-link') ? 'Copy link' : '';
    let name = owner || 'site_click';
    if (shareMethod) name = 'share';
    else if (el.hasAttribute('download') || /\.(pdf|zip|docx?|xlsx?|csv|ics)$/i.test(url?.pathname || '')) name = 'file_download';
    else if (url?.origin === location.origin && /^\/(?:ar\/)?contact\/?$/.test(url.pathname)) name = 'cta_contact';
    interaction();
    const detail = detailFor(el,url);
    if (name === 'share') Object.assign(detail, {label:'Share diagnostic result · ' + shareMethod, method:shareMethod, contentType:'Growth diagnostic'});
    if (owner && name === owner) detail.ownerContact = true;
    emit(name, detail);
    if (session) {
      const stamp = Date.now(), key = detail.label + detail.target;
      click.recent = (click.recent || []).filter(x => stamp-x.at < 1500); click.recent.push({at:stamp,key});
      if (click.recent.filter(x=>x.key===key).length===3) emit('rage_click',{...detail,label:'Repeated clicks: '+detail.label});
    }
  }
  document.addEventListener('click', click, true);
  document.addEventListener('auxclick', event => { if (event.button === 1) click(event); }, true);
  document.addEventListener('change', event => {
    const el = event.target;
    if (el.matches?.('select,input[type="checkbox"],input[type="radio"],input[type="range"]') && !el.closest('[data-analytics-ignore]')) emit('control_change', detailFor(el));
  }, true);
  document.addEventListener('submit', event => {
    if (!event.target.matches?.('form') || event.target.closest('[data-analytics-ignore]')) return;
    if (event.target.id === 'project-brief') startBrief();
    emit('form_submit', { label: 'Form submission attempt', area: 'form' });
  }, true);
  document.addEventListener('portfolio:lead-submitted', () => emit('lead_form', { label: 'Contact brief sent', area: 'form' }));
  // A public landing can be recognized without storing an identifier on the visitor's device.
  function arrival() {
    const navigation = window.performance?.getEntriesByType('navigation')[0];
    if (navigation && navigation.type !== 'navigate') return false;
    try {
      return !document.referrer || new URL(document.referrer).origin !== location.origin;
    } catch { return false; }
  }
  const opened = () => emit('page_view', { label: 'Page opened', visitStart: arrival() });
  if (document.prerendering) document.addEventListener('prerenderingchange', opened, {once: true});
  else opened();
  window.addEventListener('popstate', () => emit('page_view', { label: 'Page opened' }));
  setInterval(flush, 3000);
  const tick = (exit = false) => {
    if (!session) return;
    const now = Date.now(), active = wasVisible ? Math.max(0, Math.min(now, lastInteraction + 60000) - lastTick) / 1000 : 0; lastTick=now; wasVisible=!document.hidden;
    emit(exit ? 'page_exit' : 'heartbeat',{label:exit?'Page left':'Visit heartbeat',metadata:{...(exit?{state:'away'}:{}),active_seconds:Math.min(30, Math.round(active)),scroll:maxScroll}});
  };
  setInterval(()=>{if(!document.hidden && Date.now()-lastInteraction<1800000)tick();},15000);
  document.addEventListener('pointerdown',()=>{interaction();},{passive:true});
  document.addEventListener('keydown',()=>{interaction();});
  window.addEventListener('scroll',()=>{
    interaction(); if (!session) return;
    const range=document.documentElement.scrollHeight-innerHeight;
    const depth=range>0 ? Math.min(100,Math.round(scrollY/range*100)) : 100;
    const milestone=Math.floor(depth/25)*25;
    if(milestone>maxScroll){maxScroll=milestone;emit('scroll_depth',{label:milestone+'% of page',metadata:{scroll:milestone}});}
  },{passive:true});
  window.addEventListener('pagehide',()=>{tick(true);beacon();});
  window.addEventListener('pageshow',event=>{if(event.persisted){pageId=crypto.randomUUID();lastTick=Date.now();wasVisible=!document.hidden;maxScroll=0;emit('page_view',{label:'Page restored'});}});
  window.portfolioJourney = { session: () => session };
  function beacon(){ if(queue.length && navigator.sendBeacon){const batch=queue.splice(0,20);if(!navigator.sendBeacon('/api/site-activity/',new Blob([JSON.stringify({events:batch})],{type:'application/json'})))queue.unshift(...batch);} }
  function privacyUI() {
    // Keep editor controls unobstructed. Existing consent checks still apply.
    const path = location.pathname.replace(/^\/ar\//, '/');
    if (window.self !== window.top || /^\/(?:pixenvo|studio)(?:\/|$)/.test(path)
        || /^\/templates\/[^/]+\/demo(?:\/|$)/.test(path)) return;
    const style=document.createElement('link');style.rel='stylesheet';style.href='/journey-privacy.css?v=20261014';document.head.append(style);
    const box=document.createElement('section');box.className='journey-privacy';box.setAttribute('data-analytics-ignore','');const ar=document.documentElement.lang==='ar';
    const say=ar?{prefs:'إعدادات الخصوصية',title:'القليل من البيانات يساعدنا',body:'التحليلات اختيارية، وتساعدنا على تحسين الصفحات وفهم النقرات. وهي تستخدم تخزينًا مجهول الهوية للزيارة.',details:'تفاصيل ملفات تعريف الارتباط (بالإنجليزية)',basic:'الضرورية فقط',allow:'السماح بالتحليلات'}:{prefs:'Cookie preferences',title:'A little insight helps',body:'Optional analytics helps us improve pages and understand clicks. It uses anonymous visit storage.',details:'Cookie details',basic:'Essential only',allow:'Allow analytics'};
    box.setAttribute('aria-label',say.prefs);
    box.innerHTML=`<button class="jp-open" type="button" aria-expanded="false">${say.prefs}</button><div class="jp-panel" hidden><div class="jp-copy"><strong>${say.title}</strong><p>${say.body} <a href="/legal/cookie-policy/"${ar?' hreflang="en"':''}>${say.details}</a></p></div><div class="jp-actions"><button type="button" data-choice="basic">${say.basic}</button><button type="button" data-choice="allow">${say.allow}</button></div></div>`;
    document.body.append(box);const panel=box.querySelector('.jp-panel'),opener=box.querySelector('.jp-open');
    const show=()=>{panel.hidden=false;opener.setAttribute('aria-expanded','true');};
    opener.onclick=()=>{panel.hidden=!panel.hidden;opener.setAttribute('aria-expanded',String(!panel.hidden));};
    const valid=preference && typeof preference.allowed==='boolean' && Number.isFinite(preference.at) && Date.now()-preference.at<180*86400000;
    // The game keeps its picture clear: nothing optional runs there until somebody opens this and allows it.
    if(!valid && !/^\/empire-street(?:\/|$)/.test(path))show();
    box.addEventListener('click',event=>{
      const choice=event.target.dataset.choice;if(choice!=='allow'&&choice!=='basic')return;
      preference={allowed:choice==='allow',at:Date.now()};try{localStorage.setItem(preferenceKey,JSON.stringify(preference));}catch{}
      if(preference.allowed){if(!session){startSession();lastTick=Date.now();wasVisible=!document.hidden;emit('page_view',{label:'Analytics enabled'});}}
      else{session=null;try{sessionStorage.removeItem(sessionKey);sessionStorage.removeItem('portfolio-journey-entry');}catch{}entry=null;}
      document.dispatchEvent(new Event('portfolio:journey-preference'));
      panel.hidden=true;opener.setAttribute('aria-expanded','false');opener.focus();
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',privacyUI);else privacyUI();
  document.addEventListener('visibilitychange', () => {
    if (session) tick();
    if (document.hidden && queue.length && navigator.sendBeacon) {
      const batch = queue.splice(0, 20);
      if (!navigator.sendBeacon('/api/site-activity/', new Blob([JSON.stringify({ events: batch })], { type: 'application/json' }))) queue.unshift(...batch);
    } else flush();
  });
})();
