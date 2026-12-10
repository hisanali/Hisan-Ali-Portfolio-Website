import { HOME_PIECES } from './home';
import type { SaveData } from '../core/state';
import { tierIndex } from './economy';
import { BUSINESSES } from './businesses';

// Long-term goals that sit on top of the shop loop: one-off achievements and the pool of
// daily challenges. Both read plain numbers out of the save, so adding one is a single line.

export interface AchievementDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  target: number;
  /**
   * Cash paid once when earned. Sized at roughly one to two minutes of income at the point a
   * typical player gets there, so it is a pat on the back and never a shortcut.
   */
  reward: number;
  value: (save: SaveData) => number;
  /** Progress is shown as money. */
  money?: boolean;
  /**
   * Paid and announced even when it is found earned on loading a save. For achievements that
   * can only be earned by something that restarts the game (going public).
   */
  live?: boolean;
}

/** Everything earned in the game, before and since the last listing. */
const earned = (save: SaveData) => save.lifetime + (save.prestige?.earned ?? 0);

const sites = (save: SaveData) => Object.values(save.sites);
const owned = (save: SaveData) => sites(save).filter((s) => s.owned).length;
/** Businesses owned on the far side of the road. */
const across = (save: SaveData) => BUSINESSES.filter((b) => b.side === 'south' && save.sites[b.id]?.owned).length;
const managers = (save: SaveData) => sites(save).filter((s) => s.owned && s.unlocked.manager).length;
const staff = (save: SaveData) => sites(save).reduce((n, s) => n + Object.keys(s.staff).length, 0);
const bestTier = (save: SaveData) => Math.max(0, ...Object.values(save.reputation).map((p) => tierIndex(p)));
const bestRating = (save: SaveData) => Math.max(0, ...sites(save).filter((s) => s.owned && s.stats.served >= 30).map((s) => s.rating));

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'served1', name: 'Open for Business', desc: 'Serve your first customer', icon: 'burger', target: 1, reward: 25, value: (s) => s.stats.served },
  { id: 'served100', name: 'Regulars', desc: 'Serve 100 customers', icon: 'staff', target: 100, reward: 150, value: (s) => s.stats.served },
  { id: 'served1000', name: 'Talk of the Town', desc: 'Serve 1,000 customers', icon: 'staff', target: 1000, reward: 2000, value: (s) => s.stats.served },
  { id: 'served5000', name: 'Household Name', desc: 'Serve 5,000 customers', icon: 'staff', target: 5000, reward: 100_000, value: (s) => s.stats.served },
  { id: 'earn10k', name: 'Five Figures', desc: 'Earn $10,000 in total', icon: 'coin', target: 10_000, reward: 300, value: earned, money: true },
  { id: 'earn1m', name: 'Millionaire', desc: 'Earn $1,000,000 in total', icon: 'coin', target: 1_000_000, reward: 40_000, value: earned, money: true },
  { id: 'earn10m', name: 'Tycoon', desc: 'Earn $10,000,000 in total', icon: 'coin', target: 10_000_000, reward: 300_000, value: earned, money: true },
  { id: 'own2', name: 'Side Hustle', desc: 'Own 2 businesses', icon: 'shop', target: 2, reward: 3000, value: owned },
  { id: 'own3', name: 'Chain Reaction', desc: 'Own 3 businesses', icon: 'shop', target: 3, reward: 15_000, value: owned },
  { id: 'own4', name: 'Street Owner', desc: 'Own 4 businesses', icon: 'shop', target: 4, reward: 60_000, value: owned },
  { id: 'manager1', name: 'Hands Off', desc: 'Hire your first manager', icon: 'whistle', target: 1, reward: 3000, value: managers },
  { id: 'manager4', name: 'Chairman', desc: 'Put a manager in 4 businesses', icon: 'whistle', target: 4, reward: 300_000, value: managers },
  { id: 'staff10', name: 'Big Team', desc: 'Employ 10 people', icon: 'staff', target: 10, reward: 8000, value: staff },
  { id: 'staff20', name: 'Payroll Day', desc: 'Employ 20 people', icon: 'staff', target: 20, reward: 80_000, value: staff },
  { id: 'level10', name: 'Seasoned', desc: 'Reach level 10', icon: 'spark', target: 10, reward: 500, value: (s) => s.level },
  { id: 'level20', name: 'Veteran', desc: 'Reach level 20', icon: 'spark', target: 20, reward: 15_000, value: (s) => s.level },
  { id: 'rating', name: 'Five Stars', desc: 'Reach a 4.8 rating in any business', icon: 'star', target: 4.8, reward: 150, value: bestRating },
  { id: 'missions10', name: 'Go-Getter', desc: 'Complete 10 missions', icon: 'missions', target: 10, reward: 120, value: (s) => s.missions.done },
  { id: 'missions50', name: 'Overachiever', desc: 'Complete 50 missions', icon: 'missions', target: 50, reward: 2000, value: (s) => s.missions.done },
  { id: 'upgrades25', name: 'Tinkerer', desc: 'Buy 25 upgrades', icon: 'upgrades', target: 25, reward: 300, value: (s) => s.stats.upgrades },
  { id: 'upgrades100', name: 'Perfectionist', desc: 'Buy 100 upgrades', icon: 'upgrades', target: 100, reward: 60_000, value: (s) => s.stats.upgrades },
  { id: 'vip25', name: 'Red Carpet', desc: 'Serve 25 VIP customers', icon: 'star', target: 25, reward: 1500, value: (s) => s.stats.vip },
  { id: 'delivery50', name: 'Hot Wheels', desc: 'Hand over 50 delivery orders', icon: 'pizza', target: 50, reward: 30_000, value: (s) => s.stats.deliveries },
  { id: 'critic3', name: 'Rave Reviews', desc: 'Impress 3 food critics', icon: 'medal', target: 3, reward: 2500, value: (s) => s.stats.critics },
  { id: 'daily10', name: 'Daily Grind', desc: 'Finish 10 daily challenges', icon: 'calendar', target: 10, reward: 10_000, value: (s) => s.stats.dailies },
  { id: 'streak3', name: 'Creature of Habit', desc: 'Keep a 3-day challenge streak', icon: 'fire', target: 3, reward: 15_000, value: (s) => s.daily.streak },
  { id: 'streak7', name: 'Never Miss a Day', desc: 'Keep a 7-day challenge streak', icon: 'fire', target: 7, reward: 100_000, value: (s) => s.daily.streak },
  { id: 'own7', name: 'Empire Street', desc: 'Own 7 businesses', icon: 'shop', target: 7, reward: 2_000_000, value: owned },
  { id: 'earn100m', name: 'Mogul', desc: 'Earn $100,000,000 in total', icon: 'coin', target: 100_000_000, reward: 3_000_000, value: earned, money: true },
  { id: 'own10', name: 'Downtown Player', desc: 'Own 10 businesses', icon: 'shop', target: 10, reward: 60_000_000, value: owned },
  { id: 'earn1b', name: 'Billionaire', desc: 'Earn $1,000,000,000 in total', icon: 'coin', target: 1_000_000_000, reward: 40_000_000, value: earned, money: true },
  { id: 'own12', name: 'Beach Mogul', desc: 'Own 12 businesses', icon: 'shop', target: 12, reward: 600_000_000, value: owned },
  { id: 'earn10b', name: 'Ten Figures', desc: 'Earn $10,000,000,000 in total', icon: 'coin', target: 10_000_000_000, reward: 400_000_000, value: earned, money: true },
  { id: 'films300', name: 'Full House', desc: 'Seat 300 filmgoers', icon: 'film', target: 300, reward: 120_000_000, value: (s) => s.stats.films },
  { id: 'members50', name: 'Members Club', desc: 'Have 50 gym members at once', icon: 'dumbbell', target: 50, reward: 300_000_000, value: (s) => Object.values(s.sites).reduce((a, x) => Math.max(a, x.members ?? 0), 0) },
  { id: 'regional3', name: 'Org Chart', desc: 'Hire 3 regional managers', icon: 'staff', target: 3, reward: 150_000_000, value: (s) => Object.values(s.regional).filter(Boolean).length },
  { id: 'own14', name: 'High Society', desc: 'Own 14 businesses', icon: 'shop', target: 14, reward: 6_000_000_000, value: owned },
  { id: 'earn100b', name: 'Twelve Figures', desc: 'Earn $100,000,000,000 in total', icon: 'coin', target: 100_000_000_000, reward: 4_000_000_000, value: earned, money: true },
  { id: 'guests200', name: 'Fully Booked', desc: 'Put up 200 hotel guests', icon: 'bed', target: 200, reward: 2_500_000_000, value: (s) => s.stats.guests },
  { id: 'famous', name: 'Talk of the District', desc: 'Become Famous in any district', icon: 'star', target: 3, reward: 50_000_000, value: bestTier },
  { id: 'legend', name: 'Living Legend', desc: 'Become Legendary in any district', icon: 'trophy', target: 4, reward: 1_000_000_000, value: bestTier },
  { id: 'own16', name: 'Industrialist', desc: 'Own 16 businesses', icon: 'shop', target: 16, reward: 60_000_000_000, value: owned },
  { id: 'earn1t', name: 'Trillionaire', desc: 'Earn $1,000,000,000,000 in total', icon: 'coin', target: 1_000_000_000_000, reward: 40_000_000_000, value: earned, money: true },
  { id: 'repair100', name: 'Grease Monkey', desc: 'Fix 100 jammed machines', icon: 'wrench', target: 100, reward: 15_000_000_000, value: (s) => s.stats.repairs },
  { id: 'express100', name: 'Against the Clock', desc: 'Send off 100 express couriers in time', icon: 'bolt', target: 100, reward: 20_000_000_000, value: (s) => s.stats.express },
  { id: 'own17', name: 'Mall Magnate', desc: 'Own 17 businesses', icon: 'shop', target: 17, reward: 300_000_000_000, value: owned },
  { id: 'visits500', name: 'Landlord', desc: 'Have shoppers visit your leased shop units 500 times', icon: 'bag', target: 500, reward: 120_000_000_000, value: (s) => s.stats.visits },
  { id: 'earn10t', name: 'Ten Trillion', desc: 'Earn $10,000,000,000,000 in total', icon: 'coin', target: 10_000_000_000_000, reward: 400_000_000_000, value: earned, money: true },
  { id: 'own18', name: 'Global Empire', desc: 'Own every business in the game', icon: 'shop', target: BUSINESSES.length, reward: 3_000_000_000_000, value: owned },
  { id: 'across3', name: 'Both Sides of the Street', desc: 'Own all three shops across the road on Maple Street', icon: 'shop', target: 3, reward: 2_000_000, value: across },
  { id: 'claw1', name: 'Grabby Hands', desc: 'Win a plush toy on the claw machine', icon: 'arcade', target: 1, reward: 20_000, value: (s) => s.plushies.filter((n) => n > 0).length },
  { id: 'plush8', name: 'Claw Master', desc: 'Win every one of the 8 plush toys', icon: 'arcade', target: 8, reward: 3_000_000, value: (s) => s.plushies.filter((n) => n > 0).length },
  { id: 'home1', name: 'Home Sweet Home', desc: 'Build the ground floor of your home', icon: 'home', target: 1, reward: 20_000, value: (s) => (s.home.built.ground ? 1 : 0) },
  { id: 'homeAll', name: 'Dream Home', desc: 'Build every part of your home', icon: 'home', target: HOME_PIECES.length, reward: 500_000_000, value: (s) => Object.values(s.home.built).filter(Boolean).length },
  { id: 'flyers1000', name: 'Frequent Flyer', desc: 'Fly 1,000 passengers', icon: 'plane', target: 1000, reward: 1_500_000_000_000, value: (s) => s.stats.passengers },
  { id: 'public1', name: 'Opening Bell', desc: 'Take your company public at the Stock Exchange', icon: 'chart', target: 1, reward: 5_000, value: (s) => s.prestige.listings, live: true },
  { id: 'public3', name: 'Serial Founder', desc: 'Go public 3 times', icon: 'chart', target: 3, reward: 50_000, value: (s) => s.prestige.listings, live: true },
  { id: 'shares1000', name: 'Blue Chip', desc: 'Hold 1,000 shares', icon: 'chart', target: 1000, reward: 1_000_000, value: (s) => s.prestige.shares, live: true },
  { id: 'earn100t', name: 'Fifteen Figures', desc: 'Earn $100,000,000,000,000 in total', icon: 'coin', target: 100_000_000_000_000, reward: 4_000_000_000_000, value: earned, money: true },
  { id: 'fuel200', name: 'Full Tank', desc: 'Fill up 200 cars', icon: 'pump', target: 200, reward: 8_000_000, value: (s) => s.stats.fills },
  { id: 'branch5', name: 'Franchise Owner', desc: 'Open 5 branches', icon: 'branch', target: 5, reward: 5_000_000, value: (s) => Object.values(s.branches).reduce((a, b) => a + b, 0) },
  { id: 'contracts3', name: 'Supply Chain', desc: 'Sign 3 supply contracts', icon: 'tag', target: 3, reward: 150_000, value: (s) => Object.values(s.contracts).filter(Boolean).length },
  { id: 'wash100', name: 'Squeaky Clean', desc: 'Wash 100 cars', icon: 'drop', target: 100, reward: 1_000_000, value: (s) => s.stats.washes },
  { id: 'power5', name: 'Sparky', desc: 'Reset the breaker yourself in 5 power cuts', icon: 'bolt', target: 5, reward: 50_000, value: (s) => s.stats.breakers },
  { id: 'weekly3', name: 'Week In, Week Out', desc: 'Finish every weekly challenge in 3 different weeks', icon: 'calendar', target: 3, reward: 500_000, value: (s) => s.stats.weeks },
];

