import { BUSINESSES } from '../config/businesses';
import { ECON } from '../config/economy';
import type { WeatherKind } from '../config/types';

// ---- tiny event bus -------------------------------------------------------

type Handler = (payload?: any) => void;
const handlers = new Map<string, Handler[]>();

export const bus = {
  on(evt: string, fn: Handler) {
    const list = handlers.get(evt) ?? [];
    list.push(fn);
    handlers.set(evt, list);
  },
  emit(evt: string, payload?: any) {
    const list = handlers.get(evt);
    if (list) for (const fn of list) fn(payload);
  },
};

// ---- save data ------------------------------------------------------------

export const SAVE_VERSION = 2;
export const SAVE_KEY = 'empire-street-save';

export interface MissionState {
  id: number;
  type: string;
  site: string;
  target: number;
  progress: number;
  reward: number;
  xp: number;
  text: string;
}

export interface SiteSave {
  /** Latest queue size for other players viewing the map. */
  waiting?: number;
  owned: boolean;
  unlocked: Record<string, boolean>;
  paid: Record<string, number>;
  upgrades: Record<string, number>;
  staff: Record<string, { lvl: number; xp: number }>;
  rating: number;
  /** Index into STYLES. */
  style: number;
  cashPiles: Record<string, number>;
  stock: Record<string, number>;
  accrued: number;
  /** Paying members, for a business people can join. */
  members?: number;
  stats: { revenue: number; costs: number; served: number; angry: number; wasted: number; dayRevenue: number; dayCosts: number; lastDayProfit: number };
}

export interface DailyTask {
  type: string;
  target: number;
  progress: number;
  reward: number;
  claimed: boolean;
  text: string;
  /** Weekly tasks only: this task's share of the going weekly reward (see weeklyReward). */
  mult?: number;
}

export interface SaveData {
  v: number;
  /**
   * Names this particular game. A new game gets a new one, and it never changes after that.
   * It is how two saves are told apart as the same game at different moments, or two
   * different games. Empty only on a save read from a build that did not have it yet.
   */
  id: string;
  cash: number;
  lifetime: number;
  xp: number;
  level: number;
  playerUp: Record<string, number>;
  sites: Record<string, SiteSave>;
  /** The player's home: the pieces built, and what has been paid into pads not yet finished. */
  home: { built: Record<string, boolean>; paid: Record<string, number> };
  missions: { active: MissionState[]; done: number; nextId: number };
  flags: Record<string, boolean>;
  picnic?: 'packed' | 'served';
  railway?: import('../config/railway').RailwayState; // Solo business. Rooms keep their own ledger.
  railwayPaid?: number;
  glassPaid?: number;
  glassworks?: import('../config/glassworks').GlassState;
  /** Achievement id -> earned. */
  achievements: Record<string, boolean>;
  /** Real-calendar challenges: `date` is the local day they were rolled for. */
  daily: { date: string; tasks: DailyTask[]; streak: number; lastFull: string };
  /** Challenges that run Monday to Sunday: `week` is the local date of the Monday they were rolled for. */
  /** `chest` is the bonus that was paid for finishing the week, once it has been. */
  weekly: { week: string; tasks: DailyTask[]; chest: number; lastFull: string };
  /** Supply contract id -> signed. */
  contracts: Record<string, boolean>;
  /** Branches opened per business id. */
  branches: Record<string, number>;
  /** Districts that have a regional manager. */
  regional: Record<string, boolean>;
  /** Reputation points per district. A district missing here has not been counted yet. */
  reputation: Record<string, number>;
  /**
   * Going public. `listings` made so far, `shares` held (each adds to all income), and `earned`:
   * money made before the last listing (`lifetime` counts only since then). `fresh` is set by a
   * listing so the restarted game can celebrate it once.
   */
  prestige: { listings: number; shares: number; earned: number; fresh: boolean };
  stats: {
    served: number; collected: number; carried: number; cleaned: number; vip: number; playTime: number; upgrades: number;
    deliveries: number; events: number; critics: number; dailies: number;
    /** Cars washed, breakers reset by hand, and weeks in which every weekly challenge was finished. */
    washes: number; breakers: number; weeks: number;
    /** Cars filled up at a pump. */
    fills: number;
    films: number;
    /** Hotel guests who have stayed. */
    guests: number;
    /** Jammed machines fixed, by the player or a mechanic, and express couriers sent off in time. */
    repairs: number; express: number;
    /** Shoppers who have dropped in at a leased shop unit. */
    visits: number;
    /** Planes that have left with passengers on board, and the passengers they carried. */
    flights: number; passengers: number;
    /** Items the player has tipped into a waste bin. */
    binned: number;
    /** Goes the player has had on the arcade's claw machine. */
    claws: number;
  };
  /** Plush toys won on the claw machine, counted per kind (see PLUSHIES). */
  plushies: number[];
  /** `quality`: 'auto' lets the renderer trade sharpness for speed by itself; 'low' and 'high' fix it. */
  settings: { bikeSpeed: number; vehicleSpeed: number; music: boolean; sfx: boolean; haptics: boolean; view: 'chase' | 'right' | 'left' | 'straight'; zoom: number; quality: 'auto' | 'low' | 'high'; /** Cars by touch: a steering wheel and pedals, four arrows, or a drag of the thumb. */ drive: 'wheel' | 'arrows' | 'stick' };
  day: number;
  clock: number;
  /** What the sky is doing, and how many seconds of it are left. Stays sunny until Commercial Street opens. */
  weather: { kind: WeatherKind; t: number };
  pos: { x: number; z: number };
  lastSeen: number;
}

