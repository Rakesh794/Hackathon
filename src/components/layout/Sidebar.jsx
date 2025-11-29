import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'

export default function Sidebar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  const navItems = [
    { 
      path: '/dashboard', 
      label: 'Dashboard', 
      icon: '📊',
      roles: ['student', 'faculty', 'admin'] 
    },
    { 
      path: '/courses', 
      label: 'Courses', 
      icon: '📚',
      roles: ['student', 'faculty', 'admin'] 
    },
    { 
      path: '/students', 
      label: 'Students', 
      icon: '👥',
      roles: ['faculty', 'admin'] 
    },
    { 
      path: '/timetable', 
      label: 'Time Table', 
      icon: '🗓️',
      roles: ['student'] 
    },
    { 
      path: '/attendance', 
      label: 'Attendance', 
      icon: '📅',
      roles: ['student', 'faculty', 'admin'] 
    },
    { 
      path: '/internal-marks', 
      label: 'Internal Marks', 
      icon: '📋',
      roles: ['student'] 
    },
    { 
      path: '/grades', 
      label: 'Final Grades', 
      icon: '📝',
      roles: ['student'] 
    },
    { 
      path: '/cgpa', 
      label: 'My CGPA', 
      icon: '🎯',
      roles: ['student'] 
    },
    { 
      path: '/exams', 
      label: 'Exams', 
      icon: '📖',
      roles: ['student'] 
    },
    { 
      path: '/hall-ticket', 
      label: 'Hall Ticket', 
      icon: '🎫',
      roles: ['student'] 
    },
    { 
      path: '/sports', 
      label: 'Sports', 
      icon: '⚽',
      roles: ['student'] 
    },
    { 
      path: '/faculty-feedback', 
      label: 'Faculty Feedback', 
      icon: '💬',
      roles: ['student'] 
    },
    { 
      path: '/hostel', 
      label: 'Hostel Management', 
      icon: '🏠',
      roles: ['student'] 
    },
    { 
      path: '/library', 
      label: 'Library', 
      icon: '📚',
      roles: ['student'] 
    },
    { 
      path: '/fee-payment', 
      label: 'Fee Payment', 
      icon: '💳',
      roles: ['student', 'admin'] 
    },
    { 
      path: '/profile', 
      label: 'Profile', 
      icon: '👤',
      roles: ['student', 'faculty', 'admin'] 
    },
  ]

  const filteredNavItems = navItems.filter(item => 
    item.roles.includes(user?.role)
  )

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 shadow-sm flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">KL</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">KL University</h1>
            <p className="text-sm text-gray-500">ERP System</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-gray-600 font-medium text-sm">
              {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation - Scrollable */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {filteredNavItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 flex-shrink-0">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-3 px-4 py-3 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm"
        >
          <span className="text-lg">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}