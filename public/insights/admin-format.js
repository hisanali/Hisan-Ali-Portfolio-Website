(() => {
  'use strict';
  function clock(options) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric', minute: '2-digit', ...options, timeZone: 'Asia/Muscat', hourCycle: 'h12',
    });
    return value => {
      if (value == null || value === '') return '—';
      const date = new Date(value);
      return Number.isNaN(date.valueOf()) ? '—' : formatter.format(date).replace(/\b(am|pm)\b/gi, m => m.toUpperCase());
    };
  }
  const full = clock({day:'numeric', month:'short', year:'numeric', second:'2-digit'});
  function sheetTime(value) {
    if (!value) return '';
    if (/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d\d:\d\d)$/i.test(value)) return full(value);
    // Sheets may return a localized date and wall time with no offset. Preserve its supplied date.
    return String(value).replace(/(?:\s+|T)([01]?\d|2[0-3]):([0-5]\d)(:[0-5]\d)?(?:\s*([ap])\.?m\.?)?\s*$/i,
      (_, hour, minute, second, period) => ' ' + (Number(hour) % 12 || 12) + ':' + minute + (second || '') + ' ' +
        (period ? period.toUpperCase() + 'M' : Number(hour) < 12 ? 'AM' : 'PM'));
  }
  const devices = {mobile:'Mobile', tablet:'Tablet', desktop:'Desktop'};
  const systems = new Set(['Android','iOS','iPadOS','Windows','macOS','ChromeOS','Linux']);
  function deviceLabel(category, os) {
    const device = Object.hasOwn(devices, category) ? devices[category] : 'Device unavailable';
    return device + ' · ' + (systems.has(os) ? os : 'OS unavailable');
  }
  window.portfolioFormat = {
    time:clock({}), timeSeconds:clock({second:'2-digit'}), shortStamp:clock({day:'numeric',month:'short'}),
    eventStamp:clock({day:'numeric',month:'short',second:'2-digit'}), stamp:clock({day:'numeric',month:'short',year:'numeric'}),
    fullStamp:full, sheetTime, deviceLabel,
  };
})();
