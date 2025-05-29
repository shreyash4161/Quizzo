import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ResultsPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-lg paper-texture">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-6">Exam Completed</h1>
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-4">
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
                className="h-12 w-12 text-green-600"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">Thank you for completing the exam</h2>
            <p className="text-gray-600">
              Your answers have been submitted successfully. Your results will be available soon.
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg mb-6">
            <div className="flex justify-between mb-2">
              <span className="font-medium">Total Questions:</span>
              <span>10</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-medium">Attempted:</span>
              <span>8</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Time Taken:</span>
              <span>42:18</span>
            </div>
          </div>

          <Link href="/" passHref>
            <Button className="w-full">Return to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

