export const GLASSWORKS = { x: 183, z: 29 };
export const glassColors = {
  sea: { label: 'Sea glass', body: 0x3da99b, rim: 0x94e1c6, price: 32 },
  honey: { label: 'Honey amber', body: 0xcf8138, rim: 0xffdda0, price: 36 },
  blue: { label: 'Cobalt blue', body: 0x416eae, rim: 0x9ac7e3, price: 40 },
};
export type GlassColor = keyof typeof glassColors;
export type GlassAction = GlassColor | 'shape' | 'cool' | 'display' | 'invite' | 'wrap';
export interface GlassOrder {
  color: GlassColor;
  slot: number;
  opened: number;
  paid: number;
}
export interface GlassState {
  revision: number;
  phase: 'idle' | 'gather' | 'shape' | 'cool';
  color: GlassColor;
  since: number;
  shelf: GlassColor[];
  made: number;
  market?: { sold: number; earned: number; order: GlassOrder };
}
export const glassTimes = { idle: 0, gather: 1500, shape: 3000, cool: 2400 };
export const buyerTimes = { pickup: 5200, counter: 10800, departure: 8500 };
export const freshGlass = (): GlassState => ({
  revision: 0,
  phase: 'idle',
  color: 'sea',
  since: 0,
  shelf: [],
  made: 0,
});
const isColor = (v: unknown): v is GlassColor =>
  typeof v === 'string' && Object.prototype.hasOwnProperty.call(glassColors, v);
const whole = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0;
export function validGlass(s: any): s is GlassState {
  if (
    !s ||
    !['idle', 'gather', 'shape', 'cool'].includes(s.phase) ||
    !isColor(s.color) ||
    ![s.revision, s.since, s.made].every(whole) ||
    !Array.isArray(s.shelf) ||
    s.shelf.length > 6 ||
    !s.shelf.every(isColor)
  )
    return false;
  if (s.market === undefined) return s.shelf.length === Math.min(6, s.made);
  const { sold, earned, order } = s.market ?? {};
  return (
    whole(sold) &&
    whole(earned) &&
    s.shelf.length + sold <= s.made &&
    !!order &&
    isColor(order.color) &&
    whole(order.slot) &&
    order.slot < 6 &&
    whole(order.opened) &&
    whole(order.paid) &&
    (order.paid ? order.paid >= order.opened + buyerTimes.counter && sold > 0 : s.shelf[order.slot] === order.color)
  );
}
// Build 95 treats the shelf as the last six pieces ever made. Give it a display count it understands.
export function glassForClient(s: GlassState, sales: boolean): GlassState {
  if (sales || !s.market) return s;
  const { market, ...craft } = s;
  if (craft.shelf.length < 6) craft.made = craft.shelf.length;
  return craft;
}
export const glassBench = { x: GLASSWORKS.x + 0.25, z: GLASSWORKS.z + 2.48 };
export const glassCounter = { x: GLASSWORKS.x + 4.92, z: GLASSWORKS.z + 2.86 };
type Position = { x: number; y: number; z: number };
export function atGlassBench(p: Position) {
  return Math.abs(p.y) < 0.8 && Math.hypot(p.x - glassBench.x, p.z - glassBench.z) < 3.65;
}
export function atGlassCounter(p: Position) {
  return Math.abs(p.y) < 0.8 && Math.hypot(p.x - glassCounter.x, p.z - glassCounter.z) < 2.05;
}
export const isGlassSale = (a: GlassAction) => a === 'invite' || a === 'wrap';
export function canInvite(s: GlassState, now: number) {
  const order = s.market?.order;
  return (
    s.shelf.length > 0 &&
    !(s.phase === 'idle' && now < s.since + 1100) &&
    (!order || (!!order.paid && now >= order.paid + buyerTimes.departure))
  );
}
function sellGlass(s: GlassState, action: GlassAction, now: number) {
  if (action === 'invite') {
    if (!canInvite(s, now)) return false;
    const sold = s.market?.sold ?? 0,
      preferred = (['sea', 'honey', 'blue'] as const)[sold % 3];
    let slot = s.shelf.lastIndexOf(preferred);
    if (slot < 0) slot = s.shelf.length - 1;
    s.market = { sold, earned: s.market?.earned ?? 0, order: { color: s.shelf[slot], slot, opened: now, paid: 0 } };
  } else {
    const m = s.market;
    if (!m || m.order.paid || now < m.order.opened + buyerTimes.counter || s.shelf[m.order.slot] !== m.order.color)
      return false;
    s.shelf.splice(m.order.slot, 1);
    m.order.paid = now;
    m.sold++;
    m.earned += glassColors[m.order.color].price;
  }
  s.revision++;
  return true;
}
export function makeGlass(s: GlassState, action: GlassAction, now: number) {
  if (isGlassSale(action)) return sellGlass(s, action, now);
  if (now < s.since + glassTimes[s.phase]) return false;
  if (s.phase === 'idle' && isColor(action)) {
    s.phase = 'gather';
    s.color = action;
  } else if (s.phase === 'gather' && action === 'shape') s.phase = 'shape';
  else if (s.phase === 'shape' && action === 'cool') s.phase = 'cool';
  else if (s.phase === 'cool' && action === 'display') {
    if (s.shelf.length === 6) {
      const order = s.market?.order;
      const oldest = order && !order.paid && order.slot === 0 ? 1 : 0;
      s.shelf.splice(oldest, 1);
      if (order && !order.paid && order.slot > oldest) order.slot--;
    }
    s.shelf.push(s.color);
    s.made++;
    s.phase = 'idle';
  } else return false;
  s.revision++;
  s.since = now;
  return true;
}
type Wallet = { glassPaid?: number; cash: number; lifetime: number; stats: { collected: number } };
// Checkpoints and the Durable Object can replay a receipt after a host change.
export function creditGlass(wallet: Wallet, earned: number, deposit?: (amount: number) => void) {
  const due = earned - (wallet.glassPaid ?? 0);
  if (due <= 0) return 0;
  wallet.glassPaid = earned;
  if (deposit) deposit(due);
  else {
    wallet.cash += due;
    wallet.lifetime += due;
    wallet.stats.collected += due;
  }
  return due;
}
