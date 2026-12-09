
const express = require('express')
const router = express.Router()

const {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courseController')

const {
  verifyToken,
  authorizeRole
} = require('../middleware/authMiddleware')

router.get(
  '/',
  verifyToken,
  authorizeRole('Admin', 'Teacher'),
  getCourses
)

router.post(
  '/',
  verifyToken,
  authorizeRole('Admin'),
  addCourse
)

router.put(
  '/:id',
  verifyToken,
  authorizeRole('Admin'),
  updateCourse
)

router.delete(
  '/:id',
  verifyToken,
  authorizeRole('Admin'),
  deleteCourse
)

module.exports = router
