
const express = require('express')
const router = express.Router()

const pool = require('../config/db')

const {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController')

const {
  verifyToken,
  authorizeRole
} = require('../middleware/authMiddleware')

// GET ALL STUDENTS
router.get(
  '/',
  verifyToken,
  authorizeRole('Admin', 'Teacher'),
  getStudents
)

// GET STUDENT PROFILE
router.get(
  '/profile/:id',
  verifyToken,
  async (req, res) => {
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

      const result = await pool.query(
        `SELECT
           s.student_id,
           s.user_id,
           s.roll_number,
           s.department,
           s.batch,
           s.phone,
           s.semester,
           u.name,
           u.email,
           u.status
         FROM students s
         INNER JOIN users u ON s.user_id = u.user_id
         WHERE s.student_id = $1`,
        [studentId]
      )

      if (!result.rows.length) {
        return res.status(404).json({
          success: false,
          message: 'Student not found'
        })
      }

      const student = result.rows[0]

      // Students can access only their own profile
      if (
        req.user.role === 'Student' &&
        Number(student.user_id) !== Number(req.user.user_id)
      ) {
        return res.status(403).json({
          success: false,
          message: 'You can only access your own profile'
        })
      }

      // Only Admin, Teacher and the profile owner can access
      if (!['Admin', 'Teacher', 'Student'].includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: 'Access forbidden'
        })
      }

      return res.status(200).json({
        success: true,
        student
      })

    } catch (error) {
      console.error('Student Profile Error:', error.message)

      return res.status(500).json({
        success: false,
        message: 'Unable to fetch student profile'
      })
    }
  }
)

// ADD STUDENT
router.post(
  '/',
  verifyToken,
  authorizeRole('Admin'),
  addStudent
)

// UPDATE STUDENT
router.put(
  '/:id',
  verifyToken,
  authorizeRole('Admin'),
  updateStudent
)

// DELETE STUDENT
router.delete(
  '/:id',
  verifyToken,
  authorizeRole('Admin'),
  deleteStudent
)

module.exports = router
