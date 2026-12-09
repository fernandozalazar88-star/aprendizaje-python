import { LEVELS } from '../data/levels'
import { QUESTIONS } from '../data/questions'

interface WelcomeScreenProps {
  onStart: () => void
  activeStreak: number
  totalPoints: number
}

export function WelcomeScreen({ onStart, activeStreak, totalPoints }: WelcomeScreenProps) {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <h1 className="logo-text">🐍 Aprendizaje Python</h1>
        <p className="subtitle">Aprende jugando: quiz, niveles y rachas</p>

        {activeStreak > 0 && (
          <div className="welcome-streak">
            🔥 Llevas {activeStreak} {activeStreak === 1 ? 'día' : 'días'} seguidos jugando
          </div>
        )}

        <div className="features">
          <div className="feature-item">
            <span className="icon">{LEVELS.length} niveles</span>
            <span>De principiante a avanzado</span>
          </div>
          <div className="feature-item">
            <span className="icon">{QUESTIONS.length} preguntas</span>
            <span>Con explicación tras cada respuesta</span>
          </div>
          <div className="feature-item">
            <span className="icon">Rachas</span>
            <span>Vuelve cada día y no pierdas tu racha</span>
          </div>
        </div>

        <button onClick={onStart} className="btn-start">
          <span className="btn-text">
            {totalPoints > 0 ? 'Continuar aprendiendo' : 'Comenzar a Aprender'}
          </span>
          <span className="btn-icon">▶</span>
        </button>

        <p className="welcome-note">
          {totalPoints > 0
            ? `Ya acumulas ${totalPoints} puntos. ¡Sigue así!`
            : 'Una pregunta, tres opciones. ¿Cuántas puedes acertar?'}
        </p>
      </div>
    </div>
  )
}
