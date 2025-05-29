"use client"

import { useEffect, useState } from "react"

interface ExamTimerProps {
  durationInMinutes: number
  onTimeUp: () => void
}

export function ExamTimer({ durationInMinutes, onTimeUp }: ExamTimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationInMinutes * 60)
  const [isWarning, setIsWarning] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [onTimeUp])

  useEffect(() => {
    // Set warning when less than 5 minutes left
    if (timeLeft <= 300 && !isWarning) {
      setIsWarning(true)
    }
  }, [timeLeft, isWarning])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div
      className={`flex items-center gap-2 font-mono text-lg font-bold ${isWarning ? "text-red-600 animate-pulse" : ""}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
      <span>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  )
}

