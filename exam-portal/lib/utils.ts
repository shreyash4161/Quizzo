import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type Question = {
  id: number
  text: string
  options: string[]
}

export const sampleQuestions: Question[] = [
  {
    id: 1,
    text: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
  },
  {
    id: 2,
    text: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
  },
  {
    id: 3,
    text: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
  },
  {
    id: 4,
    text: "Which of these is NOT a programming language?",
    options: ["Java", "Python", "Cobra", "HTML"],
  },
  {
    id: 5,
    text: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
  },
  {
    id: 6,
    text: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
  },
  {
    id: 7,
    text: "What is the square root of 144?",
    options: ["12", "14", "10", "16"],
  },
  {
    id: 8,
    text: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
  },
  {
    id: 9,
    text: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
  },
  {
    id: 10,
    text: "What is the main component of the Sun?",
    options: ["Helium", "Oxygen", "Carbon", "Hydrogen"],
  },
]

