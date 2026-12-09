/**
 * Definición de Tipos para Progreso y Estadísticas del Usuario
 */

// Idiomas disponibles
export type Language = 'es' | 'en' | 'pt';

// Estructura completa del usuario
export interface User {
  id: string;
  email: string;
  name?: string;
  languagePreference: Language;
  createdAt: string; // ISO timestamp
  lastLoginAt: string; // ISO timestamp
}

// Resultado individual de una pregunta
export type QuestionAnswer = {
  isCorrect: boolean;
  selectedOptionId: number | null;
  correctOptionId: number;
};

// Estadísticas básicas por nivel
export interface LevelStats {
  levelId: number;
  totalQuestions: number; // Total de preguntas en este nivel
  attempts: number; // Intentos totales
  score: number; // Puntuación acumulada
  
  accuracy: number; // Precisión promedio (0-100)
  
  streaks: {
    longest: number;
    current: number;
  };
}

// Log de una sesión completa
export type SessionType = 'completed' | 'in_progress' | 'abandoned';

export interface SessionLog {
  id: string; // ID único para esta sesión
  
  createdAt: Date; // Timestamp del inicio
  
  levelId: number; // Nivel completado en esta sesión
  
  durationSeconds?: number; // Duración total en segundos (si disponible)
  
  stats: {
    sessionType: SessionType;
    questionsAttempted: number;
    questionsCorrect: number;
    questionsIncorrect: number;
    
    currentStreak: number;
    longestStreak: number;
    
    scoreBreakdown: Array<QuestionAnswer>; // Detalles por pregunta
  };
  
  // Datos agregados calculados
  summary?: {
    averageScore: number; // Puntuación promedio en la sesión
    accuracyPercentage: number; // Porcentaje de aciertos
  };
}

// Progreso del usuario a través del tiempo
export interface UserProgress {
  userId: string;
  languagePreference: Language;
  
  overallStats: {
    totalSessionsCompleted: number;
    totalPointsEarned: number;
    highestScore: number;
    longestStreak: number;
  };
  
  levelsCompleted: Set<number>; // Set de IDs completados
  
  lastSession?: SessionLog | null;
}

/**
 * Tipos para el estado actual del quiz (contexto temporal)
 */
export type QuizStatus = 'idle' | 'in_progress' | 'completed';

export interface QuizContextState {
  status: QuizStatus;
  
  levelId: number | null;
  
  currentQuestionIndex: number;
  totalQuestions: number;
  
  answers: QuestionAnswer[]; // Respuestas dadas por el usuario
  
  scoreBreakdown: {
    correct: number;
    incorrect: number;
  };
  
  isPaused?: boolean;
}
