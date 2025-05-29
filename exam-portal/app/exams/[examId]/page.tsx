"use client"

import { useEffect, useState } from "react"
import { ExamInterface } from "@/components/exam-interface"
import { Toaster } from "@/components/ui/toaster"
import { useAuth } from "@/contexts/auth-context"

// Mock exam data
const examData = {
  math: {
    title: "Mathematics Exam",
    duration: 60,
  },
  science: {
    title: "Science Exam",
    duration: 45,
  },
  gk: {
    title: "General Knowledge Exam",
    duration: 30,
  },
  logic: {
    title: "Logical Reasoning Exam",
    duration: 40,
  },
  programming: {
    title: "Programming Exam",
    duration: 60,
  },
  english: {
    title: "English Exam",
    duration: 45,
  },
}

export default function ExamPage({ params }: { params: { examId: string } }) {
  const { examId } = params
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(true)

  // Default to math if exam not found
  const exam = examData[examId as keyof typeof examData] || examData.math

  useEffect(() => {
    // Simulate loading exam data
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div
            className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
            role="status"
          >
            <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
              Loading...
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-600">Loading exam...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <ExamInterface examId={examId} examTitle={exam.title} durationInMinutes={exam.duration} />
      <Toaster />
    </>
  )
}

