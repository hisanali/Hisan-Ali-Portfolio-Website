/* About: the "30 seconds / 2 minutes" story tabs. */
(() => {
  const tabs = [...document.querySelectorAll('.a-tabs [role="tab"]')];
  if (!tabs.length) return;
  const select = (tab, focus) => {
    tabs.forEach((item) => {
      const on = item === tab;
      item.setAttribute('aria-selected', String(on));
      item.tabIndex = on ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab, false));
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (step) { event.preventDefault(); select(tabs[(index + step + tabs.length) % tabs.length], true); }
    });
  });
})();

/* About hero: the name badge hangs on a lanyard. It swings like a weight on a stretchy strap, can be pulled and let go, and flips over. */
(() => {
  const stage = document.querySelector('[data-ab-stage]');
  if (!stage) return;
  const hero = stage.closest('.ab-hero') || stage.parentElement;
  const badge = stage.querySelector('[data-ab-badge]');
  const tilt = stage.querySelector('[data-ab-tilt]');
  const front = stage.querySelector('[data-ab-front]');
  const back = stage.querySelector('[data-ab-back]');
  const paths = [...stage.querySelectorAll('.ab-strap path')];
  const hint = stage.querySelector('.ab-hint');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 980px)');

  let flipped = false;
  const flip = () => {
    flipped = !flipped;
    stage.classList.toggle('is-flipped', flipped);
    front.inert = flipped;
    back.inert = !flipped;
    vx += flipped ? 130 : -130;
    stage.classList.add('is-used');
    wake();
  };
  back.inert = true;
  stage.querySelectorAll('[data-ab-turn]').forEach((button) => button.addEventListener('click', () => {
    flip();
    // keep the keyboard on the face now showing
    const next = (flipped ? back : front).querySelector('[data-ab-turn]');
    if (document.activeElement === button || document.activeElement === document.body) next.focus({ preventScroll: true });
  }));

  // geometry, in stage pixels: A is where the strap is fixed, L its length at rest, (px, py) the clip on the badge.
  // The strap is elastic: SPRING pulls it back, RUB calms the bounce, GIVE is how far a hand can stretch it.
  const G = 2600, ARM = 170, SPRING = 230, RUB = 7, GIVE = 96;
  let W = 0, ax = 0, ay = 0, L = 100, slackAt = 90, spread = 24, restY = 26;
  let px = 0, py = 0, vx = 0, vy = 0, phi = 0, spin = 0, gx = 0, gy = 0;
  let held = false, locked = false, tx = 0, ty = 0, grabX = 0, grabY = 0, travel = 0, downAt = 0;
  let hoverX = 0, hoverY = 0, rx = 0, ry = 0;
  let last = 0, raf = 0, seen = true, nudgeAt = 0, drawn = '';

  const measure = () => {
    const box = stage.getBoundingClientRect();
    W = box.width;
    restY = parseFloat(getComputedStyle(stage).getPropertyValue('--rest')) || 26;
    const lift = narrow.matches ? 0 : Math.max(0, box.top - hero.getBoundingClientRect().top) + 24;
    spread = narrow.matches ? 15 : 24;
    ax = W / 2; ay = -lift; L = restY + lift;
    slackAt = L - G / SPRING; // unstretched length, so the badge's weight brings it to exactly L
    if (!held) { px = ax + (px - ax) * .2; py = ay + L; }
  };

  const draw = () => {
    const sin = Math.sin(phi), cos = Math.cos(phi);
    const ex = px + sin * 8, ey = py + cos * 8;
    const reach = Math.hypot(px - ax, py - ay), slack = Math.max(0, L - reach);
    const thin = (13 * Math.max(.66, Math.min(1, Math.sqrt(L / reach)))).toFixed(2); // a stretched strap narrows
    const lag = Math.max(-26, Math.min(26, -vx * .016));
    const d = [-1, 1].map((side) => {
      const sx = ax + side * spread;
      const cx = (sx + ex) / 2 + lag + side * slack * .3, cy = (ay + ey) / 2 + slack * .85;
      return `M${sx.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    });
    const key = d[0] + d[1] + thin + phi.toFixed(4) + rx.toFixed(2) + ry.toFixed(2);
    if (key === drawn) return;
    drawn = key;
    paths[0].setAttribute('d', d[0]); paths[1].setAttribute('d', d[1]);
    paths[0].style.strokeWidth = paths[1].style.strokeWidth = thin;
    paths[2].setAttribute('d', d[0]); paths[3].setAttribute('d', d[1]);
    badge.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${(-phi).toFixed(4)}rad)`;
    tilt.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    tilt.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    tilt.style.setProperty('--shine', `${(50 - ry * 3.2).toFixed(1)}%`);
  };

  const step = (dt) => {
    const ox = vx, oy = vy;
    if (held) {
      // the clip follows the hand; past its length the strap gives a little, like rubber, and resists more the further it goes
      let mx = tx, my = ty;
      const dx = mx - ax, dy = my - ay, far = Math.hypot(dx, dy);
      if (far > L) { const len = L + GIVE * (1 - Math.exp(-(far - L) / (GIVE * 1.5))); mx = ax + dx / far * len; my = ay + dy / far * len; }
      const nx = px + (mx - px) * (1 - Math.exp(-dt * 34)), ny = py + (my - py) * (1 - Math.exp(-dt * 34));
      vx = (nx - px) / dt; vy = (ny - py) / dt; px = nx; py = ny;
    } else {
      vy += G * dt;
      // a stretched strap pulls back toward its fixing; a slack one does nothing
      const dx = px - ax, dy = py - ay, far = Math.hypot(dx, dy) || 1;
      if (far > slackAt) {
        const ux = dx / far, uy = dy / far, pull = Math.max(0, SPRING * (far - slackAt) + RUB * (vx * ux + vy * uy)) * dt;
        vx -= pull * ux; vy -= pull * uy;
      }
      const drag = Math.exp(-dt * .95);
      vx *= drag; vy *= drag;
      px += vx * dt; py += vy * dt;
    }
    // what the card feels as "down" is gravity minus the clip's own acceleration
    const cap = 9000, mix = 1 - Math.exp(-dt * 40);
    gx += (Math.max(-cap, Math.min(cap, -(vx - ox) / dt)) - gx) * mix;
    gy += (Math.max(-cap, Math.min(cap, G - (vy - oy) / dt)) - gy) * mix;
    spin += ((gx * Math.cos(phi) - gy * Math.sin(phi)) / ARM - spin * 5.2) * dt;
    phi += spin * dt;
    phi = Math.max(-1.25, Math.min(1.25, phi));
  };

  const frame = (now) => {
    raf = 0;
    const gap = Math.min(.05, (now - last) / 1000 || .016);
    last = now;
    for (let left = gap; left > 0; left -= 1 / 180) step(Math.min(left, 1 / 180));
    const wantX = held ? 0 : -hoverY * 7, wantY = (held ? 0 : hoverX * 9) + Math.max(-20, Math.min(20, vx * .014));
    const ease = 1 - Math.exp(-gap * 9);
    rx += (wantX - rx) * ease; ry += (wantY - ry) * ease;
    draw();
    const quiet = !held && Math.abs(vx) + Math.abs(vy) < 2 && Math.abs(spin) < .01 && Math.abs(px - ax) < .4 && Math.abs(py - ay - L) < .4 && Math.abs(phi) < .003 && Math.abs(wantX - rx) + Math.abs(wantY - ry) < .05;
    if (quiet && now > nudgeAt) {
      // a small breath of air, so it never hangs dead still
      if (!hoverX && !hoverY) vx += (Math.random() < .5 ? -1 : 1) * (36 + Math.random() * 26);
      nudgeAt = now + 6500 + Math.random() * 4500;
    }
    if (seen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!still && !raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  stage.classList.add('is-live');
  measure();
  px = ax; py = ay + L;

  if (still) {
    // no swinging: the badge hangs where it is and only turns over
    if (hint) hint.lastChild.textContent = 'Tap the badge to flip';
    draw();
    badge.addEventListener('click', (event) => { if (!event.target.closest('a, button')) flip(); });
    new ResizeObserver(() => { measure(); px = ax; drawn = ''; draw(); }).observe(stage);
    stage.classList.add('is-ready');
    return;
  }

  const local = (event) => { const box = stage.getBoundingClientRect(); return [event.clientX - box.left, event.clientY - box.top]; };
  const release = (event, tapped) => {
    if (!held) return;
    held = locked = false;
    badge.classList.remove('is-held');
    if (badge.hasPointerCapture(event.pointerId)) badge.releasePointerCapture(event.pointerId);
    const speed = Math.hypot(vx, vy), top = 2600;
    if (speed > top) { vx *= top / speed; vy *= top / speed; }
    if (tapped && travel < 8 && performance.now() - downAt < 600) flip();
  };
  badge.addEventListener('pointerdown', (event) => {
    if (event.button || event.target.closest('a, button')) return;
    const [x, y] = local(event);
    held = true; travel = 0; downAt = performance.now();
    grabX = x - px; grabY = y - py; tx = px; ty = py;
    hoverX = hoverY = 0;
    badge.setPointerCapture(event.pointerId);
    badge.classList.add('is-held');
    if (event.pointerType === 'mouse') event.preventDefault();
    wake();
  });
  badge.addEventListener('pointermove', (event) => {
    if (held) {
      const [x, y] = local(event);
      travel += Math.hypot(x - grabX - tx, y - grabY - ty);
      tx = x - grabX; ty = y - grabY;
      if (travel > 8) stage.classList.add('is-used');
    } else if (event.pointerType === 'mouse') {
      const box = badge.getBoundingClientRect();
      hoverX = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - .5) * 2));
      hoverY = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - .5) * 2));
    }
    wake();
  });
  // on a touch screen a quick swipe still scrolls the page; holding for a moment first takes hold of the badge, in any direction
  badge.addEventListener('touchmove', (event) => {
    if (!held) return;
    if (locked || performance.now() - downAt > 140) { locked = true; if (event.cancelable) event.preventDefault(); }
  }, { passive: false });
  badge.addEventListener('pointerup', (event) => release(event, true));
  badge.addEventListener('pointercancel', (event) => release(event, false));
  badge.addEventListener('lostpointercapture', (event) => release(event, false));
  badge.addEventListener('pointerleave', () => { hoverX = hoverY = 0; wake(); });

  new ResizeObserver(() => { measure(); drawn = ''; wake(); }).observe(stage);
  addEventListener('resize', () => { measure(); wake(); });
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wake(); }, { rootMargin: '120px' }).observe(stage);
  document.addEventListener('visibilitychange', wake);

  if (hint && matchMedia('(pointer: coarse)').matches) hint.lastChild.textContent = 'Hold and pull the badge · tap to flip';
  // it arrives already swinging, as if just hung up
  vx = 560; nudgeAt = performance.now() + 9000;
  draw();
  stage.classList.add('is-ready');
  wake();
})();
