import { useState, useEffect } from "react"
import { useAuth } from "../../context/auth-context"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [attendance, setAttendance] = useState([])
  const [grades, setGrades] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, attendanceRes, gradesRes] = await Promise.all([
          fetch('http://localhost:3001/courses'),
          fetch('http://localhost:3001/attendance'),
          fetch('http://localhost:3001/grades')
        ])

        if (coursesRes.ok) setCourses(await coursesRes.json())
        if (attendanceRes.ok) setAttendance(await attendanceRes.json())
        if (gradesRes.ok) setGrades(await gradesRes.json())
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const userCourses = courses.filter(course => user?.courses?.includes(course.code))
  const userAttendance = attendance.filter(att => att.userId === parseInt(user?.id))
  const userGrades = grades.filter(grade => grade.userId === parseInt(user?.id))

  return (
    <div className="p-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-gray-600">Here's what's happening with your account today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">CGPA</p>
          <p className="text-3xl font-bold text-gray-900">
            {user?.cgpa}<span className="text-lg text-gray-500">/{user?.totalCgpa}</span>
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📚</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Courses</p>
          <p className="text-3xl font-bold text-gray-900">{userCourses.length}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">👥</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Section</p>
          <p className="text-3xl font-bold text-gray-900">{user?.section || 'N/A'}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📈</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Avg Attendance</p>
          <p className="text-3xl font-bold text-gray-900">
            {userAttendance.length > 0 
              ? Math.round((userAttendance.filter(a => a.status === 'Present').length / userAttendance.length) * 100)
              : 0}%
          </p>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Enrolled Courses</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {userCourses.map((course) => (
            <div key={course.id} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{course.name}</h4>
                  <p className="text-sm text-gray-600">Code: {course.code}</p>
                </div>
                <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded">
                  {course.credits} Credits
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-purple-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">👨‍🏫 {course.instructor}</span>
                  <span className="text-gray-600">🏛️ {course.classroom}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Grades */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Grades</h3>
        <div className="space-y-3">
          {userGrades.map((grade, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900">{grade.courseCode}</p>
                <p className="text-sm text-gray-600">{grade.assignment}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-600">{grade.grade}</p>
                <p className="text-sm text-gray-600">{grade.points}/100</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
