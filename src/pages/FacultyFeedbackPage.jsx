import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function FacultyFeedbackPage() {
  const { user } = useAuth()
  const [selectedFaculty, setSelectedFaculty] = useState('')
  const [feedbackData, setFeedbackData] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submittedFeedbacks, setSubmittedFeedbacks] = useState([
    { facultyId: 1, facultyName: 'Prasunna', subject: 'AIML', date: '2024-11-15' },
    { facultyId: 2, facultyName: 'Padmavathi', subject: 'Java', date: '2024-11-10' }
  ])

  const facultyList = [
    { id: 1, name: 'Prasunna', subject: 'AIML', subjectName: 'Artificial Intelligence & Machine Learning', department: 'Computer Science' },
    { id: 2, name: 'Padmavathi', subject: 'Java', subjectName: 'Java Programming', department: 'Computer Science' },
    { id: 3, name: 'K V Prasad', subject: 'Front-End', subjectName: 'Front-End Development', department: 'Computer Science' },
    { id: 4, name: 'Ibrahim', subject: 'Maths', subjectName: 'Mathematics', department: 'Mathematics' },
    { id: 5, name: 'Satheesh Babu', subject: 'Networks', subjectName: 'Computer Networks', department: 'Computer Science' }
  ]

  const feedbackQuestions = [
    {
      id: 'english_speaking',
      question: 'English Speaking Skills',
      description: 'Rate the faculty\'s English communication and speaking ability',
      type: 'rating'
    },
    {
      id: 'content_delivery',
      question: 'Content Delivery',
      description: 'How effectively does the faculty deliver the course content?',
      type: 'rating'
    },
    {
      id: 'lab_explanation',
      question: 'Lab/Practical Explanation',
      description: 'Rate the clarity of lab demonstrations and practical explanations',
      type: 'rating'
    },
    {
      id: 'subject_knowledge',
      question: 'Subject Knowledge',
      description: 'How well does the faculty demonstrate expertise in the subject?',
      type: 'rating'
    },
    {
      id: 'doubt_clearing',
      question: 'Doubt Clearing',
      description: 'How accessible and helpful is the faculty in clearing doubts?',
      type: 'rating'
    },
    {
      id: 'teaching_methodology',
      question: 'Teaching Methodology',
      description: 'Rate the teaching methods and techniques used',
      type: 'rating'
    },
    {
      id: 'punctuality',
      question: 'Punctuality & Regularity',
      description: 'How punctual and regular is the faculty for classes?',
      type: 'rating'
    },
    {
      id: 'assignment_feedback',
      question: 'Assignment & Exam Feedback',
      description: 'Quality of feedback provided on assignments and exams',
      type: 'rating'
    },
    {
      id: 'suggestions',
      question: 'Suggestions for Improvement',
      description: 'Any suggestions to help the faculty improve?',
      type: 'text'
    },
    {
      id: 'best_aspects',
      question: 'Best Aspects of Teaching',
      description: 'What do you appreciate most about this faculty\'s teaching?',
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
    
    // Get selected faculty details
    const faculty = facultyList.find(f => f.id === selectedFaculty)
    
    // Add to submitted feedbacks
    const newFeedback = {
      facultyId: faculty.id,
      facultyName: faculty.name,
      subject: faculty.subject,
      date: new Date().toISOString().split('T')[0]
    }
    
    setSubmittedFeedbacks(prev => [...prev, newFeedback])
    
    // Simulate feedback submission
    console.log('Feedback submitted:', { faculty: selectedFaculty, feedback: feedbackData })
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setSelectedFaculty('')
      setFeedbackData({})
    }, 3000)
  }

  const RatingComponent = ({ questionId, question, description }) => (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
      <label className="block text-base font-semibold text-gray-900 mb-1">{question}</label>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => handleRatingChange(questionId, rating)}
            className={`w-10 h-10 rounded-lg border-2 font-semibold transition-all ${
              feedbackData[questionId] === rating
                ? rating >= 8 ? 'bg-green-600 border-green-600 text-white' :
                  rating >= 6 ? 'bg-blue-600 border-blue-600 text-white' :
                  rating >= 4 ? 'bg-yellow-500 border-yellow-500 text-white' :
                  'bg-red-600 border-red-600 text-white'
                : 'border-gray-300 text-gray-600 hover:border-blue-400 hover:bg-blue-50'
            }`}
          >
            {rating}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>1 - Poor</span>
        <span>5 - Average</span>
        <span>10 - Excellent</span>
      </div>
      {feedbackData[questionId] && (
        <div className="mt-2 text-sm font-medium">
          <span className={`${
            feedbackData[questionId] >= 8 ? 'text-green-600' :
            feedbackData[questionId] >= 6 ? 'text-blue-600' :
            feedbackData[questionId] >= 4 ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            Selected: {feedbackData[questionId]}/10
          </span>
        </div>
      )}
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
            {facultyList.map((faculty) => {
              const alreadySubmitted = submittedFeedbacks.some(f => f.facultyId === faculty.id)
              return (
                <div
                  key={faculty.id}
                  onClick={() => !alreadySubmitted && setSelectedFaculty(faculty.id)}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    alreadySubmitted
                      ? 'border-green-200 bg-green-50 cursor-not-allowed opacity-75'
                      : selectedFaculty === faculty.id
                      ? 'border-blue-500 bg-blue-50 cursor-pointer'
                      : 'border-gray-200 hover:border-gray-300 cursor-pointer'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{faculty.name}</h3>
                      <p className="text-sm text-gray-600">{faculty.subject}</p>
                      <p className="text-xs text-gray-500">{faculty.department}</p>
                    </div>
                    {alreadySubmitted && (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        ✓ Submitted
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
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
                  <RatingComponent 
                    questionId={question.id} 
                    question={question.question}
                    description={question.description}
                  />
                ) : (
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <label className="block text-base font-semibold text-gray-900 mb-1">
                      {question.question}
                    </label>
                    <p className="text-sm text-gray-600 mb-3">{question.description}</p>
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
                {submittedFeedbacks.map((feedback, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{feedback.facultyName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{feedback.subject}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{new Date(feedback.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        Submitted
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}