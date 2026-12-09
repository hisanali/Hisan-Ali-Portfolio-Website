import { ECON } from '../config/economy';
import type { MissionState, SaveData } from './state';

// Renewable missions: three are always active; claiming one rolls a new one that is
// a little bigger than the last.

interface Template {
  type: string;
  base: number;
  text: (n: number) => string;
  /** Only offered once this returns true. */
  when?: (save: SaveData) => boolean;
  money?: boolean;
}

const has = (id: string) => (save: SaveData) => Object.values(save.sites).some((s) => s.unlocked[id]);

const TEMPLATES: Template[] = [
  { type: 'serve', base: 8, text: (n) => `Serve ${n} customers` },
  { type: 'sell', base: 14, text: (n) => `Sell ${n} products` },
  { type: 'earn', base: 120, text: (n) => `Collect $${n.toLocaleString('en-US')}`, money: true },
  { type: 'carry', base: 12, text: (n) => `Deliver ${n} items yourself` },
  { type: 'tips', base: 4, text: (n) => `Collect tips from ${n} tables`, when: (s) => has('table1')(s) || has('ptable1')(s) },
  { type: 'clean', base: 4, text: (n) => `Get ${n} tables cleaned`, when: (s) => has('table1')(s) || has('ptable1')(s) },
  { type: 'takeaway', base: 5, text: (n) => `Serve ${n} takeaway orders`, when: has('takeaway') },
  { type: 'drive', base: 4, text: (n) => `Serve ${n} drive-through cars`, when: has('drive') },
  { type: 'delivery', base: 4, text: (n) => `Hand over ${n} delivery orders`, when: has('hatch') },
  { type: 'wash', base: 4, text: (n) => `Wash ${n} cars`, when: (s) => !!s.sites.carwash?.owned },
  { type: 'vip', base: 2, text: (n) => `Serve ${n} VIP customers`, when: (s) => s.level >= 6 },
  { type: 'upgrade', base: 2, text: (n) => `Buy ${n} upgrades`, when: (s) => s.lifetime > 150 },
];

export function rollMission(save: SaveData, incomeRate: number): MissionState {
  const active = new Set(save.missions.active.map((m) => m.type));
  const pool = TEMPLATES.filter((t) => !active.has(t.type) && (!t.when || t.when(save)));
  const t = pool[Math.floor(Math.random() * pool.length)] ?? TEMPLATES[0];
  const growth = 1 + save.missions.done * 0.12;
  let target = Math.max(1, Math.round(t.base * Math.min(growth, t.money ? 1e9 : 6)));
  const reward = Math.max(ECON.missions.minReward, Math.round(incomeRate * ECON.missions.rewardSeconds * (0.8 + Math.random() * 0.5)));
  if (t.money) target = Math.max(t.base, Math.round((reward * 3) / 10) * 10);
  return {
    id: save.missions.nextId++, type: t.type, site: '', target, progress: 0, reward,
    xp: 4 + Math.min(20, Math.floor(save.missions.done / 2)), text: t.text(target),
  };
}

export function fillMissions(save: SaveData, incomeRate: number) {
  while (save.missions.active.length < ECON.missions.slots) save.missions.active.push(rollMission(save, incomeRate));
}

/** Returns true if any mission just became claimable. */
export function trackMission(save: SaveData, type: string, n: number): boolean {
  let completed = false;
  for (const m of save.missions.active) {
    if (m.type !== type || m.progress >= m.target) continue;
    m.progress = Math.min(m.target, m.progress + n);
    if (m.progress >= m.target) completed = true;
  }
  return completed;
}
