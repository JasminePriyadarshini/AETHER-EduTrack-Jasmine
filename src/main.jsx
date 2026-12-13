
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import App from './App.jsx'

import DashboardPreview from './Pages/DashboardPreview.jsx'
import PerformanceReport from './Pages/PerformanceReport.jsx'
import TeacherDashboardPreview from './Pages/TeacherDashboardPreview.jsx'
import StudentDashboardPreview from './Pages/StudentDashboardPreview.jsx'

import Students from './Pages/Students.jsx'
import Teachers from './Pages/Teachers.jsx'
import Courses from './Pages/Courses.jsx'
import Attendance from './Pages/Attendance.jsx'
import MyClasses from './Pages/MyClasses.jsx'
import Assignments from './Pages/Assignments.jsx'
import Marks from './Pages/Marks.jsx'
import Reports from './Pages/Reports.jsx'
import Notifications from './Pages/Notifications.jsx'
import StudentProfile from './Pages/StudentProfile.jsx'
import Settings from './Pages/Settings.jsx'
import StudentAttendance from './Pages/StudentAttendance.jsx'

import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'


const API_URL = 'http://localhost:5000'


// PROTECTED ROUTE
function ProtectedRoute({ children, allowedRole }) {
  const [status, setStatus] = useState('checking')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false

    const verifyToken = async () => {
      try {
        const token = localStorage.getItem('edutrackToken')
        const storedUser = localStorage.getItem('edutrackUser')

        if (!token || !storedUser) {
          localStorage.removeItem('edutrackToken')
          localStorage.removeItem('edutrackUser')

          if (!cancelled) setStatus('redirect')
          return
        }

        let parsedUser

        try {
          parsedUser = JSON.parse(storedUser)
        } catch {
          localStorage.removeItem('edutrackToken')
          localStorage.removeItem('edutrackUser')

          if (!cancelled) setStatus('redirect')
          return
        }

        const response = await fetch(
          `${API_URL}/api/auth/profile`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok || !data.success || !data.user) {
          localStorage.removeItem('edutrackToken')
          localStorage.removeItem('edutrackUser')

          if (!cancelled) setStatus('redirect')
          return
        }

        const userRole = data.user.role || parsedUser.role

        if (
          !userRole ||
          userRole.toLowerCase() !== allowedRole.toLowerCase()
        ) {
          if (!cancelled) setStatus('redirect')
          return
        }

        if (!cancelled) {
          setStatus('allowed')
        }

      } catch (error) {
        console.error('Authentication Error:', error)

        if (!cancelled) {
          setStatus('error')
        }
      }
    }

    // Defer verification so state updates do not run
    // synchronously inside the effect.
    const startVerification = async () => {
      await Promise.resolve()

      if (!cancelled) {
        verifyToken()
      }
    }

    startVerification()

    return () => {
      cancelled = true
    }
  }, [allowedRole, retryCount])

  if (status === 'checking') {
    return (
      <div className="text-center p-5">
        Verifying authentication...
      </div>
    )
  }

  if (status === 'redirect') {
    return <Navigate to="/login" replace />
  }

  if (status === 'error') {
    return (
      <div className="text-center p-5">
        <h3>Unable to verify your account</h3>
        <p>Please make sure the EduTrack backend is running.</p>

        <button
          onClick={() => {
            setStatus('checking')
            setRetryCount(prev => prev + 1)
          }}
        >
          Retry
        </button>
      </div>
    )
  }

  return children
}

// ROLE BASED ROUTE HELPER
function RoleRoute({ children, role }) {
  return (
    <ProtectedRoute allowedRole={role}>
      {children}
    </ProtectedRoute>
  )
}

// APPLICATION ROUTES
function MainRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/login" element={<App />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/"
          element={
            <RoleRoute role="Admin">
              <DashboardPreview />
            </RoleRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <RoleRoute role="Admin">
              <DashboardPreview />
            </RoleRoute>
          }
        />

        <Route
          path="/performance-report"
          element={
            <RoleRoute role="Admin">
              <PerformanceReport />
            </RoleRoute>
          }
        />

        <Route
          path="/students"
          element={
            <RoleRoute role="Admin">
              <Students role="Admin" />
            </RoleRoute>
          }
        />

        <Route
          path="/teachers"
          element={
            <RoleRoute role="Admin">
              <Teachers />
            </RoleRoute>
          }
        />

        <Route
          path="/courses"
          element={
            <RoleRoute role="Admin">
              <Courses />
            </RoleRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <RoleRoute role="Admin">
              <Attendance role="Admin" />
            </RoleRoute>
          }
        />

        <Route
          path="/assignments"
          element={
            <RoleRoute role="Admin">
              <Assignments role="Admin" />
            </RoleRoute>
          }
        />

        <Route
          path="/marks"
          element={
            <RoleRoute role="Admin">
              <Marks role="Admin" />
            </RoleRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <RoleRoute role="Admin">
              <Reports />
            </RoleRoute>
          }
        />

        <Route
          path="/admin/settings"
          element={
            <RoleRoute role="Admin">
              <Settings role="Admin" />
            </RoleRoute>
          }
        />

        {/* TEACHER ROUTES */}
        <Route
          path="/teacher-dashboard"
          element={
            <RoleRoute role="Teacher">
              <TeacherDashboardPreview />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/students"
          element={
            <RoleRoute role="Teacher">
              <Students role="Teacher" />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/attendance"
          element={
            <RoleRoute role="Teacher">
              <Attendance role="Teacher" />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/classes"
          element={
            <RoleRoute role="Teacher">
              <MyClasses role="Teacher" />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/assignments"
          element={
            <RoleRoute role="Teacher">
              <Assignments role="Teacher" />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/marks"
          element={
            <RoleRoute role="Teacher">
              <Marks role="Teacher" />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/notifications"
          element={
            <RoleRoute role="Teacher">
              <Notifications role="Teacher" />
            </RoleRoute>
          }
        />

        <Route
          path="/teacher/settings"
          element={
            <RoleRoute role="Teacher">
              <Settings role="Teacher" />
            </RoleRoute>
          }
        />

        {/* STUDENT ROUTES */}
        <Route
          path="/student-dashboard"
          element={
            <RoleRoute role="Student">
              <StudentDashboardPreview />
            </RoleRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <RoleRoute role="Student">
              <StudentProfile />
            </RoleRoute>
          }
        />

        <Route
          path="/student/attendance"
          element={
            <RoleRoute role="Student">
              <StudentAttendance />
            </RoleRoute>
          }
        />

        <Route
          path="/student/classes"
          element={
            <RoleRoute role="Student">
              <MyClasses role="Student" />
            </RoleRoute>
          }
        />

        <Route
          path="/student/assignments"
          element={
            <RoleRoute role="Student">
              <Assignments role="Student" />
            </RoleRoute>
          }
        />

        <Route
          path="/student/marks"
          element={
            <RoleRoute role="Student">
              <Marks role="Student" />
            </RoleRoute>
          }
        />

        <Route
          path="/student/notifications"
          element={
            <RoleRoute role="Student">
              <Notifications role="Student" />
            </RoleRoute>
          }
        />

        <Route
          path="/student/settings"
          element={
            <RoleRoute role="Student">
              <Settings role="Student" />
            </RoleRoute>
          }
        />

        {/* INVALID ROUTES */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MainRoutes />
  </StrictMode>
)
