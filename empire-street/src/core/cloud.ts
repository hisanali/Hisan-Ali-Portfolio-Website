import { isBlank, migrate, newGameId, SAVE_VERSION, type SaveData } from './state';

// Cloud save. When the game runs as a claude.ai artifact, the page can keep private documents
// per signed-in viewer in the artifact's own database. The game is mirrored there, so progress
// comes back even if the browser or app throws away its local storage, and it follows the
// player to another device. Everywhere else (the hosted site, the installed app, a file opened
// from disk) there is no such store and this quietly stays off.
//
// One rule decides everything here: the account's game is only ever written over by a later
// moment of that same game. Every game carries an id for that purpose. A different game is
// never uploaded over it without the player choosing, and whatever is replaced is kept in a
// second document ("previous") so it can be brought back.

export type CloudState =
  | 'connecting' // still asking the host, or waiting to be told which game is being played
  | 'off'        // no account store here, or this viewer may not write to it
  | 'on'         // mirroring
  | 'conflict';  // the account holds another game (see `remote`); nothing is uploaded until the player picks

export type Verdict = 'local' | 'remote' | 'ask';

/** Seconds of play the account must be ahead by before it counts as further along. */
const LEAD = 5;
const SLOW = 20_000;
const FAST = 4_000;
/** How long a look at the account stays good before the next upload looks again. */
const TRUST = 60_000;

type Body = Record<string, unknown>;
type DocRef = {
  get(): Promise<{ exists: boolean; data(): Body | undefined }>;
  set(data: Body): Promise<void>;
  delete(): Promise<void>;
};

const playTime = (save: SaveData | null) => save?.stats.playTime ?? 0;

