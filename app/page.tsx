"use client"
import { AuthProvider, useAuth } from "@/context/auth-context"
import LoginPage from "@/components/pages/login-page"
import Dashboard from "@/components/pages/dashboard"

function MainApp() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent border-opacity-75"></div>
      </div>
    )
  }

  return user ? <Dashboard /> : <LoginPage />
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  )
}
