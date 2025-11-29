import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function HallTicketPage() {
  const { user } = useAuth()
  const [selectedExam, setSelectedExam] = useState('semester')

  const examTypes = [
    { id: 'semester', name: 'Semester Examination', date: 'January 2025' },
    { id: 'midterm', name: 'Mid-term Examination', date: 'December 2024' },
    { id: 'practical', name: 'Practical Examination', date: 'December 2024' }
  ]

  const hallTicketData = {
    semester: {
      examName: 'End Semester Examination - Fall 2024',
      examPeriod: 'January 15 - January 30, 2025',
      studentInfo: {
        name: user?.name || 'Alex Johnson',
        enrollmentNo: user?.enrollmentNumber || 'CS2024001',
        course: 'Bachelor of Computer Science',
        semester: '4th Semester',
        section: 'A',
        photo: '/placeholder-user.jpg'
      },
      examSchedule: [
        { date: '2025-01-15', day: 'Wednesday', time: '09:00 AM - 12:00 PM', subject: 'Data Structures', code: 'CS201', room: 'Room 101', seat: '15' },
        { date: '2025-01-18', day: 'Saturday', time: '02:00 PM - 05:00 PM', subject: 'Database Systems', code: 'CS202', room: 'Room 205', seat: '15' },
        { date: '2025-01-20', day: 'Monday', time: '09:00 AM - 12:00 PM', subject: 'Web Development', code: 'CS203', room: 'Lab 1', seat: '15' },
        { date: '2025-01-23', day: 'Thursday', time: '02:00 PM - 05:00 PM', subject: 'Algorithms', code: 'CS204', room: 'Room 301', seat: '15' },
        { date: '2025-01-25', day: 'Saturday', time: '09:00 AM - 12:00 PM', subject: 'Operating Systems', code: 'CS205', room: 'Room 102', seat: '15' }
      ],
      instructions: [
        'Report to the examination hall 30 minutes before the scheduled time',
        'Bring your ID card and hall ticket for verification',
        'Mobile phones and electronic devices are strictly prohibited',
        'Use only blue or black ink pen for writing',
        'Do not write anything on the question paper',
        'Follow all COVID-19 safety protocols',
        'Late entry after 30 minutes will not be allowed',
        'Maintain silence and discipline in the examination hall'
      ],
      issuedDate: '2025-01-10',
      validUntil: '2025-01-30'
    }
  }

  const currentHallTicket = hallTicketData[selectedExam]

  const handleDownload = () => {
    // Simulate hall ticket download
    alert('Hall ticket downloaded successfully!')
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 no-print">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hall Ticket</h1>
          <p className="text-gray-600">Download and print your examination hall ticket</p>
        </div>

        {/* Exam Type Selection */}
        <div className="mb-8 no-print">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Examination</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {examTypes.map((exam) => (
              <div
                key={exam.id}
                onClick={() => setSelectedExam(exam.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  selectedExam === exam.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h3 className="font-semibold text-gray-900">{exam.name}</h3>
                <p className="text-sm text-gray-600">{exam.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mb-8 no-print">
          <div className="flex space-x-4">
            <button
              onClick={handleDownload}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </button>
          </div>
        </div>

        {/* Hall Ticket */}
        <div className="bg-white border-2 border-gray-300 rounded-lg p-8 print:border-black print:shadow-none">
          {/* Header */}
          <div className="text-center mb-8 border-b-2 border-gray-300 pb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-xl">KL</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">KL UNIVERSITY</h1>
                <p className="text-gray-600">Department of Computer Science</p>
              </div>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{currentHallTicket.examName}</h2>
            <p className="text-gray-700">{currentHallTicket.examPeriod}</p>
          </div>

          {/* Student Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Information</h3>
              <div className="space-y-3">
                <div className="flex">
                  <span className="w-32 text-gray-600">Name:</span>
                  <span className="font-medium text-gray-900">{currentHallTicket.studentInfo.name}</span>
                </div>
                <div className="flex">
                  <span className="w-32 text-gray-600">Enrollment No:</span>
                  <span className="font-medium text-gray-900">{currentHallTicket.studentInfo.enrollmentNo}</span>
                </div>
                <div className="flex">
                  <span className="w-32 text-gray-600">Course:</span>
                  <span className="font-medium text-gray-900">{currentHallTicket.studentInfo.course}</span>
                </div>
                <div className="flex">
                  <span className="w-32 text-gray-600">Semester:</span>
                  <span className="font-medium text-gray-900">{currentHallTicket.studentInfo.semester}</span>
                </div>
                <div className="flex">
                  <span className="w-32 text-gray-600">Section:</span>
                  <span className="font-medium text-gray-900">{currentHallTicket.studentInfo.section}</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-32 h-40 border-2 border-gray-300 rounded-lg flex items-center justify-center">
                <span className="text-gray-500 text-sm">Student Photo</span>
              </div>
            </div>
          </div>

          {/* Examination Schedule */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Examination Schedule</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Day</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Time</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Subject</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Code</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Room</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">Seat</th>
                  </tr>
                </thead>
                <tbody>
                  {currentHallTicket.examSchedule.map((exam, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{new Date(exam.date).toLocaleDateString()}</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{exam.day}</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{exam.time}</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{exam.subject}</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{exam.code}</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{exam.room}</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{exam.seat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Instructions for Candidates</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              {currentHallTicket.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>

          {/* Footer */}
          <div className="border-t-2 border-gray-300 pt-6 flex justify-between items-end">
            <div>
              <p className="text-sm text-gray-600">Issued Date: {new Date(currentHallTicket.issuedDate).toLocaleDateString()}</p>
              <p className="text-sm text-gray-600">Valid Until: {new Date(currentHallTicket.validUntil).toLocaleDateString()}</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-16 border-b border-gray-400 mb-2"></div>
              <p className="text-sm text-gray-600">Controller of Examinations</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .print\\:border-black {
            border-color: black !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  )
}