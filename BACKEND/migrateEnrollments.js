
require('dotenv').config()

const pool = require('./config/db')

async function migrateEnrollments() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const students = await client.query(
      'SELECT student_id FROM students ORDER BY student_id'
    )

    const courses = await client.query(
      'SELECT course_id FROM courses ORDER BY course_id'
    )

    if (!students.rows.length || !courses.rows.length) {
      throw new Error('Students or Courses table is empty.')
    }

    let added = 0
    let skipped = 0

    for (let i = 0; i < 20; i++) {
      const studentId =
        students.rows[i % students.rows.length].student_id

      const courseId =
        courses.rows[i % courses.rows.length].course_id

      const result = await client.query(
        `INSERT INTO enrollments
         (student_id, course_id, enrollment_date, status)
         VALUES ($1, $2, CURRENT_DATE - ($3 * INTERVAL '1 day'), 'Active')
         ON CONFLICT (student_id, course_id) DO NOTHING`,
        [studentId, courseId, i]
      )

      if (result.rowCount > 0) added++
      else skipped++
    }

    await client.query('COMMIT')

    console.log('Enrollments Migration Completed!')
    console.log('Added:', added)
    console.log('Skipped:', skipped)

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Migration Error:', error.message)
  } finally {
    client.release()
    await pool.end()
  }
}

migrateEnrollments()
