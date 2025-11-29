import { useState, useEffect } from 'react'
import { useAuth } from '../context/auth-context'
import { useForm } from '../hooks/useApi'
import LoadingSpinner from '../components/common/LoadingSpinner'

export default function ProfilePage() {
  const { user, updateProfile, preferences, updatePreferences } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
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

  const validationRules = {
    name: (value) => !value ? 'Name is required' : '',
    email: (value) => {
      if (!value) return 'Email is required'
      if (!/\S+@\S+\.\S+/.test(value)) return 'Email is invalid'
      return ''
    }
  }

  const { values, errors, handleChange, handleBlur, validate, reset } = useForm(
    {
      name: user?.name || '',
      email: user?.email || '',
      department: user?.department || '',
      enrollmentNumber: user?.enrollmentNumber || ''
    },
    validationRules
  )

  const handleSave = async () => {
    if (!validate()) return

    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      updateProfile(values)
      setIsEditing(false)
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    reset()
    setIsEditing(false)
  }

  const handlePreferenceChange = (key, value) => {
    updatePreferences({ [key]: value })
  }

  const userCourses = courses.filter(course => user?.courses?.includes(course.code))
  const userAttendance = attendance.filter(att => att.userId === parseInt(user?.id))
  const userGrades = grades.filter(grade => grade.userId === parseInt(user?.id))
  const userFeePayments = feePayments.filter(fee => fee.userId === parseInt(user?.id))

  const attendancePercentage = userAttendance.length > 0 
    ? Math.round((userAttendance.filter(a => a.status === 'Present').length / userAttendance.length) * 100)
    : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header with Round Image */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex flex-col items-center">
            {/* Round Profile Picture */}
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-5xl font-bold shadow-xl">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="absolute bottom-0 right-0 w-10 h-10 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>

            {/* Student Name and ID */}
            <h1 className="text-3xl font-bold text-gray-900 mb-1">{user?.name}</h1>
            <p className="text-gray-600 mb-2">Student ID: {user?.id}</p>
            <p className="text-gray-500 text-sm mb-4">{user?.username}</p>

            {/* Quick Stats */}
            <div className="flex space-x-6 mt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">{user?.cgpa}</p>
                <p className="text-sm text-gray-600">CGPA</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{userCourses.length}</p>
                <p className="text-sm text-gray-600">Courses</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{attendancePercentage}%</p>
                <p className="text-sm text-gray-600">Attendance</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">{user?.section}</p>
                <p className="text-sm text-gray-600">Section</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Personal Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Full Name</p>
                  <p className="font-semibold text-gray-900">{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-gray-900">{user?.username}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Student ID</p>
                  <p className="font-semibold text-gray-900">{user?.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Section</p>
                  <p className="font-semibold text-gray-900">Section {user?.section}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">CGPA</p>
                  <p className="font-semibold text-purple-600 text-lg">{user?.cgpa} / {user?.totalCgpa}</p>
                </div>
              </div>
            </div>

            {/* Academic Performance */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Academic Performance</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Courses</span>
                  <span className="font-bold text-blue-600">{userCourses.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Attendance</span>
                  <span className="font-bold text-green-600">{attendancePercentage}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Assignments</span>
                  <span className="font-bold text-orange-600">{userGrades.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Payments Made</span>
                  <span className="font-bold text-purple-600">{userFeePayments.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Registered Courses */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📚 Registered Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userCourses.map((course) => (
                  <div key={course.id} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
                    <h3 className="font-bold text-gray-900 mb-1">{course.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">Code: {course.code}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">👨‍🏫 {course.instructor}</span>
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">{course.credits} Credits</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attendance Records */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📅 Attendance Records</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Course</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Date</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {userAttendance.map((att, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{att.courseCode}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{new Date(att.date).toLocaleDateString()}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            att.status === 'Present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {att.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Grades */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📊 Grades & Assignments</h2>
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

            {/* Fee Payment History */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">💳 Fee Payment History</h2>
              <div className="space-y-3">
                {userFeePayments.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div>
                      <p className="font-semibold text-gray-900">{payment.semester}</p>
                      <p className="text-sm text-gray-600">Transaction: {payment.transactionId}</p>
                      <p className="text-xs text-gray-500">Paid: {new Date(payment.paidDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">₹{payment.amount.toLocaleString()}</p>
                      <span className="inline-block mt-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                        {payment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}