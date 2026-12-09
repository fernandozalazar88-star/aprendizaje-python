import { PASS_THRESHOLD } from '../data/levels'
import type { SessionOutcome } from '../hooks/useProgress'
import type { LevelDefinition } from '../types/question'
import type { SessionSummary } from '../types/session'
import { categoryLabel } from '../utils/categoryLabels'
import { RichText } from './RichText'

const CONFETTI_PIECES = Array.from({ length: 16 }, (_, index) => index)

interface ResultsScreenProps {
  level: LevelDefinition
  summary: SessionSummary
  outcome: SessionOutcome
  onRetry: () => void
  onBackToLevels: () => void
  onNextLevel: () => void
}

export function ResultsScreen({
  level,
  summary,
  outcome,
  onRetry,
  onBackToLevels,
  onNextLevel,
}: ResultsScreenProps) {
  const isReviewSession = summary.mode === 'review'
  const percent = summary.total > 0 ? Math.round((summary.correct / summary.total) * 100) : 0
  const wrongAnswers = summary.answers.filter((answer) => !answer.isCorrect)
  const threshold = Math.round(PASS_THRESHOLD * 100)

  const categoryBreakdown = Object.entries(
    summary.answers.reduce<Record<string, { correct: number; total: number }>>((acc, answer) => {
      const category = answer.question.category
      const previous = acc[category] ?? { correct: 0, total: 0 }
      acc[category] = {
        correct: previous.correct + (answer.isCorrect ? 1 : 0),
        total: previous.total + 1,
      }
      return acc
    }, {}),
  )

  const heroTitle = isReviewSession
    ? outcome.passed
      ? '¡Repaso completado!'
      : 'Repaso terminado'
    : outcome.passed
      ? '¡Nivel superado!'
      : 'Casi lo logras'
  const heroSubtitle = isReviewSession
    ? outcome.passed
      ? 'Reforzaste las preguntas que tenías pendientes. ¡Así se aprende!'
      : 'Las que falles seguirán volviendo mañana. ¡No pasa nada!'
    : outcome.passed
      ? outcome.firstCompletion
        ? `Completaste «${level.name}» por primera vez.`
        : `Ya habías superado «${level.name}»; ¡mejoraste tu marca!`
      : `Necesitas al menos ${threshold}% de aciertos para superar «${level.name}».`

  return (
    <div className="results-screen">
      <section className={`results-hero${outcome.passed ? ' passed' : ''}`}>
        {outcome.passed && (
          <div className="confetti" aria-hidden="true">
            {CONFETTI_PIECES.map((index) => (
              <span
                key={index}
                style={{
                  left: `${(index * 37) % 100}%`,
                  background: `hsl(${(index * 47) % 360} 80% 60%)`,
                  animationDelay: `${(index % 8) * 0.12}s`,
                }}
              />
            ))}
          </div>
        )}
        <span className="result-emoji">
          {isReviewSession ? '🔁' : outcome.passed ? '🎉' : '💪'}
        </span>
        <h1>{heroTitle}</h1>
        <p className="results-subtitle">{heroSubtitle}</p>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">
            {summary.correct}/{summary.total}
          </span>
          <span className="stat-label">Aciertos</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{percent}%</span>
          <span className="stat-label">Precisión</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">⚡ {summary.longestStreak}</span>
          <span className="stat-label">Mejor racha</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">+{summary.points}</span>
          <span className="stat-label">Puntos</span>
        </div>
      </section>

      <section className="streak-banner">
        <span className="streak-flame">🔥</span>
        <div>
          <p className="streak-title">
            Racha de {outcome.dailyStreak.current}{' '}
            {outcome.dailyStreak.current === 1 ? 'día' : 'días'}
          </p>
          <p className="streak-note">
            {outcome.streakIncreased
              ? '¡Sumaste un día más a tu racha!'
              : 'Ya contamos tu sesión de hoy. Vuelve mañana para seguir la racha.'}
          </p>
        </div>
      </section>

      {outcome.unlockedNext && (
        <div className="unlock-banner">🔓 Desbloqueaste el siguiente nivel</div>
      )}

      {outcome.newAchievements.length > 0 && (
        <section className="new-achievements">
          <h2>🏆 ¡Logro{outcome.newAchievements.length > 1 ? 's' : ''} desbloqueado{outcome.newAchievements.length > 1 ? 's' : ''}!</h2>
          {outcome.newAchievements.map((achievement) => (
            <div className="new-achievement-item" key={achievement.id}>
              <span className="achievement-icon">{achievement.icon}</span>
              <div>
                <p className="new-achievement-title">{achievement.title}</p>
                <p className="new-achievement-description">{achievement.description}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {categoryBreakdown.length > 0 && (
        <section className="session-categories">
          <h2>Por tema en esta sesión</h2>
          <div className="session-category-chips">
            {categoryBreakdown.map(([category, stats]) => (
              <span className="chip chip-points" key={category}>
                {categoryLabel(category)} {stats.correct}/{stats.total}
              </span>
            ))}
          </div>
        </section>
      )}

      {wrongAnswers.length > 0 && (
        <section className="mistakes">
          <h2>Repasa lo que fallaste</h2>
          {wrongAnswers.map(({ question }) => {
            const correctOption = question.options.find(
              (option) => option.id === question.correctOptionId,
            )
            return (
              <details className="mistake-item" key={question.id}>
                <summary>
                  <RichText text={question.text} />
                </summary>
                <p className="mistake-answer">
                  Respuesta correcta: <strong>{correctOption?.text}</strong>
                </p>
                <p className="mistake-explanation">
                  <RichText text={question.explanation.text} />
                </p>
              </details>
            )
          })}
        </section>
      )}

      <div className="results-actions">
        {isReviewSession ? (
          <button className="btn-primary" onClick={onBackToLevels}>
            Terminar repaso
          </button>
        ) : outcome.unlockedNext ? (
          <>
            <button className="btn-primary" onClick={onNextLevel}>
              Jugar siguiente nivel ▶
            </button>
            <button className="btn-secondary" onClick={onBackToLevels}>
              Volver a niveles
            </button>
          </>
        ) : (
          <>
            <button className="btn-primary" onClick={onRetry}>
              {outcome.passed ? 'Repetir nivel' : 'Intentar de nuevo'}
            </button>
            <button className="btn-secondary" onClick={onBackToLevels}>
              Volver a niveles
            </button>
          </>
        )}
      </div>
    </div>
  )
}
