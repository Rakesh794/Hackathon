"use client"

import { useState } from "react"
import { useAuth } from "@/context/auth-context"
import Sidebar from "@/components/layout/sidebar"
import StudentDashboard from "@/components/dashboards/student-dashboard"
import FacultyDashboard from "@/components/dashboards/faculty-dashboard"
import AdminDashboard from "@/components/dashboards/admin-dashboard"
import StudentManagement from "@/components/modules/student-management"
import CourseManagement from "@/components/modules/course-management"
import AttendanceManagement from "@/components/modules/attendance-management"
import GradeManagement from "@/components/modules/grade-management"
import NoticeBoard from "@/components/modules/notice-board"
import FeedbackModule from "@/components/modules/feedback-module"

type Page = "dashboard" | "students" | "courses" | "attendance" | "grades" | "notices" | "feedback"

export default function Dashboard() {
  const { user } = useAuth()
  const [currentPage, setCurrentPage] = useState<Page>("dashboard")

  const renderDashboard = () => {
    switch (user?.role) {
      case "student":
        return <StudentDashboard />
      case "faculty":
        return <FacultyDashboard />
      case "admin":
        return <AdminDashboard />
      default:
        return null
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return renderDashboard()
      case "students":
        return user?.role === "admin" ? <StudentManagement /> : null
      case "courses":
        return <CourseManagement />
      case "attendance":
        return <AttendanceManagement />
      case "grades":
        return <GradeManagement />
      case "notices":
        return <NoticeBoard />
      case "feedback":
        return <FeedbackModule />
      default:
        return renderDashboard()
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  )
}
