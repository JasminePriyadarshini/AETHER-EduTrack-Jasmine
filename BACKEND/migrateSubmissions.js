
require('dotenv').config()

const pool = require('./config/db')

async function migrateSubmissions() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const assignmentsResult = await client.query(
      'SELECT assignment_id FROM assignments ORDER BY assignment_id'
    )

    const studentsResult = await client.query(
      'SELECT student_id FROM students ORDER BY student_id'
    )

    const assignments = assignmentsResult.rows
    const students = studentsResult.rows

    if (assignments.length === 0 || students.length === 0) {
      throw new Error('Assignments or Students not found. Migrate them first.')
    }

    let added = 0
    let skipped = 0

    for (let i = 0; i < 20; i++) {
      const assignmentId = assignments[i % assignments.length].assignment_id
      const studentId = students[i % students.length].student_id

      const existing = await client.query(
        `SELECT submission_id
         FROM submissions
         WHERE assignment_id = $1 AND student_id = $2`,
        [assignmentId, studentId]
      )

      if (existing.rows.length > 0) {
        skipped++
        continue
      }

      const fileUrl = `https://example.com/demo-submissions/submission-${i + 1}.pdf`

      await client.query(
        `INSERT INTO submissions
         (assignment_id, student_id, file_url, submitted_at, status)
         VALUES ($1, $2, $3, CURRENT_TIMESTAMP - ($4 * INTERVAL '1 day'), 'Submitted')`,
        [assignmentId, studentId, fileUrl, i % 7]
      )

      added++
      console.log(`Added submission ${i + 1}`)
    }

    await client.query('COMMIT')

    console.log('\nSubmissions Migration Completed!')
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

migrateSubmissions()
