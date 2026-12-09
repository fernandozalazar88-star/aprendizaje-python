import { useState } from 'react'
import { isSoundEnabled, playSound, setSoundEnabled } from '../utils/sound'

/** Botón para activar o silenciar los sonidos (la preferencia se guarda). */
export function SoundToggle() {
  const [enabled, setEnabled] = useState(isSoundEnabled)

  const handleClick = () => {
    const next = !enabled
    setSoundEnabled(next)
    setEnabled(next)
    if (next) playSound('click')
  }

  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={handleClick}
      aria-label={enabled ? 'Silenciar sonidos' : 'Activar sonidos'}
      title={enabled ? 'Silenciar sonidos' : 'Activar sonidos'}
    >
      {enabled ? '🔊' : '🔇'}
    </button>
  )
}
