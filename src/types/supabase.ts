/**
 * Supabase Client Configuration
 * 
 * This file provides a placeholder for future Supabase integration.
 * Once you have your Supabase credentials (from https://supabase.com),
 * replace this configuration with actual values.
 */

// TODO: Replace these placeholders with your actual Supabase project credentials
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // Ej: httpsxxxxxxxxx.supabase.co
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // eyJhbGc...

/**
 * Type definitions for future Supabase usage
 */

// Interfaz de usuario y progreso
export interface User {
  id: string;
  email: string;
  name?: string;
  languagePreference: 'es' | 'en' | 'pt';
  createdAt: string;
  lastLoginAt: string;
}

export interface UserProgress {
  currentLevelId: number;
  levelsCompleted: Set<number>;
  totalScore: number;
  totalAttempts: number;
  streaks: {
    dailyStreak: number;
    lifetimeStreak: number;
  };
  lastSession: SessionLog | null;
}

export type QuestionType = 'mcq' | 'text' | 'code';

export interface Question {
  id: string;
  levelId: number;
  text: string;
  type: QuestionType;
  options: QuestionOption[];
  correctOptionIndex: number;
  explanation: Explanation;
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Explanation {
  text: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export type Language = 'es' | 'en' | 'pt'

export interface SessionLog {
  timestamp: Date
  levelId: number
  score: number
  total: number
  correct: number
  incorrect: number
  streak: number
}
