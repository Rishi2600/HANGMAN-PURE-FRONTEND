import { useId, type ReactNode } from 'react'
import { motion } from 'motion/react'

type Option<T extends string> = { value: T; label: ReactNode; title?: string }

type Props<T extends string> = {
  legend: string
  value: T
  options: readonly Option<T>[]
  onChange: (value: T) => void
}

/**
 * A generic, controlled radio group styled as pills. `T` is inferred from `options`.
 * The dark highlight is one shared element (`layoutId`), so Motion slides it from the old choice to the new one.
 */
export function ChoiceGroup<T extends string>({ legend, value, options, onChange }: Props<T>) {
  const name = useId()

  return (
    <fieldset>
      <legend className="mb-2.5 text-sm font-semibold text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value === option.value
          return (
            <label key={option.value} title={option.title} className="relative cursor-pointer">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="peer sr-only"
              />
              {checked && (
                <motion.span
                  layoutId={`${name}-pill`}
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                />
              )}
              <span
                className={`relative inline-block rounded-full border-2 px-4 py-2 font-semibold transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-kernel-edge ${checked ? 'border-transparent text-paper' : 'border-line bg-surface hover:border-ink'}`}
              >
                {option.label}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
