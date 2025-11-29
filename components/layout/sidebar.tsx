"use client"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  currentPage: string
  setCurrentPage: (page: any) => void
}

export default function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const { user, logout } = useAuth()

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊", roles: ["student", "faculty", "admin"] },
    { id: "students", label: "Students", icon: "👥", roles: ["admin"] },
    { id: "courses", label: "Courses", icon: "📚", roles: ["student", "faculty", "admin"] },
    { id: "attendance", label: "Attendance", icon: "📋", roles: ["student", "faculty", "admin"] },
    { id: "grades", label: "Grades", icon: "🎓", roles: ["student", "faculty", "admin"] },
    { id: "notices", label: "Notices", icon: "📢", roles: ["student", "faculty", "admin"] },
    { id: "feedback", label: "Feedback", icon: "💬", roles: ["student", "faculty", "admin"] },
  ]

  const visibleItems = menuItems.filter((item) => item.roles.includes(user?.role || ""))

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="inline-flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
            <span className="text-white font-bold">S</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-sidebar-foreground">ERP</h2>
            <p className="text-xs text-slate-400">Academic System</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 border-b border-sidebar-border">
        <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
        <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentPage === item.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg"
                : "text-sidebar-foreground hover:bg-sidebar-accent/20"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-sidebar-border">
        <Button onClick={logout} className="w-full bg-red-600 hover:bg-red-700 text-white font-medium">
          Logout
        </Button>
      </div>
    </div>
  )
}
