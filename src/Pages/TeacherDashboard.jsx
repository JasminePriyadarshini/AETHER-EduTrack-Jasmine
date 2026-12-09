
import { useState } from 'react'
import './TeacherDashboard.css'

function TeacherDashboard() {
  const [selectedAction, setSelectedAction] = useState('')

  const quickActions = [
    { icon: '🕒', title: 'Take Attendance', desc: 'Mark student attendance' },
    { icon: '📝', title: 'Create Assignment', desc: 'Give students new tasks' },
    { icon: '📊', title: 'Upload Marks', desc: 'Update student results' },
    { icon: '✉️', title: 'Message Students', desc: 'Share important updates' },
    { icon: '📚', title: 'Manage Classes', desc: 'View your assigned classes' },
  ]

  const classes = [
    { name: 'BCA Semester 3', subject: 'Java Programming', students: 60, attendance: 85 },
    { name: 'BCA Semester 2', subject: 'Data Structures', students: 55, attendance: 92 },
    { name: 'BCA Semester 1', subject: 'Web Technology', students: 65, attendance: 78 },
  ]

  const assignments = [
    { title: 'Java OOP Concepts', className: 'BCA Semester 3', submitted: 45, total: 60, status: '15 Pending' },
    { title: 'Data Structures Practice', className: 'BCA Semester 2', submitted: 47, total: 55, status: '8 Pending' },
    { title: 'HTML & CSS Project', className: 'BCA Semester 1', submitted: 60, total: 65, status: '5 Pending' },
  ]

  const notifications = [
    { icon: '📥', title: 'New Assignment Submission', detail: 'Students submitted Java OOP assignments', time: '10 min ago' },
    { icon: '📅', title: 'Class Schedule Updated', detail: 'Your Web Technology class has been updated', time: '1 hour ago' },
    { icon: '📢', title: 'Admin Announcement', detail: 'Department meeting scheduled for tomorrow', time: 'Yesterday' },
  ]

  return (
  <div className="teacher-dashboard">

    {/* Welcome */}
    <section className="teacher-welcome">
      <div>
        <h1>Good Morning, Ma'am!</h1>
        <p>Here's what's happening with your classes today.</p>
      </div>
    </section>




      {/* Statistics */}
      <section className="teacher-stats">
        <div className="teacher-stat-card purple-stat">
          <div className="teacher-stat-top">
            <span className="teacher-stat-icon">📚</span>
            <span className="teacher-stat-label">MY CLASSES</span>
          </div>
          <h2>06</h2>
          <p>Assigned classes</p>
        </div>

        <div className="teacher-stat-card pink-stat">
          <div className="teacher-stat-top">
            <span className="teacher-stat-icon">👨‍🎓</span>
            <span className="teacher-stat-label">MY STUDENTS</span>
          </div>
          <h2>180</h2>
          <p>Across all classes</p>
        </div>

        <div className="teacher-stat-card orange-stat">
          <div className="teacher-stat-top">
            <span className="teacher-stat-icon">📝</span>
            <span className="teacher-stat-label">ASSIGNMENTS</span>
          </div>
          <h2>12</h2>
          <p>Pending evaluation</p>
        </div>

        <div className="teacher-stat-card green-stat">
          <div className="teacher-stat-top">
            <span className="teacher-stat-icon">📊</span>
            <span className="teacher-stat-label">ATTENDANCE</span>
          </div>
          <h2>92%</h2>
          <p>Average attendance</p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="teacher-section">
        <div className="teacher-section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Shortcuts to your daily tasks</p>
          </div>
          <span className="teacher-section-decoration">✦</span>
        </div>

        <div className="teacher-quick-actions">
          {quickActions.map((action) => (
            <button
              className={`teacher-action-card ${selectedAction === action.title ? 'selected' : ''}`}
              key={action.title}
              onClick={() => setSelectedAction(action.title)}
            >
              <span className="teacher-action-icon">{action.icon}</span>
              <span className="teacher-action-title">{action.title}</span>
              <span className="teacher-action-desc">{action.desc}</span>
              <span className="teacher-action-arrow">↗</span>
            </button>
          ))}
        </div>

        {selectedAction && (
          <div className="teacher-action-message">
            <span>✨</span>
            <p>
              <strong>{selectedAction}</strong> selected.
              This shortcut is ready to be connected to its dedicated page.
            </p>
            <button onClick={() => setSelectedAction('')}>Close</button>
          </div>
        )}
      </section>

      {/* Class Overview */}
      <section className="teacher-section">
        <div className="teacher-section-heading">
          <div>
            <h2>Your Class Overview</h2>
            <p>Track your assigned classes and attendance</p>
          </div>
          <span className="teacher-count-badge">3 Classes</span>
        </div>

        <div className="teacher-class-grid">
          {classes.map((item) => (
            <div className="teacher-class-card" key={item.name}>
              <div className="teacher-class-card-top">
                <span className="teacher-class-icon">🎓</span>
                <span className="teacher-class-dot">●</span>
              </div>
              <h3>{item.name}</h3>
              <p className="teacher-class-subject">{item.subject}</p>

              <div className="teacher-class-students">
                <span>👥 {item.students} Students</span>
                <strong>{item.attendance}%</strong>
              </div>

              <div className="teacher-progress-track">
                <div
                  className="teacher-progress-fill"
                  style={{ width: `${item.attendance}%` }}
                />
              </div>
              <small>Attendance rate</small>
            </div>
          ))}
        </div>
      </section>

      {/* Assignments and Notifications */}
      <div className="teacher-bottom-grid">

        <section className="teacher-section teacher-assignment-section">
          <div className="teacher-section-heading">
            <div>
              <h2>Assignments</h2>
              <p>Keep track of student submissions</p>
            </div>
            <span className="teacher-count-badge">12 Pending</span>
          </div>

          <div className="teacher-assignment-list">
            {assignments.map((item) => (
              <div className="teacher-assignment-item" key={item.title}>
                <div className="teacher-assignment-icon">📄</div>
                <div className="teacher-assignment-info">
                  <h3>{item.title}</h3>
                  <p>{item.className}</p>
                  <div className="teacher-submission-track">
                    <div
                      style={{ width: `${(item.submitted / item.total) * 100}%` }}
                    />
                  </div>
                  <small>{item.submitted} of {item.total} submitted</small>
                </div>
                <span className="teacher-pending-badge">{item.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="teacher-section teacher-notification-section">
          <div className="teacher-section-heading">
            <div>
              <h2>Notifications</h2>
              <p>Stay updated with recent activity</p>
            </div>
            <span className="teacher-notification-count">3 New</span>
          </div>

          <div className="teacher-notification-list">
            {notifications.map((item) => (
              <div className="teacher-notification-item" key={item.title}>
                <span className="teacher-notification-icon">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <small>{item.time}</small>
                </div>
                <span className="teacher-unread-dot" />
              </div>
            ))}
          </div>
        </section>

      </div>

    </div>
  )
}

export default TeacherDashboard
