

require('dotenv').config()

const pool = require('./config/db')
const bcrypt = require('bcryptjs')
const demoUsers = [
  {
    name: 'Jasmine',
    email: 'teacher@edutrack.com',
    password: 'Teacher@12345',
    role: 'Teacher'
  },
  {
    name: 'Jasmine Priyadarshini',
    email: 'student@edutrack.com',
    password: 'Student@12345',
    role: 'Student'
  }
]

async function createUsers() {
  try {
    for (const user of demoUsers) {
      const hashedPassword = await bcrypt.hash(user.password, 10)

      await pool.query(
        `INSERT INTO users
          (name, email, password_hash, role, status)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email)
         DO UPDATE SET
           name = EXCLUDED.name,
           password_hash = EXCLUDED.password_hash,
           role = EXCLUDED.role,
           status = EXCLUDED.status`,
        [
          user.name,
          user.email,
          hashedPassword,
          user.role,
          'Active'
        ]
      )

      console.log(`${user.role} account created successfully!`)
    }
  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await pool.end()
  }
}

createUsers()
