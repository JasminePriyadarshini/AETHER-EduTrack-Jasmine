import DashboardLayout from './DashboardLayout'
import StudentDashboard from './StudentDashboard'

function StudentDashboardPreview() {
  return (
    <DashboardLayout role="Student">
      <StudentDashboard />
    </DashboardLayout>
  )
}

export default StudentDashboardPreview