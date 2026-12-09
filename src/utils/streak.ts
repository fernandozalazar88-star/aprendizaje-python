import { daysBetween, toDateKey } from './date'

/** Racha de días consecutivos jugando. `lastPlayed` es `YYYY-MM-DD`. */
export interface DailyStreak {
  current: number
  longest: number
  lastPlayed: string | null
}

export const EMPTY_STREAK: DailyStreak = { current: 0, longest: 0, lastPlayed: null }

/**
 * Actualiza la racha diaria al terminar una sesión:
 * - si ya jugó hoy, no cambia;
 * - si jugó ayer, suma un día;
 * - si hubo un hueco mayor, se reinicia en 1.
 */
export function updateDailyStreak(
  streak: DailyStreak,
  today: string = toDateKey(),
): { streak: DailyStreak; increased: boolean } {
  if (streak.lastPlayed === today) {
    return { streak, increased: false }
  }

  const playedYesterday = streak.lastPlayed !== null && daysBetween(streak.lastPlayed, today) === 1
  const current = playedYesterday ? streak.current + 1 : 1
  const next: DailyStreak = {
    current,
    longest: Math.max(streak.longest, current),
    lastPlayed: today,
  }
  return { streak: next, increased: true }
}

/** Racha que se muestra en pantalla: 0 si se perdió (no jugó hoy ni ayer). */
export function activeStreak(streak: DailyStreak, today: string = toDateKey()): number {
  if (!streak.lastPlayed) return 0
  return daysBetween(streak.lastPlayed, today) <= 1 ? streak.current : 0
}
