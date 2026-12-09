
require('dotenv').config()

const pool = require('./config/db')
const bcrypt = require('bcryptjs')

const students = [
  { id: 'STU001', name: 'Jasmine Priyadarshini', email: 'jasmine@gmail.com', semester: 1 },
  { id: 'STU002', name: 'Simran', email: 'simran@gmail.com', semester: 2 },
  { id: 'STU003', name: 'Ipsita', email: 'ipsita@gmail.com', semester: 3 },
  { id: 'STU004', name: 'Eva', email: 'eva@gmail.com', semester: 4 },
  { id: 'STU005', name: 'Jayanti', email: 'jayanti@gmail.com', semester: 5 },
  { id: 'STU006', name: 'Santosh', email: 'santosh@gmail.com', semester: 6 },
  { id: 'STU007', name: 'Tuddy', email: 'tuddy@gmail.com', semester: 1 },
  { id: 'STU008', name: 'Titun', email: 'titun@gmail.com', semester: 2 },
  { id: 'STU009', name: 'Kukii', email: 'kukii@gmail.com', semester: 3 },
  { id: 'STU010', name: 'Cherry', email: 'cherry@gmail.com', semester: 4 },
  { id: 'STU011', name: 'Aloo', email: 'aloo@gmail.com', semester: 5 },
  { id: 'STU012', name: 'Sneha', email: 'sneha@gmail.com', semester: 6 },
  { id: 'STU013', name: 'Sudha', email: 'sudha@gmail.com', semester: 1 },
  { id: 'STU014', name: 'Unkit', email: 'unkit@gmail.com', semester: 2 }
]

async function migrateStudents() {
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const passwordHash = await bcrypt.hash('Student@12345', 10)

    let inserted = 0
    let skipped = 0

    for (const student of students) {
      const existing = await client.query(
        'SELECT user_id FROM users WHERE email = $1',
        [student.email]
      )

      if (existing.rows.length > 0) {
        skipped++
        continue
      }

      const userResult = await client.query(
        `INSERT INTO users (name, email, password_hash, role, status)
         VALUES ($1, $2, $3, 'Student', 'Active')
         RETURNING user_id`,
        [student.name, student.email, passwordHash]
      )

      await client.query(
        `INSERT INTO students
         (user_id, roll_number, department, batch, phone, date_of_birth, semester)
         VALUES ($1, $2, 'BCA', '2026-2029', NULL, NULL, $3)`,
        [userResult.rows[0].user_id, student.id, student.semester]
      )

      inserted++
    }

    await client.query('COMMIT')

    console.log('-----------------------------')
    console.log('STUDENT MIGRATION COMPLETED!')
    console.log('Inserted:', inserted)
    console.log('Skipped:', skipped)
    console.log('-----------------------------')
    console.log('Demo password: Student@12345')

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Migration Error:', error.message)
  } finally {
    client.release()
    await pool.end()
  }
}

migrateStudents()
