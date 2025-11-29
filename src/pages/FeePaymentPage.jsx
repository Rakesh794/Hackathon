import { useState } from 'react'
import { useAuth } from '../context/auth-context'
import LoadingSpinner from '../components/common/LoadingSpinner'

export default function FeePaymentPage() {
  const { user } = useAuth()
  const [selectedSemester, setSelectedSemester] = useState('current')
  const [paymentMethod, setPaymentMethod] = useState('online')
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [paidFees, setPaidFees] = useState([1, 2, 3, 4, 5])
  const [showReceipt, setShowReceipt] = useState(false)
  const [receiptData, setReceiptData] = useState(null)
  const [newCompletedPayments, setNewCompletedPayments] = useState([])
  
  // Bank details form state
  const [bankDetails, setBankDetails] = useState({
    accountHolderName: '',
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    transactionId: '',
    paymentDate: new Date().toISOString().split('T')[0]
  })

  const feeTypes = [
    { id: 1, name: 'Tuition Fee', amount: 50000, category: 'Academic', description: 'Semester tuition fee' },
    { id: 2, name: 'Hostel Fee', amount: 15000, category: 'Accommodation', description: 'Hostel accommodation charges' },
    { id: 3, name: 'Transport Fee', amount: 8000, category: 'Transport', description: 'Bus transportation charges' },
    { id: 4, name: 'Library Fee', amount: 2000, category: 'Academic', description: 'Library access and books' },
    { id: 5, name: 'Lab Fee', amount: 5000, category: 'Academic', description: 'Laboratory equipment and materials' },
    { id: 6, name: 'Sports Fee', amount: 1500, category: 'Extra-curricular', description: 'Sports facilities and equipment' },
    { id: 7, name: 'End Semester Exam Fee', amount: 2500, category: 'Examination', description: 'Final examination charges' },
    { id: 8, name: 'Mid Semester Exam Fee', amount: 1500, category: 'Examination', description: 'Mid-term examination charges' },
    { id: 9, name: 'Development Fee', amount: 3000, category: 'Infrastructure', description: 'Campus development charges' },
    { id: 10, name: 'Internet & WiFi Fee', amount: 1000, category: 'Technology', description: 'Internet and WiFi access' },
    { id: 11, name: 'Medical Insurance', amount: 2000, category: 'Insurance', description: 'Student medical insurance' },
    { id: 12, name: 'ID Card Fee', amount: 500, category: 'Administrative', description: 'Student ID card charges' }
  ]

  const semesterFeeStructure = {
    tuitionFee: 50000,
    hostelFee: 15000,
    transportFee: 8000,
    libraryFee: 2000,
    labFee: 5000,
    sportsFee: 1500,
    endSemExamFee: 2500,
    midSemExamFee: 1500,
    developmentFee: 3000,
    internetFee: 1000,
    medicalInsurance: 2000,
    idCardFee: 500,
    examFee: 4000,
    total: 93000
  }

  const collegeFeeStructure = {
    admissionFee: 10000,
    securityDeposit: 5000,
    uniformFee: 3000,
    idCardFee: 500,
    total: 18500
  }

  const initialCompletedPayments = [
    { id: 1, type: 'Tuition Fee', semester: 'Fall 2024', amount: 50000, date: '2024-08-15', status: 'paid', method: 'Online Banking', dueDate: '2024-08-10', receiptId: 'RCP2024081501' },
    { id: 2, type: 'Hostel Fee', semester: 'Fall 2024', amount: 15000, date: '2024-08-15', status: 'paid', method: 'UPI', dueDate: '2024-08-10', receiptId: 'RCP2024081502' },
    { id: 3, type: 'Transport Fee', semester: 'Fall 2024', amount: 8000, date: '2024-08-16', status: 'paid', method: 'Credit Card', dueDate: '2024-08-10', receiptId: 'RCP2024081601' },
    { id: 4, type: 'Mid Semester Exam Fee', semester: 'Fall 2024', amount: 1500, date: '2024-10-01', status: 'paid', method: 'Online Banking', dueDate: '2024-09-30', receiptId: 'RCP2024100101' },
    { id: 5, type: 'Library Fee', semester: 'Fall 2024', amount: 2000, date: '2024-08-15', status: 'paid', method: 'Debit Card', dueDate: '2024-08-10', receiptId: 'RCP2024081503' }
  ]

  const completedPayments = [...initialCompletedPayments, ...newCompletedPayments]

  const feeDues = [
    { id: 1, type: 'End Semester Exam Fee', description: 'Fall 2024 End Semester Examination', amount: 2500, dueDate: '2024-12-15', status: 'pending', daysLeft: 15 },
    { id: 2, type: 'Tuition Fee', description: 'Spring 2025 Semester Fee', amount: 50000, dueDate: '2025-01-15', status: 'pending', daysLeft: 45 },
    { id: 3, type: 'Hostel Fee', description: 'Spring 2025 Hostel Charges', amount: 15000, dueDate: '2025-01-15', status: 'pending', daysLeft: 45 },
    { id: 4, type: 'Transport Fee', description: 'Spring 2025 Transport Charges', amount: 8000, dueDate: '2025-01-15', status: 'pending', daysLeft: 45 }
  ]

  const totalPaid = completedPayments.reduce((sum, payment) => sum + payment.amount, 0)
  const totalDue = feeDues.reduce((sum, due) => sum + due.amount, 0)

  const handlePayment = (due) => {
    setSelectedPayment(due)
    setShowPaymentModal(true)
    setBankDetails({
      accountHolderName: '',
      accountNumber: '',
      bankName: '',
      ifscCode: '',
      transactionId: '',
      paymentDate: new Date().toISOString().split('T')[0]
    })
  }

  const confirmPayment = () => {
    // Validate bank details
    if (!bankDetails.accountHolderName || !bankDetails.accountNumber || !bankDetails.bankName || 
        !bankDetails.ifscCode || !bankDetails.transactionId) {
      alert('Please fill all bank details')
      return
    }

    // Generate receipt ID
    const receiptId = `RCP${Date.now()}`
    
    // Create new payment record
    const newPayment = {
      id: Date.now(),
      type: selectedPayment.type,
      semester: selectedPayment.description.includes('Spring 2025') ? 'Spring 2025' : 'Fall 2024',
      amount: selectedPayment.amount,
      date: bankDetails.paymentDate,
      status: 'paid',
      method: 'Bank Transfer',
      dueDate: selectedPayment.dueDate,
      receiptId: receiptId,
      bankDetails: { ...bankDetails }
    }

    // Add to completed payments
    setNewCompletedPayments(prev => [...prev, newPayment])
    
    // Create receipt data
    setReceiptData({
      ...newPayment,
      studentName: user?.name,
      studentId: user?.id,
      paymentDate: bankDetails.paymentDate
    })

    // Close payment modal and show receipt
    setShowPaymentModal(false)
    setShowReceipt(true)
    setPaidFees(prev => [...prev, selectedPayment.id])
  }

  const closeReceipt = () => {
    setShowReceipt(false)
    setReceiptData(null)
    setSelectedPayment(null)
  }

  const printReceipt = () => {
    window.print()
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
            <h3 className="text-sm font-medium text-gray-600 mb-2">Semester Total</h3>
            <p className="text-3xl font-bold text-blue-600">₹{semesterFeeStructure.total.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Payments Made</h3>
            <p className="text-3xl font-bold text-purple-600">{completedPayments.length}</p>
          </div>
        </div>

        {/* Fee Structure */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Fee Structure (Per Semester)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {feeTypes.map((fee) => (
              <div key={fee.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{fee.name}</h3>
                    <p className="text-xs text-gray-600">{fee.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                    {fee.category}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900">₹{fee.amount.toLocaleString()}</p>
              </div>
            ))}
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
                        onClick={() => handlePayment(due)}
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Receipt ID</th>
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
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{payment.receiptId}</td>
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

      {/* Payment Modal */}
      {showPaymentModal && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Payment Details</h2>
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>

              {/* Payment Summary */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Payment Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fee Type:</span>
                    <span className="font-medium text-gray-900">{selectedPayment.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Description:</span>
                    <span className="font-medium text-gray-900">{selectedPayment.description}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-bold text-blue-600 text-lg">₹{selectedPayment.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Due Date:</span>
                    <span className="font-medium text-gray-900">{new Date(selectedPayment.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Bank Details Form */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-3">Enter Bank Details</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Account Holder Name</label>
                  <input
                    type="text"
                    value={bankDetails.accountHolderName}
                    onChange={(e) => setBankDetails({...bankDetails, accountHolderName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter account holder name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                  <input
                    type="text"
                    value={bankDetails.accountNumber}
                    onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter account number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={bankDetails.bankName}
                    onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter bank name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code</label>
                  <input
                    type="text"
                    value={bankDetails.ifscCode}
                    onChange={(e) => setBankDetails({...bankDetails, ifscCode: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter IFSC code"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID</label>
                  <input
                    type="text"
                    value={bankDetails.transactionId}
                    onChange={(e) => setBankDetails({...bankDetails, transactionId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter transaction ID"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
                  <input
                    type="date"
                    value={bankDetails.paymentDate}
                    onChange={(e) => setBankDetails({...bankDetails, paymentDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPayment}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Confirm Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && receiptData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              {/* Receipt Header */}
              <div className="text-center mb-6 border-b-2 border-gray-300 pb-6">
                <h1 className="text-3xl font-bold text-purple-600 mb-2">KL UNIVERSITY</h1>
                <p className="text-gray-600">Vaddeswaram, Guntur, Andhra Pradesh</p>
                <p className="text-gray-600">Phone: +91-863-2399999</p>
                <h2 className="text-xl font-bold text-gray-900 mt-4">FEE PAYMENT RECEIPT</h2>
              </div>

              {/* Receipt Details */}
              <div className="mb-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Receipt ID</p>
                    <p className="font-mono font-bold text-gray-900">{receiptData.receiptId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Payment Date</p>
                    <p className="font-semibold text-gray-900">{new Date(receiptData.paymentDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Student Information</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Student Name</p>
                      <p className="font-medium text-gray-900">{receiptData.studentName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Student ID</p>
                      <p className="font-medium text-gray-900">{receiptData.studentId}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Payment Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fee Type:</span>
                      <span className="font-medium text-gray-900">{receiptData.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Semester:</span>
                      <span className="font-medium text-gray-900">{receiptData.semester}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium text-gray-900">{receiptData.method}</span>
                    </div>
                    <div className="flex justify-between border-t border-blue-200 pt-2 mt-2">
                      <span className="font-semibold text-gray-900">Amount Paid:</span>
                      <span className="font-bold text-blue-600 text-lg">₹{receiptData.amount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {receiptData.bankDetails && (
                  <div className="bg-green-50 rounded-lg p-4 mb-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Bank Details</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600">Account Holder</p>
                        <p className="font-medium text-gray-900">{receiptData.bankDetails.accountHolderName}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Account Number</p>
                        <p className="font-medium text-gray-900">{receiptData.bankDetails.accountNumber}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Bank Name</p>
                        <p className="font-medium text-gray-900">{receiptData.bankDetails.bankName}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">IFSC Code</p>
                        <p className="font-medium text-gray-900">{receiptData.bankDetails.ifscCode}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-600">Transaction ID</p>
                        <p className="font-mono font-medium text-gray-900">{receiptData.bankDetails.transactionId}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t-2 border-gray-300 pt-4 mt-6">
                  <p className="text-xs text-gray-500 text-center">
                    This is a computer-generated receipt and does not require a signature.
                  </p>
                  <p className="text-xs text-gray-500 text-center mt-1">
                    For any queries, please contact the accounts department.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={closeReceipt}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Close
                </button>
                <button
                  onClick={printReceipt}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
                >
                  Print Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}