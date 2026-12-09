import {
  ACHIEVEMENTS,
  computeUnlockedAchievementIds,
} from '../data/achievements'
import type { Profile } from '../hooks/useProgress'
import { categoryLabel } from '../utils/categoryLabels'

interface ProgressPanelProps {
  profile: Profile
  dueReviewCount: number
  onReview: () => void
}

export function ProgressPanel({ profile, dueReviewCount, onReview }: ProgressPanelProps) {
  const totalCorrect = Object.values(profile.categories).reduce(
    (sum, category) => sum + category.correct,
    0,
  )
  const unlocked = new Set([
    ...profile.achievements,
    ...computeUnlockedAchievementIds({
      totalPoints: profile.totalPoints,
      longestStreak: profile.dailyStreak.longest,
      totalSessions: profile.sessions.length,
      reviewSessions: profile.sessions.filter((session) => session.mode === 'review').length,
      totalCorrect,
      levels: profile.levels,
      categories: profile.categories,
    }),
  ])

  const categoryEntries = Object.entries(profile.categories)
    .filter(([, stats]) => stats.total > 0)
    .sort((a, b) => b[1].total - a[1].total)

  const weakestCandidate = categoryEntries
    .filter(([, stats]) => stats.total >= 3)
    .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)[0]
  const weakest =
    weakestCandidate && weakestCandidate[1].correct / weakestCandidate[1].total < 0.8
      ? weakestCandidate
      : undefined

  return (
    <section className="progress-panel">
      {dueReviewCount > 0 ? (
        <button type="button" className="review-due-card" onClick={onReview}>
          <span className="review-due-icon">🔁</span>
          <span className="review-due-text">
            <strong>
              Repaso de hoy: {dueReviewCount} {dueReviewCount === 1 ? 'pregunta' : 'preguntas'}
            </strong>
            <small>Las que fallaste en sesiones anteriores, en el momento justo</small>
          </span>
          <span className="review-due-arrow">▶</span>
        </button>
      ) : (
        <div className="review-due-card empty">
          <span className="review-due-icon">✅</span>
          <span className="review-due-text">
            <strong>Sin repasos pendientes</strong>
            <small>Las preguntas que falles volverán aquí mañana</small>
          </span>
        </div>
      )}

      <h2 className="progress-heading">📈 Estadísticas por tema</h2>
      {categoryEntries.length === 0 ? (
        <p className="progress-empty">
          Juega tu primera sesión y verás tu precisión por tema.
        </p>
      ) : (
        <>
          <div className="category-stats">
            {categoryEntries.map(([category, stats]) => {
              const percent = Math.round((stats.correct / stats.total) * 100)
              return (
                <div className="category-stat" key={category}>
                  <div className="category-stat-header">
                    <span>{categoryLabel(category)}</span>
                    <span>
                      {stats.correct}/{stats.total} · {percent}%
                    </span>
                  </div>
                  <div className="category-track">
                    <div className="category-fill" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
          {weakest && (
            <p className="weak-topic">
              💪 Tu tema a reforzar: <strong>{categoryLabel(weakest[0])}</strong> (
              {Math.round((weakest[1].correct / weakest[1].total) * 100)}%)
            </p>
          )}
        </>
      )}

      <h2 className="progress-heading">
        🏆 Logros <span className="achievements-count">{unlocked.size}/{ACHIEVEMENTS.length}</span>
      </h2>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = unlocked.has(achievement.id)
          return (
            <div
              key={achievement.id}
              className={`achievement-card${isUnlocked ? '' : ' locked'}`}
              title={achievement.description}
            >
              <span className="achievement-icon">{isUnlocked ? achievement.icon : '🔒'}</span>
              <span className="achievement-title">{achievement.title}</span>
              <span className="achievement-description">{achievement.description}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
