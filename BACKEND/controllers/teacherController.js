
const pool = require('../config/db')
const bcrypt = require('bcryptjs')

// GET ALL TEACHERS
const getTeachers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        t.teacher_id,
        t.roll_number,
        t.department,
        t.batch,
        t.phone,
        t.date_of_birth,
        t.subject,
        t.experience,
        t.qualification,
        t.classes,
        t.joining_date,
        t.status AS teacher_status,
        u.name,
        u.email,
        u.status AS account_status
      FROM teachers t
      JOIN users u ON t.user_id = u.user_id
      WHERE u.role = 'Teacher'
        AND u.status = 'Active'
        AND t.status != 'Inactive'
      ORDER BY t.teacher_id
    `)

    const teachers = result.rows.map(t => ({
      id: t.teacher_id,
      teacherId: t.roll_number,
      name: t.name,
      email: t.email,
      phone: t.phone || '',
      subject: t.subject || '',
      department: t.department || '',
      experience: t.experience || 0,
      qualification: t.qualification || '',
      classes: t.classes || 0,
      status: t.teacher_status || 'Active',
      joiningDate: t.joining_date || '',
      batch: t.batch || '',
      dateOfBirth: t.date_of_birth || ''
    }))

    res.json({
      success: true,
      count: teachers.length,
      teachers
    })
  } catch (error) {
    console.error('Get Teachers Error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Unable to fetch teachers'
    })
  }
}



// ADD TEACHER
const addTeacher = async (req, res) => {
  const client = await pool.connect()

  try {
    const {
      name, email, password, phone, subject,
      department, experience, qualification,
      classes, joiningDate, batch, dateOfBirth
    } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and password are required'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters'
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
        message: 'Email already exists'
      })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const userResult = await client.query(
      `INSERT INTO users (name, email, password_hash, role, status)
       VALUES ($1, $2, $3, 'Teacher', 'Active')
       RETURNING user_id`,
      [name, email, passwordHash]
    )

    const userId = userResult.rows[0].user_id

    const teacherResult = await client.query(
      `INSERT INTO teachers
       (user_id, roll_number, department, batch, phone,
        date_of_birth, subject, experience, qualification,
        classes, joining_date, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'Active')
       RETURNING teacher_id`,
      [
        userId,
        `FAC-${Date.now()}`,
        department || 'BCA',
        batch || '2026-2029',
        phone || null,
        dateOfBirth || null,
        subject || null,
        Number(experience) || 0,
        qualification || null,
        Number(classes) || 0,
        joiningDate || null
      ]
    )

    await client.query('COMMIT')

    res.status(201).json({
      success: true,
      message: 'Teacher added successfully',
      teacherId: teacherResult.rows[0].teacher_id
    })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Add Teacher Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to add teacher'
    })
  } finally {
    client.release()
  }
}

// UPDATE TEACHER
const updateTeacher = async (req, res) => {
  const client = await pool.connect()

  try {
    const { id } = req.params
    const {
      name, email, password, phone, subject,
      department, experience, qualification,
      classes, joiningDate, batch, dateOfBirth, status
    } = req.body

    await client.query('BEGIN')

    const teacherResult = await client.query(
      'SELECT user_id FROM teachers WHERE teacher_id = $1',
      [id]
    )

    if (!teacherResult.rows.length) {
      await client.query('ROLLBACK')
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      })
    }

    const userId = teacherResult.rows[0].user_id

    const emailCheck = await client.query(
      'SELECT user_id FROM users WHERE email = $1 AND user_id != $2',
      [email, userId]
    )

    if (emailCheck.rows.length) {
      await client.query('ROLLBACK')
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      })
    }

    await client.query(
      `UPDATE users
       SET name = $1, email = $2
       WHERE user_id = $3`,
      [name, email, userId]
    )

    if (password) {
      if (password.length < 8) {
        await client.query('ROLLBACK')
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 8 characters'
        })
      }

      const hash = await bcrypt.hash(password, 10)

      await client.query(
        'UPDATE users SET password_hash = $1 WHERE user_id = $2',
        [hash, userId]
      )
    }

    await client.query(
      `UPDATE teachers SET
        phone = $1,
        subject = $2,
        department = $3,
        experience = $4,
        qualification = $5,
        classes = $6,
        joining_date = $7,
        batch = $8,
        date_of_birth = $9,
        status = $10
       WHERE teacher_id = $11`,
      [
        phone || null,
        subject || null,
        department || 'BCA',
        Number(experience) || 0,
        qualification || null,
        Number(classes) || 0,
        joiningDate || null,
        batch || '2026-2029',
        dateOfBirth || null,
        status || 'Active',
        id
      ]
    )

    await client.query('COMMIT')

    res.json({
      success: true,
      message: 'Teacher updated successfully'
    })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Update Teacher Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to update teacher'
    })
  } finally {
    client.release()
  }
}

// DELETE TEACHER (SOFT DELETE)
const deleteTeacher = async (req, res) => {
  const client = await pool.connect()

  try {
    const { id } = req.params

    await client.query('BEGIN')

    const result = await client.query(
      'SELECT user_id FROM teachers WHERE teacher_id = $1',
      [id]
    )

    if (!result.rows.length) {
      await client.query('ROLLBACK')
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      })
    }

    const userId = result.rows[0].user_id

    await client.query(
      `UPDATE users SET status = 'Inactive' WHERE user_id = $1`,
      [userId]
    )

    await client.query(
      `UPDATE teachers SET status = 'Inactive' WHERE teacher_id = $1`,
      [id]
    )

    await client.query('COMMIT')

    res.json({
      success: true,
      message: 'Teacher deleted successfully'
    })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Delete Teacher Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to delete teacher'
    })
  } finally {
    client.release()
  }
}

module.exports = {
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher
}
