import { useAuth } from '../../context/auth-context'
import AttendancePage from '../../pages/AttendancePage'
import FacultyAttendancePage from '../../pages/FacultyAttendancePage'

export default function AttendanceWrapper() {
  const { user } = useAuth()

  // Show faculty attendance page for faculty users
  if (user?.role === 'faculty') {
    return <FacultyAttendancePage />
  }

  // Show student attendance page for students and admins
  return <AttendancePage />
}