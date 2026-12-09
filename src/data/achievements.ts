import { LEVELS, PASS_THRESHOLD } from './levels'

export interface CategoryStatsLike {
  correct: number
  total: number
}

export interface AchievementStats {
  totalPoints: number
  longestStreak: number
  totalSessions: number
  reviewSessions: number
  totalCorrect: number
  levels: Record<number, { bestAccuracy: number }>
  categories: Record<string, CategoryStatsLike>
}

export interface Achievement {
  id: string
  icon: string
  title: string
  description: string
  check: (stats: AchievementStats) => boolean
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-steps',
    icon: '🌱',
    title: 'Primeros pasos',
    description: 'Completa tu primera sesión',
    check: (stats) => stats.totalSessions >= 1,
  },
  {
    id: 'perfect-level',
    icon: '🎯',
    title: 'Perfección',
    description: 'Completa un nivel con 100% de aciertos',
    check: (stats) => Object.values(stats.levels).some((level) => level.bestAccuracy >= 1),
  },
  {
    id: 'category-master',
    icon: '🧠',
    title: 'Maestro de un tema',
    description: '80% o más en una categoría con al menos 10 preguntas',
    check: (stats) =>
      Object.values(stats.categories).some(
        (category) => category.total >= 10 && category.correct / category.total >= 0.8,
      ),
  },
  {
    id: 'reviewer',
    icon: '🔁',
    title: 'Repaso hecho',
    description: 'Completa tu primer repaso espaciado',
    check: (stats) => stats.reviewSessions >= 1,
  },
  {
    id: 'points-100',
    icon: '⭐',
    title: '100 puntos',
    description: 'Acumula 100 puntos',
    check: (stats) => stats.totalPoints >= 100,
  },
  {
    id: 'points-500',
    icon: '💎',
    title: '500 puntos',
    description: 'Acumula 500 puntos',
    check: (stats) => stats.totalPoints >= 500,
  },
  {
    id: 'answers-100',
    icon: '🎯',
    title: '100 aciertos',
    description: 'Responde bien 100 preguntas',
    check: (stats) => stats.totalCorrect >= 100,
  },
  {
    id: 'streak-3',
    icon: '🔥',
    title: 'Racha de 3 días',
    description: 'Juega 3 días seguidos',
    check: (stats) => stats.longestStreak >= 3,
  },
  {
    id: 'streak-7',
    icon: '🌋',
    title: 'Racha de 7 días',
    description: 'Juega 7 días seguidos',
    check: (stats) => stats.longestStreak >= 7,
  },
  {
    id: 'persistent',
    icon: '🦾',
    title: 'Constancia',
    description: 'Completa 10 sesiones',
    check: (stats) => stats.totalSessions >= 10,
  },
  {
    id: 'all-levels',
    icon: '🏆',
    title: 'Pythonista',
    description: 'Supera los 5 niveles',
    check: (stats) =>
      LEVELS.every((level) => (stats.levels[level.id]?.bestAccuracy ?? 0) >= PASS_THRESHOLD),
  },
]

export function getAchievementById(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((achievement) => achievement.id === id)
}

/** IDs de logros desbloqueados según las estadísticas dadas. */
export function computeUnlockedAchievementIds(stats: AchievementStats): string[] {
  return ACHIEVEMENTS.filter((achievement) => achievement.check(stats)).map(
    (achievement) => achievement.id,
  )
}
