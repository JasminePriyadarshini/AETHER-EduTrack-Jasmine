
import { useMemo, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import './Marks.css'

const faculty = [
  'Jasmine', 'Simran', 'Eva', 'Ipsita', 'Santosh', 'Jayanti',
  'Meoww', 'Bilei', 'Cherry', 'Kukii', 'Jas'
]

const initialMarks = [
  { id: 1, name: 'Jasmine', subject: 'Java Programming', semester: 'Semester 3', internal: 26, external: 64, teacher: 'Jasmine' },
  { id: 2, name: 'Simran', subject: 'Java Programming', semester: 'Semester 3', internal: 24, external: 59, teacher: 'Jasmine' },
  { id: 3, name: 'Eva', subject: 'Java Programming', semester: 'Semester 3', internal: 28, external: 65, teacher: 'Jasmine' },
  { id: 4, name: 'Ipsita', subject: 'Data Structures', semester: 'Semester 3', internal: 22, external: 55, teacher: 'Simran' },
  { id: 5, name: 'Santosh', subject: 'Data Structures', semester: 'Semester 3', internal: 25, external: 58, teacher: 'Simran' },
  { id: 6, name: 'Jayanti', subject: 'Web Technology', semester: 'Semester 3', internal: 27, external: 62, teacher: 'Eva' },
  { id: 7, name: 'Meoww', subject: 'Operating Systems', semester: 'Semester 2', internal: 21, external: 51, teacher: 'Ipsita' },
  { id: 8, name: 'Bilei', subject: 'Mathematics', semester: 'Semester 2', internal: 24, external: 57, teacher: 'Santosh' },
  { id: 9, name: 'Cherry', subject: 'Java Programming', semester: 'Semester 2', internal: 23, external: 56, teacher: 'Jasmine' },
  { id: 10, name: 'Kukii', subject: 'Web Technology', semester: 'Semester 2', internal: 29, external: 66, teacher: 'Eva' },
  { id: 11, name: 'Jas', subject: 'Data Structures', semester: 'Semester 2', internal: 25, external: 60, teacher: 'Simran' },
]

const studentNames = faculty

const subjects = [
  'Java Programming',
  'Data Structures',
  'Web Technology',
  'Operating Systems',
  'Mathematics'
]

const gradeFor = (total) => {
  if (total >= 85) return 'A+'
  if (total >= 75) return 'A'
  if (total >= 65) return 'B+'
  if (total >= 50) return 'B'
  return 'C'
}

const totalFor = (item) => item.internal + item.external

function Marks({ role = 'Admin' }) {
  const [marks, setMarks] = useState(initialMarks)
  const [semester, setSemester] = useState('All Semesters')
  const [subject, setSubject] = useState('All Subjects')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)

  const [form, setForm] = useState({
    name: 'Jasmine',
    subject: 'Java Programming',
    semester: 'Semester 3',
    internal: 25,
    external: 60,
    teacher: 'Jasmine',
  })

  const isAdmin = role === 'Admin'
  const isTeacher = role === 'Teacher'
  const isStudent = role === 'Student'

  const visibleMarks = useMemo(() => {
    return marks.filter((item) => {
      const roleMatch =
        isAdmin ||
        (isTeacher && item.teacher === 'Jasmine') ||
        (isStudent && item.name === 'Jasmine')

      const semesterMatch =
        semester === 'All Semesters' || item.semester === semester

      const subjectMatch =
        subject === 'All Subjects' || item.subject === subject

      const searchMatch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.subject.toLowerCase().includes(search.toLowerCase())

      return roleMatch && semesterMatch && subjectMatch && searchMatch
    })
  }, [marks, role, semester, subject, search, isAdmin, isTeacher, isStudent])

  const average = Math.round(
    visibleMarks.reduce((sum, item) => sum + totalFor(item), 0) /
    (visibleMarks.length || 1)
  )

  const passed = visibleMarks.filter(item => totalFor(item) >= 40).length
  const topScore = Math.max(0, ...visibleMarks.map(totalFor))

  const openAdd = () => {
    setEditing(null)
    setForm({
      name: 'Jasmine',
      subject: 'Java Programming',
      semester: 'Semester 3',
      internal: 25,
      external: 60,
      teacher: 'Jasmine',
    })
    setModal(true)
  }

  const openEdit = (item) => {
    setEditing(item.id)
    setForm({ ...item })
    setModal(true)
  }

  const saveMarks = (e) => {
    e.preventDefault()

    const updated = {
      ...form,
      internal: Number(form.internal),
      external: Number(form.external),
    }

    if (
      updated.internal < 0 ||
      updated.internal > 30 ||
      updated.external < 0 ||
      updated.external > 70
    ) {
      alert('Internal marks must be 0–30 and external marks 0–70.')
      return
    }

    if (editing) {
      setMarks(prev =>
        prev.map(item =>
          item.id === editing ? { ...updated, id: editing } : item
        )
      )
    } else {
      setMarks(prev => [
        ...prev,
        { ...updated, id: Date.now() }
      ])
    }

    setModal(false)
  }

  const deleteMarks = (id) => {
    if (window.confirm('Delete this marks record?')) {
      setMarks(prev => prev.filter(item => item.id !== id))
    }
  }

  const exportMarks = () => {
    const rows = [
      ['Student', 'Subject', 'Semester', 'Internal', 'External', 'Total', 'Grade'],
      ...visibleMarks.map(item => [
        item.name,
        item.subject,
        item.semester,
        item.internal,
        item.external,
        totalFor(item),
        gradeFor(totalFor(item))
      ])
    ]

    const csv = rows.map(row =>
      row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')
    ).join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'edutrack-marks.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const myResult = visibleMarks[0]
  const myTotal = myResult ? totalFor(myResult) : 0

  return (
    <DashboardLayout role={role}>
      <div className={`marks-page ${role.toLowerCase()}-marks`}>

        {/* ADMIN VIEW */}
        {isAdmin && (
          <>
            <header className="marks-admin-header">
              <div>
                <span className="marks-kicker">ACADEMIC CONTROL CENTRE</span>
                <h1>Marks & Grades</h1>
                <p>Manage academic results and monitor student achievements.</p>
              </div>

              <div className="marks-header-actions">
                <button className="marks-export" onClick={exportMarks}>
                  ↓ Export Data
                </button>
                <button className="marks-add" onClick={openAdd}>
                  + Add Marks
                </button>
              </div>
            </header>

            <div className="marks-admin-stats">
              <div className="admin-mark-stat stat-lavender">
                <span>◈</span>
                <small>Total Records</small>
                <strong>{marks.length}</strong>
                <em>Academic entries</em>
              </div>

              <div className="admin-mark-stat stat-mint">
                <span>↗</span>
                <small>Average Score</small>
                <strong>{average}%</strong>
                <em>Across filtered records</em>
              </div>

              <div className="admin-mark-stat stat-peach">
                <span>✓</span>
                <small>Passed Students</small>
                <strong>{passed}</strong>
                <em>Passing records</em>
              </div>

              <div className="admin-mark-stat stat-blue">
                <span>★</span>
                <small>Highest Score</small>
                <strong>{topScore}%</strong>
                <em>Top recorded result</em>
              </div>
            </div>

            <section className="admin-marks-layout">
              <div className="marks-admin-table-card">
                <div className="marks-section-title">
                  <div>
                    <span>RESULT MANAGEMENT</span>
                    <h2>Student Marks Register</h2>
                  </div>
                  <span className="marks-record-pill">
                    {visibleMarks.length} records
                  </span>
                </div>

                <div className="marks-filters">
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search student or subject..."
                  />

                  <select value={semester} onChange={e => setSemester(e.target.value)}>
                    <option>All Semesters</option>
                    {[1, 2, 3, 4, 5, 6].map(n => (
                      <option key={n}>Semester {n}</option>
                    ))}
                  </select>

                  <select value={subject} onChange={e => setSubject(e.target.value)}>
                    <option>All Subjects</option>
                    {subjects.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>

                <div className="marks-table-scroll">
                  <table className="marks-table">
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Subject</th>
                        <th>Internal</th>
                        <th>External</th>
                        <th>Total</th>
                        <th>Grade</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {visibleMarks.map(item => (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.name}</strong>
                            <small>{item.semester}</small>
                          </td>
                          <td>{item.subject}</td>
                          <td>{item.internal}/30</td>
                          <td>{item.external}/70</td>
                          <td><strong>{totalFor(item)}/100</strong></td>
                          <td>
                            <span className={`marks-grade grade-${gradeFor(totalFor(item)).replace('+', 'plus')}`}>
                              {gradeFor(totalFor(item))}
                            </span>
                          </td>
                          <td>
                            <div className="marks-action-group">
                              <button
                                className="marks-edit-btn"
                                onClick={() => openEdit(item)}
                                title="Edit marks"
                              >
                                ✎
                              </button>
                              <button
                                className="marks-delete-btn"
                                onClick={() => deleteMarks(item.id)}
                                title="Delete marks"
                              >
                                ×
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {visibleMarks.length === 0 && (
                        <tr>
                          <td colSpan="7" className="marks-empty">
                            No records found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <aside className="marks-admin-side">
                <div className="admin-side-top">
                  <span>GRADE DISTRIBUTION</span>
                  <h3>Academic Snapshot</h3>

                  {['A+', 'A', 'B+', 'B'].map((grade, index) => {
                    const count = visibleMarks.filter(
                      item => gradeFor(totalFor(item)) === grade
                    ).length

                    return (
                      <div className="admin-grade-row" key={grade}>
                        <div>
                          <b>{grade}</b>
                          <span>{count} records</span>
                        </div>
                        <div className="admin-grade-track">
                          <i
                            style={{
                              width: `${visibleMarks.length ? count / visibleMarks.length * 100 : 0}%`
                            }}
                            className={`admin-grade-fill fill-${index}`}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="admin-side-bottom">
                  <span>✦</span>
                  <h3>Academic Overview</h3>
                  <p>Use semester and subject filters to review specific academic results.</p>
                </div>
              </aside>
            </section>
          </>
        )}

        {/* TEACHER VIEW */}
        {isTeacher && (
          <>
            <header className="marks-teacher-header">
              <div>
                <span>FACULTY WORKSPACE / ACADEMIC RECORDS</span>
                <h1>Marks & Grades</h1>
                <p>View, manage and update your students' marks.</p>
              </div>

              <div className="teacher-mark-profile">
                <span>J</span>
                <div>
                  <b>Jasmine</b>
                  <small>Faculty Member</small>
                </div>
              </div>
            </header>

            <div className="teacher-mark-welcome">
              <div>
                <span>YOUR TEACHING SPACE</span>
                <h2>Let's review the results.</h2>
                <p>Keep your subject records accurate and up to date.</p>
              </div>
              <div className="teacher-welcome-icon">✎</div>
            </div>

            <div className="teacher-mark-metrics">
              <div>
                <small>Assigned Records</small>
                <strong>{visibleMarks.length}</strong>
                <span>Student entries</span>
              </div>
              <div>
                <small>Class Average</small>
                <strong>{average}%</strong>
                <span>Current selection</span>
              </div>
              <div>
                <small>Highest Score</small>
                <strong>{topScore}%</strong>
                <span>Top result</span>
              </div>
            </div>

            <section className="teacher-entry-panel">
              <div className="teacher-entry-heading">
                <div>
                  <span>GRADEBOOK</span>
                  <h2>My Subject Records</h2>
                </div>
                <button onClick={openAdd}>+ Enter Marks</button>
              </div>

              <div className="teacher-mark-filters">
                <select value={subject} onChange={e => setSubject(e.target.value)}>
                  <option>All Subjects</option>
                  {subjects.map(s => <option key={s}>{s}</option>)}
                </select>

                <select value={semester} onChange={e => setSemester(e.target.value)}>
                  <option>All Semesters</option>
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n}>Semester {n}</option>
                  ))}
                </select>

                <input
                  placeholder="Find student..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <div className="teacher-grade-list">
                {visibleMarks.map(item => (
                  <div className="teacher-grade-item" key={item.id}>
                    <div className="teacher-student-info">
                      <span>{item.name[0]}</span>
                      <div>
                        <b>{item.name}</b>
                        <small>{item.subject} · {item.semester}</small>
                      </div>
                    </div>

                    <div className="teacher-mark-values">
                      <span>Internal <b>{item.internal}/30</b></span>
                      <span>External <b>{item.external}/70</b></span>
                    </div>

                    <div className="teacher-total">
                      <b>{totalFor(item)}</b>
                      <small>out of 100</small>
                    </div>

                    <span className={`marks-grade grade-${gradeFor(totalFor(item)).replace('+', 'plus')}`}>
                      {gradeFor(totalFor(item))}
                    </span>

                    <button
                      className="teacher-row-edit"
                      onClick={() => openEdit(item)}
                      title="Edit marks"
                    >
                      <span>✎</span> Edit
                    </button>
                  </div>
                ))}

                {visibleMarks.length === 0 && (
                  <p className="marks-empty">No subject records found.</p>
                )}
              </div>
            </section>
          </>
        )}

        {/* STUDENT VIEW */}
        {isStudent && (
          <>
            <header className="student-marks-header">
              <div>
                <span>YOUR ACADEMIC JOURNEY</span>
                <h1>My Results</h1>
                <p>Every milestone is a step forward.</p>
              </div>

              <select value={semester} onChange={e => setSemester(e.target.value)}>
                <option>All Semesters</option>
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <option key={n}>Semester {n}</option>
                ))}
              </select>
            </header>

            <section className="student-result-hero">
              <div className="student-result-copy">
                <span>YOUR PERFORMANCE CARD</span>
                <h2>You're making progress!</h2>
                <p>Here is a snapshot of your recorded academic performance.</p>
                <div className="student-result-tags">
                  <span>✦ BCA Student</span>
                  <span>Academic Report</span>
                </div>
              </div>

              <div className="student-score-circle">
                <div>
                  <strong>{myTotal}%</strong>
                  <span>Overall Score</span>
                </div>
              </div>

              <div className="student-hero-decoration">✧</div>
            </section>

            <div className="student-result-summary">
              <div>
                <span>✦</span>
                <small>My Grade</small>
                <strong>{myResult ? gradeFor(myTotal) : '-'}</strong>
              </div>
              <div>
                <span>▤</span>
                <small>Subjects Recorded</small>
                <strong>{visibleMarks.length.toString().padStart(2, '0')}</strong>
              </div>
              <div>
                <span>✓</span>
                <small>Result Status</small>
                <strong>{myResult && myTotal >= 40 ? 'Passed' : 'Pending'}</strong>
              </div>
            </div>

            <section className="student-subject-results">
              <div className="student-results-heading">
                <div>
                  <span>YOUR SCORECARD</span>
                  <h2>Subject-wise Results</h2>
                </div>
                <span>100 marks per subject</span>
              </div>

              {visibleMarks.map(item => (
                <div className="student-subject-card" key={item.id}>
                  <div className="student-subject-icon">
                    {item.subject.charAt(0)}
                  </div>

                  <div className="student-subject-details">
                    <b>{item.subject}</b>
                    <small>{item.semester}</small>
                    <div className="student-score-track">
                      <i style={{ width: `${totalFor(item)}%` }} />
                    </div>
                  </div>

                  <div className="student-subject-score">
                    <strong>{totalFor(item)}<small>/100</small></strong>
                    <span className={`marks-grade grade-${gradeFor(totalFor(item)).replace('+', 'plus')}`}>
                      {gradeFor(totalFor(item))}
                    </span>
                  </div>
                </div>
              ))}

              {visibleMarks.length === 0 && (
                <p className="marks-empty">No result is available for this semester.</p>
              )}
            </section>
          </>
        )}

        {/* ADD / EDIT MODAL */}
        {modal && !isStudent && (
          <div className="marks-modal-overlay" onClick={() => setModal(false)}>
            <form
              className="marks-modal"
              onSubmit={saveMarks}
              onClick={e => e.stopPropagation()}
            >
              <div className="marks-modal-heading">
                <div>
                  <span>ACADEMIC RECORD</span>
                  <h2>{editing ? 'Update Marks' : 'Enter New Marks'}</h2>
                </div>
                <button type="button" onClick={() => setModal(false)}>×</button>
              </div>

              <label>Student Name</label>
              <select
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              >
                {studentNames.map(name => <option key={name}>{name}</option>)}
              </select>

              <label>Subject</label>
              <select
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
              >
                {subjects.map(s => <option key={s}>{s}</option>)}
              </select>

              <label>Semester</label>
              <select
                value={form.semester}
                onChange={e => setForm({ ...form, semester: e.target.value })}
              >
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <option key={n}>Semester {n}</option>
                ))}
              </select>

              {isAdmin && (
                <>
                  <label>Faculty</label>
                  <select
                    value={form.teacher}
                    onChange={e => setForm({ ...form, teacher: e.target.value })}
                  >
                    {faculty.map(name => <option key={name}>{name}</option>)}
                  </select>
                </>
              )}

              <div className="marks-modal-two">
                <div>
                  <label>Internal (0–30)</label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    required
                    value={form.internal}
                    onChange={e => setForm({ ...form, internal: e.target.value })}
                  />
                </div>

                <div>
                  <label>External (0–70)</label>
                  <input
                    type="number"
                    min="0"
                    max="70"
                    required
                    value={form.external}
                    onChange={e => setForm({ ...form, external: e.target.value })}
                  />
                </div>
              </div>

              <div className="marks-modal-total">
                Total Score
                <strong>
                  {Number(form.internal || 0) + Number(form.external || 0)}/100
                </strong>
              </div>

              <button className="marks-save-btn" type="submit">
                {editing ? 'Save Changes' : 'Save Marks'}
              </button>
            </form>
          </div>
        )}

        <p className="marks-disclaimer">
          ⓘ Sample academic records for EduTrack demonstration. Data resets when the page refreshes.
        </p>
      </div>
    </DashboardLayout>
  )
}

export default Marks
