(() => {
  'use strict';
  const panel = document.getElementById('visit-alerts');
  if (!panel) return;
  const status = document.getElementById('alerts-status');
  const toggle = document.getElementById('alerts-toggle');
  const test = document.getElementById('alerts-test');
  let registration, subscription, key, enabled = false, busy = false, ready = false;
  const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  async function api(input) {
    const options = input ? {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(input)} : {};
    const response = await fetch('/admin/visit-alerts/', {...options, cache:'no-store', signal:AbortSignal.timeout(12000)});
    if (response.status === 401) throw Error('Sign in again to manage visit alerts.');
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw Error(result.error || 'Visit alerts are unavailable. Try again.');
    }
    return response.json();
  }
  function render(message) {
    const denied = 'Notification' in window && Notification.permission === 'denied';
    status.textContent = denied ? 'Notifications are blocked. Allow them in this device’s notification settings.' : message;
    toggle.hidden = !ready || (denied && !enabled);
    toggle.disabled = busy;
    toggle.textContent = enabled ? 'Turn off alerts' : 'Turn on alerts';
    test.hidden = !ready || !enabled || denied;
    test.disabled = busy;
  }
  async function waitForAdminWorker(worker) {
    if (worker.active?.state === 'activated') return;
    const starting = worker.installing || worker.waiting || worker.active;
    if (!starting) throw Error('The alert service could not start. Reopen Visit alerts to retry.');
    await new Promise((resolve, reject) => {
      const finish = error => {
        clearTimeout(timer);
        starting.removeEventListener('statechange', changed);
        if (error) reject(error); else resolve();
      };
      const failed = () => finish(Error('The alert service could not start. Reopen Visit alerts to retry.'));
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
    if (!panel.open || busy) return;
    ready = false;
    if (document.body.dataset.mode === 'demo') return render('Visit alerts can be enabled in your signed-in admin.');
    if (appleMobile && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches)
      return render('Add this admin to your Home Screen, then open it there to turn on visit alerts.');
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window))
      return render('This browser does not support visit alerts. Open the admin in a browser with Web Push.');
    busy = true;
    render('Checking this device…');
    try {
      const [settings, worker] = await Promise.all([api(), navigator.serviceWorker.register('/admin/visit-worker.js', {scope:'/admin/'})]);
      registration = worker;
      await waitForAdminWorker(worker);
      key = Uint8Array.from(atob(settings.publicKey.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
      subscription = await registration.pushManager.getSubscription();
      enabled = subscription ? (await api({action:'status', endpoint:subscription.endpoint})).enabled : false;
      ready = true;
      render(enabled ? 'New website visits notify this device.' : 'Get a notification on this device when someone opens your website.');
    } catch (error) { render(error.message); }
    finally { busy = false; toggle.disabled = test.disabled = false; }
  }
  panel.addEventListener('toggle', setup);
  if (location.hash === '#visit-alerts') panel.open = true;
  toggle.addEventListener('click', async () => {
    if (busy || !ready) return;
    busy = true;
    render(enabled ? 'Turning off alerts…' : 'Enabling visit alerts…');
    try {
      if (enabled) {
        await api({action:'disable', endpoint:subscription.endpoint});
        enabled = false;
        if (await subscription.unsubscribe()) subscription = null;
        render('Visit alerts are off on this device.');
      } else {
        // Keep subscribe inside the button gesture so Home Screen apps can show the permission prompt.
        if (!subscription) subscription = await registration.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:key});
        await api({action:'enable', ...subscription.toJSON()});
        enabled = true;
        render('New website visits notify this device. Send a test to check delivery.');
      }
    } catch (error) { render(error.name === 'NotAllowedError' ? 'Permission was not granted. Tap Turn on alerts to try again.' : error.message); }
    finally { busy = false; toggle.disabled = test.disabled = false; }
  });
  test.addEventListener('click', async () => {
    if (busy || !enabled) return;
    busy = true;
    render('Sending a test…');
    try {
      await api({action:'test', endpoint:subscription.endpoint});
      render('The push service accepted the test. Check this device’s notifications.');
    } catch (error) {
      if (error.message.startsWith('Subscription expired')) {
        enabled = false;
        await subscription.unsubscribe().catch(() => {});
        subscription = null;
      }
      render(error.message);
    } finally { busy = false; toggle.disabled = test.disabled = false; }
  });
})();
