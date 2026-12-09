
require('dotenv').config()

const pool = require('./config/db')

async function migrateAssignments() {
  const client = await pool.connect()

  const assignments = [
    ['Java Basics', 'Write a program using classes and objects.', 20],
    ['Inheritance', 'Demonstrate inheritance in Java.', 25],
    ['Arrays', 'Solve array-based programming questions.', 20],
    ['Linked Lists', 'Implement a singly linked list.', 30],
    ['HTML Forms', 'Create a student registration form.', 20],
    ['CSS Styling', 'Design a responsive webpage.', 25],
    ['JavaScript Basics', 'Demonstrate variables and functions.', 20],
    ['Database Design', 'Create an ER diagram for a college.', 30],
    ['SQL Queries', 'Write SQL queries using joins.', 25],
    ['Operating Systems', 'Explain process management.', 20],
    ['CPU Scheduling', 'Solve CPU scheduling problems.', 25],
    ['Computer Networks', 'Explain network topologies.', 20],
    ['Python Basics', 'Write Python programs using loops.', 20],
    ['OOP Concepts', 'Demonstrate object-oriented concepts.', 25],
    ['Software Engineering', 'Prepare an SDLC report.', 30],
    ['Discrete Mathematics', 'Solve set theory problems.', 20],
    ['Web Development', 'Build a multi-page website.', 30],
    ['DBMS Normalization', 'Explain database normalization.', 25],
    ['Data Structures', 'Implement stack and queue.', 30],
    ['Mini Project', 'Submit a BCA mini project report.', 50]
  ]

  try {
    await client.query('BEGIN')

    const coursesResult = await client.query(
      'SELECT course_id FROM courses ORDER BY course_id'
    )

    const courses = coursesResult.rows

    if (courses.length === 0) {
      throw new Error('No courses found. Migrate courses first.')
    }

    let added = 0
    let skipped = 0

    for (let i = 0; i < assignments.length; i++) {
      const [title, description, maxMarks] = assignments[i]
      const courseId = courses[i % courses.length].course_id

      const existing = await client.query(
        `SELECT assignment_id FROM assignments
         WHERE course_id = $1 AND title = $2`,
        [courseId, title]
      )

      if (existing.rows.length > 0) {
        skipped++
        continue
      }

      await client.query(
        `INSERT INTO assignments
         (course_id, title, description, due_date, max_marks)
         VALUES ($1, $2, $3, CURRENT_DATE + ($4 * INTERVAL '1 day'), $5)`,
        [courseId, title, description, (i % 20) + 7, maxMarks]
      )

      added++
      console.log(`Added: ${title}`)
    }

    await client.query('COMMIT')

    console.log('\nAssignments Migration Completed!')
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

migrateAssignments()
