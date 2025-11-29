"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "student" | "faculty" | "admin"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  department?: string
  enrollmentNumber?: string
  registeredCourses?: string[] // add array to track registered course IDs
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
  registerCourse: (courseId: string) => void // add method to register course
  unregisterCourse: (courseId: string) => void // add method to unregister course
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: UserRole) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const mockUsers: Record<UserRole, Record<string, User>> = {
      student: {
        "student@example.com": {
          id: "1",
          name: "Alex Johnson",
          email: "student@example.com",
          role: "student",
          department: "Computer Science",
          enrollmentNumber: "CS2024001",
          registeredCourses: ["1", "2"], // pre-registered in some courses
        },
      },
      faculty: {
        "faculty@example.com": {
          id: "2",
          name: "Dr. Sarah Williams",
          email: "faculty@example.com",
          role: "faculty",
          department: "Computer Science",
          registeredCourses: [],
        },
      },
      admin: {
        "admin@example.com": {
          id: "3",
          name: "Admin User",
          email: "admin@example.com",
          role: "admin",
          registeredCourses: [],
        },
      },
    }

    const userData = mockUsers[role][email]
    if (userData && password === "password") {
      setUser(userData)
      localStorage.setItem("user", JSON.stringify(userData))
    } else {
      throw new Error("Invalid credentials")
    }
    setIsLoading(false)
  }

  const registerCourse = (courseId: string) => {
    if (user && !user.registeredCourses?.includes(courseId)) {
      const updatedUser = {
        ...user,
        registeredCourses: [...(user.registeredCourses || []), courseId],
      }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    }
  }

  const unregisterCourse = (courseId: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        registeredCourses: (user.registeredCourses || []).filter((id) => id !== courseId),
      }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, registerCourse, unregisterCourse }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
