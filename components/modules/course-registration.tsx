"use client"
import { useAuth } from "@/context/auth-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const availableCourses = [
  {
    id: "1",
    name: "Data Structures",
    code: "CS201",
    faculty: "Dr. Sarah Williams",
    credits: 3,
    students: 45,
    description: "Learn fundamental data structures and algorithms",
    schedule: "Mon, Wed, Fri 10:00 AM",
    capacity: 50,
  },
  {
    id: "2",
    name: "Database Systems",
    code: "CS202",
    faculty: "Dr. John Smith",
    credits: 3,
    students: 38,
    description: "Master database design and SQL",
    schedule: "Tue, Thu 2:00 PM",
    capacity: 40,
  },
  {
    id: "3",
    name: "Web Development",
    code: "CS203",
    faculty: "Dr. Emily Brown",
    credits: 4,
    students: 52,
    description: "Build modern web applications",
    schedule: "Mon, Wed 3:00 PM",
    capacity: 60,
  },
  {
    id: "4",
    name: "Machine Learning",
    code: "CS204",
    faculty: "Dr. Michael Chen",
    credits: 4,
    students: 35,
    description: "Introduction to machine learning concepts",
    schedule: "Tue, Thu 10:00 AM",
    capacity: 40,
  },
  {
    id: "5",
    name: "Software Engineering",
    code: "CS205",
    faculty: "Dr. Lisa Anderson",
    credits: 3,
    students: 42,
    description: "Software development practices and methodologies",
    schedule: "Fri 1:00 PM",
    capacity: 45,
  },
  {
    id: "6",
    name: "Computer Networks",
    code: "CS206",
    faculty: "Dr. James Wilson",
    credits: 3,
    students: 28,
    description: "Network architecture and protocols",
    schedule: "Mon, Wed 1:00 PM",
    capacity: 35,
  },
]

interface CourseCardProps {
  course: (typeof availableCourses)[0]
  isRegistered: boolean
  onRegister: () => void
  onUnregister: () => void
}

function CourseCard({ course, isRegistered, onRegister, onUnregister }: CourseCardProps) {
  const availableSeats = course.capacity - course.students
  const seatWarning = availableSeats < 5

  return (
    <Card className="bg-slate-900/50 border-slate-800 p-6 hover:border-blue-600/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">{course.name}</h3>
          <p className="text-sm text-slate-400">{course.code}</p>
        </div>
        {isRegistered && <Badge className="bg-green-600/20 text-green-300">Registered</Badge>}
      </div>

      <p className="text-sm text-slate-300 mb-4">{course.description}</p>

      <div className="space-y-2 mb-6 text-sm text-slate-300">
        <div className="flex justify-between">
          <span>Faculty:</span>
          <span className="text-white font-medium">{course.faculty}</span>
        </div>
        <div className="flex justify-between">
          <span>Credits:</span>
          <span className="text-white font-medium">{course.credits}</span>
        </div>
        <div className="flex justify-between">
          <span>Schedule:</span>
          <span className="text-white font-medium">{course.schedule}</span>
        </div>
        <div className="flex justify-between items-center">
          <span>Available Seats:</span>
          <span className={`font-medium ${seatWarning ? "text-orange-400" : "text-white"}`}>
            {availableSeats}/{course.capacity}
          </span>
        </div>
      </div>

      {isRegistered ? (
        <Button onClick={onUnregister} className="w-full bg-red-600 hover:bg-red-700 text-white font-medium">
          Drop Course
        </Button>
      ) : (
        <Button
          onClick={onRegister}
          disabled={availableSeats === 0}
          className={`w-full font-medium ${
            availableSeats === 0
              ? "bg-slate-700 cursor-not-allowed opacity-50"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {availableSeats === 0 ? "Course Full" : "Register"}
        </Button>
      )}
    </Card>
  )
}

export default function CourseRegistration() {
  const { user, registerCourse, unregisterCourse } = useAuth()
  const registeredCourseIds = user?.registeredCourses || []

  const registeredCourses = availableCourses.filter((c) => registeredCourseIds.includes(c.id))
  const availableCoursesList = availableCourses.filter((c) => !registeredCourseIds.includes(c.id))

  const totalCredits = registeredCourses.reduce((sum, c) => sum + c.credits, 0)

  return (
    <div className="p-8 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Course Registration</h1>
          <p className="text-slate-400">Browse and manage your course registrations</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Courses Registered</p>
            <p className="text-3xl font-bold text-blue-400">{registeredCourses.length}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Total Credits</p>
            <p className="text-3xl font-bold text-blue-400">{totalCredits}</p>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <p className="text-slate-400 text-sm mb-2">Available to Register</p>
            <p className="text-3xl font-bold text-blue-400">{availableCoursesList.length}</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="registered" className="space-y-6">
          <TabsList className="bg-slate-900/50 border border-slate-800">
            <TabsTrigger value="registered">Registered Courses ({registeredCourses.length})</TabsTrigger>
            <TabsTrigger value="available">Available Courses ({availableCoursesList.length})</TabsTrigger>
          </TabsList>

          {/* Registered Courses Tab */}
          <TabsContent value="registered" className="space-y-4">
            {registeredCourses.length === 0 ? (
              <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
                <p className="text-slate-400 text-lg">You haven't registered for any courses yet.</p>
                <p className="text-slate-500 text-sm mt-2">Browse available courses and register to get started.</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {registeredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isRegistered={true}
                    onRegister={() => registerCourse(course.id)}
                    onUnregister={() => unregisterCourse(course.id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Available Courses Tab */}
          <TabsContent value="available" className="space-y-4">
            {availableCoursesList.length === 0 ? (
              <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
                <p className="text-slate-400 text-lg">You're registered for all available courses!</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableCoursesList.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isRegistered={false}
                    onRegister={() => registerCourse(course.id)}
                    onUnregister={() => unregisterCourse(course.id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
