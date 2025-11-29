"use client"
import { useAuth } from "@/context/auth-context"
import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const attendanceData = [
  { subject: "Mathematics", attendance: 85 },
  { subject: "Physics", attendance: 92 },
  { subject: "Chemistry", attendance: 78 },
  { subject: "English", attendance: 88 },
]

const gradesData = [
  { exam: "Midterm", math: 88, physics: 92, chemistry: 78 },
  { exam: "Quiz 1", math: 82, physics: 85, chemistry: 88 },
  { exam: "Quiz 2", math: 90, physics: 88, chemistry: 85 },
]

const upcomingExams = [
  { id: 1, subject: "Data Structures", date: "2025-12-15", time: "10:00 AM" },
  { id: 2, subject: "Database Systems", date: "2025-12-18", time: "2:00 PM" },
  { id: 3, subject: "Web Development", date: "2025-12-20", time: "11:00 AM" },
]

export default function StudentDashboard() {
  const { user } = useAuth()

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name?.split(" ")[0]}!</h1>
          <p className="text-slate-400">Here's your academic overview for this semester</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Average Attendance</p>
            <p className="text-3xl font-bold text-blue-400">85.75%</p>
            <p className="text-xs text-slate-500 mt-2">↑ 2.3% from last month</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Current GPA</p>
            <p className="text-3xl font-bold text-blue-400">3.8/4.0</p>
            <p className="text-xs text-slate-500 mt-2">Excellent performance</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Enrolled Courses</p>
            <p className="text-3xl font-bold text-blue-400">6</p>
            <p className="text-xs text-slate-500 mt-2">All on track</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Upcoming Exams</p>
            <p className="text-3xl font-bold text-blue-400">3</p>
            <p className="text-xs text-slate-500 mt-2">Next in 3 days</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Attendance Chart */}
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Attendance by Subject</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="subject" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Bar dataKey="attendance" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Grades Chart */}
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Grade Progression</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={gradesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="exam" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Line type="monotone" dataKey="math" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="physics" stroke="#8b5cf6" strokeWidth={2} />
                <Line type="monotone" dataKey="chemistry" stroke="#ec4899" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Upcoming Exams */}
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Upcoming Exams</h3>
          <div className="space-y-3">
            {upcomingExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <div>
                  <p className="font-medium text-white">{exam.subject}</p>
                  <p className="text-sm text-slate-400">
                    {exam.date} at {exam.time}
                  </p>
                </div>
                <span className="px-3 py-1 bg-blue-600/20 text-blue-300 text-xs font-medium rounded-full">
                  Upcoming
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
