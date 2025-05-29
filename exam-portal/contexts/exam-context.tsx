"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { v4 as uuidv4 } from "uuid"

type Exam = {
  id: string
  title: string
  subject: string
  description: string
  duration: number
  questionCount: number
  optionsPerQuestion: number
  multipleChoice: boolean
  passingScore: number
}

type NewExam = Omit<Exam, "id">

type ExamContextType = {
  exams: Exam[]
  addExam: (exam: NewExam) => Promise<void>
  updateExam: (exam: Exam) => Promise<void>
  removeExam: (examId: string) => Promise<void>
  getExamById: (examId: string) => Exam | undefined
}

const ExamContext = createContext<ExamContextType | undefined>(undefined)

// Initial mock exams
const INITIAL_EXAMS: Exam[] = [
  {
    id: "math",
    title: "Mathematics Exam",
    subject: "Mathematics",
    description: "Test your knowledge of algebra, calculus, and geometry",
    duration: 60,
    questionCount: 10,
    optionsPerQuestion: 4,
    multipleChoice: false,
    passingScore: 70,
  },
  {
    id: "science",
    title: "Science Exam",
    subject: "Science",
    description: "Test your knowledge of physics, chemistry, and biology",
    duration: 45,
    questionCount: 10,
    optionsPerQuestion: 4,
    multipleChoice: false,
    passingScore: 60,
  },
  {
    id: "gk",
    title: "General Knowledge Exam",
    subject: "General Knowledge",
    description: "Test your knowledge of history, geography, and current affairs",
    duration: 30,
    questionCount: 10,
    optionsPerQuestion: 4,
    multipleChoice: false,
    passingScore: 50,
  },
]

export function ExamProvider({ children }: { children: ReactNode }) {
  const [exams, setExams] = useState<Exam[]>(INITIAL_EXAMS)

  // Load exams from localStorage on mount
  useEffect(() => {
    const storedExams = localStorage.getItem("quiznetExams")
    if (storedExams) {
      setExams(JSON.parse(storedExams))
    }
  }, [])

  // Save exams to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("quiznetExams", JSON.stringify(exams))
  }, [exams])

  const addExam = async (newExam: NewExam): Promise<void> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const examWithId: Exam = {
      ...newExam,
      id: uuidv4(),
    }

    setExams((prevExams) => [...prevExams, examWithId])
  }

  const updateExam = async (updatedExam: Exam): Promise<void> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    setExams((prevExams) => prevExams.map((exam) => (exam.id === updatedExam.id ? updatedExam : exam)))
  }

  const removeExam = async (examId: string): Promise<void> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    setExams((prevExams) => prevExams.filter((exam) => exam.id !== examId))
  }

  const getExamById = (examId: string): Exam | undefined => {
    return exams.find((exam) => exam.id === examId)
  }

  return (
    <ExamContext.Provider
      value={{
        exams,
        addExam,
        updateExam,
        removeExam,
        getExamById,
      }}
    >
      {children}
    </ExamContext.Provider>
  )
}

export function useExams() {
  const context = useContext(ExamContext)
  if (context === undefined) {
    throw new Error("useExams must be used within an ExamProvider")
  }
  return context
}

