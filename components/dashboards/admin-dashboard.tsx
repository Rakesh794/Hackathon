"use client"
import { useAuth } from "@/context/auth-context"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const systemStats = [
  { month: "August", students: 1200, faculty: 45, courses: 24 },
  { month: "September", students: 1250, faculty: 48, courses: 26 },
  { month: "October", students: 1300, faculty: 50, courses: 28 },
]

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">System overview and management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Students</p>
            <p className="text-3xl font-bold text-blue-400">1,300</p>
            <p className="text-xs text-slate-500 mt-2">↑ 4% this month</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Faculty Members</p>
            <p className="text-3xl font-bold text-blue-400">50</p>
            <p className="text-xs text-slate-500 mt-2">Active</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Active Courses</p>
            <p className="text-3xl font-bold text-blue-400">28</p>
            <p className="text-xs text-slate-500 mt-2">This semester</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">System Health</p>
            <p className="text-3xl font-bold text-green-400">99.9%</p>
            <p className="text-xs text-slate-500 mt-2">Uptime</p>
          </Card>
        </div>

        {/* System Statistics Chart */}
        <Card className="bg-slate-900/50 border-slate-800 p-6 mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">System Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={systemStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Legend />
              <Bar dataKey="students" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="faculty" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">Student Registration</span>
                <span className="text-xs text-blue-400">15 min ago</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">Course Created</span>
                <span className="text-xs text-blue-400">1 hour ago</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">Notice Posted</span>
                <span className="text-xs text-blue-400">3 hours ago</span>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">Database</span>
                <span className="text-xs text-green-400">Operational</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">API Server</span>
                <span className="text-xs text-green-400">Operational</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">Storage</span>
                <span className="text-xs text-green-400">Operational</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
