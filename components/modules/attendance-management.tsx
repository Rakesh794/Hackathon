"use client"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface AttendanceRecord {
  id: number
  studentName: string
  studentRoll: string
  course: string
  date: string
  status: "present" | "absent" | "late"
}

interface SubjectAttendance {
  subject: string
  present: number
  absent: number
  late: number
}

const mockAttendanceData: AttendanceRecord[] = [
  {
    id: 1,
    studentName: "Alex Johnson",
    studentRoll: "CS2024001",
    course: "Data Structures",
    date: "2025-01-15",
    status: "present",
  },
  {
    id: 2,
    studentName: "Emma Wilson",
    studentRoll: "CS2024002",
    course: "Data Structures",
    date: "2025-01-15",
    status: "present",
  },
  {
    id: 3,
    studentName: "Michael Brown",
    studentRoll: "CS2024003",
    course: "Data Structures",
    date: "2025-01-15",
    status: "absent",
  },
  {
    id: 4,
    studentName: "Sarah Davis",
    studentRoll: "CS2024004",
    course: "Data Structures",
    date: "2025-01-15",
    status: "late",
  },
  {
    id: 5,
    studentName: "Alex Johnson",
    studentRoll: "CS2024001",
    course: "Database Systems",
    date: "2025-01-15",
    status: "present",
  },
  {
    id: 6,
    studentName: "Emma Wilson",
    studentRoll: "CS2024002",
    course: "Database Systems",
    date: "2025-01-15",
    status: "present",
  },
  {
    id: 7,
    studentName: "Michael Brown",
    studentRoll: "CS2024003",
    course: "Web Development",
    date: "2025-01-15",
    status: "present",
  },
]

const subjectSummary: SubjectAttendance[] = [
  { subject: "Data Structures", present: 32, absent: 8, late: 5 },
  { subject: "Database Systems", present: 38, absent: 2, late: 3 },
  { subject: "Web Development", present: 35, absent: 5, late: 4 },
]

const attendanceTrendData = [
  { date: "Jan 10", present: 28, absent: 10, late: 2 },
  { date: "Jan 12", present: 32, absent: 6, late: 2 },
  { date: "Jan 15", present: 35, absent: 8, late: 3 },
  { date: "Jan 17", present: 33, absent: 7, late: 4 },
  { date: "Jan 19", present: 36, absent: 5, late: 3 },
]

export default function AttendanceManagement() {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceData)
  const [showModal, setShowModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState("Data Structures")
  const [selectedDate, setSelectedDate] = useState("2025-01-15")
  const [formData, setFormData] = useState<Omit<AttendanceRecord, "id">>({
    studentName: "",
    studentRoll: "",
    course: "Data Structures",
    date: new Date().toISOString().split("T")[0],
    status: "present",
  })

  const filteredRecords = attendanceRecords.filter((r) => r.course === selectedCourse && r.date === selectedDate)

  const markAttendance = () => {
    if (!formData.studentName || !formData.studentRoll) {
      alert("Please fill in all fields")
      return
    }

    const newRecord: AttendanceRecord = {
      ...formData,
      id: Math.max(...attendanceRecords.map((r) => r.id), 0) + 1,
    }
    setAttendanceRecords([...attendanceRecords, newRecord])
    setShowModal(false)
    setFormData({
      studentName: "",
      studentRoll: "",
      course: "Data Structures",
      date: new Date().toISOString().split("T")[0],
      status: "present",
    })
  }

  const updateAttendance = (id: number, status: "present" | "absent" | "late") => {
    setAttendanceRecords(attendanceRecords.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  const deleteRecord = (id: number) => {
    setAttendanceRecords(attendanceRecords.filter((r) => r.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-600/20 text-green-300"
      case "absent":
        return "bg-red-600/20 text-red-300"
      case "late":
        return "bg-yellow-600/20 text-yellow-300"
      default:
        return "bg-slate-600/20 text-slate-300"
    }
  }

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Attendance Tracking</h1>
            <p className="text-slate-400">Monitor and manage student attendance</p>
          </div>
          <Button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
          >
            Mark Attendance
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Records</p>
            <p className="text-3xl font-bold text-blue-400">{attendanceRecords.length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Present</p>
            <p className="text-3xl font-bold text-green-400">
              {attendanceRecords.filter((r) => r.status === "present").length}
            </p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Absent</p>
            <p className="text-3xl font-bold text-red-400">
              {attendanceRecords.filter((r) => r.status === "absent").length}
            </p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Late</p>
            <p className="text-3xl font-bold text-yellow-400">
              {attendanceRecords.filter((r) => r.status === "late").length}
            </p>
          </Card>
        </div>

        {/* Trends Chart */}
        <Card className="bg-slate-900/50 border-slate-800 p-6 mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="#22c55e" strokeWidth={2} />
              <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="late" stroke="#eab308" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Subject Summary */}
        <Card className="bg-slate-900/50 border-slate-800 p-6 mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Subject Summary</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectSummary}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis dataKey="subject" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Legend />
              <Bar dataKey="present" fill="#22c55e" radius={[8, 8, 0, 0]} />
              <Bar dataKey="absent" fill="#ef4444" radius={[8, 8, 0, 0]} />
              <Bar dataKey="late" fill="#eab308" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Filters and Records */}
        <div className="mb-6 flex gap-4">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2 flex-1"
          >
            <option>Data Structures</option>
            <option>Database Systems</option>
            <option>Web Development</option>
          </select>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2"
          />
        </div>

        {/* Attendance Records Table */}
        <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Student Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Roll Number</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="border-b border-slate-700 hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-sm text-white">{record.studentName}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{record.studentRoll}</td>
                    <td className="px-6 py-4 text-sm">
                      <Badge className={getStatusColor(record.status)}>
                        {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <select
                        value={record.status}
                        onChange={(e) => updateAttendance(record.id, e.target.value as "present" | "absent" | "late")}
                        className="bg-slate-700 border border-slate-600 text-white rounded px-2 py-1 text-xs"
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                      </select>
                      <button
                        onClick={() => deleteRecord(record.id)}
                        className="text-red-400 hover:text-red-300 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Mark Attendance Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-slate-900 border-slate-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Mark Attendance</DialogTitle>
            <DialogDescription className="text-slate-400">Mark attendance for a student</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Student Name *</label>
              <Input
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                placeholder="Enter student name"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Roll Number *</label>
              <Input
                value={formData.studentRoll}
                onChange={(e) => setFormData({ ...formData, studentRoll: e.target.value })}
                placeholder="e.g., CS2024001"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Course</label>
              <select
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option>Data Structures</option>
                <option>Database Systems</option>
                <option>Web Development</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as "present" | "absent" | "late" })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setShowModal(false)} className="bg-slate-700 hover:bg-slate-600 text-white">
              Cancel
            </Button>
            <Button onClick={markAttendance} className="bg-blue-600 hover:bg-blue-700 text-white">
              Mark Attendance
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
