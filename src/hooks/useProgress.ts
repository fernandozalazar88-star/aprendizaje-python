import { useCallback, useState } from 'react'
import {
  ACHIEVEMENTS,
  computeUnlockedAchievementIds,
  getAchievementById,
  type Achievement,
  type AchievementStats,
} from '../data/achievements'
import { LEVELS, PASS_THRESHOLD } from '../data/levels'
import { QUESTIONS } from '../data/questions'
import type { AnswerRecord, SessionMode } from '../types/session'
import { CATEGORY_LABELS } from '../utils/categoryLabels'
import { addDays, toDateKey } from '../utils/date'
import { EMPTY_STREAK, updateDailyStreak, type DailyStreak } from '../utils/streak'

export interface LevelProgress {
  bestAccuracy: number
  attempts: number
}

export interface CategoryStats {
  correct: number
  total: number
}

/** Pregunta pendiente de repaso espaciado. `stage` indexa REVIEW_INTERVALS. */
export interface ReviewItem {
  questionId: string
  levelId: number
  dueDate: string
  stage: number
}

export interface SessionRecord {
  date: string
  levelId: number
  mode: SessionMode
  correct: number
  total: number
  points: number
}

export interface Profile {
  levels: Record<number, LevelProgress>
  totalPoints: number
  dailyStreak: DailyStreak
  categories: Record<string, CategoryStats>
  reviewItems: ReviewItem[]
  sessions: SessionRecord[]
  achievements: string[]
}

export interface SessionStats {
  correct: number
  total: number
  points: number
  answers: AnswerRecord[]
}

export interface SessionOutcome {
  mode: SessionMode
  passed: boolean
  accuracy: number
  firstCompletion: boolean
  unlockedNext: boolean
  streakIncreased: boolean
  dailyStreak: DailyStreak
  newAchievements: Achievement[]
}

/** Días hasta el siguiente repaso según la etapa: 1 → 3 → 7 → 16 → dominada. */
export const REVIEW_INTERVALS = [1, 3, 7, 16]

const STORAGE_KEY = 'pyquiz-profile-v1'
const MAX_SESSIONS = 200

const EMPTY_PROFILE: Profile = {
  levels: {},
  totalPoints: 0,
  dailyStreak: EMPTY_STREAK,
  categories: {},
  reviewItems: [],
  sessions: [],
  achievements: [],
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function toCount(value: unknown): number {
  return Math.min(Math.max(Math.floor(toNumber(value)), 0), Number.MAX_SAFE_INTEGER)
}

function isDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  if (month < 1 || month > 12 || day < 1 || day > 31) return false
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}

/** Descarta entradas con forma inesperada: localStorage puede estar corrupto o manipulado. */
function sanitizeLevels(value: unknown): Record<number, LevelProgress> {
  if (!isRecord(value)) return {}
  const levels: Record<number, LevelProgress> = {}
  for (const [key, entry] of Object.entries(value)) {
    const levelId = Number(key)
    if (!Number.isInteger(levelId) || levelId < 1 || levelId > LEVELS.length || !isRecord(entry)) continue
    levels[levelId] = {
      bestAccuracy: Math.min(Math.max(toNumber(entry.bestAccuracy), 0), 1),
      attempts: toCount(entry.attempts),
    }
  }
  return levels
}

function sanitizeStreak(value: unknown): DailyStreak {
  if (!isRecord(value)) return EMPTY_STREAK
  const current = toCount(value.current)
  const longest = Math.max(toCount(value.longest), current)
  const lastPlayed = isDateKey(value.lastPlayed) ? value.lastPlayed : null
  return { current, longest, lastPlayed }
}

function sanitizeCategories(value: unknown): Record<string, CategoryStats> {
  if (!isRecord(value)) return {}
  const categories: Record<string, CategoryStats> = {}
  for (const [category, entry] of Object.entries(value)) {
    if (!category || !Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, category)) continue
    if (!isRecord(entry)) continue
    const total = toCount(entry.total)
    const correct = Math.min(toCount(entry.correct), total)
    if (total > 0) categories[category] = { correct, total }
  }
  return categories
}

