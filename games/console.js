/* The handheld console in the Play hero.
   The d-pad, a swipe on the screen or the arrow keys flick between games; A (or a tap on the
   screen) plays the one showing, B jumps to a random one. Until someone touches it, it flicks
   through the games on its own. 3D games are links; quick games are data-open-game buttons
   that games/launcher.js opens in the player. */
(() => {
  const root = document.querySelector('[data-cx]');
  if (!root) return;
  const screen = root.querySelector('[data-cx-screen]');
  const slides = [...root.querySelectorAll('.cx-slide')];
  const num = root.querySelector('[data-cx-n]');
  if (!screen || slides.length < 2) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0;
  let touched = false;
  let timer = 0;

  const show = (next) => {
    at = (next + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const on = index === at;
      slide.classList.toggle('is-on', on);
      slide.tabIndex = on ? 0 : -1;
      if (on) slide.removeAttribute('aria-hidden'); else slide.setAttribute('aria-hidden', 'true');
    });
    if (num) num.textContent = String(at + 1).padStart(2, '0');
    screen.classList.remove('is-flick');
    void screen.offsetWidth;
    screen.classList.add('is-flick');
  };
  const hit = (button) => {
    if (!button) return;
    button.classList.add('is-hit');
    setTimeout(() => button.classList.remove('is-hit'), 140);
  };
  const stop = () => { touched = true; clearInterval(timer); };

  root.querySelectorAll('[data-cx-go]').forEach((button) => button.addEventListener('click', () => {
    stop();
    show(at + Number(button.dataset.cxGo));
  }));
  root.querySelector('[data-cx-shuffle]')?.addEventListener('click', () => {
    stop();
    let next = at;
    while (next === at) next = Math.floor(Math.random() * slides.length);
    show(next);
  });
  root.querySelector('[data-cx-play]')?.addEventListener('click', () => {
    stop();
    slides[at].click();
  });

  // arrow keys while the console has focus; Enter on a d-pad button keeps its own meaning
  root.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    stop();
    hit(root.querySelector(`.cx-pad-${{ ArrowLeft: 'l', ArrowUp: 'u', ArrowRight: 'r', ArrowDown: 'd' }[event.key]}`));
    show(at + step);
  });

  // swipe on the screen; a swipe must not also open the game underneath
  let start = null;
  let swiped = false;
  screen.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    start = { x: event.clientX, y: event.clientY };
    swiped = false;
  });
  screen.addEventListener('pointermove', (event) => {
    if (!start || swiped) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      swiped = true;
      stop();
      show(at + (dx < 0 ? 1 : -1));
    }
  });
  const end = () => { start = null; };
  screen.addEventListener('pointerup', end);
  screen.addEventListener('pointercancel', end);
  screen.addEventListener('click', (event) => {
    if (!swiped) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    swiped = false;
  }, true);
  screen.addEventListener('dragstart', (event) => event.preventDefault());

  // attract mode: flick on its own until someone plays with it
  if (!still) {
    let paused = false;
    root.addEventListener('pointerenter', () => { paused = true; });
    root.addEventListener('pointerleave', () => { paused = false; });
    root.addEventListener('focusin', () => { paused = true; });
    root.addEventListener('focusout', () => { paused = false; });
    const run = () => {
      clearInterval(timer);
      if (!touched) timer = setInterval(() => { if (!paused && !document.hidden) show(at + 1); }, 3200);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { if (entry.isIntersecting) run(); else clearInterval(timer); }).observe(root);
    } else run();
  }
})();
