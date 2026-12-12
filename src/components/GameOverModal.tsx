import { useEffect, useState } from 'react'
import NumberFlow from '@number-flow/react'
import { toast } from 'sonner'
import { livesLeft, score, type ActiveGame } from '../game/game'
import { shareText } from '../game/daily'
import { getCategory } from '../game/words'
import type { Stats } from '../game/stats'
import { Button } from './Button'
import { Countdown } from './Countdown'
import { ShareIcon } from './Icons'
import { Modal } from './Modal'
import { Pista } from './Pista'

const CHEERS = ['You got it.', 'Nailed it.', 'Word wizard.', 'Pista lives.', 'Brilliant.']

type Props = {
  game: ActiveGame
  stats: Stats
  onPlayAgain: () => void
  onMenu: () => void
  onClose: () => void
}

export function GameOverModal({ game, stats, onPlayAgain, onMenu, onClose }: Props) {
  const won = game.status === 'won'
  const category = getCategory(game.category)
  const points = score(game)
  // NumberFlow animates between values, so start at 0 and set the real score a beat later to get a count-up.
  // The cleanup cancels the timer if the modal closes first.
  const [shownPoints, setShownPoints] = useState(0)
  useEffect(() => {
    const timer = setTimeout(() => setShownPoints(points), 350)
    return () => clearTimeout(timer)
  }, [points])

  async function share() {
    const text = shareText(game)
    try {
      if (navigator.share) {
        await navigator.share({ text })
      } else {
        await navigator.clipboard.writeText(text)
        toast.success('Result copied to clipboard')
      }
    } catch {
      // The user dismissed the share sheet; nothing to do.
    }
  }

  return (
    // Picking by id (not Math.random) keeps rendering pure and the title stable across re-renders.
    <Modal title={won ? CHEERS[game.id % CHEERS.length] : 'Out of lives.'} onClose={onClose}>
      <div className="flex flex-col items-center gap-5 text-center">
        <div className={`-mt-2 grid size-36 place-items-center overflow-hidden rounded-full ${won ? 'bg-kernel-soft' : 'bg-skin-soft'}`}>
          <svg viewBox="-55 -5 110 150" className={`h-32 w-auto ${won ? 'animate-bob' : 'animate-sway'}`} aria-hidden="true">
            <Pista mood={won ? 'happy' : 'dead'} waving={won} />
          </svg>
        </div>

        <div>
          <p className="text-sm font-semibold text-muted">The word was</p>
          <p className={`my-1 font-mono text-4xl font-bold tracking-[0.12em] uppercase ${won ? '' : 'text-skin line-through decoration-2'}`}>
            {game.word}
          </p>
          <p className="text-muted">
            {category.label} · <span className="italic">{game.hint}</span>
          </p>
        </div>

        {won && (
          <dl className="grid w-full grid-cols-3 gap-2.5">
            <div className="col-span-1 rounded-2xl bg-kernel p-3 text-kernel-ink shadow-key-kernel">
              <dt className="text-xs font-bold">Score</dt>
              <dd className="font-mono text-3xl font-bold">
                <NumberFlow value={shownPoints} prefix="+" />
              </dd>
            </div>
            <div className="rounded-2xl bg-wash p-3">
              <dt className="text-xs font-semibold text-muted">Lives left</dt>
              <dd className="font-mono text-3xl font-bold">{livesLeft(game)}</dd>
            </div>
            <div className="rounded-2xl bg-wash p-3">
              <dt className="text-xs font-semibold text-muted">Streak</dt>
              <dd className="font-mono text-3xl font-bold">{stats.currentStreak}</dd>
            </div>
          </dl>
        )}

        {game.mode === 'daily' && (
          <div className="flex w-full flex-col items-center gap-3 rounded-2xl bg-wash p-4">
            <Button variant="secondary" onClick={share} className="w-full">
              <ShareIcon /> Share result
            </Button>
            <p className="text-sm text-muted">
              Next daily word in <Countdown />
            </p>
          </div>
        )}

        <div className="flex w-full gap-3">
          <Button variant="secondary" onClick={onMenu} className="flex-1">
            Menu
          </Button>
          <Button onClick={onPlayAgain} className="flex-1" data-autofocus>
            {game.mode === 'daily' ? 'Play classic' : 'Play again'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
