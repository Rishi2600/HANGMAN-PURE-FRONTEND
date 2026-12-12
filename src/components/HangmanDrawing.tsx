import { memo } from 'react'
import { motion } from 'motion/react'
import { MAX_LIVES, type ActiveGame } from '../game/game'
import { Pista } from './Pista'
import { BODY_PARTS, moodFor } from './pistaMood'

// The gallows: 4 strokes, drawn first (and pre-drawn on harder difficulties, which have fewer lives).
const GALLOWS = [
  'M20 232 H180', // ground
  'M60 232 V20', // pole
  'M56 20 H144 M60 56 L96 20', // beam + brace
  'M140 20 V46', // rope
]
const TOTAL = GALLOWS.length + BODY_PARTS
const HANG_Y = 46
const STAND_Y = 89 // feet on the ground

type Props = { livesLeft: number; status: ActiveGame['status'] }

function HangmanDrawingImpl({ livesLeft, status }: Props) {
  const won = status === 'won'
  const lost = status === 'lost'
  const shown = Math.min(MAX_LIVES - livesLeft, TOTAL)
  // On a win Pista is saved whole, whatever had been drawn.
  const bodyParts = won ? BODY_PARTS : Math.max(0, shown - GALLOWS.length)

  return (
    <svg
      viewBox="0 0 200 240"
      role="img"
      aria-label={
        won ? 'Pista the pistachio, saved and celebrating' : `Hangman drawing: ${shown} of ${TOTAL} parts drawn`
      }
      className="h-60 w-auto overflow-visible sm:h-80 lg:h-[26rem]"
      fill="none"
      strokeLinecap="round"
    >
      <g className="stroke-husk" strokeWidth={7}>
        {GALLOWS.slice(0, Math.min(shown, GALLOWS.length)).map((d) => (
          <motion.path
            key={d}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        ))}
        {/* After a win the empty noose is left swinging. */}
        {won && shown >= GALLOWS.length && <circle cx={140} cy={53} r={7} strokeWidth={4} />}
      </g>

      {bodyParts > 0 && (
        <motion.g
          initial={false}
          animate={won ? { x: 140, y: [HANG_Y, STAND_Y, STAND_Y - 22, STAND_Y] } : { x: 140, y: HANG_Y }}
          transition={won ? { duration: 0.9, times: [0, 0.45, 0.7, 1], ease: 'easeOut' } : { duration: 0 }}
        >
          <g
            className={lost ? 'animate-sway' : won ? '' : 'animate-[sway_4s_ease-in-out_infinite]'}
            // fill-box: the pivot is measured on Pista's own outline, so 50% 0 is the knot at the top of the shell.
            style={{ transformOrigin: '50% 0', transformBox: 'fill-box' }}
          >
            <Pista parts={bodyParts} mood={moodFor(livesLeft, status)} />
          </g>
        </motion.g>
      )}
    </svg>
  )
}

export const HangmanDrawing = memo(HangmanDrawingImpl)
