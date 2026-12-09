import { useCallback, useState } from 'react'
import { PASS_THRESHOLD } from '../data/levels'
import { EMPTY_STREAK, updateDailyStreak, type DailyStreak } from '../utils/streak'

export interface LevelProgress {
  bestAccuracy: number
  attempts: number
}

export interface Profile {
  levels: Record<number, LevelProgress>
  totalPoints: number
  dailyStreak: DailyStreak
}

export interface SessionStats {
  correct: number
  total: number
  points: number
}

export interface SessionOutcome {
  passed: boolean
  accuracy: number
  firstCompletion: boolean
  unlockedNext: boolean
  streakIncreased: boolean
  dailyStreak: DailyStreak
}

const STORAGE_KEY = 'pyquiz-profile-v1'

const EMPTY_PROFILE: Profile = {
  levels: {},
  totalPoints: 0,
  dailyStreak: EMPTY_STREAK,
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

/** Descarta entradas con forma inesperada: localStorage puede estar corrupto o manipulado. */
function sanitizeLevels(value: unknown): Record<number, LevelProgress> {
  if (!isRecord(value)) return {}
  const levels: Record<number, LevelProgress> = {}
  for (const [key, entry] of Object.entries(value)) {
    const levelId = Number(key)
    if (!Number.isInteger(levelId) || levelId <= 0 || !isRecord(entry)) continue
    levels[levelId] = {
      bestAccuracy: Math.min(Math.max(toNumber(entry.bestAccuracy), 0), 1),
      attempts: Math.max(Math.floor(toNumber(entry.attempts)), 0),
    }
  }
  return levels
}

function sanitizeStreak(value: unknown): DailyStreak {
  if (!isRecord(value)) return EMPTY_STREAK
  const current = Math.max(Math.floor(toNumber(value.current)), 0)
  const longest = Math.max(Math.floor(toNumber(value.longest)), current)
  const lastPlayed =
    typeof value.lastPlayed === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.lastPlayed)
      ? value.lastPlayed
      : null
  return { current, longest, lastPlayed }
}

function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_PROFILE
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return EMPTY_PROFILE
    return {
      levels: sanitizeLevels(parsed.levels),
      totalPoints: Math.max(Math.floor(toNumber(parsed.totalPoints)), 0),
      dailyStreak: sanitizeStreak(parsed.dailyStreak),
    }
  } catch {
    return EMPTY_PROFILE
  }
}

function saveProfile(profile: Profile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // Sin almacenamiento disponible: la app sigue funcionando en memoria.
  }
}

export function useProgress() {
  const [profile, setProfile] = useState<Profile>(loadProfile)

  const isLevelCompleted = useCallback(
    (levelId: number) => (profile.levels[levelId]?.bestAccuracy ?? 0) >= PASS_THRESHOLD,
    [profile.levels],
  )

  /**
   * Registra el resultado de una sesión y devuelve un resumen para la pantalla
   * de resultados. Se calcula fuera del updater para evitar efectos dobles.
   */
  const recordSession = useCallback(
    (levelId: number, stats: SessionStats, hasNextLevel: boolean): SessionOutcome => {
      const accuracy = stats.total > 0 ? stats.correct / stats.total : 0
      const passed = accuracy >= PASS_THRESHOLD
      const previous = profile.levels[levelId]
      const firstCompletion = passed && (previous?.bestAccuracy ?? 0) < PASS_THRESHOLD

      const { streak, increased } = updateDailyStreak(profile.dailyStreak)

      const nextProfile: Profile = {
        levels: {
          ...profile.levels,
          [levelId]: {
            bestAccuracy: Math.max(previous?.bestAccuracy ?? 0, accuracy),
            attempts: (previous?.attempts ?? 0) + 1,
          },
        },
        totalPoints: profile.totalPoints + stats.points,
        dailyStreak: streak,
      }

      saveProfile(nextProfile)
      setProfile(nextProfile)

      return {
        passed,
        accuracy,
        firstCompletion,
        unlockedNext: firstCompletion && hasNextLevel,
        streakIncreased: increased,
        dailyStreak: streak,
      }
    },
    [profile],
  )

  const resetProgress = useCallback(() => {
    saveProfile(EMPTY_PROFILE)
    setProfile(EMPTY_PROFILE)
  }, [])

  return { profile, isLevelCompleted, recordSession, resetProgress }
}
