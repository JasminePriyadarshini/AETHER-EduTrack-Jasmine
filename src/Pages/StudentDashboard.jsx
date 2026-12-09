
import { useState } from 'react'
import './StudentDashboard.css'

const stats = [
  { label: 'MY CLASSES', value: '06', icon: '📚', color: 'purple' },
  { label: 'CGPA', value: '8.7', icon: '🎓', color: 'pink' },
  { label: 'PENDING ASSIGNMENTS', value: '04', icon: '📝', color: 'orange' },
  { label: 'ATTENDANCE RATE', value: '92%', icon: '📊', color: 'green' },
]

const classes = [
  { name: 'Web Technologies', code: 'WT', time: '09:00 AM', room: 'Room 201' },
  { name: 'Data Structures & Algorithms', code: 'DSA', time: '11:00 AM', room: 'Room 203' },
  { name: 'Java Programming', code: 'JAVA', time: '01:00 PM', room: 'Room 205' },
]

const assignments = [
  { name: 'Web Tech - Mini Project', subject: 'Web Technologies', due: '28 Dec 2026', status: 'Pending' },
  { name: 'DSA - Problem Set', subject: 'Data Structures', due: '30 Dec 2026', status: 'In Progress' },
  { name: 'Java Programming Quiz', subject: 'Java', due: '02 Jan 2027', status: 'Pending' },
]

const announcements = [
  { title: 'Winter Break Schedule', detail: 'College will remain closed from Dec 20 – Dec 31.' },
  { title: 'Internal Assessment', detail: 'Check the updated examination schedule.' },
]

function StatCard({ item }) {
  return (
    <div className={`sd-card sd-stat ${item.color}`}>
      <span className="sd-stat-icon">{item.icon}</span>
      <div>
        <small>{item.label}</small>
        <b>{item.value}</b>
      </div>
    </div>
  )
}

function SectionHead({ title, link }) {
  return (
    <div className="sd-head">
      <h2>{title}</h2>
      <a href="#">{link}</a>
    </div>
  )
}

function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('Marks Trend')

  return (
    <div className="sd">

      {/* Welcome */}
      <section className="sd-welcome">
        <div>
          <h1>Good Morning, Student! 👋</h1>
          <p className="sd-sub">
            Here's what's happening in your classes today.
          </p>
        </div>
        <span className="sd-welcome-icon">🎓</span>
      </section>

      {/* Statistics */}
      <section className="sd-stats">
        {stats.map((item) => (
          <StatCard key={item.label} item={item} />
        ))}
      </section>

      {/* Dashboard Sections */}
      <div className="sd-grid">

        {/* My Classes */}
        <section className="sd-card">
          <SectionHead title="My Classes" link="View All →" />

          {classes.map((item) => (
            <div className="sd-cls" key={item.code}>
              <span className="sd-tag">{item.code}</span>
              <div>
                <b>{item.name}</b>
                <small>{item.room}</small>
              </div>
              <span className="sd-next">{item.time}</span>
            </div>
          ))}
        </section>

        {/* Upcoming Assignments */}
        <section className="sd-card">
          <SectionHead title="Assignments" link="View All →" />

          {assignments.map((item, index) => (
            <div className="sd-asg" key={index}>
              <span className="sd-aic">📝</span>
              <div>
                <b>{item.name}</b>
                <small>{item.subject} • {item.due}</small>
              </div>
              <span className="sd-pill">{item.status}</span>
            </div>
          ))}
        </section>

        {/* Academic Performance */}
        <section className="sd-card">
          <SectionHead title="Academic Performance" link="Details →" />

          <div className="sd-performance">
            <div className="sd-performance-circle">
              <b>87%</b>
              <small>Overall Score</small>
            </div>

            <div className="sd-legend">
              <p>Excellent <b>92%</b></p>
              <p>Good <b>85%</b></p>
              <p>Needs Improvement <b>81%</b></p>
            </div>
          </div>
        </section>

        {/* Attendance Overview */}
        <section className="sd-card">
          <SectionHead title="Attendance Overview" link="View Details →" />

          <div className="sd-tabs">
            {['Marks Trend', 'Attendance', 'Pass Percentage'].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? 'on' : ''}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="sd-attendance">
            <h2>
              {activeTab === 'Attendance' ? '92%' :
               activeTab === 'Marks Trend' ? '87%' : '95%'}
            </h2>
            <p>{activeTab}</p>
            <div className="sd-progress">
              <div
                style={{
                  width: activeTab === 'Attendance' ? '92%' :
                         activeTab === 'Marks Trend' ? '87%' : '95%'
                }}
              />
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="sd-card">
          <SectionHead title="Upcoming Events" link="View Calendar →" />

          <div className="sd-event">
            <span>📅</span>
            <div>
              <b>DSA Assignment</b>
              <small>Submission Deadline • 28 Dec</small>
            </div>
          </div>

          <div className="sd-event">
            <span>⏰</span>
            <div>
              <b>Java Quiz</b>
              <small>Upcoming Quiz • 02 Jan</small>
            </div>
          </div>
        </section>

        {/* Announcements */}
        <section className="sd-card">
          <SectionHead title="Announcements" link="View All →" />

          {announcements.map((item) => (
            <div className="sd-ann" key={item.title}>
              <div>
                <b>{item.title}</b>
                <p>{item.detail}</p>
              </div>
              <span>📢</span>
            </div>
          ))}
        </section>

      </div>
    </div>
  )
}

export default StudentDashboard
