// Talking to friends in a room of your own, wherever in the city everybody is. Each device sends its sound
// straight to the others; the room only introduces them. Nothing is recorded.
import { bus } from '../core/state';

/** Who else has joined the talk, and whether their microphone is on. */
export interface Talk { mic: boolean }
interface Hall {
  readonly me: number; readonly connected: boolean;
  send(message: object): void;
  /** Everybody else in the room who has joined the talk. */
  talkers(): [number, Talk][];
  name(number: number): string;
  muted(number: number): boolean;
  /** Something to show has changed: who is in, whose microphone is on, who is speaking. */
  changed(): void;
}
interface Peer { id: string; pc: RTCPeerConnection; sound: HTMLAudioElement; out: RTCRtpSender; line: Promise<unknown>; ice: RTCIceCandidateInit[]; post: number; speaking: boolean; quiet: number }
interface Signal { id?: unknown; sdp?: RTCSessionDescriptionInit; ice?: RTCIceCandidateInit[] }

/** Remembered while the page restarts to get back into the room. */
const KEPT = 'empire-street-voice', FRESH = 120_000;
/** How loud a voice has to be to count as speaking, and how long it still counts after the last word. */
const LOUD = 0.012, LINGER = 450;
/** A device that has not been reached for this long is not going to be. */
const LOST = 25_000;
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/><path class="slash" d="M4.500 4l15 16"/></svg>';
const say = (text: string, kind: 'blue' | 'red' = 'blue') => bus.emit('toast', { text, kind });

export class Voice {
  readonly button = document.createElement('button');
  /** The names of those speaking now. */
  readonly line = document.createElement('div');
  /** In the talk, and with the microphone on. */
  on = false; mic = false; speaking = false;
  /** Told when the talk begins and ends, so the music can step back. */
  onTalk?: (on: boolean) => void;
  private joining = 0; private stream?: MediaStream; private ice: RTCIceServer[] = [];
  private peers = new Map<number, Peer>(); private tries = new Map<number, { from: number; at: number; told: boolean }>();
  private ear?: { ctx: AudioContext; node: AnalyserNode; from: MediaStreamAudioSourceNode; data: Float32Array<ArrayBuffer> }; private quiet = 0;
  private beat = 0; private shown = '';

  constructor(private hall: Hall) {
    const { button, line } = this;
    button.type = 'button'; button.className = 'vl-mic'; button.innerHTML = MIC; button.onclick = () => void this.press();
    line.className = 'vl-talk'; line.setAttribute('aria-hidden', 'true');
    document.addEventListener('visibilitychange', () => this.open());
    addEventListener('pagehide', () => { if (this.on) this.keep(); });
    this.look();
  }

  /** In and talking; then the microphone off and on. */
  async press() {
    if (this.joining) return;
    if (!this.on) await this.join(true);
    else if (!this.mic) { if (await this.hearMyself()) { this.mic = true; for (const p of this.peers.values()) void p.out.replaceTrack(this.track); this.tell(); } }
    else { this.mic = false; this.tell(); }
  }
  private get track() { return this.stream?.getAudioTracks()[0] ?? null; }
  private tell() { this.open(); this.hall.send({ type: 'voice', on: true, mic: this.mic }); this.keep(); this.look(); this.hall.changed(); }
  /** Nothing is sent while the microphone is off or the game is out of sight. */
  private open() { if (this.track) this.track.enabled = this.mic && !document.hidden; }
  private keep() { try { sessionStorage.setItem(KEPT, JSON.stringify({ at: Date.now(), mic: this.mic })); } catch { /* it has to be tapped again */ } }

