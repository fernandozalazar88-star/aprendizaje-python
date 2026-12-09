import type { QuestionData } from './question'

/** Respuesta dada a una pregunta de la ronda principal. */
export interface AnswerRecord {
  question: QuestionData
  selectedOptionId: number
  isCorrect: boolean
}

export type SessionMode = 'level' | 'review'

/** Resumen de una sesión terminada, tal como lo consume la pantalla de resultados. */
export interface SessionSummary {
  mode: SessionMode
  levelId: number
  correct: number
  total: number
  longestStreak: number
  points: number
  answers: AnswerRecord[]
}
