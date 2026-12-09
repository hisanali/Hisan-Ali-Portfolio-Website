(() => {
  'use strict';
  const form = document.getElementById('lead-calculator-form');
  if (!form) return;
  const results = document.getElementById('lead-calc-results');
  const error = document.getElementById('lead-calc-error');
  const englishMoney = value => `${value < 0 ? '−' : ''}OMR ${Math.abs(value).toLocaleString('en-OM', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const arabic = document.documentElement.lang === 'ar';
    const pick = (en, ar) => arabic ? ar : en;
    const money = value => arabic
      ? value.toLocaleString('ar-OM', {style: 'currency', currency: 'OMR', minimumFractionDigits: 2, maximumFractionDigits: 2})
      : englishMoney(value);
    const values = ['spend', 'leads', 'wins', 'margin'].map(name => Number(form.elements.namedItem(name).value));
    const [spend, leads, wins, margin] = values;
    if (!form.checkValidity() || values.some(v => !Number.isFinite(v) || v < 0) || !Number.isInteger(leads) || !Number.isInteger(wins) || wins > leads) {
      error.hidden = false;
      error.textContent = pick('Enter valid non-negative values. Enquiries and customers must be whole numbers, and customers cannot exceed enquiries.', 'أدخل قيمًا صحيحة تساوي صفرًا أو أكثر. يجب أن يكون عدد الاستفسارات والعملاء عددين صحيحين، وألّا يتجاوز عدد العملاء عدد الاستفسارات.');
      results.hidden = true;
      return;
    }
    error.hidden = true;
    results.hidden = false;
    const items = [
      [pick('Cost per enquiry', 'تكلفة الاستفسار الواحد'), leads ? money(spend / leads) : pick('No enquiries', 'لا توجد استفسارات')],
      [pick('Ad cost per customer', 'تكلفة الإعلان لكل عميل اشترى'), wins ? money(spend / wins) : pick('No customers yet', 'لم يشترِ أيّ عميل بعد')],
      [pick('Lead-to-sale rate', 'نسبة الاستفسارات التي تحوّلت إلى مبيعات'), leads ? (wins / leads).toLocaleString(pick('en-OM', 'ar-OM'), {style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1}) : pick('Not available', 'غير متاح')],
      [pick('Contribution after ads', 'هامش المساهمة بعد خصم تكلفة الإعلان'), money(wins * margin - spend)]
    ];
    const grid = document.createElement('div');
    grid.className = 'lead-result-grid';
    for (const [label, value] of items) {
      const item = document.createElement('div');
      const caption = document.createElement('span');
      const number = document.createElement('strong');
      caption.textContent = label;
      number.textContent = value;
      item.append(caption, number);
      grid.append(item);
    }
    const note = document.createElement('p');
    note.textContent = spend === 0 ? pick('There is no advertising spend to recover in this scenario.', 'لا توجد تكلفة إعلانية لتغطيتها في هذا المثال.') : margin === 0 ? pick('With zero contribution per customer, additional customers cannot recover this ad spend.', 'إذا كان هامش المساهمة لكل عميل صفرًا، فلن تغطّي المبيعات الإضافية تكلفة الإعلان.') : arabic ? `عدد العملاء اللازم لتغطية تكلفة الإعلان: ${Math.ceil(spend / margin).toLocaleString('ar-OM')}. هامش المساهمة لكل عميل: ${money(margin)}.` : `${Math.ceil(spend / margin).toLocaleString('en-OM')} customers needed to cover this ad spend at ${money(margin)} contribution each.`;
    results.replaceChildren(grid, note);
  });
})();