function sanitizeReviewItems(value: unknown): ReviewItem[] {
  if (!Array.isArray(value)) return []
  const validQuestionIds = new Set(QUESTIONS.map((question) => question.id))
  const items: ReviewItem[] = []
  const seen = new Set<string>()
  for (const entry of value) {
    if (!isRecord(entry)) continue
    const questionId = entry.questionId
    const levelId = Number(entry.levelId)
    if (typeof questionId !== 'string' || !validQuestionIds.has(questionId)) continue
    if (seen.has(questionId)) continue
    if (!Number.isInteger(levelId) || levelId < 1 || levelId > LEVELS.length) continue
    if (!isDateKey(entry.dueDate)) continue
    seen.add(questionId)
    items.push({
      questionId,
      levelId,
      dueDate: entry.dueDate,
      stage: Math.min(toCount(entry.stage), REVIEW_INTERVALS.length - 1),
    })
  }
  // Una pregunta del banco como máximo: 50 ítems legítimos.
  return items.slice(0, QUESTIONS.length)
}

function sanitizeSessions(value: unknown): SessionRecord[] {
  if (!Array.isArray(value)) return []
  const sessions: SessionRecord[] = []
  for (const entry of value) {
    if (!isRecord(entry) || !isDateKey(entry.date)) continue
    const total = toCount(entry.total)
    const mode: SessionMode = entry.mode === 'review' ? 'review' : 'level'
    sessions.push({
      date: entry.date,
      levelId: toCount(entry.levelId),
      mode,
      correct: Math.min(toCount(entry.correct), total),
      total,
      points: toCount(entry.points),
    })
  }
  return sessions.slice(-MAX_SESSIONS)
}

function sanitizeAchievements(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const ids: string[] = []
  for (const entry of value) {
    if (typeof entry === 'string' && getAchievementById(entry) && !ids.includes(entry)) {
      ids.push(entry)
    }
  }
  return ids
}

