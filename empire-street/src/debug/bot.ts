import { REGIONAL } from '../config/meta';
import { PLAYER_UPGRADES } from '../config/businesses';
import { CONTRACTS } from '../config/contracts';
import type { Game } from '../core/game';
import type { Site } from '../world/site';

// A simple AI player used by automated playtests (?bot=1). It plays the way a person
// would: pays for whatever it can afford, hauls goods, serves, collects cash and cleans.

export function installBot(game: Game) {
  let path: number[] = [];
  let idx = 0;
  let think = 0;
  let goalKey = '';
  let stuck = 0;
  let lastX = 0;
  let lastZ = 0;
  const log: { t: number; event: string }[] = [];
  (window as any).__botLog = log;

  /** Targets the bot failed to reach, mapped to the play time when it may try them again. */
  const avoid = new Map<string, number>();

  /** Heads for a target. Returns false if that target was recently found unreachable. */
  const go = (site: Site, x: number, z: number, key: string): boolean => {
    if ((avoid.get(key) ?? 0) > game.save.stats.playTime) return false;
    if (key === goalKey && path.length) return true;
    goalKey = key;
    (window as any).__botState = key;
    path = site.findPath(game.player.x, game.player.z, x, z);
    idx = 0;
    stuck = 0; // time spent standing idle must not count against the new target
    return true;
  };

  const decide = () => {
    const save = game.save;
    const pl = game.player;
    const site = game.activeSite;
    const t = site.debugTargets();
    const carry = pl.stack.count;
    const cap = 4 + (save.playerUp.playerCarry ?? 0);

    // 0. a power cut stops the kitchen, so the breaker comes before anything else
    const g = game.goal;
    if (game.event?.kind === 'powercut' && g?.key === '@power' && g.site === site && go(site, g.x, g.z, 'power')) return;
    // branches are opened once they are cheap next to what is in the bank
    for (const s of game.sites) {
      const b = game.branchState(s);
      if (b.ready && b.cost <= save.cash * 0.25) { game.openBranch(s.def.id); log.push({ t: save.stats.playTime, event: 'branch:' + s.def.id }); }
    }
    for (const r of REGIONAL) {
      if (game.regionalState(r).ready && r.cost <= save.cash * 0.25) { game.hireRegional(r.district); log.push({ t: save.stats.playTime, event: 'regional:' + r.district }); }
    }
    // supply contracts are signed from the map as soon as they are comfortably affordable
    for (const c of CONTRACTS) {
      if (c.cost <= save.cash * 0.5 && game.contractState(c).ready) { game.signContract(c.id); log.push({ t: save.stats.playTime, event: 'contract:' + c.id }); }
    }

    // 1. cheapest pad we can pay for, across every business
    let pad: { site: Site; id: string; x: number; z: number; remaining: number } | null = null;
    for (const s of game.sites) for (const p of s.pads) {
      const remaining = p.def.cost - (s.save.paid[p.id] ?? 0);
      if (remaining <= save.cash && (!pad || remaining < pad.remaining)) pad = { site: s, id: p.id, ...s.toWorld(p), remaining };
    }
    // Hands full is no reason to wait when there is nowhere to put the goods down anyway.
    const carried = new Set(pl.stack.items.map((i) => i.product));
    const canDrop = t.sinks.some((s) => carried.has(s.product) && s.space > 0);
    if (pad && (carry === 0 || !canDrop)) {
      // A pad in another shop, or across the road, is reached by travelling there.
      if (pad.site !== site && (Math.abs(pl.x - pad.x) > 12 || pad.site.south !== site.south)) { game.travel(pad.site.def.id); path = []; goalKey = ''; return; }
      if (go(pad.site, pad.x, pad.z, 'pad:' + pad.id)) return;
    }

    // 2. spend spare money on upgrades once nothing on the floor is close to affordable
    const nextPad = Math.min(...game.sites.flatMap((s) => s.pads.map((p) => p.def.cost - (s.save.paid[p.id] ?? 0))), Infinity);
    const ups = [
      ...PLAYER_UPGRADES.map((d) => ({ scope: 'player', d })),
      ...site.def.upgrades.filter((d) => !d.after || site.isUnlocked(d.after)).map((d) => ({ scope: site.def.id, d })),
    ].map((u) => ({ ...u, cost: game.upgradeInfo(u.scope, u.d).cost })).sort((a, b) => a.cost - b.cost);
    if (ups[0] && ups[0].cost <= save.cash && ups[0].cost < nextPad * 0.12) {
      game.buyUpgrade(ups[0].scope, ups[0].d.id);
      log.push({ t: save.stats.playTime, event: `upgrade ${ups[0].d.id}` });
    }
    for (const m of save.missions.active) if (m.progress >= m.target) game.claimMission(m.id);
    save.daily.tasks.forEach((task, i) => { if (!task.claimed && task.progress >= task.target) game.claimDaily(i); });

    // 3. deliver what we are carrying
    if (carry > 0) {
      // Anything in the stack counts: holding beans must not stop the coffee underneath being delivered.
      const held = new Set(pl.stack.items.map((i) => i.product));
      const sinks = t.sinks.filter((s) => held.has(s.product) && s.space > 0).sort((a, b) => b.urgency - a.urgency || b.space - a.space);
      for (const s of sinks) if (go(site, s.x, s.z, `sink:${s.x},${s.z}`)) return;
    }
    // 3b. a jammed machine makes nothing, so it is fixed when there is no mechanic to do it
    const jam = t.jams[0];
    if (!t.hasMechanic && jam && go(site, jam.x, jam.z, `jam:${jam.x},${jam.z}`)) return;
    // 4. collect cash
    for (const cash of t.cash.sort((a, b) => b.amount - a.amount)) {
      if ((cash.amount >= 20 || carry === 0) && go(site, cash.x, cash.z, `cash:${cash.x},${cash.z}`)) return;
    }
    // 5. haul goods nobody else moves
    if (carry < cap) {
      for (const src of t.sources.sort((a, b) => b.count - a.count)) {
        if (src.count <= 0 || t.haulers.includes(src.product)) continue;
        if (!t.sinks.some((s) => s.product === src.product && s.space > 1)) continue;
        if (go(site, src.x, src.z, `src:${src.x},${src.z}`)) return;
      }
    }
    // 6. serve where nobody is behind the counter
    const svc = t.services.filter((s) => !s.staffed && s.waiting > 0 && s.stock > 0).sort((a, b) => b.waiting - a.waiting)[0];
    if (svc && go(site, svc.x, svc.z, `svc:${svc.x},${svc.z}`)) return;
    // 7. clean
    if (!t.hasCleaner && t.dirty[0] && go(site, t.dirty[0].x, t.dirty[0].z, `dirty:${t.dirty[0].x},${t.dirty[0].z}`)) return;
    // 8. wait by an unstaffed counter, or by the first source
    const idle = t.services.find((s) => !s.staffed) ?? t.services[0];
    if (idle) go(site, idle.x, idle.z, 'idle');
  };

  game.bot = (dt) => {
    const pl = game.player;
    think -= dt;
    if (think <= 0) { think = 0.3; decide(); }
    stuck += dt;
    if (Math.hypot(pl.x - lastX, pl.z - lastZ) > 0.4) { stuck = 0; lastX = pl.x; lastZ = pl.z; }
    if (stuck > 4 && idx < path.length) {
      // Could not get there: leave that target alone for a while and do something else.
      if (goalKey !== 'idle') avoid.set(goalKey, game.save.stats.playTime + 25);
      stuck = 0;
      goalKey = '';
      path = [];
      think = 0;
    }
    game.input.x = 0;
    game.input.y = 0;
    while (idx < path.length && Math.hypot(path[idx] - pl.x, path[idx + 1] - pl.z) < 0.28) idx += 2;
    if (idx >= path.length) return;
    const dx = path[idx] - pl.x;
    const dz = path[idx + 1] - pl.z;
    const d = Math.hypot(dx, dz);
    const last = idx >= path.length - 2;
    const mag = last ? Math.min(1, d * 1.6) : 1;
    const cos = Math.cos(game.stage.yaw);
    const sin = Math.sin(game.stage.yaw);
    game.input.x = ((dx * cos - dz * sin) / d) * mag;
    game.input.y = ((-dx * sin - dz * cos) / d) * mag;
  };
}
