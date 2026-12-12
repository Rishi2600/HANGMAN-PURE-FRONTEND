import { useEffect, useState } from 'react'
import { motion, useAnimate } from 'motion/react'
import { DIFFICULTIES, canUseHint, isCorrect, livesLeft, wrongLetters, type ActiveGame } from '../game/game'
import { dailyNumber } from '../game/daily'
import { getCategory } from '../game/words'
import type { Stats } from '../game/stats'
import { Button } from './Button'
import { GameOverModal } from './GameOverModal'
import { HangmanDrawing } from './HangmanDrawing'
import { HangmanWord } from './HangmanWord'
import { ArrowIcon, BulbIcon } from './Icons'
import { Keyboard } from './Keyboard'
import { LivesBar } from './LivesBar'

type Props = {
  game: ActiveGame
  stats: Stats
  onGuess: (letter: string) => void
  onHint: () => void
  onPlayAgain: () => void
  onMenu: () => void
}

function announcement(game: ActiveGame): string {
  if (game.status === 'won') return `You won! The word was ${game.word}.`
  if (game.status === 'lost') return `Out of lives. The word was ${game.word}.`
  const last = game.guessed.at(-1)
  if (!last) return ''
  return isCorrect(game, last)
    ? `${last.toUpperCase()} is in the word.`
    : `${last.toUpperCase()} is not in the word. ${livesLeft(game)} lives left.`
}

// App renders this with key={game.id}, so `showResult` resets automatically for every new game.
export function GameScreen({ game, stats, onGuess, onHint, onPlayAgain, onMenu }: Props) {
  const [showResult, setShowResult] = useState(true)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const misses = wrongLetters(game).length
  const lives = livesLeft(game)
  const finished = game.status !== 'playing'
  const { hintCost } = DIFFICULTIES[game.difficulty]
  const category = getCategory(game.category)

  // Shake the board on every new miss — imperatively driving an animation is a side effect.
  useEffect(() => {
    if (misses > 0) void animate(scope.current, { x: [0, -9, 9, -6, 6, 0] }, { duration: 0.4 })
  }, [misses, animate, scope])

  const won = game.status === 'won'

  return (
    <div className="grid flex-1 items-center gap-5 pb-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
      {/* The stage: Pista's little theatre. It shakes on every miss. */}
      <section
        ref={scope}
        aria-label="Stage"
        className={`relative flex flex-col items-center overflow-hidden rounded-[2rem] p-4 transition-colors duration-500 sm:p-6 ${won ? 'bg-kernel' : game.status === 'lost' ? 'bg-skin-soft' : 'bg-kernel-soft'}`}
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-surface px-3 py-1.5 text-sm font-semibold">
            {game.mode === 'daily' ? `Daily #${dailyNumber(game.dailyKey ?? '')}` : DIFFICULTIES[game.difficulty].label}
            {' · '}
            {category.label}
          </span>
          <span className="rounded-full bg-surface px-3 py-1.5">
            <LivesBar livesLeft={lives} maxLives={DIFFICULTIES[game.difficulty].lives} />
          </span>
        </div>
        <div className="py-3 sm:py-6">
          <HangmanDrawing livesLeft={lives} status={game.status} />
        </div>
      </section>

      <div className="flex flex-col items-center gap-5 sm:gap-7">
        <HangmanWord word={game.word} guessed={game.guessed} reveal={game.status === 'lost'} celebrate={won} />

        <div className="flex min-h-12 items-center justify-center text-center">
          {game.hintUsed ? (
            <motion.p
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="rounded-2xl border-2 border-dashed border-husk bg-surface px-4 py-2.5 font-medium"
            >
              <span className="mr-2 rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-paper">Hint</span>
              {game.hint}
            </motion.p>
          ) : finished ? null : hintCost === null ? (
            <p className="text-sm text-muted">No hints on Hard. You've got this.</p>
          ) : (
            <Button variant="secondary" size="sm" onClick={onHint} disabled={!canUseHint(game)}>
              <BulbIcon /> Hint {hintCost > 0 ? `(costs ${hintCost} ${hintCost === 1 ? 'life' : 'lives'})` : '(free)'}
            </Button>
          )}
        </div>

        {finished && !showResult && (
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setShowResult(true)}>
              View result
            </Button>
            <Button onClick={onPlayAgain}>
              {game.mode === 'daily' ? 'Play classic' : 'Play again'} <ArrowIcon />
            </Button>
          </div>
        )}

        <Keyboard word={game.word} guessed={game.guessed} disabled={finished} onGuess={onGuess} />

        <p className="hidden text-sm text-muted sm:block">
          Tip: type letters on your keyboard{finished ? ' · press Enter for a new game' : ''}.
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement(game)}
      </p>

      {finished && showResult && (
        <GameOverModal
          game={game}
          stats={stats}
          onPlayAgain={onPlayAgain}
          onMenu={onMenu}
          onClose={() => setShowResult(false)}
        />
      )}
    </div>
  )
}