function freshSite(owned: boolean): SiteSave {
  return {
    owned, unlocked: {}, paid: {}, upgrades: {}, staff: {}, rating: ECON.rating.start, style: 0,
    cashPiles: {}, stock: {}, accrued: 0,
    stats: { revenue: 0, costs: 0, served: 0, angry: 0, wasted: 0, dayRevenue: 0, dayCosts: 0, lastDayProfit: 0 },
  };
}

export function newGameId(): string {
  let id = '';
  for (let i = 0; i < 12; i++) id += 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)];
  return id;
}

/** Everything earned in this game, before and since the last listing. */
export function totalEarned(save: SaveData): number {
  return save.lifetime + (save.prestige?.earned ?? 0);
}

export function freshSave(): SaveData {
  const sites: Record<string, SiteSave> = {};
  for (const b of BUSINESSES) sites[b.id] = freshSite(!b.buy);
  return {
    v: SAVE_VERSION,
    id: newGameId(),
    cash: ECON.startCash,
    lifetime: 0,
    xp: 0,
    level: 1,
    playerUp: {},
    sites,
    missions: { active: [], done: 0, nextId: 1 },
    home: { built: {}, paid: {} },
    flags: {},
    achievements: {},
    daily: { date: '', tasks: [], streak: 0, lastFull: '' },
    weekly: { week: '', tasks: [], chest: 0, lastFull: '' },
    contracts: {},
    branches: {},
    regional: {},
    reputation: {},
    prestige: { listings: 0, shares: 0, earned: 0, fresh: false },
    stats: {
      served: 0, collected: 0, carried: 0, cleaned: 0, vip: 0, playTime: 0, upgrades: 0, deliveries: 0, events: 0, critics: 0, dailies: 0,
      washes: 0, breakers: 0, weeks: 0, fills: 0, films: 0, guests: 0, repairs: 0, express: 0, visits: 0, flights: 0, passengers: 0, binned: 0, claws: 0,
    },
    plushies: [0, 0, 0, 0, 0, 0, 0, 0],
    settings: { bikeSpeed: 80, vehicleSpeed: 100, music: true, sfx: true, haptics: true, view: 'right', zoom: 1.28, quality: 'auto', drive: 'wheel' },
    day: 1,
    clock: ECON.day.startAt,
    weather: { kind: 'sunny', t: 0 },
    pos: { x: 8, z: 1.6 },
    lastSeen: Date.now(),
  };
}

/** Migrations run in order: MIGRATIONS[n] upgrades a save from version n to n + 1. */
const MIGRATIONS: Record<number, (data: any) => any> = {
  // v2 added two businesses, achievements, daily challenges and shop styles. Every new
  // field has a default, so the save only needs passing through.
  1: (d) => d,
};

