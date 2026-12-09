
import Navbar from '../components/Navbar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import './Dashboard.css'

function DashboardLayout({ role = 'Admin', children }) {
  return (
    <div className="dashboard-layout">

      <Sidebar role={role} />

      <div className="dashboard-main">

        <Navbar role={role} />

        <main className="dashboard-content">
          {children || (
            <>
              <h1>{role} Dashboard</h1>
              <p>Welcome to your EduTrack dashboard.</p>
            </>
          )}
        </main>

      </div>
    </div>
  )
}

export default DashboardLayout
