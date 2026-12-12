import { Component, type ErrorInfo, type ReactNode } from 'react'
import { clearStorage } from '../lib/storage'

type Props = { children: ReactNode }
type State = { error: Error | null }

/**
 * Error boundaries must be class components: there is no hook equivalent of
 * getDerivedStateFromError / componentDidCatch.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Hangman crashed:', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="rounded-full bg-skin-soft px-3 py-1 text-sm font-semibold text-skin">Error</p>
        <h1 className="font-display text-5xl font-extrabold tracking-tight font-condensed">Something snapped.</h1>
        <p className="text-muted">
          The game hit an unexpected error. Reloading usually fixes it. If not, reset your saved data.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => location.reload()}
            className="press rounded-full bg-kernel px-6 py-3 font-bold text-kernel-ink shadow-key-kernel"
          >
            Reload
          </button>
          <button
            type="button"
            onClick={() => {
              clearStorage()
              location.reload()
            }}
            className="press rounded-full border-2 border-line bg-surface px-6 py-3 font-bold shadow-key"
          >
            Reset data
          </button>
        </div>
      </main>
    )
  }
}