function fillDefaults(target: any, defaults: any): any {
  if (typeof defaults !== 'object' || defaults === null || Array.isArray(defaults)) return target ?? defaults;
  const out = typeof target === 'object' && target !== null ? target : {};
  for (const key of Object.keys(defaults)) out[key] = fillDefaults(out[key], defaults[key]);
  return out;
}

export function migrate(raw: any): SaveData {
  let data = raw;
  let v = typeof data?.v === 'number' ? data.v : 0;
  if (v < 1 || v > SAVE_VERSION) return freshSave();
  while (v < SAVE_VERSION) {
    const step = MIGRATIONS[v];
    if (!step) return freshSave();
    data = step(data);
    v++;
    data.v = v;
  }
  // An earlier build had a plain on/off "angled camera" switch: off meant the straight view.
  if (data.settings && data.settings.angled === false && !data.settings.view) data.settings.view = 'straight';
  if (data.settings) delete data.settings.angled;
  // New businesses and fields added by later builds get their defaults.
  const save: SaveData = fillDefaults(data, freshSave());
  for (const key of ['bikeSpeed','vehicleSpeed'] as const) {
    if (![60,80,100].includes(save.settings[key])) save.settings[key]=key==='bikeSpeed'?80:100;
  }
  // A game from before districts had a reputation starts with a point for every customer served there.
  for (const def of BUSINESSES) {
    const district = def.district ?? 'neighborhood';
    if (save.reputation[district] !== undefined) continue;
    save.reputation[district] = BUSINESSES
      .filter((b) => (b.district ?? 'neighborhood') === district)
      .reduce((n, b) => n + (save.sites[b.id]?.stats.served ?? 0), 0);
  }
  return save;
}

function storage(): Storage | null {
  try { return window.localStorage; } catch { return null; }
}

/** A second copy, refreshed about once a minute, in case the main one is lost or damaged. */
const BACKUP_KEY = SAVE_KEY + '-backup';
const BACKUP_EVERY = 60_000;
let backupAt = 0;

function readKey(key: string): SaveData | null {
  try {
    const text = storage()?.getItem(key);
    if (!text) return null;
    const data = JSON.parse(text);
    if (typeof data?.v !== 'number' || data.v < 1 || data.v > SAVE_VERSION) return null;
    return migrate(data);
  } catch {
    return null;
  }
}

/** The game kept on this device, or null when it holds none (first visit, or its data was cleared). */
export function loadStored(): SaveData | null {
  return readKey(SAVE_KEY) ?? readKey(BACKUP_KEY);
}

export function loadSave(): SaveData {
  return loadStored() ?? freshSave();
}

/** True for a game in which nothing has been done yet, so nothing is lost by replacing it. */
export function isBlank(save: SaveData): boolean {
  if (save.glassworks?.revision || save.railway?.revision || save.picnic || save.lifetime > 0 || save.prestige.listings > 0 || save.level > 1 || save.cash !== ECON.startCash || save.stats.upgrades > 0) return false;
  for (const site of Object.values(save.sites)) {
    if (Object.values(site.unlocked).some(Boolean)) return false;
  }
  return true;
}

/**
 * Returns false when the browser has no storage to write to, or refuses the write.
 * `touch: false` keeps the save's own "last seen" time, for a save brought in from elsewhere.
 */
export function writeSave(data: SaveData, touch = true): boolean {
  if (touch) data.lastSeen = Date.now();
  try {
    const store = storage();
    if (!store) return false;
    const text = JSON.stringify(data);
    store.setItem(SAVE_KEY, text);
    const now = Date.now();
    if (now - backupAt > BACKUP_EVERY) {
      backupAt = now;
      try { store.setItem(BACKUP_KEY, text); } catch { /* the main copy is what matters */ }
    }
    return true;
  } catch {
    return false; // storage full or blocked
  }
}

export function clearSave(): void {
  try { storage()?.removeItem(SAVE_KEY); storage()?.removeItem(BACKUP_KEY); } catch { /* ignore */ }
}

/** Asks the browser not to evict this site's data when the device runs short of space. */
export function keepStorage(): void {
  try { void navigator.storage?.persist?.().catch(() => { /* a refusal changes nothing */ }); } catch { /* not supported */ }
}
