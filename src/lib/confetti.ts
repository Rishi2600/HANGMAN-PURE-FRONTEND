import confetti from 'canvas-confetti'

// The pistachio palette (kernel greens, wine skin, husk tan, shell), light to dark so some shows up on either theme.
// canvas-confetti draws on its own canvas and can't read CSS variables, hence the hex values.
const PISTACHIO = ['#f1f3e9', '#b9dc98', '#93c572', '#5e8a3a', '#b9a07a', '#8e3b52']

// Custom particle shapes: a whole nut and a half shell. Built lazily, on the first win, not at import time.
let shapes: confetti.Shape[] | null = null
function pistachioShapes() {
  shapes ??= [
    confetti.shapeFromPath({ path: 'M5 0C9 0 10 6 10 9C10 13 7.5 15 5 15C2.5 15 0 13 0 9C0 6 1 0 5 0Z' }),
    confetti.shapeFromPath({ path: 'M0 6C0 2 3 0 6 0C9 0 12 2 12 6C9 4.5 3 4.5 0 6Z' }),
  ]
  return shapes
}

/** Two confetti cannons from the bottom corners firing pistachios. Skipped for users who prefer reduced motion. */
export function celebrate() {
  const shared = {
    spread: 70,
    startVelocity: 48,
    ticks: 240,
    zIndex: 100,
    scalar: 1.4,
    disableForReducedMotion: true,
    colors: PISTACHIO,
    shapes: pistachioShapes(),
  }
  confetti({ ...shared, particleCount: 70, angle: 60, origin: { x: 0, y: 0.75 } })
  confetti({ ...shared, particleCount: 70, angle: 120, origin: { x: 1, y: 0.75 } })
}
