import { motion } from 'motion/react'

type Props = {
  word: string
  guessed: string[]
  /** Show the letters the player missed (used after a loss). */
  reveal: boolean
  /** Make the tiles do a Mexican wave (used after a win). */
  celebrate?: boolean
}

export function HangmanWord({ word, guessed, reveal, celebrate = false }: Props) {
  const pattern = [...word].map((l) => (guessed.includes(l) ? l : '_')).join(' ')
  // Long words get narrower tiles on phones so they fit on one or two lines.
  const size =
    word.length > 9 ? 'h-12 w-8 text-2xl sm:h-15 sm:w-11 sm:text-3xl' : 'h-14 w-10 text-3xl sm:h-18 sm:w-14 sm:text-4xl'

  return (
    <div>
      <p className="sr-only">
        Word with {word.length} letters: {pattern}
      </p>
      <div aria-hidden="true" className="flex flex-wrap justify-center gap-1.5 sm:gap-2" style={{ perspective: 600 }}>
        {[...word].map((letter, i) => {
          const found = guessed.includes(letter)
          const visible = found || reveal
          const tone = !visible
            ? 'border-line bg-surface shadow-key-sm'
            : found
              ? 'border-kernel-edge bg-kernel text-kernel-ink shadow-key-kernel'
              : 'border-skin/50 bg-skin-soft text-skin'
          return (
            // Index keys are fine here: the list never reorders and letters can repeat.
            <motion.span
              key={i}
              animate={celebrate ? { y: [0, -14, 0] } : { y: 0 }}
              transition={celebrate ? { delay: 0.5 + i * 0.06, duration: 0.45 } : undefined}
              className={`grid place-items-center rounded-xl border-2 font-mono font-bold uppercase transition-colors duration-300 ${size} ${tone}`}
            >
              {visible && (
                // The letter flips up into the tile like a split-flap display.
                <motion.span
                  initial={{ rotateX: -90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: found ? 0 : i * 0.05 }}
                  className="block"
                >
                  {letter}
                </motion.span>
              )}
            </motion.span>
          )
        })}
      </div>
    </div>
  )
}
