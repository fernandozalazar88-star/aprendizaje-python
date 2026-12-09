import { useState } from 'react'
import './App.css'
import { LevelSelect } from './components/LevelSelect'
import { QuizScreen } from './components/QuizScreen'
import { ResultsScreen } from './components/ResultsScreen'
import { WelcomeScreen } from './components/WelcomeScreen'
import { LEVELS } from './data/levels'
import { QUESTIONS, getQuestionsByLevel } from './data/questions'
import { useProgress, type SessionOutcome } from './hooks/useProgress'
import type { LevelDefinition } from './types/question'
import type { SessionSummary } from './types/session'
import { toDateKey } from './utils/date'
import { playSound } from './utils/sound'
import { activeStreak } from './utils/streak'

const REVIEW_LEVEL: LevelDefinition = {
  id: 0,
  name: 'Repaso espaciado',
  description: 'Preguntas que fallaste en sesiones anteriores',
  levelType: 'intermediate',
  questionCount: 0,
  nextLevelId: null,
}

type Screen =
  | { name: 'welcome' }
  | { name: 'levels' }
  | { name: 'quiz'; levelId: number; attempt: number }
  | { name: 'review'; attempt: number }
  | { name: 'results'; levelId: number; summary: SessionSummary; outcome: SessionOutcome }

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'welcome' })
  const { profile, isLevelCompleted, recordSession, recordReviewSession, resetProgress } =
    useProgress()
  const streak = activeStreak(profile.dailyStreak)

  const today = toDateKey()
  const dueReviewQuestions = profile.reviewItems
    .filter((item) => item.dueDate <= today)
    .map((item) => QUESTIONS.find((question) => question.id === item.questionId))
    .filter((question) => question !== undefined)

  const handleFinish = (summary: SessionSummary) => {
    if (summary.mode === 'review') {
      const outcome = recordReviewSession({
        correct: summary.correct,
        total: summary.total,
        points: summary.points,
        answers: summary.answers,
      })
      if (outcome.passed) playSound('complete')
      setScreen({ name: 'results', levelId: 0, summary, outcome })
      return
    }

    const level = LEVELS.find((item) => item.id === summary.levelId)
    if (!level) return

    const outcome = recordSession(
      summary.levelId,
      {
        correct: summary.correct,
        total: summary.total,
        points: summary.points,
        answers: summary.answers,
      },
      level.nextLevelId !== null,
    )
    if (outcome.passed) playSound('complete')
    setScreen({ name: 'results', levelId: level.id, summary, outcome })
  }

  const quizLevel =
    screen.name === 'quiz' ? LEVELS.find((level) => level.id === screen.levelId) : undefined
  const resultsLevel =
    screen.name === 'results'
      ? screen.levelId === 0
        ? REVIEW_LEVEL
        : LEVELS.find((level) => level.id === screen.levelId)
      : undefined

  return (
    <div className="app">
      {screen.name === 'welcome' && (
        <WelcomeScreen
          onStart={() => {
            playSound('click')
            setScreen({ name: 'levels' })
          }}
          activeStreak={streak}
          totalPoints={profile.totalPoints}
        />
      )}

      {screen.name === 'levels' && (
        <LevelSelect
          profile={profile}
          isLevelCompleted={isLevelCompleted}
          activeStreak={streak}
          dueReviewCount={dueReviewQuestions.length}
          onSelectLevel={(levelId) => {
            playSound('click')
            setScreen({ name: 'quiz', levelId, attempt: Date.now() })
          }}
          onReview={() => {
            playSound('click')
            setScreen({ name: 'review', attempt: Date.now() })
          }}
          onReset={() => {
            resetProgress()
            setScreen({ name: 'welcome' })
          }}
        />
      )}

      {screen.name === 'quiz' && quizLevel && (
        <QuizScreen
          key={`${quizLevel.id}-${screen.attempt}`}
          level={quizLevel}
          questions={getQuestionsByLevel(quizLevel.id)}
          onExit={() => setScreen({ name: 'levels' })}
          onFinish={handleFinish}
        />
      )}

      {screen.name === 'review' && dueReviewQuestions.length > 0 && (
        <QuizScreen
          key={`review-${screen.attempt}`}
          level={REVIEW_LEVEL}
          questions={dueReviewQuestions}
          mode="review"
          onExit={() => setScreen({ name: 'levels' })}
          onFinish={handleFinish}
        />
      )}

      {screen.name === 'results' && resultsLevel && (
        <ResultsScreen
          level={resultsLevel}
          summary={screen.summary}
          outcome={screen.outcome}
          onRetry={() => {
            if (resultsLevel.id === 0) {
              setScreen({ name: 'levels' })
            } else {
              setScreen({ name: 'quiz', levelId: resultsLevel.id, attempt: Date.now() })
            }
          }}
          onBackToLevels={() => setScreen({ name: 'levels' })}
          onNextLevel={() => {
            const next = LEVELS.find((level) => level.id === resultsLevel.nextLevelId)
            if (next) setScreen({ name: 'quiz', levelId: next.id, attempt: Date.now() })
          }}
        />
      )}
    </div>
  )
}

export default App
