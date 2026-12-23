// Settings and best times live in the browser. Some embedded frames refuse storage: then they last for the visit.
const mem = new Map();
export const store = {
  get(k) { try { return localStorage.getItem(k) ?? mem.get(k) ?? null; } catch { return mem.get(k) ?? null; } },
  set(k, v) { mem.set(k, v); try { localStorage.setItem(k, v); } catch { /* kept in memory */ } },
};
