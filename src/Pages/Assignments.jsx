
import { useState } from 'react'
import DashboardLayout from './DashboardLayout'
import './Assignments.css'

const initialTeacherAssignments = [
  {
    id: 1,
    title: 'Java OOP Concepts',
    subject: 'Java Programming',
    semester: 'Semester 3',
    teacher: 'Jasmine',
    dueDate: '2026-12-12',
    assigned: 60,
    submitted: 42,
    status: 'Active'
  },
  {
    id: 2,
    title: 'Array Operations',
    subject: 'Data Structures',
    semester: 'Semester 2',
    teacher: 'Simran',
    dueDate: '2026-12-15',
    assigned: 55,
    submitted: 35,
    status: 'Active'
  },
  {
    id: 3,
    title: 'HTML & CSS Project',
    subject: 'Web Technology',
    semester: 'Semester 1',
    teacher: 'Eva',
    dueDate: '2026-12-18',
    assigned: 65,
    submitted: 65,
    status: 'Completed'
  },
  {
    id: 4,
    title: 'Process Management',
    subject: 'Operating Systems',
    semester: 'Semester 4',
    teacher: 'Ipsita',
    dueDate: '2026-12-20',
    assigned: 58,
    submitted: 20,
    status: 'Active'
  },
  {
    id: 5,
    title: 'Python Functions',
    subject: 'Python Programming',
    semester: 'Semester 2',
    teacher: 'Santosh',
    dueDate: '2026-12-22',
    assigned: 52,
    submitted: 0,
    status: 'Active'
  }
]

const studentAssignments = [
  {
    id: 1,
    title: 'Java OOP Concepts',
    subject: 'Java Programming',
    faculty: 'Jasmine',
    dueDate: '12 Dec 2026',
    status: 'Pending',
    marks: '-'
  },
  {
    id: 2,
    title: 'Array Operations',
    subject: 'Data Structures',
    faculty: 'Simran',
    dueDate: '15 Dec 2026',
    status: 'Submitted',
    marks: 'Pending'
  },
  {
    id: 3,
    title: 'HTML & CSS Project',
    subject: 'Web Technology',
    faculty: 'Eva',
    dueDate: '18 Dec 2026',
    status: 'Graded',
    marks: '18/20'
  },
  {
    id: 4,
    title: 'Process Management',
    subject: 'Operating Systems',
    faculty: 'Ipsita',
    dueDate: '20 Dec 2026',
    status: 'Pending',
    marks: '-'
  },
  {
    id: 5,
    title: 'Mathematics Practice',
    subject: 'Mathematics',
    faculty: 'Santosh',
    dueDate: '22 Dec 2026',
    status: 'Submitted',
    marks: 'Pending'
  },
  {
    id: 6,
    title: 'Computer Organization Notes',
    subject: 'Computer Organization',
    faculty: 'Jayanti',
    dueDate: '24 Dec 2026',
    status: 'Pending',
    marks: '-'
  }
]

const emptyForm = {
  title: '',
  subject: '',
  semester: 'Semester 1',
  teacher: 'Jasmine',
  dueDate: '',
  assigned: 60,
  submitted: 0,
  status: 'Active'
}

