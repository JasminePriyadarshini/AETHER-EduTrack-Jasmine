
import { useState, useEffect } from 'react'
import DashboardLayout from './DashboardLayout'
import Pagination from '../components/Pagination'
import './Courses.css'

const API_URL = 'http://localhost:5000/api/courses'

const emptyForm = {
  name: '',
  code: '',
  teacher: '',
  credits: 3,
}

function Courses() {
  const [courses, setCourses] = useState([])
  const [semester, setSemester] = useState(1)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [modal, setModal] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const coursesPerPage = 5

  // FETCH COURSES FROM DATABASE
  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem('edutrackToken')

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to fetch courses')
      }

      setCourses(
        (data.courses || []).map(course => ({
          ...course,
          semester: Number(course.semester),
          credits: Number(course.credits) || 0,
        }))
      )
    } catch (error) {
      console.error('Fetch Courses Error:', error)
      alert(error.message)
    }
  }

  // INITIAL FETCH
  useEffect(() => {
    let ignore = false

    const loadCourses = async () => {
      try {
        const token = localStorage.getItem('edutrackToken')

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to fetch courses')
        }

        if (!ignore) {
          setCourses(
            (data.courses || []).map(course => ({
              ...course,
              semester: Number(course.semester),
              credits: Number(course.credits) || 0,
            }))
          )
        }
      } catch (error) {
        if (!ignore) {
          console.error('Fetch Courses Error:', error)
          alert(error.message)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadCourses()

    return () => {
      ignore = true
    }
  }, [])

  // FILTER COURSES
  const semesterCourses = courses.filter(course =>
    Number(course.semester) === semester &&
    `${course.name || ''} ${course.code || ''} ${course.teacher || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  // PAGINATION
  const totalPages = Math.ceil(
    semesterCourses.length / coursesPerPage
  )

  const currentCourses = semesterCourses.slice(
    (currentPage - 1) * coursesPerPage,
    currentPage * coursesPerPage
  )

  // ADD SUBJECT
  const openAdd = () => {
    setForm({ ...emptyForm })
    setSelectedSubject(null)
    setModal('add')
  }

  // EDIT SUBJECT
  const openEdit = course => {
    setSelectedSubject(course)
    setSemester(Number(course.semester))

    setForm({
      name: course.name || '',
      code: course.code || '',
      teacher: course.teacher || '',
      credits: course.credits || 3,
    })

    setModal('edit')
  }

  // ADD / UPDATE API
  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setSaving(true)

      const token = localStorage.getItem('edutrackToken')

      const courseData = {
        name: form.name.trim(),
        code: form.code.trim(),
        teacher: form.teacher.trim(),
        credits: Number(form.credits),
        semester: Number(semester),
      }

      const isEditing = modal === 'edit'

      const url = isEditing
        ? `${API_URL}/${selectedSubject.id}`
        : API_URL

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(courseData),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save course')
      }

      alert(data.message)

      setModal('')
      setSelectedSubject(null)
      setForm({ ...emptyForm })
      setCurrentPage(1)

      await fetchCourses()
    } catch (error) {
      console.error('Save Course Error:', error)
      alert(error.message)
    } finally {
      setSaving(false)
    }
  }

  // DELETE SUBJECT
  const deleteSubject = async id => {
    if (!window.confirm('Delete this subject?')) return

    try {
      const token = localStorage.getItem('edutrackToken')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to delete course')
      }

      alert(data.message)

      setSelectedSubject(null)
      setCurrentPage(1)

      await fetchCourses()
    } catch (error) {
      console.error('Delete Course Error:', error)
      alert(error.message)
    }
  }

  return (
    <DashboardLayout role="Admin">
      <div className="courses-page">

        {/* HEADER */}
        <div className="courses-header">
          <div>
            <span className="courses-eyebrow">
              ACADEMIC MANAGEMENT
            </span>
            <h1>Courses & Curriculum</h1>
            <p>
              Explore and manage semester-wise academic subjects.
            </p>
          </div>

          <button
            className="course-add-btn"
            onClick={openAdd}
          >
            + Add Subject
          </button>
        </div>

        {/* OVERVIEW STATS */}
        <div className="course-overview-stats">

          <div className="course-overview-card">
            <span>▤</span>
            <p>Total Subjects</p>
            <h2>{courses.length}</h2>
          </div>

          <div className="course-overview-card">
            <span>▦</span>
            <p>Semesters</p>
            <h2>6</h2>
          </div>

          <div className="course-overview-card">
            <span>♙</span>
            <p>Faculty Assigned</p>
            <h2>
              {new Set(
                courses.map(c => c.teacher).filter(Boolean)
              ).size}
            </h2>
          </div>

          <div className="course-overview-card">
            <span>✓</span>
            <p>Active Subjects</p>
            <h2>{courses.length}</h2>
          </div>

        </div>

        {/* SEMESTERS */}
        <div className="semester-section">

          <div className="semester-heading">
            <div>
              <h2>Explore Semesters</h2>
              <p>Select a semester to view its subjects.</p>
            </div>

            <span className="semester-count">
              6 Semesters
            </span>
          </div>

          <div className="semester-selector">

            {[1, 2, 3, 4, 5, 6].map(number => (
              <button
                key={number}
                className={
                  semester === number ? 'semester-active' : ''
                }
                onClick={() => {
                  setSemester(number)
                  setSearch('')
                  setCurrentPage(1)
                  setSelectedSubject(null)
                }}
              >
                <span>0{number}</span>
                <strong>Semester {number}</strong>
                <small>
                  {
                    courses.filter(
                      c => Number(c.semester) === number
                    ).length
                  } Subjects
                </small>
              </button>
            ))}

          </div>
        </div>

        {/* SUBJECT LIST */}
        <div className="semester-subjects">

          <div className="subjects-heading">
            <div>
              <span className="courses-eyebrow">
                BCA CURRICULUM
              </span>

              <h2>Semester {semester} Subjects</h2>

              <p>
                {semesterCourses.length} subjects available in this semester
              </p>
            </div>

            <input
              type="text"
              placeholder="Search subjects..."
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

          <div className="subject-list">

            {loading ? (
              <div className="course-empty">
                Loading courses...
              </div>
            ) : (
              <>
                {currentCourses.map((course, index) => (
                  <div
                    className="subject-row"
                    key={course.id}
                  >

                    <div className="subject-number">
                      {String(
                        (currentPage - 1) * coursesPerPage + index + 1
                      ).padStart(2, '0')}
                    </div>

                    <div className="subject-main-info">
                      <h3>{course.name}</h3>
                      <p>
                        {course.code} · {course.credits} Credits
                      </p>
                    </div>

                    <div className="subject-teacher">
                      <small>Assigned Faculty</small>
                      <strong>{course.teacher || 'Not assigned'}</strong>
                    </div>

                    <div className="subject-students">
                      <small>Students</small>
                      <strong>{course.students ?? 0}</strong>
                    </div>

                    <button
                      className="subject-view-btn"
                      onClick={() => setSelectedSubject(course)}
                    >
                      View <span>→</span>
                    </button>

                  </div>
                ))}

                {semesterCourses.length === 0 && (
                  <div className="course-empty">
                    No subjects found in this semester.
                  </div>
                )}
              </>
            )}

          </div>

          {!loading && totalPages > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}

        </div>

        {/* VIEW SUBJECT MODAL */}
        {selectedSubject && (
          <div
            className="course-modal-overlay"
            onClick={() => setSelectedSubject(null)}
          >
            <div
              className="course-detail-modal"
              onClick={e => e.stopPropagation()}
            >

              <button
                className="course-modal-close"
                onClick={() => setSelectedSubject(null)}
              >
                ×
              </button>

              <span className="courses-eyebrow">
                SUBJECT DETAILS
              </span>

              <h2>{selectedSubject.name}</h2>
              <p>{selectedSubject.code}</p>

              <div className="course-detail-grid">

                <div>
                  <small>Semester</small>
                  <strong>{selectedSubject.semester}</strong>
                </div>

                <div>
                  <small>Credits</small>
                  <strong>{selectedSubject.credits}</strong>
                </div>

                <div>
                  <small>Faculty</small>
                  <strong>
                    {selectedSubject.teacher || 'Not assigned'}
                  </strong>
                </div>

                <div>
                  <small>Enrolled Students</small>
                  <strong>{selectedSubject.students ?? 0}</strong>
                </div>

              </div>

              <div className="course-modal-actions">

                <button
                  onClick={() => openEdit(selectedSubject)}
                >
                  Edit Subject
                </button>

                <button
                  className="course-delete-btn"
                  onClick={() => deleteSubject(selectedSubject.id)}
                >
                  Delete Subject
                </button>

              </div>
            </div>
          </div>
        )}

        {/* ADD / EDIT MODAL */}
        {(modal === 'add' || modal === 'edit') && (
          <div
            className="course-modal-overlay"
            onClick={() => !saving && setModal('')}
          >
            <form
              className="course-detail-modal course-form-modal"
              onSubmit={handleSubmit}
              onClick={e => e.stopPropagation()}
            >

              <button
                type="button"
                className="course-modal-close"
                onClick={() => !saving && setModal('')}
              >
                ×
              </button>

              <h2>
                {modal === 'add' ? 'Add New Subject' : 'Edit Subject'}
              </h2>

              <p>Semester {semester}</p>

              <label>
                Subject Name
                <input
                  required
                  value={form.name}
                  onChange={e =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </label>

              <label>
                Subject Code
                <input
                  required
                  value={form.code}
                  onChange={e =>
                    setForm({ ...form, code: e.target.value })
                  }
                />
              </label>

              <label>
                Assigned Faculty
                <input
                  required
                  value={form.teacher}
                  onChange={e =>
                    setForm({ ...form, teacher: e.target.value })
                  }
                />
              </label>

              <label>
                Credits
                <input
                  type="number"
                  min="1"
                  required
                  value={form.credits}
                  onChange={e =>
                    setForm({ ...form, credits: e.target.value })
                  }
                />
              </label>

              <button
                type="submit"
                className="course-save-btn"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : modal === 'add'
                    ? 'Add Subject'
                    : 'Save Changes'}
              </button>

            </form>
          </div>
        )}

      </div>
    </DashboardLayout>
  )
}

export default Courses
