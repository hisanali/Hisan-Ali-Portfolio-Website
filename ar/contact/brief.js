(() => {
  const form = document.querySelector('#project-brief');
  const status = document.querySelector('#brief-status');
  const button = form.querySelector('button');
  const service = form.elements.service;
  form.elements.message.closest('label').before(window.portfolioEnquiry.marketField());
  const requested = new URLSearchParams(location.search).get('service');
  if ([...service.options].some(option => option.value === requested)) service.value = requested;
  const params = new URLSearchParams(location.search);
  const draft = params.get('draft') || params.get('brief') || (params.get('diagnostic') ? 'أكملت فحص التسويق. نتيجتي: ' + params.get('diagnostic') : '');
  if (draft) form.elements.message.value = draft.slice(0, form.elements.message.maxLength);
  const id = crypto.randomUUID();
  const link = document.createElement('input');
  link.type = 'checkbox';
  const choice = document.createElement('label');
  choice.setAttribute('data-analytics-private', '');
  choice.append(link, 'اختياري: إرفاق رحلة تصفّحي المجهولة بهذا الطلب.');
  button.before(choice);
  function syncChoice() {
    choice.hidden = !window.portfolioJourney?.session();
    choice.style.display = choice.hidden ? 'none' : 'flex';
    link.style.width = 'auto';
    if (choice.hidden) link.checked = false;
  }
  syncChoice();
  window.addEventListener('load', syncChoice);
  document.addEventListener('portfolio:journey-preference', syncChoice);
  button.disabled = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    const invalid = !data.name.trim() ? ['name', 'أدخل اسمك.']
      : !form.elements.email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) ? ['email', 'أدخل بريدًا إلكترونيًا صالحًا للرد.']
      : !data.message.trim() ? ['message', 'اكتب نبذة عن مشروعك.'] : null;
    if (invalid) {
      status.textContent = invalid[1];
      form.elements[invalid[0]].focus();
      return;
    }
    button.disabled = true;
    status.textContent = 'جارٍ إرسال طلبك…';
    try {
      const session = link.checked ? window.portfolioJourney?.session() : null;
      const response = await fetch('/api/contact-enquiry/', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...data, ...window.portfolioEnquiry.context(), id, link_journey: !!session, session_id: session || null})
      });
      const receipt = response.ok && await response.json();
      if (!receipt.received || receipt.id !== id) throw new Error('Missing receipt');
      if (!receipt.is_test) document.dispatchEvent(new CustomEvent('portfolio:lead-submitted'));
    } catch {
      status.textContent = 'تعذّر تأكيد استلام طلبك. حاول مرة أخرى أو راسلني عبر واتساب.';
      button.disabled = false;
      return;
    }
    form.hidden = true;
    status.textContent = 'شكرًا لك. وصلني ملخص مشروعك وسأرد عليك خلال يوم إلى يومي عمل.';
    status.focus();
  });
})();
