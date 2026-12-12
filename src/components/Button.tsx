import type { ComponentProps } from 'react'

const VARIANTS = {
  primary: 'bg-kernel text-kernel-ink shadow-key-kernel hover:brightness-105',
  secondary: 'border-2 border-line bg-surface text-ink shadow-key hover:bg-wash',
  // For use on an ink-coloured panel: same kernel fill, its edge flips to the ground so it still shows.
  inverse: 'bg-kernel text-kernel-ink shadow-[0_4px_0_var(--paper)] hover:brightness-105',
  ghost: 'text-ink hover:bg-wash',
}

const SIZES = {
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  sm: 'px-4 py-2 text-sm',
}

type Props = ComponentProps<'button'> & { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES }

/** A pill-shaped tactile button: it sits on a solid edge and sinks onto it when pressed (the `press` utility). */
export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      className={`press inline-flex items-center justify-center gap-2 rounded-full font-display font-bold tracking-tight disabled:cursor-not-allowed disabled:opacity-40 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...rest}
    />
  )
}
