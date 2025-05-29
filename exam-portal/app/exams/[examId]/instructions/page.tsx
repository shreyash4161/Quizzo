"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Clock, CheckCircle, AlertCircle, Home } from "lucide-react"

// Mock exam data
const examData = {
  math: {
    title: "Mathematics Exam",
    duration: 60,
    questions: 10,
    passingScore: 70,
    instructions: [
      "Read each question carefully before answering.",
      "Each question has only one correct answer.",
      "You can navigate between questions using the navigation panel.",
      "You must click 'Save Answer' to confirm your selection.",
      "The timer will start once you begin the exam.",
      "You can submit the exam at any time by clicking the 'Submit' button.",
    ],
  },
  science: {
    title: "Science Exam",
    duration: 45,
    questions: 10,
    passingScore: 60,
    instructions: [
      "Read each question carefully before answering.",
      "Each question has only one correct answer.",
      "You can navigate between questions using the navigation panel.",
      "You must click 'Save Answer' to confirm your selection.",
      "The timer will start once you begin the exam.",
      "You can submit the exam at any time by clicking the 'Submit' button.",
    ],
  },
  gk: {
    title: "General Knowledge Exam",
    duration: 30,
    questions: 10,
    passingScore: 50,
    instructions: [
      "Read each question carefully before answering.",
      "Each question has only one correct answer.",
      "You can navigate between questions using the navigation panel.",
      "You must click 'Save Answer' to confirm your selection.",
      "The timer will start once you begin the exam.",
      "You can submit the exam at any time by clicking the 'Submit' button.",
    ],
  },
  logic: {
    title: "Logical Reasoning Exam",
    duration: 40,
    questions: 10,
    passingScore: 60,
    instructions: [
      "Read each question carefully before answering.",
      "Each question has only one correct answer.",
      "You can navigate between questions using the navigation panel.",
      "You must click 'Save Answer' to confirm your selection.",
      "The timer will start once you begin the exam.",
      "You can submit the exam at any time by clicking the 'Submit' button.",
    ],
  },
  programming: {
    title: "Programming Exam",
    duration: 60,
    questions: 10,
    passingScore: 70,
    instructions: [
      "Read each question carefully before answering.",
      "Each question has only one correct answer.",
      "You can navigate between questions using the navigation panel.",
      "You must click 'Save Answer' to confirm your selection.",
      "The timer will start once you begin the exam.",
      "You can submit the exam at any time by clicking the 'Submit' button.",
    ],
  },
  english: {
    title: "English Exam",
    duration: 45,
    questions: 10,
    passingScore: 60,
    instructions: [
      "Read each question carefully before answering.",
      "Each question has only one correct answer.",
      "You can navigate between questions using the navigation panel.",
      "You must click 'Save Answer' to confirm your selection.",
      "The timer will start once you begin the exam.",
      "You can submit the exam at any time by clicking the 'Submit' button.",
    ],
  },
}

export default function ExamInstructionsPage({ params }: { params: { examId: string } }) {
  const router = useRouter()
  const { logout } = useAuth()
  const { examId } = params

  // Default to math if exam not found
  const exam = examData[examId as keyof typeof examData] || examData.math

  const handleStartExam = () => {
    router.push(`/exams/${examId}`)
  }

  const handleGoBack = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <path d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
            <h1 className="text-xl font-bold">Exam Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleGoBack}>
              <Home className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-6" onClick={handleGoBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">{exam.title} - Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600 font-medium">Duration</p>
                  <p className="text-lg font-semibold">{exam.duration} minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-green-600 font-medium">Questions</p>
                  <p className="text-lg font-semibold">{exam.questions} questions</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-4 bg-amber-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <div>
                  <p className="text-sm text-amber-600 font-medium">Passing Score</p>
                  <p className="text-lg font-semibold">{exam.passingScore}%</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Instructions</h3>
              <div className="space-y-2 p-4 bg-gray-50 rounded-lg">
                {exam.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="h-5 w-5 rounded-full bg-primary text-white flex items-center justify-center text-xs mt-0.5">
                      {index + 1}
                    </div>
                    <p>{instruction}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handleGoBack}>
              Cancel
            </Button>
            <Button onClick={handleStartExam}>Start Exam</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}

