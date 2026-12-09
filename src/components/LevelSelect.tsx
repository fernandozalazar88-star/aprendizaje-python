import { LEVELS, PASS_THRESHOLD } from '../data/levels'
import type { Profile } from '../hooks/useProgress'
import { ProgressPanel } from './ProgressPanel'
import { SoundToggle } from './SoundToggle'

interface LevelSelectProps {
  profile: Profile
  isLevelCompleted: (levelId: number) => boolean
  activeStreak: number
  dueReviewCount: number
  onSelectLevel: (levelId: number) => void
  onReview: () => void
  onReset: () => void
}

export function LevelSelect({
  profile,
  isLevelCompleted,
  activeStreak,
  dueReviewCount,
  onSelectLevel,
  onReview,
  onReset,
}: LevelSelectProps) {
  const handleReset = () => {
    if (window.confirm('¿Seguro que quieres borrar todo tu progreso y tus rachas?')) {
      onReset()
    }
  }

  return (
    <div className="levels-screen">
      <header className="levels-header">
        <div className="levels-title">
          <h1>🐍 Aprendizaje Python</h1>
          <p className="levels-subtitle">Elige un nivel y demuestra lo que sabes</p>
        </div>
        <div className="chips">
          <span className="chip chip-streak" title="Días seguidos jugando">
            🔥 {activeStreak} {activeStreak === 1 ? 'día' : 'días'}
          </span>
          <span className="chip chip-points" title="Puntos acumulados">
            ⭐ {profile.totalPoints} pts
          </span>
          <SoundToggle />
        </div>
      </header>

      <main className="levels-grid">
        {LEVELS.map((level, index) => {
          const unlocked = index === 0 || isLevelCompleted(LEVELS[index - 1].id)
          const completed = isLevelCompleted(level.id)
          const best = profile.levels[level.id]?.bestAccuracy

          return (
            <button
              key={level.id}
              className={`level-card${unlocked ? '' : ' locked'}${completed ? ' completed' : ''}`}
              onClick={() => onSelectLevel(level.id)}
              disabled={!unlocked}
            >
              <div className="level-top">
                <span className="level-number">{unlocked ? level.id : '🔒'}</span>
                <div className="level-info">
                  <h2>{level.name}</h2>
                  <p>{level.description}</p>
                </div>
                {completed && <span className="level-check" aria-label="Nivel completado">✓</span>}
              </div>
              <div className="level-meta">
                <span>{level.questionCount} preguntas</span>
                {level.estimatedTimeMinutes != null && <span>~{level.estimatedTimeMinutes} min</span>}
                {completed && best != null && (
                  <span className="level-accuracy">Mejor: {Math.round(best * 100)}%</span>
                )}
                {!unlocked && (
                  <span className="level-locked-note">
                    Completa el nivel anterior con {Math.round(PASS_THRESHOLD * 100)}%
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </main>

      <ProgressPanel profile={profile} dueReviewCount={dueReviewCount} onReview={onReview} />

      <footer className="levels-footer">
        <button className="link-muted" onClick={handleReset}>
          Reiniciar progreso
        </button>
      </footer>
    </div>
  )
}
