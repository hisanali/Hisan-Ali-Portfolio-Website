import { BUSINESSES } from '../config/businesses';
import { ECON } from '../config/economy';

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
  stats: { revenue: number; costs: number; served: number; angry: number; wasted: number; dayRevenue: number; dayCosts: number; lastDayProfit: number };
}

export interface DailyTask {
  type: string;
  target: number;
  progress: number;
  reward: number;
  claimed: boolean;
  text: string;
}

export interface SaveData {
  v: number;
  cash: number;
  lifetime: number;
  xp: number;
  level: number;
  playerUp: Record<string, number>;
  sites: Record<string, SiteSave>;
  missions: { active: MissionState[]; done: number; nextId: number };
  flags: Record<string, boolean>;
  /** Achievement id -> earned. */
  achievements: Record<string, boolean>;
  /** Real-calendar challenges: `date` is the local day they were rolled for. */
  daily: { date: string; tasks: DailyTask[]; streak: number; lastFull: string };
  stats: {
    served: number; collected: number; carried: number; cleaned: number; vip: number; playTime: number; upgrades: number;
    deliveries: number; events: number; critics: number; dailies: number;
  };
  settings: { music: boolean; sfx: boolean; haptics: boolean };
  day: number;
  clock: number;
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

export function freshSave(): SaveData {
  const sites: Record<string, SiteSave> = {};
  for (const b of BUSINESSES) sites[b.id] = freshSite(!b.buy);
  return {
    v: SAVE_VERSION,
    cash: ECON.startCash,
    lifetime: 0,
    xp: 0,
    level: 1,
    playerUp: {},
    sites,
    missions: { active: [], done: 0, nextId: 1 },
    flags: {},
    achievements: {},
    daily: { date: '', tasks: [], streak: 0, lastFull: '' },
    stats: { served: 0, collected: 0, carried: 0, cleaned: 0, vip: 0, playTime: 0, upgrades: 0, deliveries: 0, events: 0, critics: 0, dailies: 0 },
    settings: { music: true, sfx: true, haptics: true },
    day: 1,
    clock: ECON.day.startAt,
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
  // New businesses and fields added by later builds get their defaults.
  return fillDefaults(data, freshSave());
}

function storage(): Storage | null {
  try { return window.localStorage; } catch { return null; }
}

export function loadSave(): SaveData {
  try {
    const text = storage()?.getItem(SAVE_KEY);
    if (!text) return freshSave();
    return migrate(JSON.parse(text));
  } catch {
    return freshSave();
  }
}

export function writeSave(data: SaveData): void {
  data.lastSeen = Date.now();
  try { storage()?.setItem(SAVE_KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ }
}

export function clearSave(): void {
  try { storage()?.removeItem(SAVE_KEY); } catch { /* ignore */ }
}
