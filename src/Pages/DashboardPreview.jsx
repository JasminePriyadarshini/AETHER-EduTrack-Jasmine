
import DashboardLayout from './DashboardLayout'
import AdminDashboard from './AdminDashboard'

function DashboardPreview() {
  return (
    <DashboardLayout role="Admin">
      <AdminDashboard />
    </DashboardLayout>
  )
}

export default DashboardPreview