function later<T>(ms: number, value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function body(save: SaveData): Body {
  return {
    v: save.v,
    id: save.id,
    playTime: Math.round(playTime(save)),
    level: save.level,
    lifetime: Math.round(save.lifetime),
    savedAt: Date.now(),
    json: JSON.stringify(save),
  };
}

/** Null when the document is not a game this build can read. A game from before ids has `id` ''. */
function parse(doc: Body | undefined): SaveData | null {
  try {
    const data = JSON.parse(String(doc?.json ?? ''));
    if (typeof data?.v !== 'number' || data.v < 1 || data.v > SAVE_VERSION || typeof data.sites !== 'object') return null;
    const known = typeof data.id === 'string' && data.id.length > 0;
    const save = migrate(data);
    if (!known) save.id = '';
    return save;
  } catch {
    return null;
  }
}

/**
 * Which game should be played, given the one on this device and the one in the account.
 * 'ask' means they are different games and both hold progress, so only the player can say.
 */
export function judge(local: SaveData, remote: SaveData | null): Verdict {
  if (!remote || isBlank(remote)) return 'local';
  if (isBlank(local)) return 'remote';
  if (remote.id && remote.id === local.id) return playTime(remote) > playTime(local) + LEAD ? 'remote' : 'local';
  // A game saved before ids existed cannot be matched by id. It is treated as an earlier moment
  // of this device's game only if this device is at least as far along in every respect.
  if (!remote.id && local.lifetime >= remote.lifetime && playTime(local) + LEAD >= playTime(remote)) return 'local';
  return 'ask';
}

/** Errors after which trying again cannot work during this visit. */
const FINAL = new Set(['invalid_argument', 'revoked', 'not_granted', 'capability_disabled', 'capability_removed', 'transform_error', 'quota_exceeded']);

export class CloudSave {
  state: CloudState = 'connecting';
  /** While in 'conflict': the account's game, which is not the one being played. */
  remote: SaveData | null = null;
  /** The game most recently replaced in the account, kept so it can be brought back. */
  previous: SaveData | null = null;
  /** Wall-clock time of the last successful upload, 0 if none yet. */
  savedAt = 0;
  /** True while uploads are failing (no connection, say). They are retried. */
  failing = false;
  onChange: (() => void) | null = null;

  private game: DocRef | null = null;
  private prev: DocRef | null = null;
  /** Where builds before v0.7 kept the game. Read once to carry it over, deleted on "Start over", never written. */
  private old: DocRef | null = null;
  private found: SaveData | null = null;
  private settled = false;
  private writing = false;
  private lastPush = 0;
  private checkedAt = 0;
  private hurry = false;
  private waiting: SaveData | null = null;
  private pushedTime = -1;
  private pushedCash = NaN;
  private ready: Promise<void>;

  constructor() {
    this.ready = this.connect().catch(() => { this.game = null; this.set('off'); });
  }

  private set(state: CloudState) {
    if (this.state === state) return;
    this.state = state;
    this.onChange?.();
  }

  private async connect(): Promise<void> {
    const claude = (window as any).claude;
    if (typeof claude?.use !== 'function') { this.set('off'); return; }
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id: string | null = user ? await user.id() : null;
    if (!db || !id) { this.set('off'); return; }
    const game = db.doc(`data/users/${id}/game`) as DocRef;
    const prev = db.doc(`data/users/${id}/previous`) as DocRef;
    const old = db.doc(`data/users/${id}/save`) as DocRef;
    const [now, before] = await Promise.all([game.get(), prev.get()]);
    if (now.exists) {
      this.found = parse(now.data());
      // A game this build cannot read (saved by a newer one, or damaged) is left strictly alone.
      if (!this.found) { this.set('off'); return; }
    } else {
      const legacy = await old.get();
      this.found = legacy.exists ? parse(legacy.data()) : null;
      if (this.found) this.found.id = '';
    }
    this.previous = before.exists ? parse(before.data()) : null;
    this.checkedAt = Date.now();
    this.game = game;
    this.prev = prev;
    this.old = old;
  }

  /** True once the account has answered (or there is none), false if `ms` pass first. */
  answered(ms: number): Promise<boolean> {
    return Promise.race([this.ready.then(() => true), later(ms, false)]);
  }

  /** Runs `fn` when the account has answered, however long that takes. */
  whenAnswered(fn: () => void) {
    void this.ready.then(fn);
  }

  /**
   * Called once, after the account has answered, with the game this device would play.
   * Returns the account's game when that is the one to play instead. Otherwise starts mirroring
   * `local`, or, when both are real and different games, goes to 'conflict' for the player to pick.
   * `live`: the local game is already being played, so it is only swapped out if it is untouched.
   */
  settle(local: SaveData, live = false): SaveData | null {
    if (this.settled || !this.game) return null;
    this.settled = true;
    const found = this.found;
    this.found = null;
    const verdict = judge(local, found);
    if (found && verdict === 'remote' && (!live || isBlank(local))) {
      if (!found.id) found.id = newGameId();
      this.pushedTime = playTime(found);
      this.pushedCash = found.cash;
      this.set('on');
      return found;
    }
    if (found && verdict !== 'local') {
      this.remote = found;
      this.set('conflict');
      return null;
    }
    this.set('on');
    return null;
  }

  /**
   * Called with the live game whenever it is saved locally. `urgent`: a moment worth not losing
   * (a purchase), uploaded within seconds. `now`: the page is going away, upload at once.
   */
  offer(save: SaveData, urgent = false, now = false) {
    if (!this.game || this.state !== 'on') return;
    if (isBlank(save)) return; // an untouched game holds nothing, and must never replace one that does
    if (urgent) this.hurry = true;
    if (this.writing) { if (now) this.waiting = save; return; }
    const time = Date.now();
    if (!now && time - this.lastPush < (this.hurry ? FAST : SLOW)) return;
    if (playTime(save) === this.pushedTime && save.cash === this.pushedCash) { this.hurry = false; return; } // nothing new
    this.lastPush = time;
    this.hurry = false;
    void this.push(save);
  }

  private async push(save: SaveData): Promise<void> {
    const game = this.game;
    if (!game) return;
    this.writing = true;
    try {
      // Another device, another tab or an older copy of the page may have saved since the last
      // look. A different game, or a later moment of this one, is never written over.
      if (Date.now() - this.checkedAt > TRUST) {
        const snap = await game.get();
        if (snap.exists) {
          const doc = snap.data();
          if (String(doc?.id ?? '') !== save.id || Number(doc?.playTime) > playTime(save) + LEAD) {
            const theirs = parse(doc);
            if (!theirs) { this.game = null; this.set('off'); return; }
            if (!isBlank(theirs)) { this.remote = theirs; this.set('conflict'); return; }
          }
        }
        this.checkedAt = Date.now();
      }
      await this.write(save);
    } catch (err) {
      this.fail(err);
    } finally {
      this.writing = false;
    }
    const next = this.waiting;
    this.waiting = null;
    if (next) this.offer(next, false, true);
  }

  private async write(save: SaveData): Promise<void> {
    if (!this.game) return;
    // `save` is the live game and keeps changing while the upload is under way.
    const time = playTime(save);
    const cash = save.cash;
    await this.game.set(body(save));
    this.pushedTime = time;
    this.pushedCash = cash;
    this.savedAt = Date.now();
    this.failing = false;
    this.onChange?.();
  }

  private fail(err: unknown) {
    // A viewer without write access gets the same refusal on every attempt: stop for this visit.
    if (FINAL.has(String((err as { code?: string })?.code))) { this.game = null; this.set('off'); return; }
    if (!this.failing) { this.failing = true; this.onChange?.(); }
  }

  /** Copies the account's game into "previous", unless it holds nothing or is an earlier moment of `next`. */
  private async stash(next: SaveData | null): Promise<void> {
    if (!this.game || !this.prev) return;
    const snap = await this.game.get();
    let doc = snap.exists ? snap.data() : undefined;
    if (!doc && this.old) {
      const legacy = await this.old.get(); // an account not yet carried over from an older build
      doc = legacy.exists ? legacy.data() : undefined;
    }
    const theirs = parse(doc);
    if (!doc || !theirs || isBlank(theirs)) return;
    if (next && theirs.id === next.id && playTime(theirs) <= playTime(next) + LEAD) return;
    await this.prev.set({ ...doc, replacedAt: Date.now() });
    this.previous = theirs;
  }

  /**
   * Makes `save` the account's game on the player's say-so (they kept this device's game, or
   * restored a recovery code). What it replaces is kept as the previous game. False if it failed.
   */
  async replace(save: SaveData): Promise<boolean> {
    if (!this.game || this.state === 'off' || this.state === 'connecting') return false;
    const work = async () => {
      await this.stash(save);
      await this.write(save);
      this.checkedAt = Date.now();
      this.lastPush = Date.now();
      this.remote = null;
      this.set('on');
      return true;
    };
    return Promise.race([work().catch((err) => { this.fail(err); return false; }), later(8000, false)]);
  }

  /** Keeps `save` (the game being left behind on this device) as the previous game. */
  async setAside(save: SaveData): Promise<void> {
    const prev = this.prev;
    if (!prev || isBlank(save)) return;
    await Promise.race([prev.set({ ...body(save), replacedAt: Date.now() }).catch(() => { /* the switch still happens */ }), later(5000, undefined)]);
  }

  /**
   * Swaps the previous game back in as the account's game; `current` becomes the previous one.
   * Returns the game to load, or null if it could not be done. Nothing more is uploaded after
   * this: the page is expected to restart.
   */
  async bringBack(current: SaveData): Promise<SaveData | null> {
    const game = this.game;
    const prev = this.prev;
    const back = this.previous;
    if (!game || !prev || !back) return null;
    if (!back.id) back.id = newGameId();
    this.game = null;
    const work = async () => {
      await game.set(body(back));
      if (isBlank(current)) await prev.delete();
      else await prev.set({ ...body(current), replacedAt: Date.now() });
      return back;
    };
    const done = await Promise.race([work().catch(() => null), later(8000, null)]);
    if (!done) this.game = game;
    return done;
  }

  /**
   * "Start over": the account's game is put aside as the previous game and its place is left
   * empty, so the old game does not come straight back. Nothing more is uploaded after this.
   */
  async clear(): Promise<void> {
    const game = this.game;
    const old = this.old;
    if (!game) return;
    const work = async () => {
      await this.stash(null);
      await game.delete();
      await old?.delete();
    };
    await Promise.race([work().catch(() => { /* the local reset still happens */ }), later(8000, undefined)]);
    this.game = null;
    this.remote = null;
  }
}
