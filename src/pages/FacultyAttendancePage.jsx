import { useState } from 'react'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'

export default function FacultyAttendancePage() {
  const { user } = useAuth()
  const [selectedSection, setSelectedSection] = useState('')
  const [selectedHour, setSelectedHour] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [studentsLoaded, setStudentsLoaded] = useState(false)
  const [attendance, setAttendance] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Faculty's subjects (from auth context)
  const facultySubjects = user?.courses || ['CS201', 'CS202', 'CS203']
  
  // Available sections
  const sections = ['A', 'B', 'C', 'D']
  
  // Class hours
  const classHours = [
    { value: '1', label: '1st Hour (09:00 AM - 10:00 AM)' },
    { value: '2', label: '2nd Hour (10:00 AM - 11:00 AM)' },
    { value: '3', label: '3rd Hour (11:00 AM - 12:00 PM)' },
    { value: '4', label: '4th Hour (01:00 PM - 02:00 PM)' },
    { value: '5', label: '5th Hour (02:00 PM - 03:00 PM)' },
    { value: '6', label: '6th Hour (03:00 PM - 04:00 PM)' },
  ]

  // Subject mapping
  const subjectMapping = {
    'CS201': 'Data Structures',
    'CS202': 'Database Systems', 
    'CS203': 'Web Development',
    'CS301': 'Artificial Intelligence & Machine Learning',
    'EN101': 'English Communication',
    'CS204': 'Software Engineering',
    'CS205': 'Computer Networks'
  }

  // Mock students data for the selected section
  const mockStudents = [
    { id: 1, rollNo: 'CS2024001', name: 'Alex Johnson', section: 'A' },
    { id: 2, rollNo: 'CS2024002', name: 'Sarah Davis', section: 'A' },
    { id: 3, rollNo: 'CS2024003', name: 'Mike Wilson', section: 'A' },
    { id: 4, rollNo: 'CS2024004', name: 'Emily Chen', section: 'A' },
    { id: 5, rollNo: 'CS2024005', name: 'David Brown', section: 'A' },
    { id: 6, rollNo: 'CS2024006', name: 'Lisa Garcia', section: 'A' },
    { id: 7, rollNo: 'CS2024007', name: 'John Smith', section: 'B' },
    { id: 8, rollNo: 'CS2024008', name: 'Maria Rodriguez', section: 'B' },
    { id: 9, rollNo: 'CS2024009', name: 'James Taylor', section: 'B' },
    { id: 10, rollNo: 'CS2024010', name: 'Anna Lee', section: 'B' },
  ]

  const loadStudents = () => {
    if (selectedSection && selectedHour && selectedSubject && selectedDate) {
      setStudentsLoaded(true)
      // Initialize attendance state for all students
      const sectionStudents = mockStudents.filter(student => student.section === selectedSection)
      const initialAttendance = {}
      sectionStudents.forEach(student => {
        initialAttendance[student.id] = 'Present' // Default to Present
      })
      setAttendance(initialAttendance)
    }
  }

  const handleAttendanceChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }))
  }

  const handleSubmitAttendance = async () => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    alert(`Attendance submitted successfully for ${subjectMapping[selectedSubject]} - Section ${selectedSection} - ${classHours.find(h => h.value === selectedHour)?.label}`)
    
    // Reset form
    setSelectedSection('')
    setSelectedHour('')
    setSelectedSubject('')
    setStudentsLoaded(false)
    setAttendance({})
    setIsSubmitting(false)
  }

  const getSectionStudents = () => {
    return mockStudents.filter(student => student.section === selectedSection)
  }

  const getAttendanceStats = () => {
    const students = getSectionStudents()
    const present = students.filter(student => attendance[student.id] === 'Present').length
    const absent = students.length - present
    return { total: students.length, present, absent }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Faculty Attendance Management</h1>
          <p className="text-gray-600">Mark attendance for your students</p>
        </div>

        {/* Class Selection Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Class Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Subject Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Subject</option>
                {facultySubjects.map(code => (
                  <option key={code} value={code}>
                    {code} - {subjectMapping[code]}
                  </option>
                ))}
              </select>
            </div>

            {/* Section Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Section</option>
                {sections.map(section => (
                  <option key={section} value={section}>Section {section}</option>
                ))}
              </select>
            </div>

            {/* Hour Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Class Hour</label>
              <select
                value={selectedHour}
                onChange={(e) => setSelectedHour(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Hour</option>
                {classHours.map(hour => (
                  <option key={hour.value} value={hour.value}>{hour.label}</option>
                ))}
              </select>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            onClick={loadStudents}
            disabled={!selectedSection || !selectedHour || !selectedSubject || !selectedDate}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
          >
            Load Students
          </button>
        </div>

        {/* Students Attendance List */}
        {studentsLoaded && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {subjectMapping[selectedSubject]} - Section {selectedSection}
                </h2>
                <p className="text-gray-600">
                  {classHours.find(h => h.value === selectedHour)?.label} | {selectedDate}
                </p>
              </div>
              
              {/* Attendance Stats */}
              <div className="flex space-x-4 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{getAttendanceStats().present}</div>
                  <div className="text-gray-500">Present</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{getAttendanceStats().absent}</div>
                  <div className="text-gray-500">Absent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{getAttendanceStats().total}</div>
                  <div className="text-gray-500">Total</div>
                </div>
              </div>
            </div>

            {/* Students List */}
            <div className="space-y-3 mb-6">
              {getSectionStudents().map((student) => (
                <div key={student.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.rollNo}</div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAttendanceChange(student.id, 'Present')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        attendance[student.id] === 'Present'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                      }`}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleAttendanceChange(student.id, 'Absent')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        attendance[student.id] === 'Absent'
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-red-100'
                      }`}
                    >
                      Absent
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => {
                  setStudentsLoaded(false)
                  setAttendance({})
                }}
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitAttendance}
                disabled={isSubmitting}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center"
              >
                {isSubmitting ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Submitting...
                  </>
                ) : (
                  'Submit Attendance'
                )}
              </button>
            </div>
          </div>
        )}

        {/* Instructions */}
        {!studentsLoaded && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Instructions</h3>
            <ul className="text-blue-800 space-y-1">
              <li>• Select the subject you are teaching</li>
              <li>• Choose the section (A, B, C, or D)</li>
              <li>• Select the class hour/period</li>
              <li>• Pick the date for attendance</li>
              <li>• Click "Load Students" to see registered students</li>
              <li>• Mark each student as Present or Absent</li>
              <li>• Submit the attendance record</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}