
require('dotenv').config()

const pool = require('./config/db')

async function migrateAttendance() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const result = await client.query(`
      WITH numbered_students AS (
        SELECT
          student_id,
          ROW_NUMBER() OVER (ORDER BY student_id) AS rn,
          COUNT(*) OVER () AS total
        FROM students
      ),
      numbered_courses AS (
        SELECT
          course_id,
          ROW_NUMBER() OVER (ORDER BY course_id) AS rn,
          COUNT(*) OVER () AS total
        FROM courses
      ),
      sample_attendance AS (
        SELECT
          s.student_id,
          c.course_id,
          CURRENT_DATE - ((g.n - 1) % 7) AS attendance_date,
          CASE
            WHEN g.n % 5 = 0 THEN 'Absent'
            WHEN g.n % 3 = 0 THEN 'Late'
            ELSE 'Present'
          END AS attendance_status
        FROM generate_series(1, 20) AS g(n)
        JOIN numbered_students s
          ON s.rn = ((g.n - 1) % s.total) + 1
        JOIN numbered_courses c
          ON c.rn = ((g.n - 1) % c.total) + 1
      )
      INSERT INTO attendance
        (student_id, course_id, remark, "date", status)
      SELECT
        student_id,
        course_id,
        CASE
          WHEN attendance_status = 'Present' THEN 'Present in class'
          WHEN attendance_status = 'Absent' THEN 'Not present'
          ELSE 'Arrived late'
        END,
        attendance_date,
        attendance_status
      FROM sample_attendance sa
      WHERE NOT EXISTS (
        SELECT 1
        FROM attendance a
        WHERE a.student_id = sa.student_id
          AND a.course_id = sa.course_id
          AND a."date" = sa.attendance_date
      )
    `)

    await client.query('COMMIT')

    console.log('Attendance Migration Completed!')
    console.log('Records Added:', result.rowCount)

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Attendance Migration Error:', error.message)
  } finally {
    client.release()
    await pool.end()
  }
}

migrateAttendance()