  private async join(mic: boolean, again = false) {
    if (!this.hall.connected) return say('You are not connected just now.');
    if (!('RTCPeerConnection' in window)) return say('This browser cannot carry voices. Try a newer one.');
    clearTimeout(this.joining); this.joining = window.setTimeout(() => { this.joining = 0; if (!this.on) { this.stop(); say('The talk could not be joined. Try again in a moment.', 'red'); } this.look(); }, 45_000); this.look();
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession; if (session) try { session.type = 'play-and-record'; } catch { /* the phone decides */ }
    this.mic = mic && await this.hearMyself();
    if (!this.joining) return;
    if (!this.hall.connected) { this.finished(); this.stop(); return; }
    this.hall.send({ type: 'voice', on: true, mic: this.mic, again });
    clearTimeout(this.joining); this.joining = window.setTimeout(() => { this.joining = 0; if (!this.on) { this.stop(); say('The talk could not be joined. Try again in a moment.', 'red'); } this.look(); }, 9000);
  }
  private finished() { clearTimeout(this.joining); this.joining = 0; }
  /** Asks for the microphone. Without one a player can still listen. */
  private async hearMyself() {
    if (this.track?.readyState === 'live') return true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      this.stream = stream; const track = this.track!;
      // A phone call or another app can take the microphone away.
      track.onended = () => { if (this.track !== track) return; this.stream = undefined; if (this.mic && this.on) { this.mic = false; this.tell(); say('Your microphone was switched off. Tap it to talk again.'); } };
      const ctx = this.ear?.ctx ?? new AudioContext(), node = this.ear?.node ?? ctx.createAnalyser(); node.fftSize = 512; this.ear?.from.disconnect();
      const from = ctx.createMediaStreamSource(stream); from.connect(node); void ctx.resume().catch(() => { /* only the little light needs it */ });
      this.ear = { ctx, node, from, data: new Float32Array(node.fftSize) };
      return true;
    } catch (e) {
      const why = (e as Error).name;
      say(why === 'NotAllowedError' || why === 'SecurityError' ? 'The microphone is not allowed for this site, so your friends cannot hear you. You can change that in the browser’s settings.' : 'No microphone was found, so your friends cannot hear you.', 'red');
      return false;
    }
  }
  /** Out of the talk. */
  leave() {
    if (this.on) this.hall.send({ type: 'voice', on: false });
    try { sessionStorage.removeItem(KEPT); } catch { /* it runs out by itself */ }
    this.stop();
  }
  private stop() {
    const was = this.on; this.on = this.mic = this.speaking = false; this.finished();
    for (const n of [...this.peers.keys()]) this.close(n); this.tries.clear(); clearInterval(this.beat); this.beat = 0;
    const { stream } = this; this.stream = undefined; stream?.getTracks().forEach(t => t.stop());
    void this.ear?.ctx.close().catch(() => { /* closed already */ }); this.ear = undefined;
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession; if (session) try { session.type = 'auto'; } catch { /* the phone decides */ }
    if (was) this.onTalk?.(false); this.look(); this.hall.changed();
  }
  /** Back in the room after the connection dropped or the page restarted: into the talk as before. */
  again() {
    if (this.on) { for (const n of [...this.peers.keys()]) this.close(n); this.tries.clear(); this.hall.send({ type: 'voice', on: true, mic: this.mic, again: true }); return; }
    try { const was = JSON.parse(sessionStorage.getItem(KEPT) ?? 'null'); if (was && Date.now() - was.at < FRESH) void this.join(was.mic === true, true); else sessionStorage.removeItem(KEPT); } catch { /* it has to be tapped again */ }
  }

  // ---- what the room passes on -------------------------------------------------------------------
  receive(m: any) {
    if (m.type === 'voiceOn') {
      const first = !this.on; this.on = true; this.finished(); this.ice = Array.isArray(m.ice) ? m.ice : []; this.keep(); this.beat ||= window.setInterval(() => this.listen(), 120);
      if (first) { this.onTalk?.(true); say(this.hall.talkers().length ? (this.mic ? 'You are in the talk. Everybody in it can hear you, wherever you are.' : 'You can hear your friends.') : 'Your microphone is on. Friends in this room can tap theirs to talk with you.'); }
      this.look(); this.greet(); this.hall.changed();
    } else if (m.type === 'voiceOff') {
      this.stop(); try { sessionStorage.removeItem(KEPT); } catch { /* it runs out by itself */ }
      say(m.why === 'full' ? 'Eight friends are talking already, and that is all there is room for.' : 'Several people reported you, so you cannot talk for a while.', 'red');
    } else if (m.type === 'signal' && this.on) this.signal(m.from, m.data);
  }
  /** Somebody joined, left, or touched their microphone. */
  heard(number: number, on: boolean, fresh: boolean) {
    if (!on || fresh) { this.close(number); this.tries.delete(number); }
    if (on && fresh && !this.on && !this.joining) say(`${this.hall.name(number)} is talking. Tap the microphone to join in.`);
    if (this.on) this.greet(); this.look();
  }
  gone(number: number) { this.close(number); this.tries.delete(number); this.look(); }
  /** Of any two, the one who came into the room first makes the call. */
  private greet() {
    for (const [n] of this.hall.talkers()) {
      if (!this.tries.has(n)) this.tries.set(n, { from: performance.now(), at: 0, told: false });
      if (this.hall.me < n && !this.peers.has(n)) void this.call(n);
    }
  }

  // ---- one friend's device -----------------------------------------------------------------------
  private peer(n: number, id: string) {
    this.close(n);
    const pc = new RTCPeerConnection({ iceServers: this.ice, bundlePolicy: 'max-bundle' }), sound = new Audio();
    sound.autoplay = true; sound.setAttribute('playsinline', ''); sound.muted = this.hall.muted(n);
    const p: Peer = { id, pc, sound, out: undefined!, line: Promise.resolve(), ice: [], post: 0, speaking: false, quiet: 0 };
    pc.ontrack = e => { sound.srcObject = e.streams[0] ?? new MediaStream([e.track]); this.play(sound); };
    // Ways to reach this device are gathered up for a moment and sent together.
    pc.onicecandidate = e => { if (!e.candidate) return; p.ice.push(e.candidate.toJSON()); p.post ||= window.setTimeout(() => { p.post = 0; this.hall.send({ type: 'signal', to: n, data: { id, ice: p.ice.splice(0) } }); }, 150); };
    pc.onconnectionstatechange = () => {
      if (this.peers.get(n) !== p) return; const t = this.tries.get(n), now = performance.now();
      if (pc.connectionState === 'connected' && t) { t.from = Infinity; t.told = false; this.hall.changed(); }
      else if (t && t.from === Infinity && pc.connectionState !== 'connected') t.from = now;
    };
    this.peers.set(n, p); return p;
  }
  private play(sound: HTMLAudioElement) {
    // Some browsers want one more tap before anything is heard.
    void sound.play().catch(() => addEventListener('pointerdown', () => { if (sound.srcObject) void sound.play().catch(() => { /* gone meanwhile */ }); }, { once: true, capture: true }));
  }
  /** One thing at a time with each friend, in the order it was asked for. */
  private then(p: Peer, what: () => Promise<unknown>) {
    p.line = p.line.then(() => p.pc.signalingState === 'closed' ? undefined : what()).catch(e => { if (p.pc.signalingState !== 'closed') console.warn('Voice', e); });
  }
  private async slim(p: Peer) { try { const how = p.out.getParameters(); if (how.encodings?.length) { how.encodings[0].maxBitrate = 32_000; await p.out.setParameters(how); } } catch { /* as it comes */ } }
  private call(n: number) {
    const id = Math.random().toString(36).slice(2, 12), p = this.peer(n, id), t = this.tries.get(n); if (t) t.at = performance.now();
    const way = p.pc.addTransceiver(this.track ?? 'audio', { direction: 'sendrecv', streams: [this.stream ?? new MediaStream()] }); p.out = way.sender;
    this.then(p, async () => { await p.pc.setLocalDescription(await p.pc.createOffer()); this.hall.send({ type: 'signal', to: n, data: { id, sdp: { type: 'offer', sdp: p.pc.localDescription!.sdp } } }); });
  }
  private signal(n: number, d: Signal) {
    if (typeof n !== 'number' || !d || typeof d.id !== 'string') return;
    let p = this.peers.get(n); const { id, sdp, ice } = d;
    if (sdp?.type === 'offer' && n < this.hall.me && typeof sdp.sdp === 'string') {
      const q = p = this.peer(n, id);
      this.then(q, async () => {
        await q.pc.setRemoteDescription({ type: 'offer', sdp: sdp.sdp }); const way = q.pc.getTransceivers()[0]; if (!way) return;
        way.direction = 'sendrecv'; q.out = way.sender; if (this.stream) way.sender.setStreams?.(this.stream); await way.sender.replaceTrack(this.track);
        await q.pc.setLocalDescription(await q.pc.createAnswer()); this.hall.send({ type: 'signal', to: n, data: { id, sdp: { type: 'answer', sdp: q.pc.localDescription!.sdp } } }); await this.slim(q);
      });
    } else if (p && p.id === id) {
      const q = p;
      if (sdp?.type === 'answer' && typeof sdp.sdp === 'string') this.then(q, async () => { await q.pc.setRemoteDescription({ type: 'answer', sdp: sdp.sdp }); await this.slim(q); });
      if (Array.isArray(ice)) for (const one of ice.slice(0, 60)) this.then(q, () => q.pc.addIceCandidate(one));
    }
  }
  private close(n: number) { const p = this.peers.get(n); if (!p) return; this.peers.delete(n); clearTimeout(p.post); p.pc.onconnectionstatechange = p.pc.ontrack = p.pc.onicecandidate = null; p.pc.close(); p.sound.pause(); p.sound.srcObject = null; }

  // ---- who is speaking ---------------------------------------------------------------------------
  /** Whether this friend can be heard, and is speaking. */
  state(n: number) { const p = this.peers.get(n); return { linked: p?.pc.connectionState === 'connected', speaking: !!p?.speaking && !this.hall.muted(n) }; }
  private listen() {
    const now = performance.now(); let level = 0;
    if (this.ear && this.mic) { const { node, data } = this.ear; node.getFloatTimeDomainData(data); let sum = 0; for (const v of data) sum += v * v; level = Math.sqrt(sum / data.length); }
    if (level > LOUD) this.quiet = now; this.speaking = this.mic && this.quiet > 0 && now - this.quiet < LINGER;
    this.button.style.setProperty('--level', Math.min(1, level * 7).toFixed(2));
    for (const [n, p] of this.peers) {
      p.sound.muted = this.hall.muted(n);
      const loud = p.pc.connectionState === 'connected' ? p.pc.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel ?? 0 : 0;
      if (loud > LOUD) p.quiet = now; p.speaking = p.quiet > 0 && now - p.quiet < LINGER;
    }
    for (const [n] of this.hall.talkers()) {
      const t = this.tries.get(n), p = this.peers.get(n); if (!t || t.from === Infinity) continue;
      // The one who calls tries again while there is hope; both are told when there is none.
      if (this.hall.me < n && now - t.at > (p?.pc.connectionState === 'failed' ? 2500 : 12_000)) void this.call(n);
      if (!t.told && now - t.from > LOST) { t.told = true; say(`You and ${this.hall.name(n)} cannot hear each other: one of your networks is in the way. The same Wi-Fi, or another network, should work.`, 'red'); }
    }
    this.look();
  }
  private look() {
    const { button, on, mic } = this, all = this.hall.talkers(), loud = this.on ? all.filter(([n]) => this.state(n).speaking).map(([n]) => n) : [];
    const now = [on, mic, !!this.joining, this.speaking, all.length, loud.join()].join('|'); if (now === this.shown) return; this.shown = now;
    button.classList.toggle('live', on && mic); button.classList.toggle('off', !(on && mic)); button.classList.toggle('in', on); button.classList.toggle('wait', !!this.joining); button.classList.toggle('call', !on && all.length > 0);
    const name = this.joining ? 'Joining the talk' : !on ? (all.length ? `Join the talk, ${all.length} in it` : 'Talk with your friends') : mic ? 'Turn your microphone off' : 'Turn your microphone on';
    button.title = `${name} (K)`; button.setAttribute('aria-label', name); button.setAttribute('aria-pressed', String(on && mic));
    this.line.replaceChildren(...loud.slice(0, 3).map(n => { const s = document.createElement('span'), b = document.createElement('bdi'); b.textContent = this.hall.name(n); s.innerHTML = '<i><b></b><b></b><b></b></i>'; s.append(b); return s; }));
    this.hall.changed();
  }
}
