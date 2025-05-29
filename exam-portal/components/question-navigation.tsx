"use client"

import { cn } from "@/lib/utils"

interface QuestionNavigationProps {
  totalQuestions: number
  currentQuestion: number
  answeredQuestions: number[]
  onNavigate: (questionNumber: number) => void
}

export function QuestionNavigation({
  totalQuestions,
  currentQuestion,
  answeredQuestions,
  onNavigate,
}: QuestionNavigationProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-medium text-gray-500">Question Navigation</h3>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => onNavigate(num)}
            className={cn(
              "question-number",
              answeredQuestions.includes(num) ? "completed" : "unanswered",
              currentQuestion === num && "current",
            )}
            aria-label={`Go to question ${num}`}
          >
            {num}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 transition-all duration-500"
            style={{ width: `${(answeredQuestions.length / totalQuestions) * 100}%` }}
          ></div>
        </div>
        <div className="mt-2 text-sm text-gray-500">
          {answeredQuestions.length} of {totalQuestions} questions answered
        </div>
      </div>
    </div>
  )
}

