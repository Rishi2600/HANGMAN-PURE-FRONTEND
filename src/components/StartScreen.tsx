import NumberFlow from '@number-flow/react'
import { motion, type Variants } from 'motion/react'
import { DIFFICULTIES, type Difficulty } from '../game/game'
import { dailyNumber, type DailyRecord } from '../game/daily'
import { CATEGORIES, type CategoryId } from '../game/words'
import { winRate, type Stats } from '../game/stats'
import { Button } from './Button'
import { ChoiceGroup } from './ChoiceGroup'
import { Countdown } from './Countdown'
import { ArrowIcon, CalendarIcon, FlameIcon, TrophyIcon } from './Icons'
import { Pista } from './Pista'
import type { Mood } from './pistaMood'

export type ClassicOptions = { category: CategoryId | 'any'; difficulty: Difficulty }

type Props = {
  today: string
  dailyStatus: DailyRecord['status'] | 'new'
  options: ClassicOptions
  onOptionsChange: (options: ClassicOptions) => void
  canResume: boolean
  stats: Stats
  onPlayClassic: () => void
  onResume: () => void
  onPlayDaily: () => void
}

const CATEGORY_OPTIONS = [
  { value: 'any' as const, label: 'Any' },
  ...CATEGORIES.map((c) => ({ value: c.id, label: c.label })),
]

const DIFFICULTY_OPTIONS = (Object.keys(DIFFICULTIES) as Difficulty[]).map((d) => ({
  value: d,
  label: DIFFICULTIES[d].label,
  title: DIFFICULTIES[d].blurb,
}))

const DAILY_CTA = {
  new: "Play today's word",
  playing: 'Resume daily',
  won: 'Solved · View result',
  lost: 'Missed · View result',
}

const HOW_TO = [
  'Guess one letter at a time.',
  'Every miss draws a piece of Pista.',
  'Spell the word before the whole pistachio hangs.',
]

const MOODS: { mood: Mood; label: string }[] = [
  { mood: 'calm', label: 'Plenty left' },
  { mood: 'nervous', label: '4 lives' },
  { mood: 'scared', label: '2 lives' },
  { mood: 'dead', label: 'Out' },
]

// Parent/child variants: the container staggers its tiles in, each tile rises on its own.
const grid: Variants = { show: { transition: { staggerChildren: 0.07 } } }
const tile: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 24 } },
}

const card = 'rounded-[2rem] p-6 sm:p-8'

export function StartScreen(props: Props) {
  const { today, dailyStatus, options, onOptionsChange, canResume, stats } = props

  return (
    <motion.div variants={grid} initial="hidden" animate="show" className="grid gap-4 pb-6 lg:grid-cols-12 lg:gap-5">
      <motion.section
        variants={tile}
        className={`${card} relative flex min-h-72 flex-col justify-end overflow-hidden bg-kernel-soft pt-40 sm:pt-8 lg:col-span-7 lg:min-h-96`}
      >
        <svg
          viewBox="-60 -40 120 190"
          className="absolute top-4 right-6 h-36 w-auto animate-bob sm:top-auto sm:right-2 sm:bottom-0 sm:h-72"
          aria-hidden="true"
        >
          <Pista mood="calm" waving />
        </svg>
        <h2 className="relative font-display text-5xl leading-[0.92] font-extrabold tracking-[-0.035em] font-condensed sm:text-7xl">
          <span className="block">Guess the word.</span>
          <span className="block text-kernel-edge dark:text-kernel">Save the pistachio.</span>
        </h2>
        <p className="relative mt-4 max-w-sm text-lg text-muted">
          Meet Pista. Every wrong letter brings the noose a little closer.
        </p>
      </motion.section>

      <motion.section
        variants={tile}
        className={`${card} flex flex-col justify-between gap-6 bg-ink text-paper lg:col-span-5`}
      >
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold opacity-75">
            <CalendarIcon width={16} height={16} /> No. {dailyNumber(today)}
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight font-condensed">Daily challenge</h2>
          <p className="mt-1 opacity-75">
            One word for everyone, every day.{' '}
            {dailyStatus === 'won' || dailyStatus === 'lost' ? (
              <>
                Next in <Countdown />
              </>
            ) : (
              'Medium difficulty.'
            )}
          </p>
        </div>
        <Button onClick={props.onPlayDaily} variant="inverse" size="lg" className="self-start">
          {DAILY_CTA[dailyStatus]}
        </Button>
      </motion.section>

      <motion.section
        variants={tile}
        className={`${card} flex flex-col gap-6 border-2 border-line bg-surface lg:col-span-7`}
      >
        <h2 className="font-display text-4xl font-extrabold tracking-tight font-condensed">Classic</h2>
        <ChoiceGroup
          legend="Category"
          value={options.category}
          options={CATEGORY_OPTIONS}
          onChange={(category) => onOptionsChange({ ...options, category })}
        />
        <div>
          <ChoiceGroup
            legend="Difficulty"
            value={options.difficulty}
            options={DIFFICULTY_OPTIONS}
            onChange={(difficulty) => onOptionsChange({ ...options, difficulty })}
          />
          <p className="mt-2.5 text-sm text-muted">{DIFFICULTIES[options.difficulty].blurb}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={props.onPlayClassic} size="lg" className="flex-1">
            {canResume ? 'New game' : 'Play'} <ArrowIcon />
          </Button>
          {canResume && (
            <Button variant="secondary" size="lg" onClick={props.onResume} className="flex-1">
              Resume
            </Button>
          )}
        </div>
      </motion.section>

      <motion.section variants={tile} className={`${card} flex flex-col bg-wash lg:col-span-5`}>
        {stats.played > 0 ? (
          <>
            <h2 className="font-display text-2xl font-extrabold tracking-tight font-condensed">Your run</h2>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {[
                { label: 'Streak', value: stats.currentStreak, icon: <FlameIcon /> },
                { label: 'Best score', value: stats.bestScore, icon: <TrophyIcon /> },
                { label: 'Win rate', value: winRate(stats), suffix: '%', icon: <ArrowIcon className="-rotate-45" /> },
              ].map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1 rounded-2xl bg-surface p-3">
                  <dt className="flex items-center gap-1 text-xs font-semibold text-muted">{s.label}</dt>
                  <dd className="flex items-center gap-1.5 font-mono text-3xl font-bold">
                    <span className="text-kernel-edge dark:text-kernel">{s.icon}</span>
                    <NumberFlow value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl font-extrabold tracking-tight font-condensed">How to play</h2>
            <ol className="mt-4 flex flex-col gap-3">
              {HOW_TO.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-kernel font-mono text-sm font-bold text-kernel-ink">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </>
        )}
        {/* Pista's four faces: how worried it gets as lives run out. */}
        <ul className="mt-auto grid grid-cols-4 gap-2 pt-6" aria-label="Pista's moods">
          {MOODS.map(({ mood, label }) => (
            <li key={mood} className="flex flex-col items-center gap-1 rounded-2xl bg-surface px-1 pt-3 pb-2">
              <svg viewBox="-34 -4 68 108" className="h-14 w-auto" aria-hidden="true">
                <Pista parts={2} mood={mood} />
              </svg>
              <span className="text-xs font-semibold text-muted">{label}</span>
            </li>
          ))}
        </ul>
      </motion.section>
    </motion.div>
  )
}
