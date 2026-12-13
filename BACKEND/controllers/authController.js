
const pool = require('../config/db')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// ==========================================
// LOGIN CONTROLLER
// ==========================================

const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      })
    }

    const result = await pool.query(
      `SELECT user_id, name, email, password_hash, role, status
       FROM users
       WHERE LOWER(email) = LOWER($1)`,
      [email.trim()]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    const user = result.rows[0]

    if (user.status !== 'Active') {
      return res.status(403).json({
        success: false,
        message: 'Your account is inactive'
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password_hash
    )

    console.log('PASSWORD MATCH:', isMatch)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured')
    }

    const token = jwt.sign(
      {
        user_id: user.user_id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    console.error('LOGIN ERROR:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
}


// ==========================================
// AUTOMATIC ROLL NUMBER GENERATOR
// ==========================================

const generateRollNumber = async (client, table, prefix) => {
  const allowedTables = {
    students: 'students',
    teachers: 'teachers'
  }

  const safeTable = allowedTables[table]

  if (!safeTable) {
    throw new Error('Invalid table name')
  }

  const result = await client.query(
    `SELECT roll_number
     FROM ${safeTable}
     WHERE roll_number LIKE $1`,
    [`${prefix}%`]
  )

  let maxNumber = 0

  for (const row of result.rows) {
    const match = row.roll_number.match(
      new RegExp(`^${prefix}(\\d+)$`)
    )

    if (match) {
      const number = Number(match[1])

      if (number > maxNumber) {
        maxNumber = number
      }
    }
  }

  return `${prefix}${String(maxNumber + 1).padStart(3, '0')}`
}


// ==========================================
// AUTOMATIC SEMESTER COURSE ENROLLMENT
// ==========================================

const enrollStudentInSemester = async (
  client,
  studentId,
  semester
) => {
  const result = await client.query(
    `INSERT INTO enrollments
     (student_id, course_id, enrollment_date, status)
     SELECT $1, course_id, CURRENT_DATE, 'Active'
     FROM courses
     WHERE semester = $2
     RETURNING course_id`,
    [studentId, semester]
  )

  return result.rowCount
}


// ==========================================
// ADMIN CREATE USER CONTROLLER
// ==========================================

const createUser = async (req, res) => {
  let client

  try {
    const { name, email, password, role, semester } = req.body

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password ||
      !role
    ) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, password and role are required'
      })
    }

    if (!['Teacher', 'Student'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Only Teacher and Student accounts can be created'
      })
    }

    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      password.length < 8 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      return res.status(400).json({
        success: false,
        message: 'Enter valid details. Password must be at least 8 characters.'
      })
    }

    if (
      role === 'Student' &&
      (
        !Number.isInteger(Number(semester)) ||
        Number(semester) < 1 ||
        Number(semester) > 6
      )
    ) {
      return res.status(400).json({
        success: false,
        message: 'Student semester must be between 1 and 6'
      })
    }

    client = await pool.connect()
    await client.query('BEGIN')

    const existingUser = await client.query(
      `SELECT user_id
       FROM users
       WHERE LOWER(email) = LOWER($1)`,
      [email.trim()]
    )

    if (existingUser.rows.length > 0) {
      await client.query('ROLLBACK')

      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const userResult = await client.query(
      `INSERT INTO users
       (name, email, password_hash, role, status)
       VALUES ($1, $2, $3, $4, 'Active')
       RETURNING user_id, name, email, role`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        passwordHash,
        role
      ]
    )

    const user = userResult.rows[0]

    if (role === 'Student') {
      const rollNumber = await generateRollNumber(
        client,
        'students',
        'STU'
      )

      const studentResult = await client.query(
        `INSERT INTO students
         (user_id, roll_number, semester)
         VALUES ($1, $2, $3)
         RETURNING student_id`,
        [user.user_id, rollNumber, Number(semester)]
      )

      await enrollStudentInSemester(
        client,
        studentResult.rows[0].student_id,
        Number(semester)
      )

    } else {
      const rollNumber = await generateRollNumber(
        client,
        'teachers',
        'FAC'
      )

      await client.query(
        `INSERT INTO teachers
         (user_id, roll_number)
         VALUES ($1, $2)`,
        [user.user_id, rollNumber]
      )
    }

    await client.query('COMMIT')

    return res.status(201).json({
      success: true,
      message: `${role} account created successfully`,
      user
    })

  } catch (error) {
    if (client) {
      await client.query('ROLLBACK').catch(() => {})
    }

    console.error('CREATE USER ERROR:', error)

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Email or roll number already exists'
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to create account'
    })

  } finally {
    if (client) {
      client.release()
    }
  }
}


// ==========================================
// PUBLIC STUDENT REGISTRATION
// ==========================================

const registerStudent = async (req, res) => {
  let client

  try {
    const { name, email, password, semester } = req.body

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password ||
      semester === undefined ||
      semester === null ||
      semester === ''
    ) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    const semesterNumber = Number(semester)

    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      password.length < 8 ||
      Buffer.byteLength(password, 'utf8') > 72 ||
      !Number.isInteger(semesterNumber) ||
      semesterNumber < 1 ||
      semesterNumber > 6
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid details. Password must be at least 8 characters and semester must be between 1 and 6.'
      })
    }

    client = await pool.connect()
    await client.query('BEGIN')

    const existingUser = await client.query(
      `SELECT user_id
       FROM users
       WHERE LOWER(email) = LOWER($1)`,
      [email.trim()]
    )

    if (existingUser.rows.length > 0) {
      await client.query('ROLLBACK')

      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const userResult = await client.query(
      `INSERT INTO users
       (name, email, password_hash, role, status)
       VALUES ($1, $2, $3, 'Student', 'Active')
       RETURNING user_id, name, email, role`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        passwordHash
      ]
    )

    const user = userResult.rows[0]

    const rollNumber = await generateRollNumber(
      client,
      'students',
      'STU'
    )

    const studentResult = await client.query(
      `INSERT INTO students
       (user_id, roll_number, semester)
       VALUES ($1, $2, $3)
       RETURNING student_id`,
      [user.user_id, rollNumber, semesterNumber]
    )

    const enrolledCourses = await enrollStudentInSemester(
      client,
      studentResult.rows[0].student_id,
      semesterNumber
    )

    await client.query('COMMIT')

    return res.status(201).json({
      success: true,
      message: 'Student account created successfully',
      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role,
        roll_number: rollNumber
      }
    })

  } catch (error) {
    if (client) {
      await client.query('ROLLBACK').catch(() => {})
    }

    console.error('STUDENT REGISTRATION ERROR:', error)

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Email or roll number already exists'
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to create student account'
    })

  } finally {
    if (client) {
      client.release()
    }
  }
}


// ==========================================
// GET LOGGED-IN USER DETAILS
// ==========================================

const getMe = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT user_id, name, email, role, status
       FROM users
       WHERE user_id = $1`,
      [req.user.user_id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    const user = result.rows[0]
    console.log('USER FOUND:', result.rows.length > 0)
    console.log('EMAIL:', user.email)

    if (user.status !== 'Active') {
      return res.status(403).json({
        success: false,
        message: 'Account is inactive'
      })
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    console.error('GET ME ERROR:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
}


// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
  login,
  createUser,
  registerStudent,
  getMe
}
