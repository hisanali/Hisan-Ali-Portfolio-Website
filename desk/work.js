/* Work page hero: flick through a deck of real projects (drag, swipe, buttons, arrow keys) */
(() => {
  const deck = document.querySelector('[data-wk-deck]');
  if (!deck) return;
  const stack = deck.querySelector('.wk-stack');
  const cards = [...stack.querySelectorAll('.wk-card')];
  const dots = [...deck.querySelectorAll('.wk-dots li')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = () => document.documentElement.dir === 'rtl';
  let front = 0, timer = 0, busy = false;

  function place() {
    cards.forEach((card, i) => {
      const at = (i - front + cards.length) % cards.length;
      card.dataset.at = String(at);
      card.style.setProperty('--at', String(Math.min(at, 3)));
      card.tabIndex = at === 0 ? 0 : -1;
      card.setAttribute('aria-hidden', String(at !== 0));
    });
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === front));
  }
  function go(step, flick = 0) {
    if (busy) return;
    if (step > 0) {
      const card = cards[front];
      busy = true;
      const dir = flick || (rtl() ? -1 : 1) * -1;
      card.classList.add('is-out');
      card.style.transform = `translate(${dir * 120}%, 30px) rotate(${dir * 18}deg)`;
      setTimeout(() => {
        card.classList.remove('is-out');
        card.style.transform = '';
        front = (front + 1) % cards.length;
        place();
        busy = false;
      }, still ? 0 : 380);
    } else {
      front = (front - 1 + cards.length) % cards.length;
      place();
    }
  }
  function auto() {
    clearInterval(timer);
    if (!still) timer = setInterval(() => { if (!document.hidden) go(1); }, 4200);
  }

  /* drag the front card; a short tap still opens its link */
  let start = null, moved = 0;
  stack.addEventListener('pointerdown', (event) => {
    const card = event.target.closest('.wk-card');
    if (!card || card.dataset.at !== '0' || busy) return;
    start = { x: event.clientX, y: event.clientY, card };
    moved = 0;
    card.setPointerCapture(event.pointerId);
    clearInterval(timer);
  });
  stack.addEventListener('pointermove', (event) => {
    if (!start) return;
    const dx = event.clientX - start.x;
    moved = Math.max(moved, Math.abs(dx));
    if (moved < 6) return;
    start.card.classList.add('is-drag');
    start.card.style.transform = `translate(${dx}px, ${Math.abs(dx) * .06}px) rotate(${dx / 22}deg)`;
  });
  const release = (event) => {
    if (!start) return;
    const { card, x } = start;
    const dx = event.clientX - x;
    start = null;
    card.classList.remove('is-drag');
    if (Math.abs(dx) > 90) go(1, Math.sign(dx));
    else card.style.transform = '';
    auto();
  };
  stack.addEventListener('pointerup', release);
  stack.addEventListener('pointercancel', release);
  stack.addEventListener('click', (event) => {
    const card = event.target.closest('.wk-card');
    if (!card) return;
    if (moved > 6) { event.preventDefault(); moved = 0; return; }
    if (card.dataset.at !== '0') { event.preventDefault(); go(1); auto(); }
  });

  deck.querySelector('[data-wk-next]').addEventListener('click', () => { go(1); auto(); });
  deck.querySelector('[data-wk-prev]').addEventListener('click', () => { go(-1); auto(); });
  stack.addEventListener('keydown', (event) => {
    const next = rtl() ? 'ArrowLeft' : 'ArrowRight', prev = rtl() ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === next) { go(1); auto(); stack.querySelector('[data-at="0"]')?.focus(); }
    if (event.key === prev) { go(-1); auto(); stack.querySelector('[data-at="0"]')?.focus(); }
  });
  deck.addEventListener('mouseenter', () => clearInterval(timer));
  deck.addEventListener('mouseleave', auto);
  deck.addEventListener('focusin', () => clearInterval(timer));

  place();
  document.documentElement.classList.add('wk-ready');
  auto();
})();
