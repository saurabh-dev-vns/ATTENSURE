"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface User {
  email: string
  role: "admin" | "faculty" | "student"
}

interface AuthGuardProps {
  children: React.ReactNode
  allowedRoles?: string[]
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user")
      console.log("[v0] AuthGuard checking user data:", userData)

      if (userData) {
        const parsedUser = JSON.parse(userData)
        console.log("[v0] Parsed user:", parsedUser)
        setUser(parsedUser)

        // Check if user role is allowed
        if (allowedRoles && !allowedRoles.includes(parsedUser.role)) {
          console.log("[v0] User role not allowed, redirecting to login")
          router.push("/login")
          return
        }

        console.log("[v0] User authenticated successfully")
      } else {
        console.log("[v0] No user data found, redirecting to login")
        router.push("/login")
        return
      }
    } catch (error) {
      console.error("[v0] Error parsing user data:", error)
      localStorage.removeItem("user") // Clear corrupted data
      router.push("/login")
      return
    }

    setIsLoading(false)
  }, [router, allowedRoles])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <>{children}</>
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user")
      if (userData) {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
        console.log("[v0] useAuth loaded user:", parsedUser)
      }
    } catch (error) {
      console.error("[v0] Error loading user data:", error)
      localStorage.removeItem("user")
    }
  }, [])

  const logout = () => {
    console.log("[v0] User logging out")
    localStorage.removeItem("user")
    setUser(null)
    window.location.href = "/login"
  }

  return { user, logout }
}
