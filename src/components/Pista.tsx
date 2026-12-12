import { motion, type Transition } from 'motion/react'
import { BODY_PARTS, type Mood } from './pistaMood'

type Props = {
  /** How many of the 6 body parts are drawn: shell, kernel face, arms ×2, legs ×2. */
  parts?: number
  mood?: Mood
  /** Wave the right arm (used on the menu). */
  waving?: boolean
}

// Local coordinates: (0, 0) is the top of the shell, where the rope ties on. The shell is 100 tall.
const SHELL = 'M0 0 C24 0 32 40 30 64 C28 90 14 100 0 100 C-14 100 -28 90 -30 64 C-32 40 -24 0 0 0 Z'
const KERNEL = 'M0 12 C17 15 22 40 17 60 C11 75 -11 75 -17 60 C-22 40 -17 15 0 12 Z'
const LIMBS = [
  'M-27 58 L-48 80', // left arm
  'M27 58 L48 80', // right arm
  'M-10 99 L-15 138 L-22 140', // left leg + foot
  'M10 99 L15 138 L22 140', // right leg + foot
]
const WAVE_ARM = 'M27 58 L46 36'

const pop: Transition = { type: 'spring', stiffness: 380, damping: 16 }
const draw: Transition = { duration: 0.4, ease: 'easeOut' }

function Face({ mood }: { mood: Mood }) {
  const eye = (x: number) => {
    if (mood === 'dead') return <path key={x} d={`M${x - 4} 34 l8 8 m0 -8 l-8 8`} className="stroke-skin" strokeWidth={3} />
    if (mood === 'happy') return <path key={x} d={`M${x - 5} 40 q5 -7 10 0`} strokeWidth={3} fill="none" />
    const r = mood === 'scared' ? 4.5 : 3.2
    return (
      // Calm eyes blink now and then; scaleY squashes them shut for a frame.
      <motion.ellipse
        key={x}
        cx={x}
        cy={38}
        rx={r}
        ry={r}
        className="fill-nut-line"
        stroke="none"
        style={{ originY: '38px' }}
        animate={mood === 'calm' ? { scaleY: [1, 1, 0.1, 1] } : { scaleY: 1 }}
        transition={mood === 'calm' ? { duration: 4, times: [0, 0.92, 0.96, 1], repeat: Infinity } : undefined}
      />
    )
  }
  const mouth = {
    calm: 'M-6 52 q6 5 12 0',
    happy: 'M-9 50 q9 12 18 0 z',
    nervous: 'M-7 54 q3.5 -3 7 0 t7 0',
    scared: 'M-4 55 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0',
    dead: 'M-7 55 h14',
  }[mood]
  return (
    <g className="stroke-nut-line" strokeLinecap="round" strokeLinejoin="round">
      {eye(-7)}
      {eye(7)}
      {(mood === 'nervous' || mood === 'scared') && <path d="M-12 30 l7 -4 M12 30 l-7 -4" strokeWidth={2.5} />}
      <path d={mouth} strokeWidth={3} className={mood === 'happy' || mood === 'scared' ? 'fill-skin' : ''} fill="none" />
      {mood === 'scared' && (
        <motion.path
          d="M24 22 q4 7 0 9 q-4 -2 0 -9z"
          className="fill-surface"
          strokeWidth={2}
          animate={{ y: [0, 6, 0], opacity: [1, 0.6, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      )}
    </g>
  )
}

/** Pista the pistachio: the character drawn piece by piece as lives are lost. Rendered inside an <svg>. */
export function Pista({ parts = BODY_PARTS, mood = 'calm', waving = false }: Props) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <g className="stroke-ink" strokeWidth={5}>
        {LIMBS.map((d, i) =>
          parts > i + 2 && !(waving && i === 1) ? (
            <motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={draw} />
          ) : null,
        )}
        {waving && parts > 3 && (
          <motion.path
            d={WAVE_ARM}
            style={{ originX: '27px', originY: '58px' }}
            animate={{ rotate: [0, -18, 6, -18, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
          />
        )}
      </g>
      {parts > 0 && (
        <motion.path
          d={SHELL}
          className="fill-shell stroke-nut-line"
          strokeWidth={4}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ originY: '0px' }}
          transition={pop}
        />
      )}
      {parts > 1 && (
        <motion.g initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={pop}>
          {/* The kernel shows through the split shell, rimmed by its papery wine skin. */}
          <path d={KERNEL} className="fill-kernel stroke-skin" strokeWidth={3} />
          <Face mood={mood} />
        </motion.g>
      )}
    </g>
  )
}
