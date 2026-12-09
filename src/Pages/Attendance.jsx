
import { useState } from 'react'
import DashboardLayout from './DashboardLayout'
import './Attendance.css'

const initialStudents = [
  { id: 'ET001', name: 'Jasmine Priyadarshini', semester: 1, status: 'Present' },
  { id: 'ET002', name: 'Simran', semester: 1, status: 'Present' },
  { id: 'ET003', name: 'Ipsita', semester: 1, status: 'Absent' },
  { id: 'ET004', name: 'Eva', semester: 1, status: 'Late' },
  { id: 'ET005', name: 'Jayanti', semester: 1, status: 'Present' },
  { id: 'ET006', name: 'Santosh', semester: 2, status: 'Present' },
  { id: 'ET007', name: 'Tuddy', semester: 2, status: 'Absent' },
  { id: 'ET008', name: 'Titun', semester: 2, status: 'Present' },
  { id: 'ET009', name: 'Kukii', semester: 2, status: 'Late' },
  { id: 'ET010', name: 'Cherry', semester: 2, status: 'Present' },
  { id: 'ET011', name: 'Aloo', semester: 3, status: 'Present' },
  { id: 'ET012', name: 'Sneha', semester: 3, status: 'Absent' },
  { id: 'ET013', name: 'Sudha', semester: 3, status: 'Present' },
  { id: 'ET014', name: 'Unkit', semester: 3, status: 'Present' },
  { id: 'ET015', name: 'Meoww', semester: 3, status: 'Late' },
  { id: 'ET016', name: 'Bilei', semester: 4, status: 'Present' },
  { id: 'ET017', name: 'Jas', semester: 4, status: 'Absent' },
  { id: 'ET018', name: 'Ananya', semester: 4, status: 'Present' },
  { id: 'ET019', name: 'Riya', semester: 5, status: 'Present' },
  { id: 'ET020', name: 'Neha', semester: 6, status: 'Late' },
]

function Attendance({ role = 'Admin' }) {
  const [students, setStudents] = useState(initialStudents)
  const [semester, setSemester] = useState('All')
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  )

  const studentsPerPage = 5

  // Search and semester filtering
  const filteredStudents = students.filter(student => {
    const matchesSemester =
      semester === 'All' || student.semester === Number(semester)

    const matchesSearch =
      `${student.name} ${student.id}`
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesSemester && matchesSearch
  })

  // Pagination
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage)
  const safePage = Math.min(currentPage, Math.max(totalPages, 1))
  const startIndex = (safePage - 1) * studentsPerPage

  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  )

  // Attendance statistics
  const present = filteredStudents.filter(
    student => student.status === 'Present'
  ).length

  const absent = filteredStudents.filter(
    student => student.status === 'Absent'
  ).length

  const late = filteredStudents.filter(
    student => student.status === 'Late'
  ).length

  const percentage = filteredStudents.length
    ? Math.round((present / filteredStudents.length) * 100)
    : 0

  // Update attendance status
  const updateStatus = (id, status) => {
    setStudents(previousStudents =>
      previousStudents.map(student =>
        student.id === id
          ? { ...student, status }
          : student
      )
    )
  }

  // Reset pagination when filters change
  const handleSemesterChange = event => {
    setSemester(event.target.value)
    setCurrentPage(1)
  }

  const handleSearch = event => {
    setSearch(event.target.value)
    setCurrentPage(1)
  }

  return (
    <DashboardLayout role={role}>
      <div className="attendance-page">

        {/* PAGE HEADER */}
        <div className="attendance-header">
          <div className="attendance-heading">
            <span className="attendance-eyebrow">
              ACADEMIC MANAGEMENT
            </span>

            <h1>Attendance Management</h1>

            <p>
              Track, manage and monitor student attendance.
            </p>
          </div>

          <div className="attendance-date">
            <label htmlFor="attendance-date">
              Select Date
            </label>

            <input
              id="attendance-date"
              type="date"
              value={date}
              onChange={event => setDate(event.target.value)}
            />
          </div>
        </div>

        {/* STATISTICS */}
        <div className="attendance-stats">

          <div className="attendance-stat-card total-card">
            <div className="stat-icon">♙</div>
            <p>Total Students</p>
            <h2>{filteredStudents.length}</h2>
            <span>Enrolled students</span>
          </div>

          <div className="attendance-stat-card present-card">
            <div className="stat-icon">✓</div>
            <p>Present</p>
            <h2>{present}</h2>
            <span>Students present</span>
          </div>

          <div className="attendance-stat-card absent-card">
            <div className="stat-icon">×</div>
            <p>Absent</p>
            <h2>{absent}</h2>
            <span>Students absent</span>
          </div>

          <div className="attendance-stat-card late-card">
            <div className="stat-icon">◷</div>
            <p>Late</p>
            <h2>{late}</h2>
            <span>Students arrived late</span>
          </div>

        </div>

        {/* DAILY OVERVIEW */}
        <div className="attendance-overview">

          <div className="overview-content">
            <span className="attendance-eyebrow">
              DAILY OVERVIEW
            </span>

            <h2>Attendance Summary</h2>

            <p>
              Current attendance rate for selected students.
            </p>
          </div>

          <div className="attendance-progress">
            <strong>{percentage}%</strong>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <span>Present attendance rate</span>
          </div>

        </div>

        {/* STUDENT ATTENDANCE */}
        <div className="attendance-records">

          <div className="attendance-record-header">

            <div>
              <span className="attendance-eyebrow">
                ATTENDANCE RECORDS
              </span>

              <h2>Student Attendance</h2>

              <p>
                Manage daily student attendance records.
              </p>
            </div>

            <div className="attendance-filters">

              <select
                value={semester}
                onChange={handleSemesterChange}
                aria-label="Filter by semester"
              >
                <option value="All">All Semesters</option>

                {[1, 2, 3, 4, 5, 6].map(sem => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Search student..."
                value={search}
                onChange={handleSearch}
              />

            </div>
          </div>

          {/* TABLE */}
          <div className="attendance-table-wrap">

            <table className="attendance-table">

              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Semester</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>

                {paginatedStudents.map(student => (
                  <tr key={student.id}>

                    <td className="attendance-id">
                      {student.id}
                    </td>

                    <td className="attendance-student-name">
                      {student.name}
                    </td>

                    <td>
                      <span className="semester-label">
                        Semester {student.semester}
                      </span>
                    </td>

                    <td>
                      <select
                        className={`status-select ${student.status.toLowerCase()}`}
                        value={student.status}
                        onChange={event =>
                          updateStatus(student.id, event.target.value)
                        }
                        aria-label={`Attendance status for ${student.name}`}
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                      </select>
                    </td>

                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="4" className="attendance-empty">
                      No students found. Try another search.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* PAGINATION FOOTER */}
          <div className="attendance-footer">

            <span className="attendance-count">
              Showing {filteredStudents.length === 0 ? 0 : startIndex + 1}
              –
              {Math.min(startIndex + studentsPerPage, filteredStudents.length)}
              {' '}of {filteredStudents.length} students
            </span>

            <div className="attendance-pagination">

              <button
                onClick={() => setCurrentPage(safePage - 1)}
                disabled={safePage === 1}
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  className={
                    safePage === index + 1 ? 'active-page' : ''
                  }
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(safePage + 1)}
                disabled={safePage === totalPages || totalPages === 0}
              >
                Next
              </button>

            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  )
}

export default Attendance
