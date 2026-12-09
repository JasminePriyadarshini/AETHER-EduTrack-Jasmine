require('dotenv').config()
const pool = require('./config/db')
const bcrypt = require('bcryptjs')

const teachers = [
  ['Jasmine', 'jasmine.faculty01@edutrack.demo', 'Java Programming', 4, 'MCA', 2],
  ['Simran', 'simran.faculty01@edutrack.demo', 'Data Structures', 5, 'MCA', 3],
  ['Eva', 'eva.faculty01@edutrack.demo', 'Web Technology', 3, 'MSc IT', 2],
  ['Ipsita', 'ipsita.faculty01@edutrack.demo', 'Mathematics', 6, 'MCA', 4],
  ['Santosh', 'santosh.faculty01@edutrack.demo', 'Operating Systems', 7, 'MTech', 3],
  ['Jayanti', 'jayanti.faculty01@edutrack.demo', 'DBMS', 4, 'MCA', 2],
  ['Meoww', 'meoww.faculty01@edutrack.demo', 'Advanced Java', 3, 'MCA', 2],
  ['Bilei', 'bilei.faculty01@edutrack.demo', 'Frontend Development', 5, 'MSc IT', 3],
  ['Cherry', 'cherry.faculty01@edutrack.demo', 'Python Programming', 2, 'MCA', 2],
  ['Kukii', 'kukii.faculty01@edutrack.demo', 'Computer Networks', 4, 'MCA', 3],
  ['Jas', 'jas.faculty01@edutrack.demo', 'Software Engineering', 6, 'MTech', 2],
  ['Jasmine', 'jasmine.faculty02@edutrack.demo', 'Database Management', 3, 'MCA', 2],
  ['Simran', 'simran.faculty02@edutrack.demo', 'Discrete Mathematics', 4, 'MSc IT', 3],
  ['Eva', 'eva.faculty02@edutrack.demo', 'Operating Systems', 5, 'MCA', 2],
  ['Ipsita', 'ipsita.faculty02@edutrack.demo', 'Java Programming', 3, 'MCA', 2],
  ['Santosh', 'santosh.faculty02@edutrack.demo', 'Data Structures', 8, 'MTech', 4],
  ['Jayanti', 'jayanti.faculty02@edutrack.demo', 'Web Technology', 2, 'MCA', 2],
  ['Meoww', 'meoww.faculty02@edutrack.demo', 'DBMS', 4, 'MCA', 3],
  ['Cherry', 'cherry.faculty02@edutrack.demo', 'Computer Networks', 5, 'MSc IT', 2],
  ['Kukii', 'kukii.faculty02@edutrack.demo', 'Python Programming', 3, 'MCA', 2]
]

async function migrateTeachers() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const passwordHash = await bcrypt.hash('Teacher@12345', 10)

    let added = 0
    let skipped = 0

    for (let i = 0; i < teachers.length; i++) {
      const [name, email, subject, experience, qualification, classes] = teachers[i]

      const existingUser = await client.query(
        'SELECT user_id FROM users WHERE email = $1',
        [email]
      )

      let userId

      if (existingUser.rows.length > 0) {
        userId = existingUser.rows[0].user_id
      } else {
        const userResult = await client.query(
          `INSERT INTO users
           (name, email, password_hash, role, status)
           VALUES ($1, $2, $3, 'Teacher', 'Active')
           RETURNING user_id`,
          [name, email, passwordHash]
        )

        userId = userResult.rows[0].user_id
      }

      const existingTeacher = await client.query(
        'SELECT teacher_id FROM teachers WHERE user_id = $1',
        [userId]
      )

      if (existingTeacher.rows.length > 0) {
        console.log(`Skipped: ${email}`)
        skipped++
        continue
      }

      await client.query(
        `INSERT INTO teachers
        (user_id, roll_number, department, batch, phone,
         subject, experience, qualification, classes, joining_date, status)
        VALUES ($1, $2, 'BCA', '2026-2029', $3,
                $4, $5, $6, $7, CURRENT_DATE, 'Active')`,
        [
          userId,
          `FAC-DUMMY-${String(i + 1).padStart(3, '0')}`,
          `900000${String(i + 1).padStart(4, '0')}`,
          subject,
          experience,
          qualification,
          classes
        ]
      )

      console.log(`Added: ${name}`)
      added++
    }

    await client.query('COMMIT')

    console.log('\nTeacher Migration Completed!')
    console.log(`Added: ${added}`)
    console.log(`Skipped: ${skipped}`)
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Migration Error:', error.message)
  } finally {
    client.release()
    await pool.end()
  }
}

migrateTeachers()
