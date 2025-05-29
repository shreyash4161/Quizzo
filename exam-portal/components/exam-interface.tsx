"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ExamTimer } from "./exam-timer"
import { QuestionNavigation } from "./question-navigation"
import { sampleQuestions } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Home, LogOut } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface ExamInterfaceProps {
  examId: string
  examTitle: string
  durationInMinutes: number
}

export function ExamInterface({ examId, examTitle, durationInMinutes }: ExamInterfaceProps) {
  const router = useRouter()
  const { logout } = useAuth()
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [examStartTime] = useState(new Date())

  const question = sampleQuestions.find((q) => q.id === currentQuestion) || sampleQuestions[0]

  // Check if the current question has been answered
  useEffect(() => {
    if (answers[currentQuestion] !== undefined) {
      setSelectedOption(answers[currentQuestion])
    } else {
      setSelectedOption(null)
    }
  }, [currentQuestion, answers])

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex)
  }

  const handleSaveAnswer = () => {
    if (selectedOption === null) {
      toast({
        title: "No option selected",
        description: "Please select an answer before saving.",
        variant: "destructive",
      })
      return
    }

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: selectedOption,
    }))

    toast({
      title: "Answer saved",
      description: `Your answer for question ${currentQuestion} has been saved.`,
    })
  }

  const navigateToQuestion = (questionNumber: number) => {
    if (questionNumber === currentQuestion) return

    setIsAnimating(true)
    setTimeout(() => {
      setCurrentQuestion(questionNumber)
      setIsAnimating(false)
    }, 300)
  }

  const handleNext = () => {
    if (currentQuestion < sampleQuestions.length) {
      navigateToQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      navigateToQuestion(currentQuestion - 1)
    }
  }

  const handleTimeUp = () => {
    toast({
      title: "Time's up!",
      description: "Your exam has been automatically submitted.",
      variant: "destructive",
    })

    submitExam()
  }

  const submitExam = () => {
    const endTime = new Date()
    const timeTaken = Math.floor((endTime.getTime() - examStartTime.getTime()) / 1000)

    // Calculate results
    const totalQuestions = sampleQuestions.length
    const answeredQuestions = Object.keys(answers).length
    const correctAnswers = 7 // Mock value - in a real app, this would be calculated
    const score = Math.round((correctAnswers / totalQuestions) * 100)

    // Store results in localStorage
    const results = {
      examId,
      examTitle,
      totalQuestions,
      answeredQuestions,
      correctAnswers,
      incorrectAnswers: answeredQuestions - correctAnswers,
      score,
      timeTaken,
      date: new Date().toISOString(),
    }

    localStorage.setItem("examResults", JSON.stringify(results))

    // Navigate to results page
    router.push(`/exams/${examId}/results`)
  }

  const handleGoToDashboard = () => {
    router.push("/dashboard")
  }

  const answeredQuestions = Object.keys(answers).map(Number)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header with timer */}
      <header className="sticky top-0 z-10 bg-white border-b shadow-sm">
        <div className="container flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">{examTitle}</h1>
          </div>
          <div className="flex items-center gap-4">
            <ExamTimer durationInMinutes={durationInMinutes} onTimeUp={handleTimeUp} />
            <Button variant="ghost" size="sm" onClick={handleGoToDashboard}>
              <Home className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main content area */}
          <div className="md:col-span-2">
            <div className={`paper-texture p-8 rounded-lg shadow-md ${isAnimating ? "opacity-0" : "fade-in"}`}>
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  Question {currentQuestion} of {sampleQuestions.length}
                </span>
              </div>

              <h2 className="text-xl font-semibold mb-6">{question.text}</h2>

              <div className="space-y-4">
                {question.options.map((option, index) => (
                  <div
                    key={index}
                    className={`answer-option ${selectedOption === index ? "selected" : ""}`}
                    onClick={() => handleOptionSelect(index)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gray-300 text-xs">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <div className="text-base">
                        <p>{option}</p>
                        <p className="handwriting text-lg mt-2 text-blue-600">
                          {selectedOption === index && "My answer ✓"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 1}>
                  Previous
                </Button>

                <Button onClick={handleSaveAnswer} disabled={selectedOption === null}>
                  Save Answer
                </Button>

                <Button variant="outline" onClick={handleNext} disabled={currentQuestion === sampleQuestions.length}>
                  Next
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="sticky top-24 bg-white p-6 rounded-lg shadow-md">
              <QuestionNavigation
                totalQuestions={sampleQuestions.length}
                currentQuestion={currentQuestion}
                answeredQuestions={answeredQuestions}
                onNavigate={navigateToQuestion}
              />

              <div className="mt-8">
                <Button className="w-full" variant="default" onClick={submitExam}>
                  Submit Exam
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

