
import './PerformanceReport.css'

function PerformanceReport() {
  const students = [
    { name: 'Jasmine P.', id: 'ET001', marks: '92%', status: 'Excellent' },
    { name: 'Jayanti S.', id: 'ET002', marks: '89%', status: 'Good' },
    { name: 'Santosh S.', id: 'ET003', marks: '85%', status: 'Good' },
    { name: 'Tuddy', id: 'ET004', marks: '75%', status: 'Good' },
    { name: 'Titun', id: 'ET005', marks: '65%', status: 'Average' },
    { name: 'Santosh S.', id: 'ET006', marks: '85%', status: 'Good' },
    { name: 'Tuddy', id: 'ET007', marks: '55%', status: 'Average' },
    { name: 'Titun', id: 'ET008', marks: '45%', status: 'Poor' }
  ]

  return (
    <div className="performance-section">

      <div className="performance-header">
        <div>
          <h2>Student Performance</h2>
          <p>Track and analyze student academic performance.</p>
        </div>
        <button className="report-btn">Download Report</button>
      </div>

      <div className="performance-stats">
        <div className="performance-card">
          <p>Average Marks</p>
          <h2>74%</h2>
          <span>Overall academic average</span>
        </div>

        <div className="performance-card">
          <p>Attendance</p>
          <h2>91%</h2>
          <span>Overall attendance</span>
        </div>

        <div className="performance-card">
          <p>Top Performers</p>
          <h2>01</h2>
          <span>Students above 90%</span>
        </div>

        <div className="performance-card">
          <p>Students Listed</p>
          <h2>08</h2>
          <span>Total students</span>
        </div>
      </div>

      <div className="table-responsive">
        <table className="performance-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Student ID</th>
              <th>Performance</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.id}</td>
                <td>{student.marks}</td>
                <td>
                  <span className={`status ${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default PerformanceReport
