import { useState } from 'react'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'

export default function FeePaymentPage() {
  const { user } = useAuth()
  const [selectedSemester, setSelectedSemester] = useState('current')
  const [paymentMethod, setPaymentMethod] = useState('online')

  const semesterFeeStructure = {
    tuitionFee: 50000,
    libraryFee: 2000,
    labFee: 5000,
    sportsFee: 1500,
    examFee: 1000,
    developmentFee: 3000,
    total: 62500
  }

  const collegeFeeStructure = {
    admissionFee: 25000,
    securityDeposit: 10000,
    uniformFee: 3000,
    idCardFee: 500,
    total: 38500
  }

  const completedPayments = [
    { id: 1, type: 'Semester Fee', semester: 'Fall 2024', amount: 62500, date: '2024-08-15', status: 'paid', method: 'Online Banking', dueDate: '2024-08-10' },
    { id: 2, type: 'Semester Fee', semester: 'Spring 2024', amount: 62500, date: '2024-01-15', status: 'paid', method: 'Credit Card', dueDate: '2024-01-10' },
    { id: 3, type: 'College Fee', semester: 'One-time', amount: 38500, date: '2023-08-01', status: 'paid', method: 'Cash', dueDate: '2023-08-05' },
    { id: 4, type: 'Semester Fee', semester: 'Fall 2023', amount: 60000, date: '2023-08-15', status: 'paid', method: 'Online Banking', dueDate: '2023-08-10' }
  ]

  const feeDues = [
    { id: 1, type: 'Semester Fee', description: 'Spring 2025 Semester Fee', amount: 62500, dueDate: '2025-01-15', status: 'pending', daysLeft: 45 },
    { id: 2, type: 'Late Fee', description: 'Late Fee Penalty', amount: 500, dueDate: '2024-12-20', status: 'overdue', daysLeft: -5 }
  ]

  const totalPaid = completedPayments.reduce((sum, payment) => sum + payment.amount, 0)
  const totalDue = feeDues.reduce((sum, due) => sum + due.amount, 0)

  const handlePayment = (paymentId) => {
    // Simulate payment processing
    alert('Payment processed successfully!')
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Fee Payment</h1>
          <p className="text-gray-600">Manage your fee payments and view payment history</p>
        </div>

        {/* Fee Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Paid</h3>
            <p className="text-3xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Due</h3>
            <p className="text-3xl font-bold text-red-600">₹{totalDue.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Semester Fee</h3>
            <p className="text-3xl font-bold text-blue-600">₹{semesterFeeStructure.total.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">College Fee</h3>
            <p className="text-3xl font-bold text-purple-600">₹{collegeFeeStructure.total.toLocaleString()}</p>
          </div>
        </div>

        {/* Fee Dues */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Fee Dues</h2>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {feeDues.map((due) => (
                  <tr key={due.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{due.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{due.description}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">₹{due.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{new Date(due.dueDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        due.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {due.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button 
                        onClick={() => handlePayment(due.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium"
                      >
                        Pay Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Semester Fee Structure */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Semester Fee Structure</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Tuition Fee</span>
                <span className="font-medium text-gray-900">₹{semesterFeeStructure.tuitionFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Library Fee</span>
                <span className="font-medium text-gray-900">₹{semesterFeeStructure.libraryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Laboratory Fee</span>
                <span className="font-medium text-gray-900">₹{semesterFeeStructure.labFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Sports Fee</span>
                <span className="font-medium text-gray-900">₹{semesterFeeStructure.sportsFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Examination Fee</span>
                <span className="font-medium text-gray-900">₹{semesterFeeStructure.examFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Development Fee</span>
                <span className="font-medium text-gray-900">₹{semesterFeeStructure.developmentFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-3 border-t-2 border-gray-200 font-semibold text-lg">
                <span className="text-gray-900">Total Amount</span>
                <span className="text-blue-600">₹{semesterFeeStructure.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* College Fee Structure */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">College Fee Structure (One-time)</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Admission Fee</span>
                <span className="font-medium text-gray-900">₹{collegeFeeStructure.admissionFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Security Deposit</span>
                <span className="font-medium text-gray-900">₹{collegeFeeStructure.securityDeposit.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">Uniform Fee</span>
                <span className="font-medium text-gray-900">₹{collegeFeeStructure.uniformFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700">ID Card Fee</span>
                <span className="font-medium text-gray-900">₹{collegeFeeStructure.idCardFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-3 border-t-2 border-gray-200 font-semibold text-lg">
                <span className="text-gray-900">Total Amount</span>
                <span className="text-purple-600">₹{collegeFeeStructure.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>



        {/* Completed Payments */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Completed Payments</h2>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Semester</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {completedPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{payment.semester}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">₹{payment.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{new Date(payment.dueDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{new Date(payment.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{payment.method}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button className="text-blue-600 hover:text-blue-800">Download</button>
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