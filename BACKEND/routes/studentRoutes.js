
const express = require('express')
const router = express.Router()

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
