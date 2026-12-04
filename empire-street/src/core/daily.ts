import { ECON } from '../config/economy';
import { DAILY_TEMPLATES, WEEKLY_FLAT, WEEKLY_TEMPLATES } from '../config/meta';
import type { DailyTask, SaveData } from './state';

// Daily challenges follow the real calendar: three tasks are rolled the first time the
// game is opened on a new local day, and finishing all three extends the streak.

export function localDate(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function dayBefore(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return localDate(new Date(y, m - 1, d - 1));
}

/** Small seeded generator so a given day always offers the same kinds of task. */
function seeded(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function streakMult(save: SaveData): number {
  return 1 + ECON.daily.streakBonus * Math.min(save.daily.streak, ECON.daily.maxStreak);
}

/** Rolls today's tasks if the calendar day changed. Returns true when new tasks were rolled. */
export function rollDaily(save: SaveData, incomeRate: number, date = localDate()): boolean {
  const daily = save.daily;
  if (daily.date === date && daily.tasks.length > 0) return false;
  // A streak survives only if every task was finished yesterday (or already today).
  if (daily.lastFull !== date && daily.lastFull !== dayBefore(date)) daily.streak = 0;
  const rng = seeded(date);
  const pool = DAILY_TEMPLATES.filter((t) => !t.when || t.when(save));
  const scale = 1 + Math.min(3, (save.level - 1) / 6);
  const reward = Math.max(ECON.daily.minReward, Math.round(save.lifetime * ECON.daily.lifetimeShare), Math.round(incomeRate * ECON.daily.profitSeconds));
  const tasks: DailyTask[] = [];
  while (tasks.length < ECON.daily.tasks && pool.length > 0) {
    const t = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    let target = Math.max(1, Math.round(t.base * scale));
    if (t.money) target = Math.max(t.base, Math.round((reward * 2.5) / 10) * 10);
    tasks.push({ type: t.type, target, progress: 0, reward: Math.round(reward * (0.85 + rng() * 0.4)), claimed: false, text: t.text(target) });
  }
  daily.date = date;
  daily.tasks = tasks;
  return true;
}

/** Returns true if a task just became claimable. */
export function trackDaily(save: SaveData, type: string, n: number): boolean {
  let completed = false;
  for (const t of save.daily.tasks) {
    if (t.type !== type || t.progress >= t.target) continue;
    t.progress = Math.min(t.target, t.progress + n);
    if (t.progress >= t.target) completed = true;
  }
  return completed;
}

/**
 * Marks a task claimed and returns the payout (0 if it cannot be claimed). `fullHouse` is
 * true when this claim finished the whole day and extended the streak.
 */
export function claimDaily(save: SaveData, index: number): { amount: number; fullHouse: boolean } {
  const daily = save.daily;
  const t = daily.tasks[index];
  if (!t || t.claimed || t.progress < t.target) return { amount: 0, fullHouse: false };
  t.claimed = true;
  save.stats.dailies++;
  const amount = Math.round(t.reward * streakMult(save));
  let fullHouse = false;
  if (daily.tasks.every((x) => x.claimed) && daily.lastFull !== daily.date) {
    daily.lastFull = daily.date;
    daily.streak++;
    fullHouse = true;
  }
  return { amount, fullHouse };
}

// ---- weekly challenges ------------------------------------------------------
// Three bigger jobs that run from Monday to Sunday, with a chest on top for finishing all three.

/** The local date of the Monday that starts the week `date` falls in. */
export function weekOf(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const day = new Date(y, m - 1, d);
  return localDate(new Date(y, m - 1, d - ((day.getDay() + 6) % 7)));
}

/** Days left in the week including today: 7 on a Monday, 1 on a Sunday. */
export function weekDaysLeft(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return 7 - ((new Date(y, m - 1, d).getDay() + 6) % 7);
}

function weeklyBase(save: SaveData, incomeRate: number): number {
  const cfg = ECON.weekly;
  return Math.max(cfg.minReward, Math.round(save.lifetime * cfg.lifetimeShare), Math.round(incomeRate * cfg.profitSeconds));
}

/**
 * What a weekly task pays if it is claimed now. A business can grow a great deal between
 * Monday and Sunday, so the reward follows it: never less than when the week was rolled.
 */
export function weeklyReward(save: SaveData, incomeRate: number, t: DailyTask): number {
  if (t.claimed) return t.reward;
  return Math.max(t.reward, Math.round(weeklyBase(save, incomeRate) * (t.mult ?? 1)));
}

/** The bonus for finishing the whole week: what was paid if it has been, else what it stands at. */
export function weeklyChest(save: SaveData, incomeRate: number): number {
  const weekly = save.weekly;
  if (weekly.lastFull === weekly.week) return weekly.chest;
  return Math.round(weekly.tasks.reduce((a, t) => a + weeklyReward(save, incomeRate, t), 0) * ECON.weekly.chest);
}

/** Rolls this week's tasks if a new week has started. Returns true when new tasks were rolled. */
export function rollWeekly(save: SaveData, incomeRate: number, date = localDate()): boolean {
  const weekly = save.weekly;
  const week = weekOf(date);
  if (weekly.week === week && weekly.tasks.length > 0) return false;
  const rng = seeded('week ' + week);
  const pool = WEEKLY_TEMPLATES.filter((t) => !t.when || t.when(save));
  const scale = 1 + Math.min(3, (save.level - 1) / 6);
  const reward = weeklyBase(save, incomeRate);
  const tasks: DailyTask[] = [];
  while (tasks.length < ECON.weekly.tasks && pool.length > 0) {
    const t = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    let target = Math.max(1, Math.round(t.base * (WEEKLY_FLAT.has(t.type) ? 1 : scale)));
    if (t.money) target = Math.max(t.base, Math.round((reward * 4) / 100) * 100);
    const mult = 0.85 + rng() * 0.4;
    tasks.push({ type: t.type, target, progress: 0, reward: Math.round(reward * mult), claimed: false, text: t.text(target), mult });
  }
  weekly.week = week;
  weekly.tasks = tasks;
  weekly.chest = 0;
  return true;
}

/** Returns true if a weekly task just became claimable. */
export function trackWeekly(save: SaveData, type: string, n: number): boolean {
  let completed = false;
  for (const t of save.weekly.tasks) {
    if (t.type !== type || t.progress >= t.target) continue;
    t.progress = Math.min(t.target, t.progress + n);
    if (t.progress >= t.target) completed = true;
  }
  return completed;
}

/**
 * Marks a weekly task claimed and returns the payout (0 if it cannot be claimed). `chest`
 * is the bonus paid on top when this claim finished the whole week, otherwise 0.
 */
export function claimWeekly(save: SaveData, incomeRate: number, index: number): { amount: number; chest: number } {
  const weekly = save.weekly;
  const t = weekly.tasks[index];
  if (!t || t.claimed || t.progress < t.target) return { amount: 0, chest: 0 };
  t.reward = weeklyReward(save, incomeRate, t); // what was paid stays on show
  t.claimed = true;
  let chest = 0;
  if (weekly.tasks.every((x) => x.claimed) && weekly.lastFull !== weekly.week) {
    chest = Math.round(weekly.tasks.reduce((a, x) => a + x.reward, 0) * ECON.weekly.chest);
    weekly.chest = chest;
    weekly.lastFull = weekly.week;
    save.stats.weeks++;
  }
  return { amount: t.reward, chest };
}
