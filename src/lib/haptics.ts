import type { SoundName } from './sound'

// Vibration patterns in ms (buzz, pause, buzz…). Phones that support the Vibration API feel each event;
// everywhere else `navigator.vibrate` is missing and this is a no-op.
const PATTERNS: Record<SoundName, number | number[]> = {
  correct: 8,
  wrong: [20, 40, 20],
  hint: 12,
  win: [10, 30, 10, 30, 40],
  lose: [60, 40, 120],
}

export function buzz(name: SoundName) {
  navigator.vibrate?.(PATTERNS[name])
}
