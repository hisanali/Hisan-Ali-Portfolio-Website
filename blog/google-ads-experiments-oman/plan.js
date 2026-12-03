(() => {
  'use strict';
  const form = document.getElementById('gx-calc');
  const out = document.getElementById('gx-calc-result');
  if (!form || !out) return;
  const num = n => Math.max(0, Number(form.elements.namedItem(n).value) || 0);
  const render = () => {
    const conv = num('conv'), split = Math.min(90, Math.max(10, num('split'))) / 100;
    const smaller = conv * Math.min(split, 1 - split);
    const weeks = smaller > 0 ? Math.max(4, Math.ceil(30 / smaller)) : 0;
    out.innerHTML = '<div class="ed-result"><span class="big"></span><div><strong></strong><p></p><ul></ul></div></div>';
    const box = out.querySelector('.ed-result'), ul = box.querySelector('ul');
    const add = t => { const li = document.createElement('li'); li.textContent = t; ul.append(li); };
    if (!weeks) { box.classList.add('lo'); box.querySelector('.big').textContent = '—'; box.querySelector('strong').textContent = 'Enter your weekly conversions'; return; }
    box.classList.add(weeks <= 6 ? 'hi' : weeks <= 10 ? 'mid' : 'lo');
    box.querySelector('.big').textContent = weeks + ' wks';
    box.querySelector('strong').textContent = 'Suggested experiment length';
    box.querySelector('p').textContent = 'About ' + smaller.toFixed(1) + ' conversions a week in the smaller version.';
    if (weeks > 10) add('Too slow for a clean result. Test a bigger change, or use a higher-volume conversion such as calls or form starts.');
    else add('Don’t edit the experiment while it runs.');
    add('Judge on cost per lead or sale, not clicks.');
  };
  form.addEventListener('input', render);
  form.addEventListener('submit', e => e.preventDefault());
  render();
})();
