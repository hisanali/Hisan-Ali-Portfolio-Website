// Friends talking to each other. The sound itself goes from one device to the other and never through the
// room: the room only knows who has joined the talk, and passes on what two devices need to find each other.
// Rooms opened with a code only; there is no talking in the public cities or on Maple Street.

/** Everybody in the talk sends to everybody else, so there is a limit to how many can join. */
export const TALKERS = 8;
/** The longest description a device may send another, and how many in ten seconds. */
const LONGEST = 16_000, SIGNALS = 200;
const STUN = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }];

/** Where devices ask for a way to each other. With a relay key the strictest networks get through as well. */
export async function helpers(env, ask = fetch) {
  if (!env?.TURN_KEY_ID || !env?.TURN_KEY_TOKEN) return STUN;
  try {
    const answer = await ask(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: 'POST', headers: { Authorization: `Bearer ${env.TURN_KEY_TOKEN}`, 'Content-Type': 'application/json' }, body: '{"ttl":21600}', signal: AbortSignal.timeout(2500),
    });
    const { iceServers } = await answer.json();
    return answer.ok && Array.isArray(iceServers) && iceServers.length ? iceServers : STUN;
  } catch { return STUN; }
}

export class RoomVoice {
  constructor(room, env) { this.room = room; this.env = env; this.sent = new Map(); }
  tell(message, except) { const text = JSON.stringify(message); for (const s of this.room.sockets()) if (s !== except && s.readyState === 1) s.send(text); }
  get allowed() { const city = this.room.city(); return !!city && city !== 'public'; }
  /** Whether the message was about the talk; if so it has been dealt with. */
  act(s, a, m) {
    if (m.type === 'voice') { void this.join(s, a, m); return true; }
    if (m.type !== 'signal') return false;
    const now = Date.now(), to = a.voice && this.room.sockets().find(p => p.deserializeAttachment().number === m.to && p !== s);
    if (!to?.deserializeAttachment().voice || !m.data || typeof m.data !== 'object') return true;
    let count = this.sent.get(a.number); if (!count || now - count.from > 10_000) this.sent.set(a.number, count = { from: now, n: 0 });
    if (++count.n > SIGNALS) return true;
    const text = JSON.stringify({ type: 'signal', from: a.number, data: m.data });
    if (text.length <= LONGEST && to.readyState === 1) to.send(text);
    return true;
  }
  async join(s, a, m) {
    if (!this.allowed) return;
    const no = why => s.send(JSON.stringify({ type: 'voiceOff', why }));
    if (m.on !== true) { if (a.voice) this.leave(s, a); return; }
    if (this.room.people.hushed(a.tag)) return no('hushed');
    const full = () => !s.deserializeAttachment()?.voice && this.room.sockets().filter(p => p.deserializeAttachment().voice).length >= TALKERS;
    if (full()) return no('full');
    const fresh = !a.voice || m.again === true, ice = fresh ? await helpers(this.env) : undefined;
    // The room may have changed while the answer was on its way.
    const mine = s.deserializeAttachment(); if (!mine?.number || s.readyState !== 1) return;
    if (full()) return no('full');
    s.serializeAttachment({ ...mine, voice: { mic: m.mic === true } });
    if (fresh) s.send(JSON.stringify({ type: 'voiceOn', ice }));
    this.tell({ type: 'voice', number: mine.number, on: true, mic: m.mic === true, fresh }, s);
  }
  leave(s, a) { s.serializeAttachment({ ...a, voice: undefined }); this.tell({ type: 'voice', number: a.number, on: false }, s); }
  /** Reported by enough people: out of the talk as well. */
  hush(s) { const a = s.deserializeAttachment(); if (!a?.voice) return; this.leave(s, a); if (s.readyState === 1) s.send('{"type":"voiceOff","why":"hushed"}'); }
}
