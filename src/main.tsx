import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'
import { SettingsProvider } from './settings/SettingsProvider.tsx'
// Self-hosted variable fonts: bundled by Vite and precached by the service worker, so they work offline.
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/jetbrains-mono'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <SettingsProvider>
        {/* Honour the OS "reduce motion" setting for every Motion animation in the tree. */}
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </SettingsProvider>
    </ErrorBoundary>
  </StrictMode>,
)
