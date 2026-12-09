
require('dotenv').config()

const pool = require('./config/db')
const bcrypt = require('bcryptjs')

async function createAdmin() {
  try {
    const name = 'EduTrack Admin'
    const email = 'admin@edutrack.com'
    const password = 'Admin@12345'

    const existing = await pool.query(
      'SELECT user_id FROM users WHERE email = $1',
      [email]
    )

    if (existing.rows.length > 0) {
      console.log('Admin account already exists!')
      return
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await pool.query(
      `INSERT INTO users
       (name, email, password_hash, role, status)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, hashedPassword, 'Admin', 'Active']
    )

    console.log('Admin account created successfully!')
    console.log('Email:', email)

  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await pool.end()
  }
}

createAdmin()
