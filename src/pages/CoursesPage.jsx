import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

export default function CoursesPage() {
  const { user, registerCourse, unregisterCourse } = useAuth()
  const { data: courses, loading, error, refetch } = useApi('/api/courses')
  const [filter, setFilter] = useState('all')

  const handleCourseAction = (courseId, action) => {
    if (action === 'register') {
      registerCourse(courseId)
    } else {
      unregisterCourse(courseId)
    }
  }

  const filteredCourses = courses?.filter(course => {
    if (filter === 'registered') {
      return user?.registeredCourses?.includes(course.id.toString())
    }
    if (filter === 'available') {
      return !user?.registeredCourses?.includes(course.id.toString())
    }
    return true
  }) || []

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Courses</h1>
          <p className="text-gray-600">Browse and manage your course registrations</p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex space-x-2">
            {['all', 'registered', 'available'].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === filterType
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const isRegistered = user?.registeredCourses?.includes(course.id.toString())
            
            return (
              <div key={course.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{course.name}</h3>
                  <p className="text-gray-600 text-sm">{course.code}</p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Instructor:</span>
                    <span className="text-gray-900">{course.instructor}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Credits:</span>
                    <span className="text-gray-900">{course.credits}</span>
                  </div>
                </div>

                {user?.role === 'student' && (
                  <button
                    onClick={() => handleCourseAction(course.id.toString(), isRegistered ? 'unregister' : 'register')}
                    className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      isRegistered
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {isRegistered ? 'Drop Course' : 'Register'}
                  </button>
                )}

                {isRegistered && (
                  <div className="mt-2 text-center">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Registered
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No courses found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}