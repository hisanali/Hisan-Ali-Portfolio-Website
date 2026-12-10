import type { Profile } from '../online/avatar';

export const STUDIO = { x: 255.2, z: 33.1 };
export const STUDIO_MARKS = [-0.59, 0.59, -1.79, 1.79];
export const poseMark = (id: unknown) => STUDIO_MARKS.findIndex((_, i) => id === 'sunprint-' + i);
export const COUNTDOWN = 3300;
export interface Subject {
  mark: number;
  profile: Profile | null;
}
export interface Postcard {
  serial: number;
  at: number;
  night: boolean;
  subjects: Subject[];
}
export interface StudioState {
  revision: number;
  last: Postcard | null;
  pending: Postcard | null;
}
export const emptyStudio = (): StudioState => ({ revision: 0, last: null, pending: null });

export function startExposure(state: StudioState, now: number, night: boolean, subjects: Subject[]) {
  if (state.pending || !subjects.length) return false;
  state.pending = { serial: (state.last?.serial ?? 0) + 1, at: now + COUNTDOWN, night, subjects };
  state.revision++;
  return true;
}
// Resolve the previous line-up first if someone moves just after the shutter.
export function finishExposure(state: StudioState, now: number) {
  if (!state.pending || now < state.pending.at) return false;
  state.last = state.pending;
  state.pending = null;
  state.revision++;
  return true;
}
export function changeLineup(state: StudioState, now: number, subjects: Subject[]) {
  if (finishExposure(state, now)) return true;
  if (!state.pending) return false;
  if (subjects.length) state.pending = { ...state.pending, subjects };
  else state.pending = null;
  state.revision++;
  return true;
}