export interface DailyTemplate {
  type: string;
  base: number;
  text: (n: number) => string;
  when?: (save: SaveData) => boolean;
  money?: boolean;
}

const has = (id: string) => (save: SaveData) => sites(save).some((s) => s.unlocked[id]);
const hasAny = (...ids: string[]) => (save: SaveData) => ids.some((id) => has(id)(save));

/** Targets are multiplied by a factor that grows with the player's level. */
export const DAILY_TEMPLATES: DailyTemplate[] = [
  { type: 'serve', base: 25, text: (n) => `Serve ${n} customers today` },
  { type: 'sell', base: 45, text: (n) => `Sell ${n} products today` },
  { type: 'earn', base: 400, text: (n) => `Collect $${n.toLocaleString('en-US')} today`, money: true },
  { type: 'carry', base: 30, text: (n) => `Deliver ${n} items by hand` },
  { type: 'upgrade', base: 2, text: (n) => `Buy ${n} upgrades`, when: (s) => s.lifetime > 300 },
  { type: 'tips', base: 6, text: (n) => `Collect tips from ${n} tables`, when: hasAny('table1', 'ptable1') },
  { type: 'clean', base: 6, text: (n) => `Get ${n} tables cleaned`, when: hasAny('table1', 'ptable1') },
  { type: 'takeaway', base: 8, text: (n) => `Serve ${n} takeaway orders`, when: has('takeaway') },
  { type: 'drive', base: 6, text: (n) => `Serve ${n} drive-through cars`, when: has('drive') },
  { type: 'delivery', base: 6, text: (n) => `Hand over ${n} delivery orders`, when: has('hatch') },
  { type: 'vip', base: 2, text: (n) => `Serve ${n} VIP customers`, when: (s) => s.level >= 6 },
];

