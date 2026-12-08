import type { Reaction } from './reactions';

// Small painted signs, drawn in the same coordinate system as the HUD icons.
const art: Record<Reaction, string> = {
  wave: '<path fill="#f1b35f" d="m8 13-3-4q-1-2 1-2l3 3-2-5q0-2 2-1l2 5-1-6q1-2 2 0l1 6 1-5q1-2 2 0l-1 7 2-2q2-1 2 1l-3 7q-2 5-7 3l-5-5q-1-2 1-2l3 2z"/><path fill="none" d="M18 3q3 2 3 5M3 17q1 4 5 5"/>',
  like: '<path fill="#73bfa6" d="M8 10c3-1 4-4 5-7 2 0 3 2 2 5l-.5 2H20q2 0 1 3l-2 6q-.5 2-3 2H8z"/><path fill="#fbf1db" d="M3 10h5v11H3z"/>',
  heart: '<path fill="#e87377" d="M12 21 4 13C-2 6 6 0 12 7c6-7 14-1 8 6z"/><path fill="none" stroke="#ffe5da" d="M5 8c0-1 1-2 2-2"/>',
  laugh: '<path fill="#f5c65b" d="m7 3 10 .5 5 6-1.5 8-6.5 4-8-1-4-7 1-6z"/><path fill="none" d="m6 9 2-2 2 2m4 0 2-2 2 2"/><path fill="#74464a" d="M6 13q6 2 12-1-1 6-6 6-4 0-6-5z"/>',
  wow: '<path fill="#9bc8e9" d="m12 2 3 4 5-1-1 5 3 3-4 3v5l-6-2-5 2-1-5-4-2 3-5-1-4 5 1z"/><path fill="none" d="M12 7v5"/><circle fill="#493746" stroke="none" cx="12" cy="15.5" r="1.3"/>',
  cheer: '<path fill="#f1af65" d="m3 21 4-14 10 10z"/><path fill="none" d="m6 13 5 5m0-9 2-4m2 7 4-2"/><path fill="#ec8787" d="m17 2 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><circle cx="21" cy="14" r="1" fill="#79b9ac"/>',
};

export function reactionArt(id: Reaction) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#493746" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${art[id]}</svg>`;
}
