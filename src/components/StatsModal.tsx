import NumberFlow from '@number-flow/react'
import { motion } from 'motion/react'
import { MAX_LIVES } from '../game/game'
import { winRate, type Stats } from '../game/stats'
import { Button } from './Button'
import { Modal } from './Modal'

type Props = { stats: Stats; onClose: () => void; onReset: () => void }

/** Win rate as a ring: a circle whose stroke is drawn to the percentage with Motion's pathLength. */
function WinRing({ rate }: { rate: number }) {
  return (
    <div className="relative grid size-32 shrink-0 place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx={60} cy={60} r={50} className="fill-none stroke-wash" strokeWidth={14} />
        <motion.circle
          cx={60}
          cy={60}
          r={50}
          className="fill-none stroke-kernel"
          strokeWidth={14}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: rate / 100 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        />
      </svg>
      <p className="text-center leading-none">
        <span className="font-mono text-3xl font-bold">{rate}%</span>
        <span className="block text-xs font-semibold text-muted">wins</span>
      </p>
    </div>
  )
}

// Default export so it can be code-split with React.lazy (see App.tsx).
export default function StatsModal({ stats, onClose, onReset }: Props) {
  const tiles = [
    { label: 'Played', value: stats.played },
    { label: 'Streak', value: stats.currentStreak },
    { label: 'Best streak', value: stats.bestStreak },
    { label: 'Best score', value: stats.bestScore },
    { label: 'Total score', value: stats.totalScore },
  ]
  // Bars for 1…MAX_LIVES lives left; stats saved before this existed have no distribution yet.
  const byLives = stats.winsByLives ?? []
  const bars = Array.from({ length: MAX_LIVES }, (_, i) => ({ lives: MAX_LIVES - i, wins: byLives[MAX_LIVES - i] ?? 0 }))
  const most = Math.max(1, ...bars.map((b) => b.wins))
  const anyWins = bars.some((b) => b.wins > 0)

  return (
    <Modal title="Your stats" onClose={onClose}>
      <div className="flex items-center gap-4">
        <WinRing rate={winRate(stats)} />
        <dl className="grid flex-1 grid-cols-2 gap-2">
          {tiles.map(({ label, value }) => (
            // <dt> must come before <dd>; flex-col-reverse shows the value on top.
            <div key={label} className="flex flex-col-reverse rounded-2xl bg-wash px-3 py-2">
              <dt className="text-xs font-semibold text-muted">{label}</dt>
              <dd className="font-mono text-xl font-bold">
                <NumberFlow value={value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="mt-6" aria-labelledby="by-lives">
        <h3 id="by-lives" className="mb-3 font-display text-lg font-bold">
          Wins by lives left
        </h3>
        {anyWins ? (
          <ol className="flex flex-col gap-1.5">
            {bars.map(({ lives, wins }, i) => (
              <li key={lives} className="flex items-center gap-2 text-sm">
                <span className="w-5 text-right font-mono font-bold text-muted">{lives}</span>
                <div className="h-6 flex-1 overflow-hidden rounded-full bg-wash">
                  <motion.div
                    className="flex h-full min-w-7 items-center justify-end rounded-full bg-kernel px-2 font-mono text-xs font-bold text-kernel-ink"
                    initial={{ width: 0 }}
                    animate={{ width: `${(wins / most) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.1 + i * 0.04 }}
                  >
                    {wins}
                  </motion.div>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="rounded-2xl bg-wash p-4 text-sm text-muted">Win a game and your chart starts here.</p>
        )}
      </section>

      <div className="mt-6 flex gap-3">
        <Button
          variant="secondary"
          className="flex-1"
          disabled={stats.played === 0}
          onClick={() => {
            if (window.confirm('Reset all your stats? This cannot be undone.')) onReset()
          }}
        >
          Reset stats
        </Button>
        <Button className="flex-1" onClick={onClose} data-autofocus>
          Done
        </Button>
      </div>
    </Modal>
  )
}
