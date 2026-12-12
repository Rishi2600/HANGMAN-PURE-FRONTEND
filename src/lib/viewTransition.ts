import { flushSync } from 'react-dom'

/**
 * Runs a React state update inside a View Transition, revealing the new screen as a circle that grows
 * from (x, y). Falls back to a plain update where the API is missing or the user prefers reduced motion.
 */
export function revealFrom(x: number, y: number, update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!('startViewTransition' in document) || reduced) {
    update()
    return
  }
  // flushSync makes React commit before the browser takes its "after" snapshot.
  const transition = document.startViewTransition(() => flushSync(update))
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  void transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
}
