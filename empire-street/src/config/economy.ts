// Every balancing number lives here. Tune the game by editing this file only.

export const ECON = {
  startCash: 50,

  player: {
    baseSpeed: 4.3,
    /** Extra speed approached asymptotically by upgrades. */
    speedBonusMax: 2.6,
    speedFalloff: 0.84,
    baseCarry: 4,
    transferInterval: 0.085,
  },

  /** Seconds a pad takes to drain its full price when the player can afford it. */
  padFillSeconds: 1.1,

  day: {
    length: 240, // seconds per in-game day
    startAt: 0.3,
    rush: [[0.45, 0.56], [0.72, 0.83]] as [number, number][],
    rushTraffic: 1.6,
  },

  /**
   * Opening hours: each kind of business has its own busy and quiet times of day, on top of the
   * lunch and evening rushes. `night` runs from dusk past midnight to dawn (it wraps), `morning`
   * is the commute. A business not listed in `kinds` keeps the same trade all day.
   */
  hours: {
    night: [0.9, 0.22] as [number, number],
    morning: [0.24, 0.4] as [number, number],
    profiles: {
      /** Food that people want late: a late-night rush. */
      late: { night: 1.45, morning: 1, day: 1 },
      /** Breakfast places: a morning rush, and quiet after dark. */
      early: { night: 0.7, morning: 1.4, day: 1 },
      /** Shops: busy by day, quiet at night. */
      retail: { night: 0.65, morning: 1, day: 1.1 },
    },
    kinds: {
      burger: 'late', pizza: 'late', petrol: 'late',
      coffee: 'early', bakery: 'early',
      supermarket: 'retail', fashion: 'retail', electronics: 'retail', furniture: 'retail', mall: 'retail',
    } as Record<string, 'late' | 'early' | 'retail'>,
  },

  customers: {
    /** Seconds a hotel room stands empty between guests: the walk from reception and the clean. */
    roomTurnaround: 14,
    /** Seconds a shop unit stands empty between shoppers: the walk over from the checkout. */
    unitWalk: 4,
    walkSpeed: 2.5,
    /** Seconds a customer at the front of a queue waits with no progress. */
    patience: 55,
    eatSeconds: [6, 10] as [number, number],
    dineInChance: 0.75,
    tipShare: [0.25, 0.5] as [number, number],
    bulkChance: 0.07,
    bulkSize: [4, 6] as [number, number],
    vipChance: 0.05,
    vipSize: [5, 8] as [number, number],
    vipPayMult: 2.5,
    /** Seconds to hand over one item / to take payment. */
    handTime: 0.38,
    payTime: 0.55,
    shelfTakeTime: 0.45,
    shelfWait: 7,
  },

  rating: {
    start: 3.6,
    happyGain: 0.022,
    slowLoss: 0.03,
    noSeatLoss: 0.02,
    angryLoss: 0.14,
    /** traffic multiplier = base + perStar * rating */
    trafficBase: 0.55,
    trafficPerStar: 0.11,
  },

  staff: {
    baseSpeed: 2.9,
    baseCarry: 3,
    /** Train cost = wage * trainCostMult * growth^level */
    trainCostMult: 14,
    trainGrowth: 1.7,
    speedPerLevel: 0.07,
    workPerLevel: 0.1,
    wagePerLevel: 0.22,
    /** XP per completed task, and XP needed per experience rank. */
    xpPerTask: 1,
    xpRank: 40,
    efficiencyPerRank: 0.03,
    maxRank: 10,
  },

  costs: {
    /** Share of each sale that may be withheld to settle accrued wages and rent. */
    settleShare: 0.5,
    /** Accrued costs never exceed this many days of wages + rent. */
    accrualCapDays: 0.5,
  },

  /**
   * Branches: copies of a managed business opened in other towns. Each pays `share` of what the
   * original is estimated to earn, all the time. The first costs `ofManager` times the price of
   * that business's manager, and each one after costs `growth` times the last.
   */
  franchise: { max: 5, share: 0.5, ofManager: 0.5, growth: 2 },
  automation: {
    /** Managed businesses earn this share of their estimated live profit while you are away. */
    awayEfficiency: 0.6,
    offlineEfficiency: 0.45,
    /** The same two shares for a business whose district has a regional manager. */
    regionalAway: 0.9,
    regionalOffline: 0.7,
    /** A managed gym nobody is watching fills this share of its free member places each morning. */
    memberDrift: 0.2,
    /** Members who leave each morning while the rating is below `memberRating`. */
    memberChurn: 0.1,
    memberRating: 3,
    /**
     * A shop without a manager, but with staff at its tills, keeps serving while the player is
     * elsewhere at this share of its estimated profit. The takings wait in the till, up to
     * `unattendedCap` seconds of them, for the player to come back and collect.
     */
    unattended: 0.3,
    unattendedCap: 900,
    offlineCapHours: 3,
    offlineMinSeconds: 60,
  },

  /**
   * Reputation is earned per district: a point for every customer served there, more for a VIP,
   * and a trickle from managed businesses the player is not standing in. Each tier reached
   * raises prices across the district and brings more VIPs. A tier, once reached, is kept.
   */
  /** Machines that jam (see `jamEvery`): how long one stands idle, on average, for the estimates. */
  jam: {
    /** Seconds the player stands at a jammed machine to fix it. */
    fixSeconds: 1.2,
    /** A mechanic's walk and fix. */
    mechanicDowntime: 9,
    /** Nobody to fix it: the time it waits for the player to come by. */
    unattendedDowntime: 45,
  },
  /** Share of express orders that are expected to leave in time, for the estimates. */
  expressOnTime: 0.75,

  reputation: {
    tiers: [
      { name: 'Local', points: 0, price: 1, vip: 1 },
      { name: 'Well Known', points: 150, price: 1.03, vip: 1.25 },
      { name: 'Popular', points: 600, price: 1.06, vip: 1.5 },
      { name: 'Famous', points: 2000, price: 1.1, vip: 2 },
      { name: 'Legendary', points: 6000, price: 1.15, vip: 2.5 },
    ],
    perSale: 1,
    perVip: 3,
    /** Lost when a customer storms out. It never costs a tier. */
    perAngry: 2,
    /** Earned each game day by a managed business nobody is watching; more with a regional manager. */
    managedPerDay: 8,
    regionalPerDay: 12,
    /** While the game is closed, managed businesses earn this share of that. */
    offlineShare: 0.5,
  },

  xp: {
    perItem: 1,
    base: 24,
    growth: 1.36,
    levelCashBonus: 0.01, // +1% income per player level
  },

  upgrades: {
    price: (l: number) => 1 + 0.12 * l,
    prodTime: (l: number) => 1 / (1 + 0.16 * l),
    prodCap: (l: number) => 2 * l,
    traffic: (l: number) => 1 + 0.12 * l,
    checkout: (l: number) => 1 / (1 + 0.18 * l),
    staff: (l: number) => 1 + 0.07 * l,
    tips: (l: number) => 1 + 0.2 * l,
    fresh: (l: number) => 1 + 0.2 * l,
  },

  events: {
    /** Player level at which street events start. */
    minLevel: 4,
    /** Seconds of play between events. */
    gap: [150, 240] as [number, number],
    festival: { seconds: 45, traffic: 1.8 },
    payday: { seconds: 35, price: 1.5 },
    critic: { seconds: 60, ratingGain: 0.4, ratingLoss: 0.3, rewardSeconds: 45 },
    /**
     * Machines stop and tills crawl until the breaker is reset. A manager gets to it after
     * `managed` seconds; resetting it yourself takes `fixSeconds` at the box and pays a bonus.
     */
    powercut: { seconds: 40, managed: 18, checkout: 0.4, fixSeconds: 1.1, rewardSeconds: 25 },
  },

  daily: {
    tasks: 3,
    /** Reward per task: the largest of these three. */
    minReward: 60,
    lifetimeShare: 0.015,
    profitSeconds: 150,
    /** Extra reward per day of streak, up to maxStreak days. */
    streakBonus: 0.1,
    maxStreak: 10,
  },

  weekly: {
    tasks: 3,
    /** Reward per task: the largest of these three. */
    minReward: 500,
    lifetimeShare: 0.03,
    profitSeconds: 480,
    /** Extra paid on top when the whole week is finished, as a share of the three rewards together. */
    chest: 0.5,
  },

  /**
   * Going public, at the Stock Exchange in the Financial District. The player sells every
   * business to a listed company and starts again on Maple Street, holding shares in it. Each
   * share adds `perShare` to all income, for good. A listing issues
   * floor(sqrt(earned since the last listing / shareUnit)) shares, and needs at least
   * `minEarned` earned since the last one (what opens the Financial District).
   */
  ipo: { minEarned: 3_000_000_000_000, shareUnit: 1_000_000_000, perShare: 0.01 },

  missions: {
    slots: 3,
    /** Reward is roughly this many seconds of current income. */
    rewardSeconds: 35,
    minReward: 30,
  },

  ranks: [
    { title: 'Street Vendor', at: 0 },
    { title: 'Small Shop Owner', at: 1_500 },
    { title: 'Restaurant Owner', at: 20_000 },
    { title: 'Multi-Business Entrepreneur', at: 120_000 },
    { title: 'Franchise Owner', at: 1_000_000 },
    { title: 'City Business Tycoon', at: 15_000_000 },
    { title: 'Global Business Empire', at: 400_000_000 },
  ],
};

