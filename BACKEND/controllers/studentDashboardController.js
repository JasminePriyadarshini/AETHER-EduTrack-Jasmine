
const pool = require('../config/db')

const getStudentDashboard = async (req, res) => {
  try {
    // JWT se logged-in user ki identity
    const userId = req.user.user_id

    // Student profile
    const studentResult = await pool.query(
      `SELECT
        s.student_id,
        s.roll_number,
        s.semester,
        s.department,
        u.name,
        u.email
       FROM students s
       JOIN users u ON u.user_id = s.user_id
       WHERE s.user_id = $1`,
      [userId]
    )

    if (studentResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found.'
      })
    }

    const student = studentResult.rows[0]
    const studentId = student.student_id

    // All dashboard queries use authenticated student_id
    const [
      classesResult,
      assignmentsResult,
      attendanceResult,
      marksResult
    ] = await Promise.all([

      // Enrolled classes
      pool.query(
        `SELECT
          c.course_id,
          c.course_name,
          c.semester,
          c.credits,
          e.status AS enrollment_status
         FROM enrollments e
         JOIN courses c ON c.course_id = e.course_id
         WHERE e.student_id = $1
         ORDER BY c.semester, c.course_name`,
        [studentId]
      ),

      // Assignments from enrolled courses
      pool.query(
        `SELECT
          a.assignment_id,
          a.title,
          a.description,
          a.due_date,
          a.max_marks,
          c.course_name,
          CASE
            WHEN EXISTS (
              SELECT 1
              FROM submissions sub
              WHERE sub.assignment_id = a.assignment_id
              AND sub.student_id = $1
            )
            THEN true
            ELSE false
          END AS is_submitted
         FROM assignments a
         JOIN courses c ON c.course_id = a.course_id
         JOIN enrollments e ON e.course_id = c.course_id
         WHERE e.student_id = $1
         ORDER BY a.due_date`,
        [studentId]
      ),

      // Attendance summary
      pool.query(
        `SELECT
          COUNT(*) AS total_classes,
          COUNT(*) FILTER (
            WHERE LOWER(status) = 'present'
          ) AS present_classes
         FROM attendance
         WHERE student_id = $1`,
        [studentId]
      ),

      // Student's marks only
      pool.query(
        `SELECT
          COALESCE(
            AVG(
              CASE
                WHEN a.max_marks > 0
                THEN (m.marks_obtained / a.max_marks) * 100
              END
            ), 0
          ) AS average_percentage
         FROM submissions sub
         JOIN assignments a ON a.assignment_id = sub.assignment_id
         JOIN marks m ON m.submission_id = sub.submission_id
         WHERE sub.student_id = $1`,
        [studentId]
      )
    ])

    const totalClasses = Number(
      attendanceResult.rows[0].total_classes
    )

    const presentClasses = Number(
      attendanceResult.rows[0].present_classes
    )

    const attendancePercentage = totalClasses > 0
      ? Math.round((presentClasses / totalClasses) * 100)
      : 0

    const pendingAssignments = assignmentsResult.rows.filter(
      assignment => !assignment.is_submitted
    ).length

    return res.status(200).json({
      success: true,
      student,
      stats: {
        myClasses: classesResult.rows.length,
        attendance: attendancePercentage,
        pendingAssignments,
        averagePercentage: Number(
          marksResult.rows[0].average_percentage
        ).toFixed(1)
      },
      classes: classesResult.rows,
      assignments: assignmentsResult.rows,
      attendance: attendanceResult.rows[0],
    })

  } catch (error) {
    console.error('Student Dashboard Error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to load student dashboard.'
    })
  }
}

module.exports = { getStudentDashboard }
