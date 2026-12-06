/* Loads the realtime library (games/supabase.bundle.js) the first time online play needs it.
   Shared by tic-online.entry.js and multiplayer.entry.js; both bundles copy this file, so the
   one download in progress is kept on window. Bump the ?v= when the library is rebuilt. */
const SRC = '/games/supabase.bundle.js?v=1';
const UNAVAILABLE = 'Online play is temporarily unavailable.';

export function loadSupabase() {
  if (window.deskSupabase) return Promise.resolve(window.deskSupabase);
  window.deskSupabaseLoading ||= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SRC;
    script.async = true;
    script.onload = () => (window.deskSupabase ? resolve(window.deskSupabase) : reject(new Error(UNAVAILABLE)));
    script.onerror = () => {
      // a failed download can be tried again on the next press
      window.deskSupabaseLoading = null;
      script.remove();
      reject(new Error(UNAVAILABLE));
    };
    document.head.append(script);
  });
  return window.deskSupabaseLoading;
}
