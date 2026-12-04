import { migrate, SAVE_VERSION, type SaveData } from './state';

// Cloud save. When the game runs as a claude.ai artifact, the page can keep one private
// document per signed-in viewer in the artifact's own database. The save is mirrored there,
// so progress comes back even if the browser or app throws away its local storage, and it
// follows the player to another device. Everywhere else (the hosted site, the installed
// app, a file opened from disk) there is no such store and this quietly stays off.

export type CloudState =
  | 'connecting' // still asking the host
  | 'off'        // no account store here, or this viewer may not write to it
  | 'on'         // mirroring
  | 'ahead';     // the account holds a further-along save than this device

/** How far ahead (in seconds of play) the other save must be before it wins. */
const LEAD = 20;
const SLOW = 30_000;
const FAST = 4_000;

type DocRef = {
  get(): Promise<{ exists: boolean; data(): Record<string, unknown> | undefined }>;
  set(data: Record<string, unknown>): Promise<void>;
  delete(): Promise<void>;
};

const playTime = (save: SaveData | null) => save?.stats.playTime ?? 0;

function later<T>(ms: number, value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export class CloudSave {
  state: CloudState = 'connecting';
  /** The account's save, kept while it is further along than this device's. */
  remote: SaveData | null = null;
  /** Wall-clock time of the last successful upload, 0 if none yet. */
  savedAt = 0;
  onChange: (() => void) | null = null;

  private ref: DocRef | null = null;
  private writing = false;
  private lastPush = 0;
  private hurry = false;
  private pushedTime = -1;
  private pushedCash = NaN;
  private ready: Promise<SaveData | null>;

  constructor() {
    this.ready = this.connect().catch(() => { this.set('off'); return null; });
  }

  private set(state: CloudState) {
    if (this.state === state) return;
    this.state = state;
    this.onChange?.();
  }

  private async connect(): Promise<SaveData | null> {
    const claude = (window as any).claude;
    if (typeof claude?.use !== 'function') { this.set('off'); return null; }
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id: string | null = user ? await user.id() : null;
    if (!db || !id) { this.set('off'); return null; }
    this.ref = db.doc(`data/users/${id}/save`) as DocRef;
    const snap = await this.ref.get();
    const found = snap.exists ? this.parse(snap.data()) : null;
    if (found) {
      this.remote = found;
      this.pushedTime = playTime(found);
      this.pushedCash = found.cash;
    }
    this.set('on');
    return found;
  }

  private parse(body: Record<string, unknown> | undefined): SaveData | null {
    try {
      const data = JSON.parse(String(body?.json ?? ''));
      if (typeof data?.v !== 'number' || data.v < 1 || data.v > SAVE_VERSION || typeof data.sites !== 'object') return null;
      return migrate(data);
    } catch {
      return null;
    }
  }

  /**
   * The account's save, if it is further along than `local`. Gives up waiting after `ms`;
   * a late answer then shows up as the 'ahead' state instead.
   */
  async newerThan(local: SaveData, ms: number): Promise<SaveData | null> {
    const found = await Promise.race([this.ready, later(ms, null)]);
    return found && playTime(found) > playTime(local) + LEAD ? found : null;
  }

  /** Called with the live save whenever the game saves locally. `urgent` for moments worth not losing. */
  offer(save: SaveData, urgent = false) {
    if (!this.ref || this.state === 'off' || this.state === 'connecting') return;
    // Never overwrite a further-along account save with this device's shorter game.
    if (this.remote && playTime(this.remote) > playTime(save) + LEAD) { this.set('ahead'); return; }
    this.remote = null;
    this.set('on');
    // An urgent save that arrives too soon after the last upload is not dropped: it shortens
    // the wait, and the next routine save (every few seconds) carries it.
    if (urgent) this.hurry = true;
    const now = Date.now();
    if (this.writing || now - this.lastPush < (this.hurry ? FAST : SLOW)) return;
    if (playTime(save) === this.pushedTime && save.cash === this.pushedCash) { this.hurry = false; return; } // nothing new
    this.lastPush = now;
    this.hurry = false;
    void this.write(save);
  }

  /** Uploads now, whatever the account holds. Used after a restore, so the restored game wins. */
  async replace(save: SaveData): Promise<void> {
    if (!this.ref || this.state === 'off' || this.state === 'connecting') return;
    this.remote = null;
    this.lastPush = Date.now();
    await Promise.race([this.write(save), later(4000, undefined)]);
    this.set('on');
  }

  /** Removes the account's copy. Used by "Start over", so the old game does not come back. */
  async clear(): Promise<void> {
    if (!this.ref) return;
    this.remote = null;
    const ref = this.ref;
    this.ref = null; // nothing more may be written before the page restarts
    await Promise.race([ref.delete().catch(() => { /* the local reset still happens */ }), later(4000, undefined)]);
  }

  private async write(save: SaveData): Promise<void> {
    if (!this.ref) return;
    this.writing = true;
    try {
      await this.ref.set({
        v: save.v,
        playTime: Math.round(playTime(save)),
        level: save.level,
        lifetime: Math.round(save.lifetime),
        savedAt: Date.now(),
        json: JSON.stringify(save),
      });
      this.pushedTime = playTime(save);
      this.pushedCash = save.cash;
      this.savedAt = Date.now();
      this.onChange?.();
    } catch (err) {
      // A viewer without write access gets this on every attempt: stop trying for this visit.
      if ((err as { code?: string })?.code === 'invalid_argument' || (err as { code?: string })?.code === 'revoked') this.set('off');
    } finally {
      this.writing = false;
    }
  }
}
