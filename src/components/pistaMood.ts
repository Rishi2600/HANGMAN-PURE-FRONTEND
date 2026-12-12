import type { ActiveGame } from '../game/game'

export type Mood = 'calm' | 'nervous' | 'scared' | 'happy' | 'dead'

/** Pista's body parts after the gallows: shell, kernel face, arms ×2, legs ×2. */
export const BODY_PARTS = 6

/** Pista's face is derived from game state, never stored: fewer lives, more worry. */
export function moodFor(livesLeft: number, status: ActiveGame['status']): Mood {
  if (status === 'won') return 'happy'
  if (status === 'lost') return 'dead'
  return livesLeft <= 2 ? 'scared' : livesLeft <= 4 ? 'nervous' : 'calm'
}
