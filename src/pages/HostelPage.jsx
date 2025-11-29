import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function HostelPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('room-info')

  const hostelInfo = {
    roomNumber: 'A-204',
    hostelName: 'Sunrise Hostel',
    floor: '2nd Floor',
    roomType: 'Double Sharing',
    roommates: ['John Doe'],
    warden: 'Mrs. Sarah Wilson',
    wardenContact: '+91 9876543210',
    checkInDate: '2024-08-15',
    checkOutDate: '2025-05-30'
  }

  const roomFacilities = [
    { name: 'Bed', status: 'Available', condition: 'Good' },
    { name: 'Study Table', status: 'Available', condition: 'Good' },
    { name: 'Chair', status: 'Available', condition: 'Fair' },
    { name: 'Wardrobe', status: 'Available', condition: 'Good' },
    { name: 'Fan', status: 'Working', condition: 'Good' },
    { name: 'Light', status: 'Working', condition: 'Good' },
    { name: 'Wi-Fi', status: 'Active', condition: 'Good' }
  ]

  const complaints = [
    { id: 1, type: 'Maintenance', description: 'Fan not working properly', date: '2024-11-20', status: 'In Progress', priority: 'Medium' },
    { id: 2, type: 'Cleanliness', description: 'Bathroom cleaning required', date: '2024-11-18', status: 'Resolved', priority: 'High' },
    { id: 3, type: 'Electrical', description: 'Light flickering in room', date: '2024-11-15', status: 'Resolved', priority: 'Low' }
  ]

  const messMenu = {
    'Monday': {
      breakfast: 'Idli, Sambar, Chutney, Tea/Coffee',
      lunch: 'Rice, Dal, Vegetable Curry, Chapati, Pickle',
      dinner: 'Rice, Sambar, Dry Vegetable, Chapati, Curd'
    },
    'Tuesday': {
      breakfast: 'Poha, Tea/Coffee, Banana',
      lunch: 'Rice, Rajma, Mixed Vegetable, Chapati, Salad',
      dinner: 'Rice, Dal, Palak Paneer, Chapati, Papad'
    },
    'Wednesday': {
      breakfast: 'Upma, Chutney, Tea/Coffee',
      lunch: 'Rice, Chole, Aloo Gobi, Chapati, Pickle',
      dinner: 'Rice, Dal, Bhindi, Chapati, Curd'
    },
    'Thursday': {
      breakfast: 'Paratha, Curd, Pickle, Tea/Coffee',
      lunch: 'Rice, Dal, Paneer Curry, Chapati, Salad',
      dinner: 'Rice, Sambar, Cabbage, Chapati, Papad'
    },
    'Friday': {
      breakfast: 'Dosa, Sambar, Chutney, Tea/Coffee',
      lunch: 'Rice, Kadhi, Aloo Matar, Chapati, Pickle',
      dinner: 'Rice, Dal, Cauliflower, Chapati, Curd'
    },
    'Saturday': {
      breakfast: 'Bread, Butter, Jam, Tea/Coffee',
      lunch: 'Rice, Rajma, Mixed Vegetable, Chapati, Salad',
      dinner: 'Rice, Dal, Special Curry, Chapati, Sweet'
    },
    'Sunday': {
      breakfast: 'Puri, Aloo Sabzi, Tea/Coffee',
      lunch: 'Rice, Special Dal, Paneer, Chapati, Pickle',
      dinner: 'Rice, Sambar, Vegetable, Chapati, Ice Cream'
    }
  }

  const [newComplaint, setNewComplaint] = useState({
    type: '',
    description: '',
    priority: 'Medium'
  })

  const handleComplaintSubmit = (e) => {
    e.preventDefault()
    if (!newComplaint.type || !newComplaint.description) {
      alert('Please fill all required fields')
      return
    }
    
    // Simulate complaint submission
    alert('Complaint submitted successfully!')
    setNewComplaint({ type: '', description: '', priority: 'Medium' })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-800'
      case 'In Progress': return 'bg-yellow-100 text-yellow-800'
      case 'Pending': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Hostel Management</h1>
          <p className="text-gray-600">Manage your hostel accommodation and services</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'room-info', label: 'Room Information', icon: '🏠' },
                { id: 'complaints', label: 'Complaints', icon: '📝' },
                { id: 'mess-menu', label: 'Mess Menu', icon: '🍽️' },
                { id: 'payments', label: 'Payments', icon: '💳' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Room Information Tab */}
        {activeTab === 'room-info' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Room Details */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Room Details</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Room Number:</span>
                  <span className="font-medium text-gray-900">{hostelInfo.roomNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Hostel Name:</span>
                  <span className="font-medium text-gray-900">{hostelInfo.hostelName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Floor:</span>
                  <span className="font-medium text-gray-900">{hostelInfo.floor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Room Type:</span>
                  <span className="font-medium text-gray-900">{hostelInfo.roomType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Warden:</span>
                  <span className="font-medium text-gray-900">{hostelInfo.warden}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Warden Contact:</span>
                  <span className="font-medium text-gray-900">{hostelInfo.wardenContact}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-in Date:</span>
                  <span className="font-medium text-gray-900">{new Date(hostelInfo.checkInDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-out Date:</span>
                  <span className="font-medium text-gray-900">{new Date(hostelInfo.checkOutDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Room Facilities */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Room Facilities</h2>
              <div className="space-y-3">
                {roomFacilities.map((facility, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{facility.name}</span>
                    <div className="flex space-x-2">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        facility.status === 'Available' || facility.status === 'Working' || facility.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {facility.status}
                      </span>
                      <span className="text-sm text-gray-600">{facility.condition}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <div className="space-y-8">
            {/* Submit New Complaint */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Submit New Complaint</h2>
              <form onSubmit={handleComplaintSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Complaint Type</label>
                    <select
                      value={newComplaint.type}
                      onChange={(e) => setNewComplaint(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select Type</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Cleanliness">Cleanliness</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Security">Security</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={newComplaint.priority}
                      onChange={(e) => setNewComplaint(prev => ({ ...prev, priority: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    rows={4}
                    value={newComplaint.description}
                    onChange={(e) => setNewComplaint(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe your complaint in detail..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Submit Complaint
                </button>
              </form>
            </div>

            {/* Complaint History */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Complaint History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {complaints.map((complaint) => (
                      <tr key={complaint.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{complaint.type}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{complaint.description}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{new Date(complaint.date).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(complaint.priority)}`}>
                            {complaint.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(complaint.status)}`}>
                            {complaint.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Mess Menu Tab */}
        {activeTab === 'mess-menu' && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Weekly Mess Menu</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Object.entries(messMenu).map(([day, meals]) => (
                <div key={day} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{day}</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-700">Breakfast</h4>
                      <p className="text-sm text-gray-600">{meals.breakfast}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-700">Lunch</h4>
                      <p className="text-sm text-gray-600">{meals.lunch}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-700">Dinner</h4>
                      <p className="text-sm text-gray-600">{meals.dinner}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            {/* Payment Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Monthly Rent</h3>
                <p className="text-3xl font-bold text-gray-900">₹8,000</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Mess Charges</h3>
                <p className="text-3xl font-bold text-gray-900">₹4,500</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Security Deposit</h3>
                <p className="text-3xl font-bold text-green-600">₹10,000</p>
                <p className="text-sm text-gray-500">Paid</p>
              </div>
            </div>

            {/* Payment History */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Payment History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rent</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mess</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">November 2024</td>
                      <td className="px-6 py-4 text-sm text-gray-900">₹8,000</td>
                      <td className="px-6 py-4 text-sm text-gray-900">₹4,500</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">₹12,500</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Nov 5, 2024</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">October 2024</td>
                      <td className="px-6 py-4 text-sm text-gray-900">₹8,000</td>
                      <td className="px-6 py-4 text-sm text-gray-900">₹4,500</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">₹12,500</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Oct 3, 2024</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}