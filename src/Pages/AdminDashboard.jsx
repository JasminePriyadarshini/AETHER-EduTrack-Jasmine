
import AcademicChart from './AcademicChart.jsx'
import PerformanceReport from './PerformanceReport.jsx'
import UpcomingEvents from './UpcomingEvents.jsx'

function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      <div className="welcome-heading">
        <h1>Good Morning, Admin!</h1>
        <p>Here's what's happening with EduTrack today.</p>
      </div>

      {/* Dashboard Statistics */}
      <div className="stats-container">

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Total Students</p>
            <h2>1,259</h2>
            <span>↑ 5.2% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👨‍🏫</div>
          <div>
            <p>Total Teachers</p>
            <h2>78</h2>
            <span>↑ 2.1% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div>
            <p>Active Classes</p>
            <h2>12</h2>
            <span>↑ 1.3% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div>
            <p>Attendance Rate</p>
            <h2>98%</h2>
            <span>↑ 0.8% this month</span>
          </div>
        </div>

      </div>

      {/* Academic Overview + Upcoming Events */}
      <div className="dashboard-middle-section">

        {/* Academic Overview - Separate Container */}
        <div className="academic-overview">
          <div className="overview-header">
            <h2>Academic Overview</h2>
          </div>

          <div className="overview-chart">
            <AcademicChart />
          </div>
        </div>

        {/* Upcoming Events - Separate Container */}
        <UpcomingEvents />

      </div>

      {/* Student Performance - Full Width Container */}
      <PerformanceReport />

    </div>
  )
}

export default AdminDashboard
