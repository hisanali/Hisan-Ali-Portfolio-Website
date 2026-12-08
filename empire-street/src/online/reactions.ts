export const REACTIONS = {
  wave: { emoji: '👋', label: 'Wave' },
  like: { emoji: '👍', label: 'Thumbs up' },
  heart: { emoji: '❤️', label: 'Love' },
  laugh: { emoji: '😂', label: 'Laugh' },
  wow: { emoji: '😮', label: 'Wow' },
  cheer: { emoji: '🎉', label: 'Celebrate' },
} as const;

export type Reaction = keyof typeof REACTIONS;
export const REACTION_MS = 3500;
export function isReaction(value: unknown): value is Reaction {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(REACTIONS, value);
}
