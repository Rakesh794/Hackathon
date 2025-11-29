import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function CGPAPage() {
  const { user } = useAuth()
  const [selectedYear, setSelectedYear] = useState('all')

  const semesterData = [
    {
      semester: 'Semester 1',
      year: '2023-24',
      subjects: [
        { code: 'CS101', name: 'Programming Fundamentals', credits: 4, grade: 'A', gradePoints: 4.0 },
        { code: 'MA101', name: 'Mathematics I', credits: 4, grade: 'A-', gradePoints: 3.7 },
        { code: 'PH101', name: 'Physics', credits: 3, grade: 'B+', gradePoints: 3.3 },
        { code: 'EN101', name: 'English Communication', credits: 2, grade: 'A', gradePoints: 4.0 },
        { code: 'CS102', name: 'Computer Lab', credits: 2, grade: 'A+', gradePoints: 4.0 }
      ],
      sgpa: 3.73,
      totalCredits: 15
    },
    {
      semester: 'Semester 2',
      year: '2023-24',
      subjects: [
        { code: 'CS201', name: 'Data Structures', credits: 4, grade: 'A', gradePoints: 4.0 },
        { code: 'MA201', name: 'Mathematics II', credits: 4, grade: 'B+', gradePoints: 3.3 },
        { code: 'CS202', name: 'Object Oriented Programming', credits: 4, grade: 'A-', gradePoints: 3.7 },
        { code: 'EC201', name: 'Digital Electronics', credits: 3, grade: 'B+', gradePoints: 3.3 },
        { code: 'CS203', name: 'Programming Lab', credits: 2, grade: 'A', gradePoints: 4.0 }
      ],
      sgpa: 3.65,
      totalCredits: 17
    },
    {
      semester: 'Semester 3',
      year: '2024-25',
      subjects: [
        { code: 'CS301', name: 'Database Systems', credits: 4, grade: 'A+', gradePoints: 4.0 },
        { code: 'CS302', name: 'Computer Networks', credits: 4, grade: 'A', gradePoints: 4.0 },
        { code: 'CS303', name: 'Operating Systems', credits: 4, grade: 'A-', gradePoints: 3.7 },
        { code: 'MA301', name: 'Discrete Mathematics', credits: 3, grade: 'B+', gradePoints: 3.3 },
        { code: 'CS304', name: 'Database Lab', credits: 2, grade: 'A', gradePoints: 4.0 }
      ],
      sgpa: 3.82,
      totalCredits: 17
    },
    {
      semester: 'Semester 4',
      year: '2024-25',
      subjects: [
        { code: 'AIML', name: 'Artificial Intelligence & Machine Learning', credits: 4, grade: 'A+', gradePoints: 4.0 },
        { code: 'Java', name: 'Java Programming', credits: 3, grade: 'A', gradePoints: 4.0 },
        { code: 'Front-End', name: 'Front-End Development', credits: 3, grade: 'A', gradePoints: 4.0 },
        { code: 'English', name: 'English Communication', credits: 2, grade: 'A-', gradePoints: 3.7 }
      ],
      sgpa: 3.95,
      totalCredits: 12,
      current: true
    }
  ]

  // Calculate overall CGPA
  const totalCreditsEarned = semesterData.reduce((sum, sem) => sum + sem.totalCredits, 0)
  const totalGradePoints = semesterData.reduce((sum, sem) => sum + (sem.sgpa * sem.totalCredits), 0)
  const overallCGPA = (totalGradePoints / totalCreditsEarned).toFixed(2)

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-600'
    if (grade.startsWith('B')) return 'text-blue-600'
    if (grade.startsWith('C')) return 'text-yellow-600'
    if (grade.startsWith('D')) return 'text-orange-600'
    return 'text-red-600'
  }

  const getGPAColor = (gpa) => {
    if (gpa >= 3.7) return 'text-green-600'
    if (gpa >= 3.3) return 'text-blue-600'
    if (gpa >= 3.0) return 'text-yellow-600'
    if (gpa >= 2.7) return 'text-orange-600'
    return 'text-red-600'
  }

  const filteredSemesters = selectedYear === 'all' 
    ? semesterData 
    : semesterData.filter(sem => sem.year === selectedYear)

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My CGPA</h1>
          <p className="text-gray-600">Track your cumulative grade point average and semester performance</p>
        </div>

        {/* CGPA Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Overall CGPA</h3>
            <p className={`text-4xl font-bold ${getGPAColor(parseFloat(overallCGPA))}`}>{overallCGPA}</p>
            <p className="text-sm text-gray-500">out of 4.0</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Current Semester SGPA</h3>
            <p className={`text-4xl font-bold ${getGPAColor(semesterData[semesterData.length - 1].sgpa)}`}>
              {semesterData[semesterData.length - 1].sgpa}
            </p>
            <p className="text-sm text-gray-500">Semester 4</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Credits</h3>
            <p className="text-4xl font-bold text-blue-600">{totalCreditsEarned}</p>
            <p className="text-sm text-gray-500">Credits completed</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Class Rank</h3>
            <p className="text-4xl font-bold text-purple-600">5</p>
            <p className="text-sm text-gray-500">out of 120 students</p>
          </div>
        </div>

        {/* Year Filter */}
        <div className="mb-6">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Years</option>
            <option value="2023-24">Academic Year 2023-24</option>
            <option value="2024-25">Academic Year 2024-25</option>
          </select>
        </div>

        {/* Semester-wise Performance */}
        <div className="space-y-6">
          {filteredSemesters.map((semester, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm">
              {/* Semester Header */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{semester.semester}</h3>
                    <p className="text-sm text-gray-600">Academic Year: {semester.year}</p>
                    {semester.current && (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 mt-1">
                        Current Semester
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-6">
                      <div>
                        <p className="text-sm text-gray-600">SGPA</p>
                        <p className={`text-2xl font-bold ${getGPAColor(semester.sgpa)}`}>
                          {semester.sgpa}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Credits</p>
                        <p className="text-2xl font-bold text-gray-900">{semester.totalCredits}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subject Details */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject Code</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {semester.subjects.map((subject, subIndex) => (
                      <tr key={subIndex} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-mono text-gray-900">{subject.code}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{subject.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{subject.credits}</td>
                        <td className="px-6 py-4">
                          <span className={`text-lg font-bold ${getGradeColor(subject.grade)}`}>
                            {subject.grade}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{subject.gradePoints.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* CGPA Trend */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">CGPA Trend</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex items-end space-x-4 h-40">
              {semesterData.map((sem, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="bg-blue-500 rounded-t w-full transition-all duration-300 hover:bg-blue-600"
                    style={{ height: `${(sem.sgpa / 4.0) * 100}%` }}
                  ></div>
                  <div className="mt-2 text-center">
                    <p className="text-xs font-medium text-gray-900">{sem.sgpa}</p>
                    <p className="text-xs text-gray-600">{sem.semester.replace('Semester ', 'S')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}