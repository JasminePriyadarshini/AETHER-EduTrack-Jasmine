
const express = require('express')
const router = express.Router()

const { login } = require('../controllers/authController')

const {
  verifyToken,
  authorizeRole
} = require('../middleware/authMiddleware')

router.post('/login', login)

// Get logged-in user's profile
router.get('/profile', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Authentication successful!',
    user: req.user
  })
})

// Admin-only routers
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

// Teacher-only route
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

// Student-only route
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

module.exports = router
