"use client"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/auth-context"
import CourseRegistration from "./course-registration"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface Course {
  id: string
  name: string
  code: string
  faculty: string
  credits: number
  students: number
  capacity: number
  schedule: string
  description: string
}

const initialCourses: Course[] = [
  {
    id: "1",
    name: "Data Structures",
    code: "CS201",
    faculty: "Dr. Sarah Williams",
    credits: 3,
    students: 45,
    capacity: 50,
    schedule: "Mon, Wed, Fri 10:00 AM",
    description: "Learn fundamental data structures and algorithms",
  },
  {
    id: "2",
    name: "Database Systems",
    code: "CS202",
    faculty: "Dr. John Smith",
    credits: 3,
    students: 38,
    capacity: 40,
    schedule: "Tue, Thu 2:00 PM",
    description: "Master database design and SQL",
  },
  {
    id: "3",
    name: "Web Development",
    code: "CS203",
    faculty: "Dr. Emily Brown",
    credits: 4,
    students: 52,
    capacity: 60,
    schedule: "Mon, Wed 3:00 PM",
    description: "Build modern web applications",
  },
]

export default function CourseManagement() {
  const { user } = useAuth()
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [searchTerm, setSearchTerm] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [formData, setFormData] = useState<Omit<Course, "id">>({
    name: "",
    code: "",
    faculty: "",
    credits: 3,
    students: 0,
    capacity: 50,
    schedule: "",
    description: "",
  })

  if (user?.role === "student") {
    return <CourseRegistration />
  }

  const filteredCourses = courses.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.code.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const openAddModal = () => {
    setSelectedCourse(null)
    setFormData({
      name: "",
      code: "",
      faculty: "",
      credits: 3,
      students: 0,
      capacity: 50,
      schedule: "",
      description: "",
    })
    setShowModal(true)
  }

  const openEditModal = (course: Course) => {
    setSelectedCourse(course)
    setFormData({
      name: course.name,
      code: course.code,
      faculty: course.faculty,
      credits: course.credits,
      students: course.students,
      capacity: course.capacity,
      schedule: course.schedule,
      description: course.description,
    })
    setShowModal(true)
  }

  const saveCourse = () => {
    if (!formData.name || !formData.code || !formData.faculty) {
      alert("Please fill in required fields")
      return
    }

    if (selectedCourse) {
      setCourses(courses.map((c) => (c.id === selectedCourse.id ? { ...formData, id: c.id } : c)))
    } else {
      const newCourse: Course = {
        ...formData,
        id: (Math.max(...courses.map((c) => Number.parseInt(c.id)), 0) + 1).toString(),
      }
      setCourses([...courses, newCourse])
    }

    setShowModal(false)
  }

  const deleteCourse = (id: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter((c) => c.id !== id))
    }
  }

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Courses</h1>
            <p className="text-slate-400">Manage courses and enrollments</p>
          </div>
          <Button
            onClick={openAddModal}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
          >
            Add Course
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Courses</p>
            <p className="text-3xl font-bold text-blue-400">{courses.length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Enrollments</p>
            <p className="text-3xl font-bold text-blue-400">{courses.reduce((sum, c) => sum + c.students, 0)}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Capacity</p>
            <p className="text-3xl font-bold text-blue-400">{courses.reduce((sum, c) => sum + c.capacity, 0)}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Avg Enrollment %</p>
            <p className="text-3xl font-bold text-blue-400">
              {(
                (courses.reduce((sum, c) => sum + c.students, 0) / courses.reduce((sum, c) => sum + c.capacity, 0)) *
                100
              ).toFixed(1)}
              %
            </p>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search by course name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const fillPercentage = (course.students / course.capacity) * 100
            const isFull = course.students >= course.capacity

            return (
              <Card
                key={course.id}
                className="bg-slate-900/50 border-slate-800 p-6 hover:border-blue-600/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{course.name}</h3>
                    <p className="text-sm text-slate-400">{course.code}</p>
                  </div>
                  {isFull && <Badge className="bg-red-600/20 text-red-300">Full</Badge>}
                </div>

                <p className="text-sm text-slate-300 mb-4">{course.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Faculty</span>
                    <span className="text-white font-medium">{course.faculty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Credits</span>
                    <span className="text-white font-medium">{course.credits}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Schedule</span>
                    <span className="text-white font-medium">{course.schedule}</span>
                  </div>

                  {/* Enrollment Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">Enrollment</span>
                      <span className="text-white font-medium">
                        {course.students}/{course.capacity}
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${isFull ? "bg-red-500" : "bg-blue-500"}`}
                        style={{ width: `${Math.min(fillPercentage, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(course)}
                    className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCourse(course.id)}
                    className="flex-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Add/Edit Course Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-slate-900 border-slate-800 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">{selectedCourse ? "Edit Course" : "Add New Course"}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedCourse ? "Update the course details below." : "Fill in the course details to add a new course."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Course Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Data Structures"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Course Code *</label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., CS201"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Faculty *</label>
              <Input
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                placeholder="e.g., Dr. Sarah Williams"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Credits</label>
                <Input
                  type="number"
                  value={formData.credits}
                  onChange={(e) => setFormData({ ...formData, credits: Number.parseInt(e.target.value) })}
                  className="mt-1 bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Capacity</label>
                <Input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: Number.parseInt(e.target.value) })}
                  className="mt-1 bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Schedule</label>
              <Input
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                placeholder="e.g., Mon, Wed, Fri 10:00 AM"
                className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Course description..."
                rows={3}
                className="mt-1 w-full bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 rounded-lg p-2"
              />
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setShowModal(false)} className="bg-slate-700 hover:bg-slate-600 text-white">
              Cancel
            </Button>
            <Button onClick={saveCourse} className="bg-blue-600 hover:bg-blue-700 text-white">
              {selectedCourse ? "Update Course" : "Add Course"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
