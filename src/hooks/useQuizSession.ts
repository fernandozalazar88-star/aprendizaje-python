import { useCallback, useReducer } from 'react'
import type { QuestionData } from '../types/question'
import type { AnswerRecord } from '../types/session'
import { shuffle } from '../utils/shuffle'

export interface QuizState {
  phase: 'answering' | 'feedback' | 'done'
  /** true durante la ronda de repaso de preguntas falladas. */
  isReview: boolean
  /** Cola de preguntas pendientes; la actual es `queue[0]`. */
  queue: QuestionData[]
  roundTotal: number
  mainTotal: number
  /** Respuestas de la ronda principal (las del repaso no cuentan). */
  answers: AnswerRecord[]
  mistakes: QuestionData[]
  selected: number | null
  streak: number
  longestStreak: number
  points: number
}

type Action = { type: 'select'; optionId: number } | { type: 'next' }

const BASE_POINTS = 10
const MAX_STREAK_BONUS = 5
const STREAK_BONUS_STEP = 2

/** Mezcla las preguntas y también sus opciones (los ids preservan la correcta). */
function prepare(questions: QuestionData[]): QuestionData[] {
  return shuffle(questions).map((question) => ({
    ...question,
    options: shuffle(question.options),
  }))
}

function createInitialState(questions: QuestionData[]): QuizState {
  const queue = prepare(questions)
  return {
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
  }
}

function reducer(state: QuizState, action: Action): QuizState {
  if (action.type === 'select') {
    if (state.phase !== 'answering') return state
    const question = state.queue[0]
    if (!question) return state

    const isCorrect = action.optionId === question.correctOptionId
    const streak = isCorrect ? state.streak + 1 : 0
    const longestStreak = Math.max(state.longestStreak, streak)
    const bonus = Math.min(Math.max(streak - 1, 0), MAX_STREAK_BONUS) * STREAK_BONUS_STEP
    const points =
      isCorrect && !state.isReview ? state.points + BASE_POINTS + bonus : state.points

    return {
      ...state,
      phase: 'feedback',
      selected: action.optionId,
      streak,
      longestStreak,
      points,
      answers: state.isReview
        ? state.answers
        : [...state.answers, { question, selectedOptionId: action.optionId, isCorrect }],
      mistakes: !isCorrect && !state.isReview ? [...state.mistakes, question] : state.mistakes,
    }
  }

  // Siguiente pregunta
  const rest = state.queue.slice(1)
  if (rest.length > 0) {
    return { ...state, queue: rest, phase: 'answering', selected: null }
  }

  // Se acabó la ronda principal: si hubo fallos, pasamos al repaso.
  if (!state.isReview && state.mistakes.length > 0) {
    const reviewQueue = prepare(state.mistakes)
    return {
      ...state,
      isReview: true,
      queue: reviewQueue,
      roundTotal: reviewQueue.length,
      mistakes: [],
      phase: 'answering',
      selected: null,
    }
  }

  return { ...state, phase: 'done', queue: [], selected: null }
}

export function useQuizSession(questions: QuestionData[]) {
  const [state, dispatch] = useReducer(reducer, questions, createInitialState)
  const selectOption = useCallback((optionId: number) => dispatch({ type: 'select', optionId }), [])
  const nextQuestion = useCallback(() => dispatch({ type: 'next' }), [])
  return { state, selectOption, nextQuestion }
}
