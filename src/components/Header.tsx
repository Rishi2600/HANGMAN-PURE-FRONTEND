import type { MouseEvent, ReactNode } from 'react'
import { useSettings } from '../settings/settingsContext'
import { revealFrom } from '../lib/viewTransition'
import { BackIcon, MoonIcon, SoundOffIcon, SoundOnIcon, StatsIcon, SunIcon } from './Icons'
import { Pista } from './Pista'

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="press grid size-11 place-items-center rounded-full border-2 border-line bg-surface shadow-key-sm hover:bg-wash"
    >
      {children}
    </button>
  )
}

type Props = {
  /** When provided, a back arrow to the menu is shown. */
  onBack?: () => void
  onOpenStats: () => void
}

export function Header({ onBack, onOpenStats }: Props) {
  const { theme, soundOn, toggleTheme, toggleSound } = useSettings()

  // The new theme grows out of the button that was pressed (View Transitions API).
  function switchTheme(event: MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    revealFrom(box.left + box.width / 2, box.top + box.height / 2, toggleTheme)
  }

  return (
    <header className="flex items-center justify-between gap-2 py-4 sm:py-6">
      <div className="flex items-center gap-2">
        {onBack && (
          <IconButton label="Back to menu" onClick={onBack}>
            <BackIcon />
          </IconButton>
        )}
        <div className="flex items-center gap-2">
          <svg viewBox="-34 -4 68 108" className="h-10 w-auto -rotate-12" aria-hidden="true">
            <Pista parts={2} mood="calm" />
          </svg>
          <h1 className="font-display text-3xl leading-none font-extrabold tracking-[-0.03em] font-condensed sm:text-4xl">
            Hang<span className="text-kernel-edge dark:text-kernel">man</span>
          </h1>
        </div>
      </div>
      <nav className="flex items-center gap-2" aria-label="Settings">
        <IconButton label="Statistics" onClick={onOpenStats}>
          <StatsIcon />
        </IconButton>
        <IconButton label={soundOn ? 'Mute sounds' : 'Unmute sounds'} onClick={toggleSound}>
          {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
        </IconButton>
        <IconButton label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={switchTheme}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </IconButton>
      </nav>
    </header>
  )
}