/** Bigger jobs that run from Monday to Sunday. Targets grow with the player's level like the daily ones. */
export const WEEKLY_TEMPLATES: DailyTemplate[] = [
  { type: 'serve', base: 220, text: (n) => `Serve ${n.toLocaleString('en-US')} customers this week` },
  { type: 'sell', base: 400, text: (n) => `Sell ${n.toLocaleString('en-US')} products this week` },
  { type: 'earn', base: 4000, text: (n) => `Collect $${n.toLocaleString('en-US')} this week`, money: true },
  { type: 'carry', base: 160, text: (n) => `Deliver ${n} items by hand this week` },
  { type: 'upgrade', base: 8, text: (n) => `Buy ${n} upgrades this week`, when: (s) => s.lifetime > 300 },
  { type: 'daily', base: 6, text: (n) => `Finish ${n} daily challenges this week` },
  { type: 'mission', base: 10, text: (n) => `Complete ${n} missions this week` },
  { type: 'event', base: 4, text: (n) => `Be there for ${n} street events`, when: (s) => s.level >= 4 },
  { type: 'vip', base: 10, text: (n) => `Serve ${n} VIP customers this week`, when: (s) => s.level >= 6 },
  { type: 'tips', base: 40, text: (n) => `Collect tips from ${n} tables this week`, when: hasAny('table1', 'ptable1') },
  { type: 'delivery', base: 40, text: (n) => `Hand over ${n} delivery orders this week`, when: has('hatch') },
  { type: 'wash', base: 40, text: (n) => `Wash ${n} cars this week`, when: (s) => !!s.sites.carwash?.owned },
];

/** Weekly targets that count sittings, not customers: they do not grow with level. */
export const WEEKLY_FLAT = new Set(['daily', 'event', 'mission']);

/**
 * Regional managers look after a whole district once every business in it has a manager of its
 * own. With one in post, that district earns more while the player is somewhere else.
 */
export interface RegionalDef { district: string; title: string; cost: number }

export const REGIONAL: RegionalDef[] = [
  { district: 'neighborhood', title: 'Neighborhood Director', cost: 400_000 },
  { district: 'commercial', title: 'Commercial Director', cost: 8_000_000 },
  { district: 'downtown', title: 'Downtown Director', cost: 90_000_000 },
  { district: 'beach', title: 'Beachfront Director', cost: 900_000_000 },
  { district: 'luxury', title: 'Luxury Director', cost: 9_000_000_000 },
  { district: 'industrial', title: 'Industrial Director', cost: 80_000_000_000 },
  { district: 'financial', title: 'Financial Director', cost: 1_200_000_000_000 },
  { district: 'international', title: 'International Director', cost: 8_000_000_000_000 },
];
