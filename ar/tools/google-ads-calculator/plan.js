(() => {
  const field = id => document.getElementById(id);
  const format = value => value.toLocaleString('ar-OM', {maximumFractionDigits:3});
  function calculate() {
    const targetMode = field('mode').value === 'target';
    field('target-row').hidden = !targetMode;
    field('budget-row').hidden = targetMode;
    const input = field(targetMode ? 'target' : 'budget');
    const cpc = field('cpc').valueAsNumber;
    const rate = field('rate').valueAsNumber / 100;
    const budget = targetMode ? input.valueAsNumber / rate * cpc : input.valueAsNumber;
    const clicks = budget / cpc;
    const valid = [input, field('rate'), field('cpc')].every(item => item.validity.valid) && Number.isFinite(clicks);
    const link = field('draft-link');
    link.hidden = !valid;
    if (!valid) {
      field('estimate').textContent = 'أدخل قيمًا موجبة ونسبة تحويل لا تتجاوز ١٠٠٪.';
      link.removeAttribute('href');
      return;
    }
    const result = 'ميزانية شهرية ' + format(budget) + ' ر.ع.، نحو ' + format(Math.round(clicks)) + ' نقرة و' + format(Math.round(clicks * rate)) + ' استفسارًا.';
    field('estimate').textContent = result;
    const draft = 'أرغب في تخطيط حملة إعلانات جوجل. ' + result + ' متوسط تكلفة النقرة ' + format(cpc) + ' ر.ع. ونسبة التحويل المتوقعة ' + format(rate * 100) + '٪.';
    link.href = '/ar/contact/?' + new URLSearchParams({ service:'google-ads', draft }) + '#brief';
  }
  field('ad-plan').addEventListener('input', calculate);
  field('ad-plan').addEventListener('submit', event => event.preventDefault());
  calculate();
})();
