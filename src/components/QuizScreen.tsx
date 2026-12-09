import { useEffect, useRef } from 'react'
import { useQuizSession } from '../hooks/useQuizSession'
import type { LevelDefinition, QuestionData } from '../types/question'
import type { SessionMode, SessionSummary } from '../types/session'
import { categoryLabel } from '../utils/categoryLabels'
import { playSound } from '../utils/sound'
import { RichText } from './RichText'
import { SoundToggle } from './SoundToggle'

interface QuizScreenProps {
  level: LevelDefinition
  questions: QuestionData[]
  mode?: SessionMode
  onExit: () => void
  onFinish: (summary: SessionSummary) => void
}

export function QuizScreen({ level, questions, mode = 'level', onExit, onFinish }: QuizScreenProps) {
  const { state, selectOption, nextQuestion, useFifty, useExample, useSecondChance } =
    useQuizSession(questions, { mode })
  const finishedRef = useRef(false)

  useEffect(() => {
    if (state.phase !== 'done' || finishedRef.current) return
    finishedRef.current = true
    onFinish({
      mode: state.mode,
      levelId: level.id,
      correct: state.answers.filter((answer) => answer.isCorrect).length,
      total: state.mainTotal,
      longestStreak: state.longestStreak,
      points: state.points,
      answers: state.answers,
    })
  }, [state, level.id, onFinish])

  const question = state.queue[0]
  if (!question) return <div className="quiz-screen" />

  const isAnswered = state.phase === 'feedback'
  const isSelectedCorrect = isAnswered && state.selected === question.correctOptionId
  const answeredInRound = state.roundTotal - state.queue.length
  const progress =
    state.roundTotal === 0
      ? 0
      : Math.min(100, ((answeredInRound + (isAnswered ? 1 : 0)) / state.roundTotal) * 100)

  const isLastOfRound = state.queue.length === 1
  const willReview =
    state.mode === 'level' && isLastOfRound && !state.isReview && state.mistakes.length > 0
  const nextLabel = willReview
    ? 'Ronda de repaso →'
    : isLastOfRound
      ? 'Ver resultados'
      : 'Siguiente pregunta →'

  const showJokers = state.mode === 'level' && !state.isReview
  const canUseSecondChance =
    isAnswered && !isSelectedCorrect && state.jokers.secondChance > 0 && !state.isRetryAttempt
  const hasExample = (question.explanation.examples?.length ?? 0) > 0

  const handleExit = () => {
    if (window.confirm('¿Salir del nivel? Perderás el progreso de esta sesión.')) {
      playSound('click')
      onExit()
    }
  }

  const handleSelect = (optionId: number) => {
    if (state.phase !== 'answering') return
    const isCorrect = optionId === question.correctOptionId
    playSound(isCorrect ? 'correct' : 'wrong', state.streak + 1)
    selectOption(optionId)
  }

  const handleNext = () => {
    playSound('click')
    nextQuestion()
  }

  const handleUseFifty = () => {
    playSound('click')
    useFifty()
  }

  const handleUseExample = () => {
    playSound('click')
    useExample()
  }

  const handleUseSecondChance = () => {
    playSound('click')
    useSecondChance()
  }

  return (
    <div className="quiz-screen">
      <header className="quiz-topbar">
        <button className="btn-ghost" onClick={handleExit}>
          ← Salir
        </button>
        <span className="quiz-level-name">{level.name}</span>
        <div className="quiz-topbar-right">
          <span
            key={state.streak}
            className={`quiz-streak${state.streak > 0 ? ' active' : ''}`}
            title="Aciertos seguidos"
          >
            ⚡ {state.streak}
          </span>
          <SoundToggle />
        </div>
      </header>

      <div className="progress-track" aria-label="Progreso del nivel">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {state.mode === 'review' && (
        <div className="review-banner">
          🔁 Repaso espaciado: preguntas que fallaste en sesiones anteriores
        </div>
      )}

      {state.isReview && (
        <div className="review-banner">
          🔁 Ronda de repaso: vuelve a intentar las preguntas que fallaste
        </div>
      )}

      <main className="quiz-body">
        <section className="question-card" key={`${question.id}-${state.isReview}`}>
          <div className="question-header">
            <span className="question-category">{categoryLabel(question.category)}</span>
            <span className="question-counter">
              {state.mode === 'review' || state.isReview ? 'Repaso' : 'Pregunta'} {answeredInRound + 1} de{' '}
              {state.roundTotal}
            </span>
          </div>

          <h2 className="question-text">
            <RichText text={question.text} />
          </h2>

          {!isAnswered && state.mode !== 'review' && !state.isReview && question.hint && (
            <details
              className="learn-more"
              onToggle={(event) => {
                if ((event.target as HTMLDetailsElement).open) playSound('click')
              }}
            >
              <summary>💡 Aprender más</summary>
              <p className="learn-more-text">
                <RichText text={question.hint} />
              </p>
            </details>
          )}

          {!isAnswered && state.exampleRevealed &&
            question.explanation.examples?.map((example, index) => (
              <pre className="example-code revealed-example" key={index}>
                <code>{example.content}</code>
              </pre>
            ))}

          {showJokers && (
            <div className="jokers-bar" aria-label="Comodines disponibles">
              <span className="jokers-label">Comodines:</span>
              <button
                type="button"
                className="joker-btn"
                onClick={handleUseFifty}
                disabled={
                  isAnswered || state.jokers.fifty <= 0 || state.hiddenOptionIds.length > 0
                }
                title="Elimina dos opciones incorrectas"
              >
                🃏 50:50 ×{state.jokers.fifty}
              </button>
              <button
                type="button"
                className="joker-btn"
                onClick={handleUseExample}
                disabled={
                  isAnswered || state.jokers.example <= 0 || state.exampleRevealed || !hasExample
                }
                title="Muestra el ejemplo ahora; si aciertas, ganas 10 puntos menos"
              >
                👀 Ver ejemplo −10 pts ×{state.jokers.example}
              </button>
              <button
                type="button"
                className="joker-btn"
                onClick={handleUseSecondChance}
                disabled={!canUseSecondChance}
                title="Si fallas, vuelve a intentarlo (acierto vale 5 pts)"
              >
                ↩ Segunda oportunidad ×{state.jokers.secondChance}
              </button>
            </div>
          )}

          <div className="options">
            {question.options.map((option, index) => {
              if (state.hiddenOptionIds.includes(option.id)) return null

              const isCorrectOption = option.id === question.correctOptionId
              const isSelected = option.id === state.selected
              const isRetryDisabled = option.id === state.retryDisabledOptionId
              const optionClass = !isAnswered
                ? isRetryDisabled
                  ? ' wrong'
                  : ''
                : isCorrectOption
                  ? ' correct'
                  : isSelected || isRetryDisabled
                    ? ' wrong'
                    : ' muted'

              return (
                <button
                  key={option.id}
                  className={`option-btn${optionClass}`}
                  onClick={() => handleSelect(option.id)}
                  disabled={isAnswered || isRetryDisabled}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option.text}</span>
                  {isAnswered && isCorrectOption && <span className="option-mark">✓</span>}
                  {((isAnswered && isSelected) || isRetryDisabled) && !isCorrectOption && (
                    <span className="option-mark">✕</span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {isAnswered && (
          <section className={`feedback${isSelectedCorrect ? ' correct' : ' wrong'}`}>
            <p className="feedback-title">
              {isSelectedCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}
            </p>

            {!isSelectedCorrect && (
              <p className="feedback-answer">
                La respuesta correcta es:{' '}
                <strong>
                  {question.options.find((option) => option.id === question.correctOptionId)?.text}
                </strong>
              </p>
            )}

            <p className="explanation">
              <RichText text={question.explanation.text} />
            </p>

            {question.explanation.examples?.map((example, index) => (
              <pre className="example-code" key={index}>
                <code>{example.content}</code>
              </pre>
            ))}

            {canUseSecondChance && (
              <button type="button" className="btn-second-chance" onClick={handleUseSecondChance}>
                ↩ Usar segunda oportunidad
              </button>
            )}

            <button className="btn-next" onClick={handleNext}>
              {nextLabel}
            </button>
          </section>
        )}
      </main>
    </div>
  )
}
