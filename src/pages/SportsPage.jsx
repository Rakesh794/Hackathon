import { useState } from 'react'
import { useApi } from '../hooks/useApi'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

export default function SportsPage() {
  const { user } = useAuth()
  const { data: sportsData, loading, error, refetch } = useApi('/api/sports')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'cricket', 'football', 'basketball', 'tennis', 'badminton', 'athletics']

  const mockEvents = [
    { id: 1, name: 'Inter-College Cricket Tournament', category: 'cricket', date: '2024-12-15', status: 'upcoming', participants: 45 },
    { id: 2, name: 'Football Championship', category: 'football', date: '2024-12-20', status: 'registration', participants: 32 },
    { id: 3, name: 'Basketball League', category: 'basketball', date: '2024-11-25', status: 'completed', participants: 28 },
    { id: 4, name: 'Tennis Singles', category: 'tennis', date: '2024-12-10', status: 'ongoing', participants: 16 },
    { id: 5, name: 'Badminton Doubles', category: 'badminton', date: '2024-12-05', status: 'upcoming', participants: 24 },
    { id: 6, name: 'Athletics Meet', category: 'athletics', date: '2024-12-30', status: 'registration', participants: 60 }
  ]

  const myRegistrations = [
    { id: 1, event: 'Inter-College Cricket Tournament', position: 'All-rounder', status: 'confirmed', sportName: 'Cricket' },
    { id: 2, event: 'Athletics Meet', position: '100m Sprint', status: 'pending', sportName: 'Athletics' },
    { id: 3, event: 'Football Championship', position: 'Midfielder', status: 'confirmed', sportName: 'Football' },
    { id: 4, event: 'Basketball League', position: 'Point Guard', status: 'waitlist', sportName: 'Basketball' }
  ]

  const registeredSports = [
    { id: 1, sportName: 'Cricket', level: 'College Team', position: 'All-rounder', coach: 'Mr. Sharma', practiceTime: 'Mon, Wed, Fri - 4:00 PM' },
    { id: 2, sportName: 'Football', level: 'Department Team', position: 'Midfielder', coach: 'Mr. Kumar', practiceTime: 'Tue, Thu - 5:00 PM' },
    { id: 3, sportName: 'Athletics', level: 'Individual', position: 'Sprinter', coach: 'Ms. Patel', practiceTime: 'Daily - 6:00 AM' }
  ]

  const filteredEvents = mockEvents.filter(event => 
    selectedCategory === 'all' || event.category === selectedCategory
  )

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800'
      case 'ongoing': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      case 'registration': return 'bg-yellow-100 text-yellow-800'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sports & Activities</h1>
          <p className="text-gray-600">Participate in sports events and track your activities</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Events</h3>
            <p className="text-3xl font-bold text-gray-900">{mockEvents.length}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">My Registrations</h3>
            <p className="text-3xl font-bold text-blue-600">{myRegistrations.length}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Ongoing Events</h3>
            <p className="text-3xl font-bold text-green-600">
              {mockEvents.filter(e => e.status === 'ongoing').length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Open Registration</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {mockEvents.filter(e => e.status === 'registration').length}
            </p>
          </div>
        </div>

        {/* Registered Sports */}
        {user?.role === 'student' && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">My Registered Sports</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {registeredSports.map((sport) => (
                <div key={sport.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{sport.sportName}</h3>
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {sport.level}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Position:</span>
                      <span className="text-gray-900">{sport.position}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Coach:</span>
                      <span className="text-gray-900">{sport.coach}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Practice:</span>
                      <span className="text-gray-900 text-xs">{sport.practiceTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Event Registrations */}
        {user?.role === 'student' && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Event Registrations</h2>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sport</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position/Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {myRegistrations.map((reg) => (
                    <tr key={reg.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{reg.sportName}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{reg.event}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{reg.position}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          reg.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                          reg.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {reg.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-blue-600 hover:text-blue-800">View Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'All Sports' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{event.name}</h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(event.status)}`}>
                  {event.status}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-900">{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Category:</span>
                  <span className="text-gray-900 capitalize">{event.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Participants:</span>
                  <span className="text-gray-900">{event.participants}</span>
                </div>
              </div>

              {user?.role === 'student' && event.status === 'registration' && (
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                  Register Now
                </button>
              )}

              {user?.role === 'student' && event.status === 'upcoming' && (
                <button className="w-full bg-gray-100 text-gray-600 py-2 px-4 rounded-lg text-sm font-medium cursor-not-allowed">
                  Registration Closed
                </button>
              )}

              {(user?.role === 'faculty' || user?.role === 'admin') && (
                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    Manage
                  </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                    View Details
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No events found for the selected category.</p>
          </div>
        )}
      </div>
    </div>
  )
}