import { useCallback, useReducer } from 'react'
import type { QuestionData } from '../types/question'
import type { AnswerRecord, SessionMode } from '../types/session'
import { shuffle } from '../utils/shuffle'

export interface JokerInventory {
  fifty: number
  secondChance: number
  example: number
}

export interface QuizState {
  mode: SessionMode
  phase: 'answering' | 'feedback' | 'done'
  /** true durante la ronda de repaso interna de preguntas falladas. */
  isReview: boolean
  /** Cola de preguntas pendientes; la actual es `queue[0]`. */
  queue: QuestionData[]
  roundTotal: number
  mainTotal: number
  /** Respuestas que cuentan (ronda principal; el repaso interno no). */
  answers: AnswerRecord[]
  mistakes: QuestionData[]
  selected: number | null
  streak: number
  longestStreak: number
  points: number
  jokers: JokerInventory
  /** Opciones eliminadas por el comodín 50:50 en la pregunta actual. */
  hiddenOptionIds: number[]
  /** El ejemplo se mostró antes de responder (penaliza los puntos). */
  exampleRevealed: boolean
  /** Opción ya fallada que no se puede repetir tras la segunda oportunidad. */
  retryDisabledOptionId: number | null
  /** La pregunta actual está en su segundo intento. */
  isRetryAttempt: boolean
}

type Action =
  | { type: 'select'; optionId: number }
  | { type: 'next' }
  | { type: 'useFifty' }
  | { type: 'useExample' }
  | { type: 'useSecondChance' }

const BASE_POINTS = 10
const RETRY_POINTS = 5
const EXAMPLE_PENALTY = 10
const MAX_STREAK_BONUS = 5
const STREAK_BONUS_STEP = 2

/** Mezcla las preguntas y también sus opciones (los ids preservan la correcta). */
function prepare(questions: QuestionData[]): QuestionData[] {
  return shuffle(questions).map((question) => ({
    ...question,
    options: shuffle(question.options),
  }))
}

function createInitialState(questions: QuestionData[], mode: SessionMode): QuizState {
  const queue = prepare(questions)
  return {
    mode,
    phase: 'answering',
    isReview: false,
    queue,
    roundTotal: queue.length,
    mainTotal: queue.length,
    answers: [],
    mistakes: [],
    selected: null,
    streak: 0,
    longestStreak: 0,
    points: 0,
    jokers:
      mode === 'level' ? { fifty: 1, secondChance: 1, example: 1 } : { fifty: 0, secondChance: 0, example: 0 },
    hiddenOptionIds: [],
    exampleRevealed: false,
    retryDisabledOptionId: null,
    isRetryAttempt: false,
  }
}

function resetQuestionFlags(state: QuizState): Partial<QuizState> {
  return {
    selected: null,
    hiddenOptionIds: [],
    exampleRevealed: false,
    retryDisabledOptionId: null,
    isRetryAttempt: false,
  }
}

