"use client"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Grade {
  id: number
  studentName: string
  studentRoll: string
  subject: string
  score: number
  examType: string
  date: string
  outOf: number
}

const mockGrades: Grade[] = [
  {
    id: 1,
    studentName: "Alex Johnson",
    studentRoll: "CS2024001",
    subject: "Data Structures",
    score: 88,
    examType: "Midterm",
    date: "2025-01-10",
    outOf: 100,
  },
  {
    id: 2,
    studentName: "Emma Wilson",
    studentRoll: "CS2024002",
    subject: "Data Structures",
    score: 92,
    examType: "Midterm",
    date: "2025-01-10",
    outOf: 100,
  },
  {
    id: 3,
    studentName: "Michael Brown",
    studentRoll: "CS2024003",
    subject: "Database Systems",
    score: 85,
    examType: "Midterm",
    date: "2025-01-12",
    outOf: 100,
  },
  {
    id: 4,
    studentName: "Sarah Davis",
    studentRoll: "CS2024004",
    subject: "Web Development",
    score: 78,
    examType: "Quiz",
    date: "2025-01-15",
    outOf: 50,
  },
  {
    id: 5,
    studentName: "Alex Johnson",
    studentRoll: "CS2024001",
    subject: "Algorithms",
    score: 90,
    examType: "Assignment",
    date: "2025-01-08",
    outOf: 100,
  },
]

const gradeDistribution = [
  { range: "90-100", count: 8, fill: "#22c55e" },
  { range: "80-89", count: 12, fill: "#3b82f6" },
  { range: "70-79", count: 5, fill: "#eab308" },
  { range: "60-69", count: 2, fill: "#ef4444" },
]

const subjectPerformance = [
  { subject: "Data Structures", average: 87 },
  { subject: "Algorithms", average: 85 },
  { subject: "Database Systems", average: 82 },
  { subject: "Web Development", average: 78 },
]

export default function GradeManagement() {
  const [grades, setGrades] = useState<Grade[]>(mockGrades)
  const [searchTerm, setSearchTerm] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null)
  const [formData, setFormData] = useState<Omit<Grade, "id">>({
    studentName: "",
    studentRoll: "",
    subject: "Data Structures",
    score: 0,
    examType: "Midterm",
    date: new Date().toISOString().split("T")[0],
    outOf: 100,
  })

  const filteredGrades = grades.filter(
    (g) =>
      g.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.studentRoll.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const averageScore = (grades.reduce((sum, g) => sum + g.score, 0) / grades.length).toFixed(1)
  const highestScore = Math.max(...grades.map((g) => g.score))
  const lowestScore = Math.min(...grades.map((g) => g.score))

  const getLetterGrade = (score: number) => {
    if (score >= 90) return "A+"
    if (score >= 85) return "A"
    if (score >= 80) return "A-"
    if (score >= 75) return "B+"
    if (score >= 70) return "B"
    if (score >= 65) return "B-"
    if (score >= 60) return "C"
    return "F"
  }

  const getGradeColor = (score: number) => {
    if (score >= 90) return "bg-green-600/20 text-green-300"
    if (score >= 80) return "bg-blue-600/20 text-blue-300"
    if (score >= 70) return "bg-yellow-600/20 text-yellow-300"
    return "bg-red-600/20 text-red-300"
  }

  const openAddModal = () => {
    setSelectedGrade(null)
    setFormData({
      studentName: "",
      studentRoll: "",
      subject: "Data Structures",
      score: 0,
      examType: "Midterm",
      date: new Date().toISOString().split("T")[0],
      outOf: 100,
    })
    setShowModal(true)
  }

  const saveGrade = () => {
    if (!formData.studentName || !formData.studentRoll) {
      alert("Please fill in all required fields")
      return
    }

    if (selectedGrade) {
      setGrades(grades.map((g) => (g.id === selectedGrade.id ? { ...formData, id: g.id } : g)))
    } else {
      const newGrade: Grade = {
        ...formData,
        id: Math.max(...grades.map((g) => g.id), 0) + 1,
      }
      setGrades([...grades, newGrade])
    }

    setShowModal(false)
  }

  const deleteGrade = (id: number) => {
    if (confirm("Are you sure you want to delete this grade?")) {
      setGrades(grades.filter((g) => g.id !== id))
    }
  }

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Grade Management</h1>
            <p className="text-slate-400">Manage and analyze student grades</p>
          </div>
          <Button
            onClick={openAddModal}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
          >
            Add Grade
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Average Score</p>
            <p className="text-3xl font-bold text-blue-400">{averageScore}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Highest Score</p>
            <p className="text-3xl font-bold text-green-400">{highestScore}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Lowest Score</p>
            <p className="text-3xl font-bold text-red-400">{lowestScore}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Records</p>
            <p className="text-3xl font-bold text-blue-400">{grades.length}</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Grade Distribution */}
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Grade Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ range, count }) => `${range}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Subject Performance */}
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Subject Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={subjectPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="subject" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Bar dataKey="average" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search by student name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
        </div>

        {/* Grades Table */}
        <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Student</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Roll</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Subject</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Exam Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Score</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Grade</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredGrades.map((grade) => (
                  <tr key={grade.id} className="border-b border-slate-700 hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-sm text-white">{grade.studentName}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{grade.studentRoll}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{grade.subject}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{grade.examType}</td>
                    <td className="px-6 py-4 text-sm font-medium text-white">
                      {grade.score}/{grade.outOf}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Badge className={getGradeColor(grade.score)}>{getLetterGrade(grade.score)}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <button
                        onClick={() => {
                          setSelectedGrade(grade)
                          setFormData(grade)
                          setShowModal(true)
                        }}
                        className="text-blue-400 hover:text-blue-300 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteGrade(grade.id)}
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

      {/* Add/Edit Grade Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-slate-900 border-slate-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">{selectedGrade ? "Edit Grade" : "Add New Grade"}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedGrade ? "Update the grade details below." : "Fill in the grade details to add a new grade."}
            </DialogDescription>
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
              <label className="text-sm font-medium text-slate-300">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option>Data Structures</option>
                <option>Algorithms</option>
                <option>Database Systems</option>
                <option>Web Development</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Exam Type</label>
              <select
                value={formData.examType}
                onChange={(e) => setFormData({ ...formData, examType: e.target.value })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option>Midterm</option>
                <option>Final</option>
                <option>Quiz</option>
                <option>Assignment</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Score</label>
                <Input
                  type="number"
                  value={formData.score}
                  onChange={(e) => setFormData({ ...formData, score: Number.parseInt(e.target.value) })}
                  className="mt-1 bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Out Of</label>
                <Input
                  type="number"
                  value={formData.outOf}
                  onChange={(e) => setFormData({ ...formData, outOf: Number.parseInt(e.target.value) })}
                  className="mt-1 bg-slate-800 border-slate-700 text-white"
                />
              </div>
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
          </div>

          <DialogFooter>
            <Button onClick={() => setShowModal(false)} className="bg-slate-700 hover:bg-slate-600 text-white">
              Cancel
            </Button>
            <Button onClick={saveGrade} className="bg-blue-600 hover:bg-blue-700 text-white">
              {selectedGrade ? "Update Grade" : "Add Grade"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
