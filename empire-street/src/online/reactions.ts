export const REACTIONS = {
  wave: { label: 'Wave' },
  like: { label: 'Thumbs up' },
  heart: { label: 'Love' },
  laugh: { label: 'Laugh' },
  wow: { label: 'Wow' },
  cheer: { label: 'Celebrate' },
} as const;

export type Reaction = keyof typeof REACTIONS;
export const REACTION_MS = 3500;
export function isReaction(value: unknown): value is Reaction {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(REACTIONS, value);
}
