(() => {
  'use strict';
  const form = document.getElementById('im-plan');
  const out = document.getElementById('im-plan-result');
  if (!form || !out) return;
  const P = {
    food: ['Thu–Fri: pasta or carb-loading set menu for athletes', 'Sat: open early with takeaway breakfasts and cold drinks for supporters', 'Sat night–Sun: celebration dinners and group bookings'],
    stay: ['Thu: welcome note with race info and early breakfast times', 'Sat: late checkout or recovery packages', 'Sun: offer day trips for families staying longer'],
    sport: ['Thu–Fri: free bike checks and last-minute nutrition and kit', 'Sat: a stand or staff on the course if allowed', 'Sun–Mon: recovery products and next-race offers'],
    care: ['Thu–Fri: pre-race sports massage slots', 'Sun–Mon: recovery massage and physio bookings', 'Post the open slots on Instagram and Google'],
    shop: ['Thu–Fri: souvenirs and essentials for visiting families', 'Sat: keep normal hours and mention nearby viewing spots', 'Sun: welcome offers for visitors exploring the city']
  };
  const render = () => {
    const t = form.elements.namedItem('type').value, near = form.elements.namedItem('near').value === 'near';
    out.innerHTML = '<div class="ed-result hi"><span class="big">3</span><div><strong>Your race-weekend plan</strong><p></p><ul></ul></div></div>';
    const box = out.querySelector('.ed-result');
    box.querySelector('p').textContent = near ? 'You’re close to the action: expect walk-in traffic, and plan staff and stock.' : 'Further away: target visitors with location ads and Google special hours.';
    const ul = box.querySelector('ul'); P[t].concat(['Check official road closures for Saturday deliveries.']).forEach(x => { const li = document.createElement('li'); li.textContent = x; ul.append(li); });
  };
  form.addEventListener('change', render);
  form.addEventListener('submit', e => e.preventDefault());
  render();
})();
