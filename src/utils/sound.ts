/**
 * Sonidos sintetizados con Web Audio API: no requieren archivos de audio
 * ni conexión, y respetan la preferencia de silencio del usuario.
 */
const STORAGE_KEY = 'pyquiz-sound-v1'

export type SoundName = 'click' | 'correct' | 'wrong' | 'complete'

let audioContext: AudioContext | null = null
let enabled: boolean | null = null

export function isSoundEnabled(): boolean {
  if (enabled === null) {
    try {
      enabled = localStorage.getItem(STORAGE_KEY) !== 'off'
    } catch {
      enabled = true
    }
  }
  return enabled
}

export function setSoundEnabled(value: boolean): void {
  enabled = value
  try {
    localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off')
  } catch {
    // Sin almacenamiento: la preferencia dura lo que la sesión.
  }
}

function getContext(): AudioContext | null {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    if (!audioContext) audioContext = new Ctor()
    if (audioContext.state === 'suspended') {
      void audioContext.resume().catch(() => {})
    }
    return audioContext
  } catch {
    return null
  }
}

interface ToneOptions {
  frequency: number
  start?: number
  duration?: number
  type?: OscillatorType
  volume?: number
  endFrequency?: number
}

function playTone(
  context: AudioContext,
  { frequency, start = 0, duration = 0.15, type = 'sine', volume = 0.12, endFrequency }: ToneOptions,
): void {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const now = context.currentTime + start

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, now)
  if (endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration)
  }

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + duration + 0.05)
}

/**
 * Reproduce un sonido corto. `streak` sube el tono del acierto
 * para reforzar la racha (sin pasarse de 5 semitonos).
 */
export function playSound(name: SoundName, streak = 0): void {
  if (!isSoundEnabled()) return
  const context = getContext()
  if (!context) return

  try {
    switch (name) {
      case 'click':
        playTone(context, { frequency: 620, duration: 0.05, volume: 0.05 })
        break
      case 'correct': {
        const base = 523.25 * 2 ** (Math.min(Math.max(streak, 0), 5) / 12)
        playTone(context, { frequency: base, duration: 0.12 })
        playTone(context, { frequency: base * 1.25, start: 0.09, duration: 0.16 })
        break
      }
      case 'wrong':
        playTone(context, {
          frequency: 220,
          endFrequency: 130,
          duration: 0.28,
          type: 'triangle',
        })
        break
      case 'complete':
        ;[523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) =>
          playTone(context, { frequency, start: index * 0.11, duration: 0.2 }),
        )
        break
    }
  } catch {
    // Si el navegador bloquea el audio, la app sigue funcionando.
  }
}
