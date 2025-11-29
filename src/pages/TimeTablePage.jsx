import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function TimeTablePage() {
  const { user } = useAuth()
  const [selectedWeek, setSelectedWeek] = useState('current')

  const timeSlots = [
    '09:00 - 10:00',
    '10:00 - 11:00', 
    '11:00 - 12:00',
    '12:00 - 01:00',
    '01:00 - 02:00', // Lunch Break
    '02:00 - 03:00',
    '03:00 - 04:00',
    '04:00 - 05:00'
  ]

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  const timetableData = {
    'Monday': [
      { subject: 'AIML', faculty: 'Dr. Anderson', room: 'C404', type: 'Theory', time: '09:00 AM - 10:00 AM' },
      { subject: 'Java', faculty: 'Prof. Kumar', room: 'F501', type: 'Lab', time: '10:00 AM - 11:00 AM' },
      { subject: 'Front-End', faculty: 'Dr. Patel', room: 'C305', type: 'Theory', time: '11:00 AM - 12:00 PM' },
      { subject: 'LUNCH BREAK', faculty: '', room: '', type: 'Break', time: '12:00 PM - 01:00 PM' },
      { subject: 'English', faculty: 'Prof. Thompson', room: 'F202', type: 'Theory', time: '02:00 PM - 03:00 PM' },
      { subject: 'Sports/Library', faculty: '', room: 'Ground/Library', type: 'Activity', time: '03:00 PM - 04:00 PM' }
    ],
    'Tuesday': [
      { subject: 'Java', faculty: 'Prof. Kumar', room: 'F501', type: 'Theory', time: '09:00 AM - 10:00 AM' },
      { subject: 'AIML', faculty: 'Dr. Anderson', room: 'C404', type: 'Lab', time: '10:00 AM - 11:00 AM' },
      { subject: 'English', faculty: 'Prof. Thompson', room: 'F202', type: 'Theory', time: '11:00 AM - 12:00 PM' },
      { subject: 'LUNCH BREAK', faculty: '', room: '', type: 'Break', time: '12:00 PM - 01:00 PM' },
      { subject: 'Front-End', faculty: 'Dr. Patel', room: 'C305', type: 'Lab', time: '02:00 PM - 03:00 PM' },
      { subject: 'Free Period', faculty: '', room: '', type: 'Free', time: '03:00 PM - 04:00 PM' }
    ],
    'Wednesday': [
      { subject: 'Front-End', faculty: 'Dr. Patel', room: 'C305', type: 'Theory', time: '09:00 AM - 10:00 AM' },
      { subject: 'English', faculty: 'Prof. Thompson', room: 'F202', type: 'Theory', time: '10:00 AM - 11:00 AM' },
      { subject: 'AIML', faculty: 'Dr. Anderson', room: 'C404', type: 'Theory', time: '11:00 AM - 12:00 PM' },
      { subject: 'LUNCH BREAK', faculty: '', room: '', type: 'Break', time: '12:00 PM - 01:00 PM' },
      { subject: 'Java', faculty: 'Prof. Kumar', room: 'F501', type: 'Lab', time: '02:00 PM - 03:00 PM' },
      { subject: 'Free Period', faculty: '', room: '', type: 'Free', time: '03:00 PM - 04:00 PM' }
    ],
    'Thursday': [
      { subject: 'English', faculty: 'Prof. Thompson', room: 'F202', type: 'Theory', time: '09:00 AM - 10:00 AM' },
      { subject: 'Front-End', faculty: 'Dr. Patel', room: 'C305', type: 'Lab', time: '10:00 AM - 11:00 AM' },
      { subject: 'Java', faculty: 'Prof. Kumar', room: 'F501', type: 'Theory', time: '11:00 AM - 12:00 PM' },
      { subject: 'LUNCH BREAK', faculty: '', room: '', type: 'Break', time: '12:00 PM - 01:00 PM' },
      { subject: 'AIML', faculty: 'Dr. Anderson', room: 'C404', type: 'Lab', time: '02:00 PM - 03:00 PM' },
      { subject: 'Sports/Library', faculty: '', room: 'Ground/Library', type: 'Activity', time: '03:00 PM - 04:00 PM' }
    ],
    'Friday': [
      { subject: 'AIML', faculty: 'Dr. Anderson', room: 'C404', type: 'Theory', time: '09:00 AM - 10:00 AM' },
      { subject: 'Java', faculty: 'Prof. Kumar', room: 'F501', type: 'Theory', time: '10:00 AM - 11:00 AM' },
      { subject: 'Front-End', faculty: 'Dr. Patel', room: 'C305', type: 'Theory', time: '11:00 AM - 12:00 PM' },
      { subject: 'LUNCH BREAK', faculty: '', room: '', type: 'Break', time: '12:00 PM - 01:00 PM' },
      { subject: 'English', faculty: 'Prof. Thompson', room: 'F202', type: 'Theory', time: '02:00 PM - 03:00 PM' },
      { subject: 'Project Work', faculty: 'All Faculty', room: 'C404', type: 'Project', time: '03:00 PM - 04:00 PM' }
    ],
    'Saturday': [
      { subject: 'Seminar', faculty: 'Guest Speaker', room: 'Auditorium', type: 'Seminar', time: '09:00 AM - 10:00 AM' },
      { subject: 'Project Review', faculty: 'Dr. Anderson', room: 'C404', type: 'Review', time: '10:00 AM - 11:00 AM' },
      { subject: 'Extra Classes', faculty: 'Various', room: 'Various', type: 'Extra', time: '11:00 AM - 12:00 PM' },
      { subject: 'LUNCH BREAK', faculty: '', room: '', type: 'Break', time: '12:00 PM - 01:00 PM' },
      { subject: 'Sports Activity', faculty: 'Sports Instructor', room: 'Ground', type: 'Sports', time: '02:00 PM - 03:00 PM' },
      { subject: 'Library Time', faculty: '', room: 'Library', type: 'Study', time: '03:00 PM - 04:00 PM' }
    ]
  }

  const getSubjectColor = (type) => {
    switch (type) {
      case 'Theory': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Lab': return 'bg-green-100 text-green-800 border-green-200'
      case 'Break': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Free': return 'bg-gray-100 text-gray-600 border-gray-200'
      case 'Activity': return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'Project': return 'bg-indigo-100 text-indigo-800 border-indigo-200'
      case 'Sports': return 'bg-red-100 text-red-800 border-red-200'
      case 'Study': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-600 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Time Table</h1>
          <p className="text-gray-600">View your weekly class schedule and timings</p>
        </div>

        {/* Week Selector */}
        <div className="mb-6">
          <select
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="current">Current Week</option>
            <option value="next">Next Week</option>
            <option value="previous">Previous Week</option>
          </select>
        </div>

        {/* Timetable Grid */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                    Time
                  </th>
                  {weekDays.map((day) => (
                    <th key={day} className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {timeSlots.map((timeSlot, timeIndex) => (
                  <tr key={timeIndex} className="hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm font-medium text-gray-900 bg-gray-50">
                      {timeSlot}
                    </td>
                    {weekDays.map((day) => {
                      const classInfo = timetableData[day][timeIndex]
                      return (
                        <td key={day} className="px-2 py-2">
                          {classInfo && classInfo.subject ? (
                            <div className={`p-3 rounded-lg border ${getSubjectColor(classInfo.type)} min-h-[80px] flex flex-col justify-center`}>
                              <div className="text-sm font-semibold mb-1">
                                {classInfo.subject}
                              </div>
                              {classInfo.faculty && (
                                <div className="text-xs opacity-75 mb-1">
                                  {classInfo.faculty}
                                </div>
                              )}
                              {classInfo.room && (
                                <div className="text-xs opacity-75">
                                  {classInfo.room}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="p-3 min-h-[80px]"></div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {[
              { type: 'Theory', label: 'Theory Class' },
              { type: 'Lab', label: 'Laboratory' },
              { type: 'Break', label: 'Lunch Break' },
              { type: 'Free', label: 'Free Period' },
              { type: 'Activity', label: 'Activity' },
              { type: 'Project', label: 'Project Work' },
              { type: 'Sports', label: 'Sports' },
              { type: 'Study', label: 'Study Time' }
            ].map((item) => (
              <div key={item.type} className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded border ${getSubjectColor(item.type)}`}></div>
                <span className="text-sm text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Today's Classes</h3>
            <p className="text-3xl font-bold text-blue-600">6</p>
            <p className="text-sm text-gray-600">Classes scheduled for today</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Next Class</h3>
            <p className="text-lg font-bold text-green-600">Database Systems</p>
            <p className="text-sm text-gray-600">10:00 AM - Room 205</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Free Periods</h3>
            <p className="text-3xl font-bold text-purple-600">4</p>
            <p className="text-sm text-gray-600">Free periods this week</p>
          </div>
        </div>
      </div>
    </div>
  )
}