import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/auth-context"
import LoginPage from "./components/pages/login-page"
import Dashboard from "./components/pages/dashboard"
import Layout from "./components/layout/Layout"
import AttendanceWrapper from "./components/pages/AttendanceWrapper"
import CoursesPage from "./pages/CoursesPage"
import StudentsPage from "./pages/StudentsPage"
import TimeTablePage from "./pages/TimeTablePage"
import InternalMarksPage from "./pages/InternalMarksPage"
import GradesPage from "./pages/GradesPage"
import CGPAPage from "./pages/CGPAPage"
import ExamsPage from "./pages/ExamsPage"
import HallTicketPage from "./pages/HallTicketPage"
import SportsPage from "./pages/SportsPage"
import FacultyFeedbackPage from "./pages/FacultyFeedbackPage"
import HostelPage from "./pages/HostelPage"
import FeePaymentPage from "./pages/FeePaymentPage"
import ProfilePage from "./pages/ProfilePage"
import LibraryPage from "./pages/LibraryPage"

function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-purple-600"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="timetable" element={<TimeTablePage />} />
        <Route path="attendance" element={<AttendanceWrapper />} />
        <Route path="internal-marks" element={<InternalMarksPage />} />
        <Route path="grades" element={<GradesPage />} />
        <Route path="cgpa" element={<CGPAPage />} />
        <Route path="exams" element={<ExamsPage />} />
        <Route path="hall-ticket" element={<HallTicketPage />} />
        <Route path="sports" element={<SportsPage />} />
        <Route path="faculty-feedback" element={<FacultyFeedbackPage />} />
        <Route path="hostel" element={<HostelPage />} />
        <Route path="fee-payment" element={<FeePaymentPage />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
