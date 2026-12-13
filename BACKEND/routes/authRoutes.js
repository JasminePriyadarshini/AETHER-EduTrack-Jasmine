
const express = require('express')
const router = express.Router()
const {
  getStudentDashboard
} = require('../controllers/studentDashboardController')

const {
  login,
  createUser,
  registerStudent,
  getMe
} = require('../controllers/authController')

const {
  verifyToken,
  authorizeRole
} = require('../middleware/authMiddleware')

// ==========================================
// LOGIN
// ==========================================

router.post('/login', login)


// ==========================================
// PUBLIC STUDENT REGISTRATION
// ==========================================

router.post('/student-register', registerStudent)


// ==========================================
// ADMIN-ONLY ACCOUNT CREATION
// ==========================================

router.post(
  '/register',
  verifyToken,
  authorizeRole('Admin'),
  createUser
)


// ==========================================
// GET LOGGED-IN USER PROFILE
// ==========================================

router.get('/profile', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Authentication successful!',
    user: req.user
  })
})

router.get('/me', verifyToken, getMe)


// ==========================================
// ROLE-BASED ROUTES
// ==========================================

router.get(
  '/admin',
  verifyToken,
  authorizeRole('Admin'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Welcome Admin! Access granted.'
    })
  }
)

router.get(
  '/teacher',
  verifyToken,
  authorizeRole('Teacher'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Welcome Teacher! Access granted.'
    })
  }
)

router.get(
  '/student',
  verifyToken,
  authorizeRole('Student'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Welcome Student! Access granted.'
    })
  }
)


router.get(
  '/student-dashboard',
  verifyToken,
  authorizeRole('Student'),
  getStudentDashboard
)

module.exports = router
