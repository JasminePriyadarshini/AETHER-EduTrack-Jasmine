
const pool = require('../config/db')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')

// GET ALL STUDENTS
const getStudents = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.student_id, s.user_id, s.roll_number,
             s.department, s.batch, s.phone, s.semester,
             u.name, u.email, u.status
      FROM students s
      INNER JOIN users u ON s.user_id = u.user_id
      ORDER BY s.student_id ASC
    `)

    const students = result.rows.map(student => ({
      id: `STU${String(student.student_id).padStart(3, '0')}`,
      name: student.name,
      email: student.email,
      phone: student.phone || '',
      semester: `Semester ${student.semester}`,
      status: student.status,
      rollNumber: student.roll_number,
      department: student.department,
      batch: student.batch
    }))

    res.json({
      success: true,
      count: students.length,
      students
    })
  } catch (error) {
    console.error('Get Students Error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Unable to fetch students'
    })
  }
}

// ADD STUDENT
const addStudent = async (req, res) => {
  const client = await pool.connect()

  try {
    const { name, email, phone, semester, status, date_of_birth } = req.body

    if (!name || !email || !phone || !semester) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields'
      })
    }

    const semesterNumber = Number(
      String(semester).replace('Semester ', '')
    )

    if (!Number.isInteger(semesterNumber) || semesterNumber < 1 || semesterNumber > 6) {
      return res.status(400).json({
        success: false,
        message: 'Invalid semester'
      })
    }

    await client.query('BEGIN')

    const existing = await client.query(
      'SELECT user_id FROM users WHERE email = $1',
      [email]
    )

    if (existing.rows.length > 0) {
      await client.query('ROLLBACK')
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      })
    }

    const temporaryPassword = crypto.randomBytes(6).toString('base64url')
    const passwordHash = await bcrypt.hash(temporaryPassword, 10)

    const userResult = await client.query(
      `INSERT INTO users (name, email, password_hash, role, status)
       VALUES ($1, $2, $3, 'Student', $4)
       RETURNING user_id`,
      [name, email, passwordHash, status || 'Active']
    )

    const userId = userResult.rows[0].user_id
    const rollNumber = `BCA${String(userId).padStart(4, '0')}`

    const studentResult = await client.query(
      `INSERT INTO students
       (user_id, roll_number, department, batch, phone, date_of_birth, semester)
       VALUES ($1, $2, 'BCA', '2026-2029', $3, $4, $5)
       RETURNING student_id`,
      [userId, rollNumber, phone, date_of_birth || null, semesterNumber]
    )

    await client.query('COMMIT')

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      temporaryPassword,
      student: {
        id: `STU${String(studentResult.rows[0].student_id).padStart(3, '0')}`,
        name,
        email,
        phone,
        semester: `Semester ${semesterNumber}`,
        status: status || 'Active'
      }
    })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Add Student Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to add student'
    })
  } finally {
    client.release()
  }
}

// UPDATE STUDENT
const updateStudent = async (req, res) => {
  const client = await pool.connect()

  try {
    const studentId = Number(
      String(req.params.id).replace('STU', '')
    )

    const { name, email, phone, semester, status } = req.body

    const semesterNumber = Number(
      String(semester).replace('Semester ', '')
    )

    if (!Number.isInteger(studentId) || studentId < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID'
      })
    }

    if (!name || !email || !phone || ![1, 2, 3, 4, 5, 6].includes(semesterNumber)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student details'
      })
    }

    await client.query('BEGIN')

    const student = await client.query(
      'SELECT user_id FROM students WHERE student_id = $1',
      [studentId]
    )

    if (!student.rows.length) {
      await client.query('ROLLBACK')
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    const userId = student.rows[0].user_id

    const duplicate = await client.query(
      'SELECT user_id FROM users WHERE email = $1 AND user_id <> $2',
      [email, userId]
    )

    if (duplicate.rows.length) {
      await client.query('ROLLBACK')
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      })
    }

    await client.query(
      'UPDATE users SET name = $1, email = $2, status = $3 WHERE user_id = $4',
      [name, email, status || 'Active', userId]
    )

    await client.query(
      'UPDATE students SET phone = $1, semester = $2 WHERE student_id = $3',
      [phone, semesterNumber, studentId]
    )

    await client.query('COMMIT')

    res.json({
      success: true,
      message: 'Student updated successfully'
    })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Update Student Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to update student'
    })
  } finally {
    client.release()
  }
}

// DELETE STUDENT
const deleteStudent = async (req, res) => {
  const client = await pool.connect()

  try {
    const studentId = Number(
      String(req.params.id).replace('STU', '')
    )

    if (!Number.isInteger(studentId) || studentId < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID'
      })
    }

    await client.query('BEGIN')

    const student = await client.query(
      'SELECT user_id FROM students WHERE student_id = $1',
      [studentId]
    )

    if (!student.rows.length) {
      await client.query('ROLLBACK')
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    const userId = student.rows[0].user_id

    // Delete marks linked to student's submissions
    await client.query(
      `DELETE FROM marks
       WHERE submission_id IN (
         SELECT submission_id
         FROM submissions
         WHERE student_id = $1
       )`,
      [studentId]
    )

    // Delete enrollments
await client.query(
  'DELETE FROM enrollments WHERE student_id = $1',
  [studentId]
)
    
    // Delete attendance
    await client.query(
      'DELETE FROM attendance WHERE student_id = $1',
      [studentId]
    )

    // Delete submissions
    await client.query(
      'DELETE FROM submissions WHERE student_id = $1',
      [studentId]
    )

    // Delete student
    await client.query(
      'DELETE FROM students WHERE student_id = $1',
      [studentId]
    )

    // Delete linked user
    await client.query(
      'DELETE FROM users WHERE user_id = $1',
      [userId]
    )

    await client.query('COMMIT')

    res.json({
      success: true,
      message: 'Student deleted successfully'
    })

  } catch (error) {
    await client.query('ROLLBACK')

    console.error('Delete Student Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to delete student'
    })
  } finally {
    client.release()
  }
}

module.exports = {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
}
