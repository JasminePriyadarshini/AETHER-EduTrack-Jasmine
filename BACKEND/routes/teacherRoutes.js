
const express = require('express')
const router = express.Router()

const {
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher
} = require('../controllers/teacherController')

const {
  verifyToken,
  authorizeRole
} = require('../middleware/authMiddleware')

// GET ALL TEACHERS
router.get(
  '/',
  verifyToken,
  authorizeRole('Admin', 'Teacher'),
  getTeachers
)

// ADD TEACHER
router.post(
  '/',
  verifyToken,
  authorizeRole('Admin'),
  addTeacher
)

// UPDATE TEACHER
router.put(
  '/:id',
  verifyToken,
  authorizeRole('Admin'),
  updateTeacher
)

// DELETE TEACHER
router.delete(
  '/:id',
  verifyToken,
  authorizeRole('Admin'),
  deleteTeacher
)

module.exports = router
