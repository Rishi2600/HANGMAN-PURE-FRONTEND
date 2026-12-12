import { useCallback } from 'react'
import { buzz } from '../lib/haptics'
import { SOUNDS, type SoundName } from '../lib/sound'
import { useSettings } from '../settings/settingsContext'

/** Returns a stable `play(name)`: a synthesised sound plus a matching vibration. Both respect the mute setting. */
export function useSound() {
  const { soundOn } = useSettings()
  return useCallback(
    (name: SoundName) => {
      if (!soundOn) return
      SOUNDS[name]()
      buzz(name)
    },
    [soundOn],
  )
}
