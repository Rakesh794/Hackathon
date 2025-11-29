import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

export default function InternalMarksPage() {
  const { user } = useAuth()
  const { data: marksData, loading, error, refetch } = useApi('/api/internal-marks')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedSemester, setSelectedSemester] = useState('current')

  const subjects = ['all', 'AIML', 'Java', 'Front-End', 'Maths', 'Networks']
  const semesters = ['current', 'Fall 2024', 'Spring 2024', 'Fall 2023']

  const mockInternalMarks = [
    {
      id: 1,
      subject: 'AIML',
      subjectName: 'Artificial Intelligence & Machine Learning',
      instructor: 'Prasunna',
      semester: 'Fall 2024',
      assessments: [
        { type: 'Assignment 1 - ML Basics', maxMarks: 30, obtainedMarks: 28, date: '2024-09-15', weightage: '15%' },
        { type: 'Quiz 1 - AI Concepts', maxMarks: 20, obtainedMarks: 19, date: '2024-09-25', weightage: '10%' },
        { type: 'Mid-term Exam', maxMarks: 60, obtainedMarks: 56, date: '2024-10-15', weightage: '30%' },
        { type: 'Assignment 2 - Neural Networks', maxMarks: 30, obtainedMarks: 29, date: '2024-11-01', weightage: '15%' },
        { type: 'Project - ML Model', maxMarks: 40, obtainedMarks: 38, date: '2024-11-20', weightage: '20%' },
        { type: 'Quiz 2 - Deep Learning', maxMarks: 20, obtainedMarks: 18, date: '2024-11-25', weightage: '10%' }
      ],
      totalObtained: 188,
      totalMax: 200,
      percentage: 94.0
    },
    {
      id: 2,
      subject: 'Java',
      subjectName: 'Java Programming',
      instructor: 'Padmavathi',
      semester: 'Fall 2024',
      assessments: [
        { type: 'Assignment 1 - OOP Concepts', maxMarks: 25, obtainedMarks: 23, date: '2024-09-18', weightage: '15%' },
        { type: 'Lab Test 1 - Basic Programs', maxMarks: 30, obtainedMarks: 28, date: '2024-09-28', weightage: '20%' },
        { type: 'Quiz 1 - Java Fundamentals', maxMarks: 15, obtainedMarks: 14, date: '2024-10-05', weightage: '10%' },
        { type: 'Mid-term Exam', maxMarks: 50, obtainedMarks: 47, date: '2024-10-18', weightage: '25%' },
        { type: 'Assignment 2 - Collections', maxMarks: 25, obtainedMarks: 24, date: '2024-11-08', weightage: '15%' },
        { type: 'Lab Test 2 - Advanced Java', maxMarks: 30, obtainedMarks: 27, date: '2024-11-22', weightage: '15%' }
      ],
      totalObtained: 163,
      totalMax: 175,
      percentage: 93.1
    },
    {
      id: 3,
      subject: 'Front-End',
      subjectName: 'Front-End Development',
      instructor: 'K V Prasad',
      semester: 'Fall 2024',
      assessments: [
        { type: 'Assignment 1 - HTML/CSS', maxMarks: 25, obtainedMarks: 24, date: '2024-09-20', weightage: '15%' },
        { type: 'Project 1 - Responsive Design', maxMarks: 35, obtainedMarks: 33, date: '2024-10-02', weightage: '20%' },
        { type: 'Quiz 1 - JavaScript Basics', maxMarks: 20, obtainedMarks: 18, date: '2024-10-10', weightage: '10%' },
        { type: 'Mid-term Practical', maxMarks: 50, obtainedMarks: 48, date: '2024-10-20', weightage: '25%' },
        { type: 'Assignment 2 - React Components', maxMarks: 30, obtainedMarks: 28, date: '2024-11-05', weightage: '15%' },
        { type: 'Final Project - Web App', maxMarks: 40, obtainedMarks: 37, date: '2024-11-28', weightage: '15%' }
      ],
      totalObtained: 188,
      totalMax: 200,
      percentage: 94.0
    },
    {
      id: 4,
      subject: 'Maths',
      subjectName: 'Mathematics',
      instructor: 'Ibrahim',
      semester: 'Fall 2024',
      assessments: [
        { type: 'Assignment 1 - Calculus', maxMarks: 20, obtainedMarks: 19, date: '2024-09-22', weightage: '15%' },
        { type: 'Quiz 1 - Linear Algebra', maxMarks: 15, obtainedMarks: 14, date: '2024-10-01', weightage: '10%' },
        { type: 'Mid-term Exam', maxMarks: 60, obtainedMarks: 57, date: '2024-10-22', weightage: '35%' },
        { type: 'Assignment 2 - Probability', maxMarks: 20, obtainedMarks: 19, date: '2024-11-10', weightage: '15%' },
        { type: 'Quiz 2 - Statistics', maxMarks: 15, obtainedMarks: 13, date: '2024-11-18', weightage: '10%' },
        { type: 'Problem Solving Test', maxMarks: 20, obtainedMarks: 18, date: '2024-11-26', weightage: '15%' }
      ],
      totalObtained: 140,
      totalMax: 150,
      percentage: 93.3
    },
    {
      id: 5,
      subject: 'Networks',
      subjectName: 'Computer Networks',
      instructor: 'Satheesh Babu',
      semester: 'Fall 2024',
      assessments: [
        { type: 'Assignment 1 - Network Basics', maxMarks: 25, obtainedMarks: 22, date: '2024-09-25', weightage: '15%' },
        { type: 'Lab Test 1 - Packet Tracer', maxMarks: 30, obtainedMarks: 27, date: '2024-10-05', weightage: '20%' },
        { type: 'Quiz 1 - OSI Model', maxMarks: 15, obtainedMarks: 13, date: '2024-10-12', weightage: '10%' },
        { type: 'Mid-term Exam', maxMarks: 50, obtainedMarks: 44, date: '2024-10-25', weightage: '25%' },
        { type: 'Assignment 2 - Routing Protocols', maxMarks: 25, obtainedMarks: 23, date: '2024-11-12', weightage: '15%' },
        { type: 'Lab Test 2 - Network Security', maxMarks: 30, obtainedMarks: 26, date: '2024-11-27', weightage: '15%' }
      ],
      totalObtained: 155,
      totalMax: 175,
      percentage: 88.6
    }
  ]

  const filteredMarks = mockInternalMarks.filter(mark => {
    const subjectMatch = selectedSubject === 'all' || mark.subject === selectedSubject
    const semesterMatch = selectedSemester === 'current' || mark.semester === selectedSemester
    return subjectMatch && semesterMatch
  })

  const getGradeColor = (percentage) => {
    if (percentage >= 90) return 'text-green-600'
    if (percentage >= 80) return 'text-blue-600'
    if (percentage >= 70) return 'text-yellow-600'
    if (percentage >= 60) return 'text-orange-600'
    return 'text-red-600'
  }

  const getGrade = (percentage) => {
    if (percentage >= 90) return 'A+'
    if (percentage >= 80) return 'A'
    if (percentage >= 70) return 'B+'
    if (percentage >= 60) return 'B'
    if (percentage >= 50) return 'C'
    return 'F'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <ErrorMessage message={error} onRetry={refetch} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Internal Assessment Marks</h1>
          <p className="text-gray-600">Track your continuous assessment performance throughout the semester</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Subjects</h3>
            <p className="text-3xl font-bold text-gray-900">{mockInternalMarks.length}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Average Percentage</h3>
            <p className="text-3xl font-bold text-blue-600">
              {(mockInternalMarks.reduce((sum, mark) => sum + mark.percentage, 0) / mockInternalMarks.length).toFixed(1)}%
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Highest Score</h3>
            <p className="text-3xl font-bold text-green-600">
              {Math.max(...mockInternalMarks.map(mark => mark.percentage)).toFixed(1)}%
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Assessments</h3>
            <p className="text-3xl font-bold text-purple-600">
              {mockInternalMarks.reduce((sum, mark) => sum + mark.assessments.length, 0)}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject === 'all' ? 'All Subjects' : subject}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {semesters.map((semester) => (
                <option key={semester} value={semester}>
                  {semester === 'current' ? 'Current Semester' : semester}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subject-wise Internal Marks */}
        <div className="space-y-6">
          {filteredMarks.map((subjectMark) => (
            <div key={subjectMark.id} className="bg-white border border-gray-200 rounded-lg shadow-sm">
              {/* Subject Header */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{subjectMark.subjectName}</h3>
                    <p className="text-sm text-gray-600">Code: {subjectMark.subject} | Instructor: {subjectMark.instructor}</p>
                    <p className="text-sm text-gray-500">{subjectMark.semester}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-sm text-gray-600">Total Score</p>
                        <p className="text-lg font-bold text-gray-900">
                          {subjectMark.totalObtained}/{subjectMark.totalMax}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Percentage</p>
                        <p className={`text-2xl font-bold ${getGradeColor(subjectMark.percentage)}`}>
                          {subjectMark.percentage}%
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Grade</p>
                        <p className={`text-2xl font-bold ${getGradeColor(subjectMark.percentage)}`}>
                          {getGrade(subjectMark.percentage)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assessment Details */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assessment</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks Obtained</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Marks</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Weightage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {subjectMark.assessments.map((assessment, index) => {
                      const percentage = (assessment.obtainedMarks / assessment.maxMarks) * 100
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{assessment.type}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(assessment.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{assessment.obtainedMarks}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{assessment.maxMarks}</td>
                          <td className="px-6 py-4">
                            <span className={`text-sm font-semibold ${getGradeColor(percentage)}`}>
                              {percentage.toFixed(1)}%
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{assessment.weightage}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {filteredMarks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No internal marks found for the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}