/* Tools hub: search and job filters. */
(function () {
  'use strict';
  const input = document.getElementById('hubSearch');
  const chips = document.getElementById('hubChips');
  const empty = document.getElementById('hubEmpty');
  const status = document.getElementById('hubStatus');
  const count = document.getElementById('hubCount');
  if (!input || !chips) return;
  const cards = Array.from(document.querySelectorAll('[data-k]'));
  const sections = Array.from(document.querySelectorAll('[data-group]'));
  const library = document.querySelector('.hub-lib');
  const total = cards.length;
  let group = 'all';

  const arabic = new URLSearchParams(location.search).get('lang') === 'ar';
  const fold = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}|ـ/gu, '');
  const plural = (n) => `${n} tool${n === 1 ? '' : 's'}`;

  function apply() {
    const words = fold(input.value).trim().split(/\s+/).filter(Boolean);
    let shown = 0, utilities = 0;
    cards.forEach((card) => {
      const match = (group === 'all' || card.dataset.g === group) && words.every((word) => fold(card.dataset.k + ' ' + card.textContent).includes(word));
      card.hidden = !match;
      if (match) { shown += 1; if (card.dataset.g !== 'studio') utilities += 1; }
    });
    sections.forEach((section) => { section.hidden = !section.querySelector('[data-k]:not([hidden])'); });
    if (library) library.hidden = utilities === 0;
    if (count) count.textContent = arabic ? `عدد الأدوات: ${utilities}` : plural(utilities);
    empty.hidden = shown > 0;
    status.textContent = shown === total ? '' : arabic ? `عدد النتائج: ${shown}` : `${plural(shown)} shown`;
  }

  document.addEventListener('portfolio:arabic-ready', apply, {once:true});
  input.addEventListener('input', apply);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const first = cards.find((card) => !card.hidden);
      if (first && input.value.trim()) location.href = first.href;
    }
    if (event.key === 'Escape') { input.value = ''; apply(); }
  });
  chips.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-g]');
    if (!button) return;
    group = button.dataset.g;
    chips.querySelectorAll('button').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    apply();
  });
  document.querySelectorAll('[data-q]').forEach((button) => {
    button.addEventListener('click', () => { input.value = arabic ? button.textContent.trim() : button.dataset.q; apply(); input.focus(); });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
      event.preventDefault();
      input.focus();
    }
  });
})();
