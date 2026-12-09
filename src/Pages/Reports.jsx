
import { useMemo, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import Pagination from '../components/Pagination'
import './Reports.css'

const reportData = [
  { id: 1, name: 'Jasmine Priyadarshini', roll: 'ET001', semester: 1, attendance: 96, marks: 92, grade: 'A+' },
  { id: 2, name: 'Simran', roll: 'ET002', semester: 1, attendance: 91, marks: 88, grade: 'A' },
  { id: 3, name: 'Ipsita', roll: 'ET003', semester: 2, attendance: 89, marks: 85, grade: 'A' },
  { id: 4, name: 'Eva', roll: 'ET004', semester: 2, attendance: 94, marks: 91, grade: 'A+' },
  { id: 5, name: 'Jayanti', roll: 'ET005', semester: 3, attendance: 87, marks: 82, grade: 'B+' },
  { id: 6, name: 'Santosh', roll: 'ET006', semester: 3, attendance: 92, marks: 86, grade: 'A' },
  { id: 7, name: 'Tuddy', roll: 'ET007', semester: 1, attendance: 78, marks: 72, grade: 'B' },
  { id: 8, name: 'Titun', roll: 'ET008', semester: 2, attendance: 83, marks: 79, grade: 'B+' },
  { id: 9, name: 'Kukii', roll: 'ET009', semester: 4, attendance: 97, marks: 95, grade: 'A+' },
  { id: 10, name: 'Cherry', roll: 'ET010', semester: 4, attendance: 90, marks: 87, grade: 'A' },
  { id: 11, name: 'Aloo', roll: 'ET011', semester: 5, attendance: 85, marks: 80, grade: 'B+' },
  { id: 12, name: 'Sneha', roll: 'ET012', semester: 5, attendance: 93, marks: 89, grade: 'A' },
  { id: 13, name: 'Sudha', roll: 'ET013', semester: 6, attendance: 88, marks: 84, grade: 'B+' },
  { id: 14, name: 'Unkit', roll: 'ET014', semester: 6, attendance: 95, marks: 93, grade: 'A+' },
  { id: 15, name: 'Meoww', roll: 'ET015', semester: 3, attendance: 81, marks: 76, grade: 'B' },
  { id: 16, name: 'Bilei', roll: 'ET016', semester: 4, attendance: 86, marks: 83, grade: 'B+' },
  { id: 17, name: 'Jas', roll: 'ET017', semester: 5, attendance: 98, marks: 96, grade: 'A+' },
  { id: 18, name: 'Jasmine', roll: 'ET018', semester: 2, attendance: 90, marks: 88, grade: 'A' },
  { id: 19, name: 'Simran', roll: 'ET019', semester: 6, attendance: 76, marks: 70, grade: 'B' },
  { id: 20, name: 'Ipsita', roll: 'ET020', semester: 1, attendance: 84, marks: 81, grade: 'B+' },
]

const performanceData = [
  { month: 'Jan', value: 58 },
  { month: 'Feb', value: 68 },
  { month: 'Mar', value: 62 },
  { month: 'Apr', value: 78 },
  { month: 'May', value: 72 },
  { month: 'Jun', value: 88 },
]

function Reports() {
  const [search, setSearch] = useState('')
  const [semester, setSemester] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const reportsPerPage = 5

  const filteredReports = useMemo(() => {
    return reportData.filter(student => {
      const matchesSearch =
        `${student.name} ${student.roll}`.toLowerCase().includes(search.toLowerCase())

      const matchesSemester =
        semester === 'All' || student.semester === Number(semester)

      return matchesSearch && matchesSemester
    })
  }, [search, semester])

  const totalPages = Math.ceil(filteredReports.length / reportsPerPage)

  const currentReports = filteredReports.slice(
    (currentPage - 1) * reportsPerPage,
    currentPage * reportsPerPage
  )

  const averageMarks = Math.round(
    reportData.reduce((sum, student) => sum + student.marks, 0) / reportData.length
  )

  const averageAttendance = Math.round(
    reportData.reduce((sum, student) => sum + student.attendance, 0) / reportData.length
  )

  const gradeCounts = [
    {
      grade: 'A+',
      label: 'Outstanding',
      count: reportData.filter(s => s.grade === 'A+').length,
      color: 'grade-purple',
    },
    {
      grade: 'A',
      label: 'Excellent',
      count: reportData.filter(s => s.grade === 'A').length,
      color: 'grade-pink',
    },
    {
      grade: 'B+',
      label: 'Very Good',
      count: reportData.filter(s => s.grade === 'B+').length,
      color: 'grade-blue',
    },
    {
      grade: 'B',
      label: 'Good',
      count: reportData.filter(s => s.grade === 'B').length,
      color: 'grade-orange',
    },
  ]

  const handleExport = () => {
    const headers = ['Name', 'Roll Number', 'Semester', 'Attendance', 'Marks', 'Grade']

    const rows = filteredReports.map(student => [
      student.name,
      student.roll,
      student.semester,
      student.attendance + '%',
      student.marks + '%',
      student.grade,
    ])

    const csvContent = [headers, ...rows]
      .map(row => row.map(value => `"${value}"`).join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'EduTrack-Student-Reports.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <DashboardLayout role="Admin">
      <div className="reports-page">

        {/* HEADER */}
        <div className="reports-header">
          <div>
            <span className="reports-eyebrow">ANALYTICS & INSIGHTS</span>
            <h1>Reports & Analytics</h1>
            <p>Track academic progress and explore institutional performance.</p>
          </div>

          <button className="reports-export-btn" onClick={handleExport}>
            ↓ Export Report
          </button>
        </div>

        {/* STAT CARDS */}
        <div className="reports-stats-grid">

          <div className="reports-stat-card stat-purple">
            <div className="reports-stat-top">
              <span>Total Students</span>
              <span className="reports-stat-icon">♙</span>
            </div>
            <h2>{reportData.length}</h2>
            <small>Registered student records</small>
          </div>

          <div className="reports-stat-card stat-pink">
            <div className="reports-stat-top">
              <span>Attendance Rate</span>
              <span className="reports-stat-icon">◷</span>
            </div>
            <h2>{averageAttendance}%</h2>
            <small>Average student attendance</small>
          </div>

          <div className="reports-stat-card stat-blue">
            <div className="reports-stat-top">
              <span>Average Marks</span>
              <span className="reports-stat-icon">▤</span>
            </div>
            <h2>{averageMarks}%</h2>
            <small>Overall academic average</small>
          </div>

          <div className="reports-stat-card stat-orange">
            <div className="reports-stat-top">
              <span>Top Performers</span>
              <span className="reports-stat-icon">✦</span>
            </div>
            <h2>{reportData.filter(s => s.grade === 'A+').length}</h2>
            <small>Students with A+ grade</small>
          </div>

        </div>

        {/* ANALYTICS */}
        <div className="reports-analytics-grid">

          {/* ACADEMIC PERFORMANCE */}
          <div className="reports-panel performance-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Academic Performance</h2>
                <p>Monthly performance overview</p>
              </div>
              <span className="reports-chart-tag">2026</span>
            </div>

            <div className="performance-chart">
              <div className="chart-y-labels">
                <span>100%</span>
                <span>75%</span>
                <span>50%</span>
                <span>25%</span>
                <span>0%</span>
              </div>

              <div className="chart-bars">
                {performanceData.map(item => (
                  <div className="chart-bar-group" key={item.month}>
                    <div className="chart-bar-track">
                      <div
                        className="chart-bar"
                        style={{ height: `${item.value}%` }}
                        title={`${item.value}%`}
                      />
                    </div>
                    <span>{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* GRADE DISTRIBUTION */}
          <div className="reports-panel grade-panel">
            <div className="reports-panel-heading">
              <div>
                <h2>Grade Distribution</h2>
                <p>Student grade breakdown</p>
              </div>
            </div>

            <div className="grade-content">

              {/* DONUT CHART */}
              <div className="grade-donut">
                <div className="grade-donut-center">
                  <strong>{reportData.length}</strong>
                  <small>Total Students</small>
                </div>
              </div>

              {/* GRADE DETAILS */}
              <div className="grade-legend">
                {gradeCounts.map(item => {
                  const percentage = Math.round(
                    (item.count / reportData.length) * 100
                  )

                  return (
                    <div className="grade-legend-item" key={item.grade}>

                      <div className="grade-detail-top">
                        <div className="grade-detail-label">
                          <span className={`grade-dot ${item.color}`} />

                          <div>
                            <strong>{item.grade} Grade</strong>
                            <small>{item.label}</small>
                          </div>
                        </div>

                        <div className="grade-detail-count">
                          <strong>{item.count}</strong>
                          <span>{percentage}%</span>
                        </div>
                      </div>

                      <div className="grade-progress">
                        <div
                          className={`grade-progress-fill ${item.color}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                    </div>
                  )
                })}
              </div>

            </div>
          </div>

        </div>

        {/* SEMESTER OVERVIEW */}
        <div className="reports-panel attendance-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Semester Overview</h2>
              <p>Average attendance across semesters</p>
            </div>
          </div>

          <div className="semester-report-bars">
            {[1, 2, 3, 4, 5, 6].map(sem => {
              const students = reportData.filter(s => s.semester === sem)

              const average = Math.round(
                students.reduce((sum, s) => sum + s.attendance, 0) / students.length
              )

              return (
                <div className="semester-report-item" key={sem}>
                  <div className="semester-report-info">
                    <strong>Semester {sem}</strong>
                    <span>{average}%</span>
                  </div>

                  <div className="semester-report-track">
                    <div style={{ width: `${average}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* STUDENT PERFORMANCE REPORT */}
        <div className="reports-panel recent-reports-panel">

          <div className="reports-table-heading">
            <div>
              <h2>Student Performance Report</h2>
              <p>Detailed academic records and results</p>
            </div>

            <button className="reports-download-btn" onClick={handleExport}>
              ↓ Download CSV
            </button>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="reports-filters">
            <input
              type="text"
              placeholder="Search student or roll number..."
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />

            <select
              value={semester}
              onChange={e => {
                setSemester(e.target.value)
                setCurrentPage(1)
              }}
            >
              <option value="All">All Semesters</option>

              {[1, 2, 3, 4, 5, 6].map(sem => (
                <option value={sem} key={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>

          {/* TABLE */}
          <div className="reports-table-wrapper">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>ROLL NO.</th>
                  <th>SEMESTER</th>
                  <th>ATTENDANCE</th>
                  <th>MARKS</th>
                  <th>GRADE</th>
                </tr>
              </thead>

              <tbody>
                {currentReports.map(student => (
                  <tr key={student.id}>
                    <td>
                      <strong>{student.name}</strong>
                    </td>

                    <td>{student.roll}</td>

                    <td>Semester {student.semester}</td>

                    <td>
                      <span className="report-percentage">
                        {student.attendance}%
                      </span>
                    </td>

                    <td>{student.marks}%</td>

                    <td>
                      <span className={`report-grade grade-${student.grade.replace('+', 'plus')}`}>
                        {student.grade}
                      </span>
                    </td>
                  </tr>
                ))}

                {currentReports.length === 0 && (
                  <tr>
                    <td colSpan="6" className="reports-empty">
                      No student records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="reports-pagination">
            <span>
              Showing {filteredReports.length === 0 ? 0 : (currentPage - 1) * reportsPerPage + 1}
              {' - '}
              {Math.min(currentPage * reportsPerPage, filteredReports.length)}
              {' of '}{filteredReports.length} records
            </span>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>

        </div>

      </div>
    </DashboardLayout>
  )
}

export default Reports
