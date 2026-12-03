(() => {
  'use strict';
  const form = document.getElementById('tk-pick');
  const out = document.getElementById('tk-pick-result');
  if (!form || !out) return;
  const render = () => {
    const reg = form.elements.namedItem('cat').value === 'reg', none = form.elements.namedItem('time').value === 'none', rules = form.elements.namedItem('brand').value === 'yes';
    let lvl, why, cls;
    if (reg) { lvl = 'Lock'; cls = 'lo'; why = 'Regulated claims need every video approved before it runs.'; }
    else if (none && !rules) { lvl = 'Lock'; cls = 'mid'; why = 'Without time to review or written rules, keep to your own approved videos.'; }
    else if (rules && !none) { lvl = 'Review'; cls = 'hi'; why = 'Start with Review, then move to Auto after a few clean weeks.'; }
    else { lvl = 'Review'; cls = 'hi'; why = 'Approve each new suggestion before it runs.'; }
    out.innerHTML = '<div class="ed-result"><span class="big"></span><div><strong>Suggested control level</strong><p></p><ul></ul></div></div>';
    const box = out.querySelector('.ed-result'); box.classList.add(cls);
    box.querySelector('.big').textContent = lvl;
    box.querySelector('p').textContent = why;
    const ul = box.querySelector('ul');
    ['Check search terms weekly and add negatives.', rules ? 'Share your brand rules with anyone approving ads.' : 'Write five brand rules: words, claims, music, people, logo use.'].forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.append(li); });
  };
  form.addEventListener('change', render);
  form.addEventListener('submit', e => e.preventDefault());
  render();
})();
