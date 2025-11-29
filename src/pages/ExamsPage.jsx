import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

export default function ExamsPage() {
  const { user } = useAuth()
  const { data: examsData, loading, error, refetch } = useApi('/api/exams')
  const [selectedType, setSelectedType] = useState('all')

  const examTypes = ['all', 'midterm', 'semester', 'quiz', 'practical', 'internal']

  const mockExams = [
    // Mid-term Exams
    { 
      id: 1, 
      subject: 'Data Structures', 
      type: 'midterm', 
      date: '2024-12-15', 
      time: '10:00 AM - 01:00 PM', 
      duration: '3 hours',
      room: 'Room 101',
      status: 'scheduled',
      syllabus: 'Chapters 1-5: Arrays, Linked Lists, Stacks, Queues',
      maxMarks: 50,
      examCode: 'CS201-MID'
    },
    { 
      id: 2, 
      subject: 'Database Systems', 
      type: 'midterm', 
      date: '2024-12-17', 
      time: '02:00 PM - 05:00 PM', 
      duration: '3 hours',
      room: 'Room 205',
      status: 'scheduled',
      syllabus: 'Chapters 1-6: ER Model, Relational Model, SQL Basics',
      maxMarks: 50,
      examCode: 'CS202-MID'
    },
    // Semester Exams
    { 
      id: 3, 
      subject: 'Data Structures', 
      type: 'semester', 
      date: '2025-01-15', 
      time: '09:00 AM - 12:00 PM', 
      duration: '3 hours',
      room: 'Room 101',
      status: 'scheduled',
      syllabus: 'Complete Syllabus: All Data Structures and Algorithms',
      maxMarks: 100,
      examCode: 'CS201-SEM'
    },
    { 
      id: 4, 
      subject: 'Database Systems', 
      type: 'semester', 
      date: '2025-01-18', 
      time: '02:00 PM - 05:00 PM', 
      duration: '3 hours',
      room: 'Room 205',
      status: 'scheduled',
      syllabus: 'Complete Syllabus: Database Design, SQL, Transactions, Indexing',
      maxMarks: 100,
      examCode: 'CS202-SEM'
    },
    { 
      id: 5, 
      subject: 'Web Development', 
      type: 'semester', 
      date: '2025-01-20', 
      time: '09:00 AM - 12:00 PM', 
      duration: '3 hours',
      room: 'Lab 1',
      status: 'scheduled',
      syllabus: 'Complete Syllabus: HTML, CSS, JavaScript, React, Node.js',
      maxMarks: 100,
      examCode: 'CS203-SEM'
    },
    // Practical Exams
    { 
      id: 6, 
      subject: 'Web Development', 
      type: 'practical', 
      date: '2024-12-10', 
      time: '09:00 AM - 11:00 AM', 
      duration: '2 hours',
      room: 'Lab 1',
      status: 'completed',
      syllabus: 'React Components and State Management',
      maxMarks: 30,
      examCode: 'CS203-PRAC1'
    },
    // Quiz Exams
    { 
      id: 7, 
      subject: 'Algorithms', 
      type: 'quiz', 
      date: '2024-12-08', 
      time: '11:00 AM - 12:00 PM', 
      duration: '1 hour',
      room: 'Room 301',
      status: 'completed',
      syllabus: 'Sorting Algorithms: Bubble, Selection, Insertion, Merge, Quick',
      maxMarks: 20,
      examCode: 'CS204-Q1'
    },
    { 
      id: 8, 
      subject: 'Operating Systems', 
      type: 'internal', 
      date: '2024-12-12', 
      time: '03:00 PM - 04:00 PM', 
      duration: '1 hour',
      room: 'Room 302',
      status: 'scheduled',
      syllabus: 'Process Management and Scheduling',
      maxMarks: 25,
      examCode: 'CS205-INT1'
    },
    // AI/ML Exams
    { 
      id: 9, 
      subject: 'Artificial Intelligence & Machine Learning', 
      type: 'midterm', 
      date: '2024-12-19', 
      time: '10:00 AM - 01:00 PM', 
      duration: '3 hours',
      room: 'Room 401',
      status: 'scheduled',
      syllabus: 'AI Fundamentals, ML Algorithms, Neural Networks Basics',
      maxMarks: 50,
      examCode: 'CS301-MID'
    },
    { 
      id: 10, 
      subject: 'Artificial Intelligence & Machine Learning', 
      type: 'semester', 
      date: '2025-01-22', 
      time: '09:00 AM - 12:00 PM', 
      duration: '3 hours',
      room: 'Room 401',
      status: 'scheduled',
      syllabus: 'Complete AI/ML Syllabus: Deep Learning, Computer Vision, NLP',
      maxMarks: 100,
      examCode: 'CS301-SEM'
    },
    // English Communication Exams
    { 
      id: 11, 
      subject: 'English Communication', 
      type: 'midterm', 
      date: '2024-12-16', 
      time: '02:00 PM - 04:00 PM', 
      duration: '2 hours',
      room: 'Room 501',
      status: 'scheduled',
      syllabus: 'Grammar, Vocabulary, Essay Writing, Comprehension',
      maxMarks: 40,
      examCode: 'EN101-MID'
    },
    { 
      id: 12, 
      subject: 'English Communication', 
      type: 'semester', 
      date: '2025-01-25', 
      time: '02:00 PM - 05:00 PM', 
      duration: '3 hours',
      room: 'Room 501',
      status: 'scheduled',
      syllabus: 'Complete English Syllabus: Advanced Writing, Presentation Skills',
      maxMarks: 80,
      examCode: 'EN101-SEM'
    },
    // Software Engineering Exams
    { 
      id: 13, 
      subject: 'Software Engineering', 
      type: 'midterm', 
      date: '2024-12-18', 
      time: '10:00 AM - 01:00 PM', 
      duration: '3 hours',
      room: 'Room 301',
      status: 'scheduled',
      syllabus: 'SDLC, Requirements Analysis, System Design',
      maxMarks: 50,
      examCode: 'CS204-MID'
    },
    { 
      id: 14, 
      subject: 'Software Engineering', 
      type: 'semester', 
      date: '2025-01-24', 
      time: '09:00 AM - 12:00 PM', 
      duration: '3 hours',
      room: 'Room 301',
      status: 'scheduled',
      syllabus: 'Complete SE Syllabus: Testing, Maintenance, Project Management',
      maxMarks: 100,
      examCode: 'CS204-SEM'
    },
    // Computer Networks Exams
    { 
      id: 15, 
      subject: 'Computer Networks', 
      type: 'midterm', 
      date: '2024-12-21', 
      time: '02:00 PM - 05:00 PM', 
      duration: '3 hours',
      room: 'Room 601',
      status: 'scheduled',
      syllabus: 'OSI Model, TCP/IP, Network Protocols',
      maxMarks: 50,
      examCode: 'CS205-MID'
    },
    { 
      id: 16, 
      subject: 'Computer Networks', 
      type: 'semester', 
      date: '2025-01-28', 
      time: '09:00 AM - 12:00 PM', 
      duration: '3 hours',
      room: 'Room 601',
      status: 'scheduled',
      syllabus: 'Complete Networks Syllabus: Routing, Security, Wireless Networks',
      maxMarks: 100,
      examCode: 'CS205-SEM'
    }
  ]

  // Exam Calendar/Important Dates
  const examDates = [
    { type: 'Mid-term Exam Period', startDate: '2024-12-15', endDate: '2024-12-22', description: 'Mid-semester examinations for all subjects' },
    { type: 'Semester Exam Period', startDate: '2025-01-15', endDate: '2025-01-30', description: 'Final semester examinations' },
    { type: 'Practical Exam Period', startDate: '2024-12-10', endDate: '2024-12-14', description: 'Laboratory and practical examinations' },
    { type: 'Result Declaration', startDate: '2025-02-15', endDate: '2025-02-20', description: 'Semester results will be declared' }
  ]

  const examResults = [
    { id: 1, subject: 'Web Development', type: 'practical', marks: 85, maxMarks: 100, grade: 'A' },
    { id: 2, subject: 'Algorithms', type: 'quiz', marks: 92, maxMarks: 100, grade: 'A+' }
  ]

  const filteredExams = mockExams.filter(exam => 
    selectedType === 'all' || exam.type === selectedType
  )

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'ongoing': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'midterm': return 'bg-purple-100 text-purple-800'
      case 'final': return 'bg-red-100 text-red-800'
      case 'quiz': return 'bg-yellow-100 text-yellow-800'
      case 'practical': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Examinations</h1>
          <p className="text-gray-600">View exam schedules, results, and important information</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Exams</h3>
            <p className="text-3xl font-bold text-gray-900">{mockExams.length}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Mid-term Exams</h3>
            <p className="text-3xl font-bold text-blue-600">
              {mockExams.filter(e => e.type === 'midterm').length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Semester Exams</h3>
            <p className="text-3xl font-bold text-purple-600">
              {mockExams.filter(e => e.type === 'semester').length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Completed</h3>
            <p className="text-3xl font-bold text-green-600">
              {mockExams.filter(e => e.status === 'completed').length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Average Score</h3>
            <p className="text-3xl font-bold text-orange-600">88.5%</p>
          </div>
        </div>

        {/* Important Exam Dates */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Important Exam Dates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {examDates.map((dateInfo, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{dateInfo.type}</h3>
                <div className="text-sm text-gray-600 mb-2">
                  <p>{new Date(dateInfo.startDate).toLocaleDateString()} - {new Date(dateInfo.endDate).toLocaleDateString()}</p>
                </div>
                <p className="text-xs text-gray-500">{dateInfo.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Exam Seating Plan */}
        {user?.role === 'student' && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">My Exam Seating Plan</h2>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exam</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hall</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Block</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Row</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seat No.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">AIML Mid-term</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>Dec 19, 2024</div>
                      <div className="text-xs text-gray-600">10:00 AM</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">Exam Hall A</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Block 1</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Row 3</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 text-sm font-bold rounded-lg bg-blue-100 text-blue-800">
                        A-15
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Java Mid-term</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>Dec 20, 2024</div>
                      <div className="text-xs text-gray-600">02:00 PM</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">Exam Hall B</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Block 2</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Row 5</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 text-sm font-bold rounded-lg bg-blue-100 text-blue-800">
                        B-22
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Front-End Mid-term</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>Dec 21, 2024</div>
                      <div className="text-xs text-gray-600">10:00 AM</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">Exam Hall A</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Block 1</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Row 4</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 text-sm font-bold rounded-lg bg-blue-100 text-blue-800">
                        A-18
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Maths Mid-term</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>Dec 22, 2024</div>
                      <div className="text-xs text-gray-600">02:00 PM</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">Exam Hall C</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Block 3</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Row 2</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 text-sm font-bold rounded-lg bg-blue-100 text-blue-800">
                        C-08
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> Please arrive 30 minutes before the exam time. Bring your ID card and hall ticket. 
                Mobile phones and electronic devices are not allowed in the examination hall.
              </p>
            </div>
          </div>
        )}

        {/* Recent Results */}
        {user?.role === 'student' && examResults.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Results</h2>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {examResults.map((result) => (
                    <tr key={result.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{result.subject}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getTypeColor(result.type)}`}>
                          {result.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{result.marks}/{result.maxMarks}</td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-semibold text-green-600">{result.grade}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{((result.marks / result.maxMarks) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Exam Type Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {examTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  selectedType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'All Exams' : type}
              </button>
            ))}
          </div>
        </div>

        {/* Exam Schedule */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Exam Schedule</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exam Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Marks</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredExams.map((exam) => (
                  <tr key={exam.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-mono text-gray-900">{exam.examCode}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{exam.subject}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getTypeColor(exam.type)}`}>
                        {exam.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="font-medium">{new Date(exam.date).toLocaleDateString()}</div>
                      <div className="text-gray-600 text-xs">{exam.time}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{exam.duration}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{exam.room}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{exam.maxMarks}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(exam.status)}`}>
                        {exam.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No exams found for the selected type.</p>
          </div>
        )}
      </div>
    </div>
  )
}