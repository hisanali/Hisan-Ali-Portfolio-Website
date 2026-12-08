/* The realtime library for online play, built on its own (games/supabase.bundle.js) and loaded
   by games/supabase-lazy.js only when someone creates or joins a room, so the Play page does
   not download it for visitors who never play online. */
import { createClient } from '@supabase/supabase-js';

window.deskSupabase = { createClient };
