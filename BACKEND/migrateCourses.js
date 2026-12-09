
require('dotenv').config()

const pool = require('./config/db')

const courses = [
  [1, 'C Programming', 'BCA101', 4, 'Jasmine'],
  [1, 'Mathematics I', 'BCA102', 4, 'Meoww'],
  [1, 'Computer Fundamentals', 'BCA103', 3, 'Ipsita'],
  [1, 'Digital Electronics', 'BCA104', 3, 'Eva'],
  [1, 'Communication Skills', 'BCA105', 2, 'Simran'],
  [2, 'Java Programming', 'BCA201', 4, 'Santosh'],
  [2, 'Data Structures', 'BCA202', 4, 'Jayanti'],
  [2, 'Mathematics II', 'BCA203', 4, 'Kukii'],
  [2, 'Database Management', 'BCA204', 3, 'Cherry'],
  [2, 'Web Technology', 'BCA205', 3, 'Simran'],
  [3, 'Operating Systems', 'BCA301', 4, 'Jas'],
  [3, 'Python Programming', 'BCA302', 4, 'Kukii'],
  [3, 'Computer Networks', 'BCA303', 3, 'Bilei'],
  [3, 'Software Engineering', 'BCA304', 3, 'Cherry'],
  [3, 'Statistics', 'BCA305', 3, 'Meoww'],
  [4, 'PHP Programming', 'BCA401', 4, 'Jas'],
  [4, 'Computer Architecture', 'BCA402', 3, 'Santosh'],
  [4, 'Cyber Security', 'BCA403', 3, 'Bilei'],
  [4, 'RDBMS', 'BCA404', 4, 'Meoww'],
  [4, 'Environmental Studies', 'BCA405', 2, 'Eva'],
  [5, 'Artificial Intelligence', 'BCA501', 4, 'Jasmine'],
  [5, 'Cloud Computing', 'BCA502', 3, 'Bilei'],
  [5, 'Android Development', 'BCA503', 4, 'Ipsita'],
  [5, 'E-Commerce', 'BCA504', 3, 'Eva'],
  [5, 'Project Work', 'BCA505', 4, 'Cherry'],
  [6, 'Machine Learning', 'BCA601', 4, 'Jasmine'],
  [6, 'Internet of Things', 'BCA602', 3, 'Ipsita'],
  [6, 'Data Analytics', 'BCA603', 4, 'Santosh'],
  [6, 'Project Management', 'BCA604', 3, 'Simran'],
  [6, 'Internship', 'BCA605', 4, 'Kukii']
]

async function migrateCourses() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    for (const [semester, name, code, credits, teacher] of courses) {
      const existing = await client.query(
        'SELECT course_id FROM courses WHERE course_name = $1 AND semester = $2',
        [name, semester]
      )

      if (existing.rows.length) continue

      await client.query(
        `INSERT INTO courses
         (course_name, semester, description, credits, teacher_id)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          name,
          semester,
          `${code} - ${teacher}`,
          credits,
          1
        ]
      )
    }

    await client.query('COMMIT')
    console.log('30 BCA courses migration completed!')

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Migration Error:', error.message)
  } finally {
    client.release()
    await pool.end()
  }
}

migrateCourses()
