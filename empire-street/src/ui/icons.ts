// Inline SVG icons (24x24). Kept as strings so they can be dropped into templates.

const svg = (body: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const solid = (body: string) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${body}</svg>`;

export const ICON: Record<string, string> = {
  upgrades: svg('<path d="M12 19V6"/><path d="M6 12l6-6 6 6"/><path d="M5 21h14"/>'),
  staff: svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.4"/><path d="M16.5 14.2c2.6.3 4.5 2.6 4.5 5.3"/>'),
  missions: svg('<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6v2.2H9z"/><path d="M8.6 13l2.3 2.3 4.5-4.6"/>'),
  map: svg('<path d="M9 4l6 2.5 5-2v13l-5 2-6-2.5-5 2V6z"/><path d="M9 4v13M15 6.5v13"/>'),
  settings: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  coin: solid('<circle cx="12" cy="12" r="10" fill="#ffc93c"/><circle cx="12" cy="12" r="7.2" fill="#ffdd75"/><path d="M12 6.6v10.8M14.6 9.3c-.5-.9-1.5-1.4-2.7-1.4-1.5 0-2.6.8-2.6 2 0 2.9 5.5 1.3 5.5 4.2 0 1.2-1.2 2-2.8 2-1.3 0-2.4-.6-2.9-1.5" fill="none" stroke="#b7791f" stroke-width="1.7" stroke-linecap="round"/>'),
  star: solid('<path d="M12 2.6l2.8 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.8 3.2 1.3-6.5L2.6 9.4l6.6-.8z"/>'),
  lock: svg('<rect x="5" y="11" width="14" height="9" rx="2.2"/><path d="M8.2 11V8a3.8 3.8 0 017.6 0v3"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  go: svg('<path d="M5 12h13"/><path d="M12.5 6l6 6-6 6"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>'),
  moon: svg('<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>'),
  tag: svg('<path d="M3.5 12.2V5a1.5 1.5 0 011.5-1.5h7.2L20.5 12l-8.3 8.5z"/><circle cx="8" cy="8" r="1.4"/>'),
  flame: svg('<path d="M12 3c.6 3.4 5 5.4 5 10a5 5 0 01-10 0c0-1.8.8-3 1.8-4 .3 1.4 1 2.2 1.8 2.6C10.3 8.800 10.900 5.600 12 3z"/>'),
  tray: svg('<path d="M3 16h18"/><path d="M5 16a7 7 0 0114 0"/><path d="M12 6.800V9"/><path d="M4 19.500h16"/>'),
  chair: svg('<path d="M7 4v9h10V4"/><path d="M5.500 13h13v3.500h-13z"/><path d="M7 16.500V21M17 16.500V21"/>'),
  megaphone: svg('<path d="M4 10v4a1 1 0 001 1h2l8 4V5L7 9H5a1 1 0 00-1 1z"/><path d="M18.500 9.500a4 4 0 010 5"/>'),
  register: svg('<rect x="4" y="12" width="16" height="8" rx="1.800"/><path d="M7 12V6.500h7V12"/><path d="M9 16h6"/><path d="M16.500 8.500h2"/>'),
  whistle: svg('<circle cx="9" cy="14" r="5"/><path d="M12.500 10.500L20 8v4l-6 1"/><path d="M9 6V4"/>'),
  shoe: svg('<path d="M3 17.500V11l4 1.500 3-4 2 3.500c3 1 8 1.500 9 4.500v1z"/><path d="M3 15.500h18"/>'),
  stack: svg('<rect x="5" y="14.500" width="14" height="5" rx="1.500"/><rect x="6.500" y="9" width="11" height="5" rx="1.500"/><rect x="8" y="3.500" width="8" height="5" rx="1.500"/>'),
  music: svg('<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'),
  sound: svg('<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 010 6M18.500 6.500a7.500 7.500 0 010 11"/>'),
  vibrate: svg('<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 9v6M20 9v6"/>'),
  burger: svg('<path d="M4 11a8 8 0 0116 0z"/><path d="M3.500 14.500h17"/><path d="M5 18h14a1.500 1.500 0 001.500-1.500v-.300h-17v.300A1.500 1.500 0 005 18z"/>'),
  coffee: svg('<path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5z"/><path d="M16 10.500h1.500a2.500 2.500 0 010 5H16"/><path d="M8 3.500c0 1.200 1 1.200 1 2.500M12 3.500c0 1.200 1 1.200 1 2.500"/>'),
  shop: svg('<path d="M4 10l1.500-5h13L20 10"/><path d="M4 10a2.700 2.700 0 005.300 0 2.700 2.700 0 005.400 0A2.700 2.700 0 0020 10"/><path d="M5.500 12.500V20h13v-7.500"/><path d="M10 20v-4.500h4V20"/>'),
  trophy: svg('<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H4.500a3 3 0 003.500 4M16 6h3.500a3 3 0 01-3.500 4"/><path d="M12 13v4M8.500 20h7"/>'),
};
