
require('dotenv').config()

const pool = require('./config/db')

async function migrateMarks() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const result = await client.query(`
      SELECT submission_id
      FROM submissions
      ORDER BY submission_id
    `)

    const submissions = result.rows

    if (submissions.length === 0) {
      throw new Error('No submissions found. Migrate submissions first.')
    }

    let added = 0
    let skipped = 0

    for (let i = 0; i < Math.min(20, submissions.length); i++) {
      const submissionId = submissions[i].submission_id

      const existing = await client.query(
        `SELECT mark_id
         FROM marks
         WHERE submission_id = $1`,
        [submissionId]
      )

      if (existing.rows.length > 0) {
        skipped++
        continue
      }

      const marksObtained = 60 + ((i * 7) % 41)

      let grade

      if (marksObtained >= 90) grade = 'A+'
      else if (marksObtained >= 80) grade = 'A'
      else if (marksObtained >= 70) grade = 'B'
      else if (marksObtained >= 60) grade = 'C'
      else grade = 'D'

      await client.query(
        `INSERT INTO marks
         (marks_obtained, submission_id, grade, feedback)
         VALUES ($1, $2, $3, $4)`,
        [
          marksObtained,
          submissionId,
          grade,
          'Good effort! Keep improving your work.'
        ]
      )

      added++
      console.log(`Marks added for submission: ${submissionId}`)
    }

    await client.query('COMMIT')

    console.log('\nMarks Migration Completed!')
    console.log('Added:', added)
    console.log('Skipped:', skipped)

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Marks Migration Error:', error.message)
  } finally {
    client.release()
    await pool.end()
  }
}

migrateMarks()
