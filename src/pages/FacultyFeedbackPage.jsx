import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function FacultyFeedbackPage() {
  const { user } = useAuth()
  const [selectedFaculty, setSelectedFaculty] = useState('')
  const [feedbackData, setFeedbackData] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const facultyList = [
    { id: 1, name: 'Dr. Smith', subject: 'Data Structures', department: 'Computer Science' },
    { id: 2, name: 'Dr. Johnson', subject: 'Database Systems', department: 'Computer Science' },
    { id: 3, name: 'Dr. Williams', subject: 'Web Development', department: 'Computer Science' },
    { id: 4, name: 'Dr. Brown', subject: 'Algorithms', department: 'Computer Science' },
    { id: 5, name: 'Dr. Davis', subject: 'Operating Systems', department: 'Computer Science' },
    { id: 6, name: 'Dr. Taylor', subject: 'Mathematics', department: 'Mathematics' },
    { id: 7, name: 'Dr. Anderson', subject: 'Artificial Intelligence & Machine Learning', department: 'Computer Science' },
    { id: 8, name: 'Prof. Thompson', subject: 'English Communication', department: 'English' },
    { id: 9, name: 'Dr. Wilson', subject: 'Software Engineering', department: 'Computer Science' },
    { id: 10, name: 'Dr. Martinez', subject: 'Computer Networks', department: 'Computer Science' }
  ]

  const feedbackQuestions = [
    {
      id: 'teaching_quality',
      question: 'How would you rate the overall teaching quality?',
      type: 'rating'
    },
    {
      id: 'subject_knowledge',
      question: 'How well does the faculty demonstrate subject knowledge?',
      type: 'rating'
    },
    {
      id: 'communication',
      question: 'How effective is the faculty\'s communication?',
      type: 'rating'
    },
    {
      id: 'availability',
      question: 'How accessible is the faculty for doubts and queries?',
      type: 'rating'
    },
    {
      id: 'punctuality',
      question: 'How punctual is the faculty for classes?',
      type: 'rating'
    },
    {
      id: 'course_coverage',
      question: 'How well is the course syllabus covered?',
      type: 'rating'
    },
    {
      id: 'assignment_feedback',
      question: 'How helpful is the feedback on assignments and exams?',
      type: 'rating'
    },
    {
      id: 'overall_satisfaction',
      question: 'Overall satisfaction with the faculty',
      type: 'rating'
    },
    {
      id: 'suggestions',
      question: 'Any suggestions for improvement?',
      type: 'text'
    },
    {
      id: 'best_aspects',
      question: 'What are the best aspects of this faculty\'s teaching?',
      type: 'text'
    }
  ]

  const handleRatingChange = (questionId, rating) => {
    setFeedbackData(prev => ({
      ...prev,
      [questionId]: rating
    }))
  }

  const handleTextChange = (questionId, text) => {
    setFeedbackData(prev => ({
      ...prev,
      [questionId]: text
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedFaculty) {
      alert('Please select a faculty member')
      return
    }
    
    // Simulate feedback submission
    console.log('Feedback submitted:', { faculty: selectedFaculty, feedback: feedbackData })
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setSelectedFaculty('')
      setFeedbackData({})
    }, 3000)
  }

  const RatingComponent = ({ questionId, question }) => (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">{question}</label>
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => handleRatingChange(questionId, rating)}
            className={`w-12 h-12 rounded-full border-2 transition-colors ${
              feedbackData[questionId] === rating
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
          >
            {rating}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Poor</span>
        <span>Excellent</span>
      </div>
    </div>
  )

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-green-600 mb-4">
            <svg className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Feedback Submitted Successfully!</h2>
          <p className="text-gray-600">Thank you for your valuable feedback.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Faculty Feedback</h1>
          <p className="text-gray-600">Provide feedback on your faculty members to help improve teaching quality</p>
        </div>

        {/* Faculty Selection */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Faculty</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {facultyList.map((faculty) => (
              <div
                key={faculty.id}
                onClick={() => setSelectedFaculty(faculty.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  selectedFaculty === faculty.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h3 className="font-semibold text-gray-900">{faculty.name}</h3>
                <p className="text-sm text-gray-600">{faculty.subject}</p>
                <p className="text-xs text-gray-500">{faculty.department}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Form */}
        {selectedFaculty && (
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Feedback for {facultyList.find(f => f.id === selectedFaculty)?.name}
            </h2>

            {feedbackQuestions.map((question) => (
              <div key={question.id}>
                {question.type === 'rating' ? (
                  <RatingComponent questionId={question.id} question={question.question} />
                ) : (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {question.question}
                    </label>
                    <textarea
                      rows={4}
                      value={feedbackData[question.id] || ''}
                      onChange={(e) => handleTextChange(question.id, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your feedback..."
                    />
                  </div>
                )}
              </div>
            ))}

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedFaculty('')
                  setFeedbackData({})
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Submit Feedback
              </button>
            </div>
          </form>
        )}

        {/* Previous Feedback */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Previous Feedback</h2>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Faculty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">Dr. Smith</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Data Structures</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Nov 15, 2024</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Submitted
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">Dr. Johnson</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Database Systems</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Nov 10, 2024</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Submitted
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}