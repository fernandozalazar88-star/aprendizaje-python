import { useEffect, useRef } from 'react'
import { useQuizSession } from '../hooks/useQuizSession'
import type { LevelDefinition, QuestionData } from '../types/question'
import type { SessionSummary } from '../types/session'
import { playSound } from '../utils/sound'
import { RichText } from './RichText'
import { SoundToggle } from './SoundToggle'

const CATEGORY_LABELS: Record<string, string> = {
  basics: 'Básicos',
  syntax: 'Sintaxis',
  logic: 'Lógica',
  variables: 'Variables',
  functions: 'Funciones',
  loops: 'Bucles',
  modules: 'Módulos',
  collections: 'Colecciones',
  errors: 'Errores',
  classes: 'Clases',
}

interface QuizScreenProps {
  level: LevelDefinition
  questions: QuestionData[]
  onExit: () => void
  onFinish: (summary: SessionSummary) => void
}

export function QuizScreen({ level, questions, onExit, onFinish }: QuizScreenProps) {
  const { state, selectOption, nextQuestion } = useQuizSession(questions)
  const finishedRef = useRef(false)

  useEffect(() => {
    if (state.phase !== 'done' || finishedRef.current) return
    finishedRef.current = true
    onFinish({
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
  const willReview = isLastOfRound && !state.isReview && state.mistakes.length > 0
  const nextLabel = willReview
    ? 'Ronda de repaso →'
    : isLastOfRound
      ? 'Ver resultados'
      : 'Siguiente pregunta →'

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

      {state.isReview && (
        <div className="review-banner">
          🔁 Ronda de repaso: vuelve a intentar las preguntas que fallaste
        </div>
      )}

      <main className="quiz-body">
        <section className="question-card" key={`${question.id}-${state.isReview}`}>
          <div className="question-header">
            <span className="question-category">
              {CATEGORY_LABELS[question.category] ?? question.category}
            </span>
            <span className="question-counter">
              {state.isReview ? 'Repaso' : 'Pregunta'} {answeredInRound + 1} de {state.roundTotal}
            </span>
          </div>

          <h2 className="question-text">
            <RichText text={question.text} />
          </h2>

          {!isAnswered && !state.isReview && question.hint && (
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

          <div className="options">
            {question.options.map((option, index) => {
              const isCorrectOption = option.id === question.correctOptionId
              const isSelected = option.id === state.selected
              const optionClass = !isAnswered
                ? ''
                : isCorrectOption
                  ? ' correct'
                  : isSelected
                    ? ' wrong'
                    : ' muted'

              return (
                <button
                  key={option.id}
                  className={`option-btn${optionClass}`}
                  onClick={() => handleSelect(option.id)}
                  disabled={isAnswered}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option.text}</span>
                  {isAnswered && isCorrectOption && <span className="option-mark">✓</span>}
                  {isAnswered && isSelected && !isCorrectOption && (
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

            <button className="btn-next" onClick={handleNext}>
              {nextLabel}
            </button>
          </section>
        )}
      </main>
    </div>
  )
}
