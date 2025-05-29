"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { Home, Settings, LogOut, LogIn } from "lucide-react"
import { Logo } from "./logo"

export function Header() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  // Don't show header on login page
  if (pathname === "/login") return null

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-header">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <Link href="/dashboard" className="text-xl font-bold transition-colors hover:text-primary">
            QUIZNET
          </Link>
        </div>

        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard" className="gap-2">
                  <Home className="h-4 w-4" />
                  Home
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/settings" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </Button>
              <div className="h-6 w-px bg-gray-200" />
              <span className="text-sm text-gray-600">
                {user.role === "admin" ? "Admin: " : ""}
                {user.name}
              </span>
              <Button variant="outline" size="sm" onClick={logout} className="gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" asChild>
              <Link href="/login" className="gap-2">
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}

