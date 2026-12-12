import { memo } from 'react'
import { motion } from 'motion/react'

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

type Props = {
  word: string
  guessed: string[]
  disabled: boolean
  onGuess: (letter: string) => void
}

// Raised keycaps that stay pressed in once used. Colour backs up shape, never replaces it:
// hits are filled kernel green, misses turn wine and get struck through.
const KEY_STYLES = {
  idle: 'border-line bg-surface text-ink shadow-key-sm hover:bg-wash hover:-translate-y-0.5',
  correct: 'translate-y-[3px] border-kernel-edge bg-kernel text-kernel-ink',
  wrong: 'translate-y-[3px] border-skin/30 bg-skin-soft text-skin line-through decoration-2',
}

// Every key is capped at a tenth of the row (minus gaps), so short rows don't stretch their keys.
// memo: the keyboard only re-renders when its props change, not on every parent render.
// That relies on `onGuess` being a stable function (see useStableCallback in App).
function KeyboardImpl({ word, guessed, disabled, onGuess }: Props) {
  return (
    <div className="flex w-full max-w-xl flex-col gap-1.5 sm:gap-2" role="group" aria-label="Letter keyboard">
      {ROWS.map((row) => (
        <div key={row} className="flex justify-center gap-1 sm:gap-1.5">
          {[...row].map((letter) => {
            const used = guessed.includes(letter)
            const state = !used ? 'idle' : word.includes(letter) ? 'correct' : 'wrong'
            return (
              <motion.button
                key={letter}
                type="button"
                onClick={() => onGuess(letter)}
                disabled={used || disabled}
                // Pop when the key changes state. Motion compares the keyframes, so it only runs on a change.
                animate={state === 'idle' ? { scale: 1 } : { scale: [1, 1.18, 1] }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.3 }}
                aria-label={`${letter.toUpperCase()}${used ? (state === 'correct' ? ', in the word' : ', not in the word') : ''}`}
                className={`h-13 min-w-0 max-w-[calc((100%-2.25rem)/10)] flex-1 basis-0 rounded-xl border-2 font-mono text-lg font-bold uppercase transition-[translate,box-shadow,background-color] duration-150 disabled:cursor-not-allowed sm:h-14 sm:max-w-13 sm:text-xl ${KEY_STYLES[state]} ${disabled && !used ? 'opacity-40' : ''}`}
              >
                {letter}
              </motion.button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export const Keyboard = memo(KeyboardImpl)
