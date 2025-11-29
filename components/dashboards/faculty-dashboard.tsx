"use client"
import { useAuth } from "@/context/auth-context"
import { Card } from "@/components/ui/card"

const assignedCourses = [
  { id: 1, name: "Data Structures", code: "CS201", students: 45, semester: "Fall 2024" },
  { id: 2, name: "Database Systems", code: "CS202", students: 38, semester: "Fall 2024" },
  { id: 3, name: "Web Development", code: "CS203", students: 52, semester: "Fall 2024" },
]

export default function FacultyDashboard() {
  const { user } = useAuth()

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome, Dr. {user?.name?.split(" ")[1]}!</h1>
          <p className="text-slate-400">Manage your courses and students</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Courses</p>
            <p className="text-3xl font-bold text-blue-400">3</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Students</p>
            <p className="text-3xl font-bold text-blue-400">135</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Pending Tasks</p>
            <p className="text-3xl font-bold text-blue-400">12</p>
          </Card>
        </div>

        {/* Assigned Courses */}
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Your Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {assignedCourses.map((course) => (
              <div key={course.id} className="p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
                <h4 className="font-medium text-white mb-1">{course.name}</h4>
                <p className="text-sm text-slate-400 mb-3">{course.code}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">{course.students} students</span>
                  <span className="text-xs text-blue-400">{course.semester}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
