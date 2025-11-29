import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

export default function AttendancePage() {
  const { user } = useAuth()
  const { data: attendance, loading, error, refetch } = useApi('/api/attendance')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedSubject, setSelectedSubject] = useState('all')

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // Extended mock data for day-wise attendance
  const mockDayWiseAttendance = [
    { id: 1, subject: 'Data Structures', date: '2024-12-01', day: 'Monday', time: '09:00 AM', status: 'Present', period: 1 },
    { id: 2, subject: 'Database Systems', date: '2024-12-01', day: 'Monday', time: '11:00 AM', status: 'Present', period: 3 },
    { id: 3, subject: 'Web Development', date: '2024-12-01', day: 'Monday', time: '02:00 PM', status: 'Absent', period: 5 },
    { id: 4, subject: 'Data Structures', date: '2024-12-02', day: 'Tuesday', time: '10:00 AM', status: 'Present', period: 2 },
    { id: 5, subject: 'Algorithms', date: '2024-12-02', day: 'Tuesday', time: '01:00 PM', status: 'Present', period: 4 },
    { id: 6, subject: 'Database Systems', date: '2024-12-03', day: 'Wednesday', time: '09:00 AM', status: 'Present', period: 1 },
    { id: 7, subject: 'Web Development', date: '2024-12-03', day: 'Wednesday', time: '11:00 AM', status: 'Present', period: 3 },
    { id: 8, subject: 'Operating Systems', date: '2024-12-03', day: 'Wednesday', time: '03:00 PM', status: 'Absent', period: 6 },
    { id: 9, subject: 'Data Structures', date: '2024-12-04', day: 'Thursday', time: '10:00 AM', status: 'Present', period: 2 },
    { id: 10, subject: 'Algorithms', date: '2024-12-04', day: 'Thursday', time: '02:00 PM', status: 'Present', period: 5 },
    { id: 11, subject: 'Database Systems', date: '2024-12-05', day: 'Friday', time: '09:00 AM', status: 'Present', period: 1 },
    { id: 12, subject: 'Web Development', date: '2024-12-05', day: 'Friday', time: '11:00 AM', status: 'Present', period: 3 },
    { id: 13, subject: 'Artificial Intelligence & Machine Learning', date: '2024-12-06', day: 'Saturday', time: '09:00 AM', status: 'Present', period: 1 },
    { id: 14, subject: 'English Communication', date: '2024-12-06', day: 'Saturday', time: '11:00 AM', status: 'Present', period: 3 },
    { id: 15, subject: 'Software Engineering', date: '2024-12-07', day: 'Sunday', time: '10:00 AM', status: 'Present', period: 2 },
    { id: 16, subject: 'Computer Networks', date: '2024-12-07', day: 'Sunday', time: '02:00 PM', status: 'Absent', period: 5 },
  ]

  const subjects = ['all', ...new Set(mockDayWiseAttendance.map(record => record.subject))]

  const getAttendanceStats = () => {
    const total = mockDayWiseAttendance.length
    const present = mockDayWiseAttendance.filter(record => record.status === 'Present').length
    const absent = total - present
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0
    
    return { total, present, absent, percentage }
  }

  const getSubjectWiseStats = () => {
    const subjectStats = {}
    subjects.slice(1).forEach(subject => {
      const subjectRecords = mockDayWiseAttendance.filter(record => record.subject === subject)
      const total = subjectRecords.length
      const present = subjectRecords.filter(record => record.status === 'Present').length
      const percentage = total > 0 ? Math.round((present / total) * 100) : 0
      subjectStats[subject] = { total, present, absent: total - present, percentage }
    })
    return subjectStats
  }

  const stats = getAttendanceStats()
  const subjectStats = getSubjectWiseStats()

  const filteredAttendance = mockDayWiseAttendance.filter(record => {
    const subjectMatch = selectedSubject === 'all' || record.subject === selectedSubject
    const monthMatch = new Date(record.date).getMonth() === selectedMonth
    return subjectMatch && monthMatch
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <ErrorMessage message={error} onRetry={refetch} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Attendance</h1>
          <p className="text-slate-400">Track your attendance records</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Total Classes</h3>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Present</h3>
            <p className="text-3xl font-bold text-green-400">{stats.present}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Absent</h3>
            <p className="text-3xl font-bold text-red-400">{stats.absent}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Percentage</h3>
            <p className={`text-3xl font-bold ${stats.percentage >= 75 ? 'text-green-400' : 'text-red-400'}`}>
              {stats.percentage}%
            </p>
          </div>
        </div>

        {/* Month Filter */}
        <div className="mb-6">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {months.map((month, index) => (
              <option key={index} value={index}>{month}</option>
            ))}
          </select>
        </div>

        {/* Attendance Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800">
            <h3 className="text-lg font-semibold text-white">Attendance Records</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {attendance?.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-800/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      {record.course}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                      {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        record.status === 'Present' 
                          ? 'bg-green-900 text-green-300' 
                          : 'bg-red-900 text-red-300'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Attendance Warning */}
        {stats.percentage < 75 && (
          <div className="mt-6 bg-red-900/20 border border-red-800 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-red-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-red-300">
                <strong>Warning:</strong> Your attendance is below 75%. You need to maintain at least 75% attendance to be eligible for exams.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}