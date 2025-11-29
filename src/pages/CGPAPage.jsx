import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function CGPAPage() {
  const { user } = useAuth()
  const [selectedYear, setSelectedYear] = useState(1)

  // Academic data organized by year
  const academicData = {
    year1: {
      name: "1st Year",
      semesters: [
        {
          id: 1,
          name: "Semester 1 (Odd)",
          subjects: [
            { code: 'CS101', name: 'Programming Fundamentals', credits: 4, grade: 'A', gradePoints: 9.5 },
            { code: 'MA101', name: 'Mathematics I', credits: 4, grade: 'A', gradePoints: 9.2 },
            { code: 'PH101', name: 'Physics', credits: 3, grade: 'A-', gradePoints: 8.8 },
            { code: 'EN101', name: 'English Communication', credits: 2, grade: 'A', gradePoints: 9.0 },
            { code: 'CS102', name: 'Computer Lab', credits: 2, grade: 'A+', gradePoints: 9.8 }
          ],
          sgpa: 9.2,
          totalCredits: 15
        },
        {
          id: 2,
          name: "Semester 2 (Even)",
          subjects: [
            { code: 'CS201', name: 'Data Structures', credits: 4, grade: 'A', gradePoints: 9.3 },
            { code: 'MA201', name: 'Mathematics II', credits: 4, grade: 'A-', gradePoints: 8.9 },
            { code: 'CS202', name: 'Object Oriented Programming', credits: 4, grade: 'A', gradePoints: 9.1 },
            { code: 'EC201', name: 'Digital Electronics', credits: 3, grade: 'A-', gradePoints: 8.7 },
            { code: 'CS203', name: 'Programming Lab', credits: 2, grade: 'A', gradePoints: 9.4 }
          ],
          sgpa: 9.1,
          totalCredits: 17
        }
      ],
      cgpa: 9.15
    },
    year2: {
      name: "2nd Year",
      semesters: [
        {
          id: 3,
          name: "Semester 3 (Odd)",
          subjects: [
            { code: 'CS301', name: 'Database Systems', credits: 4, grade: 'A+', gradePoints: 9.6 },
            { code: 'CS302', name: 'Computer Networks', credits: 4, grade: 'A', gradePoints: 9.2 },
            { code: 'CS303', name: 'Operating Systems', credits: 4, grade: 'A', gradePoints: 9.0 },
            { code: 'MA301', name: 'Discrete Mathematics', credits: 3, grade: 'A-', gradePoints: 8.8 },
            { code: 'CS304', name: 'Database Lab', credits: 2, grade: 'A', gradePoints: 9.3 }
          ],
          sgpa: 9.2,
          totalCredits: 17
        },
        {
          id: 4,
          name: "Semester 4 (Even)",
          subjects: [
            { code: 'AIML', name: 'Artificial Intelligence & Machine Learning', credits: 4, grade: 'A+', gradePoints: 9.8 },
            { code: 'Java', name: 'Java Programming', credits: 3, grade: 'A', gradePoints: 9.5 },
            { code: 'Front-End', name: 'Front-End Development', credits: 3, grade: 'A', gradePoints: 9.2 },
            { code: 'Maths', name: 'Mathematics', credits: 3, grade: 'A', gradePoints: 9.6 }
          ],
          sgpa: 9.5,
          totalCredits: 13,
          current: true
        }
      ],
      cgpa: 9.35
    }
  }

  // Calculate overall CGPA from all 4 semesters
  const allSemesters = [...academicData.year1.semesters, ...academicData.year2.semesters]
  const totalCredits = allSemesters.reduce((sum, sem) => sum + sem.totalCredits, 0)
  const weightedSum = allSemesters.reduce((sum, sem) => sum + (sem.sgpa * sem.totalCredits), 0)
  const calculatedCGPA = (weightedSum / totalCredits).toFixed(2)

  const overallCGPA = user?.cgpa || calculatedCGPA
  const totalCGPA = user?.totalCgpa || 10
  
  const currentYearData = selectedYear === 1 ? academicData.year1 : academicData.year2

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-600'
    if (grade.startsWith('B')) return 'text-blue-600'
    if (grade.startsWith('C')) return 'text-yellow-600'
    if (grade.startsWith('D')) return 'text-orange-600'
    return 'text-red-600'
  }

  const getGPAColor = (gpa) => {
    if (gpa >= 9.0) return 'text-green-600'
    if (gpa >= 8.0) return 'text-blue-600'
    if (gpa >= 7.0) return 'text-yellow-600'
    if (gpa >= 6.0) return 'text-orange-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">🎯 My CGPA Dashboard</h1>
            <p className="text-gray-600 text-lg">Track your academic performance across semesters</p>
          </div>
        </div>

        {/* Overall CGPA Card */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-2xl p-8 mb-6 text-white">
          <div className="text-center">
            <p className="text-xl mb-2 opacity-90">Overall Cumulative GPA</p>
            <p className="text-7xl font-bold mb-2">{calculatedCGPA}</p>
            <p className="text-2xl opacity-90">out of {totalCGPA}</p>
            <div className="mt-6 flex justify-center space-x-8">
              <div className="text-center">
                <p className="text-3xl font-bold">{totalCredits}</p>
                <p className="text-sm opacity-90">Total Credits</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">4</p>
                <p className="text-sm opacity-90">Semesters</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">A</p>
                <p className="text-sm opacity-90">Grade</p>
              </div>
            </div>
          </div>
        </div>

        {/* Year Selection */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Academic Year</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedYear(1)}
              className={`p-6 rounded-xl border-2 transition-all ${
                selectedYear === 1
                  ? 'border-purple-500 bg-purple-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-purple-300'
              }`}
            >
              <div className="text-center">
                <p className="text-4xl mb-2">📘</p>
                <p className="text-2xl font-bold text-gray-900">1st Year</p>
                <p className="text-sm text-gray-600 mt-2">Semester 1 & 2</p>
                <div className="mt-3 flex justify-center space-x-4">
                  <div className="bg-blue-100 px-3 py-1 rounded-full">
                    <p className="text-xs text-gray-600">Sem 1 SGPA</p>
                    <p className="text-lg font-bold text-blue-600">{academicData.year1.semesters[0].sgpa}</p>
                  </div>
                  <div className="bg-green-100 px-3 py-1 rounded-full">
                    <p className="text-xs text-gray-600">Sem 2 SGPA</p>
                    <p className="text-lg font-bold text-green-600">{academicData.year1.semesters[1].sgpa}</p>
                  </div>
                </div>
                <p className="mt-3 text-lg font-bold text-purple-600">Year CGPA: {academicData.year1.cgpa}</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedYear(2)}
              className={`p-6 rounded-xl border-2 transition-all ${
                selectedYear === 2
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="text-center">
                <p className="text-4xl mb-2">📗</p>
                <p className="text-2xl font-bold text-gray-900">2nd Year</p>
                <p className="text-sm text-gray-600 mt-2">Semester 3 & 4</p>
                <div className="mt-3 flex justify-center space-x-4">
                  <div className="bg-blue-100 px-3 py-1 rounded-full">
                    <p className="text-xs text-gray-600">Sem 3 SGPA</p>
                    <p className="text-lg font-bold text-blue-600">{academicData.year2.semesters[0].sgpa}</p>
                  </div>
                  <div className="bg-green-100 px-3 py-1 rounded-full">
                    <p className="text-xs text-gray-600">Sem 4 SGPA</p>
                    <p className="text-lg font-bold text-green-600">{academicData.year2.semesters[1].sgpa}</p>
                  </div>
                </div>
                <p className="mt-3 text-lg font-bold text-blue-600">Year CGPA: {academicData.year2.cgpa}</p>
              </div>
            </button>
          </div>
        </div>

        {/* Semester Details for Selected Year */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{currentYearData.name} - Semester Details</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentYearData.semesters.map((semester) => (
              <div key={semester.id} className="border-2 border-gray-200 rounded-xl overflow-hidden">
                {/* Semester Header */}
                <div className={`px-6 py-4 ${semester.id % 2 === 1 ? 'bg-blue-50' : 'bg-green-50'}`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{semester.name}</h3>
                      {semester.current && (
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800 mt-1">
                          Current Semester
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">SGPA</p>
                      <p className={`text-3xl font-bold ${getGPAColor(semester.sgpa)}`}>
                        {semester.sgpa}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Credits: <span className="font-bold text-gray-900">{semester.totalCredits}</span></span>
                    <span className="text-sm text-gray-600">Subjects: <span className="font-bold text-gray-900">{semester.subjects.length}</span></span>
                  </div>
                </div>

                {/* Subject List */}
                <div className="p-4">
                  <div className="space-y-2">
                    {semester.subjects.map((subject, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{subject.name}</p>
                          <p className="text-xs text-gray-600 font-mono">{subject.code}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <p className="text-xs text-gray-600">Credits</p>
                            <p className="font-bold text-gray-900">{subject.credits}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-600">Grade</p>
                            <p className={`text-xl font-bold ${getGradeColor(subject.grade)}`}>{subject.grade}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-600">Points</p>
                            <p className="font-bold text-gray-900">{subject.gradePoints.toFixed(1)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CGPA Calculation Breakdown */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📊 CGPA Calculation</h2>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">CGPA is calculated based on all 4 semesters:</p>
            <div className="grid grid-cols-4 gap-4 mb-4">
              {allSemesters.map((sem, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <p className="text-sm text-gray-600">Sem {sem.id}</p>
                  <p className="text-2xl font-bold text-purple-600">{sem.sgpa}</p>
                  <p className="text-xs text-gray-500">{sem.totalCredits} credits</p>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-gray-300 pt-4">
              <p className="text-lg text-gray-700">
                CGPA = (Sem1×Credits + Sem2×Credits + Sem3×Credits + Sem4×Credits) ÷ Total Credits
              </p>
              <p className="text-xl font-bold text-purple-600 mt-2">
                CGPA = ({academicData.year1.semesters[0].sgpa}×{academicData.year1.semesters[0].totalCredits} + {academicData.year1.semesters[1].sgpa}×{academicData.year1.semesters[1].totalCredits} + {academicData.year2.semesters[0].sgpa}×{academicData.year2.semesters[0].totalCredits} + {academicData.year2.semesters[1].sgpa}×{academicData.year2.semesters[1].totalCredits}) ÷ {totalCredits} = {calculatedCGPA}
              </p>
            </div>
          </div>
        </div>

        {/* Performance Trend */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📈 Performance Trend</h2>
          <div className="flex items-end justify-around h-64 bg-gradient-to-t from-gray-50 to-white rounded-lg p-6">
            {allSemesters.map((sem, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div className="text-center mb-2">
                  <p className="text-2xl font-bold text-purple-600">{sem.sgpa}</p>
                </div>
                <div 
                  className={`w-20 rounded-t-lg transition-all duration-500 ${
                    index === 0 ? 'bg-blue-500' :
                    index === 1 ? 'bg-green-500' :
                    index === 2 ? 'bg-yellow-500' :
                    'bg-purple-500'
                  }`}
                  style={{ height: `${(sem.sgpa / 10.0) * 180}px` }}
                ></div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">Sem {sem.id}</p>
                  <p className="text-xs text-gray-600">{sem.totalCredits} cr</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}