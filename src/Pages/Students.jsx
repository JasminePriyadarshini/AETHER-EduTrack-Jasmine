
import { useState, useEffect } from 'react'
import DashboardLayout from './DashboardLayout'
import Pagination from '../components/Pagination'
import './Students.css'

const API_URL = 'http://localhost:5000/api/students'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  semester: 'Semester 1',
  status: 'Active',
  date_of_birth: ''
}

function Students({ role = 'Admin' }) {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [semester, setSemester] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [modalMode, setModalMode] = useState('add')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [currentPage, setCurrentPage] = useState(1)
  const studentsPerPage = 5

  const [formData, setFormData] = useState(emptyForm)

  // FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('edutrackToken')

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Unable to load students')
      }

      setStudents(
        (data.students || []).map(student => ({
          ...student,
          id: String(student.id),
          semester: String(student.semester || 'Semester 1')
            .startsWith('Semester')
            ? String(student.semester)
            : `Semester ${student.semester || 1}`
        }))
      )
    } catch (err) {
      setError(err.message || 'Unable to connect to server')
    }
  }

  // INITIAL FETCH WITHOUT SYNCHRONOUS EFFECT STATE UPDATES
  useEffect(() => {
    let ignore = false

    const loadStudents = async () => {
      try {
        const token = localStorage.getItem('edutrackToken')

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const data = await response.json()

        if (!response.ok || data.success === false) {
          throw new Error(data.message || 'Unable to load students')
        }

        if (!ignore) {
          setStudents(
            (data.students || []).map(student => ({
              ...student,
              id: String(student.id),
              semester: String(student.semester || 'Semester 1')
                .startsWith('Semester')
                ? String(student.semester)
                : `Semester ${student.semester || 1}`
            }))
          )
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

    loadStudents()

    return () => {
      ignore = true
    }
  }, [])

  // SEARCH AND SEMESTER FILTER
  const filteredStudents = students.filter(student => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (student.name || '').toLowerCase().includes(searchText) ||
      (student.email || '').toLowerCase().includes(searchText) ||
      String(student.id || '').toLowerCase().includes(searchText)

    const studentSemester = String(student.semester)
      .replace('Semester ', '')

    const selectedSemester = semester.replace('Semester ', '')

    const matchesSemester =
      semester === 'All' || studentSemester === selectedSemester

    return matchesSearch && matchesSemester
  })

  // PAGINATION
  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  )

  const currentStudents = filteredStudents.slice(
    (currentPage - 1) * studentsPerPage,
    currentPage * studentsPerPage
  )

  // ADD STUDENT
  const handleAdd = () => {
    setFormData({ ...emptyForm })
    setModalMode('add')
    setSelectedStudent(null)
    setError('')
    setShowModal(true)
  }

  // EDIT STUDENT
  const handleEdit = student => {
    setFormData({
      ...emptyForm,
      ...student,
      semester: String(student.semester || 'Semester 1')
        .startsWith('Semester')
        ? String(student.semester)
        : `Semester ${student.semester || 1}`
    })

    setModalMode('edit')
    setSelectedStudent(student)
    setError('')
    setShowModal(true)
  }

  // VIEW STUDENT
  const handleView = student => {
    setSelectedStudent(student)
    setModalMode('view')
    setShowModal(true)
  }

  // INPUT CHANGES
  const handleChange = e => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // ADD / UPDATE STUDENT
  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')

      const token = localStorage.getItem('edutrackToken')
      const isAdding = modalMode === 'add'

      const url = isAdding
        ? API_URL
        : `${API_URL}/${selectedStudent.id}`

      const response = await fetch(url, {
        method: isAdding ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Unable to save student')
      }

      setShowModal(false)
      setFormData({ ...emptyForm })

      await fetchStudents()

      if (isAdding) {
        setCurrentPage(1)

        window.alert(
          `Student created successfully!\n\nTemporary Password: ${data.temporaryPassword || 'Check your backend response'}`
        )
      } else {
        window.alert(data.message || 'Student updated successfully!')
      }

    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  return (
    <DashboardLayout role={role}>
      <div className="students-page">

        {/* PAGE HEADER */}
        <div className="students-header">
          <div>
            <p className="students-subtitle">
              STUDENT MANAGEMENT
            </p>

            <h1>Students</h1>

            <p className="students-description">
              Manage and view all registered students in EduTrack.
            </p>
          </div>

          {role === 'Admin' && (
            <button
              className="add-student-btn"
              onClick={handleAdd}
            >
              + Add Student
            </button>
          )}
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p style={{
            color: '#dc3545',
            marginBottom: '15px'
          }}>
            {error}
          </p>
        )}

        {/* SUMMARY CARDS */}
        <div className="student-summary">

          <div className="student-summary-card">
            <div className="summary-icon purple-icon">♙</div>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>
          </div>

          <div className="student-summary-card">
            <div className="summary-icon green-icon">✓</div>
            <div>
              <p>Active Students</p>
              <h2>
                {students.filter(s => s.status === 'Active').length}
              </h2>
            </div>
          </div>

          <div className="student-summary-card">
            <div className="summary-icon orange-icon">◷</div>
            <div>
              <p>Inactive Students</p>
              <h2>
                {students.filter(s => s.status === 'Inactive').length}
              </h2>
            </div>
          </div>

        </div>

        {/* STUDENT LIST */}
        <div className="student-list-container">

          <div className="student-list-heading">
            <div>
              <h2>All Students</h2>
              <p>View and manage student information</p>
            </div>

            <span className="student-count">
              {filteredStudents.length} Students
            </span>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="student-toolbar">

            <div className="student-search">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search by name, email or ID..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>

            <select
              value={semester}
              onChange={e => {
                setSemester(e.target.value)
                setCurrentPage(1)
              }}
              className="semester-filter"
            >
              <option value="All">All Semesters</option>

              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={`Semester ${num}`}>
                  Semester {num}
                </option>
              ))}
            </select>

          </div>

          {/* STUDENT TABLE */}
          <div className="student-table-wrapper">
            <table className="student-table">

              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>STUDENT ID</th>
                  <th>EMAIL</th>
                  <th>SEMESTER</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="no-students">
                      Loading students...
                    </td>
                  </tr>
                ) : currentStudents.length > 0 ? (
                  currentStudents.map(student => (
                    <tr key={student.id}>

                      <td>
                        <div className="student-name-cell">
                          <div className="student-avatar">
                            {(student.name || '?').charAt(0)}
                          </div>

                          <strong>{student.name}</strong>
                        </div>
                      </td>

                      <td>{student.id}</td>
                      <td>{student.email}</td>

                      <td>
                        <span className="semester-tag">
                          {student.semester}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`status-tag ${
                            student.status === 'Active'
                              ? 'active-status'
                              : 'inactive-status'
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>

                      <td>
                        <div className="student-actions">

                          <button
                            className="view-action"
                            onClick={() => handleView(student)}
                            title="View"
                          >
                            ◉
                          </button>

                          {role === 'Admin' && (
                            <button
                              className="edit-action"
                              onClick={() => handleEdit(student)}
                              title="Edit"
                            >
                              ✎
                            </button>
                          )}

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-students">
                      {error
                        ? 'Unable to load students.'
                        : 'No students found.'}
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          {/* PAGINATION */}
          {!loading && totalPages > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}

        </div>

        {/* ADD / EDIT / VIEW MODAL */}
        {showModal && (
          <div
            className="student-modal-overlay"
            onClick={() => !saving && setShowModal(false)}
          >

            <div
              className="student-modal"
              onClick={e => e.stopPropagation()}
            >

              <div className="student-modal-header">
                <div>
                  <h2>
                    {modalMode === 'add'
                      ? 'Add New Student'
                      : modalMode === 'edit'
                        ? 'Edit Student'
                        : 'Student Details'}
                  </h2>

                  <p>Student information</p>
                </div>

                <button
                  className="modal-close"
                  onClick={() => !saving && setShowModal(false)}
                  disabled={saving}
                >
                  ×
                </button>
              </div>

              {modalMode === 'view' ? (
                <div className="student-details">

                  <p>
                    <strong>Name:</strong> {selectedStudent.name}
                  </p>

                  <p>
                    <strong>Student ID:</strong> {selectedStudent.id}
                  </p>

                  <p>
                    <strong>Email:</strong> {selectedStudent.email}
                  </p>

                  <p>
                    <strong>Phone:</strong>{' '}
                    {selectedStudent.phone || 'Not provided'}
                  </p>

                  <p>
                    <strong>Semester:</strong> {selectedStudent.semester}
                  </p>

                  <p>
                    <strong>Department:</strong>{' '}
                    {selectedStudent.department || 'BCA'}
                  </p>

                  <p>
                    <strong>Roll Number:</strong>{' '}
                    {selectedStudent.rollNumber || 'Not available'}
                  </p>

                  <p>
                    <strong>Status:</strong> {selectedStudent.status}
                  </p>

                  <button
                    className="modal-submit"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>

                </div>
              ) : (
                <form onSubmit={handleSubmit}>

                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                  {modalMode === 'add' && (
                    <>
                      <label>Date of Birth (Optional)</label>
                      <input
                        type="date"
                        name="date_of_birth"
                        value={formData.date_of_birth}
                        onChange={handleChange}
                      />
                    </>
                  )}

                  <label>Semester</label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={`Semester ${num}`}>
                        Semester {num}
                      </option>
                    ))}
                  </select>

                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>

                  <button
                    type="submit"
                    className="modal-submit"
                    disabled={saving}
                  >
                    {saving
                      ? 'Saving...'
                      : modalMode === 'add'
                        ? 'Add Student'
                        : 'Save Changes'}
                  </button>

                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  )
}

export default Students
