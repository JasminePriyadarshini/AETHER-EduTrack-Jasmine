
import { useEffect, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import Pagination from '../components/Pagination'
import './Teachers.css'

const API_URL = 'http://localhost:5000/api/teachers'

const emptyForm = {
  name: '',
  email: '',
  password: '',
  phone: '',
  subject: '',
  department: 'BCA',
  experience: '',
  qualification: '',
  classes: '',
  status: 'Active',
  joiningDate: '',
}

function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [modal, setModal] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const teachersPerPage = 5

  // FETCH TEACHERS
  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem('edutrackToken')

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to fetch teachers')
      }

      const formattedTeachers = (data.teachers || []).map(teacher => ({
        ...teacher,
        id: String(teacher.id),
        displayId: teacher.teacherId,
        experience: String(teacher.experience ?? 0),
        classes: String(teacher.classes ?? 0),
        joiningDate: teacher.joiningDate
          ? String(teacher.joiningDate).slice(0, 10)
          : '',
      }))

      setTeachers(formattedTeachers)
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to connect to server')
    }
  }

  // INITIAL LOAD
  useEffect(() => {
    let ignore = false

    const loadTeachers = async () => {
      try {
        const token = localStorage.getItem('edutrackToken')

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to fetch teachers')
        }

        const formattedTeachers = (data.teachers || []).map(teacher => ({
          ...teacher,
          id: String(teacher.id),
          displayId: teacher.teacherId,
          experience: String(teacher.experience ?? 0),
          classes: String(teacher.classes ?? 0),
          joiningDate: teacher.joiningDate
            ? String(teacher.joiningDate).slice(0, 10)
            : '',
        }))

        if (!ignore) {
          setTeachers(formattedTeachers)
          setError('')
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Unable to connect to server')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadTeachers()

    return () => {
      ignore = true
    }
  }, [])

  // SEARCH AND FILTER
  const filteredTeachers = teachers.filter(teacher => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (teacher.name || '').toLowerCase().includes(searchText) ||
      (teacher.email || '').toLowerCase().includes(searchText) ||
      (teacher.displayId || '').toLowerCase().includes(searchText) ||
      (teacher.subject || '').toLowerCase().includes(searchText)

    const matchesFilter =
      filter === 'All' || teacher.status === filter

    return matchesSearch && matchesFilter
  })

  // PAGINATION
  const totalPages = Math.ceil(
    filteredTeachers.length / teachersPerPage
  )

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  )

  const currentTeachers = filteredTeachers.slice(
    (safeCurrentPage - 1) * teachersPerPage,
    safeCurrentPage * teachersPerPage
  )

  // STATISTICS
  const activeCount = teachers.filter(
    teacher => teacher.status === 'Active'
  ).length

  const leaveCount = teachers.filter(
    teacher => teacher.status === 'On Leave'
  ).length

  const departments = new Set(
    teachers.map(teacher => teacher.department).filter(Boolean)
  ).size

  const initials = name =>
    (name || '')
      .split(' ')
      .filter(Boolean)
      .map(word => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

  // OPEN ADD MODAL
  const openAdd = () => {
    setSelectedTeacher(null)
    setForm({ ...emptyForm })
    setError('')
    setModal('add')
  }

  // OPEN EDIT MODAL
  const openEdit = teacher => {
    setSelectedTeacher(teacher)

    setForm({
      name: teacher.name || '',
      email: teacher.email || '',
      password: '',
      phone: teacher.phone || '',
      subject: teacher.subject || '',
      department: teacher.department || 'BCA',
      experience: teacher.experience || '',
      qualification: teacher.qualification || '',
      classes: teacher.classes || '',
      status: teacher.status || 'Active',
      joiningDate: teacher.joiningDate || '',
    })

    setError('')
    setModal('edit')
  }

  // ADD / UPDATE TEACHER
  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')

      const token = localStorage.getItem('edutrackToken')

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        subject: form.subject,
        department: form.department,
        experience: Number(form.experience) || 0,
        qualification: form.qualification,
        classes: Number(form.classes) || 0,
        status: form.status,
        joiningDate: form.joiningDate || null,
      }

      if (modal === 'add') {
        payload.password = form.password
      }

      if (modal === 'edit' && form.password.trim()) {
        payload.password = form.password
      }

      const isEditing = modal === 'edit'

      const response = await fetch(
        isEditing
          ? `${API_URL}/${selectedTeacher.id}`
          : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save teacher')
      }

      await fetchTeachers()

      setModal('')
      setForm({ ...emptyForm })

      if (!isEditing) {
        setSearch('')
        setFilter('All')
        setCurrentPage(1)
      }

      alert(data.message)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  // DELETE TEACHER
  const deleteTeacher = async id => {
    if (!window.confirm('Are you sure you want to delete this teacher?')) {
      return
    }

    try {
      setError('')

      const token = localStorage.getItem('edutrackToken')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to delete teacher')
      }

      await fetchTeachers()
      setModal('')
      alert(data.message)
    } catch (err) {
      setError(err.message || 'Unable to delete teacher')
    }
  }

  return (
    <DashboardLayout role="Admin">
      <div className="teachers-page">

        {/* HEADER */}
        <div className="teachers-heading">
          <div>
            <span className="teachers-eyebrow">
              ACADEMIC MANAGEMENT
            </span>
            <h1>Teacher Management</h1>
            <p>
              Manage your faculty, their details and assigned classes.
            </p>
          </div>

          <button className="add-teacher-btn" onClick={openAdd}>
            + Add New Teacher
          </button>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div
            style={{
              padding: '12px 16px',
              marginBottom: '16px',
              borderRadius: '10px',
              background: '#fff0f0',
              color: '#c62828',
              fontSize: '14px',
            }}
          >
            {error}
          </div>
        )}

        {/* STATISTICS */}
        <div className="teacher-stats">

          <div className="teacher-stat-card">
            <span className="stat-icon purple">♙</span>
            <div>
              <p>Total Teachers</p>
              <h2>{teachers.length}</h2>
              <small>Registered faculty members</small>
            </div>
          </div>

          <div className="teacher-stat-card">
            <span className="stat-icon green">✓</span>
            <div>
              <p>Active Teachers</p>
              <h2>{activeCount}</h2>
              <small>Currently working</small>
            </div>
          </div>

          <div className="teacher-stat-card">
            <span className="stat-icon orange">◷</span>
            <div>
              <p>On Leave</p>
              <h2>{leaveCount}</h2>
              <small>Currently unavailable</small>
            </div>
          </div>

          <div className="teacher-stat-card">
            <span className="stat-icon blue">▤</span>
            <div>
              <p>Departments</p>
              <h2>{departments}</h2>
              <small>Academic departments</small>
            </div>
          </div>

        </div>

        {/* FACULTY DIRECTORY */}
        <div className="teacher-directory">

          <div className="directory-heading">
            <div>
              <h2>Faculty Directory</h2>
              <p>Explore and manage your teaching faculty</p>
            </div>

            <span className="teacher-count">
              {filteredTeachers.length} Teachers
            </span>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="teacher-toolbar">

            <input
              type="text"
              placeholder="⌕  Search teacher, ID, email or subject..."
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />

            <select
              value={filter}
              onChange={e => {
                setFilter(e.target.value)
                setCurrentPage(1)
              }}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
            </select>

          </div>

          {/* TEACHER CARDS */}
          <div className="teacher-cards-grid">

            {loading ? (
              <div className="teacher-empty">
                Loading teachers...
              </div>
            ) : currentTeachers.map((teacher, index) => (
              <div
                className="teacher-profile-card"
                key={teacher.id}
                style={{ animationDelay: `${index * 0.07}s` }}
              >

                <div className="teacher-card-top">
                  <span>{teacher.displayId || teacher.id}</span>

                  <button
                    className="teacher-more-btn"
                    onClick={() => openEdit(teacher)}
                    title="Edit teacher"
                  >
                    ⋯
                  </button>
                </div>

                <div className="teacher-card-avatar">
                  {initials(teacher.name)}
                </div>

                <h3>{teacher.name}</h3>
                <p className="teacher-card-subject">
                  {teacher.subject || 'Subject not assigned'}
                </p>
                <p className="teacher-card-department">
                  {teacher.department || 'BCA'}
                </p>

                <span
                  className={`teacher-status ${
                    teacher.status === 'Active' ? 'active' : 'leave'
                  }`}
                >
                  {teacher.status}
                </span>

                <div className="teacher-card-contact">
                  <a href={`tel:${teacher.phone}`} title="Call teacher">
                    ☎
                  </a>
                  <a href={`mailto:${teacher.email}`} title="Email teacher">
                    ✉
                  </a>
                </div>

                <div className="teacher-card-actions">

                  <button
                    onClick={() => {
                      setSelectedTeacher(teacher)
                      setModal('view')
                    }}
                  >
                    View Details
                  </button>

                  <button onClick={() => openEdit(teacher)}>
                    Edit
                  </button>

                  <button
                    className="delete-action"
                    onClick={() => deleteTeacher(teacher.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

            {!loading && filteredTeachers.length === 0 && (
              <div className="teacher-empty">
                No teachers found.
              </div>
            )}

          </div>

          {/* PAGINATION */}
          {!loading && totalPages > 0 && (
            <Pagination
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}

        </div>

        {/* VIEW TEACHER MODAL */}
        {modal === 'view' && selectedTeacher && (
          <div
            className="teacher-modal-overlay"
            onClick={() => setModal('')}
          >
            <div
              className="teacher-modal"
              onClick={e => e.stopPropagation()}
            >

              <button
                className="modal-close"
                onClick={() => setModal('')}
              >
                ×
              </button>

              <div className="teacher-detail-avatar">
                {initials(selectedTeacher.name)}
              </div>

              <h2>{selectedTeacher.name}</h2>
              <p className="teacher-detail-id">
                {selectedTeacher.displayId || selectedTeacher.id}
              </p>

              <div className="teacher-details-grid">
                {[
                  ['Email', selectedTeacher.email],
                  ['Phone', selectedTeacher.phone],
                  ['Subject', selectedTeacher.subject],
                  ['Department', selectedTeacher.department],
                  ['Qualification', selectedTeacher.qualification],
                  ['Experience', `${selectedTeacher.experience || 0} Years`],
                  ['Assigned Classes', `${selectedTeacher.classes || 0} Classes`],
                  ['Joining Date', selectedTeacher.joiningDate],
                  ['Status', selectedTeacher.status],
                ].map(([label, value]) => (
                  <div className="teacher-detail-item" key={label}>
                    <small>{label}</small>
                    <strong>{value || 'Not provided'}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ADD / EDIT MODAL */}
        {(modal === 'add' || modal === 'edit') && (
          <div
            className="teacher-modal-overlay"
            onClick={() => !saving && setModal('')}
          >
            <form
              className="teacher-modal teacher-form-modal"
              onSubmit={handleSubmit}
              onClick={e => e.stopPropagation()}
            >

              <button
                type="button"
                className="modal-close"
                onClick={() => !saving && setModal('')}
              >
                ×
              </button>

              <h2>
                {modal === 'add' ? 'Add New Teacher' : 'Edit Teacher Details'}
              </h2>

              <p>Enter the faculty information below.</p>

              <div className="teacher-form-grid">

                {[
                  ['name', 'Full Name'],
                  ['email', 'Email Address'],
                  ['phone', 'Phone Number'],
                  ['subject', 'Subject'],
                  ['department', 'Department'],
                  ['experience', 'Experience (Years)'],
                  ['qualification', 'Qualification'],
                  ['classes', 'Number of Assigned Classes'],
                  ['joiningDate', 'Joining Date'],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <input
                      required={key !== 'joiningDate'}
                      type={
                        key === 'joiningDate'
                          ? 'date'
                          : key === 'experience' || key === 'classes'
                            ? 'number'
                            : key === 'email'
                              ? 'email'
                              : 'text'
                      }
                      min={
                        key === 'experience' || key === 'classes'
                          ? '0'
                          : undefined
                      }
                      value={form[key]}
                      onChange={e =>
                        setForm({
                          ...form,
                          [key]: e.target.value,
                        })
                      }
                    />
                  </label>
                ))}

                <label>
                  {modal === 'add'
                    ? 'Account Password'
                    : 'New Password (Optional)'}

                  <input
                    type="password"
                    required={modal === 'add'}
                    minLength={8}
                    autoComplete="new-password"
                    placeholder={
                      modal === 'add'
                        ? 'Minimum 8 characters'
                        : 'Leave blank to keep current password'
                    }
                    value={form.password}
                    onChange={e =>
                      setForm({
                        ...form,
                        password: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Status
                  <select
                    value={form.status}
                    onChange={e =>
                      setForm({
                        ...form,
                        status: e.target.value,
                      })
                    }
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </label>

              </div>

              <button
                type="submit"
                className="save-teacher-btn"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : modal === 'add'
                    ? 'Add Teacher'
                    : 'Save Changes'}
              </button>

            </form>
          </div>
        )}

      </div>
    </DashboardLayout>
  )
}

export default Teachers
