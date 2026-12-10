(() => {
  'use strict';
  const panel = document.getElementById('visit-alerts');
  if (!panel) return;
  const status = document.getElementById('alerts-status');
  const options = document.getElementById('alerts-options');
  if (!options) return;
  const controls = Array.from(options.querySelectorAll('[data-pref]'));
  const test = document.getElementById('alerts-test');
  const retry = document.getElementById('alerts-retry');
  let registration, subscription, key, busy = false, ready = false;
  const defaults = {visits:false, enquiries:false, followups:false, quiet:false};
  let preferences = {...defaults};
  const anyTopic = values => values.visits || values.enquiries || values.followups;
  const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  async function api(input) {
    const options = input ? {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(input)} : {};
    const response = await fetch('/admin/visit-alerts/', {...options, cache:'no-store', signal:AbortSignal.timeout(12000)});
    if (response.status === 401) throw Error('Sign in again to manage notifications.');
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw Error(result.error || 'Notifications are unavailable. Try again.');
    }
    return response.json();
  }
  function render(message) {
    const denied = 'Notification' in window && Notification.permission === 'denied';
    status.textContent = denied ? 'Notifications are blocked. Allow them in this device’s notification settings.' : message;
    options.hidden = !ready && document.body.dataset.mode !== 'demo';
    for (const control of controls) {
      const topic = control.dataset.pref;
      control.checked = preferences[topic];
      control.disabled = !ready || busy || (denied && !preferences[topic]) || (topic === 'quiet' && !anyTopic(preferences));
    }
    test.hidden = !ready || !anyTopic(preferences) || denied;
    test.disabled = busy;
  }
  async function waitForAdminWorker(worker) {
    if (worker.active?.state === 'activated') return;
    const starting = worker.installing || worker.waiting || worker.active;
    if (!starting) throw Error('The alert service could not start. Tap Check again to retry.');
    await new Promise((resolve, reject) => {
      const finish = error => {
        clearTimeout(timer);
        starting.removeEventListener('statechange', changed);
        if (error) reject(error); else resolve();
      };
      const failed = () => finish(Error('The alert service could not start. Tap Check again to retry.'));
      const changed = () => {
        if (starting.state === 'activated') finish();
        else if (starting.state === 'redundant') failed();
      };
      const timer = setTimeout(failed, 12000);
      starting.addEventListener('statechange', changed);
      changed();
    });
  }
  async function setup() {
    if (busy) return;
    retry.hidden = true;
    ready = false;
    if (document.body.dataset.mode === 'demo') return render('Enable mobile notifications in your signed-in admin.');
    if (appleMobile && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches)
      return render('Add this admin to your Home Screen, then open it there to turn on notifications.');
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window))
      return render('This browser does not support notifications. Open the admin in a browser with Web Push.');
    busy = true;
    render('Checking this device…');
    try {
      const [settings, worker] = await Promise.all([api(), navigator.serviceWorker.register('/admin/visit-worker.js', {scope:'/admin/'})]);
      registration = worker;
      await waitForAdminWorker(worker);
      key = Uint8Array.from(atob(settings.publicKey.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
      subscription = await registration.pushManager.getSubscription();
      const saved = subscription ? await api({action:'status', endpoint:subscription.endpoint}) : {};
      preferences = {...defaults,...saved.preferences};
      ready = true;
      status.textContent = 'Choose which alerts reach this device.';
    } catch (error) { status.textContent = error.message; retry.hidden = false; }
    finally { busy = false; render(status.textContent); }
  }
  retry.addEventListener('click', setup);
  setup();
  options.addEventListener('change', async event => {
    const control = event.target;
    if (busy || !ready || !control.dataset.pref) return;
    const previous = preferences;
    const next = {...preferences,[control.dataset.pref]:control.checked};
    if (!anyTopic(next)) next.quiet = false;
    busy = true;
    preferences = next;
    let message = 'Settings saved on this device.';
    render('Saving…');
    try {
      // subscribe() must start in the checkbox gesture on iOS Home Screen apps.
      if (!subscription) subscription = await registration.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:key});
      const result = await api({action:'configure', ...subscription.toJSON(), preferences:next});
      preferences = result.preferences;
      if (!anyTopic(preferences)) message = 'Notifications are off on this device.';
    } catch (error) {
      preferences = previous;
      message = error.name === 'NotAllowedError' ? 'Permission was not granted. Allow notifications to turn on alerts.' : error.message;
    } finally { busy = false; render(message); }
  });
  test.addEventListener('click', async () => {
    if (busy || !anyTopic(preferences)) return;
    busy = true;
    render('Sending a test…');
    try {
      await api({action:'test', endpoint:subscription.endpoint});
      render('The push service accepted the test. Check this device’s notifications.');
    } catch (error) {
      if (error.message.startsWith('Subscription expired')) {
        preferences = {...defaults};
        await subscription.unsubscribe().catch(() => {});
        subscription = null;
      }
      render(error.message);
    } finally { busy = false; render(status.textContent); }
  });
})();
