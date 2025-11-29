import { useState, useEffect } from "react"
import { useAuth } from "../../context/auth-context"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [attendance, setAttendance] = useState([])
  const [grades, setGrades] = useState([])
  const [feePayments, setFeePayments] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, attendanceRes, gradesRes, feePaymentsRes] = await Promise.all([
          fetch('http://localhost:3001/courses'),
          fetch('http://localhost:3001/attendance'),
          fetch('http://localhost:3001/grades'),
          fetch('http://localhost:3001/feePayments')
        ])

        if (coursesRes.ok) setCourses(await coursesRes.json())
        if (attendanceRes.ok) setAttendance(await attendanceRes.json())
        if (gradesRes.ok) setGrades(await gradesRes.json())
        if (feePaymentsRes.ok) setFeePayments(await feePaymentsRes.json())
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [])

  const userCourses = courses.filter(course => user?.courses?.includes(course.code))
  const userAttendance = attendance.filter(att => att.userId === parseInt(user?.id))
  const userGrades = grades.filter(grade => grade.userId === parseInt(user?.id))
  const userFeePayments = feePayments.filter(fee => fee.userId === parseInt(user?.id))

  // Faculty Dashboard
  if (user?.role === 'faculty') {
    return (
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Faculty Dashboard 👨‍🏫
          </h1>
          <p className="text-gray-600">Manage your courses and student activities</p>
        </div>

        {/* Faculty Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">My Courses</p>
            <p className="text-3xl font-bold text-gray-900">{user?.courses?.length || 0}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-3xl font-bold text-gray-900">3</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Assignments</p>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Classes Today</p>
            <p className="text-3xl font-bold text-gray-900">4</p>
          </div>
        </div>

        {/* My Courses */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">My Courses</h3>
          <div className="space-y-4">
            {courses.filter(c => c.instructor === user?.name || user?.courses?.includes(c.code)).map((course) => (
              <div key={course.id} className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-6 border border-green-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{course.name}</h4>
                    <p className="text-sm text-gray-600">Course Code: {course.code}</p>
                  </div>
                  <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-lg">
                    {course.credits} Credits
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Classroom</p>
                    <p className="font-semibold text-gray-900">🏛️ {course.classroom}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Total Students</p>
                    <p className="font-semibold text-gray-900">👥 3 Students</p>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Avg Attendance</p>
                    <p className="font-semibold text-green-600">📊 92%</p>
                  </div>
                </div>

                <div className="border-t border-green-200 pt-4">
                  <h5 className="font-semibold text-gray-900 mb-2">Course Details:</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">📅 Schedule:</span>
                      <span className="font-medium text-gray-900">Mon, Wed, Fri</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">⏰ Time:</span>
                      <span className="font-medium text-gray-900">10:00 AM - 11:00 AM</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">📝 Assignments:</span>
                      <span className="font-medium text-gray-900">4 Pending</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">📊 Exams:</span>
                      <span className="font-medium text-gray-900">Mid-term on Dec 20</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex space-x-3">
                  <button 
                    onClick={() => navigate('/attendance')}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                  >
                    Mark Attendance
                  </button>
                  <button 
                    onClick={() => navigate('/students')}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                  >
                    View Students
                  </button>
                  <button 
                    onClick={() => navigate('/grades')}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                  >
                    Grade Students
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/students')}
              className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all text-center border border-blue-200"
            >
              <div className="text-3xl mb-2">👥</div>
              <div className="text-sm font-semibold text-blue-900">View Students</div>
            </button>
            <button 
              onClick={() => navigate('/attendance')}
              className="p-4 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all text-center border border-green-200"
            >
              <div className="text-3xl mb-2">📅</div>
              <div className="text-sm font-semibold text-green-900">Mark Attendance</div>
            </button>
            <button 
              onClick={() => navigate('/courses')}
              className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all text-center border border-purple-200"
            >
              <div className="text-3xl mb-2">📚</div>
              <div className="text-sm font-semibold text-purple-900">My Courses</div>
            </button>
            <button 
              onClick={() => navigate('/grades')}
              className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 rounded-xl transition-all text-center border border-orange-200"
            >
              <div className="text-3xl mb-2">📊</div>
              <div className="text-sm font-semibold text-orange-900">Grade Students</div>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Admin Dashboard
  if (user?.role === 'admin') {
    return (
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard 👨‍💼
          </h1>
          <p className="text-gray-600">Manage university operations and monitor system-wide activities</p>
        </div>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-3xl font-bold text-gray-900">3</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">👨‍🏫</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Faculty</p>
            <p className="text-3xl font-bold text-gray-900">5</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Courses</p>
            <p className="text-3xl font-bold text-gray-900">{courses.length}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🏛️</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">Departments</p>
            <p className="text-3xl font-bold text-gray-900">3</p>
          </div>
        </div>

        {/* All Courses */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">All Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <div key={course.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{course.name}</h4>
                    <p className="text-sm text-gray-600">Code: {course.code}</p>
                  </div>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                    {course.credits} Credits
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">👨‍🏫 {course.instructor}</span>
                    <span className="text-gray-600">🏛️ {course.classroom}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/students')}
              className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all text-center border border-blue-200"
            >
              <div className="text-3xl mb-2">👥</div>
              <div className="text-sm font-semibold text-blue-900">Manage Students</div>
            </button>
            <button 
              onClick={() => navigate('/courses')}
              className="p-4 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all text-center border border-green-200"
            >
              <div className="text-3xl mb-2">📚</div>
              <div className="text-sm font-semibold text-green-900">Manage Courses</div>
            </button>
            <button 
              onClick={() => navigate('/attendance')}
              className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all text-center border border-purple-200"
            >
              <div className="text-3xl mb-2">📅</div>
              <div className="text-sm font-semibold text-purple-900">View Attendance</div>
            </button>
            <button 
              onClick={() => navigate('/fee-payment')}
              className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 rounded-xl transition-all text-center border border-orange-200"
            >
              <div className="text-3xl mb-2">💳</div>
              <div className="text-sm font-semibold text-orange-900">Fee Management</div>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Student/Faculty Dashboard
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
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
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

      {/* Fee Payments */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Fee Payment History</h3>
        <div className="space-y-3">
          {userFeePayments.length > 0 ? (
            userFeePayments.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{payment.semester}</p>
                  <p className="text-sm text-gray-600">Transaction ID: {payment.transactionId}</p>
                  <p className="text-xs text-gray-500 mt-1">Paid on: {new Date(payment.paidDate).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">₹{payment.amount.toLocaleString()}</p>
                  <span className="inline-block mt-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                    {payment.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No payment history available</p>
          )}
        </div>
      </div>
    </div>
  )
}
