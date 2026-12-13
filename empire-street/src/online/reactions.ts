export const REACTIONS = {
  wave: { emoji: '👋', label: 'Wave' },
  like: { emoji: '👍', label: 'Thumbs up' },
  heart: { emoji: '❤️', label: 'Love' },
  laugh: { emoji: '😂', label: 'Laugh' },
  wow: { emoji: '😮', label: 'Wow' },
  cheer: { emoji: '🎉', label: 'Celebrate' },
  hug: { emoji: '🫂', label: 'Hug' },
  hands: { emoji: '🤝', label: 'Hold hands' },
} as const;

export type Reaction = keyof typeof REACTIONS;
export const REACTION_MS = 3500;
export const FRIEND_REACH = 2.5;
export function canReply(id: unknown): id is 'wave' | 'heart' | 'hug' | 'hands' {
  return id === 'wave' || id === 'heart' || id === 'hug' || id === 'hands';
}
export function friendDistance(a: {x: number; y: number; z: number}, b: {x: number; y: number; z: number}) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}
export function isReaction(value: unknown): value is Reaction {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(REACTIONS, value);
}
