import type React from "react"
import type { Metadata } from "next"
import { Inter, Caveat } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { ExamProvider } from "@/contexts/exam-context"
import { Header } from "@/components/header"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
})

export const metadata: Metadata = {
  title: "QUIZNET - An Online Exam Platform",
  description: "A modern platform for online assessments and learning",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${caveat.variable} font-sans`}>
        <AuthProvider>
          <ExamProvider>
            <Header />
            {children}
            <Toaster />
          </ExamProvider>
        </AuthProvider>
      </body>
    </html>
  )
}



import './globals.css'