import { BookOpen, Calculator, Globe, Atom, Brain, Code } from "lucide-react"

export const examCategories = [
  {
    id: "math",
    title: "Mathematics",
    description: "Algebra, Calculus, Geometry",
    icon: Calculator,
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "science",
    title: "Science",
    description: "Physics, Chemistry, Biology",
    icon: Atom,
    color: "bg-green-100 text-green-700",
  },
  {
    id: "gk",
    title: "General Knowledge",
    description: "History, Geography, Current Affairs",
    icon: Globe,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "logic",
    title: "Logical Reasoning",
    description: "Puzzles, Critical Thinking, Problem Solving",
    icon: Brain,
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: "programming",
    title: "Programming",
    description: "Algorithms, Data Structures, Coding",
    icon: Code,
    color: "bg-red-100 text-red-700",
  },
  {
    id: "english",
    title: "English",
    description: "Grammar, Vocabulary, Comprehension",
    icon: BookOpen,
    color: "bg-yellow-100 text-yellow-700",
  },
] as const

