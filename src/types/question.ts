/**
 * Definición de Tipos para Preguntas del Quiz
 * 
 * Estructura normalizada para todas las preguntas a través de los niveles
 */

// Tipo de pregunta
export type QuestionType = 'multiple_choice' | 'text_response' | 'code_snippet';

// Opción múltiple
export interface MultipleChoiceOption {
  id: number; // ID único para referencia interna
  text: string; // Texto de la opción
}

// Información básica de pregunta
export interface QuestionData {
  id: string; // ID único para esta pregunta específica
  levelId: number; // Identificador del nivel a la que pertenece
  category:
    | 'basics'
    | 'syntax'
    | 'logic'
    | 'variables'
    | 'functions'
    | 'loops'
    | 'modules'
    | 'collections'
    | 'errors'
    | 'classes'
  
  text: string; // Texto de la pregunta
  type: QuestionType;

  hint?: string; // Pista conceptual disponible antes de responder (sin ejemplos)

  options: MultipleChoiceOption[]; // Opciones para preguntas múltiples
  correctOptionId: number; // ID de la opción correcta
  
  explanation: Explanation; // Explicación detallada del tema
  
  difficulty: QuestionDifficulty; // Nivel de dificultad
}

// Dificultad de la pregunta
export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

// Explicación detallada
export interface Explanation {
  text: string; // Explicación en el idioma base (es/espanol)
  
  translations?: {
    es?: string;
    en?: string;
    pt?: string;
  };
  
  examples?: Example[]; // Ejemplos adicionales
  
  commonMistakes?: Mistake[]; // Errores comunes que explicará
}

// Ejemplo para la explicación
export interface Example {
  type: 'code' | 'scenario'; // Tipo de ejemplo
  content: string; // Contenido del ejemplo
  title?: string; // Título opcional para escenarios
}

// Errores comunes
export interface Mistake {
  description: string; // Descripción del error común
  whyItWontWork: string; // Explicación técnica
  correctApproach: string; // Enfoque correcto
}

/**
 * Configuración de niveles
 */
export type LevelType = 'beginner' | 'intermediate' | 'advanced';

export interface LevelDefinition {
  id: number;
  name: string; // Nombre del nivel
  description: string; // Descripción breve
  
  levelType: LevelType; // Tipo de dificultad general
  
  questionCount: number; // Número de preguntas en este nivel
  
  estimatedTimeMinutes?: number; // Tiempo estimado para completar
  
  nextLevelId: number | null; // ID del siguiente nivel (null si es final)
}
