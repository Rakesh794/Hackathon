"use client"

import type React from "react"
import { useState } from "react"
import { useAuth, type UserRole } from "@/context/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

const LOGIN_CREDENTIALS = {
  student: { email: "student@example.com", password: "password" },
  faculty: { email: "faculty@example.com", password: "password" },
  admin: { email: "admin@example.com", password: "password" },
}

export default function LoginPage() {
  const { login } = useAuth()
  const [selectedRole, setSelectedRole] = useState<UserRole>("student")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleDemoLogin = (role: UserRole) => {
    const creds = LOGIN_CREDENTIALS[role]
    setEmail(creds.email)
    setPassword(creds.password)
    setSelectedRole(role)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await login(email, password, selectedRole)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute -bottom-40 right-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

      <Card className="w-full max-w-md mx-4 relative z-10 bg-slate-900/95 border-slate-800">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white">Student ERP</h1>
            <p className="text-slate-400 text-sm mt-2">Modern Academic Management System</p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {(["student", "faculty", "admin"] as const).map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`py-2 px-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                  selectedRole === role
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            {error && <div className="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg">{error}</div>}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <p className="text-xs text-slate-400 mb-3 text-center">Demo Credentials</p>
            <div className="space-y-2">
              {(["student", "faculty", "admin"] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => handleDemoLogin(role)}
                  className="w-full text-left text-xs p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 transition-colors"
                >
                  <strong>{role}:</strong> {LOGIN_CREDENTIALS[role].email}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