export function upgradeCost(base: number, growth: number, level: number): number {
  return Math.round(base * Math.pow(growth, level));
}

export function xpForLevel(level: number): number {
  return Math.round(ECON.xp.base * Math.pow(ECON.xp.growth, level - 1));
}

export function playerSpeed(level: number): number {
  const p = ECON.player;
  return p.baseSpeed + p.speedBonusMax * (1 - Math.pow(p.speedFalloff, level));
}

export function playerCarry(level: number): number {
  return ECON.player.baseCarry + level;
}

export function rankFor(lifetime: number): { title: string; index: number; next?: { title: string; at: number } } {
  let index = 0;
  for (let i = 0; i < ECON.ranks.length; i++) if (lifetime >= ECON.ranks[i].at) index = i;
  return { title: ECON.ranks[index].title, index, next: ECON.ranks[index + 1] };
}

export function formatCash(n: number): string {
  const v = Math.floor(n);
  if (v < 10_000) return '$' + v.toLocaleString('en-US');
  const units = ['K', 'M', 'B', 'T', 'Qa', 'Qi'];
  let x = v;
  let u = -1;
  while (x >= 1000 && u < units.length - 1) { x /= 1000; u++; }
  return '$' + (x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2)) + units[u];
}

/** Shares a listing would issue for money earned since the last one. */
export function ipoShares(earned: number): number {
  return Math.floor(Math.sqrt(Math.max(0, earned) / ECON.ipo.shareUnit));
}

/** The income multiplier that a number of shares held is worth. */
export function shareMult(shares: number): number {
  return 1 + shares * ECON.ipo.perShare;
}

/** Which reputation tier a number of points has reached: 0 = Local ... 4 = Legendary. */
export function tierIndex(points: number): number {
  const tiers = ECON.reputation.tiers;
  let i = 0;
  while (i + 1 < tiers.length && points >= tiers[i + 1].points) i++;
  return i;
}
