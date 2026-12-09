
import { useState } from 'react'
import DashboardLayout from './DashboardLayout'
import './StudentProfile.css'

function StudentProfile() {
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Jasmine Priyadarshini',
    email: 'jasmine@student.edutrack.com',
    phone: '+91 98765 43210',
    studentId: 'ET2026-001',
    department: 'Bachelor of Computer Applications',
    semester: 'Semester 3',
    section: 'A',
    admissionYear: '2025',
    address: 'Bhubaneswar, Odisha',
    bio: 'BCA student exploring web development, programming and creative technology.'
  })

  const [form, setForm] = useState(profile)

  const subjects = [
    { name: 'Java Programming', code: 'BCA301', progress: 86, grade: 'A' },
    { name: 'Data Structures', code: 'BCA302', progress: 78, grade: 'B+' },
    { name: 'Web Technology', code: 'BCA303', progress: 92, grade: 'A+' },
    { name: 'Operating Systems', code: 'BCA304', progress: 74, grade: 'B' },
    { name: 'Mathematics', code: 'BCA305', progress: 81, grade: 'A' },
  ]

  const activities = [
    { title: 'Web Technology marks published', detail: 'Internal assessment · 18/20', time: 'Today', icon: '✦', type: 'pink' },
    { title: 'Java assignment submitted', detail: 'Practical assignment · Submitted', time: 'Yesterday', icon: '↗', type: 'purple' },
    { title: 'Attendance updated', detail: 'BCA Semester 3 · 92%', time: '2 days ago', icon: '◷', type: 'green' },
    { title: 'New study material added', detail: 'Data Structures · Unit 3', time: '4 days ago', icon: '▤', type: 'blue' },
  ]

  const saveProfile = () => {
    setProfile(form)
    setEditing(false)
  }

  const cancelEdit = () => {
    setForm(profile)
    setEditing(false)
  }

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <DashboardLayout role="Student">
      <section className="student-profile-page">

        <div className="sp-page-heading">
          <div>
            <span className="sp-eyebrow">STUDENT ACCOUNT</span>
            <h1>My Profile<span>.</span></h1>
            <p>Your personal space to view your academic identity and progress.</p>
          </div>
          <span className="sp-profile-status"><i></i> Active Student</span>
        </div>

        {/* PROFILE HERO */}

        <div className="sp-hero">
          <div className="sp-hero-decoration sp-decoration-one"></div>
          <div className="sp-hero-decoration sp-decoration-two"></div>

          <div className="sp-avatar">JP</div>

          <div className="sp-hero-info">
            <span className="sp-hero-label">STUDENT PROFILE</span>
            <h2>{profile.name}</h2>
            <p>{profile.department}</p>
            <div className="sp-hero-tags">
              <span>✧ {profile.studentId}</span>
              <span>▦ {profile.semester}</span>
              <span>Section {profile.section}</span>
            </div>
          </div>

          <button
            className="sp-edit-button"
            onClick={() => {
              setForm(profile)
              setEditing(true)
            }}
          >
            ✎ Edit Profile
          </button>
        </div>

        {/* QUICK STATS */}

        <div className="sp-stats">
          <div className="sp-stat-card">
            <span className="sp-stat-icon lavender">▦</span>
            <div><strong>92%</strong><span>Attendance</span></div>
            <small className="sp-stat-note positive">On track</small>
          </div>

          <div className="sp-stat-card">
            <span className="sp-stat-icon blush">✦</span>
            <div><strong>86%</strong><span>Academic score</span></div>
            <small className="sp-stat-note positive">Good progress</small>
          </div>

          <div className="sp-stat-card">
            <span className="sp-stat-icon mint">✓</span>
            <div><strong>08</strong><span>Assignments done</span></div>
            <small className="sp-stat-note">This semester</small>
          </div>

          <div className="sp-stat-card">
            <span className="sp-stat-icon peach">◷</span>
            <div><strong>05</strong><span>Active subjects</span></div>
            <small className="sp-stat-note">Semester 3</small>
          </div>
        </div>

        <div className="sp-content-grid">

          {/* PERSONAL INFORMATION */}

          <div className="sp-main-column">
            <div className="sp-section-card">
              <div className="sp-section-heading">
                <div>
                  <span className="sp-eyebrow">ABOUT YOU</span>
                  <h3>Personal Information</h3>
                </div>
                <span className="sp-section-symbol">♙</span>
              </div>

              <div className="sp-info-grid">
                <div className="sp-info-item">
                  <span>Full Name</span>
                  <strong>{profile.name}</strong>
                </div>
                <div className="sp-info-item">
                  <span>Email Address</span>
                  <strong>{profile.email}</strong>
                </div>
                <div className="sp-info-item">
                  <span>Phone Number</span>
                  <strong>{profile.phone}</strong>
                </div>
                <div className="sp-info-item">
                  <span>Location</span>
                  <strong>{profile.address}</strong>
                </div>
                <div className="sp-info-item">
                  <span>Admission Year</span>
                  <strong>{profile.admissionYear}</strong>
                </div>
                <div className="sp-info-item">
                  <span>Department</span>
                  <strong>BCA</strong>
                </div>
              </div>

              <div className="sp-bio">
                <span>ABOUT ME</span>
                <p>{profile.bio}</p>
              </div>
            </div>

            {/* ACADEMIC SUBJECTS */}

            <div className="sp-section-card sp-subject-card">
              <div className="sp-section-heading">
                <div>
                  <span className="sp-eyebrow">YOUR LEARNING</span>
                  <h3>Enrolled Subjects</h3>
                </div>
                <span className="sp-subject-count">05 Subjects</span>
              </div>

              <div className="sp-subject-list">
                {subjects.map(subject => (
                  <div className="sp-subject-row" key={subject.code}>
                    <div className="sp-subject-symbol">▤</div>
                    <div className="sp-subject-details">
                      <strong>{subject.name}</strong>
                      <span>{subject.code}</span>
                    </div>
                    <div className="sp-subject-progress">
                      <div className="sp-progress-track">
                        <div style={{ width: `${subject.progress}%` }}></div>
                      </div>
                      <span>{subject.progress}%</span>
                    </div>
                    <span className="sp-grade">{subject.grade}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}

          <div className="sp-side-column">
            <div className="sp-semester-card">
              <span className="sp-eyebrow">CURRENT SESSION</span>
              <div className="sp-semester-number">03</div>
              <h3>Semester Three</h3>
              <p>Bachelor of Computer Applications</p>
              <div className="sp-semester-bottom">
                <span>Academic Year</span>
                <strong>2026–27</strong>
              </div>
            </div>

            <div className="sp-section-card sp-activity-card">
              <div className="sp-section-heading">
                <div>
                  <span className="sp-eyebrow">WHAT'S HAPPENING</span>
                  <h3>Recent Activity</h3>
                </div>
                <span className="sp-section-symbol">↗</span>
              </div>

              <div className="sp-activity-list">
                {activities.map((activity, index) => (
                  <div className="sp-activity-item" key={index}>
                    <span className={`sp-activity-icon ${activity.type}`}>
                      {activity.icon}
                    </span>
                    <div className="sp-activity-details">
                      <strong>{activity.title}</strong>
                      <p>{activity.detail}</p>
                      <small>{activity.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sp-profile-tip">
              <span>✧ PROFILE TIP</span>
              <p>Keep your contact information updated so you don't miss important academic announcements.</p>
            </div>
          </div>
        </div>

        {/* EDIT PROFILE MODAL */}

        {editing && (
          <div className="sp-modal-overlay" onClick={cancelEdit}>
            <div className="sp-edit-modal" onClick={event => event.stopPropagation()}>
              <div className="sp-modal-heading">
                <div>
                  <span className="sp-eyebrow">ACCOUNT SETTINGS</span>
                  <h3>Edit Your Profile</h3>
                </div>
                <button onClick={cancelEdit}>×</button>
              </div>

              <div className="sp-edit-grid">
                <label>
                  Full Name
                  <input value={form.name} onChange={event => updateField('name', event.target.value)} />
                </label>
                <label>
                  Email Address
                  <input type="email" value={form.email} onChange={event => updateField('email', event.target.value)} />
                </label>
                <label>
                  Phone Number
                  <input value={form.phone} onChange={event => updateField('phone', event.target.value)} />
                </label>
                <label>
                  Location
                  <input value={form.address} onChange={event => updateField('address', event.target.value)} />
                </label>
                <label className="sp-full-field">
                  About Me
                  <textarea value={form.bio} onChange={event => updateField('bio', event.target.value)} rows="3" />
                </label>
              </div>

              <div className="sp-modal-actions">
                <button className="sp-cancel-btn" onClick={cancelEdit}>Cancel</button>
                <button className="sp-save-btn" onClick={saveProfile}>Save Changes ↗</button>
              </div>
            </div>
          </div>
        )}

      </section>
    </DashboardLayout>
  )
}

export default StudentProfile