function reducer(state: QuizState, action: Action): QuizState {
  if (action.type === 'useFifty') {
    if (state.phase !== 'answering' || state.isReview || state.jokers.fifty <= 0) return state
    const question = state.queue[0]
    if (!question || state.hiddenOptionIds.length > 0) return state
    const wrongIds = question.options
      .filter((option) => option.id !== question.correctOptionId)
      .map((option) => option.id)
      .slice(0, 2)
    return {
      ...state,
      hiddenOptionIds: wrongIds,
      jokers: { ...state.jokers, fifty: state.jokers.fifty - 1 },
    }
  }

  if (action.type === 'useExample') {
    if (state.phase !== 'answering' || state.isReview || state.jokers.example <= 0) return state
    const question = state.queue[0]
    if (!question || state.exampleRevealed || !question.explanation.examples?.length) return state
    return {
      ...state,
      exampleRevealed: true,
      jokers: { ...state.jokers, example: state.jokers.example - 1 },
    }
  }

  if (action.type === 'useSecondChance') {
    if (state.phase !== 'feedback' || state.isReview || state.jokers.secondChance <= 0) return state
    if (state.isRetryAttempt || state.selected === null) return state
    const question = state.queue[0]
    if (!question || state.selected === question.correctOptionId) return state
    return {
      ...state,
      phase: 'answering',
      selected: null,
      retryDisabledOptionId: state.selected,
      isRetryAttempt: true,
      jokers: { ...state.jokers, secondChance: state.jokers.secondChance - 1 },
    }
  }

  if (action.type === 'select') {
    if (state.phase !== 'answering') return state
    const question = state.queue[0]
    if (!question) return state
    if (state.hiddenOptionIds.includes(action.optionId)) return state
    if (state.retryDisabledOptionId === action.optionId) return state

    const isCorrect = action.optionId === question.correctOptionId
    const counted = !state.isReview
    const awardsPoints = counted && state.mode === 'level'

    let streak = state.streak
    let points = state.points
    if (isCorrect) {
      if (state.isRetryAttempt) {
        streak = 1
        // Si además viste el ejemplo (−10), el reintento no suma puntos.
        if (awardsPoints && !state.exampleRevealed) points += RETRY_POINTS
      } else {
        streak = state.streak + 1
        const bonus = Math.min(Math.max(streak - 1, 0), MAX_STREAK_BONUS) * STREAK_BONUS_STEP
        if (awardsPoints) {
          const award = BASE_POINTS + bonus - (state.exampleRevealed ? EXAMPLE_PENALTY : 0)
          points += Math.max(award, 0)
        }
      }
    } else {
      streak = 0
    }
    const longestStreak = Math.max(state.longestStreak, streak)

    let answers = state.answers
    if (counted) {
      if (state.isRetryAttempt) {
        // La segunda oportunidad corrige el resultado ya registrado.
        answers = state.answers.map((answer) =>
          answer.question.id === question.id
            ? { ...answer, selectedOptionId: action.optionId, isCorrect }
            : answer,
        )
      } else {
        answers = [...state.answers, { question, selectedOptionId: action.optionId, isCorrect }]
      }
    }

    let mistakes = state.mistakes
    if (counted) {
      if (isCorrect && state.isRetryAttempt) {
        mistakes = state.mistakes.filter((mistake) => mistake.id !== question.id)
      } else if (!isCorrect && !state.isRetryAttempt) {
        mistakes = [...state.mistakes, question]
      }
    }

    return {
      ...state,
      phase: 'feedback',
      selected: action.optionId,
      streak,
      longestStreak,
      points,
      answers,
      mistakes,
    }
  }

  // Siguiente pregunta (solo desde el feedback: evita saltos por doble clic)
  if (state.phase !== 'feedback') return state
  const rest = state.queue.slice(1)
  if (rest.length > 0) {
    return { ...state, queue: rest, phase: 'answering', ...resetQuestionFlags(state) }
  }

  // Se acabó la ronda principal de nivel: si hubo fallos, pasamos al repaso interno.
  if (state.mode === 'level' && !state.isReview && state.mistakes.length > 0) {
    const reviewQueue = prepare(state.mistakes)
    return {
      ...state,
      isReview: true,
      queue: reviewQueue,
      roundTotal: reviewQueue.length,
      mistakes: [],
      phase: 'answering',
      ...resetQuestionFlags(state),
    }
  }

  return { ...state, phase: 'done', queue: [], ...resetQuestionFlags(state) }
}

export interface QuizSessionOptions {
  mode?: SessionMode
}

export function useQuizSession(questions: QuestionData[], options?: QuizSessionOptions) {
  const mode = options?.mode ?? 'level'
  const [state, dispatch] = useReducer(reducer, questions, (qs) => createInitialState(qs, mode))
  const selectOption = useCallback((optionId: number) => dispatch({ type: 'select', optionId }), [])
  const nextQuestion = useCallback(() => dispatch({ type: 'next' }), [])
  const useFifty = useCallback(() => dispatch({ type: 'useFifty' }), [])
  const useExample = useCallback(() => dispatch({ type: 'useExample' }), [])
  const useSecondChance = useCallback(() => dispatch({ type: 'useSecondChance' }), [])
  return { state, selectOption, nextQuestion, useFifty, useExample, useSecondChance }
}