function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_PROFILE
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return EMPTY_PROFILE
    return {
      levels: sanitizeLevels(parsed.levels),
      totalPoints: toCount(parsed.totalPoints),
      dailyStreak: sanitizeStreak(parsed.dailyStreak),
      categories: sanitizeCategories(parsed.categories),
      reviewItems: sanitizeReviewItems(parsed.reviewItems),
      sessions: sanitizeSessions(parsed.sessions),
      achievements: sanitizeAchievements(parsed.achievements),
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

function buildAchievementStats(profile: Profile): AchievementStats {
  return {
    totalPoints: profile.totalPoints,
    longestStreak: profile.dailyStreak.longest,
    totalSessions: profile.sessions.length,
    reviewSessions: profile.sessions.filter((session) => session.mode === 'review').length,
    totalCorrect: Object.values(profile.categories).reduce(
      (sum, category) => sum + category.correct,
      0,
    ),
    levels: profile.levels,
    categories: profile.categories,
  }
}

/**
 * Actualiza categorías y cola de repaso con las respuestas de una sesión.
 * Fallo → repaso mañana. Acierto de una pregunta en cola → siguiente intervalo
 * (o dominada si ya estaba en la última etapa). Acierto sin cola → nada.
 */
function applyAnswers(
  profile: Profile,
  answers: AnswerRecord[],
  today: string,
): { categories: Record<string, CategoryStats>; reviewItems: ReviewItem[] } {
  const categories: Record<string, CategoryStats> = { ...profile.categories }
  const reviewById = new Map(profile.reviewItems.map((item) => [item.questionId, item]))

  for (const answer of answers) {
    const { question } = answer
    const previous = categories[question.category] ?? { correct: 0, total: 0 }
    categories[question.category] = {
      correct: previous.correct + (answer.isCorrect ? 1 : 0),
      total: previous.total + 1,
    }

    if (!answer.isCorrect) {
      reviewById.set(question.id, {
        questionId: question.id,
        levelId: question.levelId,
        dueDate: addDays(today, REVIEW_INTERVALS[0]),
        stage: 0,
      })
    } else {
      const item = reviewById.get(question.id)
      if (!item) continue
      if (item.stage >= REVIEW_INTERVALS.length - 1) {
        reviewById.delete(question.id)
      } else {
        const nextStage = item.stage + 1
        reviewById.set(question.id, {
          ...item,
          stage: nextStage,
          dueDate: addDays(today, REVIEW_INTERVALS[nextStage]),
        })
      }
    }
  }

  return { categories, reviewItems: [...reviewById.values()] }
}

/** Calcula logros nuevos del perfil resultante y deja el perfil completo. */
function finalizeProfile(
  base: Omit<Profile, 'achievements'>,
  previouslyUnlocked: string[],
): { profile: Profile; newAchievements: Achievement[] } {
  const unlockedIds = computeUnlockedAchievementIds(buildAchievementStats({ ...base, achievements: [] }))
  const allUnlocked = new Set([...previouslyUnlocked, ...unlockedIds])
  const achievements = ACHIEVEMENTS.filter((achievement) => allUnlocked.has(achievement.id)).map(
    (achievement) => achievement.id,
  )
  const newAchievements = ACHIEVEMENTS.filter(
    (achievement) =>
      unlockedIds.includes(achievement.id) && !previouslyUnlocked.includes(achievement.id),
  )
  return { profile: { ...base, achievements }, newAchievements }
}

export function useProgress() {
  const [profile, setProfile] = useState<Profile>(loadProfile)

  const isLevelCompleted = useCallback(
    (levelId: number) => (profile.levels[levelId]?.bestAccuracy ?? 0) >= PASS_THRESHOLD,
    [profile.levels],
  )

  /**
   * Registra el resultado de una sesión de nivel y devuelve un resumen para la
   * pantalla de resultados. Se calcula fuera del updater para evitar efectos dobles.
   */
  const recordSession = useCallback(
    (levelId: number, stats: SessionStats, hasNextLevel: boolean): SessionOutcome => {
      const accuracy = stats.total > 0 ? stats.correct / stats.total : 0
      const passed = accuracy >= PASS_THRESHOLD
      const previous = profile.levels[levelId]
      const firstCompletion = passed && (previous?.bestAccuracy ?? 0) < PASS_THRESHOLD

      const today = toDateKey()
      const { streak, increased } = updateDailyStreak(profile.dailyStreak, today)
      const { categories, reviewItems } = applyAnswers(profile, stats.answers, today)

      const { profile: nextProfile, newAchievements } = finalizeProfile(
        {
          levels: {
            ...profile.levels,
            [levelId]: {
              bestAccuracy: Math.max(previous?.bestAccuracy ?? 0, accuracy),
              attempts: (previous?.attempts ?? 0) + 1,
            },
          },
          totalPoints: profile.totalPoints + stats.points,
          dailyStreak: streak,
          categories,
          reviewItems,
          sessions: [
            ...profile.sessions,
            { date: today, levelId, mode: 'level' as const, correct: stats.correct, total: stats.total, points: stats.points },
          ].slice(-MAX_SESSIONS),
        },
        profile.achievements,
      )

      saveProfile(nextProfile)
      setProfile(nextProfile)

      return {
        mode: 'level',
        passed,
        accuracy,
        firstCompletion,
        unlockedNext: firstCompletion && hasNextLevel,
        streakIncreased: increased,
        dailyStreak: streak,
        newAchievements,
      }
    },
    [profile],
  )

  /** Registra una sesión de repaso espaciado (sin puntos ni progreso de nivel). */
  const recordReviewSession = useCallback(
    (stats: SessionStats): SessionOutcome => {
      const accuracy = stats.total > 0 ? stats.correct / stats.total : 0
      const today = toDateKey()
      const { streak, increased } = updateDailyStreak(profile.dailyStreak, today)
      const { categories, reviewItems } = applyAnswers(profile, stats.answers, today)

      const { profile: nextProfile, newAchievements } = finalizeProfile(
        {
          levels: profile.levels,
          totalPoints: profile.totalPoints,
          dailyStreak: streak,
          categories,
          reviewItems,
          sessions: [
            ...profile.sessions,
            { date: today, levelId: 0, mode: 'review' as const, correct: stats.correct, total: stats.total, points: 0 },
          ].slice(-MAX_SESSIONS),
        },
        profile.achievements,
      )

      saveProfile(nextProfile)
      setProfile(nextProfile)

      return {
        mode: 'review',
        passed: accuracy >= PASS_THRESHOLD,
        accuracy,
        firstCompletion: false,
        unlockedNext: false,
        streakIncreased: increased,
        dailyStreak: streak,
        newAchievements,
      }
    },
    [profile],
  )

  const resetProgress = useCallback(() => {
    saveProfile(EMPTY_PROFILE)
    setProfile(EMPTY_PROFILE)
  }, [])

  return { profile, isLevelCompleted, recordSession, recordReviewSession, resetProgress }
}
