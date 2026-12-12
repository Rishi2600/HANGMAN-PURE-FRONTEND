import { motion } from 'motion/react'

type Props = { livesLeft: number; maxLives: number }

/** Lives as a row of pistachio kernels: a lost life shrinks to an empty outline. */
export function LivesBar({ livesLeft, maxLives }: Props) {
  return (
    <div
      className="flex items-center gap-2.5"
      role="meter"
      aria-label="Lives left"
      aria-valuemin={0}
      aria-valuemax={maxLives}
      aria-valuenow={livesLeft}
    >
      <svg viewBox={`0 0 ${maxLives * 14} 20`} className="h-5 w-auto" aria-hidden="true">
        {Array.from({ length: maxLives }, (_, i) => {
          const alive = i < livesLeft
          return (
            <g key={i} transform={`translate(${i * 14 + 7} 10) rotate(20)`}>
              <ellipse rx={4.5} ry={7.5} className="fill-none stroke-line" strokeWidth={1.5} />
              <motion.ellipse
                rx={4.5}
                ry={7.5}
                className="fill-kernel stroke-kernel-edge"
                strokeWidth={1.5}
                initial={false}
                animate={alive ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              />
            </g>
          )
        })}
      </svg>
      <span aria-hidden="true" className="font-mono text-sm font-bold tabular-nums">
        {livesLeft}/{maxLives}
      </span>
    </div>
  )
}
