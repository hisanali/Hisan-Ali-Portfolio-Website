// The line between two players: a private six-letter room on the site's existing realtime service. No accounts, and nothing is stored.
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export const cleanCode = v => String(v || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 6)
export const makeCode = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), n => ABC[n % 32]).join('')
const LIB = '/evermile/vendor/realtime-client.js', CONFIG = '/api/multiplayer/config'

let client = null
const connect = () => client ||= (async () => {
  const [{ createClient }, r] = await Promise.all([import(LIB), fetch(CONFIG, { cache: 'no-store' })])
  if (!r.ok) throw new Error('config'); const c = await r.json()
  return createClient(c.url, c.publishableKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, realtime: { params: { eventsPerSecond: 30 } } })
})().catch(e => { client = null; throw e })

export class Room {
  // on: { peer(present), message(m), full(), link(connected) }
  constructor(on) { this.on = on; this.id = crypto.randomUUID(); this.peer = null; this.up = false; this.turn = 0 }
  async open(code, host) {
    await this.leave(); const turn = ++this.turn, mine = () => turn === this.turn, c = await connect(); if (!mine()) return
    this.c = c; this.code = code; this.host = host
    const ch = this.ch = c.channel(`table-tennis:v1:${code}`, { config: { broadcast: { self: false, ack: false }, presence: { key: this.id } } })
    ch.on('presence', { event: 'sync' }, () => { if (mine()) this.presence() }).on('broadcast', { event: 'm' }, ({ payload: m }) => {
      // only the one friend this seat is playing with is listened to
      if (mine() && m && this.peer && m.from === this.peer) this.on.message(m)
    })
    this.since = Date.now()
    await new Promise((ok, no) => {
      const timer = setTimeout(() => no(new Error('timeout')), 12000)
      ch.subscribe(async s => {
        if (!mine()) return
        if (s === 'SUBSCRIBED') { this.up = true; clearTimeout(timer); try { await ch.track({ id: this.id, host, at: this.since }) } catch {} this.on.link(true); ok() }
        else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED') { this.up = false; this.on.link(false) }
      })
    })
  }
  presence() {
    const all = Object.values(this.ch.presenceState()).flat().filter(m => m?.id && m.id !== this.id)
    // two seats: if an earlier friend already has mine, step back. A page that reloaded leaves its old seat behind for a moment, so wait before deciding.
    clearTimeout(this.check); if (all.some(m => m.host === this.host && m.at < this.since)) this.check = setTimeout(() => { const now = Object.values(this.ch?.presenceState() || {}).flat(); if (now.some(m => m.id !== this.id && m.host === this.host && m.at < this.since)) this.on.full() }, 6000)
    const other = all.filter(m => m.host !== this.host).sort((a, b) => b.at - a.at)
    const id = (other.find(m => m.id === this.peer) && other.length === 1 ? this.peer : other[0]?.id) || null
    if (id !== this.peer) { this.peer = id; this.on.peer(!!id) }
  }
  send(t, d = {}) { if (this.up && this.ch) Promise.resolve(this.ch.send({ type: 'broadcast', event: 'm', payload: { ...d, t, from: this.id } })).catch(() => {}) }
  async leave() { this.turn++; clearTimeout(this.check); const ch = this.ch; this.ch = null; this.up = false; this.peer = null; if (ch && this.c) try { await this.c.removeChannel(ch) } catch {} }
}
