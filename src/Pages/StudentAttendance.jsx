
import { useMemo, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import Pagination from '../components/Pagination'
import './StudentAttendance.css'

const attendanceData = [
  { id: 1, date: '08 Dec 2026', day: 'Tuesday', subject: 'Java Programming', code: 'BCA301', time: '09:00 AM', status: 'Present' },
  { id: 2, date: '07 Dec 2026', day: 'Monday', subject: 'Data Structures', code: 'BCA302', time: '10:00 AM', status: 'Present' },
  { id: 3, date: '05 Dec 2026', day: 'Saturday', subject: 'Web Technology', code: 'BCA303', time: '11:00 AM', status: 'Absent' },
  { id: 4, date: '04 Dec 2026', day: 'Friday', subject: 'Mathematics', code: 'BCA304', time: '09:00 AM', status: 'Present' },
  { id: 5, date: '03 Dec 2026', day: 'Thursday', subject: 'Operating Systems', code: 'BCA305', time: '12:00 PM', status: 'Late' },
  { id: 6, date: '02 Dec 2026', day: 'Wednesday', subject: 'Java Programming', code: 'BCA301', time: '09:00 AM', status: 'Present' },
  { id: 7, date: '01 Dec 2026', day: 'Tuesday', subject: 'Data Structures', code: 'BCA302', time: '10:00 AM', status: 'Present' },
  { id: 8, date: '30 Nov 2026', day: 'Monday', subject: 'Web Technology', code: 'BCA303', time: '11:00 AM', status: 'Present' },
  { id: 9, date: '28 Nov 2026', day: 'Saturday', subject: 'Mathematics', code: 'BCA304', time: '09:00 AM', status: 'Absent' },
  { id: 10, date: '27 Nov 2026', day: 'Friday', subject: 'Operating Systems', code: 'BCA305', time: '12:00 PM', status: 'Present' },
  { id: 11, date: '26 Nov 2026', day: 'Thursday', subject: 'Java Programming', code: 'BCA301', time: '09:00 AM', status: 'Present' },
  { id: 12, date: '25 Nov 2026', day: 'Wednesday', subject: 'Data Structures', code: 'BCA302', time: '10:00 AM', status: 'Late' },
  { id: 13, date: '24 Nov 2026', day: 'Tuesday', subject: 'Web Technology', code: 'BCA303', time: '11:00 AM', status: 'Present' },
  { id: 14, date: '23 Nov 2026', day: 'Monday', subject: 'Mathematics', code: 'BCA304', time: '09:00 AM', status: 'Present' },
  { id: 15, date: '21 Nov 2026', day: 'Saturday', subject: 'Operating Systems', code: 'BCA305', time: '12:00 PM', status: 'Absent' },
  { id: 16, date: '20 Nov 2026', day: 'Friday', subject: 'Java Programming', code: 'BCA301', time: '09:00 AM', status: 'Present' },
  { id: 17, date: '19 Nov 2026', day: 'Thursday', subject: 'Data Structures', code: 'BCA302', time: '10:00 AM', status: 'Present' },
  { id: 18, date: '18 Nov 2026', day: 'Wednesday', subject: 'Web Technology', code: 'BCA303', time: '11:00 AM', status: 'Present' },
  { id: 19, date: '17 Nov 2026', day: 'Tuesday', subject: 'Mathematics', code: 'BCA304', time: '09:00 AM', status: 'Late' },
  { id: 20, date: '16 Nov 2026', day: 'Monday', subject: 'Operating Systems', code: 'BCA305', time: '12:00 PM', status: 'Present' }
]

const subjects = [
  { name: 'Java Programming', code: 'BCA301', percentage: 95, present: 19, total: 20 },
  { name: 'Data Structures', code: 'BCA302', percentage: 90, present: 18, total: 20 },
  { name: 'Web Technology', code: 'BCA303', percentage: 85, present: 17, total: 20 },
  { name: 'Mathematics', code: 'BCA304', percentage: 80, present: 16, total: 20 },
  { name: 'Operating Systems', code: 'BCA305', percentage: 90, present: 18, total: 20 }
]

function StudentAttendance() {
  const [filter, setFilter] = useState('All')
  const [subject, setSubject] = useState('All Subjects')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredRecords = useMemo(() => {
    return attendanceData.filter(record => {
      const statusMatch = filter === 'All' || record.status === filter
      const subjectMatch = subject === 'All Subjects' || record.subject === subject
      return statusMatch && subjectMatch
    })
  }, [filter, subject])

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / 5))
  const pageRecords = filteredRecords.slice((currentPage - 1) * 5, currentPage * 5)

  const presentCount = attendanceData.filter(item => item.status === 'Present').length
  const absentCount = attendanceData.filter(item => item.status === 'Absent').length
  const lateCount = attendanceData.filter(item => item.status === 'Late').length
  const percentage = Math.round(((presentCount + lateCount) / attendanceData.length) * 100)

  const changeFilter = value => {
    setFilter(value)
    setCurrentPage(1)
  }

  const changeSubject = value => {
    setSubject(value)
    setCurrentPage(1)
  }

  return (
    <DashboardLayout role="Student">
      <div className="student-attendance">

        <div className="sa-header">
          <div>
            <span className="sa-eyebrow">MY ACADEMICS / ATTENDANCE</span>
            <h1>Attendance <span>Tracker.</span></h1>
            <p>Every class counts. Keep track of your learning journey.</p>
          </div>
          <div className="sa-header-date">
            <span>ACADEMIC SESSION</span>
            <strong>2026 – 2027</strong>
          </div>
        </div>

        <div className="sa-hero">
          <div className="sa-hero-content">
            <span>YOUR ATTENDANCE SCORE</span>
            <h2>{percentage}<small>%</small></h2>
            <p>
              {percentage >= 75
                ? 'You are maintaining the required attendance!'
                : 'Your attendance needs some attention.'}
            </p>
            <div className="sa-progress">
              <div style={{ width: `${percentage}%` }} />
            </div>
            <small>{presentCount + lateCount} out of {attendanceData.length} classes attended</small>
          </div>
          <div className="sa-hero-decoration">
            <div className="sa-circle">
              <span>✦</span>
              <strong>{percentage}%</strong>
              <small>OVERALL</small>
            </div>
          </div>
        </div>

        <div className="sa-stats">
          <div className="sa-stat-card">
            <div className="sa-stat-icon present-icon">✓</div>
            <div><span>PRESENT</span><h3>{presentCount}</h3><p>Classes attended</p></div>
          </div>
          <div className="sa-stat-card">
            <div className="sa-stat-icon absent-icon">×</div>
            <div><span>ABSENT</span><h3>{absentCount}</h3><p>Classes missed</p></div>
          </div>
          <div className="sa-stat-card">
            <div className="sa-stat-icon late-icon">◷</div>
            <div><span>LATE</span><h3>{lateCount}</h3><p>Late arrivals</p></div>
          </div>
        </div>

        <div className="sa-subject-section">
          <div className="sa-section-heading">
            <div>
              <span>SUBJECT BREAKDOWN</span>
              <h2>Attendance by subject</h2>
            </div>
            <span className="sa-mini-label">SEMESTER 03</span>
          </div>

          <div className="sa-subject-grid">
            {subjects.map(item => (
              <div className="sa-subject-card" key={item.code}>
                <div className="sa-subject-top">
                  <div>
                    <span>{item.code}</span>
                    <h3>{item.name}</h3>
                  </div>
                  <strong>{item.percentage}%</strong>
                </div>
                <div className="sa-subject-progress">
                  <div style={{ width: `${item.percentage}%` }} />
                </div>
                <p>{item.present} / {item.total} classes attended</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sa-history">
          <div className="sa-section-heading">
            <div>
              <span>DAILY RECORDS</span>
              <h2>Attendance history</h2>
            </div>
            <span className="sa-record-count">{filteredRecords.length} RECORDS</span>
          </div>

          <div className="sa-filters">
            <div className="sa-filter-buttons">
              {['All', 'Present', 'Absent', 'Late'].map(item => (
                <button
                  key={item}
                  className={filter === item ? 'active' : ''}
                  onClick={() => changeFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <select value={subject} onChange={e => changeSubject(e.target.value)}>
              <option>All Subjects</option>
              {subjects.map(item => (
                <option key={item.code}>{item.name}</option>
              ))}
            </select>
          </div>

          <div className="sa-table-wrap">
            <table className="sa-table">
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>SUBJECT</th>
                  <th>SUBJECT CODE</th>
                  <th>CLASS TIME</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {pageRecords.map(record => (
                  <tr key={record.id}>
                    <td>
                      <strong>{record.date}</strong>
                      <small>{record.day}</small>
                    </td>
                    <td>{record.subject}</td>
                    <td><span className="sa-code">{record.code}</span></td>
                    <td>{record.time}</td>
                    <td><span className={`sa-status ${record.status.toLowerCase()}`}>{record.status}</span></td>
                  </tr>
                ))}
                {pageRecords.length === 0 && (
                  <tr><td colSpan="5" className="sa-empty">No attendance records found.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="sa-pagination">
            <span>Showing {filteredRecords.length === 0 ? 0 : (currentPage - 1) * 5 + 1}–{Math.min(currentPage * 5, filteredRecords.length)} of {filteredRecords.length} records</span>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>

        <div className="sa-tip">
          <span>✦</span>
          <div>
            <strong>Attendance reminder</strong>
            <p>Maintain at least 75% attendance to meet the usual academic requirement. Check your institution's official policy for exact rules.</p>
          </div>
        </div>

      </div>
    </DashboardLayout>
  )
}

export default StudentAttendance
