import { BUILD } from '../config/version';

// Is this the newest release? When the game runs as a claude.ai artifact, the artifact's
// database holds one shared document naming the latest release, written each time a new build
// is published. A page that has been left open, or that the app kept a copy of, can compare
// itself against it. Anywhere else there is nothing to ask and the answer stays 'unknown'.

export type ReleaseState = 'unknown' | 'checking' | 'current' | 'behind';

/** How long an answer stays good before opening Settings asks again. */
const FRESH = 30_000;
const TIMEOUT = 8_000;

export class ReleaseCheck {
  state: ReleaseState = 'unknown';
  /** Name of the newest release, when this build is behind it. */
  latest = '';
  onChange: (() => void) | null = null;

  private at = 0;
  private busy = false;

  /** Looks up the newest release. `force` skips the freshness window (the player pressed the button). */
  async check(force = false): Promise<void> {
    if (this.busy || (!force && this.at && Date.now() - this.at < FRESH)) return;
    this.busy = true;
    const before = this.state;
    if (force) this.set('checking');
    try {
      const found = await Promise.race([this.read(), new Promise<null>((done) => setTimeout(() => done(null), TIMEOUT))]);
      this.at = Date.now();
      // No answer (no store here, or it is out of reach): whatever was known before still stands.
      if (!found) this.set(before, true);
      else if (found.build > BUILD) { this.latest = found.version; this.set('behind', true); }
      else this.set('current', true);
    } catch {
      this.set(before, true);
    } finally {
      this.busy = false;
    }
  }

  private set(state: ReleaseState, always = false) {
    if (this.state === state && !always) return;
    this.state = state;
    this.onChange?.();
  }

  private async read(): Promise<{ build: number; version: string } | null> {
    const claude = (window as any).claude;
    if (typeof claude?.use !== 'function') return null;
    const db = await claude.use('db');
    if (!db) return null;
    const snap = await db.doc('meta/release').get();
    if (!snap.exists) return null;
    // The document is shared data: take a whole number and a plain version name, nothing else.
    const data = snap.data() as { build?: unknown; version?: unknown };
    const build = Number(data?.build);
    const version = String(data?.version ?? '');
    if (!Number.isInteger(build) || build < 1 || !/^\d[\d.]{0,11}$/.test(version)) return null;
    return { build, version };
  }
}
