import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

export default function GradesPage() {
  const { user } = useAuth()
  const { data: grades, loading, error, refetch } = useApi('/api/grades')
  const [selectedSemester, setSelectedSemester] = useState('Fall 2024')

  const semesters = ['Fall 2024', 'Spring 2024', 'Fall 2023', 'Spring 2023']

  const calculateGPA = () => {
    if (!grades) return 0
    
    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    }
    
    const totalPoints = grades.reduce((sum, grade) => sum + (gradePoints[grade.grade] || 0), 0)
    return grades.length > 0 ? (totalPoints / grades.length).toFixed(2) : 0
  }

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-400'
    if (grade.startsWith('B')) return 'text-blue-400'
    if (grade.startsWith('C')) return 'text-yellow-400'
    if (grade.startsWith('D')) return 'text-orange-400'
    return 'text-red-400'
  }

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
          <h1 className="text-3xl font-bold text-white mb-2">Grades</h1>
          <p className="text-slate-400">View your academic performance</p>
        </div>

        {/* GPA Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Current GPA</h3>
              <p className="text-slate-400">Based on completed assignments</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-blue-400">{calculateGPA()}</p>
              <p className="text-sm text-slate-400">out of 4.0</p>
            </div>
          </div>
        </div>

        {/* Semester Filter */}
        <div className="mb-6">
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {semesters.map((semester) => (
              <option key={semester} value={semester}>{semester}</option>
            ))}
          </select>
        </div>

        {/* Grades Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800">
            <h3 className="text-lg font-semibold text-white">Grade Report</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Assignment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {grades?.map((grade) => (
                  <tr key={grade.id} className="hover:bg-slate-800/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      {grade.course}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                      {grade.assignment}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-lg font-semibold ${getGradeColor(grade.grade)}`}>
                        {grade.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                      {grade.points}/100
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Assignments Completed</h3>
            <p className="text-2xl font-bold text-white">{grades?.length || 0}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Average Score</h3>
            <p className="text-2xl font-bold text-white">
              {grades?.length ? Math.round(grades.reduce((sum, g) => sum + g.points, 0) / grades.length) : 0}%
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-medium text-slate-400 mb-2">Class Rank</h3>
            <p className="text-2xl font-bold text-white">5th</p>
            <p className="text-xs text-slate-400">out of 45 students</p>
          </div>
        </div>
      </div>
    </div>
  )
}