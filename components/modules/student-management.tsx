"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface Student {
  id: number
  name: string
  roll: string
  department: string
  email: string
  phone?: string
  enrollmentDate?: string
  status?: "active" | "inactive"
  gpa?: number
}

const mockStudents: Student[] = [
  {
    id: 1,
    name: "Alex Johnson",
    roll: "CS2024001",
    department: "CS",
    email: "alex@uni.edu",
    phone: "+1-555-0101",
    enrollmentDate: "2024-01-15",
    status: "active",
    gpa: 3.8,
  },
  {
    id: 2,
    name: "Emma Wilson",
    roll: "CS2024002",
    department: "CS",
    email: "emma@uni.edu",
    phone: "+1-555-0102",
    enrollmentDate: "2024-01-15",
    status: "active",
    gpa: 3.9,
  },
  {
    id: 3,
    name: "Michael Brown",
    roll: "CS2024003",
    department: "CS",
    email: "michael@uni.edu",
    phone: "+1-555-0103",
    enrollmentDate: "2024-01-15",
    status: "active",
    gpa: 3.6,
  },
  {
    id: 4,
    name: "Sarah Davis",
    roll: "CS2024004",
    department: "CS",
    email: "sarah@uni.edu",
    phone: "+1-555-0104",
    enrollmentDate: "2024-01-15",
    status: "inactive",
    gpa: 3.5,
  },
]

export default function StudentManagement() {
  const [students, setStudents] = useState<Student[]>(mockStudents)
  const [searchTerm, setSearchTerm] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [formData, setFormData] = useState<Omit<Student, "id">>({
    name: "",
    roll: "",
    department: "CS",
    email: "",
    phone: "",
    enrollmentDate: new Date().toISOString().split("T")[0],
    status: "active",
    gpa: 3.5,
  })

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.roll.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const openAddModal = () => {
    setSelectedStudent(null)
    setFormData({
      name: "",
      roll: "",
      department: "CS",
      email: "",
      phone: "",
      enrollmentDate: new Date().toISOString().split("T")[0],
      status: "active",
      gpa: 3.5,
    })
    setShowModal(true)
  }

  const openEditModal = (student: Student) => {
    setSelectedStudent(student)
    setFormData({
      name: student.name,
      roll: student.roll,
      department: student.department,
      email: student.email,
      phone: student.phone || "",
      enrollmentDate: student.enrollmentDate || "",
      status: student.status || "active",
      gpa: student.gpa || 3.5,
    })
    setShowModal(true)
  }

  const saveStudent = () => {
    if (!formData.name || !formData.roll || !formData.email) {
      alert("Please fill in required fields")
      return
    }

    if (selectedStudent) {
      setStudents(students.map((s) => (s.id === selectedStudent.id ? { ...formData, id: s.id } : s)))
    } else {
      const newStudent: Student = {
        ...formData,
        id: Math.max(...students.map((s) => s.id), 0) + 1,
      }
      setStudents([...students, newStudent])
    }

    setShowModal(false)
  }

  const deleteStudent = (id: number) => {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id))
    }
  }

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Student Management</h1>
            <p className="text-slate-400">View and manage all students</p>
          </div>
          <Button
            onClick={openAddModal}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
          >
            Add Student
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Students</p>
            <p className="text-3xl font-bold text-blue-400">{students.length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Active Students</p>
            <p className="text-3xl font-bold text-green-400">{students.filter((s) => s.status === "active").length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Inactive Students</p>
            <p className="text-3xl font-bold text-red-400">{students.filter((s) => s.status === "inactive").length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Average GPA</p>
            <p className="text-3xl font-bold text-purple-400">
              {(students.reduce((sum, s) => sum + (s.gpa || 0), 0) / students.length).toFixed(2)}
            </p>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
        </div>

        {/* Table */}
        <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Roll Number</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">GPA</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-slate-700 hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-sm text-white">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{student.roll}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{student.email}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="text-blue-400 font-medium">{student.gpa?.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Badge
                        className={
                          student.status === "active" ? "bg-green-600/20 text-green-300" : "bg-red-600/20 text-red-300"
                        }
                      >
                        {student.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <button
                        onClick={() => openEditModal(student)}
                        className="text-blue-400 hover:text-blue-300 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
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

      {/* Add/Edit Student Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-slate-900 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-white">{selectedStudent ? "Edit Student" : "Add New Student"}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedStudent
                ? "Update the student information below."
                : "Fill in the student details to add a new student."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Full name"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Roll Number *</label>
              <Input
                value={formData.roll}
                onChange={(e) => setFormData({ ...formData, roll: e.target.value })}
                placeholder="e.g., CS2024001"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Email *</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@uni.edu"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Phone</label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1-555-0000"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">GPA</label>
              <Input
                type="number"
                step="0.1"
                min="0"
                max="4"
                value={formData.gpa}
                onChange={(e) => setFormData({ ...formData, gpa: Number.parseFloat(e.target.value) })}
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as "active" | "inactive" })}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded-md p-2"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setShowModal(false)} className="bg-slate-700 hover:bg-slate-600 text-white">
              Cancel
            </Button>
            <Button onClick={saveStudent} className="bg-blue-600 hover:bg-blue-700 text-white">
              {selectedStudent ? "Update Student" : "Add Student"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
