import type { LevelDefinition } from '../types/question'

/**
 * Definición de los niveles de la app.
 * El orden del array determina la progresión: para desbloquear un nivel
 * hay que completar el anterior.
 */
export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    name: 'Fundamentos',
    description: 'Variables, tipos de datos, operadores y listas.',
    levelType: 'beginner',
    questionCount: 10,
    estimatedTimeMinutes: 5,
    nextLevelId: 2,
  },
  {
    id: 2,
    name: 'Control de flujo',
    description: 'Condicionales, bucles, listas y diccionarios.',
    levelType: 'intermediate',
    questionCount: 10,
    estimatedTimeMinutes: 6,
    nextLevelId: 3,
  },
  {
    id: 3,
    name: 'Funciones y estructuras',
    description: 'Funciones, errores, comprensiones, conjuntos y módulos.',
    levelType: 'advanced',
    questionCount: 10,
    estimatedTimeMinutes: 7,
    nextLevelId: 4,
  },
  {
    id: 4,
    name: 'Estructuras de datos',
    description: 'Tuplas, slicing, diccionarios, conjuntos y métodos.',
    levelType: 'advanced',
    questionCount: 10,
    estimatedTimeMinutes: 8,
    nextLevelId: 5,
  },
  {
    id: 5,
    name: 'Python avanzado',
    description: 'Excepciones, clases, generadores, lambdas y módulos.',
    levelType: 'advanced',
    questionCount: 10,
    estimatedTimeMinutes: 10,
    nextLevelId: null,
  },
]

/** Precisión mínima para considerar un nivel aprobado y desbloquear el siguiente. */
export const PASS_THRESHOLD = 0.7