function Assignments({ role = 'Student' }) {
  const isAdmin = role === 'Admin'
  const isTeacher = role === 'Teacher'
  const isStudent = role === 'Student'

  // Demo teacher identity for the Teacher dashboard
  const currentTeacher = 'Jasmine'

  const [records, setRecords] = useState(initialTeacherAssignments)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const assignments = isStudent
    ? studentAssignments
    : isAdmin
      ? records
      : records.filter(item => item.teacher === currentTeacher)

  const filteredAssignments = assignments.filter(item => {
    const matchesFilter =
      filter === 'All' || item.status === filter

    const matchesSearch =
      `${item.title} ${item.subject} ${item.teacher || ''}`
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const totalSubmitted = assignments.reduce(
    (total, item) => total + (item.submitted || 0), 0
  )

  const totalAssigned = assignments.reduce(
    (total, item) => total + (item.assigned || 0), 0
  )

  const pendingCount = studentAssignments.filter(
    item => item.status === 'Pending'
  ).length

  const submittedCount = studentAssignments.filter(
    item => item.status === 'Submitted'
  ).length

  const gradedCount = studentAssignments.filter(
    item => item.status === 'Graded'
  ).length

  const activeCount = assignments.filter(
    item => item.status === 'Active'
  ).length

  const completedCount = assignments.filter(
    item => item.status === 'Completed'
  ).length

  const openAddModal = () => {
    setEditingId(null)
    setForm({
      ...emptyForm,
      teacher: currentTeacher
    })
    setShowModal(true)
  }

  const openEditModal = item => {
    setEditingId(item.id)
    setForm({ ...item })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleChange = event => {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: ['assigned', 'submitted'].includes(name)
        ? Number(value)
        : value
    }))
  }

  const handleSave = event => {
    event.preventDefault()

    if (!form.title.trim() || !form.subject.trim() || !form.dueDate) {
      return
    }

    if (form.submitted > form.assigned) {
      alert('Submitted students cannot exceed assigned students.')
      return
    }

    if (editingId) {
      setRecords(previous =>
        previous.map(item =>
          item.id === editingId
            ? { ...item, ...form }
            : item
        )
      )
    } else {
      setRecords(previous => [
        ...previous,
        {
          ...form,
          id: Date.now()
        }
      ])
    }

    closeModal()
  }

  const handleDelete = id => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this assignment?'
    )

    if (!confirmed) return

    setRecords(previous =>
      previous.filter(item => item.id !== id)
    )
  }

  const formatDate = date => {
    if (!date) return ''

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-GB',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }
    )
  }

  return (
    <DashboardLayout role={role}>
      <div className="assignments-page">

        {/* HEADER */}
        <div className="assignments-header">
          <div>
            <span className="assignments-eyebrow">
              ACADEMIC WORKSPACE
            </span>

            <h1>
              {isAdmin
                ? 'Assignment Management'
                : isTeacher
                  ? 'My Assignment Management'
                  : 'Assignments'}
            </h1>

            <p>
              {isAdmin
                ? 'Monitor and manage assignments across all faculty members.'
                : isTeacher
                  ? 'Create, manage and track your class assignments.'
                  : 'Stay organised and keep track of your academic tasks.'}
            </p>
          </div>

          <div className="assignments-header-icon">📝</div>
        </div>

        {/* STATISTICS */}
        <div className="assignment-stats">

          <div className="assignment-stat-card">
            <span>📚</span>
            <div>
              <h2>{assignments.length}</h2>
              <p>Total Assignments</p>
            </div>
          </div>

          <div className="assignment-stat-card">
            <span>{isStudent ? '⏳' : '⚡'}</span>
            <div>
              <h2>
                {isStudent ? pendingCount : activeCount}
              </h2>
              <p>{isStudent ? 'Pending' : 'Active'}</p>
            </div>
          </div>

          <div className="assignment-stat-card">
            <span>{isStudent ? '📤' : '✓'}</span>
            <div>
              <h2>
                {isStudent
                  ? submittedCount
                  : `${totalAssigned
                    ? Math.round(totalSubmitted / totalAssigned * 100)
                    : 0}%`}
              </h2>
              <p>
                {isStudent ? 'Submitted' : 'Submission Rate'}
              </p>
            </div>
          </div>

          <div className="assignment-stat-card">
            <span>🏆</span>
            <div>
              <h2>
                {isStudent ? gradedCount : completedCount}
              </h2>
              <p>{isStudent ? 'Graded' : 'Completed'}</p>
            </div>
          </div>

        </div>

        {/* SECTION HEADING */}
        <div className="assignment-section-heading">
          <div>
            <h2>
              {isAdmin
                ? 'All Assignments'
                : isTeacher
                  ? 'Manage Assignments'
                  : 'Your Assignments'}
            </h2>

            <p>
              {isAdmin
                ? 'View and manage assignments created by all teachers.'
                : isTeacher
                  ? 'Manage your assignments and monitor student submissions.'
                  : 'Check your tasks and submission status.'}
            </p>
          </div>

          {!isStudent && (
            <button
              className="assignment-create-btn"
              onClick={openAddModal}
            >
              + Create Assignment
            </button>
          )}
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="assignment-toolbar">

          <input
            type="text"
            placeholder="Search assignments..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <div className="assignment-filters">
            {[
              'All',
              ...(isStudent
                ? ['Pending', 'Submitted', 'Graded']
                : ['Active', 'Completed'])
            ].map(item => (
              <button
                key={item}
                className={
                  filter === item ? 'selected-filter' : ''
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        {/* ASSIGNMENT LIST */}
        <div className="assignment-list">

          {filteredAssignments.map(item => (
            <div className="assignment-card" key={item.id}>

              <div className="assignment-card-icon">
                📄
              </div>

              <div className="assignment-card-content">

                <div className="assignment-title-row">
                  <h3>{item.title}</h3>

                  <span className={`assignment-status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </div>

                <p className="assignment-subject">
                  {item.subject}
                </p>

                <div className="assignment-details">

                  {isStudent ? (
                    <>
                      <span>👩‍🏫 {item.faculty}</span>
                      <span>📊 Marks: {item.marks}</span>
                    </>
                  ) : (
                    <>
                      {isAdmin && (
                        <span>👩‍🏫 {item.teacher}</span>
                      )}
                      <span>🎓 {item.semester}</span>
                      <span>👥 {item.assigned} Students</span>
                      <span>📤 {item.submitted} Submitted</span>
                    </>
                  )}

                  <span>
                    📅 Due: {isStudent
                      ? item.dueDate
                      : formatDate(item.dueDate)}
                  </span>

                </div>

                {!isStudent && (
                  <>
                    <div className="assignment-submission-track">
                      <div
                        style={{
                          width: `${item.assigned
                            ? (item.submitted / item.assigned) * 100
                            : 0}%`
                        }}
                      />
                    </div>

                    <div className="assignment-management-actions">

                      <button
                        className="assignment-edit-btn"
                        onClick={() => openEditModal(item)}
                      >
                        ✎ Edit
                      </button>

                      <button
                        className="assignment-delete-btn"
                        onClick={() => handleDelete(item.id)}
                      >
                        ♲ Delete
                      </button>

                    </div>
                  </>
                )}

              </div>
            </div>
          ))}

          {filteredAssignments.length === 0 && (
            <div className="assignment-empty">
              <span>📂</span>
              <h3>No assignments found</h3>
              <p>Try another search or filter.</p>
            </div>
          )}

        </div>

        {/* CREATE / EDIT MODAL */}
        {showModal && (
          <div
            className="assignment-modal-overlay"
            onClick={closeModal}
          >
            <div
              className="assignment-modal"
              onClick={event => event.stopPropagation()}
            >

              <div className="assignment-modal-header">
                <div>
                  <span className="assignments-eyebrow">
                    ASSIGNMENT DETAILS
                  </span>

                  <h2>
                    {editingId
                      ? 'Edit Assignment'
                      : 'Create New Assignment'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="assignment-modal-close"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSave}>

                <label>Assignment Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter assignment title"
                  required
                />

                <label>Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Enter subject name"
                  required
                />

                <div className="assignment-form-row">

                  <div>
                    <label>Semester</label>
                    <select
                      name="semester"
                      value={form.semester}
                      onChange={handleChange}
                    >
                      {[1, 2, 3, 4, 5, 6].map(sem => (
                        <option
                          key={sem}
                          value={`Semester ${sem}`}
                        >
                          Semester {sem}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label>Due Date</label>
                    <input
                      type="date"
                      name="dueDate"
                      value={form.dueDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                {isAdmin && (
                  <>
                    <label>Assigned Teacher</label>
                    <select
                      name="teacher"
                      value={form.teacher}
                      onChange={handleChange}
                    >
                      {[
                        'Jasmine',
                        'Simran',
                        'Eva',
                        'Ipsita',
                        'Santosh',
                        'Jayanti',
                        'Meoww',
                        'Bilei',
                        'Cherry',
                        'Kukii',
                        'Jas'
                      ].map(name => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </>
                )}

                <div className="assignment-form-row">

                  <div>
                    <label>Assigned Students</label>
                    <input
                      type="number"
                      name="assigned"
                      min="1"
                      value={form.assigned}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label>Submitted Students</label>
                    <input
                      type="number"
                      name="submitted"
                      min="0"
                      max={form.assigned}
                      value={form.submitted}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <label>Assignment Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>

                <div className="assignment-modal-actions">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="assignment-cancel-btn"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="assignment-save-btn"
                  >
                    {editingId ? 'Save Changes' : 'Create Assignment'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  )
}

export default Assignments
